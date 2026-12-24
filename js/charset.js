(function (root) {
  'use strict';

  const BASIC_22 = [
    { char: 'あ', ko: '아', romaji: 'a', group: 'basic', row: 'あ행' },
    { char: 'い', ko: '이', romaji: 'i', group: 'basic', row: 'あ행' },
    { char: 'お', ko: '오', romaji: 'o', group: 'basic', row: 'あ행' },
    { char: 'か', ko: '카', romaji: 'ka', group: 'basic', row: 'か행' },
    { char: 'く', ko: '쿠', romaji: 'ku', group: 'basic', row: 'か행' },
    { char: 'こ', ko: '코', romaji: 'ko', group: 'basic', row: 'か행' },
    { char: 'し', ko: '시', romaji: 'shi', group: 'basic', row: 'さ행' },
    { char: 'す', ko: '스', romaji: 'su', group: 'basic', row: 'さ행' },
    { char: 'せ', ko: '세', romaji: 'se', group: 'basic', row: 'さ행' },
    { char: 'と', ko: '토', romaji: 'to', group: 'basic', row: 'た행' },
    { char: 'な', ko: '나', romaji: 'na', group: 'basic', row: 'な행' },
    { char: 'に', ko: '니', romaji: 'ni', group: 'basic', row: 'な행' },
    { char: 'は', ko: '하', romaji: 'ha', group: 'basic', row: 'は행', note: '조사로 쓰일 때는 "와"로 발음' },
    { char: 'ひ', ko: '히', romaji: 'hi', group: 'basic', row: 'は행' },
    { char: 'へ', ko: '헤', romaji: 'he', group: 'basic', row: 'は행', note: '조사로 쓰일 때는 "에"로 발음' },
    { char: 'ほ', ko: '호', romaji: 'ho', group: 'basic', row: 'は행' },
    { char: 'ま', ko: '마', romaji: 'ma', group: 'basic', row: 'ま행' },
    { char: 'み', ko: '미', romaji: 'mi', group: 'basic', row: 'ま행' },
    { char: 'も', ko: '모', romaji: 'mo', group: 'basic', row: 'ま행' },
    { char: 'や', ko: '야', romaji: 'ya', group: 'basic', row: 'や행' },
    { char: 'れ', ko: '레', romaji: 're', group: 'basic', row: 'ら행' },
    { char: 'ん', ko: '응/ㄴ', romaji: 'n', group: 'basic', row: 'ん', note: '받침 소리 (뒤 소리에 따라 ㄴ·ㅁ·ㅇ)' },
  ];

  const DAKUTEN_11 = [
    { char: 'げ', ko: '게', romaji: 'ge', group: 'dakuten', row: 'が행' },
    { char: 'ご', ko: '고', romaji: 'go', group: 'dakuten', row: 'が행' },
    { char: 'ざ', ko: '자', romaji: 'za', group: 'dakuten', row: 'ざ행' },
    { char: 'じ', ko: '지', romaji: 'ji', group: 'dakuten', row: 'ざ행' },
    { char: 'ず', ko: '즈', romaji: 'zu', group: 'dakuten', row: 'ざ행' },
    { char: 'ぜ', ko: '제', romaji: 'ze', group: 'dakuten', row: 'ざ행' },
    { char: 'だ', ko: '다', romaji: 'da', group: 'dakuten', row: 'だ행' },
    { char: 'で', ko: '데', romaji: 'de', group: 'dakuten', row: 'だ행' },
    { char: 'ば', ko: '바', romaji: 'ba', group: 'dakuten', row: 'ば행' },
    { char: 'び', ko: '비', romaji: 'bi', group: 'dakuten', row: 'ば행' },
    { char: 'べ', ko: '베', romaji: 'be', group: 'dakuten', row: 'ば행' },
  ];

  const EXTRA_HIRAGANA = [
    { char: 'う', ko: '우', romaji: 'u', group: 'extra', row: 'あ행' },
    { char: 'え', ko: '에', romaji: 'e', group: 'extra', row: 'あ행' },
    { char: 'き', ko: '키', romaji: 'ki', group: 'extra', row: 'か행' },
    { char: 'け', ko: '케', romaji: 'ke', group: 'extra', row: 'か행' },
    { char: 'さ', ko: '사', romaji: 'sa', group: 'extra', row: 'さ행' },
    { char: 'そ', ko: '소', romaji: 'so', group: 'extra', row: 'さ행' },
    { char: 'た', ko: '타', romaji: 'ta', group: 'extra', row: 'た행' },
    { char: 'ち', ko: '치', romaji: 'chi', group: 'extra', row: 'た행' },
    { char: 'つ', ko: '츠', romaji: 'tsu', group: 'extra', row: 'た행' },
    { char: 'て', ko: '테', romaji: 'te', group: 'extra', row: 'た행' },
    { char: 'ぬ', ko: '누', romaji: 'nu', group: 'extra', row: 'な행' },
    { char: 'ね', ko: '네', romaji: 'ne', group: 'extra', row: 'な행' },
    { char: 'の', ko: '노', romaji: 'no', group: 'extra', row: 'な행' },
    { char: 'ふ', ko: '후', romaji: 'fu', group: 'extra', row: 'は행' },
    { char: 'む', ko: '무', romaji: 'mu', group: 'extra', row: 'ま행' },
    { char: 'め', ko: '메', romaji: 'me', group: 'extra', row: 'ま행' },
    { char: 'ゆ', ko: '유', romaji: 'yu', group: 'extra', row: 'や행' },
    { char: 'よ', ko: '요', romaji: 'yo', group: 'extra', row: 'や행' },
    { char: 'ら', ko: '라', romaji: 'ra', group: 'extra', row: 'ら행' },
    { char: 'り', ko: '리', romaji: 'ri', group: 'extra', row: 'ら행' },
    { char: 'る', ko: '루', romaji: 'ru', group: 'extra', row: 'ら행' },
    { char: 'ろ', ko: '로', romaji: 'ro', group: 'extra', row: 'ら행' },
    { char: 'わ', ko: '와', romaji: 'wa', group: 'extra', row: 'わ행' },
    { char: 'を', ko: '오', romaji: 'wo', group: 'extra', row: 'わ행', note: '목적격 조사 (발음: 오)' },
    { char: 'が', ko: '가', romaji: 'ga', group: 'extra_dakuten', row: 'が행' },
    { char: 'ぎ', ko: '기', romaji: 'gi', group: 'extra_dakuten', row: 'が행' },
    { char: 'ぐ', ko: '구', romaji: 'gu', group: 'extra_dakuten', row: 'が행' },
    { char: 'ぞ', ko: '조', romaji: 'zo', group: 'extra_dakuten', row: 'ざ행' },
    { char: 'ど', ko: '도', romaji: 'do', group: 'extra_dakuten', row: 'だ행' },
    { char: 'ぶ', ko: '부', romaji: 'bu', group: 'extra_dakuten', row: 'ば행' },
    { char: 'ぼ', ko: '보', romaji: 'bo', group: 'extra_dakuten', row: 'ば행' },
  ];

  const ALL_33 = BASIC_22.concat(DAKUTEN_11);
  const ALLOWED_33_CHARS = ALL_33.map((item) => item.char);
  const ALLOWED_33_SET = new Set(ALLOWED_33_CHARS);
  const ALL_KANA_META = ALL_33.concat(EXTRA_HIRAGANA);
  const KANA_META_MAP = new Map(ALL_KANA_META.map((item) => [item.char, item]));

  const SAFE_PUNCTUATION_RE = /[\s、。？！?!・〜～「」]/g;

  function findDisallowedChars(text, allowedSet) {
    const targetSet = allowedSet instanceof Set ? allowedSet : ALLOWED_33_SET;
    if (typeof text !== 'string') return ['<non-string>'];
    const stripped = text.replace(SAFE_PUNCTUATION_RE, '');
    const disallowed = [];
    const seen = new Set();
    for (const ch of stripped) {
      if (!targetSet.has(ch) && !seen.has(ch)) {
        seen.add(ch);
        disallowed.push(ch);
      }
    }
    return disallowed;
  }

  /**
   * 런타임 엄격 검증: 정확히 배운 히라가나 33자(+공백/기본 구두점)만 허용한다.
   * 미허용 히라가나, 가타카나, 한자, 반탁음, 요음(ゃゅょ), 촉음(っ), 영문·숫자·코드 기호는 모두 차단한다.
   */
  function isStrictlyAllowed33(text) {
    if (typeof text !== 'string') return false;
    const stripped = text.replace(SAFE_PUNCTUATION_RE, '');
    if (stripped.length === 0) return false;
    for (const ch of stripped) {
      if (!ALLOWED_33_SET.has(ch)) return false;
    }
    return true;
  }

  function isSameAs33Set(allowedSet) {
    if (!(allowedSet instanceof Set)) return true;
    if (allowedSet.size !== ALLOWED_33_SET.size) return false;
    for (const ch of ALLOWED_33_SET) {
      if (!allowedSet.has(ch)) return false;
    }
    return true;
  }

  function isAllowedByCharset(text, allowedSet) {
    if (!allowedSet || isSameAs33Set(allowedSet)) {
      return isStrictlyAllowed33(text);
    }
    if (typeof text !== 'string') return false;
    const stripped = text.replace(SAFE_PUNCTUATION_RE, '');
    if (stripped.length === 0) return false;
    for (const ch of stripped) {
      if (!allowedSet.has(ch)) return false;
    }
    return true;
  }

  function extractKanaChars(text, allowedSet) {
    if (typeof text !== 'string') return [];
    const targetSet = allowedSet instanceof Set ? allowedSet : ALLOWED_33_SET;
    const seen = new Set();
    const result = [];
    for (const ch of text) {
      if (targetSet.has(ch) && !seen.has(ch)) {
        seen.add(ch);
        result.push(ch);
      }
    }
    return result;
  }

  function getKanaMeta(ch) {
    return KANA_META_MAP.get(ch) || null;
  }

  function stripToCompact(text) {
    if (typeof text !== 'string') return '';
    return text.replace(SAFE_PUNCTUATION_RE, '');
  }

  const exported = {
    BASIC_22,
    DAKUTEN_11,
    ALL_33,
    EXTRA_HIRAGANA,
    ALL_KANA_META,
    ALLOWED_33_CHARS,
    ALLOWED_33_SET,
    SAFE_PUNCTUATION_RE,
    isStrictlyAllowed33,
    isSameAs33Set,
    isAllowedByCharset,
    findDisallowedChars,
    extractKanaChars,
    getKanaMeta,
    stripToCompact,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.charset = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
