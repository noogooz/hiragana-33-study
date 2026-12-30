import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const charset = require('../js/charset.js');
const corpus = require('../js/corpus.js');
const storageMod = require('../js/storage.js');
const generatorMod = require('../js/generator.js');
const speechMod = require('../js/speech.js');
const syncMod = require('../js/sync.js');
const grammarMod = require('../js/grammar.js');
const verbsMod = require('../js/verbs.js');
const starterDataMod = require('../js/starterData.js');

const EXPECTED_BASIC = ['あ', 'い', 'お', 'か', 'く', 'こ', 'し', 'す', 'せ', 'と', 'な', 'に', 'は', 'ひ', 'へ', 'ほ', 'ま', 'み', 'も', 'や', 'れ', 'ん'];
const EXPECTED_DAKUTEN = ['げ', 'ご', 'ざ', 'じ', 'ず', 'ぜ', 'だ', 'で', 'ば', 'び', 'べ'];

// 1. 33자 정확한 구성 검증
assert.equal(charset.BASIC_22.length, 22, '기본음은 22자여야 합니다.');
assert.equal(charset.DAKUTEN_11.length, 11, '탁음은 11자여야 합니다.');
assert.equal(charset.ALLOWED_33_CHARS.length, 33, '총 허용 히라가나는 33자여야 합니다.');
assert.deepEqual(charset.BASIC_22.map((x) => x.char), EXPECTED_BASIC);
assert.deepEqual(charset.DAKUTEN_11.map((x) => x.char), EXPECTED_DAKUTEN);
console.log('✅ 1. 33자 문자셋 구성 정확 (기본음 22 + 탁음 11 = 33)');

// 2. isStrictlyAllowed33 단위 테스트
const mustPass = ['おやすみ', 'こんばんは', 'これ は なん です か', 'にほん へ いく', 'はは は いま おみせ に います'];
for (const s of mustPass) {
  assert.equal(charset.isStrictlyAllowed33(s), true, `허용되어야 할 문자열이 차단됨: ${s}`);
}
const mustFail = [
  '',
  '   ',
  'おはよう', // う
  'ありがとう', // り, が, う
  'また あした ね', // た, ね
  'おみず を ください', // を, さ
  'アイスクリーム', // 가타카나
  '日本語', // 한자
  'ぱぴぷぺぽ', // 반탁음
  'きゃ', // 요음
  'きって', // 촉음
  'hello', // 영문
  '{"jp":"おやすみ"}', // JSON
];
for (const s of mustFail) {
  assert.equal(charset.isStrictlyAllowed33(s), false, `차단되어야 할 문자열이 통과됨: ${s}`);
}
console.log('✅ 2. isStrictlyAllowed33 긍정/부정 테스트 100% 통과');

// 3. CORPUS_33 전수 검증 (총 140개: 초급 50 / 중급 50 / 고급 40)
const ids = new Set();
const counts = { beginner: 0, intermediate: 0, advanced: 0 };
for (const item of corpus.CORPUS_33) {
  assert.ok(!ids.has(item.id), `중복 ID: ${item.id}`);
  ids.add(item.id);
  counts[item.level] += 1;

  assert.equal(
    charset.isStrictlyAllowed33(item.jp),
    true,
    `[CORPUS_33] jp 위반 (${item.id}): ${item.jp} -> ${charset.findDisallowedChars(item.jp).join(',')}`
  );
  assert.equal(
    charset.isStrictlyAllowed33(item.jpCompact),
    true,
    `[CORPUS_33] jpCompact 위반 (${item.id}): ${item.jpCompact}`
  );
  assert.equal(item.jpCompact, charset.stripToCompact(item.jp), `jpCompact 불일치 (${item.id})`);

  assert.ok(Array.isArray(item.tokens) && item.tokens.length > 0, `토큰 누락 (${item.id})`);
  for (const t of item.tokens) {
    assert.equal(
      charset.isStrictlyAllowed33(t.jp),
      true,
      `[CORPUS_33] token 위반 (${item.id}): ${t.jp} -> ${charset.findDisallowedChars(t.jp).join(',')}`
    );
    if (t.pos === '조사' && t.jp === 'は') {
      assert.equal(t.readingKo, '와', `조사 は 발음 누락 (${item.id})`);
    }
  }

  // 문장 내 독립 조사 は가 있으면 readingKo에도 '와'가 있어야 함
  if (item.jp.split(/\s+/).includes('は')) {
    assert.ok(item.readingKo.includes('와'), `조사 は→와 표기 누락 (${item.id}): ${item.readingKo}`);
  }

  // 오답 보기 검증
  assert.ok(item.distractorsReading.length >= 3, `발음 오답 3개 미만 (${item.id})`);
  assert.ok(!item.distractorsReading.includes(item.readingKo), `발음 오답에 정답 포함 (${item.id})`);
  assert.ok(new Set(item.distractorsReading).size === item.distractorsReading.length, `발음 오답 중복 (${item.id})`);

  assert.ok(item.distractorsMeaning.length >= 3, `뜻 오답 3개 미만 (${item.id})`);
  assert.ok(!item.distractorsMeaning.includes(item.meaningKo), `뜻 오답에 정답 포함 (${item.id})`);
  assert.ok(new Set(item.distractorsMeaning).size === item.distractorsMeaning.length, `뜻 오답 중복 (${item.id})`);
}
assert.equal(corpus.CORPUS_33.length, 140, `CORPUS_33 총 개수는 140개여야 합니다 (현재 ${corpus.CORPUS_33.length})`);
assert.equal(counts.beginner, 50, `초급 개수는 50개여야 합니다 (현재 ${counts.beginner})`);
assert.equal(counts.intermediate, 50, `중급 개수는 50개여야 합니다 (현재 ${counts.intermediate})`);
assert.equal(counts.advanced, 40, `고급 개수는 40개여야 합니다 (현재 ${counts.advanced})`);
console.log(`✅ 3. CORPUS_33 전수 검증 통과 (총 ${corpus.CORPUS_33.length}개: 초급 ${counts.beginner} / 중급 ${counts.intermediate} / 고급 ${counts.advanced})`);

// 4. CORPUS_UNLOCKABLE 검증: 기본 33자에서 100% 차단, 전체 확장 문자셋에서 100% 통과 + 구조/조사/오답 검증
const fullSet = new Set(charset.ALLOWED_33_CHARS.concat(charset.EXTRA_HIRAGANA.map((x) => x.char)));
const extIds = new Set();
for (const item of corpus.CORPUS_UNLOCKABLE) {
  assert.ok(!extIds.has(item.id) && !ids.has(item.id), `중복 ID: ${item.id}`);
  extIds.add(item.id);
  assert.equal(
    charset.isStrictlyAllowed33(item.jp),
    false,
    `해금용 문장이 기본 33자를 통과하면 안 됨 (${item.id}): ${item.jp}`
  );
  assert.equal(
    charset.isAllowedByCharset(item.jp, fullSet),
    true,
    `해금용 문장이 전체 해금 시에도 통과 실패 (${item.id}): ${item.jp} -> ${charset.findDisallowedChars(item.jp, fullSet).join(',')}`
  );
  assert.equal(item.jpCompact, charset.stripToCompact(item.jp), `ext jpCompact 불일치 (${item.id})`);
  assert.ok(Array.isArray(item.tokens) && item.tokens.length > 0, `ext 토큰 누락 (${item.id})`);
  for (const t of item.tokens) {
    assert.equal(
      charset.isAllowedByCharset(t.jp, fullSet),
      true,
      `[CORPUS_UNLOCKABLE] token 위반 (${item.id}): ${t.jp} -> ${charset.findDisallowedChars(t.jp, fullSet).join(',')}`
    );
    if (t.pos === '조사' && t.jp === 'は') {
      assert.equal(t.readingKo, '와', `ext 조사 は 발음 누락 (${item.id})`);
    }
    if (t.pos === '조사' && t.jp === 'へ') {
      assert.equal(t.readingKo, '에', `ext 조사 へ 발음 누락 (${item.id})`);
    }
    if (t.pos === '조사' && t.jp === 'を') {
      assert.equal(t.readingKo, '오', `ext 조사 を 발음 누락 (${item.id})`);
    }
  }
  if (item.tokens.some((t) => t.pos === '조사' && t.jp === 'は')) {
    assert.ok(item.readingKo.includes('와'), `ext 조사 は→와 표기 누락 (${item.id}): ${item.readingKo}`);
  }
  assert.ok(item.distractorsReading.length >= 3, `ext 발음 오답 3개 미만 (${item.id})`);
  assert.ok(!item.distractorsReading.includes(item.readingKo), `ext 발음 오답에 정답 포함 (${item.id})`);
  assert.ok(new Set(item.distractorsReading).size === item.distractorsReading.length, `ext 발음 오답 중복 (${item.id})`);
  assert.ok(item.distractorsMeaning.length >= 3, `ext 뜻 오답 3개 미만 (${item.id})`);
  assert.ok(!item.distractorsMeaning.includes(item.meaningKo), `ext 뜻 오답에 정답 포함 (${item.id})`);
  assert.ok(new Set(item.distractorsMeaning).size === item.distractorsMeaning.length, `ext 뜻 오답 중복 (${item.id})`);
}
console.log(`✅ 4. CORPUS_UNLOCKABLE ${corpus.CORPUS_UNLOCKABLE.length}개 차단/해금/구조 검증 통과`);

// 4-1. EXTRA_HIRAGANA 31자 전수 단독 해금 보장 및 우선 출제 검증
assert.equal(charset.EXTRA_HIRAGANA.length, 31, '확장 히라가나는 31자여야 합니다.');
for (const extra of charset.EXTRA_HIRAGANA) {
  const testStore = storageMod.createStorage();
  const testGen = generatorMod.createGenerator(testStore);
  testStore.toggleCharsetChar(extra.char);
  assert.equal(testStore.isStrict33Mode(), false, `${extra.char} 해금 후 커스텀 모드여야 합니다.`);

  for (const lv of ['beginner', 'intermediate', 'advanced']) {
    const unlockedForLevel = testGen.getUnlockedMatchingItems(lv);
    assert.ok(
      unlockedForLevel.length >= 1,
      `'${extra.char}' 단독 해금 시 ${lv} 난이도 문장이 최소 1개 이상 열려야 합니다.`
    );
    const qSet = testGen.buildQuestionSet({ level: lv, mode: 'reading', count: 10 });
    assert.equal(qSet.length, 10, `'${extra.char}'/${lv} 세트 길이 오류`);
    const hasUnlockedChar = qSet.some(
      (q) => q.item.jp.includes(extra.char) && Array.isArray(q.unlockedChars) && q.unlockedChars.includes(extra.char)
    );
    assert.equal(
      hasUnlockedChar,
      true,
      `'${extra.char}' 단독 해금 후 ${lv} 10문제 세트에 해당 글자 문장이 포함되지 않았습니다.`
    );
  }
}
console.log('✅ 4-1. EXTRA_HIRAGANA 31자 전수 단독 해금(초/중/고 각 1개↑) 및 우선 출제 검증 통과');

// 5. Storage / Generator / 0초 즉시 출제 / 중복 제외 / AI 필터링·타임아웃 폴백 검증
const store = storageMod.createStorage();
const gen = generatorMod.createGenerator(store);

assert.equal(store.isStrict33Mode(), true);
const t0 = Date.now();
const set1 = gen.buildQuestionSet({ level: 'beginner', mode: 'mix', count: 10 });
const set2 = gen.buildQuestionSet({ level: 'beginner', mode: 'reading', count: 10 });
const elapsed = Date.now() - t0;

assert.equal(set1.length, 10);
assert.equal(set2.length, 10);
assert.ok(elapsed < 100, `즉석 출제가 느림: ${elapsed}ms`);

const set1Ids = new Set(set1.map((q) => q.item.id));
assert.equal(set1Ids.size, 10, '한 세트 내 중복 출제 발생');
const overlap = set2.filter((q) => set1Ids.has(q.item.id)).length;
assert.equal(overlap, 0, `최근 출제 이력 제외 실패 (overlap=${overlap})`);

for (const q of set2) {
  assert.equal(q.choices.length, 4);
  assert.equal(q.choices.filter((c) => c.isCorrect).length, 1);
  assert.equal(charset.isStrictlyAllowed33(q.item.jp), true);
}

// 음성 인식 정답 매칭
const beg02 = corpus.CORPUS_33.find((x) => x.id === 'beg-02');
assert.equal(speechMod.evaluateSpeechAnswer('こんばんは', beg02).isCorrect, true);
assert.equal(speechMod.evaluateSpeechAnswer('今晩は', beg02).isCorrect, true);
assert.equal(speechMod.evaluateSpeechAnswer('콘반와', beg02).isCorrect, true);
assert.equal(speechMod.evaluateSpeechAnswer('おはよう', beg02).isCorrect, false);

// AI 응답 필터링 (금지 문자, 코드 누출, 내장 코퍼스 중복, seenJp 중복 차단)
{
  const aiStore = storageMod.createStorage();
  aiStore.addSeenJp(['すでにみたぶんしょう']);
  const aiGen = generatorMod.createGenerator(aiStore);

  const normalized = aiGen.normalizeAiResponseItems(
    {
      items: [
        {
          jp: 'あかい いす は やすい です', // 완전 신규 33자 문장 -> 통과
          readingKo: '아카이 이스 와 야스이 데스',
          meaningKo: '빨간 의자는 저렴해요',
          tokens: [{ jp: 'あかい', readingKo: '아카이', meaningKo: '빨갛다', pos: '형용사' }],
        },
        {
          jp: 'おやすみ', // 내장 코퍼스 중복 -> 차단
          readingKo: '오야스미',
          meaningKo: '잘 자',
          tokens: [{ jp: 'おやすみ', readingKo: '오야스미', meaningKo: '잘 자', pos: '표현' }],
        },
        {
          jp: 'すでに みた ぶんしょう', // seenJp 중복 -> 차단
          readingKo: '스데니 미타',
          meaningKo: '이미 본 문장',
          tokens: [{ jp: 'すこし', readingKo: '스코시', meaningKo: '조금', pos: '명사' }],
        },
        {
          jp: 'ありがとう', // 금지 문자 포함 -> 차단
          readingKo: '아리가토우',
          meaningKo: '고마워',
          tokens: [{ jp: 'ありがとう', readingKo: '아리가토우', meaningKo: '고마워', pos: '표현' }],
        },
        {
          jp: 'こいびと は すごい です',
          readingKo: '```json {"x":1}```', // 코드 누출 -> 차단
          meaningKo: '연인은 대단해요',
          tokens: [{ jp: 'こいびと', readingKo: '코이비토', meaningKo: '연인', pos: '명사' }],
        },
      ],
    },
    'beginner',
    charset.ALLOWED_33_SET,
    true
  );
  assert.equal(normalized.length, 1, 'AI 응답 필터링이 신규 1건만 통과시켜야 함');
  assert.equal(normalized[0].jp, 'あかい いす は やすい です');

  // Gemini 네이티브 응답 + 마크다운 코드펜스 제거 파싱 테스트 (신규 문장)
  const geminiNormalized = aiGen.normalizeAiResponseItems(
    {
      candidates: [
        {
          content: {
            parts: [
              {
                text: '```json\n{"items":[{"jp":"あかい いす は やすい です","readingKo":"아카이 이스 와 야스이 데스","meaningKo":"빨간 의자는 싸요","tokens":[{"jp":"あかい","readingKo":"아카이","meaningKo":"빨갛다","pos":"형용사"}]}]}\n```',
              },
            ],
          },
        },
      ],
    },
    'intermediate',
    charset.ALLOWED_33_SET,
    true
  );
  assert.equal(geminiNormalized.length, 1, 'Gemini 네이티브 응답 파싱이 통과해야 함');
  assert.equal(geminiNormalized[0].jp, 'あかい いす は やすい です');
}

// 클라우드 동기화 페이로드 보안(API 키 제외) 및 스마트 병합 테스트
{
  const syncStore = storageMod.createStorage();
  syncStore.updateSettings({ aiApiKey: 'AIzaSECRET_LOCAL_ONLY', syncCode: 'KANA-TEST-1234', unlockedExtraChars: ['ち'] });
  const exported = syncStore.exportCloudPayload();
  assert.equal('aiApiKey' in exported.settings, false, '클라우드 페이로드에 aiApiKey가 포함되면 안 됨');
  assert.equal('syncCode' in exported.settings, false, '클라우드 페이로드에 syncCode가 포함되면 안 됨');

  syncStore.mergeInitialCloudPayload(
    {
      stats: { totalAnswered: 12, totalCorrect: 10, currentStreak: 4, bestStreak: 7 },
      charWeakness: { は: { wrong: 3, attempts: 5 } },
      wrongNotes: [
        {
          id: 'beg-01',
          wrongCount: 2,
          lastWrongAt: Date.now(),
          lastUserAnswer: '오하스미',
          item: corpus.CORPUS_33[0],
        },
      ],
      bookmarks: [{ id: 'beg-02', savedAt: Date.now(), item: corpus.CORPUS_33[1] }],
      recentIds: { beginner: ['beg-01'], intermediate: [], advanced: [], all: [] },
      lastSetIds: { beginner: [], intermediate: [], advanced: [], all: [] },
      settings: { unlockedExtraChars: ['ね'], aiApiKey: 'SHOULD_NOT_OVERWRITE' },
    },
    Date.now() + 1000
  );
  assert.equal(syncStore.getStats().totalAnswered, 12);
  assert.equal(syncStore.getWrongNotes().length, 1);
  assert.equal(syncStore.getBookmarks().length, 1);
  assert.equal(syncStore.getState().settings.aiApiKey, 'AIzaSECRET_LOCAL_ONLY', '로컬 aiApiKey 보존 필요');
  assert.equal(syncStore.getState().settings.syncCode, 'KANA-TEST-1234', '로컬 syncCode 보존 필요');
  assert.deepEqual(
    syncStore.getState().settings.unlockedExtraChars.sort(),
    ['ち', 'ね'].sort(),
    '해금 글자는 합집합 병합 필요'
  );
  assert.equal(
    syncStore.applyRemoteCloudPayload({ stats: { totalAnswered: 1, totalCorrect: 0 }, settings: {} }, 1),
    false,
    '구버전 원격 스냅샷은 무시되어야 함'
  );
  assert.equal(
    syncStore.applyRemoteCloudPayload(
      { stats: { totalAnswered: 20, totalCorrect: 18, currentStreak: 5, bestStreak: 9 }, wrongNotes: [], bookmarks: [], settings: {} },
      Date.now() + 10000
    ),
    true,
    '최신 원격 스냅샷은 반영되어야 함'
  );
  assert.equal(syncStore.getStats().totalAnswered, 20);
  assert.equal(syncStore.getWrongNotes().length, 0);
  assert.equal(syncStore.getState().settings.aiApiKey, 'AIzaSECRET_LOCAL_ONLY');
}

// AES-GCM API 키 종단간 암호화/복호화 왕복 테스트
{
  const testCode = 'KANA-AB12-CD34';
  const sampleSecret = 'TEST_SECRET_KEY_1234567890';
  const cipher = await syncMod.encryptSecretWithCode(sampleSecret, testCode);
  assert.ok(cipher && cipher.length > 20, '암호문이 생성되어야 함');
  assert.equal(cipher.includes(sampleSecret), false, '암호문에 평문 키가 노출되면 안 됨');
  const decrypted = await syncMod.decryptSecretWithCode(cipher, testCode);
  assert.equal(decrypted, sampleSecret, '같은 코드로 복호화 시 원본과 일치해야 함');
  const wrongDecrypted = await syncMod.decryptSecretWithCode(cipher, 'KANA-WRNG-CODE');
  assert.equal(wrongDecrypted, '', '다른 코드로 복호화 시 실패해야 함');
}
console.log('✅ 5-3. Gemini 네이티브 파싱 & 클라우드 동기화 병합·AES-GCM 암호화 검증 통과');

// AI 타임아웃 / AbortController 폴백 테스트
store.updateSettings({
  aiEnabled: true,
  aiEndpoint: 'https://example.invalid/chat',
  aiApiKey: 'test-key',
  aiTimeoutMs: 3000,
});
const abortRes = await gen.prefetchAiInBackground('beginner', () => Promise.reject(Object.assign(new Error('aborted'), { name: 'AbortError' })));
assert.equal(abortRes.ok, false);
assert.equal(abortRes.reason, 'timeout');
// 5-1. 전 난이도 완주 무중복 테스트 (초50/중50/고40/전체140)
for (const [lv, rounds] of [['beginner', 5], ['intermediate', 5], ['advanced', 4], ['all', 14]]) {
  const s = storageMod.createStorage();
  const g = generatorMod.createGenerator(s);
  const seen = new Set();
  for (let round = 0; round < rounds; round++) {
    const qSet = g.buildQuestionSet({ level: lv, mode: 'reading', count: 10 });
    assert.equal(qSet.length, 10, `${lv} round ${round} 길이 오류`);
    for (const q of qSet) {
      assert.equal(seen.has(q.item.id), false, `${lv} 완주 전 중복 출제됨: ${q.item.id}`);
      seen.add(q.item.id);
    }
    if (round === 0 && lv === 'all') {
      // 세트 내 유사 문장 0쌍 확인
      for (let i = 0; i < qSet.length; i++) {
        for (let j = i + 1; j < qSet.length; j++) {
          assert.equal(
            generatorMod.areTooSimilar(qSet[i].item, qSet[j].item),
            false,
            `all 첫 세트 내 유사 문장 동시 출제: "${qSet[i].item.jp}" vs "${qSet[j].item.jp}"`
          );
        }
      }
    }
  }
  assert.equal(seen.size, rounds * 10, `${lv} 전체 완주 시 ${rounds * 10}개 전부 고유해야 함`);
}

// 5-1b. 난이도 전환(beginner -> all) 전역 무중복 테스트
{
  const s = storageMod.createStorage();
  const g = generatorMod.createGenerator(s);
  const b1 = g.buildQuestionSet({ level: 'beginner', mode: 'reading', count: 10 });
  const b2 = g.buildQuestionSet({ level: 'beginner', mode: 'reading', count: 10 });
  const seenBegin = new Set(b1.concat(b2).map((q) => q.item.jpCompact));
  const all1 = g.buildQuestionSet({ level: 'all', mode: 'reading', count: 10 });
  const crossOverlap = all1.filter((q) => seenBegin.has(q.item.jpCompact)).length;
  assert.equal(crossOverlap, 0, `난이도 전환(beginner->all) 중 중복 발생: ${crossOverlap}`);
}

// 5-2. 해금 문장 비반복 검증: ち 단독 해금 직후 1세트에는 ち 포함, 2세트 연속 생성 시 1세트와 중복 0개
{
  const s = storageMod.createStorage();
  const g = generatorMod.createGenerator(s);
  s.toggleCharsetChar('ち');
  const setA = g.buildQuestionSet({ level: 'beginner', mode: 'reading', count: 10, prioritizeChars: ['ち'] });
  const setB = g.buildQuestionSet({ level: 'beginner', mode: 'reading', count: 10 });
  assert.equal(setA.some((q) => q.item.jp.includes('ち')), true, '해금 직후 1세트에 ち 문장이 포함되어야 함');
  const idsA = new Set(setA.map((q) => q.item.id));
  const overlapAB = setB.filter((q) => idsA.has(q.item.id)).length;
  assert.equal(overlapAB, 0, `해금 후 연속 2세트에 중복 출제 발생 (${overlapAB}개)`);
}
console.log('✅ 5-1/5-2. 전 난이도 완주(초50/중50/고40/전체140) 무중복 & 난이도 전환 무중복 & 유사문장 0쌍 검증 통과');

// 6. JS 파일 내 안전하지 않은 innerHTML 사용 여부 확인
for (const file of ['js/charset.js', 'js/corpus.js', 'js/grammar.js', 'js/verbs.js', 'js/starterData.js', 'js/storage.js', 'js/sync.js', 'js/speech.js', 'js/generator.js', 'js/ui.js', 'js/app.js']) {
  const src = fs.readFileSync(path.resolve(process.cwd(), file), 'utf8');
  assert.equal(/\binnerHTML\b|\bouterHTML\b|document\.write/.test(src), false, `${file}에 안전하지 않은 HTML 삽입이 있음`);
}
// 6-1. 한글 IME 자모 분리 방지 회귀 검증 (검색 입력 시 전체 리렌더·setSelectionRange 금지)
{
  const appSrc = fs.readFileSync(path.resolve(process.cwd(), 'js/app.js'), 'utf8');
  const uiSrc = fs.readFileSync(path.resolve(process.cwd(), 'js/ui.js'), 'utf8');
  assert.equal(appSrc.includes('setSelectionRange('), false, 'js/app.js에 IME를 깨뜨리는 setSelectionRange 호출이 남아 있음');
  const compEndCount = (uiSrc.match(/onCompositionEnd:/g) || []).length;
  assert.ok(compEndCount >= 4, `js/ui.js의 onCompositionEnd 바인딩이 부족함 (${compEndCount} < 4)`);
  for (const host of ['basic_vocab', 'life_sentences', 'vocab_list', 'verb_table']) {
    assert.ok(uiSrc.includes(`searchHost: '${host}'`), `js/ui.js에 searchHost '${host}'가 없음`);
  }
}
console.log('✅ 6. 전체 11개 JS 파일 DOM 렌더링 안전성(innerHTML 미사용) 및 한글 IME 검색 보호 검증 통과');

// 7. 문법 10강 & 실전 회화 6편 33자 엄격 검증
assert.equal(grammarMod.GRAMMAR_LESSONS.length, 10, '문법 강좌는 10개여야 함');
assert.equal(grammarMod.DIALOGUES.length, 6, '실전 회화는 6편이어야 함');
for (const lesson of grammarMod.GRAMMAR_LESSONS) {
  const allowed = new Set(charset.ALLOWED_33_CHARS.concat(lesson.requiredExtraChars || []));
  for (const ex of lesson.examples) {
    const ok =
      lesson.requiredExtraChars.length === 0
        ? charset.isStrictlyAllowed33(ex.jp)
        : charset.isAllowedByCharset(ex.jp, allowed);
    assert.equal(ok, true, `[GRAMMAR] ${lesson.id} 위반: ${ex.jp} -> ${charset.findDisallowedChars(ex.jp, allowed).join(',')}`);
  }
}
for (const dlg of grammarMod.DIALOGUES) {
  for (const ln of dlg.lines) {
    assert.equal(charset.isStrictlyAllowed33(ln.jp), true, `[DIALOGUE] ${dlg.id} 위반: ${ln.jp} -> ${charset.findDisallowedChars(ln.jp).join(',')}`);
  }
}
console.log('✅ 7. 문법 10강(기본 7 + 해금 3) & 실전 회화 6편 문자셋 검증 통과');

// 8. 한→일 3종 모드, 단어장 추출, 일일 목표/마스터/AI 캐시 안정화 검증
{
  const s = storageMod.createStorage();
  const g = generatorMod.createGenerator(s);

  // ko2jp_choice
  const cSet = g.buildQuestionSet({ level: 'beginner', mode: 'ko2jp_choice', count: 10 });
  assert.equal(cSet.length, 10);
  for (const q of cSet) {
    assert.equal(q.choices.length, 4);
    assert.equal(q.choices.filter((c) => c.isCorrect).length, 1);
    assert.equal(new Set(q.choices.map((c) => c.text)).size, 4, 'ko2jp_choice 보기에 중복 발생');
    for (const c of q.choices) {
      assert.ok(c.readingKo && c.meaningKo, `ko2jp_choice 보기 발음/뜻 누락: ${c.text}`);
    }
  }

  // ko2jp_build
  const bSet = g.buildQuestionSet({ level: 'intermediate', mode: 'ko2jp_build', count: 10 });
  assert.equal(bSet.length, 10);
  for (const q of bSet) {
    assert.ok(q.tileChallenge && q.tileChallenge.answerTokens.length >= 1);
    const tileIds = new Set(q.tileChallenge.tiles.map((t) => t.tileId));
    assert.equal(tileIds.size, q.tileChallenge.tiles.length, 'tileId 중복');
    for (const ansTok of q.tileChallenge.answerTokens) {
      assert.ok(q.tileChallenge.tiles.some((t) => t.text === ansTok), `정답 토큰 누락: ${ansTok}`);
    }
  }

  // ko2jp_translate 채점
  const beg02 = corpus.CORPUS_33.find((x) => x.id === 'beg-02');
  assert.equal(speechMod.evaluateTranslationAnswer('こんばんは！', beg02).isCorrect, true);
  assert.equal(speechMod.evaluateTranslationAnswer('今晩は', beg02).isCorrect, true);
  assert.equal(speechMod.evaluateTranslationAnswer('콘반와', beg02).isCorrect, true);
  const nearRes = speechMod.evaluateTranslationAnswer('こんばん', beg02);
  assert.equal(nearRes.isCorrect, false);
  assert.equal(nearRes.isNearMiss, true, '근접 오답 감지가 동작해야 함');

  // 단어장 추출
  const vocab = g.extractVocabulary();
  assert.ok(vocab.length >= 30, `단어장 추출 부족: ${vocab.length}`);
  for (const v of vocab) {
    assert.equal(charset.isStrictlyAllowed33(v.jp), true, `단어장 비허용 문자: ${v.jp}`);
  }

  // dailyProgress / masteredWords / aiCache / 클라우드 제외
  const dp0 = s.getDailyProgress();
  assert.equal(dp0.count, 0);
  s.recordAnswer(beg02, true, 'こんばんは');
  assert.equal(s.getDailyProgress().count, 1);
  assert.equal(s.toggleMasteredWord('おやすみ'), true);
  assert.equal(s.isWordMastered('おやすみ'), true);
  const cloud = s.exportCloudPayload();
  assert.equal('dailyProgress' in cloud, true);
  assert.equal('masteredWords' in cloud, true);
  assert.equal('aiCache' in cloud, false, 'aiCache는 클라우드에 업로드되지 않아야 함');

  // 레거시 aiTimeoutMs 5000 -> 8000 자동 마이그레이션
  const legacyBackend = (() => {
    const data = {
      kana33_app_state_v1: JSON.stringify({ settings: { aiTimeoutMs: 5000 } }),
    };
    return {
      getItem: (k) => data[k] || null,
      setItem: (k, v) => { data[k] = v; },
    };
  })();
  const legacyStore = storageMod.createStorage(legacyBackend);
  assert.equal(legacyStore.getState().settings.aiTimeoutMs, 8000, '레거시 5000ms 타임아웃은 8000ms로 상향되어야 함');

  // AI readingParts 자동 생성 + HTTP 200 빈 통과 시 ok_empty(오류 아님)
  const parts = generatorMod.buildReadingPartsFromTokens(
    [
      { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사' },
      { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사' },
    ],
    '코레 와'
  );
  assert.ok(parts.some((p) => p.isParticleHa && p.text === '와'), '조사 は→와 자동 하이라이트 누락');

  s.updateSettings({ aiEnabled: true, aiApiKey: 'test-key' });
  const emptyOkRes = await g.prefetchAiInBackground(
    'beginner',
    () => Promise.resolve({ ok: true, json: async () => ({ items: [{ jp: 'ありがとう', readingKo: '아리가토우', meaningKo: '고마워', tokens: [{ jp: 'ありがとう', readingKo: '아리가토우', meaningKo: '고마워', pos: '표현' }] }] }) }),
    { force: true }
  );
  assert.equal(emptyOkRes.ok, false);
  assert.equal(emptyOkRes.reason, 'filtered-out');
  assert.equal(g.getPrefetchStatus().state, 'ok_empty', 'HTTP 200 필터 0건은 오류가 아니라 ok_empty여야 함');
}
console.log('✅ 8. 한→일 3종 모드 · 단어장 · 일일목표 · AI 안정화 검증 통과');

// 9. 피드백 내 AI 선생님 바로 질문하기(askAiTutor) 검증
{
  const parsedGemini = generatorMod.extractPlainTextFromPayload({
    candidates: [
      {
        content: {
          parts: [{ text: '### 핵심 정리\n**조사 を**는 실제 회화에서 생략 가능해요!\n• おみず ください (오미즈 쿠다사이)' }],
        },
      },
    ],
  });
  assert.equal(parsedGemini.includes('**'), false, '마크다운 굵게 기호가 제거되어야 함');
  assert.equal(parsedGemini.includes('###'), false, '마크다운 헤딩 기호가 제거되어야 함');
  assert.ok(parsedGemini.includes('조사 を는 실제 회화에서 생략 가능해요!'));

  const parsedOpenAi = generatorMod.extractPlainTextFromPayload({
    choices: [{ message: { content: '```text\n자연스럽게 써요.\n```' } }],
  });
  assert.equal(parsedOpenAi, '자연스럽게 써요.');

  const tStore = storageMod.createStorage();
  const tGen = generatorMod.createGenerator(tStore);
  const sampleItem = corpus.CORPUS_33.find((x) => x.id === 'beg-02');

  const noKeyRes = await tGen.askAiTutor({ item: sampleItem, lastCorrect: true }, '오 생략해도 돼?', []);
  assert.equal(noKeyRes.ok, false);
  assert.equal(noKeyRes.reason, 'no-key');

  tStore.updateSettings({ aiApiKey: 'test-tutor-key', aiProvider: 'gemini-aistudio', aiModel: 'gemini-3.5-flash-lite' });
  let capturedBody = null;
  const okRes = await tGen.askAiTutor(
    { item: sampleItem, lastCorrect: true, lastUserAnswer: '콘반와', activeCharCount: 33 },
    '끝에 は는 꼭 넣어야 해?',
    [{ role: 'user', text: '발음이 왜 와야?' }, { role: 'assistant', text: '조사라서 와로 읽어요.' }],
    async (_url, init) => {
      capturedBody = JSON.parse(init.body);
      return {
        ok: true,
        json: async () => ({
          candidates: [{ content: { parts: [{ text: '네, こんばんは는 하나의 인사말이라 꼭 붙여요.' }] } }],
        }),
      };
    }
  );
  assert.equal(okRes.ok, true);
  assert.ok(okRes.answer.includes('하나의 인사말'));
  assert.equal(capturedBody.contents.length, 3, 'history 2턴 + 현재 질문 1턴이 전송되어야 함');
  assert.equal(capturedBody.generationConfig.responseMimeType, undefined, '튜터 응답은 JSON 모드가 아니어야 함');

  const timeoutRes = await tGen.askAiTutor(
    { item: sampleItem, lastCorrect: false, lastUserAnswer: '콘반하' },
    '다시 설명해줘',
    [],
    () => Promise.reject(Object.assign(new Error('aborted'), { name: 'AbortError' }))
  );
  assert.equal(timeoutRes.ok, false);
  assert.equal(timeoutRes.reason, 'timeout');
}
console.log('✅ 9. AI 선생님 바로 질문하기(파싱·history·키없음·타임아웃) 검증 통과');

// 10. 확장 298문장(총 400개) & 유사도 강화 & 62자 다문자 해금 다양성 & removeRecentIds 검증
assert.equal(corpus.CORPUS_UNLOCKABLE.length, 400, `CORPUS_UNLOCKABLE 개수는 400개여야 함 (현재 ${corpus.CORPUS_UNLOCKABLE.length})`);
{
  const allCorpus = corpus.CORPUS_33.concat(corpus.CORPUS_UNLOCKABLE);
  const compactSet = new Set();
  for (const it of allCorpus) {
    assert.equal(compactSet.has(it.jpCompact), false, `전체 코퍼스 중복 문장(jpCompact): ${it.id} (${it.jpCompact})`);
    compactSet.add(it.jpCompact);
    assert.notEqual(it.meaningKo, '점심 식사로 할게요', `어색한 문구 잔존: ${it.id}`);
    assert.notEqual(it.meaningKo, '뜨거운 물은 아직 괜찮나요?', `어색한 문구 잔존: ${it.id}`);
  }
  const mustExistPhrases = [
    'ふくろ は いりません',
    'おかいけい おねがい します',
    'はじめまして',
    'かんこく から きました',
    'にほん に いきたい です',
  ];
  for (const phrase of mustExistPhrases) {
    assert.ok(allCorpus.some((x) => x.jp === phrase), `핵심 일상 문장 누락: ${phrase}`);
  }

  const adv11 = corpus.CORPUS_33.find((x) => x.id === 'adv-11');
  assert.equal(adv11.meaningKo, '안녕하세요, 지금 식사 시간이에요?', 'adv-11 자연스러운 직역 일치 필요');
  const extR105 = corpus.CORPUS_UNLOCKABLE.find((x) => x.id === 'ext-r-105');
  assert.equal(extR105.jp, 'せんせい に しつもん します', 'ext-r-105 자연스러운 표현 수정 필요');
  const extR121 = corpus.CORPUS_UNLOCKABLE.find((x) => x.id === 'ext-r-121');
  const extR122 = corpus.CORPUS_UNLOCKABLE.find((x) => x.id === 'ext-r-122');
  assert.ok(extR121 && extR121.jp === 'いま ごはん を たべて います か', 'ext-r-121 진행형 질문 누락');
  assert.ok(extR122 && extR122.jp === 'いま ごはん を たべて います', 'ext-r-122 진행형 평서 누락');

  // 한국어 뜻 유사도 및 과다 반복 핵심어 차단
  assert.equal(
    generatorMod.areTooSimilar(
      { jp: 'これ は おいしい です', jpCompact: 'これはおいしいです', meaningKo: '이거 맛있어요' },
      { jp: 'あかい りんご', jpCompact: 'あかいりんご', meaningKo: '이거 정말 맛있어요' }
    ),
    true,
    '한국어 뜻이 유사한 문장은 차단되어야 함'
  );
  assert.equal(
    generatorMod.areTooSimilar(
      { jp: 'おみず を ください', jpCompact: 'おみずをください', meaningKo: '물 주세요' },
      { jp: 'おみず のみます か', jpCompact: 'おみずのみますか', meaningKo: '물 드실래요?' }
    ),
    true,
    '핵심 반복어(おみず)를 공유하는 문장은 유사 문장으로 차단되어야 함'
  );

  // removeRecentIds 동작 검증
  const rs = storageMod.createStorage();
  rs.pushRecentIds('beginner', ['a', 'b', 'c'], 30);
  rs.removeRecentIds('beginner', ['b']);
  assert.deepEqual(rs.getRecentIds('beginner'), ['a', 'c']);

  // 62자 커스텀 해금 시뮬레이션: 연속 5세트(50문제) 중복 0건 + 풍부한 ext-r-* 포함 + 세트 내 유사 0쌍
  const cs = storageMod.createStorage();
  for (const extra of charset.EXTRA_HIRAGANA.slice(0, 29)) {
    cs.toggleCharsetChar(extra.char);
  }
  const cg = generatorMod.createGenerator(cs);
  const seenIds = new Set();
  let richCount = 0;
  for (let r = 0; r < 5; r++) {
    const qSet = cg.buildQuestionSet({ level: 'all', mode: 'reading', count: 10 });
    assert.equal(qSet.length, 10);
    for (let i = 0; i < qSet.length; i++) {
      assert.equal(seenIds.has(qSet[i].item.id), false, `62자 연속 5세트 중복 발생: ${qSet[i].item.id}`);
      seenIds.add(qSet[i].item.id);
      if (qSet[i].item.id.startsWith('ext-r-')) richCount += 1;
      for (let j = i + 1; j < qSet.length; j++) {
        assert.equal(
          generatorMod.areTooSimilar(qSet[i].item, qSet[j].item),
          false,
          `62자 세트 ${r + 1} 내 유사 문장 동시 출제: "${qSet[i].item.jp}" vs "${qSet[j].item.jp}"`
        );
      }
    }
  }
  assert.ok(richCount >= 10, `62자 50문제 중 풍부한 ext-r-* 문장이 충분히 포함되어야 함 (현재 ${richCount}개)`);
  console.log(`✅ 10. 다양성 대개편 검증 통과 (확장 400개, 62자 50문제 중복 0건, 유사 0쌍, ext-r-* ${richCount}개 포함)`);
}

// 11. 동사 그룹별·활용형 마스터(verbs.js + storage.verbProgress) 검증
{
  assert.equal(verbsMod.VERBS.length, 100, `동사는 정확히 100개여야 함 (현재 ${verbsMod.VERBS.length})`);
  const counts = verbsMod.getGroupCounts();
  assert.equal(counts[1], 60, `1그룹은 60개여야 함 (현재 ${counts[1]})`);
  assert.equal(counts[2], 28, `2그룹은 28개여야 함 (현재 ${counts[2]})`);
  assert.equal(counts[3], 12, `3그룹은 12개여야 함 (현재 ${counts[3]})`);
  assert.equal(counts.exception, 12, `1그룹 예외는 12개여야 함 (현재 ${counts.exception})`);

  // 일본어 문법 활용 규칙 자동 계산 검증기 (100개 × 5활용형 = 500개 전수 검사!)
  const g1Rules = {
    'う': ['い', 'わ', 'った', 'って'],
    'つ': ['ち', 'た', 'った', 'って'],
    'る': ['り', 'ら', 'った', 'って'],
    'く': ['き', 'か', 'いた', 'いて'],
    'ぐ': ['ぎ', 'が', 'いだ', 'いで'],
    'す': ['し', 'さ', 'した', 'して'],
    'む': ['み', 'ま', 'んだ', 'んで'],
    'ぶ': ['び', 'ば', 'んだ', 'んで'],
    'ぬ': ['に', 'な', 'んだ', 'んで'],
  };
  for (const v of verbsMod.VERBS) {
    const d = v.forms.dict.hiragana;
    let exp;
    if (v.group === 3) {
      if (d === 'くる') {
        exp = { masu: 'きます', nai: 'こない', ta: 'きた', masu_past: 'きました', te: 'きて' };
      } else {
        const pre = d.replace(/する$/, '');
        exp = { masu: `${pre}します`, nai: `${pre}しない`, ta: `${pre}した`, masu_past: `${pre}しました`, te: `${pre}して` };
      }
    } else if (v.group === 2) {
      const stem = d.slice(0, -1);
      exp = { masu: `${stem}ます`, nai: `${stem}ない`, ta: `${stem}た`, masu_past: `${stem}ました`, te: `${stem}て` };
    } else {
      const stem = d.slice(0, -1);
      const last = d.slice(-1);
      const [iS, aS, taS, teS] = g1Rules[last];
      exp = {
        masu: `${stem}${iS}ます`,
        nai: d === 'ある' ? 'ない' : `${stem}${aS}ない`,
        ta: d === 'いく' ? 'いった' : `${stem}${taS}`,
        masu_past: `${stem}${iS}ました`,
        te: d === 'いく' ? 'いって' : `${stem}${teS}`,
      };
    }
    for (const fk of ['masu', 'nai', 'ta', 'masu_past', 'te']) {
      assert.equal(v.forms[fk].hiragana, exp[fk], `활용 규칙 불일치 (${v.id} ${d}.${fk}): ${v.forms[fk].hiragana} !== ${exp[fk]}`);
    }
  }

  const vIds = new Set();
  const requiredForms = ['dict', 'masu', 'nai', 'ta', 'masu_past', 'te'];
  const nonHiraRe = /[\u4E00-\u9FFF\u30A0-\u30FF]/;
  for (const v of verbsMod.VERBS) {
    assert.ok(!vIds.has(v.id), `중복 동사 ID: ${v.id}`);
    vIds.add(v.id);
    assert.ok([1, 2, 3].includes(v.group), `잘못된 그룹 (${v.id}): ${v.group}`);
    assert.ok(typeof v.meaning === 'string' && v.meaning.trim().length > 0);
    for (const fk of requiredForms) {
      assert.ok(v.forms[fk] && v.forms[fk].hiragana && v.forms[fk].reading, `활용 누락 (${v.id}.${fk})`);
      assert.equal(nonHiraRe.test(v.forms[fk].hiragana), false, `동사 활용형에 한자/가타카나 혼입 (${v.id}.${fk}): ${v.forms[fk].hiragana}`);
      assert.ok(v.kanji && typeof v.kanji[fk] === 'string', `한자 보조 누락 (${v.id}.${fk})`);
    }
    assert.ok(v.example && v.example.jp_hiragana && v.example.reading && v.example.kr_natural, `예문 누락 (${v.id})`);
    assert.equal(nonHiraRe.test(v.example.jp_hiragana), false, `동사 예문 jp_hiragana에 한자/가타카나 혼입 (${v.id}): ${v.example.jp_hiragana}`);
  }

  // 필수 예외 및 불규칙 정확성 단언 (같은 발음 다른 그룹 동사 대비 getVerb)
  const byDict = (d, group) => verbsMod.VERBS.find((v) => v.forms.dict.hiragana === d && (group === undefined || v.group === group));
  for (const exc of ['かえる', 'はいる', 'はしる', 'しる', 'いる', 'きる']) {
    const v = byDict(exc, 1);
    assert.ok(v && v.group === 1 && v.isException === true, `필수 1그룹 예외 동사 누락/오분류: ${exc}`);
  }
  assert.equal(byDict('いく', 1).forms.ta.hiragana, 'いった');
  assert.equal(byDict('いく', 1).forms.te.hiragana, 'いって');
  assert.equal(byDict('ある', 1).forms.nai.hiragana, 'ない');
  assert.equal(byDict('くる', 3).forms.nai.hiragana, 'こない');
  assert.equal(byDict('あう', 1).forms.nai.hiragana, 'あわない');
  assert.equal(byDict('かえる', 1).forms.nai.hiragana, 'かえらない');
  assert.equal(byDict('かえる', 1).forms.ta.hiragana, 'かえった');
  assert.equal(byDict('かえる', 2).forms.ta.hiragana, 'かえた');
  assert.equal(byDict('たべる', 2).forms.nai.hiragana, 'たべない');
  assert.equal(byDict('たべる', 2).forms.ta.hiragana, 'たべた');
  assert.equal(byDict('のむ', 1).forms.ta.hiragana, 'のんだ');

  // 희망 표현(〜たい) 100개 × 10종 = 1,000개 전수 수학 검증!
  const desireKeys = verbsMod.DESIRE_FORM_KEYS;
  assert.equal(desireKeys.length, 10, 'DESIRE_FORM_KEYS는 10종이어야 함');
  for (const v of verbsMod.VERBS) {
    const hStem = v.forms.masu.hiragana.slice(0, -2);
    const rStem = v.forms.masu.reading.slice(0, -2);
    const kStem = v.kanji.masu.slice(0, -2);
    const expDesire = {
      tai: [`${hStem}たい`, `${rStem}타이`, `${kStem}たい`],
      tai_polite: [`${hStem}たい です`, `${rStem}타이 데스`, `${kStem}たい です`],
      tai_neg: [`${hStem}たくない`, `${rStem}타쿠나이`, `${kStem}たくない`],
      tai_neg_polite: [`${hStem}たくない です`, `${rStem}타쿠나이 데스`, `${kStem}たくない です`],
      tai_past: [`${hStem}たかった`, `${rStem}타캇타`, `${kStem}たかった`],
      tai_past_polite: [`${hStem}たかった です`, `${rStem}타캇타 데스`, `${kStem}たかった です`],
      tai_past_neg: [`${hStem}たくなかった`, `${rStem}타쿠나캇타`, `${kStem}たくなかった`],
      tai_past_neg_polite: [`${hStem}たくなかった です`, `${rStem}타쿠나캇타 데스`, `${kStem}たくなかった です`],
      tai_q: [`${hStem}たい？`, `${rStem}타이?`, `${kStem}たい？`],
      tai_q_polite: [`${hStem}たい です か`, `${rStem}타이 데스 카`, `${kStem}たい です か`],
    };
    for (const dk of desireKeys) {
      assert.ok(v.forms[dk], `희망형 누락 (${v.id}.${dk})`);
      assert.equal(v.forms[dk].hiragana, expDesire[dk][0], `희망형 불일치 (${v.id}.${dk})`);
      assert.equal(v.forms[dk].reading, expDesire[dk][1], `희망형 발음 불일치 (${v.id}.${dk})`);
      assert.equal(v.kanji[dk], expDesire[dk][2], `희망형 한자 불일치 (${v.id}.${dk})`);
      assert.equal(nonHiraRe.test(v.forms[dk].hiragana), false, `희망형 한자/가타카나 혼입 (${v.id}.${dk})`);
    }
  }

  // 구체 예시 단언 (たべる / いく / かえる 예외 / する / くる)
  const taberuCheck = byDict('たべる');
  assert.equal(taberuCheck.forms.tai.hiragana, 'たべたい');
  assert.equal(taberuCheck.forms.tai_polite.hiragana, 'たべたい です');
  assert.equal(taberuCheck.forms.tai_neg.hiragana, 'たべたくない');
  assert.equal(taberuCheck.forms.tai_neg_polite.hiragana, 'たべたくない です');
  assert.equal(taberuCheck.forms.tai_past.hiragana, 'たべたかった');
  assert.equal(taberuCheck.forms.tai_past_polite.hiragana, 'たべたかった です');
  assert.equal(taberuCheck.forms.tai_past_neg.hiragana, 'たべたくなかった');
  assert.equal(taberuCheck.forms.tai_past_neg_polite.hiragana, 'たべたくなかった です');
  assert.equal(taberuCheck.forms.tai_q.hiragana, 'たべたい？');
  assert.equal(taberuCheck.forms.tai_q_polite.hiragana, 'たべたい です か');
  assert.equal(byDict('いく', 1).forms.tai_past.hiragana, 'いきたかった');
  assert.equal(byDict('いく', 1).forms.tai_neg_polite.hiragana, 'いきたくない です');
  assert.equal(byDict('かえる', 1).forms.tai.hiragana, 'かえりたい');
  assert.equal(byDict('かえる', 1).forms.tai_past.hiragana, 'かえりたかった');
  assert.equal(byDict('する', 3).forms.tai.hiragana, 'したい');
  assert.equal(byDict('くる', 3).forms.tai_past.hiragana, 'きたかった');

  // 퀴즈 6종 유형 & 보기 발음 & 비의지 동사 제외 & recentIds 중복 회피
  for (const qType of ['group', 'conj_choice', 'conj_input', 'desire_choice', 'desire_input', 'mix']) {
    const qs = verbsMod.buildVerbQuizSet({ filter: 'all', quizType: qType, count: 10, recentIds: [] });
    assert.equal(qs.length, 10);
    for (const q of qs) {
      if (q.type === 'desire_choice' || q.type === 'desire_input') {
        assert.equal(Boolean(q.verb.isNonVolitional), false, `비의지 동사가 희망 퀴즈에 출제됨: ${q.verb.id}`);
        assert.ok(desireKeys.includes(q.targetFormKey), `희망 퀴즈 타깃 키 오류: ${q.targetFormKey}`);
      }
      assert.ok(q.explanation && q.explanation.length > 5);
      assert.ok(Array.isArray(q.choices) && q.choices.length >= 3);
      for (const c of q.choices) {
        assert.ok(c.hiragana && c.reading, `보기에 히라가나/발음 누락 (${q.verb.id})`);
      }
      assert.equal(q.choices.filter((c) => c.isCorrect).length, 1);
    }
  }
  const first10 = verbsMod.buildVerbQuizSet({ filter: 'all', quizType: 'group', count: 10, recentIds: [] });
  const firstIds = first10.map((q) => q.verb.id);
  const second10 = verbsMod.buildVerbQuizSet({ filter: 'all', quizType: 'group', count: 10, recentIds: firstIds });
  const overlap = second10.filter((q) => firstIds.includes(q.verb.id)).length;
  assert.equal(overlap, 0, `동사 퀴즈 recentIds 중복 회피 실패 (overlap=${overlap})`);

  // 직접 입력 채점 (히라가나 / 한글 발음 / 한자 + 희망 표현 및 たくありません 변형)
  const taberu = byDict('たべる');
  assert.equal(verbsMod.evaluateVerbInput('たべた', taberu, 'ta').isCorrect, true);
  assert.equal(verbsMod.evaluateVerbInput('타베타', taberu, 'ta').isCorrect, true);
  assert.equal(verbsMod.evaluateVerbInput('食べた', taberu, 'ta').isCorrect, true);
  assert.equal(verbsMod.evaluateVerbInput('たべない', taberu, 'ta').isCorrect, false);
  assert.equal(verbsMod.evaluateVerbInput('たべたかった', taberu, 'tai_past').isCorrect, true);
  assert.equal(verbsMod.evaluateVerbInput('타베타캇타', taberu, 'tai_past').isCorrect, true);
  assert.equal(verbsMod.evaluateVerbInput('食べたかった', taberu, 'tai_past').isCorrect, true);
  assert.equal(verbsMod.evaluateVerbInput('たべたくないです', taberu, 'tai_neg_polite').isCorrect, true);
  assert.equal(verbsMod.evaluateVerbInput('타베타쿠나이 데스', taberu, 'tai_neg_polite').isCorrect, true);
  assert.equal(verbsMod.evaluateVerbInput('たべたくありません', taberu, 'tai_neg_polite').isCorrect, true);

  // storage.verbProgress 기본값(한자 OFF) · 마스터 · 클라우드 병합
  const vs = storageMod.createStorage();
  assert.equal(vs.getVerbProgress().showKanji, false, '한자 표시는 기본 OFF여야 함');
  vs.setVerbShowKanji(true);
  assert.equal(vs.getVerbProgress().showKanji, true);
  vs.recordVerbAnswer('verb-01', true);
  assert.equal(vs.getVerbProgress().answered, 1);
  assert.equal(vs.getVerbProgress().correct, 1);
  assert.equal(vs.toggleMasteredVerb('verb-01'), true);
  const cloud = vs.exportCloudPayload();
  assert.ok(cloud.verbProgress && cloud.verbProgress.masteredIds.includes('verb-01'));
  vs.mergeInitialCloudPayload(
    { verbProgress: { answered: 5, correct: 4, masteredIds: ['verb-02'], recentIds: ['verb-02'], showKanji: false } },
    Date.now() + 5000
  );
  assert.equal(vs.getVerbProgress().answered, 5);
  assert.ok(vs.isVerbMastered('verb-01') && vs.isVerbMastered('verb-02'));
  console.log(`✅ 11. 동사 마스터 검증 통과 (총 ${verbsMod.VERBS.length}개, 예외 ${counts.exception}개, 퀴즈 4종·진행률 동기화 정상)`);
}

// 12. 왕초보 필수 단어 30개 카테고리 & 기초 생활 일본어 회화 100문장 검증
{
  assert.equal(starterDataMod.BASIC_VOCAB_CATEGORIES.length, 30, '기초 단어 카테고리는 정확히 30개여야 함');
  assert.equal(starterDataMod.BASIC_VOCAB.length, 574, `기초 단어 고유 개수는 574개여야 함 (현재 ${starterDataMod.BASIC_VOCAB.length})`);
  assert.equal(starterDataMod.LIFE_SENTENCE_CATEGORIES.length, 6, '생활 회화 카테고리는 정확히 6개여야 함');
  assert.equal(starterDataMod.LIFE_SENTENCES.length, 100, `생활 회화는 정확히 100문장이어야 함 (현재 ${starterDataMod.LIFE_SENTENCES.length})`);

  const existingIds = new Set(
    corpus.CORPUS_33.map((x) => x.id)
      .concat(corpus.CORPUS_UNLOCKABLE.map((x) => x.id))
      .concat(verbsMod.VERBS.map((x) => x.id))
  );
  const starterIds = new Set();
  for (const entry of starterDataMod.BASIC_VOCAB.concat(starterDataMod.LIFE_SENTENCES)) {
    assert.ok(entry.id && entry.category && entry.jp && entry.kana && entry.ko && entry.meaning, `필수 필드 누락: ${entry.id}`);
    assert.equal(typeof entry.note, 'string', `note 필드 형식 오류: ${entry.id}`);
    assert.equal(existingIds.has(entry.id), false, `기존 ID와 충돌: ${entry.id}`);
    assert.equal(starterIds.has(entry.id), false, `신규 데이터 중복 ID: ${entry.id}`);
    starterIds.add(entry.id);
  }

  for (const cat of starterDataMod.BASIC_VOCAB_CATEGORIES) {
    assert.ok(starterDataMod.filterBasicVocab(cat).length >= 10, `기초 단어 카테고리 부족: ${cat}`);
  }
  const lifeCounts = starterDataMod.getLifeSentenceCategoryCounts();
  assert.equal(lifeCounts['인원·동행 말하기'], 14);
  assert.equal(lifeCounts['자리·개수·계산·나이'], 19);
  assert.equal(lifeCounts['사진 찍기'], 11);
  assert.equal(lifeCounts['하루 일정·이동·식사 계획'], 21);
  assert.equal(lifeCounts['페이스 조절·날씨·의사 결정'], 17);
  assert.equal(lifeCounts['활동·쇼핑·마무리·소감'], 18);

  // 숫자 11~19 누락 없이 모두 존재 + 주요 예외 note 검증
  for (const numJp of ['十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九']) {
    assert.ok(starterDataMod.BASIC_VOCAB.some((v) => v.jp === numJp), `숫자 누락: ${numJp}`);
  }
  for (const excJp of ['三百', '六百', '二十歳', '1日', '20日', '一万']) {
    const found = starterDataMod.BASIC_VOCAB.find((v) => v.jp === excJp);
    assert.ok(found && found.note.length > 0, `예외/주의사항 note 누락: ${excJp}`);
  }

  // 퀴즈 생성·중복 방지·한자/가나/한글발음 채점·레거시 localStorage 호환성
  const st = storageMod.createStorage({
    getItem: (k) => (k === 'kana33_app_state_v1' ? JSON.stringify({ recentIds: { beginner: ['beg-01'] }, stats: { totalAnswered: 5, totalCorrect: 4 } }) : null),
    setItem: () => {},
  });
  assert.deepEqual(st.getRecentIds('beginner'), ['beg-01'], '레거시 recentIds 보존 실패');
  assert.deepEqual(st.getRecentIds('basic_vocab'), [], '신규 dataset 키 기본값 누락');

  const sg = generatorMod.createGenerator(st);
  const vq1 = sg.buildQuestionSet({ dataset: 'basic_vocab', category: '숫자', mode: 'mix', count: 10 });
  const vq2 = sg.buildQuestionSet({ dataset: 'basic_vocab', category: '숫자', mode: 'mix', count: 10 });
  assert.equal(vq1.length, 10);
  assert.equal(vq2.length, 10);
  const vq1Ids = new Set(vq1.map((q) => q.item.id));
  assert.equal(vq2.filter((q) => vq1Ids.has(q.item.id)).length, 0, '기초 단어 연속 2세트 중복 발생');

  const lq = sg.buildQuestionSet({ dataset: 'life_sentences', category: '전체', mode: 'mix', count: 10 });
  assert.equal(lq.length, 10);
  for (const q of vq1.concat(lq)) {
    if (q.questionMode === 'reading' || q.questionMode === 'meaning' || q.questionMode === 'ko2jp_choice') {
      assert.equal(q.choices.length, 4);
      assert.equal(q.choices.filter((c) => c.isCorrect).length, 1);
    }
  }

  const day1 = starterDataMod.toQuizItem(starterDataMod.BASIC_VOCAB.find((v) => v.jp === '1日'), 'basic_vocab', starterDataMod.BASIC_VOCAB);
  assert.equal(speechMod.evaluateTranslationAnswer('1日', day1).isCorrect, true);
  assert.equal(speechMod.evaluateTranslationAnswer('ついたち', day1).isCorrect, true);
  assert.equal(speechMod.evaluateTranslationAnswer('츠이타치', day1).isCorrect, true);
  const s1 = starterDataMod.toQuizItem(starterDataMod.LIFE_SENTENCES[0], 'life_sentences', starterDataMod.LIFE_SENTENCES);
  assert.equal(speechMod.evaluateTranslationAnswer('子供1人です。', s1).isCorrect, true);
  assert.equal(speechMod.evaluateTranslationAnswer('こどもひとりです', s1).isCorrect, true);
  assert.equal(speechMod.evaluateTranslationAnswer('코도모 히토리 데스', s1).isCorrect, true);

  console.log(`✅ 12. 왕초보 기초 단어 30개 카테고리(${starterDataMod.BASIC_VOCAB.length}개) & 생활 회화 ${starterDataMod.LIFE_SENTENCES.length}문장 검증 통과`);
}
console.log('\n🎉 모든 자동 검증 항목을 통과했습니다!');
