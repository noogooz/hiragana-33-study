(function (root) {
  'use strict';

  const charsetMod =
    (root.KanaApp && root.KanaApp.charset) ||
    (typeof require === 'function' ? require('./charset.js') : null);
  const corpusMod =
    (root.KanaApp && root.KanaApp.corpus) ||
    (typeof require === 'function' ? require('./corpus.js') : null);

  const CODE_LEAK_RE = /```|<\/?[a-z][^>]*>|\{\s*"|\bfunction\b|\bconst\b|\blet\b|\breturn\b/i;

  function fisherYatesShuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function isValidItemStructure(item) {
    if (!item || typeof item !== 'object') return false;
    const reqStrings = ['id', 'level', 'jp', 'readingKo', 'meaningKo'];
    for (const key of reqStrings) {
      if (typeof item[key] !== 'string' || item[key].trim().length === 0) return false;
      if (CODE_LEAK_RE.test(item[key])) return false;
    }
    if (!Array.isArray(item.tokens) || item.tokens.length === 0) return false;
    for (const t of item.tokens) {
      if (!t || typeof t.jp !== 'string' || typeof t.readingKo !== 'string' || typeof t.meaningKo !== 'string') {
        return false;
      }
      if (CODE_LEAK_RE.test(t.jp) || CODE_LEAK_RE.test(t.readingKo) || CODE_LEAK_RE.test(t.meaningKo)) {
        return false;
      }
    }
    return true;
  }

  function passesCharsetGate(item, activeCharset, isStrict33) {
    if (!isValidItemStructure(item)) return false;
    const strict = isStrict33 !== undefined ? isStrict33 : charsetMod.isSameAs33Set(activeCharset);
    const check = (txt) => (strict ? charsetMod.isStrictlyAllowed33(txt) : charsetMod.isAllowedByCharset(txt, activeCharset));

    if (!check(item.jp)) return false;
    if (item.jpCompact && !check(item.jpCompact)) return false;
    for (const t of item.tokens) {
      if (!check(t.jp)) return false;
    }
    return true;
  }

  function getEligiblePool(level, activeCharset, isStrict33) {
    const strict = isStrict33 !== undefined ? isStrict33 : charsetMod.isSameAs33Set(activeCharset);
    const source = strict
      ? corpusMod.CORPUS_33
      : corpusMod.CORPUS_33.concat(corpusMod.CORPUS_UNLOCKABLE);

    return source.filter((item) => {
      if (level && level !== 'all' && item.level !== level) return false;
      return passesCharsetGate(item, activeCharset, strict);
    });
  }

  function getAllEligibleCount(activeCharset, isStrict33) {
    return getEligiblePool('all', activeCharset, isStrict33).length;
  }

  function getUnlockedExtraCharsSet(storage) {
    const unlockedList = (storage.getState().settings && storage.getState().settings.unlockedExtraChars) || [];
    return new Set(unlockedList);
  }

  function getItemUnlockedChars(item, unlockedExtraSet) {
    if (!item || typeof item.jp !== 'string' || !(unlockedExtraSet instanceof Set) || unlockedExtraSet.size === 0) {
      return [];
    }
    const found = [];
    const seen = new Set();
    for (const ch of item.jp) {
      if (unlockedExtraSet.has(ch) && !seen.has(ch)) {
        seen.add(ch);
        found.push(ch);
      }
    }
    return found;
  }

  function buildChoices(item, mode, pool) {
    const isReading = mode === 'reading';
    const answerText = isReading ? item.readingKo : item.meaningKo;
    const curated = isReading ? item.distractorsReading : item.distractorsMeaning;

    const distractors = [];
    const used = new Set([answerText.trim()]);

    if (Array.isArray(curated)) {
      for (const d of curated) {
        const clean = String(d || '').trim();
        if (clean && !used.has(clean)) {
          used.add(clean);
          distractors.push(clean);
        }
        if (distractors.length >= 3) break;
      }
    }

    if (distractors.length < 3) {
      const candidates = fisherYatesShuffle(pool.concat(corpusMod.CORPUS_33));
      for (const cand of candidates) {
        if (cand.id === item.id) continue;
        const text = String(isReading ? cand.readingKo : cand.meaningKo || '').trim();
        if (text && !used.has(text)) {
          used.add(text);
          distractors.push(text);
        }
        if (distractors.length >= 3) break;
      }
    }

    const options = fisherYatesShuffle([answerText].concat(distractors.slice(0, 3))).map((text) => ({
      text,
      isCorrect: text === answerText,
    }));

    return { options, answerText };
  }

  function assignQuestionModes(items, requestedMode) {
    if (requestedMode !== 'mix') {
      return items.map(() => requestedMode);
    }
    const modes = ['reading', 'meaning', 'speech'];
    const result = [];
    for (let i = 0; i < items.length; i++) {
      result.push(modes[i % modes.length]);
    }
    return fisherYatesShuffle(result);
  }

  function createGenerator(storage) {
    let aiPrefetchBuffer = []; // { level, item }
    let activeController = null;
    let prefetchStatus = {
      state: 'idle', // 'idle' | 'loading' | 'ready' | 'fallback' | 'error'
      message: '로컬 검증 풀 즉시 출제 중 (0초 대기)',
      bufferedCount: 0,
      lastUpdatedAt: 0,
    };

    function getPrefetchStatus() {
      return Object.assign({}, prefetchStatus, { bufferedCount: aiPrefetchBuffer.length });
    }

    function clearAiBuffer() {
      aiPrefetchBuffer = [];
      prefetchStatus = {
        state: 'idle',
        message: 'AI 버퍼를 비웠어요. 로컬 검증 풀을 사용합니다.',
        bufferedCount: 0,
        lastUpdatedAt: Date.now(),
      };
    }

    function getUnlockedMatchingItems(level) {
      const activeCharset = storage.getActiveCharset();
      const strict = storage.isStrict33Mode();
      const unlockedExtraSet = getUnlockedExtraCharsSet(storage);
      if (unlockedExtraSet.size === 0) return [];
      const pool = getEligiblePool(level || 'all', activeCharset, strict);
      return pool.filter((item) => getItemUnlockedChars(item, unlockedExtraSet).length > 0);
    }

    function buildQuestionSet(options) {
      const level = options.level || 'beginner';
      const mode = options.mode || 'reading';
      const count = options.count || 10;
      const customItems = Array.isArray(options.customItems) ? options.customItems : null;

      const activeCharset = storage.getActiveCharset();
      const strict = storage.isStrict33Mode();
      const unlockedExtraSet = getUnlockedExtraCharsSet(storage);

      let selected = [];
      let fallbackPool = getEligiblePool(level, activeCharset, strict);
      if (fallbackPool.length < 4) {
        fallbackPool = getEligiblePool('all', activeCharset, strict);
      }

      if (customItems && customItems.length > 0) {
        selected = fisherYatesShuffle(customItems).slice(0, Math.min(count, customItems.length));
      } else {
        // AI 프리패치 버퍼에서 검증 통과한 항목 최대 2개 우선 섞기 (0ms 동기 소비)
        const matchingAi = [];
        const remainingAi = [];
        for (const entry of aiPrefetchBuffer) {
          if (
            matchingAi.length < 2 &&
            entry.level === level &&
            passesCharsetGate(entry.item, activeCharset, strict)
          ) {
            matchingAi.push(entry.item);
          } else {
            remainingAi.push(entry);
          }
        }
        aiPrefetchBuffer = remainingAi;

        const recentSet = new Set(storage.getRecentIds(level));

        // 새로 해금한 추가 히라가나가 포함된 문장 우선 추출 (체감 반영 보장)
        const unlockedSelected = [];
        if (unlockedExtraSet.size > 0) {
          const maxUnlockedQuota = Math.max(0, Math.min(Math.ceil(count / 2), count - matchingAi.length));
          const levelUnlocked = fallbackPool.filter((item) => getItemUnlockedChars(item, unlockedExtraSet).length > 0);

          if (levelUnlocked.length > 0) {
            let freshUnlocked = levelUnlocked.filter((item) => !recentSet.has(item.id));
            if (freshUnlocked.length === 0) {
              freshUnlocked = levelUnlocked.slice();
            }
            const pickFresh = fisherYatesShuffle(freshUnlocked).slice(0, maxUnlockedQuota);
            unlockedSelected.push(...pickFresh);
            if (unlockedSelected.length < maxUnlockedQuota && unlockedSelected.length < levelUnlocked.length) {
              const chosenIds = new Set(unlockedSelected.map((x) => x.id));
              const restUnlocked = fisherYatesShuffle(levelUnlocked.filter((item) => !chosenIds.has(item.id)));
              for (const extra of restUnlocked) {
                unlockedSelected.push(extra);
                if (unlockedSelected.length >= maxUnlockedQuota) break;
              }
            }
          } else {
            const allUnlocked = getEligiblePool('all', activeCharset, strict).filter(
              (item) => getItemUnlockedChars(item, unlockedExtraSet).length > 0
            );
            const fallbackQuota = Math.min(2, maxUnlockedQuota, allUnlocked.length);
            unlockedSelected.push(...fisherYatesShuffle(allUnlocked).slice(0, fallbackQuota));
          }
        }

        const reservedIds = new Set(matchingAi.concat(unlockedSelected).map((x) => x.id));
        const needLocal = Math.max(0, count - matchingAi.length - unlockedSelected.length);
        let freshPool = fallbackPool.filter((item) => !recentSet.has(item.id) && !reservedIds.has(item.id));

        if (freshPool.length === 0) {
          storage.resetRecentIds(level);
          freshPool = fallbackPool.filter((item) => !reservedIds.has(item.id));
        }

        const localSelected = fisherYatesShuffle(freshPool).slice(0, needLocal);

        // 최근 이력을 다 소진해 부족한 경우 나머지 풀에서 중복 없이 보충
        if (localSelected.length < needLocal) {
          const alreadyIds = new Set(localSelected.map((x) => x.id).concat(Array.from(reservedIds)));
          const remainder = fisherYatesShuffle(fallbackPool.filter((item) => !alreadyIds.has(item.id)));
          for (const extra of remainder) {
            localSelected.push(extra);
            if (localSelected.length >= needLocal) break;
          }
        }

        selected = fisherYatesShuffle(matchingAi.concat(unlockedSelected).concat(localSelected));

        const localIds = localSelected.concat(unlockedSelected).filter((x) => x.level === level).map((x) => x.id);
        if (localIds.length > 0) {
          storage.pushRecentIds(level, localIds, Math.max(10, fallbackPool.length - 4));
        }
      }

      const assignedModes = assignQuestionModes(selected, mode);
      const questions = selected.map((item, idx) => {
        const qMode = assignedModes[idx];
        const base = {
          index: idx,
          questionMode: qMode,
          item,
          unlockedChars: getItemUnlockedChars(item, unlockedExtraSet),
        };
        if (qMode === 'reading' || qMode === 'meaning') {
          const { options: choices, answerText } = buildChoices(item, qMode, fallbackPool);
          base.choices = choices;
          base.answerText = answerText;
        } else {
          base.choices = [];
          base.answerText = item.jp;
        }
        return base;
      });

      return questions;
    }

    function normalizeAiResponseItems(payload, level, activeCharset, strict) {
      let rawList = [];
      if (Array.isArray(payload)) {
        rawList = payload;
      } else if (payload && Array.isArray(payload.items)) {
        rawList = payload.items;
      } else if (payload && payload.choices && payload.choices[0] && payload.choices[0].message) {
        try {
          const content = JSON.parse(payload.choices[0].message.content);
          rawList = Array.isArray(content) ? content : Array.isArray(content.items) ? content.items : [];
        } catch (_) {
          return [];
        }
      }

      const accepted = [];
      for (const raw of rawList) {
        if (!raw || typeof raw !== 'object') continue;
        const candidate = {
          id: raw.id || `ai-${level}-${Date.now()}-${accepted.length}`,
          level,
          jp: String(raw.jp || '').trim(),
          jpCompact: charsetMod.stripToCompact(String(raw.jp || '')),
          readingKo: String(raw.readingKo || '').trim(),
          readingParts: Array.isArray(raw.readingParts) && raw.readingParts.length > 0
            ? raw.readingParts
            : [{ text: String(raw.readingKo || '').trim(), isParticleHa: false }],
          meaningKo: String(raw.meaningKo || '').trim(),
          toneTag: String(raw.toneTag || '중립/공통').trim(),
          situationTag: String(raw.situationTag || '일상 대화').trim(),
          nuanceNote: String(raw.nuanceNote || 'AI가 제안하고 문자셋 검증을 통과한 표현이에요.').trim(),
          acceptedTranscripts: Array.isArray(raw.acceptedTranscripts) ? raw.acceptedTranscripts : [charsetMod.stripToCompact(String(raw.jp || ''))],
          tokens: Array.isArray(raw.tokens) ? raw.tokens : [],
          distractorsReading: Array.isArray(raw.distractorsReading) ? raw.distractorsReading : [],
          distractorsMeaning: Array.isArray(raw.distractorsMeaning) ? raw.distractorsMeaning : [],
          isAiGenerated: true,
        };
        if (passesCharsetGate(candidate, activeCharset, strict)) {
          accepted.push(candidate);
        }
      }
      return accepted;
    }

    /**
     * 선택적 백그라운드 AI 프리패치.
     * - 짧은 타임아웃(3~5초) + AbortController 취소
     * - 실패/타임아웃/검증 불합격 시 조용히 로컬 폴백 유지
     */
    async function prefetchAiInBackground(level, fetchImpl) {
      const settings = storage.getState().settings;
      if (!settings.aiEnabled || !settings.aiEndpoint || !settings.aiApiKey) {
        prefetchStatus = {
          state: 'idle',
          message: 'AI 확장 꺼짐 · 로컬 검증 풀 즉시 출제 중',
          bufferedCount: aiPrefetchBuffer.length,
          lastUpdatedAt: Date.now(),
        };
        return { ok: false, reason: 'disabled', added: 0 };
      }

      if (activeController) {
        try {
          activeController.abort();
        } catch (_) {
          // ignore
        }
      }

      const timeoutMs = Math.min(5000, Math.max(3000, Number(settings.aiTimeoutMs) || 4000));
      const controller = new AbortController();
      activeController = controller;
      const timerId = setTimeout(() => controller.abort(), timeoutMs);

      const activeCharset = storage.getActiveCharset();
      const strict = storage.isStrict33Mode();
      const doFetch = fetchImpl || (typeof fetch === 'function' ? fetch : null);

      if (!doFetch) {
        clearTimeout(timerId);
        return { ok: false, reason: 'no-fetch', added: 0 };
      }

      prefetchStatus = {
        state: 'loading',
        message: `백그라운드 AI 프리패치 중... (최대 ${(timeoutMs / 1000).toFixed(0)}초)`,
        bufferedCount: aiPrefetchBuffer.length,
        lastUpdatedAt: Date.now(),
      };

      try {
        const body = {
          model: settings.aiModel || 'default',
          temperature: 0.7,
          messages: [
            {
              role: 'system',
              content:
                'Return strictly JSON {"items":[...]} with natural Japanese daily conversation using ONLY these hiragana characters: ' +
                Array.from(activeCharset).join(','),
            },
            {
              role: 'user',
              content: `Generate 3 natural ${level} sentences with tokens, readingKo (particle は as 와), meaningKo, toneTag, situationTag, nuanceNote.`,
            },
          ],
        };

        const response = await doFetch(settings.aiEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${settings.aiApiKey}`,
          },
          body: JSON.stringify(body),
          signal: controller.signal,
        });

        clearTimeout(timerId);
        if (!response || !response.ok) {
          throw new Error(`HTTP ${response ? response.status : 'unknown'}`);
        }

        const payload = await response.json();
        const validItems = normalizeAiResponseItems(payload, level, activeCharset, strict);

        for (const item of validItems) {
          aiPrefetchBuffer.push({ level, item });
        }
        if (aiPrefetchBuffer.length > 12) {
          aiPrefetchBuffer = aiPrefetchBuffer.slice(-12);
        }

        prefetchStatus = {
          state: validItems.length > 0 ? 'ready' : 'fallback',
          message:
            validItems.length > 0
              ? `검증 통과 AI 문장 ${validItems.length}개 준비됨`
              : 'AI 응답이 문자셋/형식 검증을 통과하지 못해 로컬 풀을 유지해요.',
          bufferedCount: aiPrefetchBuffer.length,
          lastUpdatedAt: Date.now(),
        };
        return { ok: validItems.length > 0, reason: validItems.length > 0 ? 'ok' : 'filtered-out', added: validItems.length };
      } catch (err) {
        clearTimeout(timerId);
        const aborted = err && err.name === 'AbortError';
        prefetchStatus = {
          state: 'fallback',
          message: aborted
            ? 'AI 응답 시간 초과/취소 → 로컬 검증 풀로 즉시 계속합니다.'
            : 'AI 연결 실패 → 로컬 검증 풀로 즉시 계속합니다.',
          bufferedCount: aiPrefetchBuffer.length,
          lastUpdatedAt: Date.now(),
        };
        return { ok: false, reason: aborted ? 'timeout' : 'error', added: 0 };
      } finally {
        if (activeController === controller) {
          activeController = null;
        }
      }
    }

    function cancelPrefetch() {
      if (activeController) {
        try {
          activeController.abort();
        } catch (_) {
          // ignore
        }
        activeController = null;
      }
    }

    return {
      buildQuestionSet,
      prefetchAiInBackground,
      cancelPrefetch,
      getPrefetchStatus,
      clearAiBuffer,
      getEligiblePool: (level) => getEligiblePool(level, storage.getActiveCharset(), storage.isStrict33Mode()),
      getAllEligibleCount: () => getAllEligibleCount(storage.getActiveCharset(), storage.isStrict33Mode()),
      getUnlockedMatchingItems,
      normalizeAiResponseItems,
    };
  }

  const exported = {
    fisherYatesShuffle,
    passesCharsetGate,
    getEligiblePool,
    getAllEligibleCount,
    getItemUnlockedChars,
    createGenerator,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.generator = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
