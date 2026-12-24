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

  const STOP_TOKENS = new Set([
    'は', 'です', 'か', 'に', 'で', 'も', 'と', 'へ', 'を', 'が', 'だ', 'な', 'の', 'よ', 'ね', 'ぜ',
  ]);

  const ALL_BUILTIN_JP_SET = new Set(
    corpusMod.CORPUS_33.concat(corpusMod.CORPUS_UNLOCKABLE).map(
      (item) => item.jpCompact || charsetMod.stripToCompact(item.jp)
    )
  );

  const AI_THEMES = [
    '카페·간식·디저트',
    '아침·밤·일상 안부',
    '친구와의 약속·시간 조율',
    '가게·쇼핑·가격 이야기',
    '집·방·주변 분위기',
    '감정·칭찬·리액션',
    '날씨·계절·바람',
    '취미·일본어 공부·여행',
  ];

  function getFirstTokenKey(item) {
    if (!item || typeof item.jp !== 'string') return '';
    return item.jp.trim().split(/\s+/)[0] || '';
  }

  function getContentTokens(item) {
    if (!item || typeof item.jp !== 'string') return [];
    const words = item.jp.trim().split(/\s+/).filter(Boolean);
    const content = words.filter((w) => !STOP_TOKENS.has(w));
    return content.length > 0 ? content : words;
  }

  function areTooSimilar(a, b) {
    if (!a || !b) return false;
    const ca = a.jpCompact || charsetMod.stripToCompact(a.jp || '');
    const cb = b.jpCompact || charsetMod.stripToCompact(b.jp || '');
    if (!ca || !cb) return false;
    if (ca === cb) return true;

    const minLen = Math.min(ca.length, cb.length);
    if (minLen >= 4 && (ca.includes(cb) || cb.includes(ca))) {
      return true;
    }

    const ta = new Set(getContentTokens(a));
    const tb = new Set(getContentTokens(b));
    if (ta.size === 0 || tb.size === 0) return false;
    let overlap = 0;
    for (const tok of ta) {
      if (tb.has(tok)) overlap += 1;
    }
    return overlap / Math.min(ta.size, tb.size) >= 0.5;
  }

  /**
   * 한 세트 안에서 첫 어절·상황 태그·핵심 내용어가 최대한 겹치지 않도록 분산 선발한다.
   */
  function pickDiverseItems(candidates, needed, existingItems, avoidSimilarItems) {
    if (!Array.isArray(candidates) || needed <= 0) return [];
    const shuffled = fisherYatesShuffle(candidates);
    const chosen = [];
    const chosenIds = new Set();
    const usedFirstWords = new Set();
    const usedSituations = new Set();
    const activeItems = [];
    const avoidPool = Array.isArray(avoidSimilarItems) ? avoidSimilarItems : [];

    if (Array.isArray(existingItems)) {
      for (const ex of existingItems) {
        if (!ex) continue;
        const fw = getFirstTokenKey(ex);
        if (fw) usedFirstWords.add(fw);
        if (ex.situationTag) usedSituations.add(ex.situationTag);
        activeItems.push(ex);
      }
    }

    const isSimilarToList = (cand, list) => list.some((other) => areTooSimilar(cand, other));

    // Pass 1: 첫 어절 + 상황 태그 비중복 + 현재/직전 세트와 유사하지 않음
    for (const item of shuffled) {
      if (chosen.length >= needed) break;
      const fw = getFirstTokenKey(item);
      const sit = item.situationTag || '';
      if (
        !usedFirstWords.has(fw) &&
        (!sit || !usedSituations.has(sit)) &&
        !isSimilarToList(item, activeItems) &&
        !isSimilarToList(item, avoidPool)
      ) {
        chosen.push(item);
        chosenIds.add(item.id);
        activeItems.push(item);
        if (fw) usedFirstWords.add(fw);
        if (sit) usedSituations.add(sit);
      }
    }

    // Pass 2: 첫 어절 비중복 + 현재 세트와 유사하지 않음
    if (chosen.length < needed) {
      for (const item of shuffled) {
        if (chosen.length >= needed) break;
        if (chosenIds.has(item.id)) continue;
        const fw = getFirstTokenKey(item);
        if (!usedFirstWords.has(fw) && !isSimilarToList(item, activeItems)) {
          chosen.push(item);
          chosenIds.add(item.id);
          activeItems.push(item);
          if (fw) usedFirstWords.add(fw);
        }
      }
    }

    // Pass 3: 현재 세트와 유사하지 않음
    if (chosen.length < needed) {
      for (const item of shuffled) {
        if (chosen.length >= needed) break;
        if (chosenIds.has(item.id)) continue;
        if (!isSimilarToList(item, activeItems)) {
          chosen.push(item);
          chosenIds.add(item.id);
          activeItems.push(item);
        }
      }
    }

    // Pass 4: 풀이 극도로 작을 때만 최후 보충
    if (chosen.length < needed) {
      for (const item of shuffled) {
        if (chosen.length >= needed) break;
        if (chosenIds.has(item.id)) continue;
        chosen.push(item);
        chosenIds.add(item.id);
      }
    }

    return chosen;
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

    function getDeckProgress(level) {
      const lv = level || 'beginner';
      const activeCharset = storage.getActiveCharset();
      const strict = storage.isStrict33Mode();
      let pool = getEligiblePool(lv, activeCharset, strict);
      if (pool.length < 4) {
        pool = getEligiblePool('all', activeCharset, strict);
      }
      const recentSet = new Set(storage.getRecentIds(lv));
      const seenJpSet = new Set(typeof storage.getSeenJp === 'function' ? storage.getSeenJp() : []);
      const remaining = pool.filter(
        (item) => !recentSet.has(item.id) && !seenJpSet.has(item.jpCompact)
      ).length;
      return { total: pool.length, remaining };
    }

    function buildQuestionSet(options) {
      const level = options.level || 'beginner';
      const mode = options.mode || 'reading';
      const count = options.count || 10;
      const customItems = Array.isArray(options.customItems) ? options.customItems : null;
      const prioritizeCharsSet = Array.isArray(options.prioritizeChars) && options.prioritizeChars.length > 0
        ? new Set(options.prioritizeChars)
        : null;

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
        const recentSet = new Set(storage.getRecentIds(level));
        const lastSetIds = typeof storage.getLastSetIds === 'function' ? storage.getLastSetIds(level) : [];
        const lastSetSet = new Set(lastSetIds);
        const lastSetItems = fallbackPool.filter((item) => lastSetSet.has(item.id));
        const globalSeenJp = new Set(typeof storage.getSeenJp === 'function' ? storage.getSeenJp() : []);

        // AI 프리패치 버퍼에서 전역 미출제·유사하지 않은 항목 최대 4개 우선 섞기 (0ms 동기 소비)
        const matchingAi = [];
        const remainingAi = [];
        for (const entry of aiPrefetchBuffer) {
          const compact = entry.item.jpCompact || charsetMod.stripToCompact(entry.item.jp);
          const alreadyUsed = globalSeenJp.has(compact) || ALL_BUILTIN_JP_SET.has(compact);
          const tooSimilar = matchingAi.some((x) => areTooSimilar(x, entry.item));
          if (
            !alreadyUsed &&
            !tooSimilar &&
            matchingAi.length < 4 &&
            (level === 'all' || entry.level === level) &&
            passesCharsetGate(entry.item, activeCharset, strict)
          ) {
            matchingAi.push(entry.item);
          } else if (!alreadyUsed) {
            remainingAi.push(entry);
          }
        }
        aiPrefetchBuffer = remainingAi;

        // 전역 미출제 풀: 난이도 간 전환해도 이미 푼 문장은 절대 재출제하지 않음
        const unseenPool = fallbackPool.filter(
          (item) =>
            !recentSet.has(item.id) &&
            !lastSetSet.has(item.id) &&
            !globalSeenJp.has(item.jpCompact)
        );

        const picked = matchingAi.slice();
        const pickedIds = new Set(picked.map((x) => x.id));

        // 1) 방금 해금한 글자(prioritizeChars)가 있으면 해당 글자 포함 문장을 미출제에서 우선 포함
        if (prioritizeCharsSet && prioritizeCharsSet.size > 0) {
          const prioCandidatesLevel = fallbackPool.filter(
            (item) => !pickedIds.has(item.id) && getItemUnlockedChars(item, prioritizeCharsSet).length > 0
          );
          const prioUnseen = prioCandidatesLevel.filter(
            (item) => !recentSet.has(item.id) && !lastSetSet.has(item.id) && !globalSeenJp.has(item.jpCompact)
          );
          const prioPool = prioUnseen.length > 0 ? prioUnseen : prioCandidatesLevel;
          const prioQuota = Math.max(0, Math.min(3, count - picked.length));
          const prioPicked = pickDiverseItems(prioPool, prioQuota, picked, lastSetItems);
          for (const item of prioPicked) {
            picked.push(item);
            pickedIds.add(item.id);
          }
          if (prioPicked.length === 0 && count - picked.length > 0) {
            const allPrio = getEligiblePool('all', activeCharset, strict).filter(
              (item) => !pickedIds.has(item.id) && getItemUnlockedChars(item, prioritizeCharsSet).length > 0
            );
            const fallbackPrioPicked = pickDiverseItems(allPrio, Math.min(2, count - picked.length), picked, lastSetItems);
            for (const item of fallbackPrioPicked) {
              picked.push(item);
              pickedIds.add(item.id);
            }
          }
        } else if (unlockedExtraSet.size > 0) {
          const unseenUnlocked = unseenPool.filter(
            (item) => !pickedIds.has(item.id) && getItemUnlockedChars(item, unlockedExtraSet).length > 0
          );
          if (unseenUnlocked.length > 0) {
            const maxUnlockedQuota = Math.max(0, Math.min(Math.ceil(count / 2), count - picked.length));
            const unlockedPicked = pickDiverseItems(unseenUnlocked, maxUnlockedQuota, picked, lastSetItems);
            for (const item of unlockedPicked) {
              picked.push(item);
              pickedIds.add(item.id);
            }
          }
        }

        // 2) 남은 슬롯은 전역 미출제 풀에서 유사 문장·첫 어절·상황이 겹치지 않게 분산 선발
        let needMore = Math.max(0, count - picked.length);
        if (needMore > 0) {
          const remainingUnseen = unseenPool.filter((item) => !pickedIds.has(item.id));
          const unseenPicked = pickDiverseItems(remainingUnseen, needMore, picked, lastSetItems);
          for (const item of unseenPicked) {
            picked.push(item);
            pickedIds.add(item.id);
          }
          needMore = Math.max(0, count - picked.length);
        }

        // 3) 한 사이클을 완주해 부족할 때만 해당 난이도 이력/seenJp를 리셋하고 직전 세트 유사 문장은 피해 새 순환 시작
        if (needMore > 0) {
          storage.resetRecentIds(level);
          if (typeof storage.removeSeenJp === 'function') {
            storage.removeSeenJp(fallbackPool.map((item) => item.jpCompact));
          }
          const notLastSet = fallbackPool.filter(
            (item) => !pickedIds.has(item.id) && !lastSetSet.has(item.id)
          );
          const cyclePicked = pickDiverseItems(notLastSet, needMore, picked, lastSetItems);
          for (const item of cyclePicked) {
            picked.push(item);
            pickedIds.add(item.id);
          }
          needMore = Math.max(0, count - picked.length);
        }

        // 4) 풀 자체가 count보다 작을 때만 최종 보충
        if (needMore > 0) {
          const anyLeft = fallbackPool.filter((item) => !pickedIds.has(item.id));
          const finalPicked = pickDiverseItems(anyLeft, needMore, picked, []);
          for (const item of finalPicked) {
            picked.push(item);
            pickedIds.add(item.id);
          }
        }

        selected = fisherYatesShuffle(picked);

        const sameLevelIds = selected
          .filter((x) => !x.isAiGenerated && (level === 'all' || x.level === level))
          .map((x) => x.id);
        if (sameLevelIds.length > 0) {
          storage.pushRecentIds(level, sameLevelIds, fallbackPool.length);
        }
        if (typeof storage.setLastSetIds === 'function') {
          storage.setLastSetIds(level, selected.map((x) => x.id));
        }
        if (typeof storage.addSeenJp === 'function') {
          storage.addSeenJp(selected.map((x) => x.jpCompact || charsetMod.stripToCompact(x.jp)));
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

    function stripCodeFences(text) {
      if (typeof text !== 'string') return '';
      let cleaned = text.trim();
      const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
      if (fenceMatch && fenceMatch[1]) {
        cleaned = fenceMatch[1].trim();
      }
      if (!cleaned.startsWith('{') && !cleaned.startsWith('[')) {
        const startObj = cleaned.indexOf('{');
        const endObj = cleaned.lastIndexOf('}');
        if (startObj >= 0 && endObj > startObj) {
          cleaned = cleaned.slice(startObj, endObj + 1);
        }
      }
      return cleaned;
    }

    function extractRawItemsFromPayload(payload) {
      if (Array.isArray(payload)) return payload;
      if (payload && Array.isArray(payload.items)) return payload.items;

      // OpenAI 호환 응답
      if (payload && payload.choices && payload.choices[0] && payload.choices[0].message) {
        try {
          const content = JSON.parse(stripCodeFences(payload.choices[0].message.content));
          return Array.isArray(content) ? content : Array.isArray(content.items) ? content.items : [];
        } catch (_) {
          return [];
        }
      }

      // Gemini 네이티브 응답 (AI Studio / Vertex AI Express Mode)
      if (
        payload &&
        Array.isArray(payload.candidates) &&
        payload.candidates[0] &&
        payload.candidates[0].content &&
        Array.isArray(payload.candidates[0].content.parts)
      ) {
        const textPart = payload.candidates[0].content.parts
          .map((p) => (p && typeof p.text === 'string' ? p.text : ''))
          .join('');
        try {
          const content = JSON.parse(stripCodeFences(textPart));
          return Array.isArray(content) ? content : Array.isArray(content.items) ? content.items : [];
        } catch (_) {
          return [];
        }
      }

      return [];
    }

    function normalizeAiResponseItems(payload, level, activeCharset, strict) {
      const rawList = extractRawItemsFromPayload(payload);
      const seenJpSet = new Set(typeof storage.getSeenJp === 'function' ? storage.getSeenJp() : []);
      const bufferedItems = aiPrefetchBuffer.map((entry) => entry.item);
      const bufferedCompactSet = new Set(
        bufferedItems.map((it) => it.jpCompact || charsetMod.stripToCompact(it.jp))
      );

      const accepted = [];
      for (const raw of rawList) {
        if (!raw || typeof raw !== 'object') continue;
        const jpStr = String(raw.jp || '').trim();
        const jpCompact = charsetMod.stripToCompact(jpStr);
        if (!jpCompact) continue;
        // 내장 코퍼스·이미 본 문장·버퍼 중복 즉시 폐기
        if (ALL_BUILTIN_JP_SET.has(jpCompact) || seenJpSet.has(jpCompact) || bufferedCompactSet.has(jpCompact)) {
          continue;
        }
        const candidate = {
          id: raw.id || `ai-${level}-${Date.now()}-${accepted.length}`,
          level,
          jp: jpStr,
          jpCompact,
          readingKo: String(raw.readingKo || '').trim(),
          readingParts: Array.isArray(raw.readingParts) && raw.readingParts.length > 0
            ? raw.readingParts
            : [{ text: String(raw.readingKo || '').trim(), isParticleHa: false }],
          meaningKo: String(raw.meaningKo || '').trim(),
          toneTag: String(raw.toneTag || '중립/공통').trim(),
          situationTag: String(raw.situationTag || '일상 대화').trim(),
          nuanceNote: String(raw.nuanceNote || 'AI가 제안하고 문자셋·중복 검증을 통과한 새 표현이에요.').trim(),
          acceptedTranscripts: Array.isArray(raw.acceptedTranscripts) ? raw.acceptedTranscripts : [jpCompact],
          tokens: Array.isArray(raw.tokens) ? raw.tokens : [],
          distractorsReading: Array.isArray(raw.distractorsReading) ? raw.distractorsReading : [],
          distractorsMeaning: Array.isArray(raw.distractorsMeaning) ? raw.distractorsMeaning : [],
          isAiGenerated: true,
        };
        if (!passesCharsetGate(candidate, activeCharset, strict)) continue;
        // 버퍼 및 이번에 채택된 AI 문장들과 유사한 것도 배제
        if (accepted.some((x) => areTooSimilar(x, candidate)) || bufferedItems.some((x) => areTooSimilar(x, candidate))) {
          continue;
        }
        accepted.push(candidate);
        bufferedCompactSet.add(jpCompact);
      }
      return accepted;
    }

    function resolveAiRequest(settings, activeCharset, level) {
      const provider = settings.aiProvider || 'gemini-aistudio';
      const allowedArr = Array.from(activeCharset);
      const allowedList = allowedArr.join(',');
      const allKnownExtra = charsetMod.EXTRA_HIRAGANA
        .map((x) => x.char)
        .filter((ch) => !activeCharset.has(ch));
      const forbiddenLine = allKnownExtra.length > 0
        ? `FORBIDDEN hiragana (NEVER use): ${allKnownExtra.join(',')},ぱ,ぴ,ぷ,ぺ,ぽ,っ,ゃ,ゅ,ょ.`
        : 'FORBIDDEN: ぱ,ぴ,ぷ,ぺ,ぽ,っ,ゃ,ゅ,ょ.';
      const theme = AI_THEMES[Math.floor(Math.random() * AI_THEMES.length)];
      const recentUsed = (typeof storage.getSeenJp === 'function' ? storage.getSeenJp() : []).slice(-20);
      const usedLine = recentUsed.length > 0
        ? `ALREADY USED (NEVER repeat or closely paraphrase): ${recentUsed.join(', ')}`
        : '';
      const systemPrompt = [
        'You are a Japanese conversation teacher. Output STRICT JSON: {"items":[...]} with 8 brand-new natural daily phrases.',
        `CRITICAL RULE: EVERY character in jp and tokens[].jp (except spaces) MUST be inside this exact allowed hiragana set: ${allowedList}`,
        forbiddenLine,
        'NO kanji, NO katakana, NO small kana, NO English in jp.',
        `Focus theme for this batch: ${theme}.`,
        usedLine,
        'Format examples (DO NOT copy these verbatim): "おやすみ", "これ は なん です か", "いま は ひま です".',
        'Schema: {"jp":"space separated","readingKo":"Korean pronunciation (particle は->와, へ->에)","meaningKo":"Korean meaning","toneTag":"존댓말|반말/친한 형·친구|중립/공통","situationTag":"일상 대화|식당/주문|쇼핑|안부|밥 약속|시간 묻기|장소/이동|감정/반응|건강/배려","nuanceNote":"short Korean nuance note","tokens":[{"jp":"...","readingKo":"...","meaningKo":"...","pos":"명사|조사|형용사|표현"}]}',
      ].filter(Boolean).join('\n');
      const userPrompt = `Generate 8 BRAND-NEW natural ${level === 'all' ? 'beginner' : level} Japanese everyday phrases on theme "${theme}" strictly using only the allowed hiragana set.`;

      if (provider === 'gemini-vertex-express' || provider === 'gemini-aistudio') {
        const model = String(settings.aiModel || 'gemini-3.5-flash-lite').trim() || 'gemini-3.5-flash-lite';
        const defaultUrl =
          provider === 'gemini-vertex-express'
            ? `https://aiplatform.googleapis.com/v1/publishers/google/models/${encodeURIComponent(model)}:generateContent`
            : `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
        const url = settings.aiEndpoint && settings.aiEndpoint.includes(':generateContent')
          ? settings.aiEndpoint.trim()
          : defaultUrl;

        return {
          url,
          provider,
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': settings.aiApiKey,
          },
          body: {
            systemInstruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
            generationConfig: {
              temperature: 0.7,
              responseMimeType: 'application/json',
            },
          },
        };
      }

      // OpenAI 호환 엔드포인트
      return {
        url: settings.aiEndpoint,
        provider: 'openai-compat',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${settings.aiApiKey}`,
        },
        body: {
          model: settings.aiModel || 'gpt-4o-mini',
          temperature: 0.7,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
        },
      };
    }

    /**
     * 선택적 백그라운드 AI 프리패치.
     * - Gemini AI Studio / Vertex Express / OpenAI 호환 지원
     * - 짧은 타임아웃(3~5초) + AbortController 취소
     * - 실패/타임아웃/검증 불합격 시 조용히 로컬 폴백 유지
     */
    async function prefetchAiInBackground(level, fetchImpl) {
      const settings = storage.getState().settings;
      const provider = settings.aiProvider || 'gemini-aistudio';
      const needsEndpoint = provider === 'openai-compat';
      if (!settings.aiEnabled || !settings.aiApiKey || (needsEndpoint && !settings.aiEndpoint)) {
        prefetchStatus = {
          state: 'idle',
          message: settings.aiApiKey
            ? 'AI 백그라운드 프리패치가 꺼져 있어요 (로컬 140문장 풀 사용)'
            : '미연결 · API 키 입력 후 [프리패치 테스트]로 연결하세요',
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

      const timeoutMs = Math.min(5000, Math.max(3000, Number(settings.aiTimeoutMs) || 5000));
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
        const req = resolveAiRequest(settings, activeCharset, level);
        const response = await doFetch(req.url, {
          method: 'POST',
          headers: req.headers,
          body: JSON.stringify(req.body),
          signal: controller.signal,
        });

        clearTimeout(timerId);
        if (!response || !response.ok) {
          const code = response ? response.status : 0;
          const hint =
            code === 401 || code === 403
              ? 'API 키 권한 또는 제공자 선택(AI Studio vs Vertex Express)을 확인하세요.'
              : code === 404
                ? '모델명 또는 엔드포인트 URL을 확인하세요.'
                : code === 429
                  ? '호출 한도를 초과했어요. 잠시 후 다시 시도하세요.'
                  : '외부 AI 응답 오류가 발생했어요.';
          throw new Error(`HTTP ${code} — ${hint}`);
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
              ? `✅ AI 연결됨 · 검증 통과 문장 ${validItems.length}개 준비됨`
              : '연결은 됐지만 응답이 33자/형식 검증을 통과하지 못해 로컬 풀을 유지해요.',
          bufferedCount: aiPrefetchBuffer.length,
          lastUpdatedAt: Date.now(),
        };
        return { ok: validItems.length > 0, reason: validItems.length > 0 ? 'ok' : 'filtered-out', added: validItems.length };
      } catch (err) {
        clearTimeout(timerId);
        const aborted = err && err.name === 'AbortError';
        const safeMsg = err && err.message ? String(err.message).replace(/(AIza|AQ\.)[A-Za-z0-9._-]+/g, '<KEY>') : '';
        prefetchStatus = {
          state: 'fallback',
          message: aborted
            ? 'AI 응답 시간 초과(5초)/취소 → 로컬 검증 풀로 즉시 계속합니다.'
            : safeMsg.startsWith('HTTP ')
              ? `연결 실패 (${safeMsg}) → 로컬 풀 유지`
              : '네트워크/CORS 연결 실패 → 로컬 검증 풀로 즉시 계속합니다.',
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
      getDeckProgress,
      normalizeAiResponseItems,
    };
  }

  const exported = {
    fisherYatesShuffle,
    passesCharsetGate,
    getEligiblePool,
    getAllEligibleCount,
    getItemUnlockedChars,
    areTooSimilar,
    createGenerator,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.generator = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
