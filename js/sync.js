(function (root) {
  'use strict';

  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyDGuiJZibtA6GE911WzO-TzJrtpgqrZJFo',
    authDomain: 'hiragana-33-noogooz.firebaseapp.com',
    databaseURL: 'https://hiragana-33-noogooz-default-rtdb.asia-southeast1.firebasedatabase.app',
    projectId: 'hiragana-33-noogooz',
    storageBucket: 'hiragana-33-noogooz.firebasestorage.app',
    messagingSenderId: '573395024316',
    appId: '1:573395024316:web:f510faab3483a9f18b93b9',
  };

  const COLLECTION_NAME = 'sync_profiles';
  const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

  function normalizeSyncCode(raw) {
    return String(raw || '').trim().toUpperCase().replace(/\s+/g, '');
  }

  function generateSyncCode() {
    const pick = () => CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
    let part1 = '';
    let part2 = '';
    for (let i = 0; i < 4; i++) part1 += pick();
    for (let i = 0; i < 4; i++) part2 += pick();
    return `KANA-${part1}-${part2}`;
  }

  function getSubtle() {
    if (typeof crypto !== 'undefined' && crypto.subtle) return crypto.subtle;
    return null;
  }

  function bytesToBase64(bytes) {
    if (typeof btoa === 'function') {
      let binary = '';
      for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
      return btoa(binary);
    }
    return Buffer.from(bytes).toString('base64');
  }

  function base64ToBytes(b64) {
    if (typeof atob === 'function') {
      const binary = atob(b64);
      const out = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
      return out;
    }
    return new Uint8Array(Buffer.from(b64, 'base64'));
  }

  async function hashSyncCode(code) {
    const normalized = normalizeSyncCode(code).toLowerCase();
    const subtle = getSubtle();
    if (subtle && typeof TextEncoder !== 'undefined') {
      const data = new TextEncoder().encode(`kana33-sync-v1:${normalized}`);
      const digest = await subtle.digest('SHA-256', data);
      const bytes = Array.from(new Uint8Array(digest));
      return bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    let h1 = 0xdeadbeef ^ normalized.length;
    let h2 = 0x41c6ce57 ^ normalized.length;
    for (let i = 0; i < normalized.length; i++) {
      const ch = normalized.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    let hex = '';
    for (let i = 0; i < 8; i++) {
      h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
      h2 = Math.imul(h2 ^ (h2 >>> 13), 3266489909);
      hex += ((h1 ^ h2) >>> 0).toString(16).padStart(8, '0');
    }
    return hex.slice(0, 64);
  }

  async function deriveAesKey(syncCode) {
    const subtle = getSubtle();
    if (!subtle || typeof TextEncoder === 'undefined') return null;
    const normalized = normalizeSyncCode(syncCode).toLowerCase();
    const rawMaterial = new TextEncoder().encode(`kana33-aes-v1:${normalized}`);
    const hash = await subtle.digest('SHA-256', rawMaterial);
    return subtle.importKey('raw', hash, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  }

  async function encryptSecretWithCode(plain, syncCode) {
    const text = String(plain || '').trim();
    if (!text) return '';
    const subtle = getSubtle();
    const key = await deriveAesKey(syncCode);
    if (!subtle || !key || typeof crypto === 'undefined' || !crypto.getRandomValues) {
      return '';
    }
    const iv = new Uint8Array(12);
    crypto.getRandomValues(iv);
    const encoded = new TextEncoder().encode(text);
    const cipherBuf = await subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);
    const cipherBytes = new Uint8Array(cipherBuf);
    const combined = new Uint8Array(iv.length + cipherBytes.length);
    combined.set(iv, 0);
    combined.set(cipherBytes, iv.length);
    return bytesToBase64(combined);
  }

  async function decryptSecretWithCode(cipherB64, syncCode) {
    if (!cipherB64 || typeof cipherB64 !== 'string') return '';
    const subtle = getSubtle();
    const key = await deriveAesKey(syncCode);
    if (!subtle || !key) return '';
    try {
      const combined = base64ToBytes(cipherB64);
      if (combined.length <= 12) return '';
      const iv = combined.slice(0, 12);
      const data = combined.slice(12);
      const plainBuf = await subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
      return new TextDecoder().decode(plainBuf);
    } catch (_) {
      return '';
    }
  }

  function getSyncLink(code) {
    if (typeof window === 'undefined' || !window.location) return '';
    const clean = normalizeSyncCode(code);
    if (!clean) return '';
    const url = new URL(window.location.href);
    url.searchParams.set('sync', clean);
    return url.toString();
  }

  function initDatabase() {
    if (typeof firebase === 'undefined' || typeof firebase.database !== 'function') {
      return null;
    }
    if (!firebase.apps || firebase.apps.length === 0) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    return firebase.database();
  }

  function createSyncManager(store, onStatusChange, onRemoteApplied) {
    let db = null;
    let activeRef = null;
    let activeValueHandler = null;
    let pushTimer = null;
    let activeCode = '';
    let unsubscribeStore = null;
    let lastPushedAt = 0;

    let status = {
      state: 'disconnected', // 'disconnected' | 'connecting' | 'synced' | 'syncing' | 'error'
      code: '',
      lastSyncedAt: 0,
      message: '기기 연동이 꺼져 있어요 (이 기기에만 저장)',
    };

    function emitStatus(partial) {
      status = Object.assign({}, status, partial);
      if (typeof onStatusChange === 'function') {
        onStatusChange(Object.assign({}, status));
      }
    }

    function getStatus() {
      return Object.assign({}, status);
    }

    function teardownListener() {
      if (pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
      }
      if (activeRef && activeValueHandler) {
        try {
          activeRef.off('value', activeValueHandler);
        } catch (_) {
          // ignore
        }
      }
      if (unsubscribeStore) {
        unsubscribeStore();
        unsubscribeStore = null;
      }
      activeRef = null;
      activeValueHandler = null;
      activeCode = '';
      lastPushedAt = 0;
    }

    function describeDatabaseError(err) {
      const code = err && err.code ? String(err.code).toLowerCase() : '';
      if (code.includes('permission')) {
        return '데이터베이스 권한 오류 (규칙/동기화 코드를 확인해 주세요)';
      }
      if (code.includes('network') || code.includes('unavailable')) {
        return '클라우드 서버에 잠시 연결할 수 없어요. 오프라인 로컬 저장은 계속됩니다.';
      }
      return err && err.message ? `동기화 오류: ${err.message}` : '동기화 연결에 실패했어요.';
    }

    async function buildEnvelope() {
      const st = store.getState();
      const updatedAt = st.updatedAt || Date.now();
      const payload = store.exportCloudPayload();
      const localKey = (st.settings && st.settings.aiApiKey) || '';
      const envelope = {
        version: 1,
        updatedAt,
        payload,
      };
      if (localKey && activeCode) {
        const encryptedAiKey = await encryptSecretWithCode(localKey, activeCode);
        if (encryptedAiKey) envelope.encryptedAiKey = encryptedAiKey;
      }
      return envelope;
    }

    async function pushNow() {
      if (!activeRef) return { ok: false, reason: 'disconnected' };
      emitStatus({ state: 'syncing', message: '클라우드에 저장하는 중...' });
      try {
        const envelope = await buildEnvelope();
        lastPushedAt = envelope.updatedAt;
        await activeRef.set(envelope);
        emitStatus({
          state: 'synced',
          code: activeCode,
          lastSyncedAt: Date.now(),
          message: '실시간 동기화 중 (모든 기기 자동 반영)',
        });
        return { ok: true };
      } catch (err) {
        emitStatus({
          state: 'error',
          message: describeDatabaseError(err),
        });
        return { ok: false, reason: err && err.code ? err.code : 'error' };
      }
    }

    function schedulePush() {
      if (!activeRef) return;
      if (pushTimer) clearTimeout(pushTimer);
      pushTimer = setTimeout(() => {
        pushTimer = null;
        pushNow();
      }, 400);
    }

    async function connect(rawCode) {
      const code = normalizeSyncCode(rawCode);
      if (code.length < 6) {
        emitStatus({
          state: 'error',
          message: '동기화 코드는 최소 6자 이상 입력해 주세요.',
        });
        return { ok: false, reason: 'invalid-code' };
      }

      teardownListener();
      if (!db) {
        db = initDatabase();
      }
      if (!db) {
        emitStatus({
          state: 'error',
          message: 'Firebase SDK를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.',
        });
        return { ok: false, reason: 'no-sdk' };
      }

      activeCode = code;
      emitStatus({
        state: 'connecting',
        code,
        message: '클라우드와 연결하고 기존 기록을 병합하는 중...',
      });

      try {
        const docId = await hashSyncCode(code);
        const ref = db.ref(`${COLLECTION_NAME}/${docId}`);
        activeRef = ref;

        store.updateSettings({ syncCode: code }, { silent: true, skipTimestamp: true });

        const snap = await ref.once('value');
        const existing = snap.val();
        if (existing && existing.payload) {
          // 기존 로컬 기록과 원격 기록을 손실 없이 병합
          store.mergeInitialCloudPayload(existing.payload, existing.updatedAt);

          // 원격에 E2E 암호화된 AI 키가 있고 로컬에 키가 없으면 복호화해 자동 적용
          const curSettings = store.getState().settings;
          if (existing.encryptedAiKey && !curSettings.aiApiKey) {
            const decryptedKey = await decryptSecretWithCode(existing.encryptedAiKey, code);
            if (decryptedKey) {
              store.updateSettings(
                {
                  aiApiKey: decryptedKey,
                  aiEnabled: true,
                  aiProvider: existing.payload.settings?.aiProvider || 'gemini-aistudio',
                  aiModel: existing.payload.settings?.aiModel || 'gemini-3.5-flash-lite',
                },
                { silent: true, skipTimestamp: true }
              );
            }
          }

          if (typeof onRemoteApplied === 'function') {
            onRemoteApplied();
          }
        }

        // 병합된 최신 상태를 클라우드에 저장
        const envelope = await buildEnvelope();
        lastPushedAt = envelope.updatedAt;
        await ref.set(envelope);

        // 로컬 변경 감지 시 자동 디바운스 업로드
        unsubscribeStore = store.onChange(() => {
          schedulePush();
        });

        // 원격 실시간 변경 감지
        activeValueHandler = async (liveSnap) => {
          const liveData = liveSnap.val();
          if (!liveData || !liveData.payload) return;
          if (liveData.updatedAt && liveData.updatedAt === lastPushedAt) return;

          const changed = store.applyRemoteCloudPayload(liveData.payload, liveData.updatedAt);
          if (liveData.encryptedAiKey) {
            const decryptedKey = await decryptSecretWithCode(liveData.encryptedAiKey, code);
            if (decryptedKey && decryptedKey !== store.getState().settings.aiApiKey) {
              store.updateSettings({ aiApiKey: decryptedKey }, { silent: true, skipTimestamp: true });
            }
          }
          if (changed) {
            emitStatus({
              state: 'synced',
              code: activeCode,
              lastSyncedAt: Date.now(),
              message: '다른 기기의 학습 기록을 자동으로 불러왔어요!',
            });
            if (typeof onRemoteApplied === 'function') {
              onRemoteApplied();
            }
          }
        };

        ref.on('value', activeValueHandler, (err) => {
          emitStatus({
            state: 'error',
            message: describeDatabaseError(err),
          });
        });

        emitStatus({
          state: 'synced',
          code: activeCode,
          lastSyncedAt: Date.now(),
          message: '실시간 동기화 중 (학습 기록 + AI 설정 자동 연동)',
        });
        return { ok: true, code };
      } catch (err) {
        teardownListener();
        emitStatus({
          state: 'error',
          message: describeDatabaseError(err),
        });
        return { ok: false, reason: err && err.code ? err.code : 'error' };
      }
    }

    function disconnect() {
      teardownListener();
      store.updateSettings({ syncCode: '' }, { silent: true, skipTimestamp: true });
      emitStatus({
        state: 'disconnected',
        code: '',
        lastSyncedAt: 0,
        message: '연동을 해제했어요. 현재 학습 기록은 이 기기에 그대로 유지됩니다.',
      });
    }

    return {
      connect,
      disconnect,
      pushNow,
      getStatus,
      generateSyncCode,
      getSyncLink,
      normalizeSyncCode,
    };
  }

  const exported = {
    FIREBASE_CONFIG,
    COLLECTION_NAME,
    normalizeSyncCode,
    generateSyncCode,
    hashSyncCode,
    encryptSecretWithCode,
    decryptSecretWithCode,
    getSyncLink,
    createSyncManager,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.sync = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
