(function (root) {
  'use strict';

  const FIREBASE_CONFIG = {
    apiKey: 'AIzaSyDGuiJZibtA6GE911WzO-TzJrtpgqrZJFo',
    authDomain: 'hiragana-33-noogooz.firebaseapp.com',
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

  async function hashSyncCode(code) {
    const normalized = normalizeSyncCode(code).toLowerCase();
    if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
      const data = new TextEncoder().encode(`kana33-sync-v1:${normalized}`);
      const digest = await crypto.subtle.digest('SHA-256', data);
      const bytes = Array.from(new Uint8Array(digest));
      return bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    // 비보안 컨텍스트(file:// 등) 폴백 64자 hex 생성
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

  function getSyncLink(code) {
    if (typeof window === 'undefined' || !window.location) return '';
    const clean = normalizeSyncCode(code);
    if (!clean) return '';
    const url = new URL(window.location.href);
    url.searchParams.set('sync', clean);
    return url.toString();
  }

  function initFirestore() {
    if (typeof firebase === 'undefined' || typeof firebase.firestore !== 'function') {
      return null;
    }
    if (!firebase.apps || firebase.apps.length === 0) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    return firebase.firestore();
  }

  function createSyncManager(store, onStatusChange, onRemoteApplied) {
    let db = null;
    let unsubscribeSnapshot = null;
    let pushTimer = null;
    let activeDocRef = null;
    let activeCode = '';
    let unsubscribeStore = null;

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
      if (unsubscribeSnapshot) {
        try {
          unsubscribeSnapshot();
        } catch (_) {
          // ignore
        }
        unsubscribeSnapshot = null;
      }
      if (unsubscribeStore) {
        unsubscribeStore();
        unsubscribeStore = null;
      }
      activeDocRef = null;
      activeCode = '';
    }

    function describeFirestoreError(err) {
      const code = err && err.code ? String(err.code) : '';
      if (code === 'permission-denied') {
        return 'Firestore 권한 오류 (데이터베이스 규칙/활성화 상태를 확인해 주세요)';
      }
      if (code === 'unavailable' || code === 'failed-precondition') {
        return '클라우드 서버에 잠시 연결할 수 없어요. 오프라인 로컬 저장은 계속됩니다.';
      }
      if (code === 'not-found') {
        return 'Firestore 데이터베이스가 아직 생성되지 않았어요.';
      }
      return err && err.message ? `동기화 오류: ${err.message}` : '동기화 연결에 실패했어요.';
    }

    async function pushNow() {
      if (!activeDocRef) return { ok: false, reason: 'disconnected' };
      const st = store.getState();
      const updatedAt = st.updatedAt || Date.now();
      const payload = store.exportCloudPayload();

      emitStatus({ state: 'syncing', message: '클라우드에 저장하는 중...' });
      try {
        await activeDocRef.set({
          version: 1,
          updatedAt,
          payload,
        });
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
          message: describeFirestoreError(err),
        });
        return { ok: false, reason: err && err.code ? err.code : 'error' };
      }
    }

    function schedulePush() {
      if (!activeDocRef) return;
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
        db = initFirestore();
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
        const docRef = db.collection(COLLECTION_NAME).doc(docId);
        activeDocRef = docRef;

        store.updateSettings({ syncCode: code }, { silent: true, skipTimestamp: true });

        const snap = await docRef.get();
        if (snap.exists) {
          const data = snap.data() || {};
          store.mergeInitialCloudPayload(data.payload, data.updatedAt);
          if (typeof onRemoteApplied === 'function') {
            onRemoteApplied();
          }
        }

        // 병합된 최신 상태를 클라우드에 저장해 다른 기기와 일치시킴
        await docRef.set({
          version: 1,
          updatedAt: store.getState().updatedAt || Date.now(),
          payload: store.exportCloudPayload(),
        });

        // 로컬 변경 감지 시 자동 디바운스 업로드
        unsubscribeStore = store.onChange(() => {
          schedulePush();
        });

        // 원격 실시간 변경 감지
        unsubscribeSnapshot = docRef.onSnapshot(
          (liveSnap) => {
            if (!liveSnap.exists || liveSnap.metadata.hasPendingWrites) return;
            const liveData = liveSnap.data() || {};
            const changed = store.applyRemoteCloudPayload(liveData.payload, liveData.updatedAt);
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
          },
          (err) => {
            emitStatus({
              state: 'error',
              message: describeFirestoreError(err),
            });
          }
        );

        emitStatus({
          state: 'synced',
          code: activeCode,
          lastSyncedAt: Date.now(),
          message: '실시간 동기화 중 (모든 기기 자동 반영)',
        });
        return { ok: true, code };
      } catch (err) {
        teardownListener();
        emitStatus({
          state: 'error',
          message: describeFirestoreError(err),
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
    getSyncLink,
    createSyncManager,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.sync = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
