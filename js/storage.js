(function (root) {
  'use strict';

  const STORAGE_KEY = 'kana33_app_state_v1';
  const charsetMod =
    (root.KanaApp && root.KanaApp.charset) ||
    (typeof require === 'function' ? require('./charset.js') : null);

  function createDefaultState() {
    return {
      version: 1,
      stats: {
        totalAnswered: 0,
        totalCorrect: 0,
        currentStreak: 0,
        bestStreak: 0,
      },
      charWeakness: {}, // { 'は': { wrong: 2, attempts: 5 } }
      wrongNotes: [], // [{ id, wrongCount, lastWrongAt, lastUserAnswer, item }]
      bookmarks: [], // [{ id, savedAt, item }]
      recentIds: {
        beginner: [],
        intermediate: [],
        advanced: [],
        all: [],
      },
      lastSetIds: {
        beginner: [],
        intermediate: [],
        advanced: [],
        all: [],
      },
      settings: {
        level: 'beginner',
        mode: 'reading',
        questionCount: 10,
        disabledBaseChars: [],
        unlockedExtraChars: [],
        aiEnabled: false,
        aiEndpoint: '',
        aiApiKey: '',
        aiModel: '',
        aiTimeoutMs: 4000,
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

  function mergeWithDefaults(parsed) {
    const def = createDefaultState();
    if (!parsed) return def;
    return {
      version: 1,
      stats: Object.assign(def.stats, parsed.stats && typeof parsed.stats === 'object' ? parsed.stats : {}),
      charWeakness: parsed.charWeakness && typeof parsed.charWeakness === 'object' ? parsed.charWeakness : {},
      wrongNotes: Array.isArray(parsed.wrongNotes) ? parsed.wrongNotes.filter((w) => w && w.id && w.item) : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks.filter((b) => b && b.id && b.item) : [],
      recentIds: {
        beginner: parsed.recentIds && Array.isArray(parsed.recentIds.beginner) ? parsed.recentIds.beginner : [],
        intermediate: parsed.recentIds && Array.isArray(parsed.recentIds.intermediate) ? parsed.recentIds.intermediate : [],
        advanced: parsed.recentIds && Array.isArray(parsed.recentIds.advanced) ? parsed.recentIds.advanced : [],
        all: parsed.recentIds && Array.isArray(parsed.recentIds.all) ? parsed.recentIds.all : [],
      },
      lastSetIds: {
        beginner: parsed.lastSetIds && Array.isArray(parsed.lastSetIds.beginner) ? parsed.lastSetIds.beginner : [],
        intermediate: parsed.lastSetIds && Array.isArray(parsed.lastSetIds.intermediate) ? parsed.lastSetIds.intermediate : [],
        advanced: parsed.lastSetIds && Array.isArray(parsed.lastSetIds.advanced) ? parsed.lastSetIds.advanced : [],
        all: parsed.lastSetIds && Array.isArray(parsed.lastSetIds.all) ? parsed.lastSetIds.all : [],
      },
      settings: Object.assign(def.settings, parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : {}),
    };
  }

  function cloneItemSnapshot(item) {
    return JSON.parse(JSON.stringify(item));
  }

  function createStorage(customBackend) {
    const backend =
      customBackend ||
      (typeof window !== 'undefined' && window.localStorage ? window.localStorage : null);

    let memoryFallback = null;
    let state = load();

    function load() {
      try {
        const raw = backend ? backend.getItem(STORAGE_KEY) : memoryFallback;
        return mergeWithDefaults(raw ? safeParse(raw) : null);
      } catch (_) {
        return createDefaultState();
      }
    }

    function save() {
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

    function recordAnswer(item, isCorrect, userAnswer) {
      state.stats.totalAnswered += 1;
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
          state.wrongNotes[existingIdx].item = cloneItemSnapshot(item);
          const [moved] = state.wrongNotes.splice(existingIdx, 1);
          state.wrongNotes.unshift(moved);
        } else {
          state.wrongNotes.unshift({
            id: item.id,
            wrongCount: 1,
            lastWrongAt: now,
            lastUserAnswer: String(userAnswer || ''),
            item: cloneItemSnapshot(item),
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
        item: cloneItemSnapshot(item),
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

    function updateSettings(partial) {
      if (!partial || typeof partial !== 'object') return state.settings;
      if (partial.aiTimeoutMs !== undefined) {
        const num = Number(partial.aiTimeoutMs);
        partial = Object.assign({}, partial, {
          aiTimeoutMs: Number.isFinite(num) ? Math.min(5000, Math.max(3000, num)) : 4000,
        });
      }
      state.settings = Object.assign({}, state.settings, partial);
      save();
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
          if (active.size <= 3) return false; // 최소 3자 유지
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
      getLastSetIds,
      setLastSetIds,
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
