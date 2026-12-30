(function (root) {
  'use strict';

  const STORAGE_KEY = 'kana33_app_state_v1';
  const charsetMod =
    (root.KanaApp && root.KanaApp.charset) ||
    (typeof require === 'function' ? require('./charset.js') : null);

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function createDefaultState() {
    return {
      version: 1,
      updatedAt: 0,
      stats: {
        totalAnswered: 0,
        totalCorrect: 0,
        currentStreak: 0,
        bestStreak: 0,
      },
      dailyProgress: {
        date: getTodayKey(),
        count: 0,
        goal: 20,
      },
      masteredWords: [], // 외운 단어 jp 문자열 배열
      verbProgress: {
        answered: 0,
        correct: 0,
        masteredIds: [],
        recentIds: [],
        showKanji: false,
      },
      aiCache: [], // 로컬 전용 검증 AI 문장 캐시 (최대 30개, 클라우드 미전송)
      charWeakness: {}, // { 'は': { wrong: 2, attempts: 5 } }
      wrongNotes: [], // [{ id, wrongCount, lastWrongAt, lastUserAnswer, item }]
      bookmarks: [], // [{ id, savedAt, item }]
      recentIds: {
        beginner: [],
        intermediate: [],
        advanced: [],
        all: [],
        basic_vocab: [],
        life_sentences: [],
      },
      lastSetIds: {
        beginner: [],
        intermediate: [],
        advanced: [],
        all: [],
        basic_vocab: [],
        life_sentences: [],
      },
      seenJp: [], // 전역 출제 문장 이력 (jpCompact 배열, 최대 1000개)
      settings: {
        level: 'beginner',
        mode: 'reading',
        questionCount: 10,
        disabledBaseChars: [],
        unlockedExtraChars: [],
        syncCode: '',
        aiEnabled: false,
        aiProvider: 'gemini-aistudio', // 'gemini-aistudio' | 'gemini-vertex-express' | 'openai-compat'
        aiEndpoint: '',
        aiApiKey: '',
        aiModel: 'gemini-3.5-flash-lite',
        aiTimeoutMs: 8000,
      },
    };
  }

  function safeParse(raw) {
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function normalizeLevelMap(src) {
    return {
      beginner: src && Array.isArray(src.beginner) ? src.beginner.slice() : [],
      intermediate: src && Array.isArray(src.intermediate) ? src.intermediate.slice() : [],
      advanced: src && Array.isArray(src.advanced) ? src.advanced.slice() : [],
      all: src && Array.isArray(src.all) ? src.all.slice() : [],
      basic_vocab: src && Array.isArray(src.basic_vocab) ? src.basic_vocab.slice() : [],
      life_sentences: src && Array.isArray(src.life_sentences) ? src.life_sentences.slice() : [],
    };
  }

  function normalizeDailyProgress(src) {
    const today = getTodayKey();
    const rawGoal = src && Number.isFinite(Number(src.goal)) ? Number(src.goal) : 20;
    const goal = Math.min(100, Math.max(5, Math.round(rawGoal)));
    if (src && src.date === today) {
      const count = Number.isFinite(Number(src.count)) ? Math.max(0, Math.floor(Number(src.count))) : 0;
      return { date: today, count, goal };
    }
    return { date: today, count: 0, goal };
  }

  function normalizeVerbProgress(src) {
    const s = src && typeof src === 'object' ? src : {};
    return {
      answered: Number.isFinite(Number(s.answered)) ? Math.max(0, Math.floor(Number(s.answered))) : 0,
      correct: Number.isFinite(Number(s.correct)) ? Math.max(0, Math.floor(Number(s.correct))) : 0,
      masteredIds: Array.isArray(s.masteredIds)
        ? s.masteredIds.filter((id) => typeof id === 'string' && id.length > 0)
        : [],
      recentIds: Array.isArray(s.recentIds)
        ? s.recentIds.filter((id) => typeof id === 'string' && id.length > 0).slice(-100)
        : [],
      showKanji: Boolean(s.showKanji),
    };
  }

  function mergeWithDefaults(parsed) {
    const def = createDefaultState();
    if (!parsed) return def;
    const settings = Object.assign(
      def.settings,
      parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : {}
    );
    if (!settings.aiProvider || settings.aiProvider === 'gemini-vertex-express') {
      settings.aiProvider = 'gemini-aistudio';
    }
    if (!settings.aiModel || /^gemini-2\.5-flash/.test(settings.aiModel)) {
      settings.aiModel = settings.aiProvider === 'openai-compat' ? 'gpt-4o-mini' : 'gemini-3.5-flash-lite';
    }
    if (settings.aiEndpoint && settings.aiEndpoint.includes('aiplatform.googleapis.com')) {
      settings.aiEndpoint = '';
    }
    const rawTimeout = Number(settings.aiTimeoutMs);
    if (!Number.isFinite(rawTimeout) || rawTimeout <= 5000) {
      settings.aiTimeoutMs = 8000;
    } else {
      settings.aiTimeoutMs = Math.min(12000, Math.max(4000, rawTimeout));
    }
    return {
      version: 1,
      updatedAt: Number.isFinite(Number(parsed.updatedAt)) ? Number(parsed.updatedAt) : 0,
      stats: Object.assign(def.stats, parsed.stats && typeof parsed.stats === 'object' ? parsed.stats : {}),
      dailyProgress: normalizeDailyProgress(parsed.dailyProgress),
      masteredWords: Array.isArray(parsed.masteredWords)
        ? parsed.masteredWords.filter((s) => typeof s === 'string' && s.length > 0)
        : [],
      verbProgress: normalizeVerbProgress(parsed.verbProgress),
      aiCache: Array.isArray(parsed.aiCache)
        ? parsed.aiCache.filter((e) => e && typeof e === 'object' && e.item && e.item.jp).slice(-30)
        : [],
      charWeakness: parsed.charWeakness && typeof parsed.charWeakness === 'object' ? parsed.charWeakness : {},
      wrongNotes: Array.isArray(parsed.wrongNotes) ? parsed.wrongNotes.filter((w) => w && w.id && w.item) : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks.filter((b) => b && b.id && b.item) : [],
      recentIds: normalizeLevelMap(parsed.recentIds),
      lastSetIds: normalizeLevelMap(parsed.lastSetIds),
      seenJp: Array.isArray(parsed.seenJp)
        ? parsed.seenJp.filter((s) => typeof s === 'string' && s.length > 0).slice(-1000)
        : [],
      settings,
    };
  }

  function cloneSnapshot(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeUniqueStrings(a, b) {
    const out = [];
    const seen = new Set();
    for (const list of [a, b]) {
      if (!Array.isArray(list)) continue;
      for (const item of list) {
        if (typeof item !== 'string' || !item || seen.has(item)) continue;
        seen.add(item);
        out.push(item);
      }
    }
    return out;
  }

  function createStorage(customBackend) {
    const backend =
      customBackend ||
      (typeof window !== 'undefined' && window.localStorage ? window.localStorage : null);

    let memoryFallback = null;
    let state = load();
    let listeners = [];
    let suppressNotify = false;

    function load() {
      try {
        const raw = backend ? backend.getItem(STORAGE_KEY) : memoryFallback;
        return mergeWithDefaults(raw ? safeParse(raw) : null);
      } catch (_) {
        return createDefaultState();
      }
    }

    function persistOnly() {
      try {
        const serialized = JSON.stringify(state);
        if (backend) {
          backend.setItem(STORAGE_KEY, serialized);
        } else {
          memoryFallback = serialized;
        }
      } catch (_) {
        // QuotaExceeded 등 저장 실패 시 앱 동작은 유지
      }
    }

    function save(options) {
      const opts = options || {};
      if (!opts.skipTimestamp) {
        state.updatedAt = Date.now();
      }
      persistOnly();
      if (!suppressNotify && !opts.silent) {
        for (const fn of listeners) {
          try {
            fn(state);
          } catch (_) {
            // ignore listener errors
          }
        }
      }
    }

    function onChange(listener) {
      if (typeof listener !== 'function') return () => {};
      listeners.push(listener);
      return () => {
        listeners = listeners.filter((fn) => fn !== listener);
      };
    }

    function getState() {
      return state;
    }

    function getStats() {
      const { totalAnswered, totalCorrect, currentStreak, bestStreak } = state.stats;
      const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
      return { totalAnswered, totalCorrect, currentStreak, bestStreak, accuracy };
    }

    function getActiveCharset() {
      const disabled = new Set(state.settings.disabledBaseChars || []);
      const unlocked = new Set(state.settings.unlockedExtraChars || []);
      const active = new Set();
      for (const ch of charsetMod.ALLOWED_33_CHARS) {
        if (!disabled.has(ch)) active.add(ch);
      }
      for (const ch of unlocked) {
        active.add(ch);
      }
      return active;
    }

    function isStrict33Mode() {
      const active = getActiveCharset();
      return charsetMod.isSameAs33Set(active);
    }

    function exportCloudPayload() {
      const safeSettings = cloneSnapshot(state.settings || {});
      // API 키와 동기화 코드 자체는 클라우드 문서에 저장하지 않음 (보안)
      delete safeSettings.aiApiKey;
      delete safeSettings.syncCode;
      return {
        stats: cloneSnapshot(state.stats),
        dailyProgress: cloneSnapshot(normalizeDailyProgress(state.dailyProgress)),
        masteredWords: cloneSnapshot(state.masteredWords || []),
        verbProgress: cloneSnapshot(normalizeVerbProgress(state.verbProgress)),
        charWeakness: cloneSnapshot(state.charWeakness),
        wrongNotes: cloneSnapshot(state.wrongNotes),
        bookmarks: cloneSnapshot(state.bookmarks),
        recentIds: cloneSnapshot(state.recentIds),
        lastSetIds: cloneSnapshot(state.lastSetIds),
        seenJp: cloneSnapshot(state.seenJp || []),
        settings: safeSettings,
      };
    }

    /**
     * 최초 기기 연동 시 기존 로컬 기록과 원격 기록을 손실 없이 스마트 병합한다.
     */
    function mergeInitialCloudPayload(remotePayload, remoteUpdatedAt) {
      if (!remotePayload || typeof remotePayload !== 'object') return false;
      const local = state;
      const remote = mergeWithDefaults(remotePayload);

      // stats: 누적 최대값 보존 (동일 기기 중복 가산 방지)
      const mergedStats = {
        totalAnswered: Math.max(local.stats.totalAnswered || 0, remote.stats.totalAnswered || 0),
        totalCorrect: Math.max(local.stats.totalCorrect || 0, remote.stats.totalCorrect || 0),
        currentStreak: (remoteUpdatedAt || 0) >= (local.updatedAt || 0)
          ? remote.stats.currentStreak || 0
          : local.stats.currentStreak || 0,
        bestStreak: Math.max(local.stats.bestStreak || 0, remote.stats.bestStreak || 0),
      };
      if (mergedStats.totalCorrect > mergedStats.totalAnswered) {
        mergedStats.totalAnswered = mergedStats.totalCorrect;
      }

      // charWeakness: 글자별 최대 wrong / attempts 보존
      const mergedWeak = cloneSnapshot(local.charWeakness || {});
      for (const [ch, rData] of Object.entries(remote.charWeakness || {})) {
        if (!rData || typeof rData !== 'object') continue;
        const lData = mergedWeak[ch] || { wrong: 0, attempts: 0 };
        mergedWeak[ch] = {
          wrong: Math.max(lData.wrong || 0, rData.wrong || 0),
          attempts: Math.max(lData.attempts || 0, rData.attempts || 0),
        };
      }

      // wrongNotes: id 기준 합집합 (최신/오답수 큰 쪽 유지)
      const wrongMap = new Map();
      for (const entry of local.wrongNotes.concat(remote.wrongNotes)) {
        if (!entry || !entry.id || !entry.item) continue;
        const prev = wrongMap.get(entry.id);
        if (!prev) {
          wrongMap.set(entry.id, cloneSnapshot(entry));
        } else {
          const newer = (entry.lastWrongAt || 0) >= (prev.lastWrongAt || 0) ? entry : prev;
          wrongMap.set(entry.id, {
            id: entry.id,
            wrongCount: Math.max(prev.wrongCount || 1, entry.wrongCount || 1),
            lastWrongAt: Math.max(prev.lastWrongAt || 0, entry.lastWrongAt || 0),
            lastUserAnswer: newer.lastUserAnswer || '',
            item: cloneSnapshot(newer.item),
          });
        }
      }
      const mergedWrongs = Array.from(wrongMap.values())
        .sort((a, b) => (b.lastWrongAt || 0) - (a.lastWrongAt || 0))
        .slice(0, 200);

      // bookmarks: id 기준 합집합
      const bmMap = new Map();
      for (const entry of local.bookmarks.concat(remote.bookmarks)) {
        if (!entry || !entry.id || !entry.item) continue;
        const prev = bmMap.get(entry.id);
        if (!prev || (entry.savedAt || 0) > (prev.savedAt || 0)) {
          bmMap.set(entry.id, cloneSnapshot(entry));
        }
      }
      const mergedBookmarks = Array.from(bmMap.values()).sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));

      // recentIds / lastSetIds
      const mergedRecent = {
        beginner: mergeUniqueStrings(local.recentIds.beginner, remote.recentIds.beginner),
        intermediate: mergeUniqueStrings(local.recentIds.intermediate, remote.recentIds.intermediate),
        advanced: mergeUniqueStrings(local.recentIds.advanced, remote.recentIds.advanced),
        all: mergeUniqueStrings(local.recentIds.all, remote.recentIds.all),
        basic_vocab: mergeUniqueStrings(local.recentIds.basic_vocab, remote.recentIds.basic_vocab),
        life_sentences: mergeUniqueStrings(local.recentIds.life_sentences, remote.recentIds.life_sentences),
      };
      const mergedLastSet = (remoteUpdatedAt || 0) >= (local.updatedAt || 0)
        ? remote.lastSetIds
        : local.lastSetIds;
      const mergedSeenJp = mergeUniqueStrings(local.seenJp, remote.seenJp).slice(-1000);

      // settings: 해금 글자는 합집합, 로컬 aiApiKey & syncCode는 절대 덮어쓰지 않음
      const localApiKey = local.settings.aiApiKey || '';
      const localSyncCode = local.settings.syncCode || '';
      const preferRemote = (remoteUpdatedAt || 0) > (local.updatedAt || 0);
      const baseSettings = preferRemote ? remote.settings : local.settings;
      const mergedSettings = Object.assign({}, createDefaultState().settings, baseSettings, {
        unlockedExtraChars: mergeUniqueStrings(
          local.settings.unlockedExtraChars,
          remote.settings.unlockedExtraChars
        ),
        disabledBaseChars: mergeUniqueStrings(
          local.settings.disabledBaseChars,
          remote.settings.disabledBaseChars
        ).filter((ch) => charsetMod.ALLOWED_33_SET.has(ch)),
        aiApiKey: localApiKey,
        syncCode: localSyncCode,
      });

      const mergedDaily = {
        date: getTodayKey(),
        count: Math.max(
          normalizeDailyProgress(local.dailyProgress).count,
          normalizeDailyProgress(remote.dailyProgress).count
        ),
        goal: (remoteUpdatedAt || 0) >= (local.updatedAt || 0)
          ? normalizeDailyProgress(remote.dailyProgress).goal
          : normalizeDailyProgress(local.dailyProgress).goal,
      };
      const mergedMastered = mergeUniqueStrings(local.masteredWords, remote.masteredWords);
      const localVp = normalizeVerbProgress(local.verbProgress);
      const remoteVp = normalizeVerbProgress(remote.verbProgress);
      const mergedVerbProgress = {
        answered: Math.max(localVp.answered, remoteVp.answered),
        correct: Math.max(localVp.correct, remoteVp.correct),
        masteredIds: mergeUniqueStrings(localVp.masteredIds, remoteVp.masteredIds),
        recentIds: mergeUniqueStrings(localVp.recentIds, remoteVp.recentIds).slice(-100),
        showKanji: (remoteUpdatedAt || 0) >= (local.updatedAt || 0) ? remoteVp.showKanji : localVp.showKanji,
      };
      const localAiCache = Array.isArray(local.aiCache) ? local.aiCache.slice(-30) : [];

      state = {
        version: 1,
        updatedAt: Math.max(Date.now(), remoteUpdatedAt || 0),
        stats: mergedStats,
        dailyProgress: mergedDaily,
        masteredWords: mergedMastered,
        verbProgress: mergedVerbProgress,
        aiCache: localAiCache,
        charWeakness: mergedWeak,
        wrongNotes: mergedWrongs,
        bookmarks: mergedBookmarks,
        recentIds: mergedRecent,
        lastSetIds: mergedLastSet,
        seenJp: mergedSeenJp,
        settings: mergedSettings,
      };
      save({ silent: true, skipTimestamp: true });
      return true;
    }

    /**
     * 실시간 동기화 중 다른 기기에서 더 최신 스냅샷이 도착했을 때 적용한다.
     * (오답 삭제 / 즐겨찾기 해제 / 문자셋 복원도 그대로 반영, 로컬 aiApiKey/syncCode/aiCache 보존)
     */
    function applyRemoteCloudPayload(remotePayload, remoteUpdatedAt) {
      if (!remotePayload || typeof remotePayload !== 'object') return false;
      const rTime = Number(remoteUpdatedAt) || 0;
      if (rTime <= (state.updatedAt || 0)) return false;

      const localApiKey = state.settings.aiApiKey || '';
      const localSyncCode = state.settings.syncCode || '';
      const localAiCache = Array.isArray(state.aiCache) ? state.aiCache.slice(-30) : [];
      const next = mergeWithDefaults(remotePayload);
      next.updatedAt = rTime;
      next.aiCache = localAiCache;
      next.settings.aiApiKey = localApiKey;
      next.settings.syncCode = localSyncCode;

      suppressNotify = true;
      state = next;
      save({ silent: true, skipTimestamp: true });
      suppressNotify = false;
      return true;
    }

    function recordAnswer(item, isCorrect, userAnswer) {
      state.stats.totalAnswered += 1;
      state.dailyProgress = normalizeDailyProgress(state.dailyProgress);
      state.dailyProgress.count += 1;
      if (isCorrect) {
        state.stats.totalCorrect += 1;
        state.stats.currentStreak += 1;
        if (state.stats.currentStreak > state.stats.bestStreak) {
          state.stats.bestStreak = state.stats.currentStreak;
        }
      } else {
        state.stats.currentStreak = 0;
      }

      const activeSet = getActiveCharset();
      const chars = charsetMod.extractKanaChars(item.jp, activeSet);
      for (const ch of chars) {
        if (!state.charWeakness[ch]) {
          state.charWeakness[ch] = { wrong: 0, attempts: 0 };
        }
        state.charWeakness[ch].attempts += 1;
        if (!isCorrect) {
          state.charWeakness[ch].wrong += 1;
        }
      }

      if (!isCorrect) {
        const existingIdx = state.wrongNotes.findIndex((entry) => entry.id === item.id);
        const now = Date.now();
        if (existingIdx >= 0) {
          state.wrongNotes[existingIdx].wrongCount += 1;
          state.wrongNotes[existingIdx].lastWrongAt = now;
          state.wrongNotes[existingIdx].lastUserAnswer = String(userAnswer || '');
          state.wrongNotes[existingIdx].item = cloneSnapshot(item);
          const [moved] = state.wrongNotes.splice(existingIdx, 1);
          state.wrongNotes.unshift(moved);
        } else {
          state.wrongNotes.unshift({
            id: item.id,
            wrongCount: 1,
            lastWrongAt: now,
            lastUserAnswer: String(userAnswer || ''),
            item: cloneSnapshot(item),
          });
        }
        if (state.wrongNotes.length > 200) {
          state.wrongNotes.length = 200;
        }
      }

      save();
      return getStats();
    }

    function getWrongNotes() {
      return state.wrongNotes;
    }

    function removeWrongNote(itemId) {
      state.wrongNotes = state.wrongNotes.filter((entry) => entry.id !== itemId);
      save();
    }

    function clearWrongNotes() {
      state.wrongNotes = [];
      save();
    }

    function isBookmarked(itemId) {
      return state.bookmarks.some((entry) => entry.id === itemId);
    }

    function toggleBookmark(item) {
      const idx = state.bookmarks.findIndex((entry) => entry.id === item.id);
      if (idx >= 0) {
        state.bookmarks.splice(idx, 1);
        save();
        return false;
      }
      state.bookmarks.unshift({
        id: item.id,
        savedAt: Date.now(),
        item: cloneSnapshot(item),
      });
      save();
      return true;
    }

    function getBookmarks() {
      return state.bookmarks;
    }

    function getWeakChars(limit) {
      const max = typeof limit === 'number' ? limit : 5;
      const entries = Object.entries(state.charWeakness)
        .filter(([, data]) => data && data.wrong > 0 && data.attempts > 0)
        .map(([char, data]) => ({
          char,
          wrong: data.wrong,
          attempts: data.attempts,
          rate: Math.round((data.wrong / data.attempts) * 100),
        }))
        .sort((a, b) => {
          if (b.wrong !== a.wrong) return b.wrong - a.wrong;
          return b.rate - a.rate;
        });
      return entries.slice(0, max);
    }

    function getRecentIds(level) {
      return Array.isArray(state.recentIds[level]) ? state.recentIds[level].slice() : [];
    }

    function pushRecentIds(level, ids, maxKeep) {
      const keep = typeof maxKeep === 'number' ? maxKeep : 30;
      const current = Array.isArray(state.recentIds[level]) ? state.recentIds[level] : [];
      const merged = current.concat(ids);
      const uniqueFromEnd = [];
      const seen = new Set();
      for (let i = merged.length - 1; i >= 0; i--) {
        const id = merged[i];
        if (!seen.has(id)) {
          seen.add(id);
          uniqueFromEnd.unshift(id);
        }
        if (uniqueFromEnd.length >= keep) break;
      }
      state.recentIds[level] = uniqueFromEnd;
      save();
    }

    function resetRecentIds(level) {
      state.recentIds[level] = [];
      save();
    }

    function removeRecentIds(level, ids) {
      if (!Array.isArray(ids) || ids.length === 0) return;
      const current = Array.isArray(state.recentIds[level]) ? state.recentIds[level] : [];
      if (current.length === 0) return;
      const toRemove = new Set(ids.filter((id) => typeof id === 'string' && id));
      if (toRemove.size === 0) return;
      const filtered = current.filter((id) => !toRemove.has(id));
      if (filtered.length !== current.length) {
        state.recentIds[level] = filtered;
        save();
      }
    }

    function getLastSetIds(level) {
      return state.lastSetIds && Array.isArray(state.lastSetIds[level])
        ? state.lastSetIds[level].slice()
        : [];
    }

    function setLastSetIds(level, ids) {
      if (!state.lastSetIds) {
        state.lastSetIds = { beginner: [], intermediate: [], advanced: [], all: [] };
      }
      state.lastSetIds[level] = Array.isArray(ids) ? ids.slice() : [];
      save();
    }

    function getSeenJp() {
      return Array.isArray(state.seenJp) ? state.seenJp.slice() : [];
    }

    function addSeenJp(compacts) {
      if (!Array.isArray(compacts) || compacts.length === 0) return;
      const current = Array.isArray(state.seenJp) ? state.seenJp : [];
      const seen = new Set(current);
      let changed = false;
      for (const raw of compacts) {
        const clean = typeof raw === 'string' ? raw.trim() : '';
        if (clean && !seen.has(clean)) {
          seen.add(clean);
          current.push(clean);
          changed = true;
        }
      }
      if (current.length > 1000) {
        state.seenJp = current.slice(-1000);
        changed = true;
      } else {
        state.seenJp = current;
      }
      if (changed) save();
    }

    function removeSeenJp(compacts) {
      if (!Array.isArray(compacts) || compacts.length === 0) return;
      const toRemove = new Set(compacts.filter((s) => typeof s === 'string' && s));
      if (toRemove.size === 0) return;
      const current = Array.isArray(state.seenJp) ? state.seenJp : [];
      const filtered = current.filter((s) => !toRemove.has(s));
      if (filtered.length !== current.length) {
        state.seenJp = filtered;
        save();
      }
    }

    function getDailyProgress() {
      state.dailyProgress = normalizeDailyProgress(state.dailyProgress);
      return Object.assign({}, state.dailyProgress);
    }

    function setDailyGoal(goal) {
      const num = Number(goal);
      const clamped = Number.isFinite(num) ? Math.min(100, Math.max(5, Math.round(num))) : 20;
      state.dailyProgress = normalizeDailyProgress(state.dailyProgress);
      state.dailyProgress.goal = clamped;
      save();
      return Object.assign({}, state.dailyProgress);
    }

    function getMasteredWords() {
      return Array.isArray(state.masteredWords) ? state.masteredWords.slice() : [];
    }

    function isWordMastered(jp) {
      if (typeof jp !== 'string' || !jp) return false;
      return Array.isArray(state.masteredWords) && state.masteredWords.includes(jp);
    }

    function toggleMasteredWord(jp) {
      if (typeof jp !== 'string' || !jp) return false;
      if (!Array.isArray(state.masteredWords)) state.masteredWords = [];
      const idx = state.masteredWords.indexOf(jp);
      if (idx >= 0) {
        state.masteredWords.splice(idx, 1);
        save();
        return false;
      }
      state.masteredWords.push(jp);
      save();
      return true;
    }

    function getVerbProgress() {
      state.verbProgress = normalizeVerbProgress(state.verbProgress);
      return cloneSnapshot(state.verbProgress);
    }

    function recordVerbAnswer(verbId, isCorrect) {
      state.verbProgress = normalizeVerbProgress(state.verbProgress);
      state.verbProgress.answered += 1;
      if (isCorrect) state.verbProgress.correct += 1;

      state.stats.totalAnswered += 1;
      state.dailyProgress = normalizeDailyProgress(state.dailyProgress);
      state.dailyProgress.count += 1;
      if (isCorrect) {
        state.stats.totalCorrect += 1;
        state.stats.currentStreak += 1;
        if (state.stats.currentStreak > state.stats.bestStreak) {
          state.stats.bestStreak = state.stats.currentStreak;
        }
      } else {
        state.stats.currentStreak = 0;
      }

      if (typeof verbId === 'string' && verbId) {
        pushRecentVerbIds([verbId], 90);
        return getVerbProgress();
      }
      save();
      return getVerbProgress();
    }

    function isVerbMastered(verbId) {
      if (typeof verbId !== 'string' || !verbId) return false;
      state.verbProgress = normalizeVerbProgress(state.verbProgress);
      return state.verbProgress.masteredIds.includes(verbId);
    }

    function toggleMasteredVerb(verbId) {
      if (typeof verbId !== 'string' || !verbId) return false;
      state.verbProgress = normalizeVerbProgress(state.verbProgress);
      const idx = state.verbProgress.masteredIds.indexOf(verbId);
      if (idx >= 0) {
        state.verbProgress.masteredIds.splice(idx, 1);
        save();
        return false;
      }
      state.verbProgress.masteredIds.push(verbId);
      save();
      return true;
    }

    function pushRecentVerbIds(ids, maxKeep) {
      if (!Array.isArray(ids) || ids.length === 0) return;
      const keep = typeof maxKeep === 'number' ? maxKeep : 30;
      state.verbProgress = normalizeVerbProgress(state.verbProgress);
      const merged = state.verbProgress.recentIds.concat(ids.filter((id) => typeof id === 'string' && id));
      const uniqueFromEnd = [];
      const seen = new Set();
      for (let i = merged.length - 1; i >= 0; i--) {
        const id = merged[i];
        if (!seen.has(id)) {
          seen.add(id);
          uniqueFromEnd.unshift(id);
        }
        if (uniqueFromEnd.length >= keep) break;
      }
      state.verbProgress.recentIds = uniqueFromEnd;
      save();
    }

    function resetRecentVerbIds() {
      state.verbProgress = normalizeVerbProgress(state.verbProgress);
      state.verbProgress.recentIds = [];
      save();
    }

    function setVerbShowKanji(flag) {
      state.verbProgress = normalizeVerbProgress(state.verbProgress);
      state.verbProgress.showKanji = Boolean(flag);
      save();
      return state.verbProgress.showKanji;
    }

    function getAiCache() {
      return Array.isArray(state.aiCache) ? cloneSnapshot(state.aiCache) : [];
    }

    function setAiCache(list) {
      state.aiCache = Array.isArray(list)
        ? list.filter((e) => e && typeof e === 'object' && e.item && e.item.jp).slice(-30)
        : [];
      persistOnly();
    }

    function updateSettings(partial, options) {
      if (!partial || typeof partial !== 'object') return state.settings;
      if (partial.aiTimeoutMs !== undefined) {
        const num = Number(partial.aiTimeoutMs);
        partial = Object.assign({}, partial, {
          aiTimeoutMs: Number.isFinite(num) ? Math.min(12000, Math.max(4000, num)) : 8000,
        });
      }
      state.settings = Object.assign({}, state.settings, partial);
      save(options);
      return state.settings;
    }

    function toggleCharsetChar(ch) {
      const isBase33 = charsetMod.ALLOWED_33_SET.has(ch);
      if (isBase33) {
        const disabled = new Set(state.settings.disabledBaseChars || []);
        if (disabled.has(ch)) {
          disabled.delete(ch);
        } else {
          const active = getActiveCharset();
          if (active.size <= 3) return false;
          disabled.add(ch);
        }
        state.settings.disabledBaseChars = Array.from(disabled);
      } else {
        const unlocked = new Set(state.settings.unlockedExtraChars || []);
        if (unlocked.has(ch)) {
          unlocked.delete(ch);
        } else {
          unlocked.add(ch);
        }
        state.settings.unlockedExtraChars = Array.from(unlocked);
      }
      save();
      return true;
    }

    function resetCharsetTo33() {
      state.settings.disabledBaseChars = [];
      state.settings.unlockedExtraChars = [];
      save();
    }

    return {
      STORAGE_KEY,
      getState,
      getStats,
      getActiveCharset,
      isStrict33Mode,
      onChange,
      exportCloudPayload,
      mergeInitialCloudPayload,
      applyRemoteCloudPayload,
      recordAnswer,
      getWrongNotes,
      removeWrongNote,
      clearWrongNotes,
      isBookmarked,
      toggleBookmark,
      getBookmarks,
      getWeakChars,
      getRecentIds,
      pushRecentIds,
      resetRecentIds,
      removeRecentIds,
      getLastSetIds,
      setLastSetIds,
      getSeenJp,
      addSeenJp,
      removeSeenJp,
      getDailyProgress,
      setDailyGoal,
      getMasteredWords,
      isWordMastered,
      toggleMasteredWord,
      getVerbProgress,
      recordVerbAnswer,
      isVerbMastered,
      toggleMasteredVerb,
      pushRecentVerbIds,
      resetRecentVerbIds,
      setVerbShowKanji,
      getAiCache,
      setAiCache,
      updateSettings,
      toggleCharsetChar,
      resetCharsetTo33,
    };
  }

  const exported = {
    STORAGE_KEY,
    createStorage,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.storage = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
