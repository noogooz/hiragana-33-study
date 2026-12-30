(function (root) {
  'use strict';

  const charsetMod =
    (root.KanaApp && root.KanaApp.charset) ||
    (typeof require === 'function' ? require('./charset.js') : null);
  const corpusMod =
    (root.KanaApp && root.KanaApp.corpus) ||
    (typeof require === 'function' ? require('./corpus.js') : null);
  const starterDataMod =
    (root.KanaApp && root.KanaApp.starterData) ||
    (typeof require === 'function' ? require('./starterData.js') : null);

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
    '아침·일과·생활 루틴',
    '전철·길 찾기·이동',
    '식사·요리·장보기',
    '카페·간식·디저트',
    '병원·몸 상태·컨디션',
    '날씨·계절·자연',
    '영화·음악·취미·여가',
    '집안일·방·물건 정리',
    '쇼핑·옷·가격 이야기',
    '친구와의 약속·시간 조율',
    '직장·학교·일본어 공부',
    '동물·공원·주변 풍경',
    '감정·칭찬·리액션',
    '아침·밤·일상 안부',
    '여행·숙소·관광',
    '감사·사과·배려 표현',
  ];

  const CORE_OVERUSED_STEMS = new Set([
    'おいしい', 'すずしい', 'おみず', 'おみせ', 'おすし', 'ひろい', 'にぎやか',
    'かんこくじん', 'おゆ', 'いぬ', 'でんわ', 'もんだいない', 'じかん', 'やすみ',
    'しごと', 'にほんご', 'はなします', 'いきます', 'みます', 'かいます',
    'たべます', 'のみます', 'あるきます', 'よみます',
  ]);

  function getFirstTokenKey(item) {
    if (!item || typeof item.jp !== 'string') return '';
    return item.jp.trim().split(/\s+/)[0] || '';
  }

  function getLastTokenKey(item) {
    if (!item || typeof item.jp !== 'string') return '';
    const words = item.jp.trim().split(/\s+/).filter(Boolean);
    return words.length > 0 ? words[words.length - 1] : '';
  }

  function getContentTokens(item) {
    if (!item || typeof item.jp !== 'string') return [];
    const words = item.jp.trim().split(/\s+/).filter(Boolean);
    const content = words.filter((w) => !STOP_TOKENS.has(w));
    return content.length > 0 ? content : words;
  }

  function toKoBigrams(text) {
    const clean = String(text || '').replace(/[\s.,!?'"()/~·\-]/g, '');
    if (clean.length < 2) return new Set();
    const out = new Set();
    for (let i = 0; i < clean.length - 1; i++) {
      out.add(clean.slice(i, i + 2));
    }
    return out;
  }

  function areMeaningsTooSimilar(a, b) {
    const ma = String(a && a.meaningKo ? a.meaningKo : '');
    const mb = String(b && b.meaningKo ? b.meaningKo : '');
    if (!ma || !mb) return false;
    if (ma.trim() === mb.trim()) return true;
    const ba = toKoBigrams(ma);
    const bb = toKoBigrams(mb);
    if (ba.size < 3 || bb.size < 3) return false;
    let overlap = 0;
    for (const bg of ba) {
      if (bb.has(bg)) overlap += 1;
    }
    return overlap / Math.min(ba.size, bb.size) >= 0.55;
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
    if (ta.size > 0 && tb.size > 0) {
      let overlap = 0;
      for (const tok of ta) {
        if (tb.has(tok)) {
          // 과다 반복 핵심어를 공유하면 유사 문장으로 판정
          if (CORE_OVERUSED_STEMS.has(tok)) return true;
          overlap += 1;
        }
      }
      if (overlap / Math.min(ta.size, tb.size) >= 0.5) {
        return true;
      }
    }

    if (areMeaningsTooSimilar(a, b)) {
      return true;
    }
    return false;
  }

  /**
   * 한 세트 안에서 첫 어절·상황 태그·어미·핵심 내용어·한국어 뜻이 최대한 겹치지 않도록 분산 선발한다.
   */
  function pickDiverseItems(candidates, needed, existingItems, avoidSimilarItems) {
    if (!Array.isArray(candidates) || needed <= 0) return [];
    const shuffled = fisherYatesShuffle(candidates);
    const chosen = [];
    const chosenIds = new Set();
    const usedFirstWords = new Set();
    const usedSituations = new Set();
    const usedEndings = new Map();
    const activeItems = [];
    const avoidPool = Array.isArray(avoidSimilarItems) ? avoidSimilarItems : [];

    if (Array.isArray(existingItems)) {
      for (const ex of existingItems) {
        if (!ex) continue;
        const fw = getFirstTokenKey(ex);
        const lw = getLastTokenKey(ex);
        if (fw) usedFirstWords.add(fw);
        if (ex.situationTag) usedSituations.add(ex.situationTag);
        if (lw) usedEndings.set(lw, (usedEndings.get(lw) || 0) + 1);
        activeItems.push(ex);
      }
    }

    const isSimilarToList = (cand, list) => list.some((other) => areTooSimilar(cand, other));

    // Pass 1: 첫 어절 + 상황 태그 비중복 + 동일 어미 최대 3개 + 현재/최근 20문장과 유사하지 않음
    for (const item of shuffled) {
      if (chosen.length >= needed) break;
      const fw = getFirstTokenKey(item);
      const lw = getLastTokenKey(item);
      const sit = item.situationTag || '';
      const endCount = lw ? (usedEndings.get(lw) || 0) : 0;
      if (
        !usedFirstWords.has(fw) &&
        (!sit || !usedSituations.has(sit)) &&
        endCount < 3 &&
        !isSimilarToList(item, activeItems) &&
        !isSimilarToList(item, avoidPool)
      ) {
        chosen.push(item);
        chosenIds.add(item.id);
        activeItems.push(item);
        if (fw) usedFirstWords.add(fw);
        if (sit) usedSituations.add(sit);
        if (lw) usedEndings.set(lw, endCount + 1);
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
    if (mode === 'ko2jp_choice') {
      const answerText = item.jp;
      const distractors = [];
      const usedJp = new Set([item.jpCompact || charsetMod.stripToCompact(item.jp)]);
      const targetLen = (item.jpCompact || item.jp || '').length;

      const allCandidates = fisherYatesShuffle(pool.concat(corpusMod.CORPUS_33))
        .filter((cand) => cand.id !== item.id && cand.meaningKo !== item.meaningKo)
        .sort((a, b) => {
          const da = Math.abs((a.jpCompact || a.jp || '').length - targetLen);
          const db = Math.abs((b.jpCompact || b.jp || '').length - targetLen);
          return da - db;
        });

      for (const cand of allCandidates) {
        const compact = cand.jpCompact || charsetMod.stripToCompact(cand.jp);
        if (compact && !usedJp.has(compact)) {
          usedJp.add(compact);
          distractors.push({
            text: cand.jp,
            kana: cand.kana || '',
            readingKo: cand.readingKo || '',
            meaningKo: cand.meaningKo || '',
          });
        }
        if (distractors.length >= 3) break;
      }

      const answerObj = {
        text: answerText,
        kana: item.kana || '',
        readingKo: item.readingKo || '',
        meaningKo: item.meaningKo || '',
      };
      const options = fisherYatesShuffle([answerObj].concat(distractors.slice(0, 3))).map((opt) => ({
        text: opt.text,
        kana: opt.kana,
        readingKo: opt.readingKo,
        meaningKo: opt.meaningKo,
        isCorrect: opt.text === answerText,
      }));
      return { options, answerText };
    }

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

  function buildTileChallenge(item, pool) {
    const rawTokens = Array.isArray(item.tokens) && item.tokens.length > 0
      ? item.tokens.map((t) => String(t.jp || '').trim()).filter(Boolean)
      : String(item.jp || '').trim().split(/\s+/).filter(Boolean);

    const answerTokens = rawTokens.length > 0 ? rawTokens : [String(item.jp || '').trim()];
    const usedTexts = new Set(answerTokens);

    const decoyTarget = answerTokens.length <= 2 ? 2 : answerTokens.length === 3 ? 1 : 0;
    const decoys = [];

    if (decoyTarget > 0) {
      const candidateTokens = [];
      const sourcePool = Array.isArray(pool) ? pool.concat(corpusMod.CORPUS_33) : corpusMod.CORPUS_33;
      for (const cand of fisherYatesShuffle(sourcePool)) {
        if (cand.id === item.id || !Array.isArray(cand.tokens)) continue;
        for (const t of cand.tokens) {
          const val = String(t.jp || '').trim();
          if (val && !usedTexts.has(val)) {
            candidateTokens.push(val);
            usedTexts.add(val);
          }
          if (candidateTokens.length >= decoyTarget * 3) break;
        }
        if (candidateTokens.length >= decoyTarget * 3) break;
      }
      for (const d of fisherYatesShuffle(candidateTokens).slice(0, decoyTarget)) {
        decoys.push(d);
      }
    }

    const rawTiles = answerTokens
      .map((text, idx) => ({ tileId: `t-${idx}`, text, isDecoy: false }))
      .concat(decoys.map((text, idx) => ({ tileId: `d-${idx}`, text, isDecoy: true })));

    return {
      answerTokens,
      tiles: fisherYatesShuffle(rawTiles),
    };
  }

  function buildReadingPartsFromTokens(tokens, readingKo) {
    if (Array.isArray(tokens) && tokens.length > 0) {
      const parts = [];
      for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        const r = String(t.readingKo || '').trim();
        if (!r) continue;
        if (i > 0) parts.push({ text: ' ', isParticleHa: false });
        if (t.pos === '조사' && t.jp === 'は') {
          parts.push({ text: r, isParticleHa: true, label: '조사 は→와' });
        } else if (t.pos === '조사' && t.jp === 'へ') {
          parts.push({ text: r, isParticleHa: true, label: '조사 へ→에' });
        } else if (t.pos === '조사' && t.jp === 'を') {
          parts.push({ text: r, isParticleHa: true, label: '조사 を→오' });
        } else {
          parts.push({ text: r, isParticleHa: false });
        }
      }
      if (parts.length > 0) return parts;
    }
    return [{ text: String(readingKo || '').trim(), isParticleHa: false }];
  }

  function extractVocabulary(activeCharset, isStrict33) {
    const pool = getEligiblePool('all', activeCharset, isStrict33);
    const map = new Map();
    for (const item of pool) {
      if (!Array.isArray(item.tokens)) continue;
      for (const t of item.tokens) {
        const jp = String(t.jp || '').trim();
        if (!jp) continue;
        const pos = String(t.pos || '표현').trim();
        const key = `${jp}|${pos}`;
        if (!map.has(key)) {
          map.set(key, {
            key,
            jp,
            readingKo: String(t.readingKo || '').trim(),
            meaningKo: String(t.meaningKo || '').trim(),
            pos,
            particleNote: String(t.particleNote || '').trim(),
            level: item.level,
            examples: [],
          });
        }
        const entry = map.get(key);
        if (entry.examples.length < 3 && !entry.examples.some((ex) => ex.id === item.id)) {
          entry.examples.push({
            id: item.id,
            jp: item.jp,
            readingKo: item.readingKo,
            meaningKo: item.meaningKo,
          });
        }
      }
    }
    return Array.from(map.values()).sort((a, b) => {
      if (a.pos !== b.pos) return a.pos.localeCompare(b.pos, 'ko');
      return a.jp.localeCompare(b.jp, 'ja');
    });
  }

  function assignQuestionModes(items, requestedMode) {
    if (requestedMode !== 'mix') {
      return items.map(() => requestedMode);
    }
    const modes = ['reading', 'meaning', 'speech', 'ko2jp_choice', 'ko2jp_build', 'ko2jp_translate'];
    const result = [];
    for (let i = 0; i < items.length; i++) {
      result.push(modes[i % modes.length]);
    }
    return fisherYatesShuffle(result);
  }

  function extractPlainTextFromPayload(payload) {
    let raw = '';
    if (
      payload &&
      Array.isArray(payload.candidates) &&
      payload.candidates[0] &&
      payload.candidates[0].content &&
      Array.isArray(payload.candidates[0].content.parts)
    ) {
      raw = payload.candidates[0].content.parts
        .map((p) => (p && typeof p.text === 'string' ? p.text : ''))
        .join('');
    } else if (payload && payload.choices && payload.choices[0] && payload.choices[0].message) {
      raw = String(payload.choices[0].message.content || '');
    } else if (typeof payload === 'string') {
      raw = payload;
    }

    return String(raw || '')
      .replace(/```[a-z]*\s*/gi, '')
      .replace(/```/g, '')
      .replace(/^#{1,6}\s+/gm, '')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/__(.*?)__/g, '$1')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function resolveAiTutorRequest(settings, context, question, history) {
    const provider = settings.aiProvider || 'gemini-aistudio';
    const ctx = context || {};
    const item = ctx.item || {};
    const tokensText = Array.isArray(item.tokens)
      ? item.tokens.map((t) => `${t.jp}(${t.readingKo}=${t.meaningKo}/${t.pos || '표현'})`).join(', ')
      : '';

    const systemPrompt = [
      '당신은 친절하고 명쾌한 일본어 회화 선생님입니다.',
      '학습자가 방금 푼 문제에 대해 질문하고 있습니다. 아래 문맥을 바탕으로 한국어 해요체로 3~5문장 내외로 핵심만 쉽고 정확하게 답변하세요.',
      '실제 원어민 회화에서 조사를 생략해도 자연스러운지, 빼거나 바꾸면 뉘앙스가 어떻게 달라지는지 구체적인 예문(일본어 + 괄호 한글 발음/뜻)으로 알려주세요.',
      '마크다운 기호(**, __, #, 코드블록)는 절대 사용하지 말고, 줄바꿈과 필요시 "• " 불릿만 사용해 깔끔한 일반 텍스트로 작성하세요.',
      '',
      `[현재 문장] ${item.jp || ''}`,
      `[발음] ${item.readingKo || ''}`,
      `[뜻] ${item.meaningKo || ''}`,
      `[말투/상황] ${item.toneTag || '중립/공통'} / ${item.situationTag || '일상 대화'}`,
      tokensText ? `[단어 분석] ${tokensText}` : '',
      item.nuanceNote ? `[기존 메모] ${item.nuanceNote}` : '',
      `[풀이 결과] ${ctx.lastCorrect ? '정답' : `오답 (학습자 답: ${ctx.lastUserAnswer || '없음'})`}`,
      ctx.activeCharCount ? `[학습자 현재 배운 히라가나 수] ${ctx.activeCharCount}자` : '',
    ].filter(Boolean).join('\n');

    const safeHistory = Array.isArray(history)
      ? history
          .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string' && m.text.trim())
          .slice(-6)
      : [];

    if (provider === 'gemini-vertex-express' || provider === 'gemini-aistudio') {
      const model = String(settings.aiModel || 'gemini-3.5-flash-lite').trim() || 'gemini-3.5-flash-lite';
      const defaultUrl =
        provider === 'gemini-vertex-express'
          ? `https://aiplatform.googleapis.com/v1/publishers/google/models/${encodeURIComponent(model)}:generateContent`
          : `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      const url = settings.aiEndpoint && settings.aiEndpoint.includes(':generateContent')
        ? settings.aiEndpoint.trim()
        : defaultUrl;

      const contents = safeHistory.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.text.trim() }],
      }));
      contents.push({ role: 'user', parts: [{ text: String(question || '').trim() }] });

      return {
        url,
        provider,
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': settings.aiApiKey,
        },
        body: {
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 450,
          },
        },
      };
    }

    const messages = [{ role: 'system', content: systemPrompt }]
      .concat(safeHistory.map((m) => ({ role: m.role, content: m.text.trim() })))
      .concat([{ role: 'user', content: String(question || '').trim() }]);

    return {
      url: settings.aiEndpoint,
      provider: 'openai-compat',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${settings.aiApiKey}`,
      },
      body: {
        model: settings.aiModel || 'gpt-4o-mini',
        temperature: 0.5,
        max_tokens: 450,
        messages,
      },
    };
  }

  function createGenerator(storage) {
    let aiPrefetchBuffer =
      typeof storage.getAiCache === 'function' ? storage.getAiCache().slice(-30) : []; // { level, item }
    let activeController = null;
    let activeAbortReason = '';
    let tutorController = null;
    let tutorAbortReason = '';
    let inFlightPromise = null;
    let inFlightKey = '';
    let rateLimitUntil = 0;
    let prefetchStatus = {
      state: aiPrefetchBuffer.length > 0 ? 'ready' : 'idle', // 'idle' | 'loading' | 'ready' | 'ok_empty' | 'error'
      message:
        aiPrefetchBuffer.length > 0
          ? `✅ 저장된 검증 문장 ${aiPrefetchBuffer.length}개 대기 중`
          : '로컬 검증 풀 즉시 출제 중 (0초 대기)',
      bufferedCount: aiPrefetchBuffer.length,
      lastUpdatedAt: 0,
    };

    function syncAiCacheToStorage() {
      if (typeof storage.setAiCache === 'function') {
        storage.setAiCache(aiPrefetchBuffer.slice(-30));
      }
    }

    function getPrefetchStatus() {
      return Object.assign({}, prefetchStatus, { bufferedCount: aiPrefetchBuffer.length });
    }

    function clearAiBuffer() {
      aiPrefetchBuffer = [];
      syncAiCacheToStorage();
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

    function getStarterPoolEntries(dataset, category) {
      if (!starterDataMod) return { entries: [], allEntries: [] };
      const isLife = dataset === 'life_sentences';
      const allEntries = isLife ? starterDataMod.LIFE_SENTENCES : starterDataMod.BASIC_VOCAB;
      const entries = isLife
        ? starterDataMod.filterLifeSentences(category)
        : starterDataMod.filterBasicVocab(category);
      return { entries, allEntries };
    }

    function buildStarterQuestionSet(options) {
      const dataset = options.dataset;
      const category = options.category || '전체';
      const mode = options.mode || 'reading';
      const count = options.count || 10;

      const { entries, allEntries } = getStarterPoolEntries(dataset, category);
      if (entries.length === 0) return [];

      const items = entries.map((e) => starterDataMod.toQuizItem(e, dataset, allEntries));
      const allItems = allEntries.map((e) => starterDataMod.toQuizItem(e, dataset, allEntries));

      const recentList = storage.getRecentIds(dataset);
      const recentSet = new Set(recentList);
      const lastSet = new Set(typeof storage.getLastSetIds === 'function' ? storage.getLastSetIds(dataset) : []);

      let unseen = fisherYatesShuffle(items.filter((it) => !recentSet.has(it.id) && !lastSet.has(it.id)));
      let picked = unseen.slice(0, count);
      if (picked.length < count) {
        const pickedIds = new Set(picked.map((x) => x.id));
        const poolRest = fisherYatesShuffle(items.filter((it) => !pickedIds.has(it.id) && !lastSet.has(it.id)));
        picked = picked.concat(poolRest.slice(0, count - picked.length));
      }
      if (picked.length < count) {
        if (items.length >= count && typeof storage.resetRecentIds === 'function') {
          storage.resetRecentIds(dataset);
        }
        const pickedIds = new Set(picked.map((x) => x.id));
        const finalRest = fisherYatesShuffle(items.filter((it) => !pickedIds.has(it.id)));
        picked = picked.concat(finalRest.slice(0, count - picked.length));
      }

      const selectedIds = picked.map((x) => x.id);
      if (selectedIds.length > 0) {
        storage.pushRecentIds(dataset, selectedIds, allEntries.length);
        if (typeof storage.setLastSetIds === 'function') {
          storage.setLastSetIds(dataset, selectedIds);
        }
      }

      const assignedModes = assignQuestionModes(picked, mode).map((qm) =>
        dataset === 'basic_vocab' && qm === 'ko2jp_build' ? 'ko2jp_choice' : qm
      );

      return picked.map((item, idx) => {
        const qMode = assignedModes[idx];
        const base = {
          index: idx,
          questionMode: qMode,
          item,
          unlockedChars: [],
        };
        if (qMode === 'reading' || qMode === 'meaning' || qMode === 'ko2jp_choice') {
          const { options: choices, answerText } = buildChoices(item, qMode, allItems);
          base.choices = choices;
          base.answerText = answerText;
        } else if (qMode === 'ko2jp_build') {
          base.choices = [];
          base.answerText = item.kana || item.jp;
          base.tileChallenge = buildTileChallenge(item, allItems);
        } else {
          base.choices = [];
          base.answerText = item.jp;
        }
        return base;
      });
    }

    function getDeckProgress(level, dataset, category) {
      if (dataset === 'basic_vocab' || dataset === 'life_sentences') {
        const { entries } = getStarterPoolEntries(dataset, category);
        const recentSet = new Set(storage.getRecentIds(dataset));
        const remaining = entries.filter((e) => !recentSet.has(e.id)).length;
        return { total: entries.length, remaining };
      }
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
      if (options && (options.dataset === 'basic_vocab' || options.dataset === 'life_sentences') && !Array.isArray(options.customItems)) {
        return buildStarterQuestionSet(options);
      }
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
        const recentIdsList = storage.getRecentIds(level);
        const recentSet = new Set(recentIdsList);
        const recentAvoidIds = new Set(recentIdsList.slice(-20));
        const lastSetIds = typeof storage.getLastSetIds === 'function' ? storage.getLastSetIds(level) : [];
        const lastSetSet = new Set(lastSetIds);
        const avoidSimilarItems = fallbackPool.filter(
          (item) => lastSetSet.has(item.id) || recentAvoidIds.has(item.id)
        );
        const globalSeenJp = new Set(typeof storage.getSeenJp === 'function' ? storage.getSeenJp() : []);

        // AI 프리패치 버퍼에서 전역 미출제·유사하지 않은 항목 최대 5개 우선 섞기 (0ms 동기 소비)
        const matchingAi = [];
        const remainingAi = [];
        for (const entry of aiPrefetchBuffer) {
          const compact = entry.item.jpCompact || charsetMod.stripToCompact(entry.item.jp);
          const alreadyUsed = globalSeenJp.has(compact) || ALL_BUILTIN_JP_SET.has(compact);
          const tooSimilar = matchingAi.some((x) => areTooSimilar(x, entry.item));
          if (
            !alreadyUsed &&
            !tooSimilar &&
            matchingAi.length < 5 &&
            (level === 'all' || entry.level === level) &&
            passesCharsetGate(entry.item, activeCharset, strict)
          ) {
            matchingAi.push(entry.item);
          } else if (!alreadyUsed) {
            remainingAi.push(entry);
          }
        }
        aiPrefetchBuffer = remainingAi;
        syncAiCacheToStorage();

        // 전역 미출제 풀: 난이도 간 전환해도 이미 푼 문장은 절대 재출제하지 않음
        const unseenPool = fallbackPool.filter(
          (item) =>
            !recentSet.has(item.id) &&
            !lastSetSet.has(item.id) &&
            !globalSeenJp.has(item.jpCompact)
        );
        const preferredUnseenPool =
          mode === 'ko2jp_build'
            ? (() => {
                const multi = unseenPool.filter((it) => Array.isArray(it.tokens) && it.tokens.length >= 2);
                return multi.length >= count ? multi : unseenPool;
              })()
            : unseenPool;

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
          const prioPicked = pickDiverseItems(prioPool, prioQuota, picked, avoidSimilarItems);
          for (const item of prioPicked) {
            picked.push(item);
            pickedIds.add(item.id);
          }
          if (prioPicked.length === 0 && count - picked.length > 0) {
            const allPrio = getEligiblePool('all', activeCharset, strict).filter(
              (item) => !pickedIds.has(item.id) && getItemUnlockedChars(item, prioritizeCharsSet).length > 0
            );
            const fallbackPrioPicked = pickDiverseItems(allPrio, Math.min(2, count - picked.length), picked, avoidSimilarItems);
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
            // 10자 이상 다문자 해금 시 풍부한 일상 회화 문장(ext-r-*)을 최우선 선발 (최대 80%)
            const isRichUnlock = unlockedExtraSet.size >= 10;
            const richCandidates = isRichUnlock
              ? unseenUnlocked.filter((item) => getItemUnlockedChars(item, unlockedExtraSet).length >= 2)
              : [];
            const extRCandidates = richCandidates.filter((item) => String(item.id || '').startsWith('ext-r-'));
            const sourceUnlocked =
              extRCandidates.length >= 5
                ? extRCandidates
                : richCandidates.length >= 3
                  ? richCandidates
                  : unseenUnlocked;
            const quotaRatio = isRichUnlock ? 0.8 : 0.5;
            const maxUnlockedQuota = Math.max(0, Math.min(Math.ceil(count * quotaRatio), count - picked.length));
            const unlockedPicked = pickDiverseItems(sourceUnlocked, maxUnlockedQuota, picked, avoidSimilarItems);
            for (const item of unlockedPicked) {
              picked.push(item);
              pickedIds.add(item.id);
            }
          }
        }

        // 2) 남은 슬롯은 전역 미출제 풀에서 유사 문장·첫 어절·상황·어미가 겹치지 않게 분산 선발
        let needMore = Math.max(0, count - picked.length);
        if (needMore > 0) {
          const remainingUnseen = preferredUnseenPool.filter((item) => !pickedIds.has(item.id));
          const unseenPicked = pickDiverseItems(remainingUnseen, needMore, picked, avoidSimilarItems);
          for (const item of unseenPicked) {
            picked.push(item);
            pickedIds.add(item.id);
          }
          needMore = Math.max(0, count - picked.length);
        }
        if (needMore > 0 && preferredUnseenPool !== unseenPool) {
          const extraUnseen = unseenPool.filter((item) => !pickedIds.has(item.id));
          const extraPicked = pickDiverseItems(extraUnseen, needMore, picked, avoidSimilarItems);
          for (const item of extraPicked) {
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
          const lastSetOnly = fallbackPool.filter((item) => lastSetSet.has(item.id));
          const cyclePicked = pickDiverseItems(notLastSet, needMore, picked, lastSetOnly);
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
        if (qMode === 'reading' || qMode === 'meaning' || qMode === 'ko2jp_choice') {
          const { options: choices, answerText } = buildChoices(item, qMode, fallbackPool);
          base.choices = choices;
          base.answerText = answerText;
        } else if (qMode === 'ko2jp_build') {
          base.choices = [];
          base.answerText = item.jp;
          base.tileChallenge = buildTileChallenge(item, fallbackPool);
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
        const tokens = Array.isArray(raw.tokens) ? raw.tokens : [];
        const readingKo = String(raw.readingKo || '').trim();
        const candidate = {
          id: raw.id || `ai-${level}-${Date.now()}-${accepted.length}`,
          level,
          jp: jpStr,
          jpCompact,
          readingKo,
          readingParts:
            Array.isArray(raw.readingParts) && raw.readingParts.length > 0
              ? raw.readingParts
              : buildReadingPartsFromTokens(tokens, readingKo),
          meaningKo: String(raw.meaningKo || '').trim(),
          toneTag: String(raw.toneTag || '중립/공통').trim(),
          situationTag: String(raw.situationTag || '일상 대화').trim(),
          nuanceNote: String(raw.nuanceNote || 'AI가 제안하고 문자셋·중복 검증을 통과한 새 표현이에요.').trim(),
          acceptedTranscripts: Array.isArray(raw.acceptedTranscripts) ? raw.acceptedTranscripts : [jpCompact],
          tokens,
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
      const isExpanded = activeCharset.size > 40;
      const examplesLine = isExpanded
        ? 'Style examples (DO NOT copy): "あさごはん を たべました か", "えき まで あるいて いきます", "まど を あけます". Vary verbs, past tense, negatives, and invitations. AVOID repeating "これ は ~ です" or "ここ は ~ です".'
        : 'Format examples (DO NOT copy): "おやすみ", "これ は なん です か", "いま は ひま です".';
      const systemPrompt = [
        'You are a Japanese conversation teacher. Output STRICT JSON: {"items":[...]} with 12 brand-new natural daily phrases.',
        `CRITICAL RULE: EVERY character in jp and tokens[].jp (except spaces) MUST be inside this exact allowed hiragana set: ${allowedList}`,
        forbiddenLine,
        'NO kanji, NO katakana, NO small kana (NO っ, ゃ, ゅ, ょ — e.g. NEVER write ちょっと/いっしょ/きょう/でんしゃ/おちゃ/りょこう), NO p-row (ぱぴぷぺぽ), NO English in jp.',
        'GRAMMAR RULE: Progressive actions ("~하고 있어요 / ~하는 중이에요") MUST use "〜て います" / "〜て います か" (e.g. "いま ごはん を たべて います か"). NEVER write ungrammatical て-form + です (NEVER "たべて です か").',
        'TRANSLATION RULE: meaningKo MUST faithfully match the exact words and structure of jp so Korean->Japanese quizzes are fair and natural (e.g. NEVER translate noun-only "いま ごはん です か" as "지금 밥 먹는 중이에요?" — use "지금 식사 시간이에요?").',
        'KOREAN NATURALNESS: Write meaningKo in natural spoken Korean (real daily conversation/KakaoTalk). NEVER use awkward robotic phrasing like "점심 식사로 할게요" or "뜨거운 물은 아직 괜찮나요?". Focus on high-frequency phrases Japanese natives actually use every day.',
        `Focus theme for this batch: ${theme}.`,
        usedLine,
        examplesLine,
        'Schema: {"jp":"space separated","readingKo":"Korean reading (particle は->와, へ->에, を->오)","meaningKo":"Korean meaning","toneTag":"존댓말|반말/친한 형·친구|중립/공통","situationTag":"일상 대화|식당/주문|쇼핑|안부|밥 약속|시간 묻기|장소/이동|감정/반응|건강/배려|날씨/계절|취미/여가","nuanceNote":"short Korean note","tokens":[{"jp":"...","readingKo":"...","meaningKo":"...","pos":"명사|조사|형용사|표현"}]}',
      ].filter(Boolean).join('\n');
      const userPrompt = `Generate 12 BRAND-NEW natural ${level === 'all' ? 'mixed-level' : level} Japanese everyday phrases on theme "${theme}" with diverse verbs and sentence patterns, strictly using only the allowed hiragana set (zero small kana っゃゅょ, zero ぱぴぷぺぽ).`;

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
     * 선택적 백그라운드 AI 프리패치 (초안정 버전).
     * - UI는 항상 0ms 로컬 풀 사용 (비차단)
     * - 동일 키 진행 중 요청 중복 제거 + 429 쿨다운 + 취소 사유 분리 + 1회 자동 재시도
     * - 영구 aiCache 저장 및 차분한 상태 표시
     */
    async function prefetchAiInBackground(level, fetchImpl, options) {
      const opts = options || {};
      const force = Boolean(opts.force);
      const settings = storage.getState().settings;
      const provider = settings.aiProvider || 'gemini-aistudio';
      const needsEndpoint = provider === 'openai-compat';
      if (!settings.aiEnabled || !settings.aiApiKey || (needsEndpoint && !settings.aiEndpoint)) {
        prefetchStatus = {
          state: aiPrefetchBuffer.length > 0 ? 'ready' : 'idle',
          message: settings.aiApiKey
            ? 'AI 백그라운드 프리패치가 꺼져 있어요 (로컬 140문장 풀 사용)'
            : '미연결 · API 키 입력 후 [프리패치 테스트]로 연결하세요',
          bufferedCount: aiPrefetchBuffer.length,
          lastUpdatedAt: Date.now(),
        };
        return { ok: false, reason: 'disabled', added: 0 };
      }

      if (!force && rateLimitUntil > Date.now()) {
        return { ok: false, reason: 'cooldown', added: 0 };
      }

      const activeCharset = storage.getActiveCharset();
      const strict = storage.isStrict33Mode();
      const charsetSig = Array.from(activeCharset).sort().join('');
      const reqKey = `${level}|${charsetSig}`;

      if (!force && inFlightPromise && inFlightKey === reqKey) {
        return inFlightPromise;
      }

      if (activeController) {
        activeAbortReason = 'superseded';
        try {
          activeController.abort();
        } catch (_) {
          // ignore
        }
      }

      const timeoutMs = Math.min(12000, Math.max(4000, Number(settings.aiTimeoutMs) || 8000));
      const doFetch = fetchImpl || (typeof fetch === 'function' ? fetch : null);
      if (!doFetch) {
        return { ok: false, reason: 'no-fetch', added: 0 };
      }

      const runOnce = async (attempt) => {
        const controller = new AbortController();
        activeController = controller;
        activeAbortReason = '';
        const timerId = setTimeout(() => {
          activeAbortReason = 'timeout';
          controller.abort();
        }, timeoutMs);

        if (attempt === 0) {
          prefetchStatus = {
            state: aiPrefetchBuffer.length > 0 ? 'ready' : 'loading',
            message: `백그라운드 AI 프리패치 중... (최대 ${(timeoutMs / 1000).toFixed(0)}초 · 퀴즈는 0초 진행)`,
            bufferedCount: aiPrefetchBuffer.length,
            lastUpdatedAt: Date.now(),
          };
        }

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
            if (code === 429) {
              rateLimitUntil = Date.now() + 30000;
            }
            if (!fetchImpl && attempt === 0 && code >= 500) {
              await new Promise((r) => setTimeout(r, 600));
              return runOnce(1);
            }
            const hint =
              code === 401 || code === 403
                ? 'API 키 권한 또는 제공자 설정을 확인하세요.'
                : code === 404
                  ? '모델명 또는 엔드포인트 URL을 확인하세요.'
                  : code === 429
                    ? '호출 한도를 초과했어요. 30초 후 자동 재시도합니다.'
                    : '일시적인 외부 AI 응답 오류가 발생했어요.';
            const err = new Error(`HTTP ${code} — ${hint}`);
            err.httpCode = code;
            throw err;
          }

          const payload = await response.json();
          const validItems = normalizeAiResponseItems(payload, level, activeCharset, strict);

          for (const item of validItems) {
            aiPrefetchBuffer.push({ level, item });
          }
          if (aiPrefetchBuffer.length > 30) {
            aiPrefetchBuffer = aiPrefetchBuffer.slice(-30);
          }
          syncAiCacheToStorage();

          if (validItems.length > 0) {
            prefetchStatus = {
              state: 'ready',
              message: `✅ AI 연결됨 · 검증 통과 문장 ${aiPrefetchBuffer.length}개 준비됨`,
              bufferedCount: aiPrefetchBuffer.length,
              lastUpdatedAt: Date.now(),
            };
          } else {
            prefetchStatus = {
              state: aiPrefetchBuffer.length > 0 ? 'ready' : 'ok_empty',
              message:
                aiPrefetchBuffer.length > 0
                  ? `✅ AI API 연결 정상 · 기존 대기 문장 ${aiPrefetchBuffer.length}개 유지`
                  : '✅ AI API 연결 정상 · 이번 배치는 33자 기준에 안 맞아 로컬 풀 유지',
              bufferedCount: aiPrefetchBuffer.length,
              lastUpdatedAt: Date.now(),
            };
          }
          return { ok: validItems.length > 0, reason: validItems.length > 0 ? 'ok' : 'filtered-out', added: validItems.length };
        } catch (err) {
          clearTimeout(timerId);
          const isAbort = err && err.name === 'AbortError';
          if (isAbort && activeAbortReason === 'superseded') {
            return { ok: false, reason: 'superseded', added: 0 };
          }
          const isTimeout = isAbort;
          if (!fetchImpl && attempt === 0 && (isTimeout || !(err && err.httpCode))) {
            await new Promise((r) => setTimeout(r, 600));
            return runOnce(1);
          }
          const httpCode = err && err.httpCode ? err.httpCode : 0;
          const safeMsg = err && err.message ? String(err.message).replace(/(AIza|AQ\.)[A-Za-z0-9._-]+/g, '<KEY>') : '';
          const isAuthOrConfigError = httpCode === 401 || httpCode === 403 || httpCode === 404;

          if (aiPrefetchBuffer.length > 0 && !isAuthOrConfigError) {
            prefetchStatus = {
              state: 'ready',
              message: `✅ 대기 문장 ${aiPrefetchBuffer.length}개 유지 중 (최근 요청 지연으로 잠시 보류)`,
              bufferedCount: aiPrefetchBuffer.length,
              lastUpdatedAt: Date.now(),
            };
          } else {
            prefetchStatus = {
              state: isAuthOrConfigError || force ? 'error' : 'idle',
              message: isTimeout
                ? `응답이 지연되어(${Math.round(timeoutMs / 1000)}초) 로컬 검증 풀로 계속합니다.`
                : safeMsg.startsWith('HTTP ')
                  ? `연결 확인 필요 (${safeMsg}) → 로컬 풀 유지`
                  : '일시적 네트워크 지연 → 로컬 검증 풀로 즉시 계속합니다.',
              bufferedCount: aiPrefetchBuffer.length,
              lastUpdatedAt: Date.now(),
            };
          }
          return { ok: false, reason: isTimeout ? 'timeout' : 'error', added: 0 };
        } finally {
          if (activeController === controller) {
            activeController = null;
          }
        }
      };

      inFlightKey = reqKey;
      const promise = runOnce(0).finally(() => {
        if (inFlightPromise === promise) {
          inFlightPromise = null;
          inFlightKey = '';
        }
      });
      inFlightPromise = promise;
      return promise;
    }

    function cancelPrefetch() {
      if (activeController) {
        activeAbortReason = 'superseded';
        try {
          activeController.abort();
        } catch (_) {
          // ignore
        }
        activeController = null;
      }
    }

    function cancelTutorRequest() {
      if (tutorController) {
        tutorAbortReason = 'cancelled';
        try {
          tutorController.abort();
        } catch (_) {
          // ignore
        }
        tutorController = null;
      }
    }

    async function askAiTutor(context, question, history, fetchImpl) {
      const q = String(question || '').trim();
      if (!q) {
        return { ok: false, reason: 'empty', message: '질문을 입력해 주세요.' };
      }

      const settings = storage.getState().settings;
      const provider = settings.aiProvider || 'gemini-aistudio';
      const needsEndpoint = provider === 'openai-compat';
      if (!settings.aiApiKey || (needsEndpoint && !settings.aiEndpoint)) {
        return {
          ok: false,
          reason: 'no-key',
          message: 'AI 설정에서 API 키를 먼저 연결해 주세요.',
        };
      }

      const doFetch = fetchImpl || (typeof fetch === 'function' ? fetch : null);
      if (!doFetch) {
        return { ok: false, reason: 'no-fetch', message: '이 환경에서는 AI 질문을 보낼 수 없어요.' };
      }

      cancelTutorRequest();
      const timeoutMs = 12000;

      const runOnce = async (attempt) => {
        const controller = new AbortController();
        tutorController = controller;
        tutorAbortReason = '';
        const timerId = setTimeout(() => {
          tutorAbortReason = 'timeout';
          controller.abort();
        }, timeoutMs);

        try {
          const req = resolveAiTutorRequest(settings, context, q, history);
          const response = await doFetch(req.url, {
            method: 'POST',
            headers: req.headers,
            body: JSON.stringify(req.body),
            signal: controller.signal,
          });
          clearTimeout(timerId);

          if (!response || !response.ok) {
            const code = response ? response.status : 0;
            if (!fetchImpl && attempt === 0 && code >= 500) {
              await new Promise((r) => setTimeout(r, 600));
              return runOnce(1);
            }
            const hint =
              code === 401 || code === 403
                ? 'API 키 권한을 확인해 주세요.'
                : code === 404
                  ? '모델명 또는 엔드포인트를 확인해 주세요.'
                  : code === 429
                    ? '호출 한도를 잠시 초과했어요. 30초 후 다시 물어봐 주세요.'
                    : '일시적인 AI 응답 오류가 발생했어요.';
            const err = new Error(`HTTP ${code} — ${hint}`);
            err.httpCode = code;
            throw err;
          }

          const payload = await response.json();
          const answer = extractPlainTextFromPayload(payload);
          if (!answer) {
            return {
              ok: false,
              reason: 'empty-response',
              message: '답변을 불러오지 못했어요. 질문을 조금 바꿔 다시 물어봐 주세요.',
            };
          }
          return { ok: true, answer };
        } catch (err) {
          clearTimeout(timerId);
          const isAbort = err && err.name === 'AbortError';
          if (isAbort && tutorAbortReason === 'cancelled') {
            return { ok: false, reason: 'aborted', message: '' };
          }
          const isTimeout = isAbort;
          if (!fetchImpl && attempt === 0 && (isTimeout || !(err && err.httpCode))) {
            await new Promise((r) => setTimeout(r, 600));
            return runOnce(1);
          }
          const safeMsg = err && err.message ? String(err.message).replace(/(AIza|AQ\.)[A-Za-z0-9._-]+/g, '<KEY>') : '';
          return {
            ok: false,
            reason: isTimeout ? 'timeout' : 'error',
            message: isTimeout
              ? 'AI 응답이 조금 지연되고 있어요. 잠시 후 다시 물어봐 주세요.'
              : safeMsg.startsWith('HTTP ')
                ? safeMsg
                : '네트워크 오류로 답변을 받지 못했어요. 다시 시도해 주세요.',
          };
        } finally {
          if (tutorController === controller) {
            tutorController = null;
          }
        }
      };

      return runOnce(0);
    }

    return {
      buildQuestionSet,
      prefetchAiInBackground,
      cancelPrefetch,
      askAiTutor,
      cancelTutorRequest,
      getPrefetchStatus,
      clearAiBuffer,
      getEligiblePool: (level) => getEligiblePool(level, storage.getActiveCharset(), storage.isStrict33Mode()),
      getAllEligibleCount: () => getAllEligibleCount(storage.getActiveCharset(), storage.isStrict33Mode()),
      extractVocabulary: () => extractVocabulary(storage.getActiveCharset(), storage.isStrict33Mode()),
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
    areMeaningsTooSimilar,
    buildTileChallenge,
    buildReadingPartsFromTokens,
    extractPlainTextFromPayload,
    extractVocabulary,
    createGenerator,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.generator = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
