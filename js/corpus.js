(function (root) {
  'use strict';

  const CORPUS_33 = [
    // ==================== 초급 (beginner, 22개) ====================
    {
      id: 'beg-01',
      level: 'beginner',
      jp: 'おやすみ',
      jpCompact: 'おやすみ',
      readingKo: '오야스미',
      readingParts: [{ text: '오야스미', isParticleHa: false }],
      meaningKo: '잘 자',
      toneTag: '반말/친한 형·친구',
      situationTag: '밤 인사',
      nuanceNote: '친한 사이 밤 인사예요. 앞의 お는 부드럽고 정중한 느낌을 더해줘요.',
      acceptedTranscripts: ['おやすみ', 'お休み'],
      tokens: [
        { jp: 'おやすみ', readingKo: '오야스미', meaningKo: '잘 자 (밤 인사)', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오야수미', '오하스미', '아야스미'],
      distractorsMeaning: ['안녕하세요 (저녁)', '죄송합니다', '몸조리 잘하세요'],
    },
    {
      id: 'beg-02',
      level: 'beginner',
      jp: 'こんばんは',
      jpCompact: 'こんばんは',
      readingKo: '콘반와',
      readingParts: [
        { text: '콘반', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
      ],
      meaningKo: '안녕하세요 (저녁 인사)',
      toneTag: '중립/공통',
      situationTag: '저녁 인사',
      nuanceNote: '끝의 は는 원래 "오늘 밤은~"에서 온 조사라 "하"가 아니라 "와"로 읽어요.',
      acceptedTranscripts: ['こんばんは', '今晩は'],
      tokens: [
        { jp: 'こんばんは', readingKo: '콘반와', meaningKo: '안녕하세요 (저녁)', pos: '표현', particleNote: '끝 글자 は는 조사로 "와" 발음' },
      ],
      distractorsReading: ['콘반하', '곤반와', '코반와'],
      distractorsMeaning: ['잘 자', '바이바이 / 잘 가', '죄송합니다'],
    },
    {
      id: 'beg-03',
      level: 'beginner',
      jp: 'すみません',
      jpCompact: 'すみません',
      readingKo: '스미마센',
      readingParts: [{ text: '스미마센', isParticleHa: false }],
      meaningKo: '죄송합니다 / 저기요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '사과할 때뿐 아니라 식당에서 직원을 부르거나 길을 물을 때 정말 자주 써요.',
      acceptedTranscripts: ['すみません', '済みません'],
      tokens: [
        { jp: 'すみません', readingKo: '스미마센', meaningKo: '죄송합니다 / 실례합니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['수미마센', '스미마젠', '시미마센'],
      distractorsMeaning: ['몸조리 잘하세요', '맛있다', '정말로?'],
    },
    {
      id: 'beg-04',
      level: 'beginner',
      jp: 'おだいじに',
      jpCompact: 'おだいじに',
      readingKo: '오다이지니',
      readingParts: [{ text: '오다이지니', isParticleHa: false }],
      meaningKo: '몸조리 잘하세요 / 쾌차하세요',
      toneTag: '존댓말',
      situationTag: '건강/배려',
      nuanceNote: '아프거나 감기 걸린 사람에게 건네는 따뜻한 인사예요. 앞의 お로 정중함을 살려요.',
      acceptedTranscripts: ['おだいじに', 'お大事に'],
      tokens: [
        { jp: 'おだいじに', readingKo: '오다이지니', meaningKo: '몸조리 잘하세요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오타이지니', '오다이시니', '아다이지니'],
      distractorsMeaning: ['잘 자', '대단해 / 굉장해', '부끄럽다'],
    },
    {
      id: 'beg-05',
      level: 'beginner',
      jp: 'ばいばい',
      jpCompact: 'ばいばい',
      readingKo: '바이바이',
      readingParts: [{ text: '바이바이', isParticleHa: false }],
      meaningKo: '바이바이 / 잘 가',
      toneTag: '반말/친한 형·친구',
      situationTag: '일상 대화',
      nuanceNote: '친구·동생·연인 사이에서 헤어질 때 가볍게 쓰는 친근한 작별 인사예요.',
      acceptedTranscripts: ['ばいばい', 'バイバイ'],
      tokens: [
        { jp: 'ばいばい', readingKo: '바이바이', meaningKo: '잘 가 / 바이바이', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['하이하이', '바이바니', '다이다이'],
      distractorsMeaning: ['싫어!', '좋겠다 / 부럽다', '안녕하세요 (저녁 인사)'],
    },
    {
      id: 'beg-06',
      level: 'beginner',
      jp: 'おいしい',
      jpCompact: 'おいしい',
      readingKo: '오이시이',
      readingParts: [{ text: '오이시이', isParticleHa: false }],
      meaningKo: '맛있다',
      toneTag: '반말/친한 형·친구',
      situationTag: '식당/주문',
      nuanceNote: '끝의 い를 길게 "오이시이~" 하고 말하면 기분 좋은 감탄 느낌이 살아나요.',
      acceptedTranscripts: ['おいしい', '美味しい'],
      tokens: [
        { jp: 'おいしい', readingKo: '오이시이', meaningKo: '맛있다', pos: '형용사', particleNote: '' },
      ],
      distractorsReading: ['오이시', '아이시이', '오이지이'],
      distractorsMeaning: ['시원하다', '싸다 / 저렴하다', '부끄럽다'],
    },
    {
      id: 'beg-07',
      level: 'beginner',
      jp: 'すごい',
      jpCompact: 'すごい',
      readingKo: '스고이',
      readingParts: [{ text: '스고이', isParticleHa: false }],
      meaningKo: '대단해 / 굉장해',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '놀라거나 칭찬할 때 가장 많이 쓰는 만능 리액션 단어예요.',
      acceptedTranscripts: ['すごい', '凄い'],
      tokens: [
        { jp: 'すごい', readingKo: '스고이', meaningKo: '대단하다 / 굉장하다', pos: '형용사', particleNote: '' },
      ],
      distractorsReading: ['스코이', '수고이', '스지이'],
      distractorsMeaning: ['싫어!', '맛있다', '싸다 / 저렴하다'],
    },
    {
      id: 'beg-08',
      level: 'beginner',
      jp: 'まじで',
      jpCompact: 'まじで',
      readingKo: '마지데',
      readingParts: [{ text: '마지데', isParticleHa: false }],
      meaningKo: '진짜로? / 정말로?',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '끝을 올리면 "진짜로?", 내리면 "헐 진짜네" 느낌이에요. 친한 사이에서만 써요.',
      acceptedTranscripts: ['まじで', 'マジで', '本気で'],
      tokens: [
        { jp: 'まじ', readingKo: '마지', meaningKo: '진심, 진짜', pos: '명사', particleNote: '' },
        { jp: 'で', readingKo: '데', meaningKo: '~로, ~으로', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['마시데', '마지테', '나지데'],
      distractorsMeaning: ['좋겠다 / 부럽다', '대단해', '가게'],
    },
    {
      id: 'beg-09',
      level: 'beginner',
      jp: 'ほんとに',
      jpCompact: 'ほんとに',
      readingKo: '혼토니',
      readingParts: [{ text: '혼토니', isParticleHa: false }],
      meaningKo: '정말로 / 진짜로',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: 'まじで보다 조금 더 부드럽고 폭넓게 쓰이는 자연스러운 회화 표현이에요.',
      acceptedTranscripts: ['ほんとに', '本当に', 'ほんとうに'],
      tokens: [
        { jp: 'ほんと', readingKo: '혼토', meaningKo: '정말, 진짜', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로, ~하게', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['혼도니', '본토니', '혼토이'],
      distractorsMeaning: ['시원하다', '싫어!', '일 / 업무'],
    },
    {
      id: 'beg-10',
      level: 'beginner',
      jp: 'いいな',
      jpCompact: 'いいな',
      readingKo: '이이나',
      readingParts: [{ text: '이이나', isParticleHa: false }],
      meaningKo: '좋겠다 / 부럽다',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '끝의 な는 혼잣말처럼 부러움을 담을 때 붙여요. "와, 좋겠다~" 느낌!',
      acceptedTranscripts: ['いいな', '良いな'],
      tokens: [
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다', pos: '형용사', particleNote: '' },
        { jp: 'な', readingKo: '나', meaningKo: '~네, ~겠다 (감탄)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['이야다', '이나', '오이나'],
      distractorsMeaning: ['싫어!', '진짜로?', '저녁밥'],
    },
    {
      id: 'beg-11',
      level: 'beginner',
      jp: 'いやだ',
      jpCompact: 'いやだ',
      readingKo: '이야다',
      readingParts: [{ text: '이야다', isParticleHa: false }],
      meaningKo: '싫어!',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '직설적인 거절 표현이라 친구·연인에게 장난스럽게 쓸 때 딱 맞아요.',
      acceptedTranscripts: ['いやだ', '嫌だ', 'イヤだ'],
      tokens: [
        { jp: 'いや', readingKo: '이야', meaningKo: '싫음', pos: '형용사', particleNote: '' },
        { jp: 'だ', readingKo: '다', meaningKo: '~야, ~이다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['이아다', '이하다', '이야타'],
      distractorsMeaning: ['좋겠다 / 부럽다', '맛있다', '연인 / 애인'],
    },
    {
      id: 'beg-12',
      level: 'beginner',
      jp: 'おすし',
      jpCompact: 'おすし',
      readingKo: '오스시',
      readingParts: [{ text: '오스시', isParticleHa: false }],
      meaningKo: '초밥',
      toneTag: '중립/공통',
      situationTag: '식당/주문',
      nuanceNote: '음식 이름 앞에 お를 붙이면 더 깔끔하고 자연스러운 일상 표현이 돼요.',
      acceptedTranscripts: ['おすし', 'お寿司', 'すし', '寿司'],
      tokens: [
        { jp: 'おすし', readingKo: '오스시', meaningKo: '초밥', pos: '명사', particleNote: '' },
      ],
      distractorsReading: ['오수지', '오시수', '아스시'],
      distractorsMeaning: ['저녁밥', '물', '가게'],
    },
    {
      id: 'beg-13',
      level: 'beginner',
      jp: 'ばんごはん',
      jpCompact: 'ばんごはん',
      readingKo: '반고한',
      readingParts: [{ text: '반고한', isParticleHa: false }],
      meaningKo: '저녁밥',
      toneTag: '중립/공통',
      situationTag: '밥 약속',
      nuanceNote: 'ばん(저녁) + ごはん(밥)이 합쳐진 말이에요. 여기서 は는 조사가 아니라 "하" 계열로 읽어요.',
      acceptedTranscripts: ['ばんごはん', '晩ご飯', '晩ごはん'],
      tokens: [
        { jp: 'ばん', readingKo: '반', meaningKo: '저녁, 밤', pos: '명사', particleNote: '' },
        { jp: 'ごはん', readingKo: '고한', meaningKo: '밥, 식사', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' },
      ],
      distractorsReading: ['한고한', '반코한', '반고완'],
      distractorsMeaning: ['초밥', '물', '일본어'],
    },
    {
      id: 'beg-14',
      level: 'beginner',
      jp: 'おみせ',
      jpCompact: 'おみせ',
      readingKo: '오미세',
      readingParts: [{ text: '오미세', isParticleHa: false }],
      meaningKo: '가게 / 식당',
      toneTag: '중립/공통',
      situationTag: '쇼핑',
      nuanceNote: '상점뿐 아니라 자주 가는 카페나 식당을 가리킬 때도 おみせ라고 편하게 말해요.',
      acceptedTranscripts: ['おみせ', 'お店', 'みせ', '店'],
      tokens: [
        { jp: 'おみせ', readingKo: '오미세', meaningKo: '가게, 식당', pos: '명사', particleNote: '' },
      ],
      distractorsReading: ['오미제', '오니세', '아미세'],
      distractorsMeaning: ['일 / 업무', '물', '한국'],
    },
    {
      id: 'beg-15',
      level: 'beginner',
      jp: 'おみず',
      jpCompact: 'おみず',
      readingKo: '오미즈',
      readingParts: [{ text: '오미즈', isParticleHa: false }],
      meaningKo: '물',
      toneTag: '중립/공통',
      situationTag: '식당/주문',
      nuanceNote: '식당에서 물이 필요할 때 おみず라고만 말해도 자연스럽게 통하는 기본 단어예요.',
      acceptedTranscripts: ['おみず', 'お水', 'みず', '水'],
      tokens: [
        { jp: 'おみず', readingKo: '오미즈', meaningKo: '물', pos: '명사', particleNote: '' },
      ],
      distractorsReading: ['오미스', '오니즈', '오미지'],
      distractorsMeaning: ['초밥', '저녁밥', '시원하다'],
    },
    {
      id: 'beg-16',
      level: 'beginner',
      jp: 'おしごと',
      jpCompact: 'おしごと',
      readingKo: '오시고토',
      readingParts: [{ text: '오시고토', isParticleHa: false }],
      meaningKo: '일 / 업무',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: '상대방의 직장·업무를 물을 때 お를 붙여서 정중하게 써요.',
      acceptedTranscripts: ['おしごと', 'お仕事', 'しごと', '仕事'],
      tokens: [
        { jp: 'おしごと', readingKo: '오시고토', meaningKo: '일, 업무', pos: '명사', particleNote: '' },
      ],
      distractorsReading: ['오지코토', '오시고도', '아시고토'],
      distractorsMeaning: ['연인 / 애인', '일본어', '가게 / 식당'],
    },
    {
      id: 'beg-17',
      level: 'beginner',
      jp: 'にほんご',
      jpCompact: 'にほんご',
      readingKo: '니혼고',
      readingParts: [{ text: '니혼고', isParticleHa: false }],
      meaningKo: '일본어',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: 'にほん(일본) + ご(언어). 나라 이름 뒤에 ご를 붙이면 언어 이름이 돼요.',
      acceptedTranscripts: ['にほんご', '日本語'],
      tokens: [
        { jp: 'にほん', readingKo: '니혼', meaningKo: '일본', pos: '명사', particleNote: '' },
        { jp: 'ご', readingKo: '고', meaningKo: '~어 (언어)', pos: '명사', particleNote: '' },
      ],
      distractorsReading: ['니혼코', '미혼고', '니본고'],
      distractorsMeaning: ['한국', '연인 / 애인', '일 / 업무'],
    },
    {
      id: 'beg-18',
      level: 'beginner',
      jp: 'かんこく',
      jpCompact: 'かんこく',
      readingKo: '칸코쿠',
      readingParts: [{ text: '칸코쿠', isParticleHa: false }],
      meaningKo: '한국',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '첫 소리는 살짝 부드러운 "칸"과 "간" 사이 느낌으로 발음해요.',
      acceptedTranscripts: ['かんこく', '韓国'],
      tokens: [
        { jp: 'かんこく', readingKo: '칸코쿠', meaningKo: '한국', pos: '명사', particleNote: '' },
      ],
      distractorsReading: ['간고쿠', '카코쿠', '칸고구'],
      distractorsMeaning: ['일본어', '저녁밥', '초밥'],
    },
    {
      id: 'beg-19',
      level: 'beginner',
      jp: 'こいびと',
      jpCompact: 'こいびと',
      readingKo: '코이비토',
      readingParts: [{ text: '코이비토', isParticleHa: false }],
      meaningKo: '연인 / 애인',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: 'こい(사랑) + びと(사람). 남자친구·여자친구를 아우르는 예쁜 단어예요.',
      acceptedTranscripts: ['こいびと', '恋人'],
      tokens: [
        { jp: 'こいびと', readingKo: '코이비토', meaningKo: '연인, 애인', pos: '명사', particleNote: '' },
      ],
      distractorsReading: ['코이히토', '고이비도', '코이피토'],
      distractorsMeaning: ['일 / 업무', '부끄럽다', '가게 / 식당'],
    },
    {
      id: 'beg-20',
      level: 'beginner',
      jp: 'すずしい',
      jpCompact: 'すずしい',
      readingKo: '스즈시이',
      readingParts: [{ text: '스즈시이', isParticleHa: false }],
      meaningKo: '시원하다 / 선선하다',
      toneTag: '중립/공통',
      situationTag: '안부',
      nuanceNote: '날씨나 바람이 기분 좋게 선선할 때 써요. 차가운 음료 느낌과는 조금 달라요.',
      acceptedTranscripts: ['すずしい', '涼しい'],
      tokens: [
        { jp: 'すずしい', readingKo: '스즈시이', meaningKo: '시원하다, 선선하다', pos: '형용사', particleNote: '' },
      ],
      distractorsReading: ['수수시이', '스스지이', '시즈시이'],
      distractorsMeaning: ['싸다 / 저렴하다', '맛있다', '부끄럽다'],
    },
    {
      id: 'beg-21',
      level: 'beginner',
      jp: 'やすい',
      jpCompact: 'やすい',
      readingKo: '야스이',
      readingParts: [{ text: '야스이', isParticleHa: false }],
      meaningKo: '싸다 / 저렴하다',
      toneTag: '반말/친한 형·친구',
      situationTag: '쇼핑',
      nuanceNote: '쇼핑하거나 메뉴판을 볼 때 "우와 싸다!" 하고 자주 쓰는 표현이에요.',
      acceptedTranscripts: ['やすい', '安い'],
      tokens: [
        { jp: 'やすい', readingKo: '야스이', meaningKo: '싸다, 저렴하다', pos: '형용사', particleNote: '' },
      ],
      distractorsReading: ['하스이', '야수이', '야지이'],
      distractorsMeaning: ['시원하다 / 선선하다', '대단해 / 굉장해', '맛있다'],
    },
    {
      id: 'beg-22',
      level: 'beginner',
      jp: 'はずかしい',
      jpCompact: 'はずかしい',
      readingKo: '하즈카시이',
      readingParts: [{ text: '하즈카시이', isParticleHa: false }],
      meaningKo: '부끄럽다',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '칭찬받아서 쑥스럽거나 민망한 실수를 했을 때 둘 다 써요.',
      acceptedTranscripts: ['はずかしい', '恥ずかしい'],
      tokens: [
        { jp: 'はずかしい', readingKo: '하즈카시이', meaningKo: '부끄럽다, 쑥스럽다', pos: '형용사', particleNote: '' },
      ],
      distractorsReading: ['하스카시이', '와즈카시이', '바즈카시이'],
      distractorsMeaning: ['맛있다', '시원하다 / 선선하다', '좋겠다 / 부럽다'],
    },
    {
      id: 'beg-23',
      level: 'beginner',
      jp: 'はい',
      jpCompact: 'はい',
      readingKo: '하이',
      readingParts: [{ text: '하이', isParticleHa: false }],
      meaningKo: '네 / 예',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '짧게 대답할 때도 좋지만, 부름을 받았을 때 "네!" 하고 밝게 답하면 자연스러워요.',
      acceptedTranscripts: ['はい'],
      tokens: [{ jp: 'はい', readingKo: '하이', meaningKo: '네, 예', pos: '표현', particleNote: '' }],
      distractorsReading: ['와이', '바이', '아이'],
      distractorsMeaning: ['좋아!', '아직이야', '진짜야?'],
    },
    {
      id: 'beg-24',
      level: 'beginner',
      jp: 'いいぜ',
      jpCompact: 'いいぜ',
      readingKo: '이이제',
      readingParts: [{ text: '이이제', isParticleHa: false }],
      meaningKo: '좋아! / 콜!',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '주로 남성 화자가 친한 친구에게 흔쾌히 응할 때 쓰는 시원한 말투예요.',
      acceptedTranscripts: ['いいぜ', '良いぜ'],
      tokens: [
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다', pos: '형용사', particleNote: '' },
        { jp: 'ぜ', readingKo: '제', meaningKo: '~야! (강한 동의)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['이이세', '이이데', '오이제'],
      distractorsMeaning: ['네 / 예', '싫어!', '안심'],
    },
    {
      id: 'beg-25',
      level: 'beginner',
      jp: 'まじか',
      jpCompact: 'まじか',
      readingKo: '마지카',
      readingParts: [{ text: '마지카', isParticleHa: false }],
      meaningKo: '진짜야? / 헐 정말?',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '뜻밖의 소식을 들었을 때 짧게 튀어나오는 리액션이에요. 친구 사이에만 써요.',
      acceptedTranscripts: ['まじか', 'マジか'],
      tokens: [
        { jp: 'まじ', readingKo: '마지', meaningKo: '진짜, 진심', pos: '명사', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '~야? (놀람/의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['마시카', '마지가', '나지카'],
      distractorsMeaning: ['좋아! / 콜!', '아직이야', '안전'],
    },
    {
      id: 'beg-26',
      level: 'beginner',
      jp: 'ほんとか',
      jpCompact: 'ほんとか',
      readingKo: '혼토카',
      readingParts: [{ text: '혼토카', isParticleHa: false }],
      meaningKo: '정말이야?',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: 'まじか보다 조금 차분하게 되물을 때 쓰는 친근한 반말이에요.',
      acceptedTranscripts: ['ほんとか', '本当か'],
      tokens: [
        { jp: 'ほんと', readingKo: '혼토', meaningKo: '정말, 사실', pos: '명사', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '~야? (의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['혼도카', '본토카', '혼토가'],
      distractorsMeaning: ['문제', '시간', '이야기'],
    },
    {
      id: 'beg-27',
      level: 'beginner',
      jp: 'まだだ',
      jpCompact: 'まだだ',
      readingKo: '마다다',
      readingParts: [{ text: '마다다', isParticleHa: false }],
      meaningKo: '아직이야',
      toneTag: '반말/친한 형·친구',
      situationTag: '시간 묻기',
      nuanceNote: '준비나 도착이 덜 끝났을 때 짧고 가볍게 답하는 말이에요.',
      acceptedTranscripts: ['まだだ'],
      tokens: [
        { jp: 'まだ', readingKo: '마다', meaningKo: '아직', pos: '표현', particleNote: '' },
        { jp: 'だ', readingKo: '다', meaningKo: '~이야 (단정)', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['마타다', '마다타', '나다다'],
      distractorsMeaning: ['네 / 예', '좋아! / 콜!', '안심'],
    },
    {
      id: 'beg-28',
      level: 'beginner',
      jp: 'あんしん',
      jpCompact: 'あんしん',
      readingKo: '안신',
      readingParts: [{ text: '안신', isParticleHa: false }],
      meaningKo: '안심',
      toneTag: '중립/공통',
      situationTag: '건강/배려',
      nuanceNote: '한국어 "안심"과 발음이 거의 같아서 바로 익히기 좋은 한자어예요.',
      acceptedTranscripts: ['あんしん', '安心'],
      tokens: [{ jp: 'あんしん', readingKo: '안신', meaningKo: '안심', pos: '명사', particleNote: '' }],
      distractorsReading: ['안진', '암신', '안시'],
      distractorsMeaning: ['안전', '문제', '자신감'],
    },
    {
      id: 'beg-29',
      level: 'beginner',
      jp: 'あんぜん',
      jpCompact: 'あんぜん',
      readingKo: '안젠',
      readingParts: [{ text: '안젠', isParticleHa: false }],
      meaningKo: '안전',
      toneTag: '중립/공통',
      situationTag: '건강/배려',
      nuanceNote: '길거리나 여행 중 안전을 이야기할 때 꼭 쓰는 기본 명사예요.',
      acceptedTranscripts: ['あんぜん', '安全'],
      tokens: [{ jp: 'あんぜん', readingKo: '안젠', meaningKo: '안전', pos: '명사', particleNote: '' }],
      distractorsReading: ['안센', '안젬', '아젠'],
      distractorsMeaning: ['안심', '시간', '어른'],
    },
    {
      id: 'beg-30',
      level: 'beginner',
      jp: 'もんだい',
      jpCompact: 'もんだい',
      readingKo: '몬다이',
      readingParts: [{ text: '몬다이', isParticleHa: false }],
      meaningKo: '문제',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '시험 문제와 일상의 트러블·고민 모두 もんだい로 말해요.',
      acceptedTranscripts: ['もんだい', '問題'],
      tokens: [{ jp: 'もんだい', readingKo: '몬다이', meaningKo: '문제', pos: '명사', particleNote: '' }],
      distractorsReading: ['몬타이', '문다이', '모다이'],
      distractorsMeaning: ['시간', '안심', '말 / 단어'],
    },
    {
      id: 'beg-31',
      level: 'beginner',
      jp: 'じかん',
      jpCompact: 'じかん',
      readingKo: '지칸',
      readingParts: [{ text: '지칸', isParticleHa: false }],
      meaningKo: '시간',
      toneTag: '중립/공통',
      situationTag: '시간 묻기',
      nuanceNote: '한국어 "시간"과 닮아서 외우기 쉽고, 약속 대화에서 매일 등장해요.',
      acceptedTranscripts: ['じかん', '時間'],
      tokens: [{ jp: 'じかん', readingKo: '지칸', meaningKo: '시간', pos: '명사', particleNote: '' }],
      distractorsReading: ['시칸', '지간', '치칸'],
      distractorsMeaning: ['자신감', '문제', '모두'],
    },
    {
      id: 'beg-32',
      level: 'beginner',
      jp: 'じしん',
      jpCompact: 'じしん',
      readingKo: '지신',
      readingParts: [{ text: '지신', isParticleHa: false }],
      meaningKo: '자신감 / 지진',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '문맥에 따라 "자신감"도 되고, 일본 생활에서 자주 듣는 "지진"도 돼요.',
      acceptedTranscripts: ['じしん', '自信', '地震'],
      tokens: [{ jp: 'じしん', readingKo: '지신', meaningKo: '자신감, 지진', pos: '명사', particleNote: '' }],
      distractorsReading: ['시신', '지진', '지심'],
      distractorsMeaning: ['시간', '미인', '안전'],
    },
    {
      id: 'beg-33',
      level: 'beginner',
      jp: 'びじん',
      jpCompact: 'びじん',
      readingKo: '비진',
      readingParts: [{ text: '비진', isParticleHa: false }],
      meaningKo: '미인',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '한국어 "미인"에 해당하는 한자어예요. 탁음 び와 じ 발음을 같이 익혀요.',
      acceptedTranscripts: ['びじん', '美人'],
      tokens: [{ jp: 'びじん', readingKo: '비진', meaningKo: '미인', pos: '명사', particleNote: '' }],
      distractorsReading: ['히진', '비신', '피진'],
      distractorsMeaning: ['어른', '선생님', '누구'],
    },
    {
      id: 'beg-34',
      level: 'beginner',
      jp: 'せんせい',
      jpCompact: 'せんせい',
      readingKo: '센세이',
      readingParts: [{ text: '센세이', isParticleHa: false }],
      meaningKo: '선생님',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '교사뿐 아니라 의사·강사·전문가에게도 존중을 담아 せんせい라고 불러요.',
      acceptedTranscripts: ['せんせい', '先生'],
      tokens: [{ jp: 'せんせい', readingKo: '센세이', meaningKo: '선생님', pos: '명사', particleNote: '' }],
      distractorsReading: ['젠세이', '센제이', '셈세이'],
      distractorsMeaning: ['어른', '모두', '누구'],
    },
    {
      id: 'beg-35',
      level: 'beginner',
      jp: 'おとな',
      jpCompact: 'おとな',
      readingKo: '오토나',
      readingParts: [{ text: '오토나', isParticleHa: false }],
      meaningKo: '어른',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '영화관·지하철 티켓 요금 구분("어른/어린이")에서 정말 자주 보는 단어예요.',
      acceptedTranscripts: ['おとな', '大人'],
      tokens: [{ jp: 'おとな', readingKo: '오토나', meaningKo: '어른', pos: '명사', particleNote: '' }],
      distractorsReading: ['오도나', '아토나', '오토마'],
      distractorsMeaning: ['선생님', '미인', '모두'],
    },
    {
      id: 'beg-36',
      level: 'beginner',
      jp: 'みんな',
      jpCompact: 'みんな',
      readingKo: '민나',
      readingParts: [{ text: '민나', isParticleHa: false }],
      meaningKo: '모두 / 다들',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '친구·모임·가족 등 여러 사람을 친근하게 부를 때 가장 많이 써요.',
      acceptedTranscripts: ['みんな', '皆'],
      tokens: [{ jp: 'みんな', readingKo: '민나', meaningKo: '모두, 다들', pos: '명사', particleNote: '' }],
      distractorsReading: ['미나', '닌나', '민마'],
      distractorsMeaning: ['누구', '어른', '선생님'],
    },
    {
      id: 'beg-37',
      level: 'beginner',
      jp: 'だれ',
      jpCompact: 'だれ',
      readingKo: '다레',
      readingParts: [{ text: '다레', isParticleHa: false }],
      meaningKo: '누구',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '초인종이 울리거나 사진 속 사람을 물을 때 바로 쓰는 필수 의문사예요.',
      acceptedTranscripts: ['だれ', '誰'],
      tokens: [{ jp: 'だれ', readingKo: '다레', meaningKo: '누구', pos: '명사', particleNote: '' }],
      distractorsReading: ['타레', '나레', '다네'],
      distractorsMeaning: ['모두', '어른', '말 / 단어'],
    },
    {
      id: 'beg-38',
      level: 'beginner',
      jp: 'ことば',
      jpCompact: 'ことば',
      readingKo: '코토바',
      readingParts: [{ text: '코토바', isParticleHa: false }],
      meaningKo: '말 / 단어',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '외국어 단어뿐 아니라 누군가의 다정한 말 한마디도 ことば라고 해요.',
      acceptedTranscripts: ['ことば', '言葉'],
      tokens: [{ jp: 'ことば', readingKo: '코토바', meaningKo: '말, 단어', pos: '명사', particleNote: '' }],
      distractorsReading: ['코토하', '고도바', '코도바'],
      distractorsMeaning: ['이야기', '문제', '별'],
    },
    {
      id: 'beg-39',
      level: 'beginner',
      jp: 'はなし',
      jpCompact: 'はなし',
      readingKo: '하나시',
      readingParts: [{ text: '하나시', isParticleHa: false }],
      meaningKo: '이야기',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '단어 첫 글자 は는 조사가 아니라 "하"로 읽어요! おはなし라고도 자주 말해요.',
      acceptedTranscripts: ['はなし', '話'],
      tokens: [{ jp: 'はなし', readingKo: '하나시', meaningKo: '이야기', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' }],
      distractorsReading: ['와나시', '하나지', '바나시'],
      distractorsMeaning: ['말 / 단어', '꽃 / 코', '맑음'],
    },
    {
      id: 'beg-40',
      level: 'beginner',
      jp: 'おかし',
      jpCompact: 'おかし',
      readingKo: '오카시',
      readingParts: [{ text: '오카시', isParticleHa: false }],
      meaningKo: '과자 / 디저트',
      toneTag: '중립/공통',
      situationTag: '쇼핑',
      nuanceNote: '편의점 스낵이나 기념품 과자를 통틀어 おかし라고 해요.',
      acceptedTranscripts: ['おかし', 'お菓子'],
      tokens: [{ jp: 'おかし', readingKo: '오카시', meaningKo: '과자, 간식', pos: '명사', particleNote: '' }],
      distractorsReading: ['오가지', '오카지', '아카시'],
      distractorsMeaning: ['전골', '달다', '맛없다'],
    },
    {
      id: 'beg-41',
      level: 'beginner',
      jp: 'なべ',
      jpCompact: 'なべ',
      readingKo: '나베',
      readingParts: [{ text: '나베', isParticleHa: false }],
      meaningKo: '전골 / 냄비',
      toneTag: '중립/공통',
      situationTag: '밥 약속',
      nuanceNote: '추운 날 다 같이 둘러앉아 먹는 일본식 전골 요리예요.',
      acceptedTranscripts: ['なべ', '鍋'],
      tokens: [{ jp: 'なべ', readingKo: '나베', meaningKo: '전골, 냄비', pos: '명사', particleNote: '' }],
      distractorsReading: ['나헤', '마베', '나데'],
      distractorsMeaning: ['과자 / 디저트', '달다', '갖고 싶다'],
    },
    {
      id: 'beg-42',
      level: 'beginner',
      jp: 'あまい',
      jpCompact: 'あまい',
      readingKo: '아마이',
      readingParts: [{ text: '아마이', isParticleHa: false }],
      meaningKo: '달다 / 달콤하다',
      toneTag: '반말/친한 형·친구',
      situationTag: '식당/주문',
      nuanceNote: '디저트 맛을 말할 때 필수 단어. "무르다/어수룩하다"는 뜻으로도 쓰여요.',
      acceptedTranscripts: ['あまい', '甘い'],
      tokens: [{ jp: 'あまい', readingKo: '아마이', meaningKo: '달다, 달콤하다', pos: '형용사', particleNote: '' }],
      distractorsReading: ['아나이', '오마이', '아마미'],
      distractorsMeaning: ['맛없다', '슬프다', '갖고 싶다'],
    },
    {
      id: 'beg-43',
      level: 'beginner',
      jp: 'まずい',
      jpCompact: 'まずい',
      readingKo: '마즈이',
      readingParts: [{ text: '마즈이', isParticleHa: false }],
      meaningKo: '맛없다 / 큰일이다',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '음식이 맛없을 때뿐 아니라 "어, 이거 곤란한데" 할 때도 자주 튀어나와요.',
      acceptedTranscripts: ['まずい', '不味い'],
      tokens: [{ jp: 'まずい', readingKo: '마즈이', meaningKo: '맛없다, 곤란하다', pos: '형용사', particleNote: '' }],
      distractorsReading: ['마스이', '나즈이', '마지이'],
      distractorsMeaning: ['달다 / 달콤하다', '슬프다', '같다'],
    },
    {
      id: 'beg-44',
      level: 'beginner',
      jp: 'かなしい',
      jpCompact: 'かなしい',
      readingKo: '카나시이',
      readingParts: [{ text: '카나시이', isParticleHa: false }],
      meaningKo: '슬프다',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '아쉽거나 속상한 마음을 솔직하게 전하는 기본 감정 형용사예요.',
      acceptedTranscripts: ['かなしい', '悲しい'],
      tokens: [{ jp: 'かなしい', readingKo: '카나시이', meaningKo: '슬프다', pos: '형용사', particleNote: '' }],
      distractorsReading: ['가나시이', '카마시이', '카나지이'],
      distractorsMeaning: ['갖고 싶다', '맛없다', '달다 / 달콤하다'],
    },
    {
      id: 'beg-45',
      level: 'beginner',
      jp: 'ほしい',
      jpCompact: 'ほしい',
      readingKo: '호시이',
      readingParts: [{ text: '호시이', isParticleHa: false }],
      meaningKo: '갖고 싶다',
      toneTag: '반말/친한 형·친구',
      situationTag: '쇼핑',
      nuanceNote: '쇼핑 중 마음에 드는 물건을 보고 "이거 갖고 싶어!" 할 때 바로 써요.',
      acceptedTranscripts: ['ほしい', '欲しい'],
      tokens: [{ jp: 'ほしい', readingKo: '호시이', meaningKo: '갖고 싶다', pos: '형용사', particleNote: '' }],
      distractorsReading: ['보시이', '호지이', '오시이'],
      distractorsMeaning: ['별', '슬프다', '같다'],
    },
    {
      id: 'beg-46',
      level: 'beginner',
      jp: 'おなじ',
      jpCompact: 'おなじ',
      readingKo: '오나지',
      readingParts: [{ text: '오나지', isParticleHa: false }],
      meaningKo: '같다 / 똑같다',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '식당에서 "저도 같은 걸로요!" 할 때 정말 유용한 핵심 단어예요.',
      acceptedTranscripts: ['おなじ', '同じ'],
      tokens: [{ jp: 'おなじ', readingKo: '오나지', meaningKo: '같다, 동일함', pos: '형용사', particleNote: '' }],
      distractorsReading: ['오나시', '오마지', '아나지'],
      distractorsMeaning: ['갖고 싶다', '맑음', '산'],
    },
    {
      id: 'beg-47',
      level: 'beginner',
      jp: 'はれ',
      jpCompact: 'はれ',
      readingKo: '하레',
      readingParts: [{ text: '하레', isParticleHa: false }],
      meaningKo: '맑음',
      toneTag: '중립/공통',
      situationTag: '안부',
      nuanceNote: '일기예보에서 가장 자주 보는 단어예요. 여기 は는 "하"로 읽어요.',
      acceptedTranscripts: ['はれ', '晴れ'],
      tokens: [{ jp: 'はれ', readingKo: '하레', meaningKo: '맑음', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' }],
      distractorsReading: ['와레', '하네', '바레'],
      distractorsMeaning: ['별', '산', '꽃 / 코'],
    },
    {
      id: 'beg-48',
      level: 'beginner',
      jp: 'ほし',
      jpCompact: 'ほし',
      readingKo: '호시',
      readingParts: [{ text: '호시', isParticleHa: false }],
      meaningKo: '별',
      toneTag: '중립/공통',
      situationTag: '장소/이동',
      nuanceNote: '밤하늘 별뿐 아니라 맛집 별점 이야기할 때도 ほし라고 말해요.',
      acceptedTranscripts: ['ほし', '星'],
      tokens: [{ jp: 'ほし', readingKo: '호시', meaningKo: '별', pos: '명사', particleNote: '' }],
      distractorsReading: ['보시', '호지', '오시'],
      distractorsMeaning: ['갖고 싶다', '맑음', '산'],
    },
    {
      id: 'beg-49',
      level: 'beginner',
      jp: 'やま',
      jpCompact: 'やま',
      readingKo: '야마',
      readingParts: [{ text: '야마', isParticleHa: false }],
      meaningKo: '산',
      toneTag: '중립/공통',
      situationTag: '장소/이동',
      nuanceNote: '등산이나 여행 코스를 이야기할 때 꼭 나오는 짧은 자연 단어예요.',
      acceptedTranscripts: ['やま', '山'],
      tokens: [{ jp: 'やま', readingKo: '야마', meaningKo: '산', pos: '명사', particleNote: '' }],
      distractorsReading: ['하마', '야나', '아마'],
      distractorsMeaning: ['꽃 / 코', '맑음', '별'],
    },
    {
      id: 'beg-50',
      level: 'beginner',
      jp: 'はな',
      jpCompact: 'はな',
      readingKo: '하나',
      readingParts: [{ text: '하나', isParticleHa: false }],
      meaningKo: '꽃 / 코',
      toneTag: '중립/공통',
      situationTag: '장소/이동',
      nuanceNote: '문맥에 따라 "꽃"도 되고 "코"도 돼요. 단어 첫 は는 "하"로 읽어요.',
      acceptedTranscripts: ['はな', '花', '鼻'],
      tokens: [{ jp: 'はな', readingKo: '하나', meaningKo: '꽃, 코', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' }],
      distractorsReading: ['와나', '하마', '바나'],
      distractorsMeaning: ['산', '이야기', '맑음'],
    },

    // ==================== 중급 (intermediate, 50개) ====================
    {
      id: 'int-01',
      level: 'intermediate',
      jp: 'これ は なん です か',
      jpCompact: 'これはなんですか',
      readingKo: '코레 와 난 데스 카',
      readingParts: [
        { text: '코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 난 데스 카', isParticleHa: false },
      ],
      meaningKo: '이거 뭐예요?',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: '물건을 가리키며 물어볼 때 가장 기본이 되는 문장. 끝의 か는 살짝 올려요.',
      acceptedTranscripts: ['これはなんですか', 'これは何ですか'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'なん', readingKo: '난', meaningKo: '무엇', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '~인가요? (의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['코레 하 난 데스 카', '고레 와 난 데스 가', '코레 와 남 테스 카'],
      distractorsMeaning: ['지금 몇 시인가요?', '이걸로 할게요', '정말로 괜찮나요?'],
    },
    {
      id: 'int-02',
      level: 'intermediate',
      jp: 'いま なんじ です か',
      jpCompact: 'いまなんじですか',
      readingKo: '이마 난지 데스 카',
      readingParts: [{ text: '이마 난지 데스 카', isParticleHa: false }],
      meaningKo: '지금 몇 시인가요?',
      toneTag: '존댓말',
      situationTag: '시간 묻기',
      nuanceNote: '앞에 すみません을 붙이면 길에서 낯선 사람에게도 공손하게 물을 수 있어요.',
      acceptedTranscripts: ['いまなんじですか', '今何時ですか'],
      tokens: [
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'なんじ', readingKo: '난지', meaningKo: '몇 시', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['이마 난시 데스 카', '이나 난지 데스 가', '이마 난치 테스 카'],
      distractorsMeaning: ['이것은 무엇인가요?', '지금은 한가해요', '아무도 없어요'],
    },
    {
      id: 'int-03',
      level: 'intermediate',
      jp: 'これ に します',
      jpCompact: 'これにします',
      readingKo: '코레 니 시마스',
      readingParts: [{ text: '코레 니 시마스', isParticleHa: false }],
      meaningKo: '이걸로 할게요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '메뉴판이나 물건을 짚으면서 주문·결정할 때 쓰는 아주 실용적인 문장이에요.',
      acceptedTranscripts: ['これにします'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로 (선택)', pos: '조사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '합니다, 할게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 미 시마스', '고레 니 지마스', '코레 니 시나스'],
      distractorsMeaning: ['무엇으로 하시겠어요?', '조금 쉴게요', '나중에 만나요'],
    },
    {
      id: 'int-04',
      level: 'intermediate',
      jp: 'なに に します か',
      jpCompact: 'なににしますか',
      readingKo: '나니 니 시마스 카',
      readingParts: [{ text: '나니 니 시마스 카', isParticleHa: false }],
      meaningKo: '무엇으로 하시겠어요?',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '친구·동료랑 밥 먹을 때 "뭐 먹을래?"의 정중한 버전이에요.',
      acceptedTranscripts: ['なににしますか', '何にしますか'],
      tokens: [
        { jp: 'なに', readingKo: '나니', meaningKo: '무엇', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로 (선택)', pos: '조사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '하시겠어요', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['난 니 시마스 카', '나미 니 시마스 카', '나니 미 지마스 카'],
      distractorsMeaning: ['이걸로 할게요', '이것은 무엇인가요?', '이거 맛있어요'],
    },
    {
      id: 'int-05',
      level: 'intermediate',
      jp: 'これ は おいしい です',
      jpCompact: 'これはおいしいです',
      readingKo: '코레 와 오이시이 데스',
      readingParts: [
        { text: '코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 오이시이 데스', isParticleHa: false },
      ],
      meaningKo: '이거 맛있어요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '음식을 먹고 가게 사장님이나 지인에게 기분 좋게 건네는 한마디예요.',
      acceptedTranscripts: ['これはおいしいです', 'これは美味しいです'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'おいしい', readingKo: '오이시이', meaningKo: '맛있다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~예요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 하 오이시이 데스', '코레 와 오이시 데스', '고레 와 오이지이 데스'],
      distractorsMeaning: ['이거 저렴해요', '여기는 조용해요', '이것은 무엇인가요?'],
    },
    {
      id: 'int-06',
      level: 'intermediate',
      jp: 'これ は やすい です',
      jpCompact: 'これはやすいです',
      readingKo: '코레 와 야스이 데스',
      readingParts: [
        { text: '코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 야스이 데스', isParticleHa: false },
      ],
      meaningKo: '이거 저렴해요',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: '가격이 마음에 들 때 쓰는 말. 반말로 말하고 싶으면 です만 빼면 돼요.',
      acceptedTranscripts: ['これはやすいです', 'これは安いです'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'やすい', readingKo: '야스이', meaningKo: '싸다, 저렴하다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~예요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 하 야스이 데스', '코레 와 하스이 데스', '코레 와 야수이 테스'],
      distractorsMeaning: ['이거 맛있어요', '지금은 아직 일러요', '방은 조금 좁아요'],
    },
    {
      id: 'int-07',
      level: 'intermediate',
      jp: 'いま は ひま です',
      jpCompact: 'いまはひまです',
      readingKo: '이마 와 히마 데스',
      readingParts: [
        { text: '이마 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 히마 데스', isParticleHa: false },
      ],
      meaningKo: '지금은 한가해요',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: '약속을 잡을 때 "지금 시간 있어요" 대신 편하게 쓰기 좋아요.',
      acceptedTranscripts: ['いまはひまです', '今は暇です'],
      tokens: [
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ひま', readingKo: '히마', meaningKo: '한가함', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~예요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['이마 하 히마 데스', '이마 와 비마 데스', '이나 와 히마 데스'],
      distractorsMeaning: ['지금은 시간 없어', '지금은 아직 일러요', '전혀 문제없습니다'],
    },
    {
      id: 'int-08',
      level: 'intermediate',
      jp: 'いま は じかん ない',
      jpCompact: 'いまはじかんない',
      readingKo: '이마 와 지칸 나이',
      readingParts: [
        { text: '이마 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 지칸 나이', isParticleHa: false },
      ],
      meaningKo: '지금은 시간 없어',
      toneTag: '반말/친한 형·친구',
      situationTag: '안부',
      nuanceNote: '바쁠 때 친한 사람에게 짧게 말하는 표현. 끝에 です를 붙이면 존댓말이 돼요.',
      acceptedTranscripts: ['いまはじかんない', '今は時間ない'],
      tokens: [
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'じかん', readingKo: '지칸', meaningKo: '시간', pos: '명사', particleNote: '' },
        { jp: 'ない', readingKo: '나이', meaningKo: '없다', pos: '형용사', particleNote: '' },
      ],
      distractorsReading: ['이마 하 지칸 나이', '이마 와 시칸 나이', '이마 와 지간 마이'],
      distractorsMeaning: ['지금은 한가해요', '지금 몇 시인가요?', '나중에 이야기할게요'],
    },
    {
      id: 'int-09',
      level: 'intermediate',
      jp: 'あとで はなします',
      jpCompact: 'あとではなします',
      readingKo: '아토데 하나시마스',
      readingParts: [{ text: '아토데 하나시마스', isParticleHa: false }],
      meaningKo: '나중에 이야기할게요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '전화나 메신저에서 "이따가 얘기해요"라고 마무리할 때 딱 맞아요. 여기 は는 "하"로 읽어요.',
      acceptedTranscripts: ['あとではなします', '後で話します'],
      tokens: [
        { jp: 'あとで', readingKo: '아토데', meaningKo: '나중에, 이따가', pos: '표현', particleNote: '' },
        { jp: 'はなします', readingKo: '하나시마스', meaningKo: '이야기합니다', pos: '표현', particleNote: '동사 어간 속 は는 "하"로 발음' },
      ],
      distractorsReading: ['아토데 와나시마스', '아도데 하나시마스', '아토테 하나지마스'],
      distractorsMeaning: ['나중에 만나요', '조금 쉴게요', '지금은 시간 없어'],
    },
    {
      id: 'int-10',
      level: 'intermediate',
      jp: 'あとで あいます',
      jpCompact: 'あとであいます',
      readingKo: '아토데 아이마스',
      readingParts: [{ text: '아토데 아이마스', isParticleHa: false }],
      meaningKo: '나중에 만나요',
      toneTag: '존댓말',
      situationTag: '밥 약속',
      nuanceNote: '약속 직전에 "이따 봐요!" 하는 느낌으로 가볍게 보낼 수 있어요.',
      acceptedTranscripts: ['あとであいます', '後で会います'],
      tokens: [
        { jp: 'あとで', readingKo: '아토데', meaningKo: '나중에, 이따가', pos: '표현', particleNote: '' },
        { jp: 'あいます', readingKo: '아이마스', meaningKo: '만납니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['아도데 아이마스', '아토데 아미마스', '아토테 아이마스'],
      distractorsMeaning: ['나중에 이야기할게요', '아무도 없어요', '조금 쉴게요'],
    },
    {
      id: 'int-11',
      level: 'intermediate',
      jp: 'すこし やすみます',
      jpCompact: 'すこしやすみます',
      readingKo: '스코시 야스미마스',
      readingParts: [{ text: '스코시 야스미마스', isParticleHa: false }],
      meaningKo: '조금 쉴게요',
      toneTag: '존댓말',
      situationTag: '건강/배려',
      nuanceNote: '공부나 일 중간에 "잠깐만 쉴게요"라고 자연스럽게 알릴 때 써요.',
      acceptedTranscripts: ['すこしやすみます', '少し休みます'],
      tokens: [
        { jp: 'すこし', readingKo: '스코시', meaningKo: '조금, 약간', pos: '명사', particleNote: '' },
        { jp: 'やすみます', readingKo: '야스미마스', meaningKo: '쉽니다, 쉴게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['수코시 하스미마스', '스고시 야스미마스', '스코지 야스니마스'],
      distractorsMeaning: ['전혀 문제없습니다', '나중에 만나요', '일본에 가'],
    },
    {
      id: 'int-12',
      level: 'intermediate',
      jp: 'ぜんぜん もんだいない です',
      jpCompact: 'ぜんぜんもんだいないです',
      readingKo: '젠젠 몬다이나이 데스',
      readingParts: [{ text: '젠젠 몬다이나이 데스', isParticleHa: false }],
      meaningKo: '전혀 문제없습니다',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '상대가 미안해하거나 걱정할 때 "괜찮아요, 전혀 문제없어요" 하고 안심시켜 줘요.',
      acceptedTranscripts: ['ぜんぜんもんだいないです', '全然問題ないです'],
      tokens: [
        { jp: 'ぜんぜん', readingKo: '젠젠', meaningKo: '전혀', pos: '표현', particleNote: '' },
        { jp: 'もんだい', readingKo: '몬다이', meaningKo: '문제', pos: '명사', particleNote: '' },
        { jp: 'ない', readingKo: '나이', meaningKo: '없다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['센센 몬타이나이 데스', '젠젠 문다이나이 데스', '젠젠 몬다이마이 테스'],
      distractorsMeaning: ['정말로 괜찮나요?', '아무도 없어요', '지금은 한가해요'],
    },
    {
      id: 'int-13',
      level: 'intermediate',
      jp: 'ここ は しずか です',
      jpCompact: 'ここはしずかです',
      readingKo: '코코 와 시즈카 데스',
      readingParts: [
        { text: '코코 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 시즈카 데스', isParticleHa: false },
      ],
      meaningKo: '여기는 조용해요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '카페나 도서관, 동네 분위기를 말할 때 아주 자주 써요.',
      acceptedTranscripts: ['ここはしずかです', 'ここは静かです'],
      tokens: [
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'しずか', readingKo: '시즈카', meaningKo: '조용함', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~예요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코코 하 시즈카 데스', '고고 와 시스카 데스', '코코 와 지즈카 테스'],
      distractorsMeaning: ['방은 조금 좁아요', '이거 맛있어요', '이거 저렴해요'],
    },
    {
      id: 'int-14',
      level: 'intermediate',
      jp: 'にほん へ いく',
      jpCompact: 'にほんへいく',
      readingKo: '니혼 에 이쿠',
      readingParts: [
        { text: '니혼 ', isParticleHa: false },
        { text: '에', isParticleHa: true, label: '조사 へ→에' },
        { text: ' 이쿠', isParticleHa: false },
      ],
      meaningKo: '일본에 가',
      toneTag: '반말/친한 형·친구',
      situationTag: '장소/이동',
      nuanceNote: '방향을 나타내는 조사 へ는 "헤"가 아니라 "에"로 읽어요! 자주 나오는 함정 포인트예요.',
      acceptedTranscripts: ['にほんへいく', '日本へ行く'],
      tokens: [
        { jp: 'にほん', readingKo: '니혼', meaningKo: '일본', pos: '명사', particleNote: '' },
        { jp: 'へ', readingKo: '에', meaningKo: '~에, ~로 (방향)', pos: '조사', particleNote: '조사 へ는 "에"로 발음' },
        { jp: 'いく', readingKo: '이쿠', meaningKo: '가다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['니혼 헤 이쿠', '니혼 에 미쿠', '미혼 에 이구'],
      distractorsMeaning: ['오늘 밤 저녁 먹으러 갈래?', '그는 일본어도 해요', '아무도 없어요'],
    },
    {
      id: 'int-15',
      level: 'intermediate',
      jp: 'だれ も いません',
      jpCompact: 'だれもいません',
      readingKo: '다레 모 이마센',
      readingParts: [{ text: '다레 모 이마센', isParticleHa: false }],
      meaningKo: '아무도 없어요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: 'だれ(누구) + も(도) + いません(없어요)가 합쳐져 "아무도 없어요"라는 뜻이 돼요.',
      acceptedTranscripts: ['だれもいません', '誰もいません'],
      tokens: [
        { jp: 'だれ', readingKo: '다레', meaningKo: '누구', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'いません', readingKo: '이마센', meaningKo: '없습니다 (사람)', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['타레 모 이마센', '다레 무 이마젠', '나레 모 이마센'],
      distractorsMeaning: ['지금은 시간 없어', '전혀 문제없습니다', '가방이 엄청 무거워요'],
    },
    {
      id: 'int-16',
      level: 'intermediate',
      jp: 'ほんと に いい です か',
      jpCompact: 'ほんとにいいですか',
      readingKo: '혼토 니 이이 데스 카',
      readingParts: [{ text: '혼토 니 이이 데스 카', isParticleHa: false }],
      meaningKo: '정말로 괜찮나요?',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '상대가 양보하거나 사줄 때 고마움을 담아 한 번 더 확인할 때 써요.',
      acceptedTranscripts: ['ほんとにいいですか', '本当にいいですか', '本当に良いですか'],
      tokens: [
        { jp: 'ほんと', readingKo: '혼토', meaningKo: '정말, 진짜', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로, ~하게', pos: '조사', particleNote: '' },
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다, 괜찮다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['혼도 니 이이 데스 카', '혼토 미 이 데스 카', '본토 니 이이 데스 가'],
      distractorsMeaning: ['전혀 문제없습니다', '이것은 무엇인가요?', '무엇으로 하시겠어요?'],
    },
    {
      id: 'int-17',
      level: 'intermediate',
      jp: 'こんや ばんごはん いく',
      jpCompact: 'こんやばんごはんいく',
      readingKo: '콘야 반고한 이쿠',
      readingParts: [{ text: '콘야 반고한 이쿠', isParticleHa: false }],
      meaningKo: '오늘 밤 저녁 먹으러 갈래?',
      toneTag: '반말/친한 형·친구',
      situationTag: '밥 약속',
      nuanceNote: '친한 사이에 톡으로 보내기 딱 좋은 말이에요. 끝의 いく를 살짝 올려 읽어요.',
      acceptedTranscripts: ['こんやばんごはんいく', '今夜晩ご飯行く', '今夜晩ごはん行く'],
      tokens: [
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'ばんごはん', readingKo: '반고한', meaningKo: '저녁밥', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'いく', readingKo: '이쿠', meaningKo: '갈래? (가다)', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['콘야 한고한 이쿠', '곤야 반코한 이쿠', '콘야 반고완 이구'],
      distractorsMeaning: ['일본에 가', '나중에 만나요', '이거랑 저걸로 할게요'],
    },
    {
      id: 'int-18',
      level: 'intermediate',
      jp: 'これ と あれ に します',
      jpCompact: 'これとあれにします',
      readingKo: '코레 토 아레 니 시마스',
      readingParts: [{ text: '코레 토 아레 니 시마스', isParticleHa: false }],
      meaningKo: '이거랑 저걸로 할게요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '여러 개를 고를 때 명사 사이에 と(~랑/와)를 넣어 연결하면 아주 자연스러워요.',
      acceptedTranscripts: ['これとあれにします'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'と', readingKo: '토', meaningKo: '~와/과, ~랑', pos: '조사', particleNote: '' },
        { jp: 'あれ', readingKo: '아레', meaningKo: '저것', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로 (선택)', pos: '조사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '할게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 도 아레 니 시마스', '고레 토 아네 니 시마스', '코레 토 아레 미 지마스'],
      distractorsMeaning: ['이걸로 할게요', '무엇으로 하시겠어요?', '이거 저렴해요'],
    },
    {
      id: 'int-19',
      level: 'intermediate',
      jp: 'かれ は にほんご も はなします',
      jpCompact: 'かれはにほんごもはなします',
      readingKo: '카레 와 니혼고 모 하나시마스',
      readingParts: [
        { text: '카레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 니혼고 모 하나시마스', isParticleHa: false },
      ],
      meaningKo: '그는 일본어도 해요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '앞의 조사 は는 "와", 뒤의 はなします의 は는 "하"로 읽어요! 한 문장 안에서 대비해 보세요.',
      acceptedTranscripts: ['かれはにほんごもはなします', '彼は日本語も話します'],
      tokens: [
        { jp: 'かれ', readingKo: '카레', meaningKo: '그, 남자친구', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'にほんご', readingKo: '니혼고', meaningKo: '일본어', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'はなします', readingKo: '하나시마스', meaningKo: '말합니다, 합니다', pos: '표현', particleNote: '단어 속 は는 "하"로 발음' },
      ],
      distractorsReading: ['카레 하 니혼고 모 하나시마스', '카레 와 니혼고 모 와나시마스', '가레 와 미혼고 모 하나지마스'],
      distractorsMeaning: ['일본에 가', '나중에 이야기할게요', '지금은 한가해요'],
    },
    {
      id: 'int-20',
      level: 'intermediate',
      jp: 'いま は まだ はやい です',
      jpCompact: 'いまはまだはやいです',
      readingKo: '이마 와 마다 하야이 데스',
      readingParts: [
        { text: '이마 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 마다 하야이 데스', isParticleHa: false },
      ],
      meaningKo: '지금은 아직 일러요',
      toneTag: '존댓말',
      situationTag: '시간 묻기',
      nuanceNote: '출발이나 퇴근을 말할 때 자주 써요. 조사 は(와)와 はやい(하야이)의 발음을 구분하세요.',
      acceptedTranscripts: ['いまはまだはやいです', '今はまだ早いです'],
      tokens: [
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'まだ', readingKo: '마다', meaningKo: '아직', pos: '표현', particleNote: '' },
        { jp: 'はやい', readingKo: '하야이', meaningKo: '이르다, 빠르다', pos: '형용사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'です', readingKo: '데스', meaningKo: '~예요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['이마 하 마다 하야이 데스', '이마 와 마다 와야이 데스', '이마 와 마타 하야이 데스'],
      distractorsMeaning: ['지금은 한가해요', '지금은 시간 없어', '여기는 조용해요'],
    },
    {
      id: 'int-21',
      level: 'intermediate',
      jp: 'かばん は すごく おもい です',
      jpCompact: 'かばんはすごくおもいです',
      readingKo: '카반 와 스고쿠 오모이 데스',
      readingParts: [
        { text: '카반 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스고쿠 오모이 데스', isParticleHa: false },
      ],
      meaningKo: '가방이 엄청 무거워요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'すごい(대단하다)가 형용사를 꾸밀 때는 すごく(엄청, 되게)로 바뀌어 자주 쓰여요.',
      acceptedTranscripts: ['かばんはすごくおもいです', '鞄はすごく重いです', 'かばんは凄く重いです'],
      tokens: [
        { jp: 'かばん', readingKo: '카반', meaningKo: '가방', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는/이', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すごく', readingKo: '스고쿠', meaningKo: '엄청, 매우', pos: '표현', particleNote: '' },
        { jp: 'おもい', readingKo: '오모이', meaningKo: '무겁다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~예요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['카반 하 스고쿠 오모이 데스', '가한 와 스코쿠 오모이 데스', '카반 와 수고구 아모이 데스'],
      distractorsMeaning: ['방은 조금 좁아요', '이거 저렴해요', '여기는 조용해요'],
    },
    {
      id: 'int-22',
      level: 'intermediate',
      jp: 'へや は すこし せまい です',
      jpCompact: 'へやはすこしせまいです',
      readingKo: '헤야 와 스코시 세마이 데스',
      readingParts: [
        { text: '헤야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스코시 세마이 데스', isParticleHa: false },
      ],
      meaningKo: '방은 조금 좁아요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: 'へや(방)의 へ는 조사가 아니므로 그대로 "헤"로 읽고, 뒤의 は는 "와"로 읽어요.',
      acceptedTranscripts: ['へやはすこしせまいです', '部屋は少し狭いです'],
      tokens: [
        { jp: 'へや', readingKo: '헤야', meaningKo: '방', pos: '명사', particleNote: '단어 속 へ는 "헤"로 발음' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すこし', readingKo: '스코시', meaningKo: '조금', pos: '명사', particleNote: '' },
        { jp: 'せまい', readingKo: '세마이', meaningKo: '좁다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~예요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['에야 와 스코시 세마이 데스', '헤야 하 스코시 세마이 데스', '베야 와 스고시 제마이 데스'],
      distractorsMeaning: ['여기는 조용해요', '가방이 엄청 무거워요', '조금 쉴게요'],
    },
    {
      id: 'int-23',
      level: 'intermediate',
      jp: 'あじ は いい です',
      jpCompact: 'あじはいいです',
      readingKo: '아지 와 이이 데스',
      readingParts: [
        { text: '아지 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이이 데스', isParticleHa: false },
      ],
      meaningKo: '맛은 좋아요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '분위기나 가격 외에 "맛만큼은 확실히 좋다"고 평할 때 자연스럽게 써요.',
      acceptedTranscripts: ['あじはいいです', '味はいいです', '味は良いです'],
      tokens: [
        { jp: 'あじ', readingKo: '아지', meaningKo: '맛', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['아지 하 이이 데스', '아시 와 이이 데스', '아지 와 이 테스'],
      distractorsMeaning: ['과자도 살게요', '초밥은 엄청 맛있어요', '같은 걸로 할게요'],
    },
    {
      id: 'int-24',
      level: 'intermediate',
      jp: 'おかし も かいます',
      jpCompact: 'おかしもかいます',
      readingKo: '오카시 모 카이마스',
      readingParts: [{ text: '오카시 모 카이마스', isParticleHa: false }],
      meaningKo: '과자도 살게요',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: '편의점이나 마트에서 추가 구매할 때 も(~도)를 써서 말해요.',
      acceptedTranscripts: ['おかしもかいます', 'お菓子も買います'],
      tokens: [
        { jp: 'おかし', readingKo: '오카시', meaningKo: '과자', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'かいます', readingKo: '카이마스', meaningKo: '삽니다, 살게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오카지 무 카이마스', '오가지 모 가이마스', '오카시 모 카니마스'],
      distractorsMeaning: ['파란 가방이에요', '이따가 볼게요', '맛은 좋아요'],
    },
    {
      id: 'int-25',
      level: 'intermediate',
      jp: 'おすし は すごく おいしい です',
      jpCompact: 'おすしはすごくおいしいです',
      readingKo: '오스시 와 스고쿠 오이시이 데스',
      readingParts: [
        { text: '오스시 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스고쿠 오이시이 데스', isParticleHa: false },
      ],
      meaningKo: '초밥은 엄청 맛있어요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '맛집 추천하거나 여행 후기를 말할 때 자주 쓰는 표현이에요.',
      acceptedTranscripts: ['おすしはすごくおいしいです', 'お寿司はすごく美味しいです'],
      tokens: [
        { jp: 'おすし', readingKo: '오스시', meaningKo: '초밥', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すごく', readingKo: '스고쿠', meaningKo: '엄청, 매우', pos: '표현', particleNote: '' },
        { jp: 'おいしい', readingKo: '오이시이', meaningKo: '맛있다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오스시 하 스고쿠 오이시이 데스', '오수지 와 스코쿠 오이시이 데스', '오스시 와 수고구 오이지이 테스'],
      distractorsMeaning: ['전골은 맛도 좋아요', '진짜 맛있어!', '맛은 좋아요'],
    },
    {
      id: 'int-26',
      level: 'intermediate',
      jp: 'なべ は あじ も いい です',
      jpCompact: 'なべはあじもいいです',
      readingKo: '나베 와 아지 모 이이 데스',
      readingParts: [
        { text: '나베 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 아지 모 이이 데스', isParticleHa: false },
      ],
      meaningKo: '전골은 맛도 좋아요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '가격이나 양에 더해 "맛까지 좋다"고 칭찬할 때 も를 넣어줘요.',
      acceptedTranscripts: ['なべはあじもいいです', '鍋は味もいいです'],
      tokens: [
        { jp: 'なべ', readingKo: '나베', meaningKo: '전골', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'あじ', readingKo: '아지', meaningKo: '맛', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['나베 하 아지 모 이이 데스', '나헤 와 아시 무 이이 데스', '나데 와 아지 모 오이 테스'],
      distractorsMeaning: ['초밥은 엄청 맛있어요', '맛은 좋아요', '젓가락은 여기예요'],
    },
    {
      id: 'int-27',
      level: 'intermediate',
      jp: 'はし は ここ です',
      jpCompact: 'はしはここです',
      readingKo: '하시 와 코코 데스',
      readingParts: [
        { text: '하시 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 코코 데스', isParticleHa: false },
      ],
      meaningKo: '젓가락은 여기예요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '식당에서 자주 쓰는 말. 단어 첫 は는 "하", 뒤 조사 は는 "와"로 읽어요.',
      acceptedTranscripts: ['はしはここです', '箸はここです'],
      tokens: [
        { jp: 'はし', readingKo: '하시', meaningKo: '젓가락', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['와시 와 코코 데스', '하시 하 코코 데스', '바지 와 고고 테스'],
      distractorsMeaning: ['의자는 여기예요', '물은 여기예요', '같은 걸로 할게요'],
    },
    {
      id: 'int-28',
      level: 'intermediate',
      jp: 'いす は ここ です',
      jpCompact: 'いすはここです',
      readingKo: '이스 와 코코 데스',
      readingParts: [
        { text: '이스 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 코코 데스', isParticleHa: false },
      ],
      meaningKo: '의자는 여기예요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '카페나 모임에서 자리를 안내할 때 간단하고 명확하게 쓰기 좋아요.',
      acceptedTranscripts: ['いすはここです', '椅子はここです'],
      tokens: [
        { jp: 'いす', readingKo: '이스', meaningKo: '의자', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['이스 하 코코 데스', '이수 와 고고 데스', '이즈 와 코코 테스'],
      distractorsMeaning: ['젓가락은 여기예요', '물은 여기예요', '다들 여기 있어요'],
    },
    {
      id: 'int-29',
      level: 'intermediate',
      jp: 'おみず は ここ です',
      jpCompact: 'おみずはここです',
      readingKo: '오미즈 와 코코 데스',
      readingParts: [
        { text: '오미즈 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 코코 데스', isParticleHa: false },
      ],
      meaningKo: '물은 여기예요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '셀프 바나 주방에서 물 위치를 알려줄 때 가장 많이 듣는 말이에요.',
      acceptedTranscripts: ['おみずはここです', 'お水はここです'],
      tokens: [
        { jp: 'おみず', readingKo: '오미즈', meaningKo: '물', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오미즈 하 코코 데스', '오미스 와 고고 데스', '오니즈 와 코코 테스'],
      distractorsMeaning: ['젓가락은 여기예요', '의자는 여기예요', '과자도 살게요'],
    },
    {
      id: 'int-30',
      level: 'intermediate',
      jp: 'だれ です か',
      jpCompact: 'だれですか',
      readingKo: '다레 데스 카',
      readingParts: [{ text: '다레 데스 카', isParticleHa: false }],
      meaningKo: '누구세요?',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '인터폰이나 전화를 받았을 때 누구인지 묻는 기본 질문이에요.',
      acceptedTranscripts: ['だれですか', '誰ですか'],
      tokens: [
        { jp: 'だれ', readingKo: '다레', meaningKo: '누구', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['타레 데스 카', '다네 테스 가', '나레 데스 카'],
      distractorsMeaning: ['맑은가요?', '똑같나요?', '아직 안 왔어'],
    },
    {
      id: 'int-31',
      level: 'intermediate',
      jp: 'みんな ここ に います',
      jpCompact: 'みんなここにいます',
      readingKo: '민나 코코 니 이마스',
      readingParts: [{ text: '민나 코코 니 이마스', isParticleHa: false }],
      meaningKo: '다들 여기 있어요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '모임 장소에 먼저 도착해 일행에게 위치를 알릴 때 딱 좋아요.',
      acceptedTranscripts: ['みんなここにいます', '皆ここにいます'],
      tokens: [
        { jp: 'みんな', readingKo: '민나', meaningKo: '모두, 다들', pos: '명사', particleNote: '' },
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~에 (위치)', pos: '조사', particleNote: '' },
        { jp: 'います', readingKo: '이마스', meaningKo: '있습니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['미나 고고 니 이마스', '민나 코코 미 이마센', '닌나 코코 니 이마스'],
      distractorsMeaning: ['다 같이 가', '의자는 여기예요', '누구세요?'],
    },
    {
      id: 'int-32',
      level: 'intermediate',
      jp: 'みんな で いく',
      jpCompact: 'みんなでいく',
      readingKo: '민나 데 이쿠',
      readingParts: [{ text: '민나 데 이쿠', isParticleHa: false }],
      meaningKo: '다 같이 가',
      toneTag: '반말/친한 형·친구',
      situationTag: '밥 약속',
      nuanceNote: '끝을 올리면 "다 같이 갈래?", 내리면 "다 같이 가!" 느낌이 돼요.',
      acceptedTranscripts: ['みんなでいく', '皆で行く', 'みんなで行く'],
      tokens: [
        { jp: 'みんな', readingKo: '민나', meaningKo: '모두, 다 같이', pos: '명사', particleNote: '' },
        { jp: 'で', readingKo: '데', meaningKo: '~함께', pos: '조사', particleNote: '' },
        { jp: 'いく', readingKo: '이쿠', meaningKo: '가다, 갈래', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['민나 테 이구', '미나 데 미쿠', '닌나 데 이쿠'],
      distractorsMeaning: ['다들 여기 있어요', '산에 가', '가게에 가'],
    },
    {
      id: 'int-33',
      level: 'intermediate',
      jp: 'やま へ いく',
      jpCompact: 'やまへいく',
      readingKo: '야마 에 이쿠',
      readingParts: [
        { text: '야마 ', isParticleHa: false },
        { text: '에', isParticleHa: true, label: '조사 へ→에' },
        { text: ' 이쿠', isParticleHa: false },
      ],
      meaningKo: '산에 가',
      toneTag: '반말/친한 형·친구',
      situationTag: '장소/이동',
      nuanceNote: '방향을 나타내는 조사 へ는 "헤"가 아니라 "에"로 읽어요!',
      acceptedTranscripts: ['やまへいく', '山へ行く'],
      tokens: [
        { jp: 'やま', readingKo: '야마', meaningKo: '산', pos: '명사', particleNote: '' },
        { jp: 'へ', readingKo: '에', meaningKo: '~에 (방향)', pos: '조사', particleNote: '조사 へ는 "에"로 발음' },
        { jp: 'いく', readingKo: '이쿠', meaningKo: '가다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['야마 헤 이쿠', '하마 에 이쿠', '야나 에 이구'],
      distractorsMeaning: ['가게에 가', '다 같이 가', '별이 엄청 좋네'],
    },
    {
      id: 'int-34',
      level: 'intermediate',
      jp: 'おみせ へ いく',
      jpCompact: 'おみせへいく',
      readingKo: '오미세 에 이쿠',
      readingParts: [
        { text: '오미세 ', isParticleHa: false },
        { text: '에', isParticleHa: true, label: '조사 へ→에' },
        { text: ' 이쿠', isParticleHa: false },
      ],
      meaningKo: '가게에 가',
      toneTag: '반말/친한 형·친구',
      situationTag: '쇼핑',
      nuanceNote: '물건 사러 잠깐 나갈 때 쓰는 가벼운 말. 조사 へ는 "에" 발음!',
      acceptedTranscripts: ['おみせへいく', 'お店へ行く'],
      tokens: [
        { jp: 'おみせ', readingKo: '오미세', meaningKo: '가게', pos: '명사', particleNote: '' },
        { jp: 'へ', readingKo: '에', meaningKo: '~에 (방향)', pos: '조사', particleNote: '조사 へ는 "에"로 발음' },
        { jp: 'いく', readingKo: '이쿠', meaningKo: '가다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오미세 헤 이쿠', '오미제 에 이쿠', '아미세 에 이구'],
      distractorsMeaning: ['산에 가', '다들 여기 있어요', '이따가 볼게요'],
    },
    {
      id: 'int-35',
      level: 'intermediate',
      jp: 'はれ です か',
      jpCompact: 'はれですか',
      readingKo: '하레 데스 카',
      readingParts: [{ text: '하레 데스 카', isParticleHa: false }],
      meaningKo: '날씨가 맑은가요?',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: '외출 전이나 다른 지역 친구와 통화할 때 날씨를 묻는 짧은 문장이에요.',
      acceptedTranscripts: ['はれですか', '晴れですか'],
      tokens: [
        { jp: 'はれ', readingKo: '하레', meaningKo: '맑음', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['와레 데스 카', '하네 테스 가', '바레 데스 카'],
      distractorsMeaning: ['누구세요?', '똑같나요?', '별이 엄청 좋네'],
    },
    {
      id: 'int-36',
      level: 'intermediate',
      jp: 'ほし は すごく いい な',
      jpCompact: 'ほしはすごくいいな',
      readingKo: '호시 와 스고쿠 이이 나',
      readingParts: [
        { text: '호시 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스고쿠 이이 나', isParticleHa: false },
      ],
      meaningKo: '별이 정말 좋네',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '맑은 밤하늘을 올려다보며 혼잣말처럼 감탄할 때 쓰는 예쁜 표현이에요.',
      acceptedTranscripts: ['ほしはすごくいいな', '星はすごくいいな'],
      tokens: [
        { jp: 'ほし', readingKo: '호시', meaningKo: '별', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는/이', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すごく', readingKo: '스고쿠', meaningKo: '엄청, 정말', pos: '표현', particleNote: '' },
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다', pos: '형용사', particleNote: '' },
        { jp: 'な', readingKo: '나', meaningKo: '~네 (감탄)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['호시 하 스고쿠 이이 나', '보시 와 수코구 이이 나', '호지 와 스고구 이 마'],
      distractorsMeaning: ['빨간 꽃이에요', '날씨가 맑은가요?', '정말 대단해요'],
    },
    {
      id: 'int-37',
      level: 'intermediate',
      jp: 'あかい はな です',
      jpCompact: 'あかいはなです',
      readingKo: '아카이 하나 데스',
      readingParts: [{ text: '아카이 하나 데스', isParticleHa: false }],
      meaningKo: '빨간 꽃이에요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'あかい(빨간) + はな(꽃). 여기 は는 조사가 아니라 "하"로 발음해요.',
      acceptedTranscripts: ['あかいはなです', '赤い花です'],
      tokens: [
        { jp: 'あかい', readingKo: '아카이', meaningKo: '빨갛다', pos: '형용사', particleNote: '' },
        { jp: 'はな', readingKo: '하나', meaningKo: '꽃', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['아카이 와나 데스', '아가이 하마 데스', '오카이 하나 테스'],
      distractorsMeaning: ['파란 가방이에요', '별이 정말 좋네', '조금 부끄러워요'],
    },
    {
      id: 'int-38',
      level: 'intermediate',
      jp: 'あおい かばん です',
      jpCompact: 'あおいかばんです',
      readingKo: '아오이 카반 데스',
      readingParts: [{ text: '아오이 카반 데스', isParticleHa: false }],
      meaningKo: '파란 가방이에요',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: '분실물을 설명하거나 친구에게 내 물건을 알려줄 때 아주 유용해요.',
      acceptedTranscripts: ['あおいかばんです', '青い鞄です'],
      tokens: [
        { jp: 'あおい', readingKo: '아오이', meaningKo: '파랗다', pos: '형용사', particleNote: '' },
        { jp: 'かばん', readingKo: '카반', meaningKo: '가방', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['아오이 가한 데스', '오오이 카반 데스', '아오이 카밤 테스'],
      distractorsMeaning: ['빨간 꽃이에요', '가방이 엄청 무거워요', '과자도 살게요'],
    },
    {
      id: 'int-39',
      level: 'intermediate',
      jp: 'おなじ に します',
      jpCompact: 'おなじにします',
      readingKo: '오나지 니 시마스',
      readingParts: [{ text: '오나지 니 시마스', isParticleHa: false }],
      meaningKo: '같은 걸로 할게요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '앞사람이 주문한 메뉴를 따라 고를 때 これ に します만큼 자주 써요.',
      acceptedTranscripts: ['おなじにします', '同じにします'],
      tokens: [
        { jp: 'おなじ', readingKo: '오나지', meaningKo: '같음', pos: '형용사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로 (선택)', pos: '조사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '할게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오나시 니 시마스', '아나지 미 지마스', '오마지 니 시마스'],
      distractorsMeaning: ['똑같나요?', '이걸로 할게요', '조용히 할게요'],
    },
    {
      id: 'int-40',
      level: 'intermediate',
      jp: 'おなじ です か',
      jpCompact: 'おなじですか',
      readingKo: '오나지 데스 카',
      readingParts: [{ text: '오나지 데스 카', isParticleHa: false }],
      meaningKo: '똑같은가요?',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: '두 제품이나 조건이 같은지 점원에게 간단히 확인할 때 써요.',
      acceptedTranscripts: ['おなじですか', '同じですか'],
      tokens: [
        { jp: 'おなじ', readingKo: '오나지', meaningKo: '같다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['오나시 데스 카', '오나지 테스 가', '아마지 데스 카'],
      distractorsMeaning: ['같은 걸로 할게요', '누구세요?', '날씨가 맑은가요?'],
    },
    {
      id: 'int-41',
      level: 'intermediate',
      jp: 'すこし かなしい です',
      jpCompact: 'すこしかなしいです',
      readingKo: '스코시 카나시이 데스',
      readingParts: [{ text: '스코시 카나시이 데스', isParticleHa: false }],
      meaningKo: '조금 슬퍼요',
      toneTag: '존댓말',
      situationTag: '감정/반응',
      nuanceNote: 'すこし(조금)를 붙이면 감정을 담백하고 자연스럽게 털어놓을 수 있어요.',
      acceptedTranscripts: ['すこしかなしいです', '少し悲しいです'],
      tokens: [
        { jp: 'すこし', readingKo: '스코시', meaningKo: '조금', pos: '명사', particleNote: '' },
        { jp: 'かなしい', readingKo: '카나시이', meaningKo: '슬프다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['수코시 가나시이 데스', '스고시 카나지이 데스', '스코시 카마시이 테스'],
      distractorsMeaning: ['조금 부끄러워요', '조금 쉴게요', '정말 안심이에요'],
    },
    {
      id: 'int-42',
      level: 'intermediate',
      jp: 'すこし はずかしい です',
      jpCompact: 'すこしはずかしいです',
      readingKo: '스코시 하즈카시이 데스',
      readingParts: [{ text: '스코시 하즈카시이 데스', isParticleHa: false }],
      meaningKo: '조금 부끄러워요',
      toneTag: '존댓말',
      situationTag: '감정/반응',
      nuanceNote: '일본어로 말하거나 칭찬받았을 때 수줍게 웃으며 쓰기 좋은 한마디예요.',
      acceptedTranscripts: ['すこしはずかしいです', '少し恥ずかしいです'],
      tokens: [
        { jp: 'すこし', readingKo: '스코시', meaningKo: '조금', pos: '명사', particleNote: '' },
        { jp: 'はずかしい', readingKo: '하즈카시이', meaningKo: '부끄럽다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['스코시 와즈카시이 데스', '수코지 하스카시이 데스', '스고시 바즈카시이 테스'],
      distractorsMeaning: ['조금 슬퍼요', '정말 대단해요', '조금 쉴게요'],
    },
    {
      id: 'int-43',
      level: 'intermediate',
      jp: 'ほんと に すごい です',
      jpCompact: 'ほんとにすごいです',
      readingKo: '혼토 니 스고이 데스',
      readingParts: [{ text: '혼토 니 스고이 데스', isParticleHa: false }],
      meaningKo: '정말 대단해요',
      toneTag: '존댓말',
      situationTag: '감정/반응',
      nuanceNote: '선배나 동료, 지인을 진심으로 칭찬할 때 아주 매끄럽게 들려요.',
      acceptedTranscripts: ['ほんとにすごいです', '本当にすごいです', '本当に凄いです'],
      tokens: [
        { jp: 'ほんと', readingKo: '혼토', meaningKo: '정말', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~하게', pos: '조사', particleNote: '' },
        { jp: 'すごい', readingKo: '스고이', meaningKo: '대단하다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['혼도 니 스코이 데스', '본토 니 수고이 테스', '혼토 미 스고이 데스'],
      distractorsMeaning: ['정말 안심이에요', '정말로 괜찮나요?', '진짜 맛있어!'],
    },
    {
      id: 'int-44',
      level: 'intermediate',
      jp: 'ほんと に あんしん です',
      jpCompact: 'ほんとにあんしんです',
      readingKo: '혼토 니 안신 데스',
      readingParts: [{ text: '혼토 니 안신 데스', isParticleHa: false }],
      meaningKo: '정말 안심이에요',
      toneTag: '존댓말',
      situationTag: '건강/배려',
      nuanceNote: '걱정하던 일이 잘 풀렸을 때 가슴을 쓸어내리며 쓰는 따뜻한 표현이에요.',
      acceptedTranscripts: ['ほんとにあんしんです', '本当に安心です'],
      tokens: [
        { jp: 'ほんと', readingKo: '혼토', meaningKo: '정말', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~하게', pos: '조사', particleNote: '' },
        { jp: 'あんしん', readingKo: '안신', meaningKo: '안심', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['혼도 니 안진 데스', '본토 니 암신 데스', '혼토 미 안신 테스'],
      distractorsMeaning: ['정말 대단해요', '전혀 괜찮아요', '특히 문제없어요'],
    },
    {
      id: 'int-45',
      level: 'intermediate',
      jp: 'まじで おいしい',
      jpCompact: 'まじでおいしい',
      readingKo: '마지데 오이시이',
      readingParts: [{ text: '마지데 오이시이', isParticleHa: false }],
      meaningKo: '진짜 맛있어!',
      toneTag: '반말/친한 형·친구',
      situationTag: '식당/주문',
      nuanceNote: '친구랑 맛집 가서 한 입 먹고 바로 나오는 솔직한 감탄사예요.',
      acceptedTranscripts: ['まじでおいしい', 'マジで美味しい', 'マジでおいしい'],
      tokens: [
        { jp: 'まじで', readingKo: '마지데', meaningKo: '진짜로', pos: '표현', particleNote: '' },
        { jp: 'おいしい', readingKo: '오이시이', meaningKo: '맛있다', pos: '형용사', particleNote: '' },
      ],
      distractorsReading: ['마시데 오이시이', '마지테 오이지이', '나지데 아오이시이'],
      distractorsMeaning: ['초밥은 엄청 맛있어요', '아직 안 왔어', '정말 대단해요'],
    },
    {
      id: 'int-46',
      level: 'intermediate',
      jp: 'ぜんぜん いい です',
      jpCompact: 'ぜんぜんいいです',
      readingKo: '젠젠 이이 데스',
      readingParts: [{ text: '젠젠 이이 데스', isParticleHa: false }],
      meaningKo: '전혀 괜찮아요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '요즘 회화에서는 긍정형 앞에도 ぜんぜん을 써서 "완전 괜찮아요"라고 말해요.',
      acceptedTranscripts: ['ぜんぜんいいです', '全然いいです', '全然良いです'],
      tokens: [
        { jp: 'ぜんぜん', readingKo: '젠젠', meaningKo: '전혀, 완전', pos: '표현', particleNote: '' },
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다, 괜찮다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['센센 이이 데스', '젠젬 이 데스', '젠젠 오이 테스'],
      distractorsMeaning: ['특히 문제없어요', '전혀 문제없습니다', '조용히 할게요'],
    },
    {
      id: 'int-47',
      level: 'intermediate',
      jp: 'まだ こない',
      jpCompact: 'まだこない',
      readingKo: '마다 코나이',
      readingParts: [{ text: '마다 코나이', isParticleHa: false }],
      meaningKo: '아직 안 왔어',
      toneTag: '반말/친한 형·친구',
      situationTag: '시간 묻기',
      nuanceNote: '친구나 배달, 버스를 기다릴 때 툭 내뱉는 아주 자연스러운 일상 표현이에요.',
      acceptedTranscripts: ['まだこない', 'まだ来ない'],
      tokens: [
        { jp: 'まだ', readingKo: '마다', meaningKo: '아직', pos: '표현', particleNote: '' },
        { jp: 'こない', readingKo: '코나이', meaningKo: '오지 않는다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['마타 고나이', '마다 코마이', '나다 코나이'],
      distractorsMeaning: ['이따가 볼게요', '누구세요?', '조용히 할게요'],
    },
    {
      id: 'int-48',
      level: 'intermediate',
      jp: 'あとで みます',
      jpCompact: 'あとでみます',
      readingKo: '아토데 미마스',
      readingParts: [{ text: '아토데 미마스', isParticleHa: false }],
      meaningKo: '이따가 볼게요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '친구가 보낸 링크나 사진, 메시지를 나중에 확인하겠다고 할 때 딱 맞아요.',
      acceptedTranscripts: ['あとでみます', '後で見ます'],
      tokens: [
        { jp: 'あとで', readingKo: '아토데', meaningKo: '나중에, 이따가', pos: '표현', particleNote: '' },
        { jp: 'みます', readingKo: '미마스', meaningKo: '봅니다, 볼게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['아도데 니마스', '아토테 미마수', '아토데 미나스'],
      distractorsMeaning: ['나중에 만나요', '나중에 이야기할게요', '아직 안 왔어'],
    },
    {
      id: 'int-49',
      level: 'intermediate',
      jp: 'しずかに します',
      jpCompact: 'しずかにします',
      readingKo: '시즈카니 시마스',
      readingParts: [{ text: '시즈카니 시마스', isParticleHa: false }],
      meaningKo: '조용히 할게요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '도서관이나 밤늦은 숙소에서 "조용히 하겠습니다" 할 때 쓰는 말이에요.',
      acceptedTranscripts: ['しずかにします', '静かにします'],
      tokens: [
        { jp: 'しずかに', readingKo: '시즈카니', meaningKo: '조용히', pos: '표현', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '합니다, 할게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['시스카니 시마스', '지즈카미 지마스', '시즈가니 시마스'],
      distractorsMeaning: ['여기는 조용해요', '같은 걸로 할게요', '이따가 볼게요'],
    },
    {
      id: 'int-50',
      level: 'intermediate',
      jp: 'とくに もんだいない です',
      jpCompact: 'とくにもんだいないです',
      readingKo: '토쿠니 몬다이나이 데스',
      readingParts: [{ text: '토쿠니 몬다이나이 데스', isParticleHa: false }],
      meaningKo: '특히 문제없어요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '업무나 일정에 이상이 있는지 물었을 때 가장 깔끔한 답변이에요.',
      acceptedTranscripts: ['とくにもんだいないです', '特に問題ないです'],
      tokens: [
        { jp: 'とくに', readingKo: '토쿠니', meaningKo: '특히', pos: '표현', particleNote: '' },
        { jp: 'もんだい', readingKo: '몬다이', meaningKo: '문제', pos: '명사', particleNote: '' },
        { jp: 'ない', readingKo: '나이', meaningKo: '없다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['도쿠니 몬타이나이 데스', '토구미 문다이나이 데스', '토쿠니 몬다이마이 테스'],
      distractorsMeaning: ['전혀 문제없습니다', '전혀 괜찮아요', '정말 안심이에요'],
    },

    // ==================== 고급 (advanced, 40개) ====================
    {
      id: 'adv-01',
      level: 'advanced',
      jp: 'すみません これ は なん です か',
      jpCompact: 'すみませんこれはなんですか',
      readingKo: '스미마센 코레 와 난 데스 카',
      readingParts: [
        { text: '스미마센 코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 난 데스 카', isParticleHa: false },
      ],
      meaningKo: '저기요, 이거 뭐예요?',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: '여행 중 가게나 식당에서 모르는 메뉴·물건을 물어볼 때 그대로 써먹는 1순위 문장이에요.',
      acceptedTranscripts: ['すみませんこれはなんですか', 'すみませんこれは何ですか'],
      tokens: [
        { jp: 'すみません', readingKo: '스미마센', meaningKo: '실례합니다, 저기요', pos: '표현', particleNote: '' },
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'なん', readingKo: '난', meaningKo: '무엇', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['스미마센 코레 하 난 데스 카', '수미마젠 고레 와 난 데스 가', '스미마센 코레 와 남 테스 카'],
      distractorsMeaning: ['실례합니다, 가게 지금 쉬는 날인가요?', '안녕하세요, 지금 식사 시간이에요?', '감기인가요? 몸조리 잘하세요'],
    },
    {
      id: 'adv-02',
      level: 'advanced',
      jp: 'すみません おみせ は いま やすみ です か',
      jpCompact: 'すみませんおみせはいまやすみですか',
      readingKo: '스미마센 오미세 와 이마 야스미 데스 카',
      readingParts: [
        { text: '스미마센 오미세 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이마 야스미 데스 카', isParticleHa: false },
      ],
      meaningKo: '실례합니다, 가게 지금 쉬는 날인가요?',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: 'やすみ는 "휴식"뿐 아니라 가게의 "휴무일/브레이크타임"을 물을 때도 자주 써요.',
      acceptedTranscripts: ['すみませんおみせはいまやすみですか', 'すみませんお店は今休みですか'],
      tokens: [
        { jp: 'すみません', readingKo: '스미마센', meaningKo: '실례합니다', pos: '표현', particleNote: '' },
        { jp: 'おみせ', readingKo: '오미세', meaningKo: '가게', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'やすみ', readingKo: '야스미', meaningKo: '휴무, 휴식', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['스미마센 오미세 하 이마 야스미 데스 카', '스미마센 오미제 와 이마 하스미 데스 카', '스미마센 오미세 와 이나 야수미 테스 카'],
      distractorsMeaning: ['가게에 지금 사람도 많아요', '어머니는 지금 가게에 계세요', '실례합니다, 이것은 무엇인가요?'],
    },
    {
      id: 'adv-03',
      level: 'advanced',
      jp: 'かぜ です か おだいじに',
      jpCompact: 'かぜですかおだいじに',
      readingKo: '카제 데스 카 오다이지니',
      readingParts: [{ text: '카제 데스 카 오다이지니', isParticleHa: false }],
      meaningKo: '감기인가요? 몸조리 잘하세요',
      toneTag: '존댓말',
      situationTag: '건강/배려',
      nuanceNote: 'かぜ는 문맥에 따라 "감기"도 되고 "바람"도 돼요. おだいじに와 쓰이면 감기라는 뜻!',
      acceptedTranscripts: ['かぜですかおだいじに', '風邪ですかお大事に'],
      tokens: [
        { jp: 'かぜ', readingKo: '카제', meaningKo: '감기', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
        { jp: 'おだいじに', readingKo: '오다이지니', meaningKo: '몸조리 잘하세요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['가세 데스 카 오타이지니', '카세 데스 카 오다이시니', '카제 테스 가 아다이지니'],
      distractorsMeaning: ['여기는 바람도 선선해요', '안녕하세요, 오늘 밤은 선선하네요', '잘 자, 오늘 밤은 좀 이르네!'],
    },
    {
      id: 'adv-04',
      level: 'advanced',
      jp: 'ごぜん は しごと で ごご は やすみ です',
      jpCompact: 'ごぜんはしごとでごごはやすみです',
      readingKo: '고젠 와 시고토 데 고고 와 야스미 데스',
      readingParts: [
        { text: '고젠 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 시고토 데 고고 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 야스미 데스', isParticleHa: false },
      ],
      meaningKo: '오전엔 일이고 오후엔 쉬어요',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: '대조를 나타낼 때 は(~은/는)를 두 번 써서 오전·오후를 자연스럽게 대비해요.',
      acceptedTranscripts: ['ごぜんはしごとでごごはやすみです', '午前は仕事で午後は休みです'],
      tokens: [
        { jp: 'ごぜん', readingKo: '고젠', meaningKo: '오전', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'しごと', readingKo: '시고토', meaningKo: '일, 업무', pos: '명사', particleNote: '' },
        { jp: 'で', readingKo: '데', meaningKo: '~이고, ~하고', pos: '조사', particleNote: '' },
        { jp: 'ごご', readingKo: '고고', meaningKo: '오후', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'やすみ', readingKo: '야스미', meaningKo: '휴식, 쉬는 날', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['고젠 하 시고토 데 고고 하 야스미 데스', '코젠 와 시고도 데 코코 와 하스미 데스', '고센 와 지고토 테 고고 와 야수미 데스'],
      distractorsMeaning: ['선생님은 지금 업무 중이세요', '경기는 몇 시인가요? 오후예요', '실례합니다, 가게 지금 쉬는 날인가요?'],
    },
    {
      id: 'adv-05',
      level: 'advanced',
      jp: 'こんや は みんな で おすし に します',
      jpCompact: 'こんやはみんなでおすしにします',
      readingKo: '콘야 와 민나 데 오스시 니 시마스',
      readingParts: [
        { text: '콘야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 민나 데 오스시 니 시마스', isParticleHa: false },
      ],
      meaningKo: '오늘 밤은 다 같이 초밥으로 할게요',
      toneTag: '존댓말',
      situationTag: '밥 약속',
      nuanceNote: 'みんなで는 "다 함께"라는 뜻으로 모임·식사 약속에서 정말 자주 써요.',
      acceptedTranscripts: ['こんやはみんなでおすしにします', '今夜はみんなでお寿司にします'],
      tokens: [
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'みんな', readingKo: '민나', meaningKo: '모두, 다 같이', pos: '명사', particleNote: '' },
        { jp: 'で', readingKo: '데', meaningKo: '~으로, ~함께', pos: '조사', particleNote: '' },
        { jp: 'おすし', readingKo: '오스시', meaningKo: '초밥', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로 (선택)', pos: '조사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '합니다, 할게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['콘야 하 민나 데 오스시 니 시마스', '곤야 와 미나 테 오수시 니 지마스', '콘야 와 민나 데 오지시 미 시마스'],
      distractorsMeaning: ['오늘 밤은 전골로 할게요', '안녕하세요, 지금 식사 시간이에요?', '안녕하세요, 오늘 밤은 선선하네요'],
    },
    {
      id: 'adv-06',
      level: 'advanced',
      jp: 'こんや は なべ に します',
      jpCompact: 'こんやはなべにします',
      readingKo: '콘야 와 나베 니 시마스',
      readingParts: [
        { text: '콘야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 나베 니 시마스', isParticleHa: false },
      ],
      meaningKo: '오늘 밤은 전골로 할게요',
      toneTag: '존댓말',
      situationTag: '밥 약속',
      nuanceNote: '쌀쌀한 저녁에 일본 사람들이 가장 많이 하는 식사 메뉴 이야기예요.',
      acceptedTranscripts: ['こんやはなべにします', '今夜は鍋にします'],
      tokens: [
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'なべ', readingKo: '나베', meaningKo: '전골, 냄비 요리', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로 (선택)', pos: '조사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '합니다, 할게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['콘야 하 나베 니 시마스', '콘야 와 나헤 니 시마스', '곤야 와 나데 미 시마스'],
      distractorsMeaning: ['오늘 밤은 다 같이 초밥으로 할게요', '잘 자, 오늘 밤은 좀 이르네!', '오전엔 일이고 오후엔 쉬어요'],
    },
    {
      id: 'adv-07',
      level: 'advanced',
      jp: 'かれ は ほんと に いい ひと です',
      jpCompact: 'かれはほんとにいいひとです',
      readingKo: '카레 와 혼토 니 이이 히토 데스',
      readingParts: [
        { text: '카레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 혼토 니 이이 히토 데스', isParticleHa: false },
      ],
      meaningKo: '그는 정말로 좋은 사람이에요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '누군가를 따뜻하게 칭찬할 때 그대로 쓰는 아주 자연스러운 문장이에요.',
      acceptedTranscripts: ['かれはほんとにいいひとです', '彼は本当にいい人です', '彼は本当に良い人です'],
      tokens: [
        { jp: 'かれ', readingKo: '카레', meaningKo: '그', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ほんと', readingKo: '혼토', meaningKo: '정말, 진짜', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~하게, ~로', pos: '조사', particleNote: '' },
        { jp: 'いい', readingKo: '이이', meaningKo: '좋은', pos: '형용사', particleNote: '' },
        { jp: 'ひと', readingKo: '히토', meaningKo: '사람', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~예요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['카레 하 혼토 니 이이 히토 데스', '카레 와 혼도 니 이 비토 데스', '가레 와 본토 미 이이 히도 데스'],
      distractorsMeaning: ['어머니는 지금 가게에 계세요', '선생님은 지금 업무 중이세요', '일본어는 조금 합니다'],
    },
    {
      id: 'adv-08',
      level: 'advanced',
      jp: 'はは は いま おみせ に います',
      jpCompact: 'はははいまおみせにいます',
      readingKo: '하하 와 이마 오미세 니 이마스',
      readingParts: [
        { text: '하하 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이마 오미세 니 이마스', isParticleHa: false },
      ],
      meaningKo: '어머니는 지금 가게에 계세요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'は가 세 번 연달아 나오지만 앞의 はは(어머니)는 "하하", 뒤의 조사 は는 "와"로 읽어요!',
      acceptedTranscripts: ['はははいまおみせにいます', '母は今お店にいます'],
      tokens: [
        { jp: 'はは', readingKo: '하하', meaningKo: '어머니 (우리 엄마)', pos: '명사', particleNote: '명사 は는 "하"로 발음' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'おみせ', readingKo: '오미세', meaningKo: '가게', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~에 (위치)', pos: '조사', particleNote: '' },
        { jp: 'います', readingKo: '이마스', meaningKo: '있습니다, 계십니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['와와 와 이마 오미세 니 이마스', '하하 하 이마 오미세 니 이마스', '바바 와 이나 오미제 니 이마스'],
      distractorsMeaning: ['선생님은 지금 업무 중이세요', '가게에 지금 사람도 많아요', '그는 정말로 좋은 사람이에요'],
    },
    {
      id: 'adv-09',
      level: 'advanced',
      jp: 'せんせい は いま おしごと です',
      jpCompact: 'せんせいはいまおしごとです',
      readingKo: '센세이 와 이마 오시고토 데스',
      readingParts: [
        { text: '센세이 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이마 오시고토 데스', isParticleHa: false },
      ],
      meaningKo: '선생님은 지금 업무 중이세요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'せい는 실제 회화에서 "세이"보다 길게 늘인 "세-"처럼 들려요.',
      acceptedTranscripts: ['せんせいはいまおしごとです', '先生は今お仕事です'],
      tokens: [
        { jp: 'せんせい', readingKo: '센세이', meaningKo: '선생님', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'おしごと', readingKo: '오시고토', meaningKo: '일, 업무', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['센세이 하 이마 오시고토 데스', '젠세이 와 이마 오지고도 데스', '센제이 와 이마 아시고토 테스'],
      distractorsMeaning: ['어머니는 지금 가게에 계세요', '오전엔 일이고 오후엔 쉬어요', '시간에 맞출 수 있을까요? 아직 일러요'],
    },
    {
      id: 'adv-10',
      level: 'advanced',
      jp: 'おやすみ こんや は はやい な',
      jpCompact: 'おやすみこんやははやいな',
      readingKo: '오야스미 콘야 와 하야이 나',
      readingParts: [
        { text: '오야스미 콘야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 하야이 나', isParticleHa: false },
      ],
      meaningKo: '잘 자, 오늘 밤은 좀 이르네!',
      toneTag: '반말/친한 형·친구',
      situationTag: '밤 인사',
      nuanceNote: 'はやい(이르다)만으로도 밤 인사 뒤라 "일찍 자네!" 뉘앙스가 통해요. 끝의 な는 다정한 감탄 어미예요.',
      acceptedTranscripts: ['おやすみこんやははやいな', 'お休み今夜は早いな'],
      tokens: [
        { jp: 'おやすみ', readingKo: '오야스미', meaningKo: '잘 자', pos: '표현', particleNote: '' },
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'はやい', readingKo: '하야이', meaningKo: '이르다, 빠르다', pos: '형용사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'な', readingKo: '나', meaningKo: '~네 (친근한 감탄)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['오야스미 콘야 하 하야이 나', '오야스미 콘야 와 와야이 나', '아야스미 곤야 와 하야이 마'],
      distractorsMeaning: ['안녕하세요, 오늘 밤은 선선하네요', '오늘 밤은 전골로 할게요', '시간에 맞출 수 있을까요? 아직 일러요'],
    },
    {
      id: 'adv-11',
      level: 'advanced',
      jp: 'こんばんは いま ごはん です か',
      jpCompact: 'こんばんはいまごはんですか',
      readingKo: '콘반와 이마 고한 데스 카',
      readingParts: [
        { text: '콘반', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이마 고한 데스 카', isParticleHa: false },
      ],
      meaningKo: '안녕하세요, 지금 식사 시간이에요?',
      toneTag: '존댓말',
      situationTag: '저녁 인사',
      nuanceNote: 'こんばんは의 は는 "와", ごはん의 は는 "하"! 명사+ですか로 "지금 식사 시간이에요?"처럼 짧게 물을 수 있고, "밥 먹고 있어요?"는 "いま ごはん を たべて います か"라고 해요.',
      acceptedTranscripts: ['こんばんは いま ごはん です か', 'こんばんは今ご飯ですか', '今晩は今ご飯ですか'],
      tokens: [
        { jp: 'こんばんは', readingKo: '콘반와', meaningKo: '안녕하세요 (저녁)', pos: '표현', particleNote: '끝 글자 は는 조사로 "와" 발음' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'ごはん', readingKo: '고한', meaningKo: '밥, 식사', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['콘반하 이마 고한 데스 카', '콘반와 이마 고완 데스 카', '곤반와 이마 코한 테스 가'],
      distractorsMeaning: ['안녕하세요, 오늘 밤은 선선하네요', '오늘 밤은 다 같이 초밥으로 할게요', '실례합니다, 이것은 무엇인가요?'],
    },
    {
      id: 'adv-12',
      level: 'advanced',
      jp: 'こんばんは こんや は すずしい です',
      jpCompact: 'こんばんはこんやはすずしいです',
      readingKo: '콘반와 콘야 와 스즈시이 데스',
      readingParts: [
        { text: '콘반', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 콘야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스즈시이 데스', isParticleHa: false },
      ],
      meaningKo: '안녕하세요, 오늘 밤은 선선하네요',
      toneTag: '존댓말',
      situationTag: '저녁 인사',
      nuanceNote: '이웃이나 지인을 저녁에 만났을 때 날씨 인사로 딱 좋은 스몰토크예요.',
      acceptedTranscripts: ['こんばんはこんやはすずしいです', '今晩は今夜は涼しいです'],
      tokens: [
        { jp: 'こんばんは', readingKo: '콘반와', meaningKo: '안녕하세요 (저녁)', pos: '표현', particleNote: '끝 글자 は는 조사로 "와" 발음' },
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すずしい', readingKo: '스즈시이', meaningKo: '선선하다, 시원하다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~네요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['콘반하 콘야 하 스즈시이 데스', '콘반와 곤야 와 수스시이 데스', '콘반와 콘야 하 스지시이 테스'],
      distractorsMeaning: ['한국은 지금 선선해요', '여기는 바람도 선선해요', '안녕하세요, 지금 식사 시간이에요?'],
    },
    {
      id: 'adv-13',
      level: 'advanced',
      jp: 'まにあいます か まだ はやい です',
      jpCompact: 'まにあいますかまだはやいです',
      readingKo: '마니아이마스 카 마다 하야이 데스',
      readingParts: [{ text: '마니아이마스 카 마다 하야이 데스', isParticleHa: false }],
      meaningKo: '시간에 맞출 수 있을까요? 아직 일러요',
      toneTag: '존댓말',
      situationTag: '시간 묻기',
      nuanceNote: 'まにあう는 약속이나 막차 시간에 "제때 맞추다"라는 뜻으로 회화 필수 표현이에요.',
      acceptedTranscripts: ['まにあいますかまだはやいです', '間に合いますかまだ早いです'],
      tokens: [
        { jp: 'まにあいます', readingKo: '마니아이마스', meaningKo: '시간에 맞습니다', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '~일까요? (의문)', pos: '조사', particleNote: '' },
        { jp: 'まだ', readingKo: '마다', meaningKo: '아직', pos: '표현', particleNote: '' },
        { jp: 'はやい', readingKo: '하야이', meaningKo: '이르다, 빠르다', pos: '형용사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['마니아미마스 카 마타 하야이 데스', '나니아이마스 가 마다 와야이 데스', '마니아이마스 카 마다 바야이 데스'],
      distractorsMeaning: ['경기는 몇 시인가요? 오후예요', '오전엔 일이고 오후엔 쉬어요', '선생님은 지금 업무 중이세요'],
    },
    {
      id: 'adv-14',
      level: 'advanced',
      jp: 'にほんご は すこし はなします',
      jpCompact: 'にほんごはすこしはなします',
      readingKo: '니혼고 와 스코시 하나시마스',
      readingParts: [
        { text: '니혼고 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스코시 하나시마스', isParticleHa: false },
      ],
      meaningKo: '일본어는 조금 합니다',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '겸손하게 자기 일본어 실력을 소개할 때 바로 쓸 수 있어요. 앞 は는 "와", 뒤 は는 "하"!',
      acceptedTranscripts: ['にほんごはすこしはなします', '日本語は少し話します'],
      tokens: [
        { jp: 'にほんご', readingKo: '니혼고', meaningKo: '일본어', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すこし', readingKo: '스코시', meaningKo: '조금', pos: '명사', particleNote: '' },
        { jp: 'はなします', readingKo: '하나시마스', meaningKo: '말합니다, 합니다', pos: '표현', particleNote: '단어 속 は는 "하"로 발음' },
      ],
      distractorsReading: ['니혼고 하 스코시 하나시마스', '니혼고 와 스코시 와나시마스', '니혼코 와 수고시 하나지마스'],
      distractorsMeaning: ['그는 정말로 좋은 사람이에요', '한국은 지금 선선해요', '어머니는 지금 가게에 계세요'],
    },
    {
      id: 'adv-15',
      level: 'advanced',
      jp: 'かんこく は いま すずしい です',
      jpCompact: 'かんこくはいますずしいです',
      readingKo: '칸코쿠 와 이마 스즈시이 데스',
      readingParts: [
        { text: '칸코쿠 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이마 스즈시이 데스', isParticleHa: false },
      ],
      meaningKo: '한국은 지금 선선해요',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: '일본 친구랑 날씨 이야기할 때 자기 나라 근황을 전하는 자연스러운 한마디예요.',
      acceptedTranscripts: ['かんこくはいますずしいです', '韓国は今涼しいです'],
      tokens: [
        { jp: 'かんこく', readingKo: '칸코쿠', meaningKo: '한국', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'すずしい', readingKo: '스즈시이', meaningKo: '선선하다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~예요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['칸코쿠 하 이마 스즈시이 데스', '간고쿠 와 이나 스스지이 데스', '칸고구 와 이마 수즈시이 테스'],
      distractorsMeaning: ['여기는 바람도 선선해요', '안녕하세요, 오늘 밤은 선선하네요', '가게에 지금 사람도 많아요'],
    },
    {
      id: 'adv-16',
      level: 'advanced',
      jp: 'ここ は かぜ も すずしい です',
      jpCompact: 'ここはかぜもすずしいです',
      readingKo: '코코 와 카제 모 스즈시이 데스',
      readingParts: [
        { text: '코코 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 카제 모 스즈시이 데스', isParticleHa: false },
      ],
      meaningKo: '여기는 바람도 선선해요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: 'ここ에서 かぜ는 "감기"가 아니라 "바람"이에요. も(~도)로 기분 좋은 느낌을 강조해요.',
      acceptedTranscripts: ['ここはかぜもすずしいです', 'ここは風も涼しいです'],
      tokens: [
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'かぜ', readingKo: '카제', meaningKo: '바람', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'すずしい', readingKo: '스즈시이', meaningKo: '선선하다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~예요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코코 하 카제 모 스즈시이 데스', '고코 와 카세 모 수즈시이 데스', '코코 와 가제 무 스스지이 데스'],
      distractorsMeaning: ['한국은 지금 선선해요', '감기인가요? 몸조리 잘하세요', '가게에 지금 사람도 많아요'],
    },
    {
      id: 'adv-17',
      level: 'advanced',
      jp: 'おみせ は いま ひと も おおい です',
      jpCompact: 'おみせはいまひともおおいです',
      readingKo: '오미세 와 이마 히토 모 오오이 데스',
      readingParts: [
        { text: '오미세 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이마 히토 모 오오이 데스', isParticleHa: false },
      ],
      meaningKo: '가게에 지금 사람도 많아요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: 'おおい(많다)는 お가 두 번 이어져서 길게 "오-이"처럼 발음하면 자연스러워요.',
      acceptedTranscripts: ['おみせはいまひともおおいです', 'お店は今人も多いです'],
      tokens: [
        { jp: 'おみせ', readingKo: '오미세', meaningKo: '가게', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'ひと', readingKo: '히토', meaningKo: '사람', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'おおい', readingKo: '오오이', meaningKo: '많다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오미세 하 이마 히토 모 오오이 데스', '오미제 와 이마 비토 모 오이 데스', '오미세 와 이나 히도 무 아오이 데스'],
      distractorsMeaning: ['실례합니다, 가게 지금 쉬는 날인가요?', '어머니는 지금 가게에 계세요', '여기는 바람도 선선해요'],
    },
    {
      id: 'adv-18',
      level: 'advanced',
      jp: 'しあい は なんじ です か ごご です',
      jpCompact: 'しあいはなんじですかごごです',
      readingKo: '시아이 와 난지 데스 카 고고 데스',
      readingParts: [
        { text: '시아이 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 난지 데스 카 고고 데스', isParticleHa: false },
      ],
      meaningKo: '경기는 몇 시인가요? 오후예요',
      toneTag: '존댓말',
      situationTag: '시간 묻기',
      nuanceNote: '스포츠 경기나 일정 시간을 묻고 바로 답하는 짧은 대화 패턴이에요.',
      acceptedTranscripts: ['しあいはなんじですかごごです', '試合は何時ですか午後です'],
      tokens: [
        { jp: 'しあい', readingKo: '시아이', meaningKo: '경기, 시합', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'なんじ', readingKo: '난지', meaningKo: '몇 시', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
        { jp: 'ごご', readingKo: '고고', meaningKo: '오후', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['시아이 하 난지 데스 카 고고 데스', '지아이 와 난시 데스 카 코코 데스', '시아이 와 난지 테스 가 고고 테스'],
      distractorsMeaning: ['오전엔 일이고 오후엔 쉬어요', '시간에 맞출 수 있을까요? 아직 일러요', '실례합니다, 이것은 무엇인가요?'],
    },
    {
      id: 'adv-19',
      level: 'advanced',
      jp: 'すいません いま なんじ です か',
      jpCompact: 'すいませんいまなんじですか',
      readingKo: '스이마센 이마 난지 데스 카',
      readingParts: [{ text: '스이마센 이마 난지 데스 카', isParticleHa: false }],
      meaningKo: '저기요, 지금 몇 시인가요?',
      toneTag: '존댓말',
      situationTag: '시간 묻기',
      nuanceNote: 'すみません의 부드러운 실제 구어체 발음이 すいません이에요. 원어민들이 정말 자주 써요.',
      acceptedTranscripts: ['すいませんいまなんじですか', 'すいません今何時ですか'],
      tokens: [
        { jp: 'すいません', readingKo: '스이마센', meaningKo: '저기요, 실례합니다 (구어)', pos: '표현', particleNote: '' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'なんじ', readingKo: '난지', meaningKo: '몇 시', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['스미마센 이마 난시 데스 카', '수이마젠 이나 난지 테스 가', '스이마센 이마 난치 데스 카'],
      distractorsMeaning: ['저기요, 초밥이랑 물로 할게요', '경기는 몇 시인가요? 오후예요', '일본에 가는 시간은 아직인가요?'],
    },
    {
      id: 'adv-20',
      level: 'advanced',
      jp: 'すいません おすし と おみず に します',
      jpCompact: 'すいませんおすしとおみずにします',
      readingKo: '스이마센 오스시 토 오미즈 니 시마스',
      readingParts: [{ text: '스이마센 오스시 토 오미즈 니 시마스', isParticleHa: false }],
      meaningKo: '저기요, 초밥이랑 물로 할게요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '식당에서 직원 부를 때와 메뉴 두 가지를 한 번에 주문하는 자연스러운 조합이에요.',
      acceptedTranscripts: ['すいませんおすしとおみずにします', 'すいませんお寿司とお水にします'],
      tokens: [
        { jp: 'すいません', readingKo: '스이마센', meaningKo: '저기요', pos: '표현', particleNote: '' },
        { jp: 'おすし', readingKo: '오스시', meaningKo: '초밥', pos: '명사', particleNote: '' },
        { jp: 'と', readingKo: '토', meaningKo: '~랑, ~와', pos: '조사', particleNote: '' },
        { jp: 'おみず', readingKo: '오미즈', meaningKo: '물', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로 (선택)', pos: '조사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '할게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['스이마센 오수지 도 오미스 니 시마스', '스미마센 오스시 토 오니즈 미 지마스', '수이마젠 오스시 토 오미즈 니 시마스'],
      distractorsMeaning: ['오늘 밤은 다 같이 초밥으로 할게요', '저기요, 지금 몇 시인가요?', '이따가 다 같이 얘기할게요'],
    },
    {
      id: 'adv-21',
      level: 'advanced',
      jp: 'まいばん おなじ じかん に あいます',
      jpCompact: 'まいばんおなじじかんにあいます',
      readingKo: '마이반 오나지 지칸 니 아이마스',
      readingParts: [{ text: '마이반 오나지 지칸 니 아이마스', isParticleHa: false }],
      meaningKo: '매일 밤 같은 시간에 만나요',
      toneTag: '존댓말',
      situationTag: '밥 약속',
      nuanceNote: '연인이나 친구, 스터디 모임의 규칙적인 밤 약속을 말할 때 어울려요.',
      acceptedTranscripts: ['まいばんおなじじかんにあいます', '毎晩同じ時間に会います'],
      tokens: [
        { jp: 'まいばん', readingKo: '마이반', meaningKo: '매일 밤', pos: '명사', particleNote: '' },
        { jp: 'おなじ', readingKo: '오나지', meaningKo: '같은', pos: '형용사', particleNote: '' },
        { jp: 'じかん', readingKo: '지칸', meaningKo: '시간', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~에 (시간)', pos: '조사', particleNote: '' },
        { jp: 'あいます', readingKo: '아이마스', meaningKo: '만납니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['나이한 오나시 시칸 니 아이마스', '마이반 아나지 지간 미 아이마스', '마이반 오나지 지칸 니 아미마스'],
      distractorsMeaning: ['매일 밤 일본어로 이야기해요', '이따가 다 같이 얘기할게요', '경기는 다 같이 볼게요'],
    },
    {
      id: 'adv-22',
      level: 'advanced',
      jp: 'まいばん にほんご で はなします',
      jpCompact: 'まいばんにほんごではなします',
      readingKo: '마이반 니혼고 데 하나시마스',
      readingParts: [{ text: '마이반 니혼고 데 하나시마스', isParticleHa: false }],
      meaningKo: '매일 밤 일본어로 이야기해요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '언어 뒤에 붙는 で는 "~로(수단)"라는 뜻이에요. 단어 속 は는 "하"로 읽어요.',
      acceptedTranscripts: ['まいばんにほんごではなします', '毎晩日本語で話します'],
      tokens: [
        { jp: 'まいばん', readingKo: '마이반', meaningKo: '매일 밤', pos: '명사', particleNote: '' },
        { jp: 'にほんご', readingKo: '니혼고', meaningKo: '일본어', pos: '명사', particleNote: '' },
        { jp: 'で', readingKo: '데', meaningKo: '~로 (수단)', pos: '조사', particleNote: '' },
        { jp: 'はなします', readingKo: '하나시마스', meaningKo: '이야기합니다', pos: '표현', particleNote: '단어 속 は는 "하"로 발음' },
      ],
      distractorsReading: ['마이반 니혼고 데 와나시마스', '나이한 니혼코 테 하나시마스', '마이반 미혼고 데 하나지마스'],
      distractorsMeaning: ['매일 밤 같은 시간에 만나요', '일본어는 조금 합니다', '잠깐 쉴게요, 이따가 이야기할게요'],
    },
    {
      id: 'adv-23',
      level: 'advanced',
      jp: 'せんせい は いま ここ に いません',
      jpCompact: 'せんせいはいまここにいません',
      readingKo: '센세이 와 이마 코코 니 이마센',
      readingParts: [
        { text: '센세이 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이마 코코 니 이마센', isParticleHa: false },
      ],
      meaningKo: '선생님은 지금 여기에 안 계세요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '누군가를 찾는 사람에게 자리 비웠음을 공손히 알리는 표준 표현이에요.',
      acceptedTranscripts: ['せんせいはいまここにいません', '先生は今ここにいません'],
      tokens: [
        { jp: 'せんせい', readingKo: '센세이', meaningKo: '선생님', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~에 (위치)', pos: '조사', particleNote: '' },
        { jp: 'いません', readingKo: '이마센', meaningKo: '안 계십니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['센세이 하 이마 코코 니 이마센', '젠세이 와 이나 고고 미 이마젠', '센제이 와 이마 코코 니 이나센'],
      distractorsMeaning: ['선생님은 지금 업무 중이세요', '그는 지금 여기에 없어요', '어머니는 지금 가게에 계세요'],
    },
    {
      id: 'adv-24',
      level: 'advanced',
      jp: 'かれ は いま ここ に いません',
      jpCompact: 'かれはいまここにいません',
      readingKo: '카레 와 이마 코코 니 이마센',
      readingParts: [
        { text: '카레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이마 코코 니 이마센', isParticleHa: false },
      ],
      meaningKo: '그는 지금 여기에 없어요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '사무실이나 모임에서 상대가 아직 안 왔거나 자리를 비웠을 때 써요.',
      acceptedTranscripts: ['かれはいまここにいません', '彼は今ここにいません'],
      tokens: [
        { jp: 'かれ', readingKo: '카레', meaningKo: '그', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~에 (위치)', pos: '조사', particleNote: '' },
        { jp: 'いません', readingKo: '이마센', meaningKo: '없습니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['카레 하 이마 코코 니 이마센', '가레 와 이마 고고 니 이마젠', '카네 와 이나 코코 미 이마센'],
      distractorsMeaning: ['선생님은 지금 여기에 안 계세요', '그는 정말로 좋은 사람이에요', '형은 일본에서 근무 중이에요'],
    },
    {
      id: 'adv-25',
      level: 'advanced',
      jp: 'みんな も ばんごはん に いく',
      jpCompact: 'みんなもばんごはんにいく',
      readingKo: '민나 모 반고한 니 이쿠',
      readingParts: [{ text: '민나 모 반고한 니 이쿠', isParticleHa: false }],
      meaningKo: '다들 저녁 먹으러 갈래?',
      toneTag: '반말/친한 형·친구',
      situationTag: '밥 약속',
      nuanceNote: '끝을 살짝 올리면 단톡방에서 편하게 던지는 저녁 초대 멘트가 돼요.',
      acceptedTranscripts: ['みんなもばんごはんにいく', '皆も晩ご飯に行く', 'みんなも晩ごはんに行く'],
      tokens: [
        { jp: 'みんな', readingKo: '민나', meaningKo: '다들, 모두', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'ばんごはん', readingKo: '반고한', meaningKo: '저녁밥', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'に', readingKo: '니', meaningKo: '~하러', pos: '조사', particleNote: '' },
        { jp: 'いく', readingKo: '이쿠', meaningKo: '갈래?', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['민나 모 반고완 니 이쿠', '미나 무 한고한 미 이구', '닌나 모 반코한 니 이쿠'],
      distractorsMeaning: ['이따가 다 같이 얘기할게요', '오늘 밤은 다 같이 초밥으로 할게요', '어머니랑 가게에 가'],
    },
    {
      id: 'adv-26',
      level: 'advanced',
      jp: 'あとで みんな で はなします',
      jpCompact: 'あとでみんなではなします',
      readingKo: '아토데 민나 데 하나시마스',
      readingParts: [{ text: '아토데 민나 데 하나시마스', isParticleHa: false }],
      meaningKo: '이따가 다 같이 얘기할게요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '모임이나 회의 전에 "이따가 다 같이 얘기해요"라고 자연스럽게 쓰는 표현이에요. 단어 속 は는 "하"로 발음해요.',
      acceptedTranscripts: ['あとでみんなではなします', '後でみんなで話します'],
      tokens: [
        { jp: 'あとで', readingKo: '아토데', meaningKo: '이따가, 나중에', pos: '표현', particleNote: '' },
        { jp: 'みんな', readingKo: '민나', meaningKo: '모두, 다 같이', pos: '명사', particleNote: '' },
        { jp: 'で', readingKo: '데', meaningKo: '~함께', pos: '조사', particleNote: '' },
        { jp: 'はなします', readingKo: '하나시마스', meaningKo: '얘기할게요', pos: '표현', particleNote: '단어 속 は는 "하"로 발음' },
      ],
      distractorsReading: ['아토데 민나 데 와나시마스', '아도테 미나 데 하나지마스', '아토데 닌나 테 하나시나스'],
      distractorsMeaning: ['다들 저녁 먹으러 갈래?', '저기요, 초밥이랑 물로 할게요', '잠깐 쉴게요, 이따가 이야기할게요'],
    },
    {
      id: 'adv-27',
      level: 'advanced',
      jp: 'あまい おかし は すごく ほしい です',
      jpCompact: 'あまいおかしはすごくほしいです',
      readingKo: '아마이 오카시 와 스고쿠 호시이 데스',
      readingParts: [
        { text: '아마이 오카시 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스고쿠 호시이 데스', isParticleHa: false },
      ],
      meaningKo: '달콤한 과자가 정말 갖고 싶어요',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: '오후에 당 떨어지거나 기념품 고를 때 생동감 있게 쓸 수 있는 문장이에요.',
      acceptedTranscripts: ['あまいおかしはすごくほしいです', '甘いお菓子はすごく欲しいです'],
      tokens: [
        { jp: 'あまい', readingKo: '아마이', meaningKo: '달콤한', pos: '형용사', particleNote: '' },
        { jp: 'おかし', readingKo: '오카시', meaningKo: '과자', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는/가', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すごく', readingKo: '스고쿠', meaningKo: '엄청, 정말', pos: '표현', particleNote: '' },
        { jp: 'ほしい', readingKo: '호시이', meaningKo: '갖고 싶다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['아마이 오카시 하 스고쿠 호시이 데스', '아나이 오가지 와 수코구 보시이 데스', '아마이 오카지 와 스고쿠 호지이 테스'],
      distractorsMeaning: ['가게는 저렴해요, 맛도 좋아요', '저기요, 초밥이랑 물로 할게요', '이건 빨강이고 저건 파랑이에요'],
    },
    {
      id: 'adv-28',
      level: 'advanced',
      jp: 'おみせ は やすい です あじ も いい です',
      jpCompact: 'おみせはやすいですあじもいいです',
      readingKo: '오미세 와 야스이 데스 아지 모 이이 데스',
      readingParts: [
        { text: '오미세 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 야스이 데스 아지 모 이이 데스', isParticleHa: false },
      ],
      meaningKo: '가게는 저렴해요, 맛도 좋아요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '가성비 맛집을 친구에게 추천할 때 딱 떨어지는 두 문장 조합이에요.',
      acceptedTranscripts: ['おみせはやすいですあじもいいです', 'お店は安いです味もいいです'],
      tokens: [
        { jp: 'おみせ', readingKo: '오미세', meaningKo: '가게', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'やすい', readingKo: '야스이', meaningKo: '저렴하다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
        { jp: 'あじ', readingKo: '아지', meaningKo: '맛', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오미세 하 야스이 데스 아지 모 이이 데스', '오미제 와 하스이 테스 아시 무 이이 데스', '아미세 와 야수이 데스 아지 모 오이 테스'],
      distractorsMeaning: ['가게에 지금 사람도 많아요', '지금은 사람도 적어요', '실례합니다, 가게 지금 쉬는 날인가요?'],
    },
    {
      id: 'adv-29',
      level: 'advanced',
      jp: 'いま は ひと も すくない です',
      jpCompact: 'いまはひともすくないです',
      readingKo: '이마 와 히토 모 스쿠나이 데스',
      readingParts: [
        { text: '이마 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 히토 모 스쿠나이 데스', isParticleHa: false },
      ],
      meaningKo: '지금은 사람도 적어요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: 'おおい(많다)의 반대말 すくない(적다)! 카페나 관광지 혼잡도를 전할 때 유용해요.',
      acceptedTranscripts: ['いまはひともすくないです', '今は人も少ないです'],
      tokens: [
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ひと', readingKo: '히토', meaningKo: '사람', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'すくない', readingKo: '스쿠나이', meaningKo: '적다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['이마 하 히토 모 스쿠나이 데스', '이나 와 비토 무 수구나이 데스', '이마 와 히도 모 스쿠마이 테스'],
      distractorsMeaning: ['가게에 지금 사람도 많아요', '오늘 밤은 맑아요, 별도 좋아요', '덕분에 정말 안심이에요'],
    },
    {
      id: 'adv-30',
      level: 'advanced',
      jp: 'こんや は はれ です ほし も いい です',
      jpCompact: 'こんやははれですほしもいいです',
      readingKo: '콘야 와 하레 데스 호시 모 이이 데스',
      readingParts: [
        { text: '콘야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 하레 데스 호시 모 이이 데스', isParticleHa: false },
      ],
      meaningKo: '오늘 밤은 맑아요, 별도 좋아요',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: '앞의 조사 は는 "와", 바로 뒤 はれ의 は는 "하"로 연달아 발음을 전환해 보세요!',
      acceptedTranscripts: ['こんやははれですほしもいいです', '今夜は晴れです星もいいです'],
      tokens: [
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'はれ', readingKo: '하레', meaningKo: '맑음', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
        { jp: 'ほし', readingKo: '호시', meaningKo: '별', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['콘야 하 하레 데스 호시 모 이이 데스', '콘야 와 와레 데스 호시 모 이이 데스', '곤야 와 하네 테스 보시 무 이이 데스'],
      distractorsMeaning: ['산은 바람도 선선해요', '안녕하세요, 오늘 밤은 선선하네요', '지금은 사람도 적어요'],
    },
    {
      id: 'adv-31',
      level: 'advanced',
      jp: 'おかげ で ほんと に あんしん です',
      jpCompact: 'おかげでほんとにあんしんです',
      readingKo: '오카게 데 혼토 니 안신 데스',
      readingParts: [{ text: '오카게 데 혼토 니 안신 데스', isParticleHa: false }],
      meaningKo: '덕분에 정말 안심이에요',
      toneTag: '존댓말',
      situationTag: '건강/배려',
      nuanceNote: 'おかげで는 "덕분에"라는 뜻으로 도움 준 상대에게 고마움을 전할 때 최고의 표현이에요.',
      acceptedTranscripts: ['おかげでほんとにあんしんです', 'おかげで本当に安心です', 'お陰で本当に安心です'],
      tokens: [
        { jp: 'おかげ', readingKo: '오카게', meaningKo: '덕분', pos: '명사', particleNote: '' },
        { jp: 'で', readingKo: '데', meaningKo: '~으로, ~에', pos: '조사', particleNote: '' },
        { jp: 'ほんと', readingKo: '혼토', meaningKo: '정말', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~하게', pos: '조사', particleNote: '' },
        { jp: 'あんしん', readingKo: '안신', meaningKo: '안심', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오카케 테 혼도 니 안진 데스', '아가게 데 본토 니 암신 데스', '오카게 데 혼토 미 안신 테스'],
      distractorsMeaning: ['감기인가요? 몸조리 잘하세요', '지금은 사람도 적어요', '말투가 아직 조금 이상한가요?'],
    },
    {
      id: 'adv-32',
      level: 'advanced',
      jp: 'ことば は まだ すこし へん です か',
      jpCompact: 'ことばはまだすこしへんですか',
      readingKo: '코토바 와 마다 스코시 헨 데스 카',
      readingParts: [
        { text: '코토바 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 마다 스코시 헨 데스 카', isParticleHa: false },
      ],
      meaningKo: '말투가 아직 조금 이상한가요?',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '일본어 연습할 때 원어민 친구에게 피드백을 구하기 좋은 문장이에요. へん의 へ는 "헤"!',
      acceptedTranscripts: ['ことばはまだすこしへんですか', '言葉はまだ少し変ですか'],
      tokens: [
        { jp: 'ことば', readingKo: '코토바', meaningKo: '말, 말투', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는/가', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'まだ', readingKo: '마다', meaningKo: '아직', pos: '표현', particleNote: '' },
        { jp: 'すこし', readingKo: '스코시', meaningKo: '조금', pos: '명사', particleNote: '' },
        { jp: 'へん', readingKo: '헨', meaningKo: '이상함, 어색함', pos: '형용사', particleNote: '단어 속 へ는 "헤"로 발음' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['코토바 하 마다 스코시 헨 데스 카', '고도하 와 마타 수코시 엔 데스 가', '코토바 와 마다 스고시 벤 테스 카'],
      distractorsMeaning: ['일본어는 조금 합니다', '덕분에 정말 안심이에요', '일본에 가는 시간은 아직인가요?'],
    },
    {
      id: 'adv-33',
      level: 'advanced',
      jp: 'にほん へ いく じかん は まだ です か',
      jpCompact: 'にほんへいくじかんはまだですか',
      readingKo: '니혼 에 이쿠 지칸 와 마다 데스 카',
      readingParts: [
        { text: '니혼 ', isParticleHa: false },
        { text: '에', isParticleHa: true, label: '조사 へ→에' },
        { text: ' 이쿠 지칸 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 마다 데스 카', isParticleHa: false },
      ],
      meaningKo: '일본에 가는 시간은 아직인가요?',
      toneTag: '존댓말',
      situationTag: '시간 묻기',
      nuanceNote: '한 문장에 조사 へ(에)와 조사 は(와)가 모두 등장하는 핵심 복습 문장이에요!',
      acceptedTranscripts: ['にほんへいくじかんはまだですか', '日本へ行く時間はまだですか'],
      tokens: [
        { jp: 'にほん', readingKo: '니혼', meaningKo: '일본', pos: '명사', particleNote: '' },
        { jp: 'へ', readingKo: '에', meaningKo: '~에 (방향)', pos: '조사', particleNote: '조사 へ는 "에"로 발음' },
        { jp: 'いく', readingKo: '이쿠', meaningKo: '가는', pos: '표현', particleNote: '' },
        { jp: 'じかん', readingKo: '지칸', meaningKo: '시간', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'まだ', readingKo: '마다', meaningKo: '아직', pos: '표현', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['니혼 헤 이쿠 지칸 하 마다 데스 카', '니혼 에 이구 시칸 와 마타 데스 가', '미혼 에 이쿠 지간 와 마다 테스 카'],
      distractorsMeaning: ['형은 일본에서 근무 중이에요', '시간에 맞출 수 있을까요? 아직 일러요', '말투가 아직 조금 이상한가요?'],
    },
    {
      id: 'adv-34',
      level: 'advanced',
      jp: 'あに は にほん で おしごと です',
      jpCompact: 'あにはにほんでおしごとです',
      readingKo: '아니 와 니혼 데 오시고토 데스',
      readingParts: [
        { text: '아니 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 니혼 데 오시고토 데스', isParticleHa: false },
      ],
      meaningKo: '형은 일본에서 근무 중이에요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '일본어에선 "にほん で おしごと です"처럼 명사+です로 "일본에서 근무(업무)예요"를 자연스럽게 말해요. 동사로는 "にほん で はたらいて います"를 써요.',
      acceptedTranscripts: ['あにはにほんでおしごとです', '兄は日本でお仕事です'],
      tokens: [
        { jp: 'あに', readingKo: '아니', meaningKo: '형, 오빠 (내 가족)', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'にほん', readingKo: '니혼', meaningKo: '일본', pos: '명사', particleNote: '' },
        { jp: 'で', readingKo: '데', meaningKo: '~에서', pos: '조사', particleNote: '' },
        { jp: 'おしごと', readingKo: '오시고토', meaningKo: '일, 업무', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['아니 하 니혼 데 오시고토 데스', '아미 와 미혼 테 오지고도 데스', '아니 와 니혼 데 아시고토 테스'],
      distractorsMeaning: ['어머니는 지금 가게에 계세요', '일은 오전에 할게요', '어머니랑 가게에 가'],
    },
    {
      id: 'adv-35',
      level: 'advanced',
      jp: 'はは と おみせ へ いく',
      jpCompact: 'ははとおみせへいく',
      readingKo: '하하 토 오미세 에 이쿠',
      readingParts: [
        { text: '하하 토 오미세 ', isParticleHa: false },
        { text: '에', isParticleHa: true, label: '조사 へ→에' },
        { text: ' 이쿠', isParticleHa: false },
      ],
      meaningKo: '어머니랑 가게에 가',
      toneTag: '반말/친한 형·친구',
      situationTag: '쇼핑',
      nuanceNote: 'はは(하하, 어머니) + と(~랑) + おみせ(가게) + 조사 へ(에)까지 깔끔하게 들어 있어요.',
      acceptedTranscripts: ['ははとおみせへいく', '母とお店へ行く'],
      tokens: [
        { jp: 'はは', readingKo: '하하', meaningKo: '어머니 (우리 엄마)', pos: '명사', particleNote: '명사 は는 "하"로 발음' },
        { jp: 'と', readingKo: '토', meaningKo: '~랑, ~와 함께', pos: '조사', particleNote: '' },
        { jp: 'おみせ', readingKo: '오미세', meaningKo: '가게', pos: '명사', particleNote: '' },
        { jp: 'へ', readingKo: '에', meaningKo: '~에 (방향)', pos: '조사', particleNote: '조사 へ는 "에"로 발음' },
        { jp: 'いく', readingKo: '이쿠', meaningKo: '가다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['와와 토 오미세 헤 이쿠', '하하 도 오미제 에 이구', '바바 토 아미세 에 이쿠'],
      distractorsMeaning: ['어머니는 지금 가게에 계세요', '다들 저녁 먹으러 갈래?', '형은 일본에서 근무 중이에요'],
    },
    {
      id: 'adv-36',
      level: 'advanced',
      jp: 'おしごと は ごぜん に します',
      jpCompact: 'おしごとはごぜんにします',
      readingKo: '오시고토 와 고젠 니 시마스',
      readingParts: [
        { text: '오시고토 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 고젠 니 시마스', isParticleHa: false },
      ],
      meaningKo: '일은 오전에 할게요',
      toneTag: '존댓말',
      situationTag: '시간 묻기',
      nuanceNote: '하루 스케줄을 조율할 때 시간 뒤에 に します를 붙이면 깔끔하게 정해져요.',
      acceptedTranscripts: ['おしごとはごぜんにします', 'お仕事は午前にします'],
      tokens: [
        { jp: 'おしごと', readingKo: '오시고토', meaningKo: '일, 업무', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ごぜん', readingKo: '고젠', meaningKo: '오전', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~에 (결정)', pos: '조사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '할게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오시고토 하 고젠 니 시마스', '오지고도 와 코센 미 지마스', '아시고토 와 고젠 니 시나스'],
      distractorsMeaning: ['오전엔 일이고 오후엔 쉬어요', '형은 일본에서 근무 중이에요', '잠깐 쉴게요, 이따가 이야기할게요'],
    },
    {
      id: 'adv-37',
      level: 'advanced',
      jp: 'すこし やすみます あとで はなします',
      jpCompact: 'すこしやすみますあとではなします',
      readingKo: '스코시 야스미마스 아토데 하나시마스',
      readingParts: [{ text: '스코시 야스미마스 아토데 하나시마스', isParticleHa: false }],
      meaningKo: '조금 쉴게요, 이따가 이야기해요',
      toneTag: '존댓말',
      situationTag: '건강/배려',
      nuanceNote: '피곤할 때 정중하게 양해를 구하며 대화를 이어가는 자연스러운 문장이에요.',
      acceptedTranscripts: ['すこしやすみますあとではなします', '少し休みます後で話します'],
      tokens: [
        { jp: 'すこし', readingKo: '스코시', meaningKo: '조금', pos: '명사', particleNote: '' },
        { jp: 'やすみます', readingKo: '야스미마스', meaningKo: '쉽니다, 쉴게요', pos: '표현', particleNote: '' },
        { jp: 'あとで', readingKo: '아토데', meaningKo: '이따가', pos: '표현', particleNote: '' },
        { jp: 'はなします', readingKo: '하나시마스', meaningKo: '이야기합니다', pos: '표현', particleNote: '단어 속 は는 "하"로 발음' },
      ],
      distractorsReading: ['스코시 야스미마스 아토데 와나시마스', '수코지 하스미마스 아도테 하나시마스', '스고시 야스니마스 아토데 하나지마스'],
      distractorsMeaning: ['일은 오전에 할게요', '이따가 다 같이 얘기할게요', '매일 밤 일본어로 이야기해요'],
    },
    {
      id: 'adv-38',
      level: 'advanced',
      jp: 'これ は あか で あれ は あお です',
      jpCompact: 'これはあかであれはあおです',
      readingKo: '코레 와 아카 데 아레 와 아오 데스',
      readingParts: [
        { text: '코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 아카 데 아레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 아오 데스', isParticleHa: false },
      ],
      meaningKo: '이건 빨강이고 저건 파랑이에요',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: '두 물건의 색을 대조해 설명할 때 조사 は(와) 두 번으로 리듬감 있게 말해요.',
      acceptedTranscripts: ['これはあかであれはあおです', 'これは赤であれは青です'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'あか', readingKo: '아카', meaningKo: '빨강', pos: '명사', particleNote: '' },
        { jp: 'で', readingKo: '데', meaningKo: '~이고', pos: '조사', particleNote: '' },
        { jp: 'あれ', readingKo: '아레', meaningKo: '저것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'あお', readingKo: '아오', meaningKo: '파랑', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 하 아카 데 아레 하 아오 데스', '고레 와 아가 테 아네 와 아오 테스', '코레 와 오카 데 아레 와 아아 데스'],
      distractorsMeaning: ['달콤한 과자가 정말 갖고 싶어요', '가게는 저렴해요, 맛도 좋아요', '실례합니다, 이것은 무엇인가요?'],
    },
    {
      id: 'adv-39',
      level: 'advanced',
      jp: 'しあい は みんな で みます',
      jpCompact: 'しあいはみんなでみます',
      readingKo: '시아이 와 민나 데 미마스',
      readingParts: [
        { text: '시아이 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 민나 데 미마스', isParticleHa: false },
      ],
      meaningKo: '경기는 다 같이 볼게요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'スポーツ나 월드컵 같은 경기를 친구들과 모여 볼 때 쓰는 설레는 말이에요.',
      acceptedTranscripts: ['しあいはみんなでみます', '試合はみんなで見ます', '試合は皆で見ます'],
      tokens: [
        { jp: 'しあい', readingKo: '시아이', meaningKo: '경기, 시합', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'みんな', readingKo: '민나', meaningKo: '모두, 다 같이', pos: '명사', particleNote: '' },
        { jp: 'で', readingKo: '데', meaningKo: '~함께', pos: '조사', particleNote: '' },
        { jp: 'みます', readingKo: '미마스', meaningKo: '봅니다, 볼게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['시아이 하 민나 데 미마스', '지아이 와 미나 테 니마스', '시아이 와 닌나 데 미나스'],
      distractorsMeaning: ['경기는 몇 시인가요? 오후예요', '매일 밤 같은 시간에 만나요', '이따가 다 같이 얘기할게요'],
    },
    {
      id: 'adv-40',
      level: 'advanced',
      jp: 'やま は かぜ も すずしい です',
      jpCompact: 'やまはかぜもすずしいです',
      readingKo: '야마 와 카제 모 스즈시이 데스',
      readingParts: [
        { text: '야마 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 카제 모 스즈시이 데스', isParticleHa: false },
      ],
      meaningKo: '산은 바람도 선선해요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '야외 풍경 문맥이라 かぜ는 "감기"가 아니라 "바람"으로 자연스럽게 해석돼요.',
      acceptedTranscripts: ['やまはかぜもすずしいです', '山は風も涼しいです'],
      tokens: [
        { jp: 'やま', readingKo: '야마', meaningKo: '산', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'かぜ', readingKo: '카제', meaningKo: '바람', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'すずしい', readingKo: '스즈시이', meaningKo: '선선하다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['야마 하 카제 모 스즈시이 데스', '하마 와 카세 무 수즈시이 데스', '야나 와 가제 모 스스지이 테스'],
      distractorsMeaning: ['여기는 바람도 선선해요', '오늘 밤은 맑아요, 별도 좋아요', '한국은 지금 선선해요'],
    },
  ];

  // ==================== 해금 시뮬레이터용 확장 풀 (기본 33자 모드에서는 자동 차단) ====================
  const CORPUS_UNLOCKABLE = [
    {
      id: 'ext-01',
      level: 'beginner',
      jp: 'おはよう',
      jpCompact: 'おはよう',
      readingKo: '오하요우',
      readingParts: [{ text: '오하요우', isParticleHa: false }],
      meaningKo: '안녕 (아침 인사)',
      toneTag: '반말/친한 형·친구',
      situationTag: '일상 대화',
      nuanceNote: 'よ와 う를 해금하면 만날 수 있는 가장 대표적인 아침 인사예요!',
      acceptedTranscripts: ['おはよう', 'お早う'],
      tokens: [{ jp: 'おはよう', readingKo: '오하요우', meaningKo: '안녕 (아침)', pos: '표현', particleNote: '' }],
      distractorsReading: ['오와요우', '아하요우', '오하유'],
      distractorsMeaning: ['잘 자', '고마워', '다녀왔어'],
    },
    {
      id: 'ext-02',
      level: 'beginner',
      jp: 'ありがとう',
      jpCompact: 'ありがとう',
      readingKo: '아리가토우',
      readingParts: [{ text: '아리가토우', isParticleHa: false }],
      meaningKo: '고마워',
      toneTag: '반말/친한 형·친구',
      situationTag: '일상 대화',
      nuanceNote: 'り, が, う를 해금하면 바로 연습할 수 있어요. ございます를 붙이면 존댓말!',
      acceptedTranscripts: ['ありがとう', '有難う'],
      tokens: [{ jp: 'ありがとう', readingKo: '아리가토우', meaningKo: '고마워', pos: '표현', particleNote: '' }],
      distractorsReading: ['아리카토우', '아리나토우', '아라가토우'],
      distractorsMeaning: ['죄송합니다', '잘 부탁해', '다녀왔어'],
    },
    {
      id: 'ext-03',
      level: 'intermediate',
      jp: 'また あした ね',
      jpCompact: 'またあしたね',
      readingKo: '마타 아시타 네',
      readingParts: [{ text: '마타 아시타 네', isParticleHa: false }],
      meaningKo: '내일 또 봐!',
      toneTag: '반말/친한 형·친구',
      situationTag: '일상 대화',
      nuanceNote: '끝의 ね는 상대방과 친근하게 공감·약속을 확인하는 뉘앙스를 더해줘요.',
      acceptedTranscripts: ['またあしたね', 'また明日ね'],
      tokens: [
        { jp: 'また', readingKo: '마타', meaningKo: '또, 다시', pos: '표현', particleNote: '' },
        { jp: 'あした', readingKo: '아시타', meaningKo: '내일', pos: '명사', particleNote: '' },
        { jp: 'ね', readingKo: '네', meaningKo: '~네, ~지 (공감)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['마다 아시다 네', '마타 아지타 메', '나타 아시타 네'],
      distractorsMeaning: ['내일도 만나요', '잘 자', '좋아, 괜찮아'],
    },
    {
      id: 'ext-04',
      level: 'beginner',
      jp: 'いい よ',
      jpCompact: 'いいよ',
      readingKo: '이이 요',
      readingParts: [{ text: '이이 요', isParticleHa: false }],
      meaningKo: '좋아 / 괜찮아',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '끝의 よ는 상대에게 흔쾌히 알려주는 느낌을 더해줘요.',
      acceptedTranscripts: ['いいよ', '良いよ'],
      tokens: [
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다, 괜찮다', pos: '형용사', particleNote: '' },
        { jp: 'よ', readingKo: '요', meaningKo: '~야, ~요 (알림)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['이이 유', '이이 야', '아이 요'],
      distractorsMeaning: ['싫어!', '좋겠다 / 부럽다', '고마워'],
    },
    {
      id: 'ext-05',
      level: 'intermediate',
      jp: 'げんき です か',
      jpCompact: 'げんきですか',
      readingKo: '겐키 데스 카',
      readingParts: [{ text: '겐키 데스 카', isParticleHa: false }],
      meaningKo: '잘 지내세요?',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: 'き만 해금하면 바로 배울 수 있는 대표적인 안부 인사예요.',
      acceptedTranscripts: ['げんきですか', '元気ですか'],
      tokens: [
        { jp: 'げんき', readingKo: '겐키', meaningKo: '건강함, 기운', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['켄키 데스 카', '겐기 데스 가', '젠키 테스 카'],
      distractorsMeaning: ['정말 좋아해요', '즐거워요', '잘 부탁해요'],
    },
    {
      id: 'ext-06',
      level: 'beginner',
      jp: 'だいすき です',
      jpCompact: 'だいすきです',
      readingKo: '다이스키 데스',
      readingParts: [{ text: '다이스키 데스', isParticleHa: false }],
      meaningKo: '정말 좋아해요',
      toneTag: '존댓말',
      situationTag: '감정/반응',
      nuanceNote: 'すき(좋아함) 앞에 だい(크게)가 붙어서 아주 좋아하는 마음을 표현해요.',
      acceptedTranscripts: ['だいすきです', '大好きです'],
      tokens: [
        { jp: 'だいすき', readingKo: '다이스키', meaningKo: '매우 좋아함', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['타이스키 데스', '다이지키 데스', '다이스기 테스'],
      distractorsMeaning: ['잘 지내세요?', '즐거워요', '고마워'],
    },
    {
      id: 'ext-07',
      level: 'beginner',
      jp: 'ただいま',
      jpCompact: 'ただいま',
      readingKo: '타다이마',
      readingParts: [{ text: '타다이마', isParticleHa: false }],
      meaningKo: '다녀왔습니다',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '집에 돌아왔을 때 현관에서 외치는 따뜻한 귀가 인사예요.',
      acceptedTranscripts: ['ただいま', '只今'],
      tokens: [{ jp: 'ただいま', readingKo: '타다이마', meaningKo: '다녀왔어/왔습니다', pos: '표현', particleNote: '' }],
      distractorsReading: ['다다이마', '타타이마', '타다이나'],
      distractorsMeaning: ['안녕 (아침 인사)', '수고하셨습니다', '잘 부탁해'],
    },
    {
      id: 'ext-08',
      level: 'beginner',
      jp: 'よろしく',
      jpCompact: 'よろしく',
      readingKo: '요로시쿠',
      readingParts: [{ text: '요로시쿠', isParticleHa: false }],
      meaningKo: '잘 부탁해',
      toneTag: '반말/친한 형·친구',
      situationTag: '일상 대화',
      nuanceNote: '처음 인사할 때나 부탁을 마친 뒤에 친근하게 덧붙여요.',
      acceptedTranscripts: ['よろしく', '宜しく'],
      tokens: [{ jp: 'よろしく', readingKo: '요로시쿠', meaningKo: '잘 부탁해', pos: '표현', particleNote: '' }],
      distractorsReading: ['유로시쿠', '요루시쿠', '요로지쿠'],
      distractorsMeaning: ['고마워', '다녀왔습니다', '안녕 (아침 인사)'],
    },
    {
      id: 'ext-09',
      level: 'intermediate',
      jp: 'おねがい します',
      jpCompact: 'おねがいします',
      readingKo: '오네가이 시마스',
      readingParts: [{ text: '오네가이 시마스', isParticleHa: false }],
      meaningKo: '부탁드립니다',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '주문 끝이나 요청할 때 붙이면 훨씬 정중하고 자연스럽게 들려요.',
      acceptedTranscripts: ['おねがいします', 'お願いします'],
      tokens: [
        { jp: 'おねがい', readingKo: '오네가이', meaningKo: '부탁', pos: '명사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '합니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오메가이 시마스', '오네카이 지마스', '아네가이 시마스'],
      distractorsMeaning: ['물 주세요', '이거 얼마인가요?', '수고하셨습니다'],
    },
    {
      id: 'ext-10',
      level: 'beginner',
      jp: 'おつかれさま',
      jpCompact: 'おつかれさま',
      readingKo: '오츠카레사마',
      readingParts: [{ text: '오츠카레사마', isParticleHa: false }],
      meaningKo: '수고하셨어요',
      toneTag: '중립/공통',
      situationTag: '안부',
      nuanceNote: '일이나 공부를 마친 상대에게 건네는 일본식 대표 격려 인사예요.',
      acceptedTranscripts: ['おつかれさま', 'お疲れ様'],
      tokens: [{ jp: 'おつかれさま', readingKo: '오츠카레사마', meaningKo: '수고하셨어요', pos: '표현', particleNote: '' }],
      distractorsReading: ['오스카레사마', '오츠가레사마', '오츠카네사마'],
      distractorsMeaning: ['부탁드립니다', '다녀왔습니다', '안녕 (아침 인사)'],
    },
    {
      id: 'ext-11',
      level: 'advanced',
      jp: 'わたし は かんこくじん です',
      jpCompact: 'わたしはかんこくじんです',
      readingKo: '와타시 와 칸코쿠진 데스',
      readingParts: [
        { text: '와타시 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 칸코쿠진 데스', isParticleHa: false },
      ],
      meaningKo: '저는 한국인입니다',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '자기소개 1순위 문장! わ(와)와 조사 は(와)가 같은 발음으로 만나요.',
      acceptedTranscripts: ['わたしはかんこくじんです', '私は韓国人です'],
      tokens: [
        { jp: 'わたし', readingKo: '와타시', meaningKo: '저, 나', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'かんこくじん', readingKo: '칸코쿠진', meaningKo: '한국인', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['와다지 하 칸코쿠진 데스', '하타시 와 간코쿠신 데스', '와타시 하 칸고쿠진 테스'],
      distractorsMeaning: ['이거 얼마인가요?', '물 주세요', '내일도 만나요'],
    },
    {
      id: 'ext-12',
      level: 'intermediate',
      jp: 'たのしい です',
      jpCompact: 'たのしいです',
      readingKo: '타노시이 데스',
      readingParts: [{ text: '타노시이 데스', isParticleHa: false }],
      meaningKo: '즐거워요',
      toneTag: '존댓말',
      situationTag: '감정/반응',
      nuanceNote: '여행이나 모임, 공부가 재미있을 때 기분 좋게 말해 보세요.',
      acceptedTranscripts: ['たのしいです', '楽しいです'],
      tokens: [
        { jp: 'たのしい', readingKo: '타노시이', meaningKo: '즐겁다, 재미있다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~예요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['다노시이 데스', '타모시이 데스', '타노지이 테스'],
      distractorsMeaning: ['잘 지내세요?', '정말 좋아해요', '내일 또 봐!'],
    },
    {
      id: 'ext-13',
      level: 'intermediate',
      jp: 'あした も あいます',
      jpCompact: 'あしたもあいます',
      readingKo: '아시타 모 아이마스',
      readingParts: [{ text: '아시타 모 아이마스', isParticleHa: false }],
      meaningKo: '내일도 만나요',
      toneTag: '존댓말',
      situationTag: '밥 약속',
      nuanceNote: 'た만 해금하면 내일 약속 문장을 자유롭게 만들 수 있어요!',
      acceptedTranscripts: ['あしたもあいます', '明日も会います'],
      tokens: [
        { jp: 'あした', readingKo: '아시타', meaningKo: '내일', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'あいます', readingKo: '아이마스', meaningKo: '만납니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['아시다 무 아이마스', '아지타 모 아미마스', '아시타 모 아유마스'],
      distractorsMeaning: ['내일 또 봐!', '이거 얼마인가요?', '즐거워요'],
    },
    {
      id: 'ext-14',
      level: 'advanced',
      jp: 'これ は いくら です か',
      jpCompact: 'これはいくらですか',
      readingKo: '코레 와 이쿠라 데스 카',
      readingParts: [
        { text: '코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이쿠라 데스 카', isParticleHa: false },
      ],
      meaningKo: '이거 얼마인가요?',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: 'ら 한 글자만 해금해도 일본 쇼핑 필수 문장을 쓸 수 있어요!',
      acceptedTranscripts: ['これはいくらですか', 'これは幾らですか'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いくら', readingKo: '이쿠라', meaningKo: '얼마', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['코레 하 이쿠라 데스 카', '고레 와 이구라 데스 카', '코레 와 이쿠나 테스 가'],
      distractorsMeaning: ['물 주세요', '저는 한국인입니다', '부탁드립니다'],
    },
    {
      id: 'ext-15',
      level: 'advanced',
      jp: 'おみず を ください',
      jpCompact: 'おみずをください',
      readingKo: '오미즈 오 쿠다사이',
      readingParts: [
        { text: '오미즈 ', isParticleHa: false },
        { text: '오', isParticleHa: true, label: '조사 を→오' },
        { text: ' 쿠다사이', isParticleHa: false },
      ],
      meaningKo: '물 주세요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '목적격 조사 を는 "워"가 아니라 "오"로 읽어요!',
      acceptedTranscripts: ['おみずをください', 'お水をください'],
      tokens: [
        { jp: 'おみず', readingKo: '오미즈', meaningKo: '물', pos: '명사', particleNote: '' },
        { jp: 'を', readingKo: '오', meaningKo: '~을/를', pos: '조사', particleNote: '조사 を는 "오"로 발음' },
        { jp: 'ください', readingKo: '쿠다사이', meaningKo: '주세요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오미즈 워 쿠다사이', '오미스 오 구다사이', '오미즈 오 쿠타자이'],
      distractorsMeaning: ['이거 얼마인가요?', '저는 한국인입니다', '부탁드립니다'],
    },
    // ==================== 31자 개별 단독 해금 보장 문장 (기본 33자 + 해당 1자) ====================
    // --- う ---
    {
      id: 'ext-u-01',
      level: 'beginner',
      jp: 'うみ',
      jpCompact: 'うみ',
      readingKo: '우미',
      readingParts: [{ text: '우미', isParticleHa: false }],
      meaningKo: '바다',
      toneTag: '중립/공통',
      situationTag: '장소/이동',
      nuanceNote: 'う 한 글자만 해금해도 만날 수 있는 가장 기본적인 자연 단어예요.',
      acceptedTranscripts: ['うみ', '海'],
      tokens: [{ jp: 'うみ', readingKo: '우미', meaningKo: '바다', pos: '명사', particleNote: '' }],
      distractorsReading: ['오미', '우니', '아미'],
      distractorsMeaning: ['이름', '물', '하늘'],
    },
    {
      id: 'ext-u-02',
      level: 'intermediate',
      jp: 'もう いい です',
      jpCompact: 'もういいです',
      readingKo: '모우 이이 데스',
      readingParts: [{ text: '모우 이이 데스', isParticleHa: false }],
      meaningKo: '이제 괜찮아요 / 충분해요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'もう는 "이제, 벌써"라는 뜻. もう いい는 부드럽게 거절하거나 충분하다고 할 때 써요.',
      acceptedTranscripts: ['もういいです', 'もう良いです'],
      tokens: [
        { jp: 'もう', readingKo: '모우', meaningKo: '이제, 벌써', pos: '표현', particleNote: '' },
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다, 괜찮다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['모 이이 데스', '무우 이이 데스', '모우 이 데스'],
      distractorsMeaning: ['정말인가요?', '이걸로 할게요', '아직 일러요'],
    },
    {
      id: 'ext-u-03',
      level: 'advanced',
      jp: 'ほんとう です か',
      jpCompact: 'ほんとうですか',
      readingKo: '혼토우 데스 카',
      readingParts: [{ text: '혼토우 데스 카', isParticleHa: false }],
      meaningKo: '정말인가요?',
      toneTag: '존댓말',
      situationTag: '감정/반응',
      nuanceNote: 'ほんとに보다 정중하게 놀라움이나 확인을 표현할 때 쓰는 필수 리액션이에요.',
      acceptedTranscripts: ['ほんとうですか', '本当ですか'],
      tokens: [
        { jp: 'ほんとう', readingKo: '혼토우', meaningKo: '정말, 사실', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['혼토 데스 카', '혼도오 데스 가', '본토우 테스 카'],
      distractorsMeaning: ['이제 괜찮아요 / 충분해요', '괜찮나요?', '이름이 뭐예요?'],
    },
    // --- え ---
    {
      id: 'ext-u-04',
      level: 'beginner',
      jp: 'なまえ',
      jpCompact: 'なまえ',
      readingKo: '나마에',
      readingParts: [{ text: '나마에', isParticleHa: false }],
      meaningKo: '이름',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: 'お를 붙여 おなまえ라고 하면 훨씬 부드럽고 정중하게 들려요.',
      acceptedTranscripts: ['なまえ', '名前'],
      tokens: [{ jp: 'なまえ', readingKo: '나마에', meaningKo: '이름', pos: '명사', particleNote: '' }],
      distractorsReading: ['나마헤', '나마네', '마마에'],
      distractorsMeaning: ['바다', '집', '가게'],
    },
    {
      id: 'ext-u-05',
      level: 'intermediate',
      jp: 'なまえ は なん です か',
      jpCompact: 'なまえはなんですか',
      readingKo: '나마에 와 난 데스 카',
      readingParts: [
        { text: '나마에 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 난 데스 카', isParticleHa: false },
      ],
      meaningKo: '이름이 뭐예요?',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '자기소개나 첫 만남에서 바로 쓸 수 있는 문장이에요. 조사 は는 "와"로 읽어요.',
      acceptedTranscripts: ['なまえはなんですか', '名前は何ですか'],
      tokens: [
        { jp: 'なまえ', readingKo: '나마에', meaningKo: '이름', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'なん', readingKo: '난', meaningKo: '무엇', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['나마에 하 난 데스 카', '나마헤 와 난 데스 카', '나마에 와 남 테스 가'],
      distractorsMeaning: ['지금은 집에 있어요', '이것은 무엇인가요?', '지금 몇 시인가요?'],
    },
    {
      id: 'ext-u-06',
      level: 'advanced',
      jp: 'いま は いえ に います',
      jpCompact: 'いまはいえにいます',
      readingKo: '이마 와 이에 니 이마스',
      readingParts: [
        { text: '이마 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이에 니 이마스', isParticleHa: false },
      ],
      meaningKo: '지금은 집에 있어요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: 'いえ(집)의 え는 "에", 앞의 조사 は는 "와"로 또렷하게 구분해 읽어 보세요.',
      acceptedTranscripts: ['いまはいえにいます', '今は家にいます'],
      tokens: [
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いえ', readingKo: '이에', meaningKo: '집', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~에 (위치)', pos: '조사', particleNote: '' },
        { jp: 'います', readingKo: '이마스', meaningKo: '있습니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['이마 하 이에 니 이마스', '이마 와 이헤 니 이마스', '이나 와 이에 미 이마스'],
      distractorsMeaning: ['이름은 무엇인가요?', '어머니는 지금 가게에 계세요', '아무도 없어요'],
    },
    // --- き --- (ext-06 beg, ext-05 int 이미 있음)
    {
      id: 'ext-u-07',
      level: 'advanced',
      jp: 'こんや おみせ へ いきます',
      jpCompact: 'こんやおみせへいきます',
      readingKo: '콘야 오미세 에 이키마스',
      readingParts: [
        { text: '콘야 오미세 ', isParticleHa: false },
        { text: '에', isParticleHa: true, label: '조사 へ→에' },
        { text: ' 이키마스', isParticleHa: false },
      ],
      meaningKo: '오늘 밤 가게에 갈게요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '방향 조사 へ는 "헤"가 아니라 "에"로 읽고, いきます의 き는 "키"로 발음해요.',
      acceptedTranscripts: ['こんやおみせへいきます', '今夜お店へ行きます'],
      tokens: [
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'おみせ', readingKo: '오미세', meaningKo: '가게', pos: '명사', particleNote: '' },
        { jp: 'へ', readingKo: '에', meaningKo: '~에 (방향)', pos: '조사', particleNote: '조사 へ는 "에"로 발음' },
        { jp: 'いきます', readingKo: '이키마스', meaningKo: '갑니다, 갈게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['콘야 오미세 헤 이키마스', '콘야 오미세 에 이기마스', '곤야 오미제 에 이치마스'],
      distractorsMeaning: ['잘 지내세요?', '정말 좋아해요', '가게에 지금 사람도 많아요'],
    },
    // --- け ---
    {
      id: 'ext-u-08',
      level: 'beginner',
      jp: 'しけん',
      jpCompact: 'しけん',
      readingKo: '시켄',
      readingParts: [{ text: '시켄', isParticleHa: false }],
      meaningKo: '시험',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '한국어 "시험"과 어감이 비슷해서 け만 외워도 금방 기억할 수 있어요.',
      acceptedTranscripts: ['しけん', '試験'],
      tokens: [{ jp: 'しけん', readingKo: '시켄', meaningKo: '시험', pos: '명사', particleNote: '' }],
      distractorsReading: ['지켄', '시겐', '시센'],
      distractorsMeaning: ['문제', '일 / 업무', '시간'],
    },
    {
      id: 'ext-u-09',
      level: 'intermediate',
      jp: 'これ だけ です',
      jpCompact: 'これだけです',
      readingKo: '코레 다케 데스',
      readingParts: [{ text: '코레 다케 데스', isParticleHa: false }],
      meaningKo: '이것뿐이에요 / 이것만요',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: '가게 계산대에서 "이것만 주세요" 할 때 정말 자주 쓰는 실전 표현이에요.',
      acceptedTranscripts: ['これだけです'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'だけ', readingKo: '다케', meaningKo: '~만, ~뿐', pos: '조사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 타케 데스', '고레 다게 데스', '코레 다세 데스'],
      distractorsMeaning: ['시험은 오후예요', '이걸로 할게요', '이거 저렴해요'],
    },
    {
      id: 'ext-u-10',
      level: 'advanced',
      jp: 'しけん は ごご です',
      jpCompact: 'しけんはごごです',
      readingKo: '시켄 와 고고 데스',
      readingParts: [
        { text: '시켄 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 고고 데스', isParticleHa: false },
      ],
      meaningKo: '시험은 오후예요',
      toneTag: '존댓말',
      situationTag: '시간 묻기',
      nuanceNote: '일정을 알려줄 때 명사 + は + 시간 + です 패턴으로 깔끔하게 말해요.',
      acceptedTranscripts: ['しけんはごごです', '試験は午後です'],
      tokens: [
        { jp: 'しけん', readingKo: '시켄', meaningKo: '시험', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ごご', readingKo: '고고', meaningKo: '오후', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['시켄 하 고고 데스', '시겐 와 코코 데스', '지켄 와 고고 테스'],
      distractorsMeaning: ['이것뿐이에요', '경기는 몇 시인가요? 오후예요', '오전엔 일이고 오후엔 쉬어요'],
    },
    // --- さ ---
    {
      id: 'ext-u-11',
      level: 'beginner',
      jp: 'やさしい',
      jpCompact: 'やさしい',
      readingKo: '야사시이',
      readingParts: [{ text: '야사시이', isParticleHa: false }],
      meaningKo: '다정하다 / 상냥하다',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: '사람 성격이 친절하고 따뜻할 때 쓰는 칭찬 단어예요. "쉽다"는 뜻도 있어요.',
      acceptedTranscripts: ['やさしい', '優しい'],
      tokens: [{ jp: 'やさしい', readingKo: '야사시이', meaningKo: '다정하다, 친절하다', pos: '형용사', particleNote: '' }],
      distractorsReading: ['야스이', '야자시이', '하사시이'],
      distractorsMeaning: ['싸다 / 저렴하다', '맛있다', '부끄럽다'],
    },
    {
      id: 'ext-u-12',
      level: 'intermediate',
      jp: 'これ ください',
      jpCompact: 'これください',
      readingKo: '코레 쿠다사이',
      readingParts: [{ text: '코레 쿠다사이', isParticleHa: false }],
      meaningKo: '이거 주세요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '여행 일본어 1순위! 메뉴를 손가락으로 가리키며 말하면 어디서든 통해요.',
      acceptedTranscripts: ['これください', 'これ下さい'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'ください', readingKo: '쿠다사이', meaningKo: '주세요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 구다사이', '고레 쿠타사이', '코레 쿠다자이'],
      distractorsMeaning: ['이것뿐이에요', '이거 맛있어요', '다정하다'],
    },
    {
      id: 'ext-u-13',
      level: 'advanced',
      jp: 'かれ は すごく やさしい ひと です',
      jpCompact: 'かれはすごくやさしいひとです',
      readingKo: '카레 와 스고쿠 야사시이 히토 데스',
      readingParts: [
        { text: '카레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스고쿠 야사시이 히토 데스', isParticleHa: false },
      ],
      meaningKo: '그는 엄청 다정한 사람이에요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'すごく는 형용사를 자연스럽게 강조하는 "엄청/되게"예요.',
      acceptedTranscripts: ['かれはすごくやさしいひとです', '彼はすごく優しい人です'],
      tokens: [
        { jp: 'かれ', readingKo: '카레', meaningKo: '그', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すごく', readingKo: '스고쿠', meaningKo: '엄청, 매우', pos: '표현', particleNote: '' },
        { jp: 'やさしい', readingKo: '야사시이', meaningKo: '다정하다', pos: '형용사', particleNote: '' },
        { jp: 'ひと', readingKo: '히토', meaningKo: '사람', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['카레 하 스고쿠 야사시이 히토 데스', '가레 와 수고구 야자시이 비토 데스', '카레 와 스코쿠 야스이 히토 테스'],
      distractorsMeaning: ['그는 정말로 좋은 사람이에요', '이것 주세요', '어머니는 지금 가게에 계세요'],
    },
    // --- そ ---
    {
      id: 'ext-u-14',
      level: 'beginner',
      jp: 'おそい',
      jpCompact: 'おそい',
      readingKo: '오소이',
      readingParts: [{ text: '오소이', isParticleHa: false }],
      meaningKo: '늦다 / 느리다',
      toneTag: '반말/친한 형·친구',
      situationTag: '시간 묻기',
      nuanceNote: '약속 시간에 늦었거나 밤 시간이 늦었을 때 두루 쓰는 단어예요.',
      acceptedTranscripts: ['おそい', '遅い'],
      tokens: [{ jp: 'おそい', readingKo: '오소이', meaningKo: '늦다, 느리다', pos: '형용사', particleNote: '' }],
      distractorsReading: ['오ぞ이', '아소이', '오시이'],
      distractorsMeaning: ['빠르다 / 이르다', '많다', '맛있다'],
    },
    {
      id: 'ext-u-15',
      level: 'intermediate',
      jp: 'それ は いい です',
      jpCompact: 'それはいいです',
      readingKo: '소레 와 이이 데스',
      readingParts: [
        { text: '소레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이이 데스', isParticleHa: false },
      ],
      meaningKo: '그거 좋네요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '상대의 아이디어나 추천에 공감하며 맞장구칠 때 딱 좋은 말이에요.',
      acceptedTranscripts: ['それはいいです', 'それは良いです'],
      tokens: [
        { jp: 'それ', readingKo: '소레', meaningKo: '그것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~네요/입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['소레 하 이이 데스', '조레 와 이이 테스', '코레 와 이이 데스'],
      distractorsMeaning: ['이거 맛있어요', '오늘 밤은 조금 늦어요', '늦다 / 느리다'],
    },
    {
      id: 'ext-u-16',
      level: 'advanced',
      jp: 'こんや は すこし おそい です',
      jpCompact: 'こんやはすこしおそいです',
      readingKo: '콘야 와 스코시 오소이 데스',
      readingParts: [
        { text: '콘야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스코시 오소이 데스', isParticleHa: false },
      ],
      meaningKo: '오늘 밤은 조금 늦어요',
      toneTag: '존댓말',
      situationTag: '시간 묻기',
      nuanceNote: '퇴근이나 귀가가 늦어질 때 가족·지인에게 미리 알리는 실용 문장이에요.',
      acceptedTranscripts: ['こんやはすこしおそいです', '今夜は少し遅いです'],
      tokens: [
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すこし', readingKo: '스코시', meaningKo: '조금', pos: '명사', particleNote: '' },
        { jp: 'おそい', readingKo: '오소이', meaningKo: '늦다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['콘야 하 스코시 오소이 데스', '곤야 와 수코시 오조이 데스', '콘야 와 스고시 오시이 테스'],
      distractorsMeaning: ['그거 좋네요', '지금은 아직 일러요', '오늘 밤은 전골로 할게요'],
    },
    // --- た --- (ext-07 beg, ext-13 int 이미 있음)
    {
      id: 'ext-u-17',
      level: 'advanced',
      jp: 'あした は やすみ です',
      jpCompact: 'あしたはやすみです',
      readingKo: '아시타 와 야스미 데스',
      readingParts: [
        { text: '아시타 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 야스미 데스', isParticleHa: false },
      ],
      meaningKo: '내일은 쉬는 날이에요',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: '주말이나 휴가 전날 가장 기분 좋게 말할 수 있는 표현이에요.',
      acceptedTranscripts: ['あしたはやすみです', '明日は休みです'],
      tokens: [
        { jp: 'あした', readingKo: '아시타', meaningKo: '내일', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'やすみ', readingKo: '야스미', meaningKo: '휴무, 쉬는 날', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['아시타 하 야스미 데스', '아시다 와 하스미 데스', '아지타 와 야수미 테스'],
      distractorsMeaning: ['내일도 만나요', '다녀왔습니다', '오전엔 일이고 오후엔 쉬어요'],
    },
    // --- ち ---
    {
      id: 'ext-u-18',
      level: 'beginner',
      jp: 'こんにちは',
      jpCompact: 'こんにちは',
      readingKo: '콘니치와',
      readingParts: [
        { text: '콘니치', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
      ],
      meaningKo: '안녕하세요 (낮 인사)',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: 'ち 한 글자만 해금해도 일본어 대표 낮 인사를 쓸 수 있어요! 끝의 は는 "와"로 읽어요.',
      acceptedTranscripts: ['こんにちは', '今日は'],
      tokens: [
        { jp: 'こんにちは', readingKo: '콘니치와', meaningKo: '안녕하세요 (낮)', pos: '표현', particleNote: '끝 글자 は는 조사로 "와" 발음' },
      ],
      distractorsReading: ['콘니치하', '콘미치와', '곤니지하'],
      distractorsMeaning: ['안녕하세요 (저녁 인사)', '잘 자', '죄송합니다'],
    },
    {
      id: 'ext-u-19',
      level: 'intermediate',
      jp: 'まいにち にほんご はなします',
      jpCompact: 'まいにちにほんごはなします',
      readingKo: '마이니치 니혼고 하나시마스',
      readingParts: [{ text: '마이니치 니혼고 하나시마스', isParticleHa: false }],
      meaningKo: '매일 일본어로 이야기해요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'まいにち(매일)는 공부·운동 습관을 말할 때 정말 자주 등장해요. 여기 は는 "하" 발음!',
      acceptedTranscripts: ['まいにちにほんごはなします', '毎日日本語話します'],
      tokens: [
        { jp: 'まいにち', readingKo: '마이니치', meaningKo: '매일', pos: '명사', particleNote: '' },
        { jp: 'にほんご', readingKo: '니혼고', meaningKo: '일본어', pos: '명사', particleNote: '' },
        { jp: 'はなします', readingKo: '하나시마스', meaningKo: '이야기합니다', pos: '표현', particleNote: '단어 속 は는 "하"로 발음' },
      ],
      distractorsReading: ['마이니치 니혼고 와나시마스', '나이니지 니혼고 하나시마스', '마이니시 니혼코 하나지마스'],
      distractorsMeaning: ['안녕하세요, 지금 한가하세요?', '일본어는 조금 합니다', '그는 일본어도 해요'],
    },
    {
      id: 'ext-u-20',
      level: 'advanced',
      jp: 'こんにちは いま ひま です か',
      jpCompact: 'こんにちはいまひまですか',
      readingKo: '콘니치와 이마 히마 데스 카',
      readingParts: [
        { text: '콘니치', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이마 히마 데스 카', isParticleHa: false },
      ],
      meaningKo: '안녕하세요, 지금 한가하세요?',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: '낮에 지인에게 안부를 묻고 약속을 잡을 때 자연스럽게 이어지는 말이에요.',
      acceptedTranscripts: ['こんにちはいまひまですか', 'こんにちは今暇ですか'],
      tokens: [
        { jp: 'こんにちは', readingKo: '콘니치와', meaningKo: '안녕하세요 (낮)', pos: '표현', particleNote: '끝 글자 は는 조사로 "와" 발음' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'ひま', readingKo: '히마', meaningKo: '한가함', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['콘니치하 이마 히마 데스 카', '콘니치와 이마 비마 데스 가', '곤니지와 이나 히마 테스 카'],
      distractorsMeaning: ['매일 일본어로 이야기해요', '안녕하세요, 지금 식사 시간이에요?', '지금은 한가해요'],
    },
    // --- つ ---
    {
      id: 'ext-u-21',
      level: 'beginner',
      jp: 'あつい',
      jpCompact: 'あつい',
      readingKo: '아츠이',
      readingParts: [{ text: '아츠이', isParticleHa: false }],
      meaningKo: '덥다 / 뜨겁다',
      toneTag: '반말/친한 형·친구',
      situationTag: '안부',
      nuanceNote: '여름 날씨(덥다)와 음식·물(뜨겁다) 모두 あつい로 말해요.',
      acceptedTranscripts: ['あつい', '暑い', '熱い'],
      tokens: [{ jp: 'あつい', readingKo: '아츠이', meaningKo: '덥다, 뜨겁다', pos: '형용사', particleNote: '' }],
      distractorsReading: ['아스이', '아지이', '하츠이'],
      distractorsMeaning: ['시원하다 / 선선하다', '맛있다', '싸다 / 저렴하다'],
    },
    {
      id: 'ext-u-22',
      level: 'intermediate',
      jp: 'いま は すごく あつい です',
      jpCompact: 'いまはすごくあついです',
      readingKo: '이마 와 스고쿠 아츠이 데스',
      readingParts: [
        { text: '이마 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스고쿠 아츠이 데스', isParticleHa: false },
      ],
      meaningKo: '지금은 엄청 더워요',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: '한여름 스몰토크 필수 문장! 조사 は는 "와"로 발음해요.',
      acceptedTranscripts: ['いまはすごくあついです', '今はすごく暑いです'],
      tokens: [
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すごく', readingKo: '스고쿠', meaningKo: '엄청, 매우', pos: '표현', particleNote: '' },
        { jp: 'あつい', readingKo: '아츠이', meaningKo: '덥다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['이마 하 스고쿠 아츠이 데스', '이마 와 스고쿠 아스이 데스', '이나 와 수코구 아츠이 테스'],
      distractorsMeaning: ['실례합니다, 질문 있어요', '한국은 지금 선선해요', '여기는 조용해요'],
    },
    {
      id: 'ext-u-23',
      level: 'advanced',
      jp: 'すみません しつもん です',
      jpCompact: 'すみませんしつもんです',
      readingKo: '스미마센 시츠몬 데스',
      readingParts: [{ text: '스미마센 시츠몬 데스', isParticleHa: false }],
      meaningKo: '실례합니다, 질문이 있어요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '수업 중이나 가게 직원에게 궁금한 걸 물어보기 전에 자연스럽게 꺼내는 말이에요.',
      acceptedTranscripts: ['すみませんしつもんです', 'すみません質問です'],
      tokens: [
        { jp: 'すみません', readingKo: '스미마센', meaningKo: '실례합니다', pos: '표현', particleNote: '' },
        { jp: 'しつもん', readingKo: '시츠몬', meaningKo: '질문', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['스미마센 시스몬 데스', '수미마젠 지츠몬 데스', '스미마센 시츠문 테스'],
      distractorsMeaning: ['지금은 엄청 더워요', '실례합니다, 이것은 무엇인가요?', '전혀 문제없습니다'],
    },
    // --- て ---
    {
      id: 'ext-u-24',
      level: 'beginner',
      jp: 'みせて',
      jpCompact: 'みせて',
      readingKo: '미세테',
      readingParts: [{ text: '미세테', isParticleHa: false }],
      meaningKo: '보여줘',
      toneTag: '반말/친한 형·친구',
      situationTag: '일상 대화',
      nuanceNote: '사진이나 물건을 궁금해하며 "좀 보여줘!" 할 때 바로 써먹는 한마디예요.',
      acceptedTranscripts: ['みせて', '見せて'],
      tokens: [{ jp: 'みせて', readingKo: '미세테', meaningKo: '보여줘', pos: '표현', particleNote: '' }],
      distractorsReading: ['미제테', '미세데', '니세테'],
      distractorsMeaning: ['가게', '잘 자', '진짜로?'],
    },
    {
      id: 'ext-u-25',
      level: 'intermediate',
      jp: 'これ は とても おいしい です',
      jpCompact: 'これはとてもおいしいです',
      readingKo: '코레 와 토테모 오이시이 데스',
      readingParts: [
        { text: '코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 토테모 오이시이 데스', isParticleHa: false },
      ],
      meaningKo: '이거 정말 맛있어요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: 'とても(매우, 정말)는 すごく보다 조금 더 정중하고 깔끔한 강조 표현이에요.',
      acceptedTranscripts: ['これはとてもおいしいです', 'これはとても美味しいです'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'とても', readingKo: '토테모', meaningKo: '매우, 정말', pos: '표현', particleNote: '' },
        { jp: 'おいしい', readingKo: '오이시이', meaningKo: '맛있다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 하 토테모 오이시이 데스', '코레 와 도데모 오이시이 데스', '고레 와 토테무 오이지이 데스'],
      distractorsMeaning: ['이건 정말 중요해요', '보여줘', '이거 저렴해요'],
    },
    {
      id: 'ext-u-26',
      level: 'advanced',
      jp: 'これ は とても だいじ です',
      jpCompact: 'これはとてもだいじです',
      readingKo: '코레 와 토테모 다이지 데스',
      readingParts: [
        { text: '코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 토테모 다이지 데스', isParticleHa: false },
      ],
      meaningKo: '이거 정말 중요해요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'おだいじに(몸조리 잘하세요)의 だいじ가 단독으로 쓰이면 "중요함/소중함"이란 뜻이에요.',
      acceptedTranscripts: ['これはとてもだいじです', 'これはとても大事です'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'とても', readingKo: '토테모', meaningKo: '매우, 정말', pos: '표현', particleNote: '' },
        { jp: 'だいじ', readingKo: '다이지', meaningKo: '중요함, 소중함', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 하 토테모 다이지 데스', '코레 와 토데모 타이지 데스', '고레 와 도테모 다이시 테스'],
      distractorsMeaning: ['이거 정말 맛있어요', '몸조리 잘하세요', '전혀 문제없습니다'],
    },
    // --- ぬ ---
    {
      id: 'ext-u-27',
      level: 'beginner',
      jp: 'いぬ',
      jpCompact: 'いぬ',
      readingKo: '이누',
      readingParts: [{ text: '이누', isParticleHa: false }],
      meaningKo: '강아지 / 개',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: 'ぬ가 들어간 가장 친근한 기초 단어예요.',
      acceptedTranscripts: ['いぬ', '犬'],
      tokens: [{ jp: 'いぬ', readingKo: '이누', meaningKo: '강아지, 개', pos: '명사', particleNote: '' }],
      distractorsReading: ['이노', '이미', '오누'],
      distractorsMeaning: ['바다', '이름', '물'],
    },
    {
      id: 'ext-u-28',
      level: 'intermediate',
      jp: 'いぬ は ここ に います',
      jpCompact: 'いぬはここにいます',
      readingKo: '이누 와 코코 니 이마스',
      readingParts: [
        { text: '이누 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 코코 니 이마스', isParticleHa: false },
      ],
      meaningKo: '강아지는 여기에 있어요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '사람뿐 아니라 강아지·고양이처럼 움직이는 동물에도 います를 써요.',
      acceptedTranscripts: ['いぬはここにいます', '犬はここにいます'],
      tokens: [
        { jp: 'いぬ', readingKo: '이누', meaningKo: '강아지', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~에 (위치)', pos: '조사', particleNote: '' },
        { jp: 'います', readingKo: '이마스', meaningKo: '있습니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['이누 하 코코 니 이마스', '이노 와 고고 니 이마스', '이누 와 코코 미 이마센'],
      distractorsMeaning: ['강아지는 정말 순해요', '어머니는 지금 가게에 계세요', '여기는 조용해요'],
    },
    {
      id: 'ext-u-29',
      level: 'advanced',
      jp: 'いぬ は ほんと に おとなしい です',
      jpCompact: 'いぬはほんとにおとなしいです',
      readingKo: '이누 와 혼토 니 오토나시이 데스',
      readingParts: [
        { text: '이누 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 혼토 니 오토나시이 데스', isParticleHa: false },
      ],
      meaningKo: '강아지는 정말 순해요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'おとなしい는 동물이나 사람이 차분하고 얌전·순할 때 쓰는 좋은 표현이에요.',
      acceptedTranscripts: ['いぬはほんとにおとなしいです', '犬は本当に大人しいです'],
      tokens: [
        { jp: 'いぬ', readingKo: '이누', meaningKo: '강아지', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ほんと', readingKo: '혼토', meaningKo: '정말, 진짜', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~하게', pos: '조사', particleNote: '' },
        { jp: 'おとなしい', readingKo: '오토나시이', meaningKo: '순하다, 얌전하다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['이누 하 혼토 니 오토나시이 데스', '이누 와 혼도 니 오도나시이 데스', '이노 와 본토 미 오토나지이 테스'],
      distractorsMeaning: ['강아지는 여기에 있어요', '그는 정말로 좋은 사람이에요', '여기는 조용해요'],
    },
    // --- ね ---
    {
      id: 'ext-u-30',
      level: 'beginner',
      jp: 'いい ね',
      jpCompact: 'いいね',
      readingKo: '이이 네',
      readingParts: [{ text: '이이 네', isParticleHa: false }],
      meaningKo: '좋네! / 좋아요',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: 'SNS "좋아요" 버튼에도 쓰이는 말이에요. 끝의 ね가 공감을 더해줘요.',
      acceptedTranscripts: ['いいね', '良いね'],
      tokens: [
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다', pos: '형용사', particleNote: '' },
        { jp: 'ね', readingKo: '네', meaningKo: '~네 (공감)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['이이 나', '이이 메', '아이 네'],
      distractorsMeaning: ['좋겠다 / 부럽다', '대단하네!', '싫어!'],
    },
    {
      id: 'ext-u-31',
      level: 'intermediate',
      jp: 'すごい ね',
      jpCompact: 'すごいね',
      readingKo: '스고이 네',
      readingParts: [{ text: '스고이 네', isParticleHa: false }],
      meaningKo: '대단하네!',
      toneTag: '반말/친한 형·친구',
      situationTag: '감정/반응',
      nuanceNote: 'すごい만 말할 때보다 ね를 붙이면 상대의 성과에 같이 기뻐해 주는 느낌이 나요.',
      acceptedTranscripts: ['すごいね', '凄いね'],
      tokens: [
        { jp: 'すごい', readingKo: '스고이', meaningKo: '대단하다', pos: '형용사', particleNote: '' },
        { jp: 'ね', readingKo: '네', meaningKo: '~네 (공감)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['스코이 네', '스고이 메', '수고이 나'],
      distractorsMeaning: ['좋네!', '오늘 밤은 선선하네요', '진짜로?'],
    },
    {
      id: 'ext-u-32',
      level: 'advanced',
      jp: 'こんや は すずしい です ね',
      jpCompact: 'こんやはすずしいですね',
      readingKo: '콘야 와 스즈시이 데스 네',
      readingParts: [
        { text: '콘야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스즈시이 데스 네', isParticleHa: false },
      ],
      meaningKo: '오늘 밤은 선선하네요',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: '끝에 ね를 붙이면 상대방에게 동의를 구하는 부드러운 날씨 인사가 돼요.',
      acceptedTranscripts: ['こんやはすずしいですね', '今夜は涼しいですね'],
      tokens: [
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すずしい', readingKo: '스즈시이', meaningKo: '선선하다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
        { jp: 'ね', readingKo: '네', meaningKo: '~네요 (공감)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['콘야 하 스즈시이 데스 네', '곤야 와 수스지이 데스 네', '콘야 와 스즈시이 테스 메'],
      distractorsMeaning: ['안녕하세요, 오늘 밤은 선선하네요', '여기는 바람도 선선해요', '대단하네!'],
    },
    // --- の ---
    {
      id: 'ext-u-33',
      level: 'beginner',
      jp: 'のみます',
      jpCompact: 'のみます',
      readingKo: '노미마스',
      readingParts: [{ text: '노미마스', isParticleHa: false }],
      meaningKo: '마셔요 / 마실게요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '물·커피·술 등 모든 음료와 약을 먹을 때도 のみます를 써요.',
      acceptedTranscripts: ['のみます', '飲みます'],
      tokens: [{ jp: 'のみます', readingKo: '노미마스', meaningKo: '마십니다', pos: '표현', particleNote: '' }],
      distractorsReading: ['모미마스', '누미마스', '노니마스'],
      distractorsMeaning: ['이걸로 할게요', '맛있다', '물'],
    },
    {
      id: 'ext-u-34',
      level: 'intermediate',
      jp: 'この みせ は おいしい です',
      jpCompact: 'このみせはおいしいです',
      readingKo: '코노 미세 와 오이시이 데스',
      readingParts: [
        { text: '코노 미세 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 오이시이 데스', isParticleHa: false },
      ],
      meaningKo: '이 가게 맛있어요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: 'これ(이것) 대신 명사를 꾸밀 때는 この(이 ~)로 바뀌어 쓰여요.',
      acceptedTranscripts: ['このみせはおいしいです', 'この店は美味しいです'],
      tokens: [
        { jp: 'この', readingKo: '코노', meaningKo: '이 (~의)', pos: '표현', particleNote: '' },
        { jp: 'みせ', readingKo: '미세', meaningKo: '가게', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'おいしい', readingKo: '오이시이', meaningKo: '맛있다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코노 미세 하 오이시이 데스', '고노 미제 와 오이시이 데스', '코모 미세 와 오이지이 테스'],
      distractorsMeaning: ['물 드실래요?', '이거 맛있어요', '가게에 지금 사람도 많아요'],
    },
    {
      id: 'ext-u-35',
      level: 'advanced',
      jp: 'おみず のみます か',
      jpCompact: 'おみずのみますか',
      readingKo: '오미즈 노미마스 카',
      readingParts: [{ text: '오미즈 노미마스 카', isParticleHa: false }],
      meaningKo: '물 드실래요?',
      toneTag: '존댓말',
      situationTag: '건강/배려',
      nuanceNote: '손님이나 친구에게 음료를 챙겨줄 때 목적격 조사를 살짝 생략해도 아주 자연스러워요.',
      acceptedTranscripts: ['おみずのみますか', 'お水飲みますか'],
      tokens: [
        { jp: 'おみず', readingKo: '오미즈', meaningKo: '물', pos: '명사', particleNote: '' },
        { jp: 'のみます', readingKo: '노미마스', meaningKo: '마십니다, 드실래요', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['오미스 모미마스 카', '오미즈 누미마스 가', '오니즈 노니마스 카'],
      distractorsMeaning: ['이 가게 맛있어요', '마셔요 / 마실게요', '안녕하세요, 지금 식사 시간이에요?'],
    },
    // --- ふ ---
    {
      id: 'ext-u-36',
      level: 'beginner',
      jp: 'ふべん',
      jpCompact: 'ふべん',
      readingKo: '후벤',
      readingParts: [{ text: '후벤', isParticleHa: false }],
      meaningKo: '불편함',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '한자어 "불편"에서 와서 발음이 닮아 기억하기 쉬워요.',
      acceptedTranscripts: ['ふべん', '不便'],
      tokens: [{ jp: 'ふべん', readingKo: '후벤', meaningKo: '불편함', pos: '형용사', particleNote: '' }],
      distractorsReading: ['부벤', '후헨', '푸벤'],
      distractorsMeaning: ['문제', '일 / 업무', '휴식'],
    },
    {
      id: 'ext-u-37',
      level: 'intermediate',
      jp: 'これ は すこし ふべん です',
      jpCompact: 'これはすこしふべんです',
      readingKo: '코레 와 스코시 후벤 데스',
      readingParts: [
        { text: '코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스코시 후벤 데스', isParticleHa: false },
      ],
      meaningKo: '이건 조금 불편해요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '불만을 말할 때도 すこし(조금)를 넣으면 훨씬 부드럽고 일본식 표현이 돼요.',
      acceptedTranscripts: ['これはすこしふべんです', 'これは少し不便です'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すこし', readingKo: '스코시', meaningKo: '조금', pos: '명사', particleNote: '' },
        { jp: 'ふべん', readingKo: '후벤', meaningKo: '불편함', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 하 스코시 후벤 데스', '코레 와 수코시 부벤 데스', '고레 와 스고시 후헨 테스'],
      distractorsMeaning: ['불안한가요? 전혀 문제없어요', '방은 조금 좁아요', '이거 저렴해요'],
    },
    {
      id: 'ext-u-38',
      level: 'advanced',
      jp: 'ふあん です か ぜんぜん もんだいない です',
      jpCompact: 'ふあんですかぜんぜんもんだいないです',
      readingKo: '후안 데스 카 젠젠 몬다이나이 데스',
      readingParts: [{ text: '후안 데스 카 젠젠 몬다이나이 데스', isParticleHa: false }],
      meaningKo: '불안한가요? 전혀 문제없어요',
      toneTag: '존댓말',
      situationTag: '건강/배려',
      nuanceNote: 'ふあん(불안)해하는 상대를 든든하게 다독여 줄 때 딱 맞는 문장이에요.',
      acceptedTranscripts: ['ふあんですかぜんぜんもんだいないです', '不安ですか全然問題ないです'],
      tokens: [
        { jp: 'ふあん', readingKo: '후안', meaningKo: '불안함', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
        { jp: 'ぜんぜん', readingKo: '젠젠', meaningKo: '전혀', pos: '표현', particleNote: '' },
        { jp: 'もんだい', readingKo: '몬다이', meaningKo: '문제', pos: '명사', particleNote: '' },
        { jp: 'ない', readingKo: '나이', meaningKo: '없다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['부안 데스 카 젠젠 몬다이나이 데스', '후안 테스 가 센센 몬타이나이 데스', '후암 데스 카 젠젠 문다이나이 데스'],
      distractorsMeaning: ['이것은 조금 불편해요', '전혀 문제없습니다', '감기인가요? 몸조리 잘하세요'],
    },
    // --- む ---
    {
      id: 'ext-u-39',
      level: 'beginner',
      jp: 'むずかしい',
      jpCompact: 'むずかしい',
      readingKo: '무즈카시이',
      readingParts: [{ text: '무즈카시이', isParticleHa: false }],
      meaningKo: '어렵다',
      toneTag: '반말/친한 형·친구',
      situationTag: '일상 대화',
      nuanceNote: '공부나 선택이 까다로울 때 정말 많이 쓰는 기본 형용사예요.',
      acceptedTranscripts: ['むずかしい', '難しい'],
      tokens: [{ jp: 'むずかしい', readingKo: '무즈카시이', meaningKo: '어렵다', pos: '형용사', particleNote: '' }],
      distractorsReading: ['무스카시이', '모즈카시이', '무지카시이'],
      distractorsMeaning: ['부끄럽다', '시원하다 / 선선하다', '맛있다'],
    },
    {
      id: 'ext-u-40',
      level: 'intermediate',
      jp: 'こんや は やすむ',
      jpCompact: 'こんやはやすむ',
      readingKo: '콘야 와 야스무',
      readingParts: [
        { text: '콘야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 야스무', isParticleHa: false },
      ],
      meaningKo: '오늘 밤은 쉴래',
      toneTag: '반말/친한 형·친구',
      situationTag: '건강/배려',
      nuanceNote: '피곤한 날 친구에게 "나 오늘 밤엔 그냥 쉴게" 하고 편하게 말할 때 써요.',
      acceptedTranscripts: ['こんやはやすむ', '今夜は休む'],
      tokens: [
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'やすむ', readingKo: '야스무', meaningKo: '쉬다, 쉴래', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['콘야 하 야스무', '곤야 와 야스모', '콘야 와 하스무'],
      distractorsMeaning: ['일본어는 조금 어려워요', '조금 쉴게요', '오늘 밤은 전골로 할게요'],
    },
    {
      id: 'ext-u-41',
      level: 'advanced',
      jp: 'にほんご は すこし むずかしい です',
      jpCompact: 'にほんごはすこしむずかしいです',
      readingKo: '니혼고 와 스코시 무즈카시이 데스',
      readingParts: [
        { text: '니혼고 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스코시 무즈카시이 데스', isParticleHa: false },
      ],
      meaningKo: '일본어는 조금 어려워요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '공부하다가 살짝 막혔을 때 자연스럽게 공감대를 만들기 좋은 문장이에요.',
      acceptedTranscripts: ['にほんごはすこしむずかしいです', '日本語は少し難しいです'],
      tokens: [
        { jp: 'にほんご', readingKo: '니혼고', meaningKo: '일본어', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すこし', readingKo: '스코시', meaningKo: '조금', pos: '명사', particleNote: '' },
        { jp: 'むずかしい', readingKo: '무즈카시이', meaningKo: '어렵다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['니혼고 하 스코시 무즈카시이 데스', '니혼고 와 수코시 무스카시이 데스', '미혼코 와 스코시 무즈가지이 테스'],
      distractorsMeaning: ['일본어는 조금 합니다', '오늘 밤은 쉴래', '방은 조금 좁아요'],
    },
    // --- め ---
    {
      id: 'ext-u-42',
      level: 'beginner',
      jp: 'ごめん',
      jpCompact: 'ごめん',
      readingKo: '고멘',
      readingParts: [{ text: '고멘', isParticleHa: false }],
      meaningKo: '미안해',
      toneTag: '반말/친한 형·친구',
      situationTag: '일상 대화',
      nuanceNote: '친한 사이에 가볍게 사과할 때 すみません 대신 쓰는 대표 인사예요.',
      acceptedTranscripts: ['ごめん', 'ご免'],
      tokens: [{ jp: 'ごめん', readingKo: '고멘', meaningKo: '미안해', pos: '표현', particleNote: '' }],
      distractorsReading: ['코멘', '고넨', '고만'],
    distractorsMeaning: ['죄송합니다 / 저기요', '잘 자', '안 돼요'],
    },
    {
      id: 'ext-u-43',
      level: 'intermediate',
      jp: 'これ は だめ です',
      jpCompact: 'これはだめです',
      readingKo: '코레 와 다메 데스',
      readingParts: [
        { text: '코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 다메 데스', isParticleHa: false },
      ],
      meaningKo: '이건 안 돼요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'だめ는 "안 된다, 소용없다"는 뜻으로 일상 회화에서 정말 자주 써요.',
      acceptedTranscripts: ['これはだめです', 'これは駄目です'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'だめ', readingKo: '다메', meaningKo: '안 됨', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 하 다메 데스', '코레 와 타메 데스', '고레 와 다네 테스'],
      distractorsMeaning: ['오늘 밤은 비가 오나요?', '미안해', '이건 저렴해요'],
    },
    {
      id: 'ext-u-44',
      level: 'advanced',
      jp: 'こんや は あめ です か',
      jpCompact: 'こんやはあめですか',
      readingKo: '콘야 와 아메 데스 카',
      readingParts: [
        { text: '콘야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 아메 데스 카', isParticleHa: false },
      ],
      meaningKo: '오늘 밤은 비가 오나요?',
      toneTag: '존댓말',
      situationTag: '안부',
      nuanceNote: 'あめ는 억양에 따라 "비"도 되고 "사탕"도 되지만, 날씨 문맥에서는 "비"예요.',
      acceptedTranscripts: ['こんやはあめですか', '今夜は雨ですか'],
      tokens: [
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'あめ', readingKo: '아메', meaningKo: '비', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['콘야 하 아메 데스 카', '곤야 와 아네 데스 카', '콘야 와 아메 테스 가'],
      distractorsMeaning: ['이것은 안 돼요', '오늘 밤은 선선하네요', '안녕하세요, 지금 식사 시간이에요?'],
    },
    // --- ゆ ---
    {
      id: 'ext-u-45',
      level: 'beginner',
      jp: 'おゆ',
      jpCompact: 'おゆ',
      readingKo: '오유',
      readingParts: [{ text: '오유', isParticleHa: false }],
      meaningKo: '뜨거운 물 / 온수',
      toneTag: '중립/공통',
      situationTag: '식당/주문',
      nuanceNote: '찬물은 おみず, 따뜻한 물·뜨거운 물은 おゆ라고 딱 구분해 말해요.',
      acceptedTranscripts: ['おゆ', 'お湯'],
      tokens: [{ jp: 'おゆ', readingKo: '오유', meaningKo: '뜨거운 물, 온수', pos: '명사', particleNote: '' }],
      distractorsReading: ['오요', '오야', '아유'],
      distractorsMeaning: ['물', '초밥', '저녁밥'],
    },
    {
      id: 'ext-u-46',
      level: 'intermediate',
      jp: 'おゆ は ここ です',
      jpCompact: 'おゆはここです',
      readingKo: '오유 와 코코 데스',
      readingParts: [
        { text: '오유 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 코코 데스', isParticleHa: false },
      ],
      meaningKo: '뜨거운 물은 여기예요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '편의점 컵라면이나 숙소 안내에서 정말 자주 듣는 표현이에요.',
      acceptedTranscripts: ['おゆはここです', 'お湯はここです'],
      tokens: [
        { jp: 'おゆ', readingKo: '오유', meaningKo: '뜨거운 물', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오유 하 코코 데스', '오요 와 고고 데스', '오유 와 코코 테스'],
      distractorsMeaning: ['여기는 조용해요', '저기요, 따뜻한 물로 할게요', '물'],
    },
    {
      id: 'ext-u-47',
      level: 'advanced',
      jp: 'すみません おゆ に します',
      jpCompact: 'すみませんおゆにします',
      readingKo: '스미마센 오유 니 시마스',
      readingParts: [{ text: '스미마센 오유 니 시마스', isParticleHa: false }],
      meaningKo: '저기요, 따뜻한 물로 할게요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '일본 식당이나 카페에서 찬물/따뜻한 물을 고를 때 "おゆ に します"라고 하면 아주 자연스러워요.',
      acceptedTranscripts: ['すみませんおゆにします', 'すみませんお湯にします'],
      tokens: [
        { jp: 'すみません', readingKo: '스미마센', meaningKo: '저기요, 실례합니다', pos: '표현', particleNote: '' },
        { jp: 'おゆ', readingKo: '오유', meaningKo: '따뜻한 물, 온수', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로 (선택)', pos: '조사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '할게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['스미마센 오요 니 시마스', '수미마젠 오유 미 시마스', '스미마센 아유 니 지마스'],
      distractorsMeaning: ['뜨거운 물은 여기예요', '지금은 아직 일러요', '정말로 괜찮나요?'],
    },
    // --- よ --- (ext-04 beg 이미 있음)
    {
      id: 'ext-u-48',
      level: 'intermediate',
      jp: 'ほん よみます',
      jpCompact: 'ほんよみます',
      readingKo: '혼 요미마스',
      readingParts: [{ text: '혼 요미마스', isParticleHa: false }],
      meaningKo: '책 읽어요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '여가 시간이나 취미를 간단히 말할 때 바로 쓰는 일상 문장이에요.',
      acceptedTranscripts: ['ほんよみます', '本読みます'],
      tokens: [
        { jp: 'ほん', readingKo: '혼', meaningKo: '책', pos: '명사', particleNote: '' },
        { jp: 'よみます', readingKo: '요미마스', meaningKo: '읽습니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['혼 유미마스', '본 요니마스', '혼 요미마수'],
      distractorsMeaning: ['좋아 / 괜찮아', '이거 진짜 맛있어요!', '조금 쉴게요'],
    },
    {
      id: 'ext-u-49',
      level: 'advanced',
      jp: 'これ は ほんと に おいしい です よ',
      jpCompact: 'これはほんとにおいしいですよ',
      readingKo: '코레 와 혼토 니 오이시이 데스 요',
      readingParts: [
        { text: '코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 혼토 니 오이시이 데스 요', isParticleHa: false },
      ],
      meaningKo: '이거 진짜 맛있어요!',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '문장 끝에 よ를 붙이면 상대에게 적극적으로 추천하는 생동감이 살아나요.',
      acceptedTranscripts: ['これはほんとにおいしいですよ', 'これは本当に美味しいですよ'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'ほんと', readingKo: '혼토', meaningKo: '정말, 진짜', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~하게', pos: '조사', particleNote: '' },
        { jp: 'おいしい', readingKo: '오이시이', meaningKo: '맛있다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
        { jp: 'よ', readingKo: '요', meaningKo: '~예요! (강조/알림)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['코레 하 혼토 니 오이시이 데스 요', '코레 와 혼도 니 오이시이 데스 유', '고레 와 혼토 미 오이지이 테스 야'],
      distractorsMeaning: ['책 읽어요', '이거 맛있어요', '좋아 / 괜찮아'],
    },
    // --- ら --- (ext-14 adv 이미 있음)
    {
      id: 'ext-u-50',
      level: 'beginner',
      jp: 'からい',
      jpCompact: 'からい',
      readingKo: '카라이',
      readingParts: [{ text: '카라이', isParticleHa: false }],
      meaningKo: '맵다',
      toneTag: '반말/친한 형·친구',
      situationTag: '식당/주문',
      nuanceNote: '한국 음식 이야기할 때 일본 친구들에게 가장 자주 쓰게 되는 맛 형용사예요.',
      acceptedTranscripts: ['からい', '辛い'],
      tokens: [{ jp: 'からい', readingKo: '카라이', meaningKo: '맵다', pos: '형용사', particleNote: '' }],
      distractorsReading: ['가라이', '카나이', '카라미'],
      distractorsMeaning: ['맛있다', '싸다 / 저렴하다', '시원하다 / 선선하다'],
    },
    {
      id: 'ext-u-51',
      level: 'intermediate',
      jp: 'これ は からい です か',
      jpCompact: 'これはからいですか',
      readingKo: '코레 와 카라이 데스 카',
      readingParts: [
        { text: '코레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 카라이 데스 카', isParticleHa: false },
      ],
      meaningKo: '이거 매운가요?',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '식당에서 메뉴를 가리키며 주문 전에 바로 확인할 수 있는 문장이에요.',
      acceptedTranscripts: ['これはからいですか', 'これは辛いですか'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'からい', readingKo: '카라이', meaningKo: '맵다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['코레 하 카라이 데스 카', '고레 와 가라이 데스 가', '코레 와 카나이 테스 카'],
      distractorsMeaning: ['이거 얼마인가요?', '이거 맛있어요', '맵다'],
    },
    // --- り ---
    {
      id: 'ext-u-52',
      level: 'beginner',
      jp: 'べんり',
      jpCompact: 'べんり',
      readingKo: '벤리',
      readingParts: [{ text: '벤리', isParticleHa: false }],
      meaningKo: '편리하다',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '앱, 역 위치, 도구 등을 칭찬할 때 아주 자주 쓰는 말이에요.',
      acceptedTranscripts: ['べんり', '便利'],
      tokens: [{ jp: 'べんり', readingKo: '벤리', meaningKo: '편리함', pos: '형용사', particleNote: '' }],
      distractorsReading: ['헨리', '벤니', '덴리'],
      distractorsMeaning: ['불편함', '가게', '조용함'],
    },
    {
      id: 'ext-u-53',
      level: 'intermediate',
      jp: 'ここ は すごく べんり です',
      jpCompact: 'ここはすごくべんりです',
      readingKo: '코코 와 스고쿠 벤리 데스',
      readingParts: [
        { text: '코코 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스고쿠 벤리 데스', isParticleHa: false },
      ],
      meaningKo: '여기는 엄청 편리해요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '역 근처 숙소나 편의시설이 좋은 동네를 소개할 때 딱 맞아요.',
      acceptedTranscripts: ['ここはすごくべんりです', 'ここはすごく便利です'],
      tokens: [
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すごく', readingKo: '스고쿠', meaningKo: '엄청, 매우', pos: '표현', particleNote: '' },
        { jp: 'べんり', readingKo: '벤리', meaningKo: '편리함', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코코 하 스고쿠 벤리 데스', '고고 와 수고쿠 헨리 데스', '코코 와 스코쿠 벤니 테스'],
      distractorsMeaning: ['실례합니다, 물 있나요?', '여기는 조용해요', '편리하다'],
    },
    {
      id: 'ext-u-54',
      level: 'advanced',
      jp: 'すみません おみず あります か',
      jpCompact: 'すみませんおみずありますか',
      readingKo: '스미마센 오미즈 아리마스 카',
      readingParts: [{ text: '스미마센 오미즈 아리마스 카', isParticleHa: false }],
      meaningKo: '실례합니다, 물 있나요?',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '물건(무생물)이 있는지 물을 때는 います가 아니라 あります를 써요.',
      acceptedTranscripts: ['すみませんおみずありますか', 'すみませんお水ありますか'],
      tokens: [
        { jp: 'すみません', readingKo: '스미마센', meaningKo: '실례합니다', pos: '표현', particleNote: '' },
        { jp: 'おみず', readingKo: '오미즈', meaningKo: '물', pos: '명사', particleNote: '' },
        { jp: 'あります', readingKo: '아리마스', meaningKo: '있습니다 (사물)', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['스미마센 오미스 아니마스 카', '수미마젠 오미즈 아리마수 가', '스미마센 오니즈 아리마스 카'],
      distractorsMeaning: ['여기는 엄청 편리해요', '실례합니다, 이것은 무엇인가요?', '물'],
    },
    // --- る ---
    {
      id: 'ext-u-55',
      level: 'beginner',
      jp: 'おひる',
      jpCompact: 'おひる',
      readingKo: '오히루',
      readingParts: [{ text: '오히루', isParticleHa: false }],
      meaningKo: '점심 / 낮',
      toneTag: '중립/공통',
      situationTag: '밥 약속',
      nuanceNote: 'お를 붙이면 낮 시간대나 "점심 식사"를 편하게 가리키는 일상 단어가 돼요.',
      acceptedTranscripts: ['おひる', 'お昼'],
      tokens: [{ jp: 'おひる', readingKo: '오히루', meaningKo: '점심, 낮', pos: '명사', particleNote: '' }],
      distractorsReading: ['오비루', '오히로', '아히루'],
      distractorsMeaning: ['저녁밥', '초밥', '물'],
    },
    {
      id: 'ext-u-56',
      level: 'intermediate',
      jp: 'いま おひる やすみ です',
      jpCompact: 'いまおひるやすみです',
      readingKo: '이마 오히루 야스미 데스',
      readingParts: [{ text: '이마 오히루 야스미 데스', isParticleHa: false }],
      meaningKo: '지금 점심시간이에요',
      toneTag: '존댓말',
      situationTag: '밥 약속',
      nuanceNote: '학교나 회사에서 "지금 점심시간이에요"라고 말할 때 그대로 쓰는 실전 표현이에요.',
      acceptedTranscripts: ['いまおひるやすみです', '今お昼休みです'],
      tokens: [
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'おひる', readingKo: '오히루', meaningKo: '점심, 낮', pos: '명사', particleNote: '' },
        { jp: 'やすみ', readingKo: '야스미', meaningKo: '쉬는 시간', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['이마 오히로 야스미 데스', '이마 오비루 야수미 데스', '이나 오히루 하스미 테스'],
      distractorsMeaning: ['점심 뭐 드실래요?', '오늘 밤은 전골로 할게요', '이걸로 할게요'],
    },
    {
      id: 'ext-u-57',
      level: 'advanced',
      jp: 'おひる は なに に します か',
      jpCompact: 'おひるはなににしますか',
      readingKo: '오히루 와 나니 니 시마스 카',
      readingParts: [
        { text: '오히루 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 나니 니 시마스 카', isParticleHa: false },
      ],
      meaningKo: '점심 뭐 드실래요?',
      toneTag: '존댓말',
      situationTag: '밥 약속',
      nuanceNote: '동료나 친구랑 점심 메뉴 정할 때 매일 쓰는 자연스러운 표현이에요.',
      acceptedTranscripts: ['おひるはなににしますか', 'お昼は何にしますか'],
      tokens: [
        { jp: 'おひる', readingKo: '오히루', meaningKo: '점심', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'なに', readingKo: '나니', meaningKo: '무엇, 뭐', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로 (선택)', pos: '조사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '하시겠어요', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['오히루 하 나니 니 시마스 카', '오히로 와 난 니 지마스 카', '오비루 와 나니 미 시마즈 카'],
      distractorsMeaning: ['지금 점심시간이에요', '안녕하세요, 지금 식사 시간이에요?', '무엇으로 하시겠어요?'],
    },
    // --- ろ ---
    {
      id: 'ext-u-58',
      level: 'beginner',
      jp: 'ひろい',
      jpCompact: 'ひろい',
      readingKo: '히로이',
      readingParts: [{ text: '히로이', isParticleHa: false }],
      meaningKo: '넓다',
      toneTag: '반말/친한 형·친구',
      situationTag: '장소/이동',
      nuanceNote: '방·가게·공원이 시원하게 넓을 때 쓰는 말이에요. 반대말은 せまい(좁다)!',
      acceptedTranscripts: ['ひろい', '広い'],
      tokens: [{ jp: 'ひろい', readingKo: '히로이', meaningKo: '넓다', pos: '형용사', particleNote: '' }],
      distractorsReading: ['비로이', '히루이', '피로이'],
      distractorsMeaning: ['좁다', '시원하다 / 선선하다', '많다'],
    },
    {
      id: 'ext-u-59',
      level: 'intermediate',
      jp: 'ここ は すごく ひろい です',
      jpCompact: 'ここはすごくひろいです',
      readingKo: '코코 와 스고쿠 히로이 데스',
      readingParts: [
        { text: '코코 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스고쿠 히로이 데스', isParticleHa: false },
      ],
      meaningKo: '여기는 엄청 넓어요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '카페나 호텔 로비에 들어갔을 때 감탄하며 쓰기 좋은 표현이에요.',
      acceptedTranscripts: ['ここはすごくひろいです', 'ここはすごく広いです'],
      tokens: [
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すごく', readingKo: '스고쿠', meaningKo: '엄청, 매우', pos: '표현', particleNote: '' },
        { jp: 'ひろい', readingKo: '히로이', meaningKo: '넓다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코코 하 스고쿠 히로이 데스', '고고 와 수코구 비로이 데스', '코코 와 스고쿠 히루이 테스'],
      distractorsMeaning: ['방은 엄청 넓어요', '여기는 조용해요', '방은 조금 좁아요'],
    },
    {
      id: 'ext-u-60',
      level: 'advanced',
      jp: 'へや は すごく ひろい です',
      jpCompact: 'へやはすごくひろいです',
      readingKo: '헤야 와 스고쿠 히로이 데스',
      readingParts: [
        { text: '헤야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 스고쿠 히로이 데스', isParticleHa: false },
      ],
      meaningKo: '방은 엄청 넓어요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: 'へや의 へ는 조사가 아니라 "헤", 뒤의 は는 조사라 "와"로 읽는 걸 챙겨보세요!',
      acceptedTranscripts: ['へやはすごくひろいです', '部屋はすごく広いです'],
      tokens: [
        { jp: 'へや', readingKo: '헤야', meaningKo: '방', pos: '명사', particleNote: '단어 속 へ는 "헤"로 발음' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'すごく', readingKo: '스고쿠', meaningKo: '엄청, 매우', pos: '표현', particleNote: '' },
        { jp: 'ひろい', readingKo: '히로이', meaningKo: '넓다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['에야 와 스고쿠 히로이 데스', '헤야 하 스고쿠 히로이 데스', '베야 와 수코구 비로이 테스'],
      distractorsMeaning: ['여기는 엄청 넓어요', '방은 조금 좁아요', '가방이 엄청 무거워요'],
    },
    // --- わ ---
    {
      id: 'ext-u-61',
      level: 'beginner',
      jp: 'でんわ',
      jpCompact: 'でんわ',
      readingKo: '덴와',
      readingParts: [{ text: '덴와', isParticleHa: false }],
      meaningKo: '전화',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '한국어 "전화"와 발음이 비슷하고, 진짜 わ 글자가 들어간 핵심 단어예요.',
      acceptedTranscripts: ['でんわ', '電話'],
      tokens: [{ jp: 'でんわ', readingKo: '덴와', meaningKo: '전화', pos: '명사', particleNote: '' }],
      distractorsReading: ['텐와', '덴하', '젠와'],
      distractorsMeaning: ['시간', '문제', '이름'],
    },
    {
      id: 'ext-u-62',
      level: 'intermediate',
      jp: 'あとで でんわ します',
      jpCompact: 'あとででんわします',
      readingKo: '아토데 덴와 시마스',
      readingParts: [{ text: '아토데 덴와 시마스', isParticleHa: false }],
      meaningKo: '나중에 전화할게요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '메신저나 부재중 알림 뒤에 가장 많이 보내는 실용 문장이에요.',
      acceptedTranscripts: ['あとででんわします', '後で電話します'],
      tokens: [
        { jp: 'あとで', readingKo: '아토데', meaningKo: '나중에', pos: '표현', particleNote: '' },
        { jp: 'でんわ', readingKo: '덴와', meaningKo: '전화', pos: '명사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '합니다, 할게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['아도데 텐와 시마스', '아토테 덴하 지마스', '아토데 덴마 시마스'],
      distractorsMeaning: ['나중에 이야기할게요', '실례합니다, 지금 통화 괜찮나요?', '나중에 만나요'],
    },
    {
      id: 'ext-u-63',
      level: 'advanced',
      jp: 'すみません いま でんわ いい です か',
      jpCompact: 'すみませんいまでんわいいですか',
      readingKo: '스미마센 이마 덴와 이이 데스 카',
      readingParts: [{ text: '스미마센 이마 덴와 이이 데스 카', isParticleHa: false }],
      meaningKo: '실례합니다, 지금 통화 괜찮나요?',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '갑자기 전화하기 전에 톡으로 물어보는 센스 만점 배려 문장이에요.',
      acceptedTranscripts: ['すみませんいまでんわいいですか', 'すみません今電話いいですか'],
      tokens: [
        { jp: 'すみません', readingKo: '스미마센', meaningKo: '실례합니다', pos: '표현', particleNote: '' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'でんわ', readingKo: '덴와', meaningKo: '전화, 통화', pos: '명사', particleNote: '' },
        { jp: 'いい', readingKo: '이이', meaningKo: '좋다, 괜찮다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['스미마센 이마 텐와 이이 데스 카', '수미마젠 이나 덴하 이 데스 가', '스미마센 이마 덴와 오이 테스 카'],
      distractorsMeaning: ['나중에 전화할게요', '정말로 괜찮나요?', '지금은 시간 없어'],
    },
    // --- を ---
    {
      id: 'ext-u-64',
      level: 'beginner',
      jp: 'おかし を かいます',
      jpCompact: 'おかしをかいます',
      readingKo: '오카시 오 카이마스',
      readingParts: [
        { text: '오카시 ', isParticleHa: false },
        { text: '오', isParticleHa: true, label: '조사 を→오' },
        { text: ' 카이마스', isParticleHa: false },
      ],
      meaningKo: '과자를 사요',
      toneTag: '존댓말',
      situationTag: '쇼핑',
      nuanceNote: '목적격 조사 を는 "워"가 아니라 "오"로 발음해요!',
      acceptedTranscripts: ['おかしをかいます', 'お菓子を買います'],
      tokens: [
        { jp: 'おかし', readingKo: '오카시', meaningKo: '과자', pos: '명사', particleNote: '' },
        { jp: 'を', readingKo: '오', meaningKo: '~을/를', pos: '조사', particleNote: '조사 を는 "오"로 발음' },
        { jp: 'かいます', readingKo: '카이마스', meaningKo: '삽니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오카시 워 카이마스', '오가지 오 가이마스', '오카지 오 카미마스'],
      distractorsMeaning: ['일본어를 해요', '이거 얼마인가요?', '이걸로 할게요'],
    },
    {
      id: 'ext-u-65',
      level: 'intermediate',
      jp: 'にほんご を はなします',
      jpCompact: 'にほんごをはなします',
      readingKo: '니혼고 오 하나시마스',
      readingParts: [
        { text: '니혼고 ', isParticleHa: false },
        { text: '오', isParticleHa: true, label: '조사 を→오' },
        { text: ' 하나시마스', isParticleHa: false },
      ],
      meaningKo: '일본어를 말해요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '조사 を는 "오", 동사 속 は는 "하"로 읽는 걸 함께 연습해 보세요.',
      acceptedTranscripts: ['にほんごをはなします', '日本語を話します'],
      tokens: [
        { jp: 'にほんご', readingKo: '니혼고', meaningKo: '일본어', pos: '명사', particleNote: '' },
        { jp: 'を', readingKo: '오', meaningKo: '~을/를', pos: '조사', particleNote: '조사 を는 "오"로 발음' },
        { jp: 'はなします', readingKo: '하나시마스', meaningKo: '말합니다', pos: '표현', particleNote: '단어 속 は는 "하"로 발음' },
      ],
      distractorsReading: ['니혼고 워 하나시마스', '니혼고 오 와나시마스', '미혼코 오 하나지마스'],
      distractorsMeaning: ['그는 한국어를 말해요', '과자를 사요', '일본어는 조금 합니다'],
    },
    {
      id: 'ext-u-66',
      level: 'advanced',
      jp: 'かれ は かんこくご を はなします',
      jpCompact: 'かれはかんこくごをはなします',
      readingKo: '카레 와 칸코쿠고 오 하나시마스',
      readingParts: [
        { text: '카레 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 칸코쿠고 ', isParticleHa: false },
        { text: '오', isParticleHa: true, label: '조사 を→오' },
        { text: ' 하나시마스', isParticleHa: false },
      ],
      meaningKo: '그는 한국어를 말해요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '조사 は(와), 조사 を(오), 단어 속 は(하)가 한 문장에 다 들어 있는 종합 연습 문장이에요!',
      acceptedTranscripts: ['かれはかんこくごをはなします', '彼は韓国語を話します'],
      tokens: [
        { jp: 'かれ', readingKo: '카레', meaningKo: '그', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'かんこくご', readingKo: '칸코쿠고', meaningKo: '한국어', pos: '명사', particleNote: '' },
        { jp: 'を', readingKo: '오', meaningKo: '~을/를', pos: '조사', particleNote: '조사 を는 "오"로 발음' },
        { jp: 'はなします', readingKo: '하나시마스', meaningKo: '말합니다', pos: '표현', particleNote: '단어 속 は는 "하"로 발음' },
      ],
      distractorsReading: ['카레 하 칸코쿠고 워 하나시마스', '카레 와 간고쿠고 오 와나시마스', '가레 와 칸코쿠코 워 하나지마스'],
      distractorsMeaning: ['그는 일본어도 해요', '일본어를 말해요', '그는 정말로 좋은 사람이에요'],
    },
    // --- が ---
    {
      id: 'ext-u-67',
      level: 'beginner',
      jp: 'ながい',
      jpCompact: 'ながい',
      readingKo: '나가이',
      readingParts: [{ text: '나가이', isParticleHa: false }],
      meaningKo: '길다',
      toneTag: '반말/친한 형·친구',
      situationTag: '일상 대화',
      nuanceNote: '시간·줄·머리카락·거리 등 모든 길이가 길 때 써요.',
      acceptedTranscripts: ['ながい', '長い'],
      tokens: [{ jp: 'ながい', readingKo: '나가이', meaningKo: '길다', pos: '형용사', particleNote: '' }],
      distractorsReading: ['나카이', '마가이', '나가미'],
      distractorsMeaning: ['넓다', '무겁다', '좁다'],
    },
    {
      id: 'ext-u-68',
      level: 'intermediate',
      jp: 'じかん が ない',
      jpCompact: 'じかんがない',
      readingKo: '지칸 가 나이',
      readingParts: [{ text: '지칸 가 나이', isParticleHa: false }],
      meaningKo: '시간이 없어',
      toneTag: '반말/친한 형·친구',
      situationTag: '시간 묻기',
      nuanceNote: '바쁠 때 튀어나오는 초실용 회화! 조사 が가 주어를 또렷하게 집어줘요.',
      acceptedTranscripts: ['じかんがない', '時間がない'],
      tokens: [
        { jp: 'じかん', readingKo: '지칸', meaningKo: '시간', pos: '명사', particleNote: '' },
        { jp: 'が', readingKo: '가', meaningKo: '~이/가', pos: '조사', particleNote: '' },
        { jp: 'ない', readingKo: '나이', meaningKo: '없다', pos: '형용사', particleNote: '' },
      ],
      distractorsReading: ['지칸 카 나이', '시칸 가 나이', '지간 가 마이'],
      distractorsMeaning: ['지금은 시간 없어', '길다', '여기는 바람이 선선해요'],
    },
    {
      id: 'ext-u-69',
      level: 'advanced',
      jp: 'ここ は かぜ が すずしい です',
      jpCompact: 'ここはかぜがすずしいです',
      readingKo: '코코 와 카제 가 스즈시이 데스',
      readingParts: [
        { text: '코코 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 카제 가 스즈시이 데스', isParticleHa: false },
      ],
      meaningKo: '여기는 바람이 선선해요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '큰 주제(여기)는 は, 느낌의 대상(바람)은 が로 쓰는 일본어 대표 문형이에요.',
      acceptedTranscripts: ['ここはかぜがすずしいです', 'ここは風が涼しいです'],
      tokens: [
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'かぜ', readingKo: '카제', meaningKo: '바람', pos: '명사', particleNote: '' },
        { jp: 'が', readingKo: '가', meaningKo: '~이/가', pos: '조사', particleNote: '' },
        { jp: 'すずしい', readingKo: '스즈시이', meaningKo: '선선하다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코코 하 카제 가 스즈시이 데스', '코코 와 카세 카 수즈시이 데스', '고고 와 가제 가 스스지이 테스'],
      distractorsMeaning: ['여기는 바람도 선선해요', '시간이 없어', '한국은 지금 선선해요'],
    },
    // --- ぎ ---
    {
      id: 'ext-u-70',
      level: 'beginner',
      jp: 'かぎ',
      jpCompact: 'かぎ',
      readingKo: '카기',
      readingParts: [{ text: '카기', isParticleHa: false }],
      meaningKo: '열쇠',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '숙소 체크인이나 집 나설 때 바로 쓰는 짧은 기본 명사예요.',
      acceptedTranscripts: ['かぎ', '鍵'],
      tokens: [{ jp: 'かぎ', readingKo: '카기', meaningKo: '열쇠', pos: '명사', particleNote: '' }],
      distractorsReading: ['가기', '카키', '가키'],
      distractorsMeaning: ['가방', '가게', '이름'],
    },
    {
      id: 'ext-u-71',
      level: 'intermediate',
      jp: 'ここ は にぎやか です',
      jpCompact: 'ここはにぎやかです',
      readingKo: '코코 와 니기야카 데스',
      readingParts: [
        { text: '코코 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 니기야카 데스', isParticleHa: false },
      ],
      meaningKo: '여기는 활기차요 / 북적여요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '번화가나 시장이 기분 좋게 북적거릴 때 쓰는 긍정적인 표현이에요.',
      acceptedTranscripts: ['ここはにぎやかです', 'ここは賑やかです'],
      tokens: [
        { jp: 'ここ', readingKo: '코코', meaningKo: '여기', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'にぎやか', readingKo: '니기야카', meaningKo: '활기참, 북적임', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코코 하 니기야카 데스', '코코 와 니키야가 데스', '고고 와 미기야카 테스'],
      distractorsMeaning: ['여기는 조용해요', '가게는 지금 엄청 활기차요', '열쇠'],
    },
    {
      id: 'ext-u-72',
      level: 'advanced',
      jp: 'おみせ は いま すごく にぎやか です',
      jpCompact: 'おみせはいますごくにぎやかです',
      readingKo: '오미세 와 이마 스고쿠 니기야카 데스',
      readingParts: [
        { text: '오미세 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 이마 스고쿠 니기야카 데스', isParticleHa: false },
      ],
      meaningKo: '가게는 지금 엄청 활기차요',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: '인기 맛집이나 축제 분위기 묘사에 아주 자연스러운 문장이에요.',
      acceptedTranscripts: ['おみせはいますごくにぎやかです', 'お店は今すごく賑やかです'],
      tokens: [
        { jp: 'おみせ', readingKo: '오미세', meaningKo: '가게', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'いま', readingKo: '이마', meaningKo: '지금', pos: '명사', particleNote: '' },
        { jp: 'すごく', readingKo: '스고쿠', meaningKo: '엄청, 매우', pos: '표현', particleNote: '' },
        { jp: 'にぎやか', readingKo: '니기야카', meaningKo: '활기참, 북적임', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['오미세 하 이마 스고쿠 니기야카 데스', '오미제 와 이마 수코구 니키야카 데스', '오미세 와 이나 스고쿠 니기야가 테스'],
      distractorsMeaning: ['가게에 지금 사람도 많아요', '여기는 활기차요 / 북적여요', '실례합니다, 가게 지금 쉬는 날인가요?'],
    },
    // --- ぐ ---
    {
      id: 'ext-u-73',
      level: 'beginner',
      jp: 'すぐ',
      jpCompact: 'すぐ',
      readingKo: '스구',
      readingParts: [{ text: '스구', isParticleHa: false }],
      meaningKo: '금방 / 바로',
      toneTag: '중립/공통',
      situationTag: '시간 묻기',
      nuanceNote: '재촉하거나 안심시킬 때 "곧, 바로"라는 뜻으로 정말 자주 써요.',
      acceptedTranscripts: ['すぐ', '直ぐ'],
      tokens: [{ jp: 'すぐ', readingKo: '스구', meaningKo: '금방, 바로', pos: '표현', particleNote: '' }],
      distractorsReading: ['스쿠', '수고', '즈구'],
      distractorsMeaning: ['아직', '전혀', '지금'],
    },
    {
      id: 'ext-u-74',
      level: 'intermediate',
      jp: 'すぐ に いく',
      jpCompact: 'すぐにいく',
      readingKo: '스구 니 이쿠',
      readingParts: [{ text: '스구 니 이쿠', isParticleHa: false }],
      meaningKo: '바로 갈게',
      toneTag: '반말/친한 형·친구',
      situationTag: '밥 약속',
      nuanceNote: '친구가 기다릴 때 "지금 바로 가!" 하며 톡으로 보내기 딱 좋은 말이에요.',
      acceptedTranscripts: ['すぐにいく', '直ぐに行く', 'すぐに行く'],
      tokens: [
        { jp: 'すぐ', readingKo: '스구', meaningKo: '바로, 금방', pos: '표현', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~에, ~로', pos: '조사', particleNote: '' },
        { jp: 'いく', readingKo: '이쿠', meaningKo: '가다, 갈게', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['스쿠 니 이쿠', '스구 미 이구', '수고 니 이쿠'],
      distractorsMeaning: ['죄송합니다, 바로 할게요', '일본에 가', '나중에 만나요'],
    },
    {
      id: 'ext-u-75',
      level: 'advanced',
      jp: 'すみません すぐ に します',
      jpCompact: 'すみませんすぐにします',
      readingKo: '스미마센 스구 니 시마스',
      readingParts: [{ text: '스미마센 스구 니 시마스', isParticleHa: false }],
      meaningKo: '죄송합니다, 바로 할게요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '직장이나 가게에서 요청을 받았을 때 깔끔하고 책임감 있게 답하는 표현이에요.',
      acceptedTranscripts: ['すみませんすぐにします', 'すみません直ぐにします'],
      tokens: [
        { jp: 'すみません', readingKo: '스미마센', meaningKo: '죄송합니다', pos: '표현', particleNote: '' },
        { jp: 'すぐ', readingKo: '스구', meaningKo: '바로, 금방', pos: '표현', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~로, ~하게', pos: '조사', particleNote: '' },
        { jp: 'します', readingKo: '시마스', meaningKo: '합니다, 할게요', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['스미마센 스쿠 니 시마스', '수미마젠 스구 미 지마스', '스미마센 즈고 니 시마스'],
      distractorsMeaning: ['바로 갈게', '이걸로 할게요', '전혀 문제없습니다'],
    },
    // --- ぞ ---
    {
      id: 'ext-u-76',
      level: 'beginner',
      jp: 'かぞく',
      jpCompact: 'かぞく',
      readingKo: '카조쿠',
      readingParts: [{ text: '카조쿠', isParticleHa: false }],
      meaningKo: '가족',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '발음도 한국어 "가족"과 거의 비슷해 쉽게 외워져요.',
      acceptedTranscripts: ['かぞく', '家族'],
      tokens: [{ jp: 'かぞく', readingKo: '카조쿠', meaningKo: '가족', pos: '명사', particleNote: '' }],
      distractorsReading: ['가소쿠', '카소쿠', '카조구'],
      distractorsMeaning: ['연인 / 애인', '한국', '집'],
    },
    {
      id: 'ext-u-77',
      level: 'intermediate',
      jp: 'かぞく は にほん に います',
      jpCompact: 'かぞくはにほんにいます',
      readingKo: '카조쿠 와 니혼 니 이마스',
      readingParts: [
        { text: '카조쿠 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 니혼 니 이마스', isParticleHa: false },
      ],
      meaningKo: '가족은 일본에 있어요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '스몰토크에서 가족 근황을 소개할 때 자주 쓰는 문장이에요.',
      acceptedTranscripts: ['かぞくはにほんにいます', '家族は日本にいます'],
      tokens: [
        { jp: 'かぞく', readingKo: '카조쿠', meaningKo: '가족', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'にほん', readingKo: '니혼', meaningKo: '일본', pos: '명사', particleNote: '' },
        { jp: 'に', readingKo: '니', meaningKo: '~에 (위치)', pos: '조사', particleNote: '' },
        { jp: 'います', readingKo: '이마스', meaningKo: '있습니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['카조쿠 하 니혼 니 이마스', '카소쿠 와 니혼 니 이마스', '가조쿠 와 미혼 미 이마스'],
      distractorsMeaning: ['오늘 밤은 가족이랑 식사예요', '일본에 가', '어머니는 지금 가게에 계세요'],
    },
    {
      id: 'ext-u-78',
      level: 'advanced',
      jp: 'こんや は かぞく で ごはん です',
      jpCompact: 'こんやはかぞくでごはんです',
      readingKo: '콘야 와 카조쿠 데 고한 데스',
      readingParts: [
        { text: '콘야 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 카조쿠 데 고한 데스', isParticleHa: false },
      ],
      meaningKo: '오늘 밤은 가족이랑 식사예요',
      toneTag: '존댓말',
      situationTag: '밥 약속',
      nuanceNote: '조사 は는 "와", 단어 속 ごはん의 は는 "한"! 저녁 약속 거절·안부로 딱 맞아요.',
      acceptedTranscripts: ['こんやはかぞくでごはんです', '今夜は家族でご飯です'],
      tokens: [
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'かぞく', readingKo: '카조쿠', meaningKo: '가족', pos: '명사', particleNote: '' },
        { jp: 'で', readingKo: '데', meaningKo: '~함께, ~끼리', pos: '조사', particleNote: '' },
        { jp: 'ごはん', readingKo: '고한', meaningKo: '밥, 식사', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['콘야 하 카조쿠 데 고한 데스', '콘야 와 카소쿠 데 고완 데스', '곤야 와 가조쿠 테 코한 테스'],
      distractorsMeaning: ['가족은 일본에 있어요', '오늘 밤은 다 같이 초밥으로 할게요', '오늘 밤은 전골로 할게요'],
    },
    // --- ど ---
    {
      id: 'ext-u-79',
      level: 'beginner',
      jp: 'こども',
      jpCompact: 'こども',
      readingKo: '코도모',
      readingParts: [{ text: '코도모', isParticleHa: false }],
      meaningKo: '아이 / 어린이',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '가족·공원·학교 이야기에서 빠지지 않는 기본 명사예요.',
      acceptedTranscripts: ['こども', '子供', '子ども'],
      tokens: [{ jp: 'こども', readingKo: '코도모', meaningKo: '아이, 어린이', pos: '명사', particleNote: '' }],
      distractorsReading: ['코토모', '고도모', '코도무'],
      distractorsMeaning: ['가족', '연인 / 애인', '사람'],
    },
    {
      id: 'ext-u-80',
      level: 'intermediate',
      jp: 'おみせ は どこ です か',
      jpCompact: 'おみせはどこですか',
      readingKo: '오미세 와 도코 데스 카',
      readingParts: [
        { text: '오미세 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 도코 데스 카', isParticleHa: false },
      ],
      meaningKo: '가게는 어디인가요?',
      toneTag: '존댓말',
      situationTag: '장소/이동',
      nuanceNote: 'どこ(어디)만 알아도 여행 중 길 찾기 문장을 거의 다 만들 수 있어요!',
      acceptedTranscripts: ['おみせはどこですか', 'お店はどこですか'],
      tokens: [
        { jp: 'おみせ', readingKo: '오미세', meaningKo: '가게', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'どこ', readingKo: '도코', meaningKo: '어디', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['오미세 하 도코 데스 카', '오미제 와 토코 데스 카', '오미세 와 도고 테스 가'],
      distractorsMeaning: ['실례합니다, 물은 어디에 있나요?', '가게에 지금 사람도 많아요', '아이 / 어린이'],
    },
    {
      id: 'ext-u-81',
      level: 'advanced',
      jp: 'すみません おみず は どこ です か',
      jpCompact: 'すみませんおみずはどこですか',
      readingKo: '스미마센 오미즈 와 도코 데스 카',
      readingParts: [
        { text: '스미마센 오미즈 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 도코 데스 카', isParticleHa: false },
      ],
      meaningKo: '실례합니다, 물은 어디에 있나요?',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '셀프 물 코너가 있는 일본 식당·편의점에서 바로 써먹는 초실전 문장이에요.',
      acceptedTranscripts: ['すみませんおみずはどこですか', 'すみませんお水はどこですか'],
      tokens: [
        { jp: 'すみません', readingKo: '스미마센', meaningKo: '실례합니다', pos: '표현', particleNote: '' },
        { jp: 'おみず', readingKo: '오미즈', meaningKo: '물', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'どこ', readingKo: '도코', meaningKo: '어디', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니까', pos: '표현', particleNote: '' },
        { jp: 'か', readingKo: '카', meaningKo: '(의문)', pos: '조사', particleNote: '' },
      ],
      distractorsReading: ['스미마센 오미즈 하 도코 데스 카', '수미마젠 오미스 와 토코 데스 카', '스미마센 오니즈 와 도고 테스 가'],
      distractorsMeaning: ['가게는 어디인가요?', '실례합니다, 이것은 무엇인가요?', '물'],
    },
    // --- ぶ ---
    {
      id: 'ext-u-82',
      level: 'beginner',
      jp: 'ぜんぶ',
      jpCompact: 'ぜんぶ',
      readingKo: '젠부',
      readingParts: [{ text: '젠부', isParticleHa: false }],
      meaningKo: '전부 / 다',
      toneTag: '중립/공통',
      situationTag: '일상 대화',
      nuanceNote: '한자어 "전부"와 소리가 똑같아 바로 외우고 바로 쓸 수 있어요.',
      acceptedTranscripts: ['ぜんぶ', '全部'],
      tokens: [{ jp: 'ぜんぶ', readingKo: '젠부', meaningKo: '전부, 모두', pos: '명사', particleNote: '' }],
      distractorsReading: ['센부', '젠후', '젠무'],
      distractorsMeaning: ['조금', '전혀', '아직'],
    },
    {
      id: 'ext-u-83',
      level: 'intermediate',
      jp: 'これ ぜんぶ おいしい です',
      jpCompact: 'これぜんぶおいしいです',
      readingKo: '코레 젠부 오이시이 데스',
      readingParts: [{ text: '코레 젠부 오이시이 데스', isParticleHa: false }],
      meaningKo: '이거 전부 맛있어요',
      toneTag: '존댓말',
      situationTag: '식당/주문',
      nuanceNote: '반찬이나 디저트 여러 개를 한 번에 칭찬할 때 정말 기분 좋은 한마디예요.',
      acceptedTranscripts: ['これぜんぶおいしいです', 'これ全部美味しいです'],
      tokens: [
        { jp: 'これ', readingKo: '코레', meaningKo: '이것', pos: '명사', particleNote: '' },
        { jp: 'ぜんぶ', readingKo: '젠부', meaningKo: '전부, 다', pos: '명사', particleNote: '' },
        { jp: 'おいしい', readingKo: '오이시이', meaningKo: '맛있다', pos: '형용사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['코레 센부 오이시이 데스', '고레 젠후 오이지이 데스', '코레 젠무 오이시 테스'],
      distractorsMeaning: ['다 문제없어요 / 전부 괜찮아요', '이거 맛있어요', '전부 / 다'],
    },
    {
      id: 'ext-u-84',
      level: 'advanced',
      jp: 'ぜんぶ もんだいない です',
      jpCompact: 'ぜんぶもんだいないです',
      readingKo: '젠부 몬다이나이 데스',
      readingParts: [{ text: '젠부 몬다이나이 데스', isParticleHa: false }],
      meaningKo: '다 문제없어요 / 전부 괜찮아요',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: '여행이나 일할 때 확인받고 "다 문제없어요!"라고 답하는 실전 한마디예요.',
      acceptedTranscripts: ['ぜんぶもんだいないです', '全部問題ないです'],
      tokens: [
        { jp: 'ぜんぶ', readingKo: '젠부', meaningKo: '전부, 다', pos: '명사', particleNote: '' },
        { jp: 'もんだいない', readingKo: '몬다이나이', meaningKo: '문제없다', pos: '표현', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['센부 몬다이나이 데스', '젠후 몬타이나이 데스', '젠부 본다이나이 테스'],
      distractorsMeaning: ['이거 전부 맛있어요', '전부 / 다', '가게는 어디인가요?'],
    },
    // --- ぼ ---
    {
      id: 'ext-u-85',
      level: 'beginner',
      jp: 'ぼく',
      jpCompact: 'ぼく',
      readingKo: '보쿠',
      readingParts: [{ text: '보쿠', isParticleHa: false }],
      meaningKo: '나 / 저 (남성)',
      toneTag: '반말/친한 형·친구',
      situationTag: '일상 대화',
      nuanceNote: '남자 화자가 친구·선배·연상에게 친근하면서도 부드럽게 쓰는 1인칭이에요.',
      acceptedTranscripts: ['ぼく', '僕'],
      tokens: [{ jp: 'ぼく', readingKo: '보쿠', meaningKo: '나, 저 (남성)', pos: '명사', particleNote: '' }],
      distractorsReading: ['호쿠', '보구', '도쿠'],
      distractorsMeaning: ['그', '사람', '연인 / 애인'],
    },
    {
      id: 'ext-u-86',
      level: 'intermediate',
      jp: 'ぼく は かんこくじん です',
      jpCompact: 'ぼくはかんこくじんです',
      readingKo: '보쿠 와 칸코쿠진 데스',
      readingParts: [
        { text: '보쿠 ', isParticleHa: false },
        { text: '와', isParticleHa: true, label: '조사 は→와' },
        { text: ' 칸코쿠진 데스', isParticleHa: false },
      ],
      meaningKo: '저는 한국인입니다',
      toneTag: '존댓말',
      situationTag: '일상 대화',
      nuanceNote: 'わたし 없이 ぼ 한 글자만 해금해도 자연스러운 자기소개가 완성돼요!',
      acceptedTranscripts: ['ぼくはかんこくじんです', '僕は韓国人です'],
      tokens: [
        { jp: 'ぼく', readingKo: '보쿠', meaningKo: '나, 저 (남성)', pos: '명사', particleNote: '' },
        { jp: 'は', readingKo: '와', meaningKo: '~은/는', pos: '조사', particleNote: '조사 は는 "와"로 발음' },
        { jp: 'かんこくじん', readingKo: '칸코쿠진', meaningKo: '한국인', pos: '명사', particleNote: '' },
        { jp: 'です', readingKo: '데스', meaningKo: '~입니다', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['보쿠 하 칸코쿠진 데스', '호쿠 와 간코쿠신 데스', '보구 와 칸고쿠진 테스'],
      distractorsMeaning: ['저도 오늘 밤 밥 먹으러 갈래요', '그는 정말로 좋은 사람이에요', '한국'],
    },
    {
      id: 'ext-u-87',
      level: 'advanced',
      jp: 'ぼく も こんや ごはん に いく',
      jpCompact: 'ぼくもこんやごはんにいく',
      readingKo: '보쿠 모 콘야 고한 니 이쿠',
      readingParts: [{ text: '보쿠 모 콘야 고한 니 이쿠', isParticleHa: false }],
      meaningKo: '나도 오늘 밤 밥 먹으러 갈래',
      toneTag: '반말/친한 형·친구',
      situationTag: '밥 약속',
      nuanceNote: '단어 속 ごはん의 は는 조사가 아니라 "한"으로 읽어요. 친근한 모임 답장으로 딱이에요.',
      acceptedTranscripts: ['ぼくもこんやごはんにいく', '僕も今夜ご飯に行く'],
      tokens: [
        { jp: 'ぼく', readingKo: '보쿠', meaningKo: '나 (남성)', pos: '명사', particleNote: '' },
        { jp: 'も', readingKo: '모', meaningKo: '~도', pos: '조사', particleNote: '' },
        { jp: 'こんや', readingKo: '콘야', meaningKo: '오늘 밤', pos: '명사', particleNote: '' },
        { jp: 'ごはん', readingKo: '고한', meaningKo: '밥, 식사', pos: '명사', particleNote: '단어 속 は는 "하"로 발음' },
        { jp: 'に', readingKo: '니', meaningKo: '~하러, ~에', pos: '조사', particleNote: '' },
        { jp: 'いく', readingKo: '이쿠', meaningKo: '가다, 갈래', pos: '표현', particleNote: '' },
      ],
      distractorsReading: ['보쿠 모 콘야 고완 니 이쿠', '호쿠 무 곤야 코한 니 이구', '보구 모 콘야 고한 미 이쿠'],
      distractorsMeaning: ['저는 한국인입니다', '오늘 밤 저녁 먹으러 갈래?', '오늘 밤은 다 같이 초밥으로 할게요'],
    },

    // ==================== 확장 실생활 다채로운 120문장 (ext-r-001 ~ 120) ====================
    {
      "id": "ext-r-001",
      "level": "beginner",
      "jp": "ごちそうさま",
      "jpCompact": "ごちそうさま",
      "readingKo": "고치소우사마",
      "readingParts": [
        {
          "text": "고치소우사마",
          "isParticleHa": false
        }
      ],
      "meaningKo": "잘 먹었습니다",
      "toneTag": "중립/공통",
      "situationTag": "식당/주문",
      "nuanceNote": "식사를 마치고 나서 감사를 전하는 기본 인사예요.",
      "acceptedTranscripts": [
        "ごちそうさま",
        "ご馳走様"
      ],
      "tokens": [
        {
          "jp": "ごちそうさま",
          "readingKo": "고치소우사마",
          "meaningKo": "잘 먹었습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "고치소오사마",
        "시리마센",
        "키 오 츠케테"
      ],
      "distractorsMeaning": [
        "안심했어요 / 다행이에요",
        "지하철",
        "편지"
      ]
    },
    {
      "id": "ext-r-002",
      "level": "beginner",
      "jp": "いただきます",
      "jpCompact": "いただきます",
      "readingKo": "이타다키마스",
      "readingParts": [
        {
          "text": "이타다키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "잘 먹겠습니다",
      "toneTag": "중립/공통",
      "situationTag": "식당/주문",
      "nuanceNote": "밥을 먹기 직전에 두 손을 모으고 말하는 인사예요.",
      "acceptedTranscripts": [
        "いただきます",
        "頂きます"
      ],
      "tokens": [
        {
          "jp": "いただきます",
          "readingKo": "이타다키마스",
          "meaningKo": "잘 먹겠습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "에타다키마스",
        "이타다키마즈",
        "와스레마시타"
      ],
      "distractorsMeaning": [
        "기대돼요",
        "공원",
        "만화"
      ]
    },
    {
      "id": "ext-r-003",
      "level": "beginner",
      "jp": "どう いたしまして",
      "jpCompact": "どういたしまして",
      "readingKo": "도우 이타시마시테",
      "readingParts": [
        {
          "text": "도우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이타시마시테",
          "isParticleHa": false
        }
      ],
      "meaningKo": "천만에요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "상대방이 고맙다고 했을 때 정중하게 답하는 표현이에요.",
      "acceptedTranscripts": [
        "どういたしまして",
        "どう致しまして"
      ],
      "tokens": [
        {
          "jp": "どう",
          "readingKo": "도우",
          "meaningKo": "어떻게",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いたしまして",
          "readingKo": "이타시마시테",
          "meaningKo": "천만에요 (겸양)",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "도오 이타시마시테",
        "도우 에타시마시테",
        "시츠레이 시마스"
      ],
      "distractorsMeaning": [
        "다음에 또 봐요!",
        "영화관",
        "호수"
      ]
    },
    {
      "id": "ext-r-004",
      "level": "beginner",
      "jp": "おやすみなさい",
      "jpCompact": "おやすみなさい",
      "readingKo": "오야스미나사이",
      "readingParts": [
        {
          "text": "오야스미나사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "안녕히 주무세요",
      "toneTag": "존댓말",
      "situationTag": "밤 인사",
      "nuanceNote": "おやすみ보다 한 단계 정중한 밤 인사예요.",
      "acceptedTranscripts": [
        "おやすみなさい",
        "お休みなさい"
      ],
      "tokens": [
        {
          "jp": "おやすみなさい",
          "readingKo": "오야스미나사이",
          "meaningKo": "안녕히 주무세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "워야스미나사이",
        "오야스미나사에",
        "오야즈미나사이"
      ],
      "distractorsMeaning": [
        "조심해서 가세요",
        "달걀 / 계란",
        "크다"
      ]
    },
    {
      "id": "ext-r-005",
      "level": "beginner",
      "jp": "おかえりなさい",
      "jpCompact": "おかえりなさい",
      "readingKo": "오카에리나사이",
      "readingParts": [
        {
          "text": "오카에리나사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "어서 오세요 (귀가)",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "집에 돌아온 가족이나 친구를 따뜻하게 맞는 인사예요.",
      "acceptedTranscripts": [
        "おかえりなさい",
        "お帰りなさい"
      ],
      "tokens": [
        {
          "jp": "おかえりなさい",
          "readingKo": "오카에리나사이",
          "meaningKo": "다녀오셨어요 / 어서 오세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "워카에리나사이",
        "오카헤리나사이",
        "오카에리나사에"
      ],
      "distractorsMeaning": [
        "도와드릴게요!",
        "생선 / 물고기",
        "작다"
      ]
    },
    {
      "id": "ext-r-006",
      "level": "beginner",
      "jp": "わかりました",
      "jpCompact": "わかりました",
      "readingKo": "와카리마시타",
      "readingParts": [
        {
          "text": "와카리마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "알겠습니다",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "설명을 이해했거나 요청을 수락했을 때 써요.",
      "acceptedTranscripts": [
        "わかりました",
        "分かりました"
      ],
      "tokens": [
        {
          "jp": "わかりました",
          "readingKo": "와카리마시타",
          "meaningKo": "알았습니다 / 알겠습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "하카리마시타",
        "와가리마시타",
        "타노시미 데스"
      ],
      "distractorsMeaning": [
        "잠깐 기다릴게요",
        "채소 / 야채",
        "새롭다 / 새것이다"
      ]
    },
    {
      "id": "ext-r-007",
      "level": "beginner",
      "jp": "わかりません",
      "jpCompact": "わかりません",
      "readingKo": "와카리마센",
      "readingParts": [
        {
          "text": "와카리마센",
          "isParticleHa": false
        }
      ],
      "meaningKo": "모르겠어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "이해하지 못했거나 모를 때 솔직하게 말하는 표현이에요.",
      "acceptedTranscripts": [
        "わかりません",
        "分かりません"
      ],
      "tokens": [
        {
          "jp": "わかりません",
          "readingKo": "와카리마센",
          "meaningKo": "모릅니다 / 모르겠어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "하카리마센",
        "와가리마센",
        "마타 콘도 네"
      ],
      "distractorsMeaning": [
        "늦었어요 미안해요",
        "사과",
        "오래되다 / 낡다"
      ]
    },
    {
      "id": "ext-r-008",
      "level": "beginner",
      "jp": "しりません",
      "jpCompact": "しりません",
      "readingKo": "시리마센",
      "readingParts": [
        {
          "text": "시리마센",
          "isParticleHa": false
        }
      ],
      "meaningKo": "몰라요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "정보나 사실 자체를 알지 못한다고 말할 때 써요.",
      "acceptedTranscripts": [
        "しりません",
        "知りません"
      ],
      "tokens": [
        {
          "jp": "しりません",
          "readingKo": "시리마센",
          "meaningKo": "모릅니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "키 오 츠케테",
        "히코우키",
        "린고"
      ],
      "distractorsMeaning": [
        "오래 기다리셨죠",
        "약",
        "세수를 해요"
      ]
    },
    {
      "id": "ext-r-009",
      "level": "beginner",
      "jp": "わすれました",
      "jpCompact": "わすれました",
      "readingKo": "와스레마시타",
      "readingParts": [
        {
          "text": "와스레마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "잊어버렸어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "물건을 두고 왔거나 기억이 안 날 때 자주 써요.",
      "acceptedTranscripts": [
        "わすれました",
        "忘れました"
      ],
      "tokens": [
        {
          "jp": "わすれました",
          "readingKo": "와스레마시타",
          "meaningKo": "잊었습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "하스레마시타",
        "와즈레마시타",
        "테츠다이마스 요"
      ],
      "distractorsMeaning": [
        "신경 쓰지 마",
        "머리",
        "이를 닦아요 / 양치해요"
      ]
    },
    {
      "id": "ext-r-010",
      "level": "beginner",
      "jp": "しつれい します",
      "jpCompact": "しつれいします",
      "readingKo": "시츠레이 시마스",
      "readingParts": [
        {
          "text": "시츠레이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "실례합니다 (들어가거나 나올 때)",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "사무실이나 방에 들어갈 때, 전화를 끊을 때도 써요.",
      "acceptedTranscripts": [
        "しつれいします",
        "失礼します"
      ],
      "tokens": [
        {
          "jp": "しつれい",
          "readingKo": "시츠레이",
          "meaningKo": "실례",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "시츠레에 시마스",
        "시츠레이 시마즈",
        "스코시 마치마스"
      ],
      "distractorsMeaning": [
        "벚꽃",
        "안경",
        "일찍 잘게요"
      ]
    },
    {
      "id": "ext-r-011",
      "level": "beginner",
      "jp": "ざんねん です",
      "jpCompact": "ざんねんです",
      "readingKo": "잔넨 데스",
      "readingParts": [
        {
          "text": "잔넨",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "아쉽네요 / 유감이에요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "기대한 일이 안 됐을 때 부드럽게 아쉬움을 전해요.",
      "acceptedTranscripts": [
        "ざんねんです",
        "残念です"
      ],
      "tokens": [
        {
          "jp": "ざんねん",
          "readingKo": "잔넨",
          "meaningKo": "아쉬움, 유감",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "잔넨 데즈",
        "오쿠레마시타 고멘",
        "에이가칸"
      ],
      "distractorsMeaning": [
        "비행기",
        "시계",
        "집에 돌아가요"
      ]
    },
    {
      "id": "ext-r-012",
      "level": "beginner",
      "jp": "あんしん しました",
      "jpCompact": "あんしんしました",
      "readingKo": "안신 시마시타",
      "readingParts": [
        {
          "text": "안신",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "안심했어요 / 다행이에요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "걱정이 풀렸을 때 마음을 놓으며 쓰는 표현이에요.",
      "acceptedTranscripts": [
        "あんしんしました",
        "安心しました"
      ],
      "tokens": [
        {
          "jp": "あんしん",
          "readingKo": "안신",
          "meaningKo": "안심",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "しました",
          "readingKo": "시마시타",
          "meaningKo": "했습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오마타세 시마시타",
        "타마고",
        "토케이"
      ],
      "distractorsMeaning": [
        "지하철",
        "편지",
        "신발을 벗어요"
      ]
    },
    {
      "id": "ext-r-013",
      "level": "beginner",
      "jp": "たのしみ です",
      "jpCompact": "たのしみです",
      "readingKo": "타노시미 데스",
      "readingParts": [
        {
          "text": "타노시미",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "기대돼요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "여행이나 약속처럼 앞으로 다가올 좋은 일을 기다릴 때 써요.",
      "acceptedTranscripts": [
        "たのしみです",
        "楽しみです"
      ],
      "tokens": [
        {
          "jp": "たのしみ",
          "readingKo": "타노시미",
          "meaningKo": "기대, 즐거움",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "타노시미 데즈",
        "키 니 시나이 데",
        "사카나"
      ],
      "distractorsMeaning": [
        "공원",
        "만화",
        "창문을 열어요"
      ]
    },
    {
      "id": "ext-r-014",
      "level": "beginner",
      "jp": "また こんど ね",
      "jpCompact": "またこんどね",
      "readingKo": "마타 콘도 네",
      "readingParts": [
        {
          "text": "마타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "콘도",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "다음에 또 보자!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "일상 대화",
      "nuanceNote": "기약 없는 가벼운 작별 인사로 정말 자주 써요.",
      "acceptedTranscripts": [
        "またこんどね",
        "また今度ね"
      ],
      "tokens": [
        {
          "jp": "また",
          "readingKo": "마타",
          "meaningKo": "또",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "こんど",
          "readingKo": "콘도",
          "meaningKo": "다음번",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "사쿠라",
        "야사이",
        "만가"
      ],
      "distractorsMeaning": [
        "영화관",
        "호수",
        "불을 꺼요"
      ]
    },
    {
      "id": "ext-r-015",
      "level": "beginner",
      "jp": "き を つけて",
      "jpCompact": "きをつけて",
      "readingKo": "키 오 츠케테",
      "readingParts": [
        {
          "text": "키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠케테",
          "isParticleHa": false
        }
      ],
      "meaningKo": "조심해서 가!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "건강/배려",
      "nuanceNote": "헤어질 때 몸이나 길을 조심하라고 챙기는 따뜻한 말이에요.",
      "acceptedTranscripts": [
        "きをつけて",
        "気を付けて"
      ],
      "tokens": [
        {
          "jp": "き",
          "readingKo": "키",
          "meaningKo": "마음, 신경",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "つけて",
          "readingKo": "츠케테",
          "meaningKo": "쓰고, 조심해",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "키 워 츠케테",
        "히코우키",
        "린고"
      ],
      "distractorsMeaning": [
        "달걀 / 계란",
        "크다",
        "불을 켜요"
      ]
    },
    {
      "id": "ext-r-016",
      "level": "beginner",
      "jp": "てつだいます よ",
      "jpCompact": "てつだいますよ",
      "readingKo": "테츠다이마스 요",
      "readingParts": [
        {
          "text": "테츠다이마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "요",
          "isParticleHa": false
        }
      ],
      "meaningKo": "도와드릴게요!",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "무거운 짐이나 일을 볼 때 먼저 손 내밀며 쓰는 말이에요.",
      "acceptedTranscripts": [
        "てつだいますよ",
        "手伝いますよ"
      ],
      "tokens": [
        {
          "jp": "てつだいます",
          "readingKo": "테츠다이마스",
          "meaningKo": "도와줍니다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "よ",
          "readingKo": "요",
          "meaningKo": "~요 (알려줌)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "테츠다에마스 요",
        "테츠다이마즈 요",
        "치카테츠"
      ],
      "distractorsMeaning": [
        "생선 / 물고기",
        "작다",
        "오른쪽으로 꺾어요"
      ]
    },
    {
      "id": "ext-r-017",
      "level": "beginner",
      "jp": "すこし まちます",
      "jpCompact": "すこしまちます",
      "readingKo": "스코시 마치마스",
      "readingParts": [
        {
          "text": "스코시",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "마치마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "잠깐 기다릴게요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "줄을 서거나 친구를 기다릴 때 가볍게 건네요.",
      "acceptedTranscripts": [
        "すこしまちます",
        "少し待ちます"
      ],
      "tokens": [
        {
          "jp": "すこし",
          "readingKo": "스코시",
          "meaningKo": "조금",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "まちます",
          "readingKo": "마치마스",
          "meaningKo": "기다립니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "즈코시 마치마즈",
        "코우엔",
        "아타마"
      ],
      "distractorsMeaning": [
        "채소 / 야채",
        "새롭다 / 새것이다",
        "왼쪽에 있어요"
      ]
    },
    {
      "id": "ext-r-018",
      "level": "beginner",
      "jp": "おくれました ごめん",
      "jpCompact": "おくれましたごめん",
      "readingKo": "오쿠레마시타 고멘",
      "readingParts": [
        {
          "text": "오쿠레마시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "고멘",
          "isParticleHa": false
        }
      ],
      "meaningKo": "늦어서 미안해!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "일상 대화",
      "nuanceNote": "약속 시간에 늦어 미안하다고 전할 때 쓰는 말이에요.",
      "acceptedTranscripts": [
        "おくれましたごめん",
        "遅れましたごめん"
      ],
      "tokens": [
        {
          "jp": "おくれました",
          "readingKo": "오쿠레마시타",
          "meaningKo": "늦었습니다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ごめん",
          "readingKo": "고멘",
          "meaningKo": "미안해",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "워쿠레마시타 고멘",
        "에이가칸",
        "메가네"
      ],
      "distractorsMeaning": [
        "사과",
        "오래되다 / 낡다",
        "배를 타요"
      ]
    },
    {
      "id": "ext-r-019",
      "level": "beginner",
      "jp": "おまたせ しました",
      "jpCompact": "おまたせしました",
      "readingKo": "오마타세 시마시타",
      "readingParts": [
        {
          "text": "오마타세",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "오래 기다리셨죠",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "약속에 늦었거나 직원이 음식을 가져다줄 때 자주 써요.",
      "acceptedTranscripts": [
        "おまたせしました",
        "お待たせしました"
      ],
      "tokens": [
        {
          "jp": "おまたせ",
          "readingKo": "오마타세",
          "meaningKo": "기다리게 함",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "しました",
          "readingKo": "시마시타",
          "meaningKo": "했습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "워마타세 시마시타",
        "타마고",
        "토케이"
      ],
      "distractorsMeaning": [
        "약",
        "세수를 해요",
        "길을 잃었어요"
      ]
    },
    {
      "id": "ext-r-020",
      "level": "beginner",
      "jp": "き に しない で",
      "jpCompact": "きにしないで",
      "readingKo": "키 니 시나이 데",
      "readingParts": [
        {
          "text": "키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시나이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        }
      ],
      "meaningKo": "신경 쓰지 마",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "건강/배려",
      "nuanceNote": "미안해하는 친구를 편하게 위로할 때 쓰는 말이에요.",
      "acceptedTranscripts": [
        "きにしないで",
        "気にしないで"
      ],
      "tokens": [
        {
          "jp": "き",
          "readingKo": "키",
          "meaningKo": "신경",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "しない",
          "readingKo": "시나이",
          "meaningKo": "하지 않다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~하지 마",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "키 니 시나에 데",
        "사카나",
        "테가미"
      ],
      "distractorsMeaning": [
        "머리",
        "이를 닦아요 / 양치해요",
        "역은 먼가요?"
      ]
    },
    {
      "id": "ext-r-021",
      "level": "beginner",
      "jp": "さくら",
      "jpCompact": "さくら",
      "readingKo": "사쿠라",
      "readingParts": [
        {
          "text": "사쿠라",
          "isParticleHa": false
        }
      ],
      "meaningKo": "벚꽃",
      "toneTag": "중립/공통",
      "situationTag": "날씨/계절",
      "nuanceNote": "봄을 대표하는 일본어 대표 단어예요.",
      "acceptedTranscripts": [
        "さくら",
        "桜"
      ],
      "tokens": [
        {
          "jp": "さくら",
          "readingKo": "사쿠라",
          "meaningKo": "벚꽃",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "야사이",
        "만가",
        "하 오 미가키마스"
      ],
      "distractorsMeaning": [
        "안경",
        "일찍 잘게요",
        "밥을 지어요 / 요리해요"
      ]
    },
    {
      "id": "ext-r-022",
      "level": "beginner",
      "jp": "ひこうき",
      "jpCompact": "ひこうき",
      "readingKo": "히코우키",
      "readingParts": [
        {
          "text": "히코우키",
          "isParticleHa": false
        }
      ],
      "meaningKo": "비행기",
      "toneTag": "중립/공통",
      "situationTag": "장소/이동",
      "nuanceNote": "여행할 때 꼭 쓰는 교통 수단 단어예요.",
      "acceptedTranscripts": [
        "ひこうき",
        "飛行機"
      ],
      "tokens": [
        {
          "jp": "ひこうき",
          "readingKo": "히코우키",
          "meaningKo": "비행기",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "히코오키",
        "린고",
        "미즈우미"
      ],
      "distractorsMeaning": [
        "시계",
        "집에 돌아가요",
        "설거지를 해요"
      ]
    },
    {
      "id": "ext-r-023",
      "level": "beginner",
      "jp": "ちかてつ",
      "jpCompact": "ちかてつ",
      "readingKo": "치카테츠",
      "readingParts": [
        {
          "text": "치카테츠",
          "isParticleHa": false
        }
      ],
      "meaningKo": "지하철",
      "toneTag": "중립/공통",
      "situationTag": "장소/이동",
      "nuanceNote": "일본 도시 여행에서 매일 보게 되는 단어예요.",
      "acceptedTranscripts": [
        "ちかてつ",
        "地下鉄"
      ],
      "tokens": [
        {
          "jp": "ちかてつ",
          "readingKo": "치카테츠",
          "meaningKo": "지하철",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "치가테츠",
        "쿠스리",
        "오오키이"
      ],
      "distractorsMeaning": [
        "편지",
        "신발을 벗어요",
        "많이 먹었어요"
      ]
    },
    {
      "id": "ext-r-024",
      "level": "beginner",
      "jp": "こうえん",
      "jpCompact": "こうえん",
      "readingKo": "코우엔",
      "readingParts": [
        {
          "text": "코우엔",
          "isParticleHa": false
        }
      ],
      "meaningKo": "공원",
      "toneTag": "중립/공통",
      "situationTag": "장소/이동",
      "nuanceNote": "산책이나 휴식을 즐길 때 자주 가는 장소예요.",
      "acceptedTranscripts": [
        "こうえん",
        "公園"
      ],
      "tokens": [
        {
          "jp": "こうえん",
          "readingKo": "코우엔",
          "meaningKo": "공원",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코오엔",
        "아타마",
        "치이사이"
      ],
      "distractorsMeaning": [
        "만화",
        "창문을 열어요",
        "배고파요"
      ]
    },
    {
      "id": "ext-r-025",
      "level": "beginner",
      "jp": "えいがかん",
      "jpCompact": "えいがかん",
      "readingKo": "에이가칸",
      "readingParts": [
        {
          "text": "에이가칸",
          "isParticleHa": false
        }
      ],
      "meaningKo": "영화관",
      "toneTag": "중립/공통",
      "situationTag": "취미/여가",
      "nuanceNote": "주말 약속 잡을 때 자주 쓰는 장소 이름이에요.",
      "acceptedTranscripts": [
        "えいがかん",
        "映画館"
      ],
      "tokens": [
        {
          "jp": "えいがかん",
          "readingKo": "에이가칸",
          "meaningKo": "영화관",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "헤이가칸",
        "에에가칸",
        "메가네"
      ],
      "distractorsMeaning": [
        "호수",
        "불을 꺼요",
        "목말라요"
      ]
    },
    {
      "id": "ext-r-026",
      "level": "beginner",
      "jp": "たまご",
      "jpCompact": "たまご",
      "readingKo": "타마고",
      "readingParts": [
        {
          "text": "타마고",
          "isParticleHa": false
        }
      ],
      "meaningKo": "달걀 / 계란",
      "toneTag": "중립/공통",
      "situationTag": "식당/주문",
      "nuanceNote": "아침 식사나 라멘 토핑 주문할 때 자주 써요.",
      "acceptedTranscripts": [
        "たまご",
        "卵"
      ],
      "tokens": [
        {
          "jp": "たまご",
          "readingKo": "타마고",
          "meaningKo": "달걀",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "토케이",
        "후루이",
        "덴키 오 케시마스"
      ],
      "distractorsMeaning": [
        "크다",
        "불을 켜요",
        "머리가 아파요"
      ]
    },
    {
      "id": "ext-r-027",
      "level": "beginner",
      "jp": "さかな",
      "jpCompact": "さかな",
      "readingKo": "사카나",
      "readingParts": [
        {
          "text": "사카나",
          "isParticleHa": false
        }
      ],
      "meaningKo": "생선 / 물고기",
      "toneTag": "중립/공통",
      "situationTag": "식당/주문",
      "nuanceNote": "일본 식문화에서 빼놓을 수 없는 기본 단어예요.",
      "acceptedTranscripts": [
        "さかな",
        "魚"
      ],
      "tokens": [
        {
          "jp": "さかな",
          "readingKo": "사카나",
          "meaningKo": "생선",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "사가나",
        "테가미",
        "카오 오 아라이마스"
      ],
      "distractorsMeaning": [
        "작다",
        "오른쪽으로 꺾어요",
        "슬슬 졸려요"
      ]
    },
    {
      "id": "ext-r-028",
      "level": "beginner",
      "jp": "やさい",
      "jpCompact": "やさい",
      "readingKo": "야사이",
      "readingParts": [
        {
          "text": "야사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "채소 / 야채",
      "toneTag": "중립/공통",
      "situationTag": "식당/주문",
      "nuanceNote": "장보기나 메뉴 고를 때 자주 보여요.",
      "acceptedTranscripts": [
        "やさい",
        "野菜"
      ],
      "tokens": [
        {
          "jp": "やさい",
          "readingKo": "야사이",
          "meaningKo": "채소",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "야사에",
        "만가",
        "하 오 미가키마스"
      ],
      "distractorsMeaning": [
        "새롭다 / 새것이다",
        "왼쪽에 있어요",
        "약을 먹었어요"
      ]
    },
    {
      "id": "ext-r-029",
      "level": "beginner",
      "jp": "りんご",
      "jpCompact": "りんご",
      "readingKo": "린고",
      "readingParts": [
        {
          "text": "린고",
          "isParticleHa": false
        }
      ],
      "meaningKo": "사과",
      "toneTag": "중립/공통",
      "situationTag": "식당/주문",
      "nuanceNote": "과일 이름 중 가장 먼저 익히기 좋은 단어예요.",
      "acceptedTranscripts": [
        "りんご",
        "林檎"
      ],
      "tokens": [
        {
          "jp": "りんご",
          "readingKo": "린고",
          "meaningKo": "사과",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "미즈우미",
        "하야쿠 네마스",
        "히다리 니 아리마스"
      ],
      "distractorsMeaning": [
        "오래되다 / 낡다",
        "배를 타요",
        "정말 기뻐요"
      ]
    },
    {
      "id": "ext-r-030",
      "level": "beginner",
      "jp": "くすり",
      "jpCompact": "くすり",
      "readingKo": "쿠스리",
      "readingParts": [
        {
          "text": "쿠스리",
          "isParticleHa": false
        }
      ],
      "meaningKo": "약",
      "toneTag": "중립/공통",
      "situationTag": "건강/배려",
      "nuanceNote": "몸이 아플 때나 약국 갈 때 꼭 필요한 단어예요.",
      "acceptedTranscripts": [
        "くすり",
        "薬"
      ],
      "tokens": [
        {
          "jp": "くすり",
          "readingKo": "쿠스리",
          "meaningKo": "약",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "쿠즈리",
        "오오키이",
        "이에 니 카에리마스"
      ],
      "distractorsMeaning": [
        "세수를 해요",
        "길을 잃었어요",
        "비가 와요 / 내려요"
      ]
    },
    {
      "id": "ext-r-031",
      "level": "beginner",
      "jp": "あたま",
      "jpCompact": "あたま",
      "readingKo": "아타마",
      "readingParts": [
        {
          "text": "아타마",
          "isParticleHa": false
        }
      ],
      "meaningKo": "머리",
      "toneTag": "중립/공통",
      "situationTag": "건강/배려",
      "nuanceNote": "두통이나 생각을 말할 때 쓰는 신체 단어예요.",
      "acceptedTranscripts": [
        "あたま",
        "頭"
      ],
      "tokens": [
        {
          "jp": "あたま",
          "readingKo": "아타마",
          "meaningKo": "머리",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "치이사이",
        "쿠츠 오 누기마스",
        "미치 니 마요이마시타"
      ],
      "distractorsMeaning": [
        "이를 닦아요 / 양치해요",
        "역은 먼가요?",
        "비가 그쳤어요"
      ]
    },
    {
      "id": "ext-r-032",
      "level": "beginner",
      "jp": "めがね",
      "jpCompact": "めがね",
      "readingKo": "메가네",
      "readingParts": [
        {
          "text": "메가네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "안경",
      "toneTag": "중립/공통",
      "situationTag": "일상 대화",
      "nuanceNote": "물건을 찾거나 외모를 묘사할 때 자주 써요.",
      "acceptedTranscripts": [
        "めがね",
        "眼鏡"
      ],
      "tokens": [
        {
          "jp": "めがね",
          "readingKo": "메가네",
          "meaningKo": "안경",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아타라시이",
        "마도 오 아케마스",
        "에키 와 토오이 데스 카"
      ],
      "distractorsMeaning": [
        "일찍 잘게요",
        "밥을 지어요 / 요리해요",
        "눈이 내려요"
      ]
    },
    {
      "id": "ext-r-033",
      "level": "beginner",
      "jp": "とけい",
      "jpCompact": "とけい",
      "readingKo": "토케이",
      "readingParts": [
        {
          "text": "토케이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "시계",
      "toneTag": "중립/공통",
      "situationTag": "시간 묻기",
      "nuanceNote": "손목시계와 벽시계 모두 とけい라고 불러요.",
      "acceptedTranscripts": [
        "とけい",
        "時計"
      ],
      "tokens": [
        {
          "jp": "とけい",
          "readingKo": "토케이",
          "meaningKo": "시계",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "토케에",
        "후루이",
        "덴키 오 케시마스"
      ],
      "distractorsMeaning": [
        "집에 돌아가요",
        "설거지를 해요",
        "날씨가 좋네요"
      ]
    },
    {
      "id": "ext-r-034",
      "level": "beginner",
      "jp": "てがみ",
      "jpCompact": "てがみ",
      "readingKo": "테가미",
      "readingParts": [
        {
          "text": "테가미",
          "isParticleHa": false
        }
      ],
      "meaningKo": "편지",
      "toneTag": "중립/공통",
      "situationTag": "취미/여가",
      "nuanceNote": "감사를 전하거나 우편을 보낼 때 쓰는 단어예요.",
      "acceptedTranscripts": [
        "てがみ",
        "手紙"
      ],
      "tokens": [
        {
          "jp": "てがみ",
          "readingKo": "테가미",
          "meaningKo": "편지",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "카오 오 아라이마스",
        "덴키 오 츠케마스",
        "오사라 오 아라이마스"
      ],
      "distractorsMeaning": [
        "신발을 벗어요",
        "많이 먹었어요",
        "구름이 많아요"
      ]
    },
    {
      "id": "ext-r-035",
      "level": "beginner",
      "jp": "まんが",
      "jpCompact": "まんが",
      "readingKo": "만가",
      "readingParts": [
        {
          "text": "만가",
          "isParticleHa": false
        }
      ],
      "meaningKo": "만화",
      "toneTag": "중립/공통",
      "situationTag": "취미/여가",
      "nuanceNote": "일본어 공부할 때도 읽기 좋은 취미 단어예요.",
      "acceptedTranscripts": [
        "まんが",
        "漫画"
      ],
      "tokens": [
        {
          "jp": "まんが",
          "readingKo": "만가",
          "meaningKo": "만화",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "하 오 미가키마스",
        "미기 니 마가리마스",
        "타쿠산 타베마시타"
      ],
      "distractorsMeaning": [
        "창문을 열어요",
        "배고파요",
        "음악을 들어요"
      ]
    },
    {
      "id": "ext-r-036",
      "level": "beginner",
      "jp": "みずうみ",
      "jpCompact": "みずうみ",
      "readingKo": "미즈우미",
      "readingParts": [
        {
          "text": "미즈우미",
          "isParticleHa": false
        }
      ],
      "meaningKo": "호수",
      "toneTag": "중립/공통",
      "situationTag": "날씨/계절",
      "nuanceNote": "みず(물)가 들어간 아름다운 자연 단어예요.",
      "acceptedTranscripts": [
        "みずうみ",
        "湖"
      ],
      "tokens": [
        {
          "jp": "みずうみ",
          "readingKo": "미즈우미",
          "meaningKo": "호수",
          "pos": "명사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "미즈오미",
        "하야쿠 네마스",
        "히다리 니 아리마스"
      ],
      "distractorsMeaning": [
        "불을 꺼요",
        "목말라요",
        "노래를 불러요"
      ]
    },
    {
      "id": "ext-r-037",
      "level": "beginner",
      "jp": "おおきい",
      "jpCompact": "おおきい",
      "readingKo": "오오키이",
      "readingParts": [
        {
          "text": "오오키이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "크다",
      "toneTag": "중립/공통",
      "situationTag": "일상 대화",
      "nuanceNote": "크기를 말할 때 가장 먼저 쓰는 기본 형용사예요.",
      "acceptedTranscripts": [
        "おおきい",
        "大きい"
      ],
      "tokens": [
        {
          "jp": "おおきい",
          "readingKo": "오오키이",
          "meaningKo": "크다",
          "pos": "형용사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "워워키이",
        "오오키에",
        "이에 니 카에리마스"
      ],
      "distractorsMeaning": [
        "불을 켜요",
        "머리가 아파요",
        "바다에서 수영해요"
      ]
    },
    {
      "id": "ext-r-038",
      "level": "beginner",
      "jp": "ちいさい",
      "jpCompact": "ちいさい",
      "readingKo": "치이사이",
      "readingParts": [
        {
          "text": "치이사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "작다",
      "toneTag": "중립/공통",
      "situationTag": "일상 대화",
      "nuanceNote": "おおきい(크다)의 반대말이에요.",
      "acceptedTranscripts": [
        "ちいさい",
        "小さい"
      ],
      "tokens": [
        {
          "jp": "ちいさい",
          "readingKo": "치이사이",
          "meaningKo": "작다",
          "pos": "형용사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "치에사에",
        "쿠츠 오 누기마스",
        "미치 니 마요이마시타"
      ],
      "distractorsMeaning": [
        "오른쪽으로 꺾어요",
        "슬슬 졸려요",
        "편지를 써요"
      ]
    },
    {
      "id": "ext-r-039",
      "level": "beginner",
      "jp": "あたらしい",
      "jpCompact": "あたらしい",
      "readingKo": "아타라시이",
      "readingParts": [
        {
          "text": "아타라시이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "새롭다 / 새것이다",
      "toneTag": "중립/공통",
      "situationTag": "쇼핑",
      "nuanceNote": "새 옷이나 새 물건을 살 때 자주 써요.",
      "acceptedTranscripts": [
        "あたらしい",
        "新しい"
      ],
      "tokens": [
        {
          "jp": "あたらしい",
          "readingKo": "아타라시이",
          "meaningKo": "새롭다",
          "pos": "형용사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아타라시에",
        "마도 오 아케마스",
        "에키 와 토오이 데스 카"
      ],
      "distractorsMeaning": [
        "왼쪽에 있어요",
        "약을 먹었어요",
        "공원을 걸어요"
      ]
    },
    {
      "id": "ext-r-040",
      "level": "beginner",
      "jp": "ふるい",
      "jpCompact": "ふるい",
      "readingKo": "후루이",
      "readingParts": [
        {
          "text": "후루이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "오래되다 / 낡다",
      "toneTag": "중립/공통",
      "situationTag": "일상 대화",
      "nuanceNote": "あたらしい의 반대말로, 사람 나이가 아니라 사물에 써요.",
      "acceptedTranscripts": [
        "ふるい",
        "古い"
      ],
      "tokens": [
        {
          "jp": "ふるい",
          "readingKo": "후루이",
          "meaningKo": "오래되다",
          "pos": "형용사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "후루에",
        "덴키 오 케시마스",
        "고한 오 츠쿠리마스"
      ],
      "distractorsMeaning": [
        "배를 타요",
        "정말 기뻐요",
        "친구랑 놀아요"
      ]
    },
    {
      "id": "ext-r-041",
      "level": "intermediate",
      "jp": "かお を あらいます",
      "jpCompact": "かおをあらいます",
      "readingKo": "카오 오 아라이마스",
      "readingParts": [
        {
          "text": "카오",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아라이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "세수를 해요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "아침 일과를 말할 때 가장 먼저 쓰는 표현이에요.",
      "acceptedTranscripts": [
        "かおをあらいます",
        "顔を洗います"
      ],
      "tokens": [
        {
          "jp": "かお",
          "readingKo": "카오",
          "meaningKo": "얼굴",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "あらいます",
          "readingKo": "아라이마스",
          "meaningKo": "씻습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "카워 워 아라이마스",
        "카오 오 아라에마스",
        "가오 오 아라이마스"
      ],
      "distractorsMeaning": [
        "길을 잃었어요",
        "비가 와요 / 내려요",
        "열쇠를 잊어버렸어요"
      ]
    },
    {
      "id": "ext-r-042",
      "level": "intermediate",
      "jp": "は を みがきます",
      "jpCompact": "はをみがきます",
      "readingKo": "하 오 미가키마스",
      "readingParts": [
        {
          "text": "하",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "미가키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이를 닦아요 / 양치해요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "は는 단어로는 이(치아)라는 뜻이에요.",
      "acceptedTranscripts": [
        "はをみがきます",
        "歯を磨きます"
      ],
      "tokens": [
        {
          "jp": "は",
          "readingKo": "하",
          "meaningKo": "이, 치아",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "みがきます",
          "readingKo": "미가키마스",
          "meaningKo": "닦습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "하 워 미가키마스",
        "하 오 미가키마즈",
        "미기 니 마가리마스"
      ],
      "distractorsMeaning": [
        "역은 먼가요?",
        "비가 그쳤어요",
        "우산을 챙겨요 / 들어요"
      ]
    },
    {
      "id": "ext-r-043",
      "level": "intermediate",
      "jp": "はやく ねます",
      "jpCompact": "はやくねます",
      "readingKo": "하야쿠 네마스",
      "readingParts": [
        {
          "text": "하야쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "일찍 잘게요",
      "toneTag": "존댓말",
      "situationTag": "밤 인사",
      "nuanceNote": "피곤하거나 내일 일정이 있을 때 자연스럽게 써요.",
      "acceptedTranscripts": [
        "はやくねます",
        "早く寝ます"
      ],
      "tokens": [
        {
          "jp": "はやく",
          "readingKo": "하야쿠",
          "meaningKo": "일찍",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "ねます",
          "readingKo": "네마스",
          "meaningKo": "잡니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "하야쿠 네마즈",
        "히다리 니 아리마스",
        "오나카 가 스키마시타"
      ],
      "distractorsMeaning": [
        "밥을 지어요 / 요리해요",
        "눈이 내려요",
        "안경을 써요"
      ]
    },
    {
      "id": "ext-r-044",
      "level": "intermediate",
      "jp": "いえ に かえります",
      "jpCompact": "いえにかえります",
      "readingKo": "이에 니 카에리마스",
      "readingParts": [
        {
          "text": "이에",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카에리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "집에 돌아가요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "퇴근하거나 외출을 마치고 귀가할 때 써요.",
      "acceptedTranscripts": [
        "いえにかえります",
        "家に帰ります"
      ],
      "tokens": [
        {
          "jp": "いえ",
          "readingKo": "이에",
          "meaningKo": "집",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "かえります",
          "readingKo": "카에리마스",
          "meaningKo": "돌아갑니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이헤 니 카헤리마스",
        "에에 니 카에리마스",
        "이에 니 가에리마스"
      ],
      "distractorsMeaning": [
        "설거지를 해요",
        "날씨가 좋네요",
        "한자를 외워요"
      ]
    },
    {
      "id": "ext-r-045",
      "level": "intermediate",
      "jp": "くつ を ぬぎます",
      "jpCompact": "くつをぬぎます",
      "readingKo": "쿠츠 오 누기마스",
      "readingParts": [
        {
          "text": "쿠츠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "누기마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "신발을 벗어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "일본 집이나 전통 식당에 들어갈 때 자주 쓰는 동작이에요.",
      "acceptedTranscripts": [
        "くつをぬぎます",
        "靴を脱ぎます"
      ],
      "tokens": [
        {
          "jp": "くつ",
          "readingKo": "쿠츠",
          "meaningKo": "신발",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "ぬぎます",
          "readingKo": "누기마스",
          "meaningKo": "벗습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "쿠츠 워 누기마스",
        "쿠츠 오 누기마즈",
        "미치 니 마요이마시타"
      ],
      "distractorsMeaning": [
        "많이 먹었어요",
        "구름이 많아요",
        "단어를 찾아봐요"
      ]
    },
    {
      "id": "ext-r-046",
      "level": "intermediate",
      "jp": "まど を あけます",
      "jpCompact": "まどをあけます",
      "readingKo": "마도 오 아케마스",
      "readingParts": [
        {
          "text": "마도",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아케마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "창문을 열어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "환기할 때 자주 쓰는 표현이에요.",
      "acceptedTranscripts": [
        "まどをあけます",
        "窓を開けます"
      ],
      "tokens": [
        {
          "jp": "まど",
          "readingKo": "마도",
          "meaningKo": "창문",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "あけます",
          "readingKo": "아케마스",
          "meaningKo": "엽니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "마도 워 아케마스",
        "마도 오 아케마즈",
        "에키 와 토오이 데스 카"
      ],
      "distractorsMeaning": [
        "배고파요",
        "음악을 들어요",
        "약속을 지켜요"
      ]
    },
    {
      "id": "ext-r-047",
      "level": "intermediate",
      "jp": "でんき を けします",
      "jpCompact": "でんきをけします",
      "readingKo": "덴키 오 케시마스",
      "readingParts": [
        {
          "text": "덴키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "케시마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "불을 꺼요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "잠자리에 들거나 방을 나갈 때 쓰는 말이에요.",
      "acceptedTranscripts": [
        "でんきをけします",
        "電気を消します"
      ],
      "tokens": [
        {
          "jp": "でんき",
          "readingKo": "덴키",
          "meaningKo": "불, 전기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "けします",
          "readingKo": "케시마스",
          "meaningKo": "끕니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "덴키 워 케시마스",
        "덴키 오 케시마즈",
        "고한 오 츠쿠리마스"
      ],
      "distractorsMeaning": [
        "목말라요",
        "노래를 불러요",
        "기억하고 있어요"
      ]
    },
    {
      "id": "ext-r-048",
      "level": "intermediate",
      "jp": "でんき を つけます",
      "jpCompact": "でんきをつけます",
      "readingKo": "덴키 오 츠케마스",
      "readingParts": [
        {
          "text": "덴키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠케마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "불을 켜요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "でんき を けします(불을 끄다)와 짝으로 외우면 좋아요.",
      "acceptedTranscripts": [
        "でんきをつけます",
        "電気を付けます"
      ],
      "tokens": [
        {
          "jp": "でんき",
          "readingKo": "덴키",
          "meaningKo": "불, 전기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "つけます",
          "readingKo": "츠케마스",
          "meaningKo": "켭니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "덴키 워 츠케마스",
        "덴키 오 츠케마즈",
        "오사라 오 아라이마스"
      ],
      "distractorsMeaning": [
        "머리가 아파요",
        "바다에서 수영해요",
        "매일 아침 6시에 일어나요"
      ]
    },
    {
      "id": "ext-r-049",
      "level": "intermediate",
      "jp": "みぎ に まがります",
      "jpCompact": "みぎにまがります",
      "readingKo": "미기 니 마가리마스",
      "readingParts": [
        {
          "text": "미기",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "마가리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "오른쪽으로 꺾어요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "택시나 길 안내할 때 꼭 필요한 방향 표현이에요.",
      "acceptedTranscripts": [
        "みぎにまがります",
        "右に曲がります"
      ],
      "tokens": [
        {
          "jp": "みぎ",
          "readingKo": "미기",
          "meaningKo": "오른쪽",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "まがります",
          "readingKo": "마가리마스",
          "meaningKo": "꺾습니다, 돕니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "미기 니 마가리마즈",
        "타쿠산 타베마시타",
        "아메 가 후리마스"
      ],
      "distractorsMeaning": [
        "슬슬 졸려요",
        "편지를 써요",
        "어제는 푹 잤어요"
      ]
    },
    {
      "id": "ext-r-050",
      "level": "intermediate",
      "jp": "ひだり に あります",
      "jpCompact": "ひだりにあります",
      "readingKo": "히다리 니 아리마스",
      "readingParts": [
        {
          "text": "히다리",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "왼쪽에 있어요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "사물이나 건물의 위치를 알려줄 때 써요.",
      "acceptedTranscripts": [
        "ひだりにあります",
        "左にあります"
      ],
      "tokens": [
        {
          "jp": "ひだり",
          "readingKo": "히다리",
          "meaningKo": "왼쪽",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あります",
          "readingKo": "아리마스",
          "meaningKo": "있습니다 (사물)",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "히다리 니 아리마즈",
        "오나카 가 스키마시타",
        "아메 가 야미마시타"
      ],
      "distractorsMeaning": [
        "약을 먹었어요",
        "공원을 걸어요",
        "일이 끝났어요"
      ]
    },
    {
      "id": "ext-r-051",
      "level": "intermediate",
      "jp": "ふね に のります",
      "jpCompact": "ふねにのります",
      "readingKo": "후네 니 노리마스",
      "readingParts": [
        {
          "text": "후네",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "배를 타요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "탈것에 오를 때는 조사 に를 써서 \"~に のります\"라고 해요.",
      "acceptedTranscripts": [
        "ふねにのります",
        "船に乗ります"
      ],
      "tokens": [
        {
          "jp": "ふね",
          "readingKo": "후네",
          "meaningKo": "배",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에 (탑승)",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "のります",
          "readingKo": "노리마스",
          "meaningKo": "탑니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "후네 니 노리마즈",
        "노도 가 카와키마시타",
        "유키 가 후리마스"
      ],
      "distractorsMeaning": [
        "정말 기뻐요",
        "친구랑 놀아요",
        "역까지 걸어서 가요"
      ]
    },
    {
      "id": "ext-r-052",
      "level": "intermediate",
      "jp": "みち に まよいました",
      "jpCompact": "みちにまよいました",
      "readingKo": "미치 니 마요이마시타",
      "readingParts": [
        {
          "text": "미치",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "마요이마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "길을 잃었어요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "여행 중 낯선 골목에서 도움을 청할 때 쓰는 말이에요.",
      "acceptedTranscripts": [
        "みちにまよいました",
        "道に迷いました"
      ],
      "tokens": [
        {
          "jp": "みち",
          "readingKo": "미치",
          "meaningKo": "길",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에서",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "まよいました",
          "readingKo": "마요이마시타",
          "meaningKo": "헤맸습니다 / 잃었습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "미치 니 마요에마시타",
        "아타마 가 이타이 데스",
        "텐키 가 이이 데스 네"
      ],
      "distractorsMeaning": [
        "비가 와요 / 내려요",
        "열쇠를 잊어버렸어요",
        "다음 역에서 내려요"
      ]
    },
    {
      "id": "ext-r-053",
      "level": "intermediate",
      "jp": "えき は とおい です か",
      "jpCompact": "えきはとおいですか",
      "readingKo": "에키 와 토오이 데스 카",
      "readingParts": [
        {
          "text": "에키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토오이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "역은 먼가요?",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "장소까지 거리를 가볍게 확인할 때 물어보는 질문이에요.",
      "acceptedTranscripts": [
        "えきはとおいですか",
        "駅は遠いですか"
      ],
      "tokens": [
        {
          "jp": "えき",
          "readingKo": "에키",
          "meaningKo": "역",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "とおい",
          "readingKo": "토오이",
          "meaningKo": "멀다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니까",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "의문",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "에키 와 토워이 데스 카",
        "에키 하 토오이 데스 카",
        "헤키 와 토오이 데스 카"
      ],
      "distractorsMeaning": [
        "비가 그쳤어요",
        "우산을 챙겨요 / 들어요",
        "근처에 역이 있나요?"
      ]
    },
    {
      "id": "ext-r-054",
      "level": "intermediate",
      "jp": "ごはん を つくります",
      "jpCompact": "ごはんをつくります",
      "readingKo": "고한 오 츠쿠리마스",
      "readingParts": [
        {
          "text": "고한",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠쿠리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "밥을 지어요 / 요리해요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "요리할 때 쓰는 가장 기본적인 문장이에요.",
      "acceptedTranscripts": [
        "ごはんをつくります",
        "ご飯を作ります"
      ],
      "tokens": [
        {
          "jp": "ごはん",
          "readingKo": "고한",
          "meaningKo": "밥, 식사",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "つくります",
          "readingKo": "츠쿠리마스",
          "meaningKo": "만듭니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "고한 워 츠쿠리마스",
        "고한 오 츠쿠리마즈",
        "쿠스리 오 노미마시타"
      ],
      "distractorsMeaning": [
        "눈이 내려요",
        "안경을 써요",
        "운전을 해요"
      ]
    },
    {
      "id": "ext-r-055",
      "level": "intermediate",
      "jp": "おさら を あらいます",
      "jpCompact": "おさらをあらいます",
      "readingKo": "오사라 오 아라이마스",
      "readingParts": [
        {
          "text": "오사라",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아라이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "설거지를 해요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "직역하면 \"접시를 씻습니다\"예요.",
      "acceptedTranscripts": [
        "おさらをあらいます",
        "お皿を洗います"
      ],
      "tokens": [
        {
          "jp": "おさら",
          "readingKo": "오사라",
          "meaningKo": "접시, 그릇",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "あらいます",
          "readingKo": "아라이마스",
          "meaningKo": "씻습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "워사라 워 아라이마스",
        "오사라 오 아라에마스",
        "오사라 오 아라이마즈"
      ],
      "distractorsMeaning": [
        "날씨가 좋네요",
        "한자를 외워요",
        "걷는 걸 좋아해요"
      ]
    },
    {
      "id": "ext-r-056",
      "level": "intermediate",
      "jp": "たくさん たべました",
      "jpCompact": "たくさんたべました",
      "readingKo": "타쿠산 타베마시타",
      "readingParts": [
        {
          "text": "타쿠산",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타베마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "많이 먹었어요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "배부르게 잘 먹었을 때 기분 좋게 하는 말이에요.",
      "acceptedTranscripts": [
        "たくさんたべました",
        "たくさん食べました"
      ],
      "tokens": [
        {
          "jp": "たくさん",
          "readingKo": "타쿠산",
          "meaningKo": "많이",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "たべました",
          "readingKo": "타베마시타",
          "meaningKo": "먹었습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아메 가 후리마스",
        "우미 데 오요기마스",
        "칸지 오 오보에마스"
      ],
      "distractorsMeaning": [
        "구름이 많아요",
        "단어를 찾아봐요",
        "아침밥을 드셨나요?"
      ]
    },
    {
      "id": "ext-r-057",
      "level": "intermediate",
      "jp": "おなか が すきました",
      "jpCompact": "おなかがすきました",
      "readingKo": "오나카 가 스키마시타",
      "readingParts": [
        {
          "text": "오나카",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스키마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "배고파요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "원어민이 하루에도 몇 번씩 쓰는 초필수 표현이에요.",
      "acceptedTranscripts": [
        "おなかがすきました",
        "お腹が空きました"
      ],
      "tokens": [
        {
          "jp": "おなか",
          "readingKo": "오나카",
          "meaningKo": "배",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すきました",
          "readingKo": "스키마시타",
          "meaningKo": "고파졌습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "워나카 가 스키마시타",
        "오나가 가 스키마시타",
        "오나카 가 즈키마시타"
      ],
      "distractorsMeaning": [
        "음악을 들어요",
        "약속을 지켜요",
        "고기랑 채소를 사요"
      ]
    },
    {
      "id": "ext-r-058",
      "level": "intermediate",
      "jp": "のど が かわきました",
      "jpCompact": "のどがかわきました",
      "readingKo": "노도 가 카와키마시타",
      "readingParts": [
        {
          "text": "노도",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카와키마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "목말라요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "갈증이 날 때 바로 꺼내 쓸 수 있는 자연스러운 표현이에요.",
      "acceptedTranscripts": [
        "のどがかわきました",
        "喉が渇きました"
      ],
      "tokens": [
        {
          "jp": "のど",
          "readingKo": "노도",
          "meaningKo": "목",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "かわきました",
          "readingKo": "카와키마시타",
          "meaningKo": "말랐습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "노도 가 카하키마시타",
        "노도 가 가와키마시타",
        "유키 가 후리마스"
      ],
      "distractorsMeaning": [
        "노래를 불러요",
        "기억하고 있어요",
        "생선을 정말 좋아해요"
      ]
    },
    {
      "id": "ext-r-059",
      "level": "intermediate",
      "jp": "あたま が いたい です",
      "jpCompact": "あたまがいたいです",
      "readingKo": "아타마 가 이타이 데스",
      "readingParts": [
        {
          "text": "아타마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "머리가 아파요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "신체 부위 뒤에 \"が いたい です\"만 붙이면 통증을 말할 수 있어요.",
      "acceptedTranscripts": [
        "あたまがいたいです",
        "頭が痛いです"
      ],
      "tokens": [
        {
          "jp": "あたま",
          "readingKo": "아타마",
          "meaningKo": "머리",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "いたい",
          "readingKo": "이타이",
          "meaningKo": "아프다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아타마 가 에타에 데스",
        "아타마 가 이타이 데즈",
        "텐키 가 이이 데스 네"
      ],
      "distractorsMeaning": [
        "바다에서 수영해요",
        "매일 아침 6시에 일어나요",
        "어제 엄청 피곤했어요"
      ]
    },
    {
      "id": "ext-r-060",
      "level": "intermediate",
      "jp": "ねむく なりました",
      "jpCompact": "ねむくなりました",
      "readingKo": "네무쿠 나리마시타",
      "readingParts": [
        {
          "text": "네무쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나리마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "슬슬 졸려요",
      "toneTag": "존댓말",
      "situationTag": "밤 인사",
      "nuanceNote": "형용사 어미를 く로 바꾸고 なります를 붙이면 \"~해지다\"가 돼요.",
      "acceptedTranscripts": [
        "ねむくなりました",
        "眠くなりました"
      ],
      "tokens": [
        {
          "jp": "ねむく",
          "readingKo": "네무쿠",
          "meaningKo": "졸리게",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "なりました",
          "readingKo": "나리마시타",
          "meaningKo": "되었습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "쿠모 가 오오이 데스",
        "카기 오 와스레마시타",
        "마이아사 로쿠지 니 오키마스"
      ],
      "distractorsMeaning": [
        "편지를 써요",
        "어제는 푹 잤어요",
        "봄은 벚꽃이 예뻐요"
      ]
    },
    {
      "id": "ext-r-061",
      "level": "intermediate",
      "jp": "くすり を のみました",
      "jpCompact": "くすりをのみました",
      "readingKo": "쿠스리 오 노미마시타",
      "readingParts": [
        {
          "text": "쿠스리",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노미마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "약을 먹었어요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "일본어에서는 약을 먹다고 할 때 たべる가 아니라 のむ(마시다)를 써요.",
      "acceptedTranscripts": [
        "くすりをのみました",
        "薬を飲みました"
      ],
      "tokens": [
        {
          "jp": "くすり",
          "readingKo": "쿠스리",
          "meaningKo": "약",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "のみました",
          "readingKo": "노미마시타",
          "meaningKo": "마셨습니다 / 먹었습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "쿠스리 워 노미마시타",
        "쿠즈리 오 노미마시타",
        "온가쿠 오 키키마스"
      ],
      "distractorsMeaning": [
        "공원을 걸어요",
        "일이 끝났어요",
        "여름에는 바다에 가요"
      ]
    },
    {
      "id": "ext-r-062",
      "level": "intermediate",
      "jp": "とても うれしい です",
      "jpCompact": "とてもうれしいです",
      "readingKo": "토테모 우레시이 데스",
      "readingParts": [
        {
          "text": "토테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "우레시이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "정말 기뻐요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "칭찬이나 좋은 소식을 들었을 때 진심을 담아 전해요.",
      "acceptedTranscripts": [
        "とてもうれしいです",
        "とても嬉しいです"
      ],
      "tokens": [
        {
          "jp": "とても",
          "readingKo": "토테모",
          "meaningKo": "매우, 정말",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "うれしい",
          "readingKo": "우레시이",
          "meaningKo": "기쁘다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "토테모 오레시이 데스",
        "토테모 우레시에 데스",
        "토테모 우레시이 데즈"
      ],
      "distractorsMeaning": [
        "친구랑 놀아요",
        "역까지 걸어서 가요",
        "가을은 하늘이 높아요"
      ]
    },
    {
      "id": "ext-r-063",
      "level": "intermediate",
      "jp": "あめ が ふります",
      "jpCompact": "あめがふります",
      "readingKo": "아메 가 후리마스",
      "readingParts": [
        {
          "text": "아메",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "후리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "비가 와요 / 내려요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "비나 눈이 올 때는 くる 대신 ふります(내리다)를 써요.",
      "acceptedTranscripts": [
        "あめがふります",
        "雨が降ります"
      ],
      "tokens": [
        {
          "jp": "あめ",
          "readingKo": "아메",
          "meaningKo": "비",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ふります",
          "readingKo": "후리마스",
          "meaningKo": "내립니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아메 가 후리마즈",
        "우미 데 오요기마스",
        "칸지 오 오보에마스"
      ],
      "distractorsMeaning": [
        "열쇠를 잊어버렸어요",
        "다음 역에서 내려요",
        "겨울은 매우 추워요"
      ]
    },
    {
      "id": "ext-r-064",
      "level": "intermediate",
      "jp": "あめ が やみました",
      "jpCompact": "あめがやみました",
      "readingKo": "아메 가 야미마시타",
      "readingParts": [
        {
          "text": "아메",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "야미마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "비가 그쳤어요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "비나 눈이 멈췄을 때 쓰는 전용 동사 やむ예요.",
      "acceptedTranscripts": [
        "あめがやみました",
        "雨が止みました"
      ],
      "tokens": [
        {
          "jp": "あめ",
          "readingKo": "아메",
          "meaningKo": "비",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "やみました",
          "readingKo": "야미마시타",
          "meaningKo": "그쳤습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "테가미 오 카키마스",
        "코토바 오 시라베마스",
        "츠기 노 에키 데 오리마스"
      ],
      "distractorsMeaning": [
        "우산을 챙겨요 / 들어요",
        "근처에 역이 있나요?",
        "바람이 엄청 세요"
      ]
    },
    {
      "id": "ext-r-065",
      "level": "intermediate",
      "jp": "ゆき が ふります",
      "jpCompact": "ゆきがふります",
      "readingKo": "유키 가 후리마스",
      "readingParts": [
        {
          "text": "유키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "후리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "눈이 내려요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "겨울 날씨를 이야기할 때 쓰기 좋아요.",
      "acceptedTranscripts": [
        "ゆきがふります",
        "雪が降ります"
      ],
      "tokens": [
        {
          "jp": "ゆき",
          "readingKo": "유키",
          "meaningKo": "눈",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ふります",
          "readingKo": "후리마스",
          "meaningKo": "내립니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "유키 가 후리마즈",
        "코우엔 오 아루키마스",
        "야쿠소쿠 오 마모리마스"
      ],
      "distractorsMeaning": [
        "안경을 써요",
        "운전을 해요",
        "친구랑 영화를 봐요"
      ]
    },
    {
      "id": "ext-r-066",
      "level": "intermediate",
      "jp": "てんき が いい です ね",
      "jpCompact": "てんきがいいですね",
      "readingKo": "텐키 가 이이 데스 네",
      "readingParts": [
        {
          "text": "텐키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "날씨가 좋네요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "일본인과 스몰토크를 시작할 때 최고로 자연스러운 인사예요.",
      "acceptedTranscripts": [
        "てんきがいいですね",
        "天気がいいですね"
      ],
      "tokens": [
        {
          "jp": "てんき",
          "readingKo": "텐키",
          "meaningKo": "날씨",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "いい",
          "readingKo": "이이",
          "meaningKo": "좋다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네요 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "텐키 가 에에 데스 네",
        "텐키 가 이이 데즈 네",
        "토모다치 토 아소비마스"
      ],
      "distractorsMeaning": [
        "한자를 외워요",
        "걷는 걸 좋아해요",
        "서점에서 책을 사요"
      ]
    },
    {
      "id": "ext-r-067",
      "level": "intermediate",
      "jp": "くも が おおい です",
      "jpCompact": "くもがおおいです",
      "readingKo": "쿠모 가 오오이 데스",
      "readingParts": [
        {
          "text": "쿠모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오오이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "구름이 많아요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "흐린 날씨를 묘사할 때 써요.",
      "acceptedTranscripts": [
        "くもがおおいです",
        "雲が多いです"
      ],
      "tokens": [
        {
          "jp": "くも",
          "readingKo": "쿠모",
          "meaningKo": "구름",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "おおい",
          "readingKo": "오오이",
          "meaningKo": "많다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "쿠모 가 워워이 데스",
        "쿠모 가 오오에 데스",
        "쿠모 가 오오이 데즈"
      ],
      "distractorsMeaning": [
        "단어를 찾아봐요",
        "아침밥을 드셨나요?",
        "매일 만화를 읽어요"
      ]
    },
    {
      "id": "ext-r-068",
      "level": "intermediate",
      "jp": "おんがく を ききます",
      "jpCompact": "おんがくをききます",
      "readingKo": "온가쿠 오 키키마스",
      "readingParts": [
        {
          "text": "온가쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "키키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "음악을 들어요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "출퇴근이나 휴식 시간 취미를 말할 때 딱이에요.",
      "acceptedTranscripts": [
        "おんがくをききます",
        "音楽を聞きます"
      ],
      "tokens": [
        {
          "jp": "おんがく",
          "readingKo": "온가쿠",
          "meaningKo": "음악",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "ききます",
          "readingKo": "키키마스",
          "meaningKo": "듣습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "온가쿠 워 키키마스",
        "온가쿠 오 키키마즈",
        "카사 오 모치마스"
      ],
      "distractorsMeaning": [
        "약속을 지켜요",
        "고기랑 채소를 사요",
        "새 옷을 사요"
      ]
    },
    {
      "id": "ext-r-069",
      "level": "intermediate",
      "jp": "うた を うたいます",
      "jpCompact": "うたをうたいます",
      "readingKo": "우타 오 우타이마스",
      "readingParts": [
        {
          "text": "우타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "우타이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "노래를 불러요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "노래방(가라오케)이나 취미 이야기에 잘 써요.",
      "acceptedTranscripts": [
        "うたをうたいます",
        "歌を歌います"
      ],
      "tokens": [
        {
          "jp": "うた",
          "readingKo": "우타",
          "meaningKo": "노래",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "うたいます",
          "readingKo": "우타이마스",
          "meaningKo": "부릅니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "우타 워 우타이마스",
        "오타 오 오타이마스",
        "우타 오 우타에마스"
      ],
      "distractorsMeaning": [
        "기억하고 있어요",
        "생선을 정말 좋아해요",
        "흰 옷이 잘 어울려요"
      ]
    },
    {
      "id": "ext-r-070",
      "level": "intermediate",
      "jp": "うみ で およぎます",
      "jpCompact": "うみでおよぎます",
      "readingKo": "우미 데 오요기마스",
      "readingParts": [
        {
          "text": "우미",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오요기마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "바다에서 수영해요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "동작이 벌어지는 장소 뒤에는 조사 で를 써요.",
      "acceptedTranscripts": [
        "うみでおよぎます",
        "海で泳ぎます"
      ],
      "tokens": [
        {
          "jp": "うみ",
          "readingKo": "우미",
          "meaningKo": "바다",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "およぎます",
          "readingKo": "오요기마스",
          "meaningKo": "수영합니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "우미 데 워요기마스",
        "오미 데 오요기마스",
        "우미 데 오요기마즈"
      ],
      "distractorsMeaning": [
        "매일 아침 6시에 일어나요",
        "어제 엄청 피곤했어요",
        "검은 우산을 샀어요"
      ]
    },
    {
      "id": "ext-r-071",
      "level": "intermediate",
      "jp": "てがみ を かきます",
      "jpCompact": "てがみをかきます",
      "readingKo": "테가미 오 카키마스",
      "readingParts": [
        {
          "text": "테가미",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "편지를 써요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "글을 쓰거나 그림을 그릴 때 모두 かく를 써요.",
      "acceptedTranscripts": [
        "てがみをかきます",
        "手紙を書きます"
      ],
      "tokens": [
        {
          "jp": "てがみ",
          "readingKo": "테가미",
          "meaningKo": "편지",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "かきます",
          "readingKo": "카키마스",
          "meaningKo": "씁니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "테가미 워 카키마스",
        "테가미 오 가키마스",
        "테가미 오 카키마즈"
      ],
      "distractorsMeaning": [
        "어제는 푹 잤어요",
        "봄은 벚꽃이 예뻐요",
        "무거운 짐을 들어요"
      ]
    },
    {
      "id": "ext-r-072",
      "level": "intermediate",
      "jp": "こうえん を あるきます",
      "jpCompact": "こうえんをあるきます",
      "readingKo": "코우엔 오 아루키마스",
      "readingParts": [
        {
          "text": "코우엔",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아루키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "공원을 걸어요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "이동하거나 통과하는 장소 뒤에는 조사 を를 써요.",
      "acceptedTranscripts": [
        "こうえんをあるきます",
        "公園を歩きます"
      ],
      "tokens": [
        {
          "jp": "こうえん",
          "readingKo": "코우엔",
          "meaningKo": "공원",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를 (경유)",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "あるきます",
          "readingKo": "아루키마스",
          "meaningKo": "걷습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코우엔 워 아루키마스",
        "코오엔 오 아루키마스",
        "코우엔 오 아루키마즈"
      ],
      "distractorsMeaning": [
        "일이 끝났어요",
        "여름에는 바다에 가요",
        "선생님께 질문을 여쭤봐요"
      ]
    },
    {
      "id": "ext-r-073",
      "level": "intermediate",
      "jp": "ともだち と あそびます",
      "jpCompact": "ともだちとあそびます",
      "readingKo": "토모다치 토 아소비마스",
      "readingParts": [
        {
          "text": "토모다치",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아소비마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "친구랑 놀아요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "누군가와 함께할 때는 と를 써요.",
      "acceptedTranscripts": [
        "ともだちとあそびます",
        "友達と遊びます"
      ],
      "tokens": [
        {
          "jp": "ともだち",
          "readingKo": "토모다치",
          "meaningKo": "친구",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "と",
          "readingKo": "토",
          "meaningKo": "~와/랑",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あそびます",
          "readingKo": "아소비마스",
          "meaningKo": "놉니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "토모다치 토 아소비마즈",
        "오보에테 이마스",
        "쿠루마 오 운텐 시마스"
      ],
      "distractorsMeaning": [
        "역까지 걸어서 가요",
        "가을은 하늘이 높아요",
        "고양이가 정말 귀여워요"
      ]
    },
    {
      "id": "ext-r-074",
      "level": "intermediate",
      "jp": "かぎ を わすれました",
      "jpCompact": "かぎをわすれました",
      "readingKo": "카기 오 와스레마시타",
      "readingParts": [
        {
          "text": "카기",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와스레마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "열쇠를 잊어버렸어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "두고 왔거나 깜빡했을 때 자주 쓰는 말이에요.",
      "acceptedTranscripts": [
        "かぎをわすれました",
        "鍵を忘れました"
      ],
      "tokens": [
        {
          "jp": "かぎ",
          "readingKo": "카기",
          "meaningKo": "열쇠",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "わすれました",
          "readingKo": "와스레마시타",
          "meaningKo": "잊었습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "카기 워 와스레마시타",
        "카기 오 하스레마시타",
        "가기 오 와스레마시타"
      ],
      "distractorsMeaning": [
        "다음 역에서 내려요",
        "겨울은 매우 추워요",
        "새가 하늘을 날아요"
      ]
    },
    {
      "id": "ext-r-075",
      "level": "intermediate",
      "jp": "かさ を もちます",
      "jpCompact": "かさをもちます",
      "readingKo": "카사 오 모치마스",
      "readingParts": [
        {
          "text": "카사",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "모치마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "우산을 챙겨요 / 들어요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "비가 올 것 같을 때 쓰는 표현이에요.",
      "acceptedTranscripts": [
        "かさをもちます",
        "傘を持ちます"
      ],
      "tokens": [
        {
          "jp": "かさ",
          "readingKo": "카사",
          "meaningKo": "우산",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "もちます",
          "readingKo": "모치마스",
          "meaningKo": "듭니다, 가집니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "카사 워 모치마스",
        "가사 오 모치마스",
        "카사 오 모치마즈"
      ],
      "distractorsMeaning": [
        "근처에 역이 있나요?",
        "바람이 엄청 세요",
        "이 꽃은 예쁘네요"
      ]
    },
    {
      "id": "ext-r-076",
      "level": "intermediate",
      "jp": "めがね を かけます",
      "jpCompact": "めがねをかけます",
      "readingKo": "메가네 오 카케마스",
      "readingParts": [
        {
          "text": "메가네",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카케마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "안경을 써요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "일본어에서 안경은 \"かけます(걸다)\"라는 동사를 써요.",
      "acceptedTranscripts": [
        "めがねをかけます",
        "眼鏡をかけます"
      ],
      "tokens": [
        {
          "jp": "めがね",
          "readingKo": "메가네",
          "meaningKo": "안경",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "かけます",
          "readingKo": "카케마스",
          "meaningKo": "씁니다 (안경)",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "메가네 워 카케마스",
        "메가네 오 가케마스",
        "메가네 오 카케마즈"
      ],
      "distractorsMeaning": [
        "운전을 해요",
        "친구랑 영화를 봐요",
        "오래된 책을 읽었어요"
      ]
    },
    {
      "id": "ext-r-077",
      "level": "intermediate",
      "jp": "かんじ を おぼえます",
      "jpCompact": "かんじをおぼえます",
      "readingKo": "칸지 오 오보에마스",
      "readingParts": [
        {
          "text": "칸지",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오보에마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "한자를 외워요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "공부 계획을 이야기할 때 자주 쓰는 표현이에요.",
      "acceptedTranscripts": [
        "かんじをおぼえます",
        "漢字を覚えます"
      ],
      "tokens": [
        {
          "jp": "かんじ",
          "readingKo": "칸지",
          "meaningKo": "한자",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "おぼえます",
          "readingKo": "오보에마스",
          "meaningKo": "외웁니다, 기억합니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "칸지 워 워보에마스",
        "칸지 오 오보헤마스",
        "칸지 오 오보에마즈"
      ],
      "distractorsMeaning": [
        "걷는 걸 좋아해요",
        "서점에서 책을 사요",
        "새 신발을 신어요"
      ]
    },
    {
      "id": "ext-r-078",
      "level": "intermediate",
      "jp": "ことば を しらべます",
      "jpCompact": "ことばをしらべます",
      "readingKo": "코토바 오 시라베마스",
      "readingParts": [
        {
          "text": "코토바",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시라베마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "단어를 찾아봐요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "사전이나 인터넷으로 검색·조사할 때 しらべます를 써요.",
      "acceptedTranscripts": [
        "ことばをしらべます",
        "言葉を調べます"
      ],
      "tokens": [
        {
          "jp": "ことば",
          "readingKo": "코토바",
          "meaningKo": "단어, 말",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "しらべます",
          "readingKo": "시라베마스",
          "meaningKo": "찾아봅니다, 조사합니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코토바 워 시라베마스",
        "코토바 오 시라베마즈",
        "츠기 노 에키 데 오리마스"
      ],
      "distractorsMeaning": [
        "아침밥을 드셨나요?",
        "매일 만화를 읽어요",
        "큰 나무가 있어요"
      ]
    },
    {
      "id": "ext-r-079",
      "level": "intermediate",
      "jp": "やくそく を まもります",
      "jpCompact": "やくそくをまもります",
      "readingKo": "야쿠소쿠 오 마모리마스",
      "readingParts": [
        {
          "text": "야쿠소쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "마모리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "약속을 지켜요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "신뢰를 표현할 때 쓰는 좋은 표현이에요.",
      "acceptedTranscripts": [
        "やくそくをまもります",
        "約束を守ります"
      ],
      "tokens": [
        {
          "jp": "やくそく",
          "readingKo": "야쿠소쿠",
          "meaningKo": "약속",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "まもります",
          "readingKo": "마모리마스",
          "meaningKo": "지킵니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "야쿠소쿠 워 마모리마스",
        "야쿠소쿠 오 마모리마즈",
        "치카쿠 니 에키 가 아리마스 카"
      ],
      "distractorsMeaning": [
        "고기랑 채소를 사요",
        "새 옷을 사요",
        "작은 고양이가 있어요"
      ]
    },
    {
      "id": "ext-r-080",
      "level": "intermediate",
      "jp": "おぼえて います",
      "jpCompact": "おぼえています",
      "readingKo": "오보에테 이마스",
      "readingParts": [
        {
          "text": "오보에테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "기억하고 있어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "현재 상태를 나타낼 때 ~て います 형태를 써요.",
      "acceptedTranscripts": [
        "おぼえています",
        "覚えています"
      ],
      "tokens": [
        {
          "jp": "おぼえて",
          "readingKo": "오보에테",
          "meaningKo": "기억해서",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "います",
          "readingKo": "이마스",
          "meaningKo": "있습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "워보에테 이마스",
        "오보헤테 이마스",
        "오보에테 에마스"
      ],
      "distractorsMeaning": [
        "생선을 정말 좋아해요",
        "흰 옷이 잘 어울려요",
        "긴 길을 걸어요"
      ]
    },
    {
      "id": "ext-r-081",
      "level": "advanced",
      "jp": "まいあさ ろくじ に おきます",
      "jpCompact": "まいあさろくじにおきます",
      "readingKo": "마이아사 로쿠지 니 오키마스",
      "readingParts": [
        {
          "text": "마이아사",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "로쿠지",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "매일 아침 6시에 일어나요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "특정 시각 뒤에는 항상 조사 に를 붙여요.",
      "acceptedTranscripts": [
        "まいあさろくじにおきます",
        "毎朝六時に起きます"
      ],
      "tokens": [
        {
          "jp": "まいあさ",
          "readingKo": "마이아사",
          "meaningKo": "매일 아침",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "ろくじ",
          "readingKo": "로쿠지",
          "meaningKo": "6시",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에 (시간)",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "おきます",
          "readingKo": "오키마스",
          "meaningKo": "일어납니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "마이아사 로쿠지 니 워키마스",
        "마에아사 로쿠지 니 오키마스",
        "마이아사 로쿠지 니 오키마즈"
      ],
      "distractorsMeaning": [
        "어제 엄청 피곤했어요",
        "검은 우산을 샀어요",
        "한 번 더 부탁드립니다"
      ]
    },
    {
      "id": "ext-r-082",
      "level": "advanced",
      "jp": "きのう は よく ねました",
      "jpCompact": "きのうはよくねました",
      "readingKo": "키노우 와 요쿠 네마시타",
      "readingParts": [
        {
          "text": "키노우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "요쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "어제는 푹 잤어요",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "よく는 \"잘, 푹\"이라는 뜻으로 회화에서 정말 자주 써요.",
      "acceptedTranscripts": [
        "きのうはよくねました",
        "昨日はよく寝ました"
      ],
      "tokens": [
        {
          "jp": "きのう",
          "readingKo": "키노우",
          "meaningKo": "어제",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "よく",
          "readingKo": "요쿠",
          "meaningKo": "잘, 푹",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "ねました",
          "readingKo": "네마시타",
          "meaningKo": "잤습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "키노우 하 요쿠 네마시타",
        "키노오 와 요쿠 네마시타",
        "아사고한 오 타베마시타 카"
      ],
      "distractorsMeaning": [
        "봄은 벚꽃이 예뻐요",
        "무거운 짐을 들어요",
        "잘 부탁드립니다"
      ]
    },
    {
      "id": "ext-r-083",
      "level": "advanced",
      "jp": "しごと が おわりました",
      "jpCompact": "しごとがおわりました",
      "readingKo": "시고토 가 오와리마시타",
      "readingParts": [
        {
          "text": "시고토",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오와리마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "일이 끝났어요",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "퇴근할 때나 하루를 마무리할 때 쓰기 좋아요.",
      "acceptedTranscripts": [
        "しごとがおわりました",
        "仕事が終わりました"
      ],
      "tokens": [
        {
          "jp": "しごと",
          "readingKo": "시고토",
          "meaningKo": "일, 업무",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "おわりました",
          "readingKo": "오와리마시타",
          "meaningKo": "끝났습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "시고토 가 워와리마시타",
        "시고토 가 오하리마시타",
        "니쿠 토 야사이 오 카이마스"
      ],
      "distractorsMeaning": [
        "여름에는 바다에 가요",
        "선생님께 질문을 여쭤봐요",
        "정말로 고마워"
      ]
    },
    {
      "id": "ext-r-084",
      "level": "advanced",
      "jp": "えき まで あるいて いきます",
      "jpCompact": "えきまであるいていきます",
      "readingKo": "에키 마데 아루이테 이키마스",
      "readingParts": [
        {
          "text": "에키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "마데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아루이테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "역까지 걸어서 가요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "まで(~까지)와 あるいて(걸어서)가 이어진 실전 이동 문장이에요.",
      "acceptedTranscripts": [
        "えきまであるいていきます",
        "駅まで歩いて行きます"
      ],
      "tokens": [
        {
          "jp": "えき",
          "readingKo": "에키",
          "meaningKo": "역",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "まで",
          "readingKo": "마데",
          "meaningKo": "~까지",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あるいて",
          "readingKo": "아루이테",
          "meaningKo": "걸어서",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いきます",
          "readingKo": "이키마스",
          "meaningKo": "갑니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "헤키 마데 아루이테 이키마스",
        "에키 마데 아루에테 에키마스",
        "에키 마데 아루이테 이키마즈"
      ],
      "distractorsMeaning": [
        "가을은 하늘이 높아요",
        "고양이가 정말 귀여워요",
        "그저께 비가 내렸어요"
      ]
    },
    {
      "id": "ext-r-085",
      "level": "advanced",
      "jp": "つぎ の えき で おります",
      "jpCompact": "つぎのえきでおります",
      "readingKo": "츠기 노 에키 데 오리마스",
      "readingParts": [
        {
          "text": "츠기",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "에키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "다음 역에서 내려요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "지하철이나 버스에서 내릴 때 쓰는 필수 문장이에요.",
      "acceptedTranscripts": [
        "つぎのえきでおります",
        "次の駅で降ります"
      ],
      "tokens": [
        {
          "jp": "つぎ",
          "readingKo": "츠기",
          "meaningKo": "다음",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "えき",
          "readingKo": "에키",
          "meaningKo": "역",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "おります",
          "readingKo": "오리마스",
          "meaningKo": "내립니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "츠기 노 에키 데 워리마스",
        "츠기 노 헤키 데 오리마스",
        "츠기 노 에키 데 오리마즈"
      ],
      "distractorsMeaning": [
        "겨울은 매우 추워요",
        "새가 하늘을 날아요",
        "방을 청소해요"
      ]
    },
    {
      "id": "ext-r-086",
      "level": "advanced",
      "jp": "ちかく に えき が あります か",
      "jpCompact": "ちかくにえきがありますか",
      "readingKo": "치카쿠 니 에키 가 아리마스 카",
      "readingParts": [
        {
          "text": "치카쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "에키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아리마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "근처에 역이 있나요?",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "여행 중 가장 자주 묻게 되는 길 찾기 질문이에요.",
      "acceptedTranscripts": [
        "ちかくにえきがありますか",
        "近くに駅がありますか"
      ],
      "tokens": [
        {
          "jp": "ちかく",
          "readingKo": "치카쿠",
          "meaningKo": "근처",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "えき",
          "readingKo": "에키",
          "meaningKo": "역",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あります",
          "readingKo": "아리마스",
          "meaningKo": "있습니까",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "의문",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "치카쿠 니 헤키 가 아리마스 카",
        "치가쿠 니 에키 가 아리마스 가",
        "치카쿠 니 에키 가 아리마즈 카"
      ],
      "distractorsMeaning": [
        "바람이 엄청 세요",
        "이 꽃은 예쁘네요",
        "그림 그리는 게 즐거워요"
      ]
    },
    {
      "id": "ext-r-087",
      "level": "advanced",
      "jp": "くるま を うんてん します",
      "jpCompact": "くるまをうんてんします",
      "readingKo": "쿠루마 오 운텐 시마스",
      "readingParts": [
        {
          "text": "쿠루마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "운텐",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "운전을 해요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "명사 뒤에 します를 붙이면 동사처럼 쓸 수 있어요.",
      "acceptedTranscripts": [
        "くるまをうんてんします",
        "車を運転します"
      ],
      "tokens": [
        {
          "jp": "くるま",
          "readingKo": "쿠루마",
          "meaningKo": "자동차",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "うんてん",
          "readingKo": "운텐",
          "meaningKo": "운전",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "쿠루마 워 운텐 시마스",
        "쿠루마 오 운텐 시마즈",
        "나츠 와 우미 에 이키마스"
      ],
      "distractorsMeaning": [
        "친구랑 영화를 봐요",
        "오래된 책을 읽었어요",
        "음악을 정말 좋아해요"
      ]
    },
    {
      "id": "ext-r-088",
      "level": "advanced",
      "jp": "あるく の が すき です",
      "jpCompact": "あるくのがすきです",
      "readingKo": "아루쿠 노 가 스키 데스",
      "readingParts": [
        {
          "text": "아루쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "걷는 걸 좋아해요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "동사 뒤에 の를 붙이면 \"~하는 것\"으로 명사화돼요.",
      "acceptedTranscripts": [
        "あるくのがすきです",
        "歩くのが好きです"
      ],
      "tokens": [
        {
          "jp": "あるく",
          "readingKo": "아루쿠",
          "meaningKo": "걷다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~하는 것",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すき",
          "readingKo": "스키",
          "meaningKo": "좋아함",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아루쿠 노 가 즈키 데즈",
        "아키 와 소라 가 타카이 데스",
        "시로이 후쿠 가 니아이마스"
      ],
      "distractorsMeaning": [
        "서점에서 책을 사요",
        "새 신발을 신어요",
        "잘 먹었습니다"
      ]
    },
    {
      "id": "ext-r-089",
      "level": "advanced",
      "jp": "あさごはん を たべました か",
      "jpCompact": "あさごはんをたべましたか",
      "readingKo": "아사고한 오 타베마시타 카",
      "readingParts": [
        {
          "text": "아사고한",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타베마시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "아침밥 먹었어요?",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "아침 안부 인사로 가볍게 묻기 좋은 문장이에요.",
      "acceptedTranscripts": [
        "あさごはんをたべましたか",
        "朝ご飯を食べましたか"
      ],
      "tokens": [
        {
          "jp": "あさごはん",
          "readingKo": "아사고한",
          "meaningKo": "아침밥",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "たべました",
          "readingKo": "타베마시타",
          "meaningKo": "드셨습니까 / 먹었습니까",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "의문",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아사고한 워 타베마시타 카",
        "아사고한 오 타베마시타 가",
        "후유 와 토테모 사무이 데스"
      ],
      "distractorsMeaning": [
        "매일 만화를 읽어요",
        "큰 나무가 있어요",
        "잘 먹겠습니다"
      ]
    },
    {
      "id": "ext-r-090",
      "level": "advanced",
      "jp": "にく と やさい を かいます",
      "jpCompact": "にくとやさいをかいます",
      "readingKo": "니쿠 토 야사이 오 카이마스",
      "readingParts": [
        {
          "text": "니쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "야사이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "고기랑 채소를 사요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "마트에서 장볼 때 쓰는 기본 나열 문장이에요.",
      "acceptedTranscripts": [
        "にくとやさいをかいます",
        "肉と野菜を買います"
      ],
      "tokens": [
        {
          "jp": "にく",
          "readingKo": "니쿠",
          "meaningKo": "고기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "と",
          "readingKo": "토",
          "meaningKo": "~랑/와",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "やさい",
          "readingKo": "야사이",
          "meaningKo": "채소",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "かいます",
          "readingKo": "카이마스",
          "meaningKo": "삽니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "니쿠 토 야사이 워 카이마스",
        "니쿠 토 야사에 오 카에마스",
        "니쿠 토 야사이 오 가이마스"
      ],
      "distractorsMeaning": [
        "새 옷을 사요",
        "작은 고양이가 있어요",
        "천만에요"
      ]
    },
    {
      "id": "ext-r-091",
      "level": "advanced",
      "jp": "さかな が とても すき です",
      "jpCompact": "さかながとてもすきです",
      "readingKo": "사카나 가 토테모 스키 데스",
      "readingParts": [
        {
          "text": "사카나",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "생선을 정말 좋아해요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "すき 앞에는 を가 아니라 조사 が를 써야 해요.",
      "acceptedTranscripts": [
        "さかながとてもすきです",
        "魚がとても好きです"
      ],
      "tokens": [
        {
          "jp": "さかな",
          "readingKo": "사카나",
          "meaningKo": "생선",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "とても",
          "readingKo": "토테모",
          "meaningKo": "정말, 매우",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "すき",
          "readingKo": "스키",
          "meaningKo": "좋아함",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "사가나 가 토테모 스키 데스",
        "사카나 가 토테모 즈키 데즈",
        "토모다치 토 에이가 오 미마스"
      ],
      "distractorsMeaning": [
        "흰 옷이 잘 어울려요",
        "긴 길을 걸어요",
        "안녕히 주무세요"
      ]
    },
    {
      "id": "ext-r-092",
      "level": "advanced",
      "jp": "きのう とても つかれました",
      "jpCompact": "きのうとてもつかれました",
      "readingKo": "키노우 토테모 츠카레마시타",
      "readingParts": [
        {
          "text": "키노우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠카레마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "어제 엄청 피곤했어요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "수고한 하루나 일정을 돌아볼 때 자연스러운 말이에요.",
      "acceptedTranscripts": [
        "きのうとてもつかれました",
        "昨日とても疲れました"
      ],
      "tokens": [
        {
          "jp": "きのう",
          "readingKo": "키노우",
          "meaningKo": "어제",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "とても",
          "readingKo": "토테모",
          "meaningKo": "매우, 엄청",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "つかれました",
          "readingKo": "츠카레마시타",
          "meaningKo": "피곤했습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "키노오 토테모 츠카레마시타",
        "키노우 토테모 츠가레마시타",
        "혼야 데 혼 오 카이마스"
      ],
      "distractorsMeaning": [
        "검은 우산을 샀어요",
        "한 번 더 부탁드립니다",
        "어서 오세요 (귀가)"
      ]
    },
    {
      "id": "ext-r-093",
      "level": "advanced",
      "jp": "はる は さくら が きれい です",
      "jpCompact": "はるはさくらがきれいです",
      "readingKo": "하루 와 사쿠라 가 키레이 데스",
      "readingParts": [
        {
          "text": "하루",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "사쿠라",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "키레이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "봄은 벚꽃이 예뻐요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "계절 + は(주제) + 대상 + が + 형용사 문형을 익히기 좋아요.",
      "acceptedTranscripts": [
        "はるはさくらがきれいです",
        "春は桜が綺麗です"
      ],
      "tokens": [
        {
          "jp": "はる",
          "readingKo": "하루",
          "meaningKo": "봄",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "さくら",
          "readingKo": "사쿠라",
          "meaningKo": "벚꽃",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "きれい",
          "readingKo": "키레이",
          "meaningKo": "예쁘다, 깨끗하다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "하루 하 사쿠라 가 키레이 데스",
        "하루 와 사쿠라 가 키레에 데스",
        "하루 와 사쿠라 가 키레이 데즈"
      ],
      "distractorsMeaning": [
        "무거운 짐을 들어요",
        "잘 부탁드립니다",
        "알겠습니다"
      ]
    },
    {
      "id": "ext-r-094",
      "level": "advanced",
      "jp": "なつ は うみ へ いきます",
      "jpCompact": "なつはうみへいきます",
      "readingKo": "나츠 와 우미 에 이키마스",
      "readingParts": [
        {
          "text": "나츠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "우미",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "에",
          "isParticleHa": true,
          "label": "조사 へ→에"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "여름에는 바다에 가요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "は(와)와 방향 조사 へ(에)가 한 문장에 같이 나와요.",
      "acceptedTranscripts": [
        "なつはうみへいきます",
        "夏は海へ行きます"
      ],
      "tokens": [
        {
          "jp": "なつ",
          "readingKo": "나츠",
          "meaningKo": "여름",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "うみ",
          "readingKo": "우미",
          "meaningKo": "바다",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "へ",
          "readingKo": "에",
          "meaningKo": "~에/쪽으로",
          "pos": "조사",
          "particleNote": "조사 へ는 \"에\"로 발음"
        },
        {
          "jp": "いきます",
          "readingKo": "이키마스",
          "meaningKo": "갑니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "나츠 하 우미 에 이키마스",
        "나츠 와 우미 헤 이키마스",
        "나츠 와 오미 에 이키마스"
      ],
      "distractorsMeaning": [
        "선생님께 질문을 여쭤봐요",
        "정말로 고마워",
        "모르겠어요"
      ]
    },
    {
      "id": "ext-r-095",
      "level": "advanced",
      "jp": "あき は そら が たかい です",
      "jpCompact": "あきはそらがたかいです",
      "readingKo": "아키 와 소라 가 타카이 데스",
      "readingParts": [
        {
          "text": "아키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "소라",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타카이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "가을은 하늘이 높아요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "たかい는 가격(비싸다)뿐 아니라 높이(높다)에도 써요.",
      "acceptedTranscripts": [
        "あきはそらがたかいです",
        "秋は空が高いです"
      ],
      "tokens": [
        {
          "jp": "あき",
          "readingKo": "아키",
          "meaningKo": "가을",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "そら",
          "readingKo": "소라",
          "meaningKo": "하늘",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "たかい",
          "readingKo": "타카이",
          "meaningKo": "높다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아키 하 소라 가 타카이 데스",
        "아키 와 소라 가 타카에 데스",
        "아키 와 소라 가 타가이 데스"
      ],
      "distractorsMeaning": [
        "고양이가 정말 귀여워요",
        "그저께 비가 내렸어요",
        "몰라요 / 알지 못해요"
      ]
    },
    {
      "id": "ext-r-096",
      "level": "advanced",
      "jp": "ふゆ は とても さむい です",
      "jpCompact": "ふゆはとてもさむいです",
      "readingKo": "후유 와 토테모 사무이 데스",
      "readingParts": [
        {
          "text": "후유",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "사무이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "겨울은 매우 추워요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "봄·여름·가을·겨울 4계절 세트를 완성해 주는 문장이에요.",
      "acceptedTranscripts": [
        "ふゆはとてもさむいです",
        "冬はとても寒いです"
      ],
      "tokens": [
        {
          "jp": "ふゆ",
          "readingKo": "후유",
          "meaningKo": "겨울",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "とても",
          "readingKo": "토테모",
          "meaningKo": "매우",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "さむい",
          "readingKo": "사무이",
          "meaningKo": "춥다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "후유 하 토테모 사무이 데스",
        "후유 와 토테모 사무에 데스",
        "후유 와 토테모 사무이 데즈"
      ],
      "distractorsMeaning": [
        "새가 하늘을 날아요",
        "방을 청소해요",
        "잊어버렸어요"
      ]
    },
    {
      "id": "ext-r-097",
      "level": "advanced",
      "jp": "かぜ が すごく つよい です",
      "jpCompact": "かぜがすごくつよいです",
      "readingKo": "카제 가 스고쿠 츠요이 데스",
      "readingParts": [
        {
          "text": "카제",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스고쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠요이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "바람이 엄청 세요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "かぜ는 맥락에 따라 감기 또는 바람이라는 뜻이에요.",
      "acceptedTranscripts": [
        "かぜがすごくつよいです",
        "風がすごく強いです"
      ],
      "tokens": [
        {
          "jp": "かぜ",
          "readingKo": "카제",
          "meaningKo": "바람",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すごく",
          "readingKo": "스고쿠",
          "meaningKo": "엄청, 매우",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "つよい",
          "readingKo": "츠요이",
          "meaningKo": "세다, 강하다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "카제 가 스고쿠 츠요에 데스",
        "가제 가 스고쿠 츠요이 데스",
        "카제 가 즈고쿠 츠요이 데즈"
      ],
      "distractorsMeaning": [
        "이 꽃은 예쁘네요",
        "그림 그리는 게 즐거워요",
        "실례합니다 (들어가거나 나올 때)"
      ]
    },
    {
      "id": "ext-r-098",
      "level": "advanced",
      "jp": "ともだち と えいが を みます",
      "jpCompact": "ともだちとえいがをみます",
      "readingKo": "토모다치 토 에이가 오 미마스",
      "readingParts": [
        {
          "text": "토모다치",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "에이가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "미마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "친구랑 영화를 봐요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "동반 조사 と와 목적어 조사 を의 조합을 익힐 수 있어요.",
      "acceptedTranscripts": [
        "ともだちとえいがをみます",
        "友達と映画を見ます"
      ],
      "tokens": [
        {
          "jp": "ともだち",
          "readingKo": "토모다치",
          "meaningKo": "친구",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "と",
          "readingKo": "토",
          "meaningKo": "~랑/와",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "えいが",
          "readingKo": "에이가",
          "meaningKo": "영화",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "みます",
          "readingKo": "미마스",
          "meaningKo": "봅니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "토모다치 토 에이가 워 미마스",
        "토모다치 토 헤이가 오 미마스",
        "토모다치 토 에에가 오 미마스"
      ],
      "distractorsMeaning": [
        "오래된 책을 읽었어요",
        "음악을 정말 좋아해요",
        "아쉽네요 / 유감이에요"
      ]
    },
    {
      "id": "ext-r-099",
      "level": "advanced",
      "jp": "ほんや で ほん を かいます",
      "jpCompact": "ほんやでほんをかいます",
      "readingKo": "혼야 데 혼 오 카이마스",
      "readingParts": [
        {
          "text": "혼야",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "혼",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "서점에서 책을 사요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "장소 뒤에 で, 대상 뒤에 を가 이어지는 깔끔한 패턴이에요.",
      "acceptedTranscripts": [
        "ほんやでほんをかいます",
        "本屋で本を買います"
      ],
      "tokens": [
        {
          "jp": "ほんや",
          "readingKo": "혼야",
          "meaningKo": "서점",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ほん",
          "readingKo": "혼",
          "meaningKo": "책",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "かいます",
          "readingKo": "카이마스",
          "meaningKo": "삽니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "혼야 데 혼 워 카이마스",
        "혼야 데 혼 오 카에마스",
        "혼야 데 혼 오 가이마스"
      ],
      "distractorsMeaning": [
        "새 신발을 신어요",
        "잘 먹었습니다",
        "안심했어요 / 다행이에요"
      ]
    },
    {
      "id": "ext-r-100",
      "level": "advanced",
      "jp": "まいにち まんが を よみます",
      "jpCompact": "まいにちまんがをよみます",
      "readingKo": "마이니치 만가 오 요미마스",
      "readingParts": [
        {
          "text": "마이니치",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "만가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "요미마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "매일 만화를 읽어요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "빈도 부사(まいにち)에는 조사 に를 붙이지 않아요.",
      "acceptedTranscripts": [
        "まいにちまんがをよみます",
        "毎日漫画を読みます"
      ],
      "tokens": [
        {
          "jp": "まいにち",
          "readingKo": "마이니치",
          "meaningKo": "매일",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "まんが",
          "readingKo": "만가",
          "meaningKo": "만화",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "よみます",
          "readingKo": "요미마스",
          "meaningKo": "읽습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "마이니치 만가 워 요미마스",
        "마에니치 만가 오 요미마스",
        "마이니치 만가 오 요미마즈"
      ],
      "distractorsMeaning": [
        "큰 나무가 있어요",
        "잘 먹겠습니다",
        "기대돼요"
      ]
    },
    {
      "id": "ext-r-101",
      "level": "advanced",
      "jp": "あたらしい ふく を かいます",
      "jpCompact": "あたらしいふくをかいます",
      "readingKo": "아타라시이 후쿠 오 카이마스",
      "readingParts": [
        {
          "text": "아타라시이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "후쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "새 옷을 사요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "형용사가 명사를 바로 꾸미는 기본 수식 구조예요.",
      "acceptedTranscripts": [
        "あたらしいふくをかいます",
        "新しい服を買います"
      ],
      "tokens": [
        {
          "jp": "あたらしい",
          "readingKo": "아타라시이",
          "meaningKo": "새로운",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "ふく",
          "readingKo": "후쿠",
          "meaningKo": "옷",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "かいます",
          "readingKo": "카이마스",
          "meaningKo": "삽니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아타라시이 후쿠 워 카이마스",
        "아타라시에 후쿠 오 카에마스",
        "아타라시이 후쿠 오 가이마스"
      ],
      "distractorsMeaning": [
        "작은 고양이가 있어요",
        "천만에요",
        "다음에 또 봐요!"
      ]
    },
    {
      "id": "ext-r-102",
      "level": "advanced",
      "jp": "しろい ふく が にあいます",
      "jpCompact": "しろいふくがにあいます",
      "readingKo": "시로이 후쿠 가 니아이마스",
      "readingParts": [
        {
          "text": "시로이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "후쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니아이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "흰 옷이 잘 어울려요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "상대방을 기분 좋게 칭찬할 때 쓰기 좋은 표현이에요.",
      "acceptedTranscripts": [
        "しろいふくがにあいます",
        "白い服が似合います"
      ],
      "tokens": [
        {
          "jp": "しろい",
          "readingKo": "시로이",
          "meaningKo": "하얀",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "ふく",
          "readingKo": "후쿠",
          "meaningKo": "옷",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "にあいます",
          "readingKo": "니아이마스",
          "meaningKo": "어울립니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "시로에 후쿠 가 니아에마스",
        "시로이 후쿠 가 니아이마즈",
        "후루이 혼 오 요미마시타"
      ],
      "distractorsMeaning": [
        "긴 길을 걸어요",
        "안녕히 주무세요",
        "조심해서 가세요"
      ]
    },
    {
      "id": "ext-r-103",
      "level": "advanced",
      "jp": "くろい かさ を かいました",
      "jpCompact": "くろいかさをかいました",
      "readingKo": "쿠로이 카사 오 카이마시타",
      "readingParts": [
        {
          "text": "쿠로이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카사",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카이마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "검은 우산을 샀어요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "과거형 ました를 써서 이미 한 행동을 표현해요.",
      "acceptedTranscripts": [
        "くろいかさをかいました",
        "黒い傘を買いました"
      ],
      "tokens": [
        {
          "jp": "くろい",
          "readingKo": "쿠로이",
          "meaningKo": "검은",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "かさ",
          "readingKo": "카사",
          "meaningKo": "우산",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "かいました",
          "readingKo": "카이마시타",
          "meaningKo": "샀습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "쿠로이 카사 워 카이마시타",
        "쿠로에 카사 오 카에마시타",
        "쿠로이 가사 오 가이마시타"
      ],
      "distractorsMeaning": [
        "한 번 더 부탁드립니다",
        "어서 오세요 (귀가)",
        "도와드릴게요!"
      ]
    },
    {
      "id": "ext-r-104",
      "level": "advanced",
      "jp": "おもい にもつ を もちます",
      "jpCompact": "おもいにもつをもちます",
      "readingKo": "오모이 니모츠 오 모치마스",
      "readingParts": [
        {
          "text": "오모이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니모츠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "모치마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "무거운 짐을 들어요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "공항이나 계단에서 도와줄 때 떠올리기 좋은 문장이에요.",
      "acceptedTranscripts": [
        "おもいにもつをもちます",
        "重い荷物を持ちます"
      ],
      "tokens": [
        {
          "jp": "おもい",
          "readingKo": "오모이",
          "meaningKo": "무거운",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "にもつ",
          "readingKo": "니모츠",
          "meaningKo": "짐",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "もちます",
          "readingKo": "모치마스",
          "meaningKo": "듭니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "워모이 니모츠 워 모치마스",
        "오모에 니모츠 오 모치마스",
        "오모이 니모츠 오 모치마즈"
      ],
      "distractorsMeaning": [
        "잘 부탁드립니다",
        "알겠습니다",
        "잠깐 기다릴게요"
      ]
    },
    {
      "id": "ext-r-105",
      "level": "advanced",
      "jp": "せんせい に しつもん します",
      "jpCompact": "せんせいにしつもんします",
      "readingKo": "센세이 니 시츠몬 시마스",
      "readingParts": [
        {
          "text": "센세이 니 시츠몬 시마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "선생님께 질문해요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "일본어에서는 \"しつもん を ききます\"보다 \"しつもん します(질문합니다)\"가 훨씬 자연스러워요.",
      "acceptedTranscripts": [
        "せんせいにしつもんします",
        "先生に質問します"
      ],
      "tokens": [
        {
          "jp": "せんせい",
          "readingKo": "센세이",
          "meaningKo": "선생님",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에게/께",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "しつもん",
          "readingKo": "시츠몬",
          "meaningKo": "질문",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "센세에 니 시츠몬 시마스",
        "센세이 니 시즈몬 시마스",
        "센세이 니 시츠몬 시마즈"
      ],
      "distractorsMeaning": [
        "정말로 고마워",
        "모르겠어요",
        "늦었어요 미안해요"
      ]
    },
    {
      "id": "ext-r-106",
      "level": "advanced",
      "jp": "ねこ が とても かわいい です",
      "jpCompact": "ねこがとてもかわいいです",
      "readingKo": "네코 가 토테모 카와이이 데스",
      "readingParts": [
        {
          "text": "네코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카와이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "고양이가 정말 귀여워요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "일상에서 자주 쓰는 감정 표현 + 동물 조합이에요.",
      "acceptedTranscripts": [
        "ねこがとてもかわいいです",
        "猫がとても可愛いです"
      ],
      "tokens": [
        {
          "jp": "ねこ",
          "readingKo": "네코",
          "meaningKo": "고양이",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "とても",
          "readingKo": "토테모",
          "meaningKo": "정말, 매우",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "かわいい",
          "readingKo": "카와이이",
          "meaningKo": "귀엽다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "네코 가 토테모 카하이이 데스",
        "네코 가 토테모 카와에에 데스",
        "네코 가 토테모 가와이이 데스"
      ],
      "distractorsMeaning": [
        "그저께 비가 내렸어요",
        "몰라요 / 알지 못해요",
        "오래 기다리셨죠"
      ]
    },
    {
      "id": "ext-r-107",
      "level": "advanced",
      "jp": "とり が そら を とびます",
      "jpCompact": "とりがそらをとびます",
      "readingKo": "토리 가 소라 오 토비마스",
      "readingParts": [
        {
          "text": "토리",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "소라",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토비마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "새가 하늘을 날아요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "통과하는 공간(하늘) 뒤에도 조사 を를 써요.",
      "acceptedTranscripts": [
        "とりがそらをとびます",
        "鳥が空を飛びます"
      ],
      "tokens": [
        {
          "jp": "とり",
          "readingKo": "토리",
          "meaningKo": "새",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "そら",
          "readingKo": "소라",
          "meaningKo": "하늘",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "とびます",
          "readingKo": "토비마스",
          "meaningKo": "납니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "토리 가 소라 워 토비마스",
        "토리 가 소라 오 토비마즈",
        "모우 이치도 오네가이 시마스"
      ],
      "distractorsMeaning": [
        "방을 청소해요",
        "잊어버렸어요",
        "신경 쓰지 마"
      ]
    },
    {
      "id": "ext-r-108",
      "level": "advanced",
      "jp": "この はな は きれい です ね",
      "jpCompact": "このはなはきれいですね",
      "readingKo": "코노 하나 와 키레이 데스 네",
      "readingParts": [
        {
          "text": "코노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "하나",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "키레이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이 꽃은 예쁘네요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "この는 반드시 명사 앞에 붙여 \"이~\"로 써요.",
      "acceptedTranscripts": [
        "このはなはきれいですね",
        "この花は綺麗ですね"
      ],
      "tokens": [
        {
          "jp": "この",
          "readingKo": "코노",
          "meaningKo": "이 (명사 수식)",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "はな",
          "readingKo": "하나",
          "meaningKo": "꽃",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "きれい",
          "readingKo": "키레이",
          "meaningKo": "예쁘다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네요 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코노 하나 하 키레이 데스 네",
        "코노 하나 와 키레에 데스 네",
        "코노 하나 와 키레이 데즈 네"
      ],
      "distractorsMeaning": [
        "그림 그리는 게 즐거워요",
        "실례합니다 (들어가거나 나올 때)",
        "벚꽃"
      ]
    },
    {
      "id": "ext-r-109",
      "level": "advanced",
      "jp": "ふるい ほん を よみました",
      "jpCompact": "ふるいほんをよみました",
      "readingKo": "후루이 혼 오 요미마시타",
      "readingParts": [
        {
          "text": "후루이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "혼",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "요미마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "오래된 책을 읽었어요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "형용사 + 명사 + を + 과거 동사 패턴이에요.",
      "acceptedTranscripts": [
        "ふるいほんをよみました",
        "古い本を読みました"
      ],
      "tokens": [
        {
          "jp": "ふるい",
          "readingKo": "후루이",
          "meaningKo": "오래된",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "ほん",
          "readingKo": "혼",
          "meaningKo": "책",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "よみました",
          "readingKo": "요미마시타",
          "meaningKo": "읽었습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "후루이 혼 워 요미마시타",
        "후루에 혼 오 요미마시타",
        "혼토우 니 아리가토우"
      ],
      "distractorsMeaning": [
        "음악을 정말 좋아해요",
        "아쉽네요 / 유감이에요",
        "비행기"
      ]
    },
    {
      "id": "ext-r-110",
      "level": "advanced",
      "jp": "あたらしい くつ を はきます",
      "jpCompact": "あたらしいくつをはきます",
      "readingKo": "아타라시이 쿠츠 오 하키마스",
      "readingParts": [
        {
          "text": "아타라시이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠츠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "하키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "새 신발을 신어요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "신발·바지·치마를 착용할 때는 はきます를 써요.",
      "acceptedTranscripts": [
        "あたらしいくつをはきます",
        "新しい靴を履きます"
      ],
      "tokens": [
        {
          "jp": "あたらしい",
          "readingKo": "아타라시이",
          "meaningKo": "새로운",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "くつ",
          "readingKo": "쿠츠",
          "meaningKo": "신발",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "はきます",
          "readingKo": "하키마스",
          "meaningKo": "신습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아타라시이 쿠츠 워 하키마스",
        "아타라시에 쿠츠 오 하키마스",
        "아타라시이 쿠츠 오 하키마즈"
      ],
      "distractorsMeaning": [
        "잘 먹었습니다",
        "안심했어요 / 다행이에요",
        "지하철"
      ]
    },
    {
      "id": "ext-r-111",
      "level": "advanced",
      "jp": "おおきい き が あります",
      "jpCompact": "おおきいきがあります",
      "readingKo": "오오키이 키 가 아리마스",
      "readingParts": [
        {
          "text": "오오키이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "큰 나무가 있어요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "식물·사물의 존재는 います가 아니라 あります를 써요.",
      "acceptedTranscripts": [
        "おおきいきがあります",
        "大きい木があります"
      ],
      "tokens": [
        {
          "jp": "おおきい",
          "readingKo": "오오키이",
          "meaningKo": "큰",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "き",
          "readingKo": "키",
          "meaningKo": "나무",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あります",
          "readingKo": "아리마스",
          "meaningKo": "있습니다 (사물)",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "워워키이 키 가 아리마스",
        "오오키에 키 가 아리마스",
        "오오키이 키 가 아리마즈"
      ],
      "distractorsMeaning": [
        "잘 먹겠습니다",
        "기대돼요",
        "공원"
      ]
    },
    {
      "id": "ext-r-112",
      "level": "advanced",
      "jp": "ちいさい ねこ が います",
      "jpCompact": "ちいさいねこがいます",
      "readingKo": "치이사이 네코 가 이마스",
      "readingParts": [
        {
          "text": "치이사이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "작은 고양이가 있어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "동물·사람의 존재에는 います를 써서 나무(あります)와 구분해요.",
      "acceptedTranscripts": [
        "ちいさいねこがいます",
        "小さい猫がいます"
      ],
      "tokens": [
        {
          "jp": "ちいさい",
          "readingKo": "치이사이",
          "meaningKo": "작은",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "ねこ",
          "readingKo": "네코",
          "meaningKo": "고양이",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "います",
          "readingKo": "이마스",
          "meaningKo": "있습니다 (생물)",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "치에사에 네코 가 에마스",
        "치이사이 네코 가 이마즈",
        "에 오 카쿠 노 가 타노시이 데스"
      ],
      "distractorsMeaning": [
        "천만에요",
        "다음에 또 봐요!",
        "영화관"
      ]
    },
    {
      "id": "ext-r-113",
      "level": "advanced",
      "jp": "ながい みち を あるきます",
      "jpCompact": "ながいみちをあるきます",
      "readingKo": "나가이 미치 오 아루키마스",
      "readingParts": [
        {
          "text": "나가이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "미치",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아루키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "긴 길을 걸어요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "ながい(길다)와 みち(길)의 조합으로 기억하기 쉬워요.",
      "acceptedTranscripts": [
        "ながいみちをあるきます",
        "長い道を歩きます"
      ],
      "tokens": [
        {
          "jp": "ながい",
          "readingKo": "나가이",
          "meaningKo": "긴",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "みち",
          "readingKo": "미치",
          "meaningKo": "길",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "あるきます",
          "readingKo": "아루키마스",
          "meaningKo": "걷습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "나가이 미치 워 아루키마스",
        "나가에 미치 오 아루키마스",
        "나가이 미치 오 아루키마즈"
      ],
      "distractorsMeaning": [
        "안녕히 주무세요",
        "조심해서 가세요",
        "달걀 / 계란"
      ]
    },
    {
      "id": "ext-r-114",
      "level": "advanced",
      "jp": "もう いちど おねがい します",
      "jpCompact": "もういちどおねがいします",
      "readingKo": "모우 이치도 오네가이 시마스",
      "readingParts": [
        {
          "text": "모우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이치도",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오네가이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "한 번 더 부탁드립니다",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "상대 말을 못 들었을 때 가장 정중하게 다시 묻는 말이에요.",
      "acceptedTranscripts": [
        "もういちどおねがいします",
        "もう一度お願いします"
      ],
      "tokens": [
        {
          "jp": "もう",
          "readingKo": "모우",
          "meaningKo": "또, 한 번 더",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いちど",
          "readingKo": "이치도",
          "meaningKo": "한 번",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "おねがい",
          "readingKo": "오네가이",
          "meaningKo": "부탁",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모우 이치도 워네가이 시마스",
        "모오 이치도 오네가이 시마스",
        "모우 에치도 오네가에 시마스"
      ],
      "distractorsMeaning": [
        "어서 오세요 (귀가)",
        "도와드릴게요!",
        "생선 / 물고기"
      ]
    },
    {
      "id": "ext-r-115",
      "level": "advanced",
      "jp": "よろしく おねがい します",
      "jpCompact": "よろしくおねがいします",
      "readingKo": "요로시쿠 오네가이 시마스",
      "readingParts": [
        {
          "text": "요로시쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오네가이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "잘 부탁드립니다",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "자기소개나 부탁할 때 빼놓지 않는 정중 인사예요.",
      "acceptedTranscripts": [
        "よろしくおねがいします",
        "よろしくお願いします"
      ],
      "tokens": [
        {
          "jp": "よろしく",
          "readingKo": "요로시쿠",
          "meaningKo": "잘",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "おねがい",
          "readingKo": "오네가이",
          "meaningKo": "부탁",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "요로시쿠 워네가이 시마스",
        "요로시쿠 오네가에 시마스",
        "요로시쿠 오네가이 시마즈"
      ],
      "distractorsMeaning": [
        "알겠습니다",
        "잠깐 기다릴게요",
        "채소 / 야채"
      ]
    },
    {
      "id": "ext-r-116",
      "level": "advanced",
      "jp": "ほんとう に ありがとう",
      "jpCompact": "ほんとうにありがとう",
      "readingKo": "혼토우 니 아리가토우",
      "readingParts": [
        {
          "text": "혼토우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아리가토우",
          "isParticleHa": false
        }
      ],
      "meaningKo": "정말로 고마워",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "감정/반응",
      "nuanceNote": "그냥 ありがとう보다 진심을 꾹 담아 전할 때 써요.",
      "acceptedTranscripts": [
        "ほんとうにありがとう",
        "本当にありがとう"
      ],
      "tokens": [
        {
          "jp": "ほんとう",
          "readingKo": "혼토우",
          "meaningKo": "정말",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~로 (부사화)",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ありがとう",
          "readingKo": "아리가토우",
          "meaningKo": "고마워",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "혼토오 니 아리가토오",
        "도우 이타시마시테",
        "시츠레이 시마스"
      ],
      "distractorsMeaning": [
        "모르겠어요",
        "늦었어요 미안해요",
        "사과"
      ]
    },
    {
      "id": "ext-r-117",
      "level": "advanced",
      "jp": "おととい あめ が ふりました",
      "jpCompact": "おとといあめがふりました",
      "readingKo": "오토토이 아메 가 후리마시타",
      "readingParts": [
        {
          "text": "오토토이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아메",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "후리마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "그저께 비가 내렸어요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "おととい는 \"그저께\"로 과거 시제와 함께 써요.",
      "acceptedTranscripts": [
        "おとといあめがふりました",
        "一昨日雨が降りました"
      ],
      "tokens": [
        {
          "jp": "おととい",
          "readingKo": "오토토이",
          "meaningKo": "그저께",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "あめ",
          "readingKo": "아메",
          "meaningKo": "비",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ふりました",
          "readingKo": "후리마시타",
          "meaningKo": "내렸습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "워토토이 아메 가 후리마시타",
        "오토토에 아메 가 후리마시타",
        "오야스미나사이"
      ],
      "distractorsMeaning": [
        "몰라요 / 알지 못해요",
        "오래 기다리셨죠",
        "약"
      ]
    },
    {
      "id": "ext-r-118",
      "level": "advanced",
      "jp": "へや を そうじ します",
      "jpCompact": "へやをそうじします",
      "readingKo": "헤야 오 소우지 시마스",
      "readingParts": [
        {
          "text": "헤야",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "소우지",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "방을 청소해요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "주말 집안일을 말할 때 자주 쓰는 표현이에요.",
      "acceptedTranscripts": [
        "へやをそうじします",
        "部屋を掃除します"
      ],
      "tokens": [
        {
          "jp": "へや",
          "readingKo": "헤야",
          "meaningKo": "방",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "そうじ",
          "readingKo": "소우지",
          "meaningKo": "청소",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "헤야 워 소우지 시마스",
        "헤야 오 소오지 시마스",
        "헤야 오 소우지 시마즈"
      ],
      "distractorsMeaning": [
        "잊어버렸어요",
        "신경 쓰지 마",
        "머리"
      ]
    },
    {
      "id": "ext-r-119",
      "level": "advanced",
      "jp": "え を かく の が たのしい です",
      "jpCompact": "えをかくのがたのしいです",
      "readingKo": "에 오 카쿠 노 가 타노시이 데스",
      "readingParts": [
        {
          "text": "에",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타노시이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "그림 그리는 게 즐거워요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "え는 그림이라는 뜻의 짧은 명사예요.",
      "acceptedTranscripts": [
        "えをかくのがたのしいです",
        "絵を描くのが楽しいです"
      ],
      "tokens": [
        {
          "jp": "え",
          "readingKo": "에",
          "meaningKo": "그림",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "かく",
          "readingKo": "카쿠",
          "meaningKo": "그리다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~하는 것",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "たのしい",
          "readingKo": "타노시이",
          "meaningKo": "즐겁다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "에 워 카쿠 노 가 타노시이 데스",
        "헤 오 카쿠 노 가 타노시이 데스",
        "에 오 카쿠 노 가 타노시에 데스"
      ],
      "distractorsMeaning": [
        "실례합니다 (들어가거나 나올 때)",
        "벚꽃",
        "안경"
      ]
    },
    {
      "id": "ext-r-120",
      "level": "advanced",
      "jp": "おんがく が だいすき です",
      "jpCompact": "おんがくがだいすきです",
      "readingKo": "온가쿠 가 다이스키 데스",
      "readingParts": [
        {
          "text": "온가쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "다이스키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "음악을 정말 좋아해요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "すき보다 한 단계 더 강한 애정을 だいすき로 표현해요.",
      "acceptedTranscripts": [
        "おんがくがだいすきです",
        "音楽が大好きです"
      ],
      "tokens": [
        {
          "jp": "おんがく",
          "readingKo": "온가쿠",
          "meaningKo": "음악",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "だいすき",
          "readingKo": "다이스키",
          "meaningKo": "정말 좋아함",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "온가쿠 가 다에스키 데스",
        "온가쿠 가 다이즈키 데즈",
        "와카리마센"
      ],
      "distractorsMeaning": [
        "아쉽네요 / 유감이에요",
        "비행기",
        "시계"
      ]
    },
    {
      "id": "ext-r-121",
      "level": "intermediate",
      "jp": "いま ごはん を たべて います か",
      "jpCompact": "いまごはんをたべていますか",
      "readingKo": "이마 고한 오 타베테 이마스 카",
      "readingParts": [
        { "text": "이마 고한 ", "isParticleHa": false },
        { "text": "오", "isParticleHa": true, "label": "조사 を→오" },
        { "text": " 타베테 이마스 카", "isParticleHa": false }
      ],
      "meaningKo": "지금 밥 먹고 있어요?",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "진행형(~하고 있어요)은 \"〜て います\"를 써요! \"たべて です か\"는 틀린 표현이고 \"たべて います か\"가 자연스러워요.",
      "acceptedTranscripts": [
        "いまごはんをたべていますか",
        "今ご飯を食べていますか",
        "いまごはんたべていますか"
      ],
      "tokens": [
        { "jp": "いま", "readingKo": "이마", "meaningKo": "지금", "pos": "명사", "particleNote": "" },
        { "jp": "ごはん", "readingKo": "고한", "meaningKo": "밥", "pos": "명사", "particleNote": "단어 속 は는 \"하\"로 발음" },
        { "jp": "を", "readingKo": "오", "meaningKo": "~을/를", "pos": "조사", "particleNote": "조사 を는 \"오\"로 발음" },
        { "jp": "たべて", "readingKo": "타베테", "meaningKo": "먹고", "pos": "표현", "particleNote": "" },
        { "jp": "います", "readingKo": "이마스", "meaningKo": "있습니다 (~는 중이에요)", "pos": "표현", "particleNote": "" },
        { "jp": "か", "readingKo": "카", "meaningKo": "(의문)", "pos": "조사", "particleNote": "" }
      ],
      "distractorsReading": [
        "이마 고완 오 타베테 이마스 카",
        "이마 고한 워 타베테 이마스 카",
        "이마 고한 오 타베데 이마즈 카"
      ],
      "distractorsMeaning": [
        "지금 밥 먹는 중이에요",
        "지금 뭐 하고 있어요?",
        "아침밥 먹었어요?"
      ]
    },
    {
      "id": "ext-r-122",
      "level": "intermediate",
      "jp": "いま ごはん を たべて います",
      "jpCompact": "いまごはんをたべています",
      "readingKo": "이마 고한 오 타베테 이마스",
      "readingParts": [
        { "text": "이마 고한 ", "isParticleHa": false },
        { "text": "오", "isParticleHa": true, "label": "조사 を→오" },
        { "text": " 타베테 이마스", "isParticleHa": false }
      ],
      "meaningKo": "지금 밥 먹는 중이에요",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "지금 막 하고 있는 동작은 동사 て형 + います! 반말 회화에선 \"たべてる\"로 줄여 말해요.",
      "acceptedTranscripts": [
        "いまごはんをたべています",
        "今ご飯を食べています",
        "いまごはんたべています"
      ],
      "tokens": [
        { "jp": "いま", "readingKo": "이마", "meaningKo": "지금", "pos": "명사", "particleNote": "" },
        { "jp": "ごはん", "readingKo": "고한", "meaningKo": "밥", "pos": "명사", "particleNote": "단어 속 は는 \"하\"로 발음" },
        { "jp": "を", "readingKo": "오", "meaningKo": "~을/를", "pos": "조사", "particleNote": "조사 を는 \"오\"로 발음" },
        { "jp": "たべて", "readingKo": "타베테", "meaningKo": "먹고", "pos": "표현", "particleNote": "" },
        { "jp": "います", "readingKo": "이마스", "meaningKo": "있습니다 (~는 중이에요)", "pos": "표현", "particleNote": "" }
      ],
      "distractorsReading": [
        "이마 고한 워 타베테 이마스",
        "이마 고완 오 타베테 이마스",
        "이마 고한 오 다베테 이마즈"
      ],
      "distractorsMeaning": [
        "지금 책 읽고 있어요",
        "지금 집에서 쉬고 있어요",
        "많이 먹었어요"
      ]
    },
    {
      "id": "ext-r-123",
      "level": "intermediate",
      "jp": "いま なに を して います か",
      "jpCompact": "いまなにをしていますか",
      "readingKo": "이마 나니 오 시테 이마스 카",
      "readingParts": [
        { "text": "이마 나니 ", "isParticleHa": false },
        { "text": "오", "isParticleHa": true, "label": "조사 を→오" },
        { "text": " 시테 이마스 카", "isParticleHa": false }
      ],
      "meaningKo": "지금 뭐 하고 있어요?",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "카톡·전화 안부 1순위! する의 て형 して + います か예요.",
      "acceptedTranscripts": [
        "いまなにをしていますか",
        "今何をしていますか",
        "いまなにしてますか"
      ],
      "tokens": [
        { "jp": "いま", "readingKo": "이마", "meaningKo": "지금", "pos": "명사", "particleNote": "" },
        { "jp": "なに", "readingKo": "나니", "meaningKo": "무엇, 뭐", "pos": "명사", "particleNote": "" },
        { "jp": "を", "readingKo": "오", "meaningKo": "~을/를", "pos": "조사", "particleNote": "조사 を는 \"오\"로 발음" },
        { "jp": "して", "readingKo": "시테", "meaningKo": "하고", "pos": "표현", "particleNote": "" },
        { "jp": "います", "readingKo": "이마스", "meaningKo": "있습니다", "pos": "표현", "particleNote": "" },
        { "jp": "か", "readingKo": "카", "meaningKo": "(의문)", "pos": "조사", "particleNote": "" }
      ],
      "distractorsReading": [
        "이마 나니 워 시테 이마스 카",
        "이마 난 오 시테 이마스 카",
        "이마 나니 오 지테 이마즈 카"
      ],
      "distractorsMeaning": [
        "지금 밥 먹고 있어요?",
        "지금 몇 시인가요?",
        "지금 음악 듣고 있어요"
      ]
    },
    {
      "id": "ext-r-124",
      "level": "intermediate",
      "jp": "いま ほん を よんで います",
      "jpCompact": "いまほんをよんでいます",
      "readingKo": "이마 혼 오 욘데 이마스",
      "readingParts": [
        { "text": "이마 혼 ", "isParticleHa": false },
        { "text": "오", "isParticleHa": true, "label": "조사 を→오" },
        { "text": " 욘데 이마스", "isParticleHa": false }
      ],
      "meaningKo": "지금 책 읽고 있어요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "よむ(읽다)의 て형 よんで + います로 \"읽고 있어요\"가 돼요.",
      "acceptedTranscripts": [
        "いまほんをよんでいます",
        "今本を読んでいます"
      ],
      "tokens": [
        { "jp": "いま", "readingKo": "이마", "meaningKo": "지금", "pos": "명사", "particleNote": "" },
        { "jp": "ほん", "readingKo": "혼", "meaningKo": "책", "pos": "명사", "particleNote": "" },
        { "jp": "を", "readingKo": "오", "meaningKo": "~을/를", "pos": "조사", "particleNote": "조사 を는 \"오\"로 발음" },
        { "jp": "よんで", "readingKo": "욘데", "meaningKo": "읽고", "pos": "표현", "particleNote": "" },
        { "jp": "います", "readingKo": "이마스", "meaningKo": "있습니다", "pos": "표현", "particleNote": "" }
      ],
      "distractorsReading": [
        "이마 혼 워 욘데 이마스",
        "이마 혼 오 요테 이마스",
        "이마 폰 오 욘테 이마즈"
      ],
      "distractorsMeaning": [
        "지금 음악 듣고 있어요",
        "매일 만화를 읽어요",
        "지금 방 청소하고 있어요"
      ]
    },
    {
      "id": "ext-r-125",
      "level": "intermediate",
      "jp": "いま おんがく を きいて います",
      "jpCompact": "いまおんがくをきいています",
      "readingKo": "이마 온가쿠 오 키이테 이마스",
      "readingParts": [
        { "text": "이마 온가쿠 ", "isParticleHa": false },
        { "text": "오", "isParticleHa": true, "label": "조사 を→오" },
        { "text": " 키이테 이마스", "isParticleHa": false }
      ],
      "meaningKo": "지금 음악 듣고 있어요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "きく(듣다)의 て형 きいて + います! 일상에서 정말 자주 써요.",
      "acceptedTranscripts": [
        "いまおんがくをきいています",
        "今音楽を聴いています",
        "今音楽を聞いています"
      ],
      "tokens": [
        { "jp": "いま", "readingKo": "이마", "meaningKo": "지금", "pos": "명사", "particleNote": "" },
        { "jp": "おんがく", "readingKo": "온가쿠", "meaningKo": "음악", "pos": "명사", "particleNote": "" },
        { "jp": "を", "readingKo": "오", "meaningKo": "~을/를", "pos": "조사", "particleNote": "조사 を는 \"오\"로 발음" },
        { "jp": "きいて", "readingKo": "키이테", "meaningKo": "듣고", "pos": "표현", "particleNote": "" },
        { "jp": "います", "readingKo": "이마스", "meaningKo": "있습니다", "pos": "표현", "particleNote": "" }
      ],
      "distractorsReading": [
        "이마 온가쿠 워 키이테 이마스",
        "이마 온카쿠 오 기이테 이마스",
        "이마 온가쿠 오 키테 이마즈"
      ],
      "distractorsMeaning": [
        "지금 책 읽고 있어요",
        "음악을 정말 좋아해요",
        "지금 친구랑 이야기하고 있어요"
      ]
    },
    {
      "id": "ext-r-126",
      "level": "advanced",
      "jp": "いま ともだち と はなして います",
      "jpCompact": "いまともだちとはなしています",
      "readingKo": "이마 토모다치 토 하나시테 이마스",
      "readingParts": [
        { "text": "이마 토모다치 토 하나시테 이마스", "isParticleHa": false }
      ],
      "meaningKo": "지금 친구랑 이야기하고 있어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "はなす(이야기하다)의 て형 はなして + います! 단어 속 は는 \"하\"로 읽어요.",
      "acceptedTranscripts": [
        "いまともだちとはなしています",
        "今友達と話しています"
      ],
      "tokens": [
        { "jp": "いま", "readingKo": "이마", "meaningKo": "지금", "pos": "명사", "particleNote": "" },
        { "jp": "ともだち", "readingKo": "토모다치", "meaningKo": "친구", "pos": "명사", "particleNote": "" },
        { "jp": "と", "readingKo": "토", "meaningKo": "~랑, ~와 함께", "pos": "조사", "particleNote": "" },
        { "jp": "はなして", "readingKo": "하나시테", "meaningKo": "이야기하고", "pos": "표현", "particleNote": "단어 속 は는 \"하\"로 발음" },
        { "jp": "います", "readingKo": "이마스", "meaningKo": "있습니다", "pos": "표현", "particleNote": "" }
      ],
      "distractorsReading": [
        "이마 토모다치 토 와나시테 이마스",
        "이마 도모다지 도 하나시테 이마스",
        "이마 토모다치 토 하나지테 이마즈"
      ],
      "distractorsMeaning": [
        "친구랑 놀아요",
        "친구랑 영화를 봐요",
        "지금 집에서 쉬고 있어요"
      ]
    },
    {
      "id": "ext-r-127",
      "level": "advanced",
      "jp": "いま へや を そうじ して います",
      "jpCompact": "いまへやをそうじしています",
      "readingKo": "이마 헤야 오 소우지 시테 이마스",
      "readingParts": [
        { "text": "이마 헤야 ", "isParticleHa": false },
        { "text": "오", "isParticleHa": true, "label": "조사 を→오" },
        { "text": " 소우지 시테 이마스", "isParticleHa": false }
      ],
      "meaningKo": "지금 방 청소하고 있어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "명사 + する 동사도 して います를 붙이면 바로 \"~하는 중이에요\"가 돼요.",
      "acceptedTranscripts": [
        "いまへやをそうじしています",
        "今部屋を掃除しています"
      ],
      "tokens": [
        { "jp": "いま", "readingKo": "이마", "meaningKo": "지금", "pos": "명사", "particleNote": "" },
        { "jp": "へや", "readingKo": "헤야", "meaningKo": "방", "pos": "명사", "particleNote": "" },
        { "jp": "を", "readingKo": "오", "meaningKo": "~을/를", "pos": "조사", "particleNote": "조사 を는 \"오\"로 발음" },
        { "jp": "そうじ", "readingKo": "소우지", "meaningKo": "청소", "pos": "명사", "particleNote": "" },
        { "jp": "して", "readingKo": "시테", "meaningKo": "하고", "pos": "표현", "particleNote": "" },
        { "jp": "います", "readingKo": "이마스", "meaningKo": "있습니다", "pos": "표현", "particleNote": "" }
      ],
      "distractorsReading": [
        "이마 에야 오 소우지 시테 이마스",
        "이마 헤야 워 소우지 시테 이마스",
        "이마 헤야 오 소우시 지테 이마즈"
      ],
      "distractorsMeaning": [
        "방을 청소해요",
        "지금 밥 먹는 중이에요",
        "방은 조금 좁아요"
      ]
    },
    {
      "id": "ext-r-128",
      "level": "intermediate",
      "jp": "いま うち で やすんで います",
      "jpCompact": "いまうちでやすんでいます",
      "readingKo": "이마 우치 데 야슨데 이마스",
      "readingParts": [
        { "text": "이마 우치 데 야슨데 이마스", "isParticleHa": false }
      ],
      "meaningKo": "지금 집에서 쉬고 있어요",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "やすむ(쉬다)의 て형 やすんで + います! 집에서 쉬고 있을 때 바로 써먹어 보세요.",
      "acceptedTranscripts": [
        "いまうちでやすんでいます",
        "今家で休んでいます"
      ],
      "tokens": [
        { "jp": "いま", "readingKo": "이마", "meaningKo": "지금", "pos": "명사", "particleNote": "" },
        { "jp": "うち", "readingKo": "우치", "meaningKo": "집 (우리 집)", "pos": "명사", "particleNote": "" },
        { "jp": "で", "readingKo": "데", "meaningKo": "~에서", "pos": "조사", "particleNote": "" },
        { "jp": "やすんで", "readingKo": "야슨데", "meaningKo": "쉬고", "pos": "표현", "particleNote": "" },
        { "jp": "います", "readingKo": "이마스", "meaningKo": "있습니다", "pos": "표현", "particleNote": "" }
      ],
      "distractorsReading": [
        "이마 우치 테 야슨데 이마스",
        "이마 우지 데 야스데 이마스",
        "이마 우치 데 야슨테 이마즈"
      ],
      "distractorsMeaning": [
        "조금 쉴게요",
        "지금은 집에 있어요",
        "지금 밥 먹는 중이에요"
      ]
    },
    {
      "level": "beginner",
      "jp": "はじめまして",
      "jpCompact": "はじめまして",
      "readingKo": "하지메마시테",
      "readingParts": [
        {
          "text": "하지메마시테",
          "isParticleHa": false
        }
      ],
      "meaningKo": "처음 뵙겠습니다",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "자기소개 시작할 때 무조건 쓰는 첫마디예요.",
      "acceptedTranscripts": [
        "はじめまして",
        "初めまして"
      ],
      "tokens": [
        {
          "jp": "はじめまして",
          "readingKo": "하지메마시테",
          "meaningKo": "처음 뵙겠습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "하지메마시데",
        "하지메마지테",
        "하지메마시테 데스"
      ],
      "distractorsMeaning": [
        "지금 갈게!",
        "거짓말이지? / 설마!",
        "보고 싶어요"
      ],
      "id": "ext-r-129"
    },
    {
      "level": "beginner",
      "jp": "おつかれ",
      "jpCompact": "おつかれ",
      "readingKo": "오츠카레",
      "readingParts": [
        {
          "text": "오츠카레",
          "isParticleHa": false
        }
      ],
      "meaningKo": "수고했어!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "일상 대화",
      "nuanceNote": "친한 친구나 동료에게 가볍게 건네는 인사예요.",
      "acceptedTranscripts": [
        "おつかれ",
        "お疲れ"
      ],
      "tokens": [
        {
          "jp": "おつかれ",
          "readingKo": "오츠카레",
          "meaningKo": "수고했어",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오츠가레",
        "우츠카레",
        "오츠카레 데스"
      ],
      "distractorsMeaning": [
        "또 연락할게!",
        "그립네요",
        "도와주세요"
      ],
      "id": "ext-r-130"
    },
    {
      "level": "beginner",
      "jp": "ふくろ は いりません",
      "jpCompact": "ふくろはいりません",
      "readingKo": "후쿠로 와 이리마센",
      "readingParts": [
        {
          "text": "후쿠로",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이리마센",
          "isParticleHa": false
        }
      ],
      "meaningKo": "봉투는 괜찮아요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "일본 편의점·마트에서 가장 많이 쓰는 1순위 한마디!",
      "acceptedTranscripts": [
        "ふくろはいりません",
        "袋はいりません"
      ],
      "tokens": [
        {
          "jp": "ふくろ",
          "readingKo": "후쿠로",
          "meaningKo": "봉투",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "いりません",
          "readingKo": "이리마센",
          "meaningKo": "필요 없어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "후쿠로 하 이리마센",
        "후구로 와 이리마센",
        "후쿠로 와 에리마센"
      ],
      "distractorsMeaning": [
        "무서워요",
        "벌써 끝났어요?",
        "많이 더워졌네요"
      ],
      "id": "ext-r-131"
    },
    {
      "level": "beginner",
      "jp": "ふくろ を ください",
      "jpCompact": "ふくろをください",
      "readingKo": "후쿠로 오 쿠다사이",
      "readingParts": [
        {
          "text": "후쿠로",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "봉투 하나 주세요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "편의점 계산대에서 봉투 필요할 때 바로 써보세요.",
      "acceptedTranscripts": [
        "ふくろをください",
        "袋をください"
      ],
      "tokens": [
        {
          "jp": "ふくろ",
          "readingKo": "후쿠로",
          "meaningKo": "봉투",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "후쿠로 워 쿠다사이",
        "후쿠로 오 쿠타사이",
        "후구로 오 쿠다사이"
      ],
      "distractorsMeaning": [
        "늦어서 죄송해요",
        "내일 시간 있어요",
        "포장해 주세요"
      ],
      "id": "ext-r-132"
    },
    {
      "level": "beginner",
      "jp": "これ ひとつ ください",
      "jpCompact": "これひとつください",
      "readingKo": "코레 히토츠 쿠다사이",
      "readingParts": [
        {
          "text": "코레",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "히토츠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이거 하나 주세요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "가게에서 메뉴판이나 진열대 가리키며 쓰기 딱 좋아요.",
      "acceptedTranscripts": [
        "これひとつください",
        "これ一つください"
      ],
      "tokens": [
        {
          "jp": "これ",
          "readingKo": "코레",
          "meaningKo": "이거",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "ひとつ",
          "readingKo": "히토츠",
          "meaningKo": "하나",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코레 히토츠 쿠타사이",
        "고레 히토츠 쿠다사이",
        "코레 히도츠 쿠다사이"
      ],
      "distractorsMeaning": [
        "부탁해!",
        "매운 건 못 먹어요",
        "따로 계산해 주세요"
      ],
      "id": "ext-r-133"
    },
    {
      "level": "beginner",
      "jp": "これ ふたつ ください",
      "jpCompact": "これふたつください",
      "readingKo": "코레 후타츠 쿠다사이",
      "readingParts": [
        {
          "text": "코레",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "후타츠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이거 두 개 주세요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "하나(ひとつ), 둘(ふたつ)만 알아도 주문이 확 쉬워져요.",
      "acceptedTranscripts": [
        "これふたつください",
        "これ二つください"
      ],
      "tokens": [
        {
          "jp": "これ",
          "readingKo": "코레",
          "meaningKo": "이거",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "ふたつ",
          "readingKo": "후타츠",
          "meaningKo": "둘",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코레 후다츠 쿠다사이",
        "고레 후타츠 쿠다사이",
        "코레 후타츠 구다사이"
      ],
      "distractorsMeaning": [
        "술은 안 마셔요",
        "여기 맛이 좋아요",
        "다른 색도 있어요?"
      ],
      "id": "ext-r-134"
    },
    {
      "level": "beginner",
      "jp": "ここ で たべます",
      "jpCompact": "ここでたべます",
      "readingKo": "코코 데 타베마스",
      "readingParts": [
        {
          "text": "코코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타베마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "먹고 갈게요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "카페·패스트푸드점에서 매장 식사할 때 쓰는 말이에요.",
      "acceptedTranscripts": [
        "ここでたべます",
        "ここで食べます"
      ],
      "tokens": [
        {
          "jp": "ここ",
          "readingKo": "코코",
          "meaningKo": "여기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "たべます",
          "readingKo": "타베마스",
          "meaningKo": "먹습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코코 데 타베마즈",
        "코코 데 다베마스",
        "고코 데 타베마스"
      ],
      "distractorsMeaning": [
        "점심 먹었어요?",
        "작은 사이즈도 있어요?",
        "곧 문 닫아요"
      ],
      "id": "ext-r-135"
    },
    {
      "level": "beginner",
      "jp": "ここ で おります",
      "jpCompact": "ここでおります",
      "readingKo": "코코 데 오리마스",
      "readingParts": [
        {
          "text": "코코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "여기서 내릴게요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "버스나 택시에서 내릴 때 기사님께 말하는 표현이에요.",
      "acceptedTranscripts": [
        "ここでおります",
        "ここで降ります"
      ],
      "tokens": [
        {
          "jp": "ここ",
          "readingKo": "코코",
          "meaningKo": "여기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "おります",
          "readingKo": "오리마스",
          "meaningKo": "내립니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코코 데 오리마즈",
        "고코 데 오리마스",
        "코코 테 오리마스"
      ],
      "distractorsMeaning": [
        "좀 비싸네요",
        "기념품을 사고 싶어요",
        "역에서 가까워요?"
      ],
      "id": "ext-r-136"
    },
    {
      "level": "beginner",
      "jp": "つぎ で おります",
      "jpCompact": "つぎでおります",
      "readingKo": "츠기 데 오리마스",
      "readingParts": [
        {
          "text": "츠기",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "다음에서 내릴게요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "만원 지하철이나 버스에서 내릴 준비할 때 써요.",
      "acceptedTranscripts": [
        "つぎでおります",
        "次で降ります"
      ],
      "tokens": [
        {
          "jp": "つぎ",
          "readingKo": "츠기",
          "meaningKo": "다음",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "おります",
          "readingKo": "오리마스",
          "meaningKo": "내립니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "츠기 데 오리마즈",
        "츠기 테 오리마스",
        "츠키 데 오리마스"
      ],
      "distractorsMeaning": [
        "저기요, 역이 어디예요?",
        "지하철 타요",
        "5분 뒤에 도착해요"
      ],
      "id": "ext-r-137"
    },
    {
      "level": "beginner",
      "jp": "もう すぐ つきます",
      "jpCompact": "もうすぐつきます",
      "readingKo": "모우 스구 츠키마스",
      "readingParts": [
        {
          "text": "모우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스구",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이제 곧 도착해요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "약속 장소 근처에서 카톡으로 보내기 딱 좋은 말이에요.",
      "acceptedTranscripts": [
        "もうすぐつきます",
        "もうすぐ着きます"
      ],
      "tokens": [
        {
          "jp": "もう",
          "readingKo": "모우",
          "meaningKo": "벌써/이미/이제",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "すぐ",
          "readingKo": "스구",
          "meaningKo": "곧/금방",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "つきます",
          "readingKo": "츠키마스",
          "meaningKo": "도착해요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모우 즈구 츠키마스",
        "모우 스구 츠기마스",
        "모우 스쿠 츠키마스"
      ],
      "distractorsMeaning": [
        "지금 역에 있어요",
        "지금 뭐 해?",
        "조심해서 들어가!"
      ],
      "id": "ext-r-138"
    },
    {
      "level": "beginner",
      "jp": "すぐ に でます",
      "jpCompact": "すぐにでます",
      "readingKo": "스구 니 데마스",
      "readingParts": [
        {
          "text": "스구",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "금방 나갈게요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "집이나 사무실에서 곧 출발한다는 뜻이에요.",
      "acceptedTranscripts": [
        "すぐにでます",
        "すぐに出ます"
      ],
      "tokens": [
        {
          "jp": "すぐ",
          "readingKo": "스구",
          "meaningKo": "곧/금방",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "でます",
          "readingKo": "데마스",
          "meaningKo": "나갑니다/받습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "즈구 니 데마스",
        "스구 니 테마스",
        "스쿠 니 데마스"
      ],
      "distractorsMeaning": [
        "도착하면 연락해 줘",
        "아하, 알겠어요",
        "진짜 기쁘다!"
      ],
      "id": "ext-r-139"
    },
    {
      "level": "beginner",
      "jp": "いま でかけます",
      "jpCompact": "いまでかけます",
      "readingKo": "이마 데카케마스",
      "readingParts": [
        {
          "text": "이마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데카케마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "지금 외출해요",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "밖으로 나갈 때 가볍게 알리는 일상 표현이에요.",
      "acceptedTranscripts": [
        "いまでかけます",
        "今出かけます"
      ],
      "tokens": [
        {
          "jp": "いま",
          "readingKo": "이마",
          "meaningKo": "지금",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "でかけます",
          "readingKo": "데카케마스",
          "meaningKo": "외출해요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이마 데카케마즈",
        "이마 데가케마스",
        "이마 테카케마스"
      ],
      "distractorsMeaning": [
        "이따가 전화할게!",
        "일본에 가고 싶어요",
        "일본어로 말하고 싶어요"
      ],
      "id": "ext-r-140"
    },
    {
      "level": "beginner",
      "jp": "いま かえりました",
      "jpCompact": "いまかえりました",
      "readingKo": "이마 카에리마시타",
      "readingParts": [
        {
          "text": "이마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카에리마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "지금 집에 왔어요",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "귀가 후 연락할 때 자주 쓰는 인사예요.",
      "acceptedTranscripts": [
        "いまかえりました",
        "今帰りました"
      ],
      "tokens": [
        {
          "jp": "いま",
          "readingKo": "이마",
          "meaningKo": "지금",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "かえりました",
          "readingKo": "카에리마시타",
          "meaningKo": "돌아왔어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이마 카에리마시다",
        "이마 가에리마시타",
        "이마 카에리마지타"
      ],
      "distractorsMeaning": [
        "빨리 집에 가고 싶어요",
        "어디 가고 싶어요?",
        "엄청 졸려요"
      ],
      "id": "ext-r-141"
    },
    {
      "level": "beginner",
      "jp": "いま いく よ",
      "jpCompact": "いまいくよ",
      "readingKo": "이마 이쿠 요",
      "readingParts": [
        {
          "text": "이마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "요",
          "isParticleHa": false
        }
      ],
      "meaningKo": "지금 갈게!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "장소/이동",
      "nuanceNote": "친구가 부를 때 카톡으로 바로 답하는 한마디예요.",
      "acceptedTranscripts": [
        "いまいくよ",
        "今行くよ"
      ],
      "tokens": [
        {
          "jp": "いま",
          "readingKo": "이마",
          "meaningKo": "지금",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "いく",
          "readingKo": "이쿠",
          "meaningKo": "가다/갈게",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "よ",
          "readingKo": "요",
          "meaningKo": "~야/~요 (강조)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이마 이구 요",
        "에마 이쿠 요",
        "이마 이쿠 요 데스"
      ],
      "distractorsMeaning": [
        "바다 보고 싶어요",
        "감기에 걸렸어요",
        "내일은 어때요?"
      ],
      "id": "ext-r-142"
    },
    {
      "level": "beginner",
      "jp": "いま おきた",
      "jpCompact": "いまおきた",
      "readingKo": "이마 오키타",
      "readingParts": [
        {
          "text": "이마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오키타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "방금 일어났어",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "안부",
      "nuanceNote": "늦잠 자거나 아침 인사할 때 자연스럽게 써요.",
      "acceptedTranscripts": [
        "いまおきた",
        "今起きた"
      ],
      "tokens": [
        {
          "jp": "いま",
          "readingKo": "이마",
          "meaningKo": "지금",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "おきた",
          "readingKo": "오키타",
          "meaningKo": "일어났어",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이마 오키다",
        "이마 오기타",
        "이마 우키타"
      ],
      "distractorsMeaning": [
        "배가 아파요",
        "내일 뭐 해요?",
        "한 번 더 알려 주세요"
      ],
      "id": "ext-r-143"
    },
    {
      "level": "beginner",
      "jp": "もう ねる ね",
      "jpCompact": "もうねるね",
      "readingKo": "모우 네루 네",
      "readingParts": [
        {
          "text": "모우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네루",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "나 이제 잘게!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "밤 인사",
      "nuanceNote": "끝의 ね가 다정하게 인사하는 느낌을 더해줘요.",
      "acceptedTranscripts": [
        "もうねるね",
        "もう寝るね"
      ],
      "tokens": [
        {
          "jp": "もう",
          "readingKo": "모우",
          "meaningKo": "벌써/이미/이제",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ねる",
          "readingKo": "네루",
          "meaningKo": "자다/잘게",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모오 네루 네",
        "모우 네루 네 데스",
        "모우네루네"
      ],
      "distractorsMeaning": [
        "이제 시간이 없어요",
        "여기 좀 봐주세요",
        "불 좀 꺼 주세요"
      ],
      "id": "ext-r-144"
    },
    {
      "level": "beginner",
      "jp": "ごめん わすれた",
      "jpCompact": "ごめんわすれた",
      "readingKo": "고멘 와스레타",
      "readingParts": [
        {
          "text": "고멘",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와스레타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "미안, 깜빡했어!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "일상 대화",
      "nuanceNote": "친구 사이에 가장 많이 쓰는 솔직한 사과 표현이에요.",
      "acceptedTranscripts": [
        "ごめんわすれた",
        "ごめん忘れた"
      ],
      "tokens": [
        {
          "jp": "ごめん",
          "readingKo": "고멘",
          "meaningKo": "미안해",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "わすれた",
          "readingKo": "와스레타",
          "meaningKo": "까먹었어",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "고멘 와즈레타",
        "고멘 와스레다",
        "코멘 와스레타"
      ],
      "distractorsMeaning": [
        "여기 열어도 돼요?",
        "여기에 둬도 돼요?",
        "어디서 내리면 돼요?"
      ],
      "id": "ext-r-145"
    },
    {
      "level": "beginner",
      "jp": "ぜんぜん いい よ",
      "jpCompact": "ぜんぜんいいよ",
      "readingKo": "젠젠 이이 요",
      "readingParts": [
        {
          "text": "젠젠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "요",
          "isParticleHa": false
        }
      ],
      "meaningKo": "전혀 괜찮아!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "일상 대화",
      "nuanceNote": "상대가 미안해할 때 쿨하게 받아주는 말이에요.",
      "acceptedTranscripts": [
        "ぜんぜんいいよ",
        "全然いいよ"
      ],
      "tokens": [
        {
          "jp": "ぜんぜん",
          "readingKo": "젠젠",
          "meaningKo": "전혀",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いい",
          "readingKo": "이이",
          "meaningKo": "좋다/괜찮다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "よ",
          "readingKo": "요",
          "meaningKo": "~야/~요 (강조)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "젠젠 에이 요",
        "젠젠 이이 요 데스",
        "젠젠이이요"
      ],
      "distractorsMeaning": [
        "무리하지 마세요",
        "지금은 아무것도 하기 싫어요",
        "한국에서 왔어요"
      ],
      "id": "ext-r-146"
    },
    {
      "level": "beginner",
      "jp": "うそ だろ",
      "jpCompact": "うそだろ",
      "readingKo": "우소 다로",
      "readingParts": [
        {
          "text": "우소",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "다로",
          "isParticleHa": false
        }
      ],
      "meaningKo": "거짓말이지? / 설마!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "감정/반응",
      "nuanceNote": "깜짝 놀랐을 때 자연스럽게 나오는 구어 리액션이에요.",
      "acceptedTranscripts": [
        "うそだろ",
        "嘘だろ"
      ],
      "tokens": [
        {
          "jp": "うそ",
          "readingKo": "우소",
          "meaningKo": "거짓말",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "だろ",
          "readingKo": "다로",
          "meaningKo": "~지?/~잖아",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "우소 타로",
        "오소 다로",
        "우소 다로 데스"
      ],
      "distractorsMeaning": [
        "아직 돌아가기 싫어요",
        "아직 조금밖에 못 해요",
        "일본은 처음이에요"
      ],
      "id": "ext-r-147"
    },
    {
      "level": "beginner",
      "jp": "こんど あそぼう",
      "jpCompact": "こんどあそぼう",
      "readingKo": "콘도 아소보우",
      "readingParts": [
        {
          "text": "콘도",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아소보우",
          "isParticleHa": false
        }
      ],
      "meaningKo": "다음에 놀자!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "밥 약속",
      "nuanceNote": "친한 친구와 헤어질 때 인사처럼 자주 써요.",
      "acceptedTranscripts": [
        "こんどあそぼう",
        "今度遊ぼう"
      ],
      "tokens": [
        {
          "jp": "こんど",
          "readingKo": "콘도",
          "meaningKo": "다음에",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "あそぼう",
          "readingKo": "아소보우",
          "meaningKo": "놀자",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "콘토 아소보우",
        "콘도 아소보오",
        "콘도 아소보우 데스"
      ],
      "distractorsMeaning": [
        "뜻을 모르겠어요",
        "쉬는 날엔 뭐 하세요?",
        "이제 다 나았어요 / 괜찮아졌어요"
      ],
      "id": "ext-r-148"
    },
    {
      "level": "beginner",
      "jp": "また れんらく する ね",
      "jpCompact": "またれんらくするね",
      "readingKo": "마타 렌라쿠 스루 네",
      "readingParts": [
        {
          "text": "마타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "렌라쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스루",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "또 연락할게!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "안부",
      "nuanceNote": "헤어질 때 따뜻하게 마무리하는 한마디예요.",
      "acceptedTranscripts": [
        "またれんらくするね",
        "また連絡するね"
      ],
      "tokens": [
        {
          "jp": "また",
          "readingKo": "마타",
          "meaningKo": "또",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "れんらく",
          "readingKo": "렌라쿠",
          "meaningKo": "연락",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "する",
          "readingKo": "스루",
          "meaningKo": "하다/할게",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "마타 렌라쿠 즈루 네",
        "마다 렌라쿠 스루 네",
        "마타 렌라구 스루 네"
      ],
      "distractorsMeaning": [
        "어디에서 일하세요?",
        "다음 휴일에 만나요",
        "열쇠를 잃어버렸어요"
      ],
      "id": "ext-r-149"
    },
    {
      "level": "beginner",
      "jp": "おなか が すいた",
      "jpCompact": "おなかがすいた",
      "readingKo": "오나카 가 스이타",
      "readingParts": [
        {
          "text": "오나카",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스이타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "배고파!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "감정/반응",
      "nuanceNote": "밥 시간 다가올 때 습관처럼 나오는 일상 표현이에요.",
      "acceptedTranscripts": [
        "おなかがすいた",
        "お腹が空いた"
      ],
      "tokens": [
        {
          "jp": "おなか",
          "readingKo": "오나카",
          "meaningKo": "배",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すいた",
          "readingKo": "스이타",
          "meaningKo": "고프다/비었다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오나카 가 즈이타",
        "오나카 가 스이다",
        "오나가 가 스이타"
      ],
      "distractorsMeaning": [
        "오늘 아침엔 일찍 일어났어요",
        "노래 듣는 걸 좋아해요",
        "처음 뵙겠습니다"
      ],
      "id": "ext-r-150"
    },
    {
      "level": "beginner",
      "jp": "のど が かわいた",
      "jpCompact": "のどがかわいた",
      "readingKo": "노도 가 카와이타",
      "readingParts": [
        {
          "text": "노도",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카와이타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "목말라!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "감정/반응",
      "nuanceNote": "더운 날이나 운동 후에 바로 써먹는 말이에요.",
      "acceptedTranscripts": [
        "のどがかわいた",
        "喉が渇いた"
      ],
      "tokens": [
        {
          "jp": "のど",
          "readingKo": "노도",
          "meaningKo": "목",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "かわいた",
          "readingKo": "카와이타",
          "meaningKo": "말랐다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "노도 가 카와이다",
        "노도 가 가와이타",
        "노토 가 카와이타"
      ],
      "distractorsMeaning": [
        "하늘이 엄청 예쁘네요",
        "봉투는 괜찮아요",
        "여기서 내릴게요"
      ],
      "id": "ext-r-151"
    },
    {
      "level": "beginner",
      "jp": "あいたい です",
      "jpCompact": "あいたいです",
      "readingKo": "아이타이 데스",
      "readingParts": [
        {
          "text": "아이타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "보고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "만나고 싶다는 따뜻한 마음을 전할 때 써요.",
      "acceptedTranscripts": [
        "あいたいです",
        "会いたいです"
      ],
      "tokens": [
        {
          "jp": "あいたい",
          "readingKo": "아이타이",
          "meaningKo": "보고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아이타이 데즈",
        "아이다이 데스",
        "아이타이 테스"
      ],
      "distractorsMeaning": [
        "이거 하나 주세요",
        "이제 곧 도착해요",
        "방금 일어났어"
      ],
      "id": "ext-r-152"
    },
    {
      "level": "beginner",
      "jp": "うらやましい です",
      "jpCompact": "うらやましいです",
      "readingKo": "우라야마시이 데스",
      "readingParts": [
        {
          "text": "우라야마시이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "부럽네요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "좋은 소식을 들었을 때 자연스럽게 반응하는 말이에요.",
      "acceptedTranscripts": [
        "うらやましいです",
        "羨ましいです"
      ],
      "tokens": [
        {
          "jp": "うらやましい",
          "readingKo": "우라야마시이",
          "meaningKo": "부럽다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "우라야마시이 데즈",
        "우라야마시이 테스",
        "우라야마지이 데스"
      ],
      "distractorsMeaning": [
        "지금 외출해요",
        "미안, 깜빡했어!",
        "배고파!"
      ],
      "id": "ext-r-153"
    },
    {
      "level": "beginner",
      "jp": "なつかしい です ね",
      "jpCompact": "なつかしいですね",
      "readingKo": "나츠카시이 데스 네",
      "readingParts": [
        {
          "text": "나츠카시이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "그립네요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "추억의 장소나 노래를 떠올릴 때 써요.",
      "acceptedTranscripts": [
        "なつかしいですね",
        "懐かしいですね"
      ],
      "tokens": [
        {
          "jp": "なつかしい",
          "readingKo": "나츠카시이",
          "meaningKo": "그립다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "나츠카시이 데즈 네",
        "나츠가시이 데스 네",
        "나츠카시이 테스 네"
      ],
      "distractorsMeaning": [
        "거짓말이지? / 설마!",
        "보고 싶어요",
        "깜짝 놀랐어요"
      ],
      "id": "ext-r-154"
    },
    {
      "level": "beginner",
      "jp": "さびしい です",
      "jpCompact": "さびしいです",
      "readingKo": "사비시이 데스",
      "readingParts": [
        {
          "text": "사비시이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "아쉽네요 / 쓸쓸해요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "헤어질 때나 혼자 있을 때 마음을 표현해요.",
      "acceptedTranscripts": [
        "さびしいです",
        "寂しいです"
      ],
      "tokens": [
        {
          "jp": "さびしい",
          "readingKo": "사비시이",
          "meaningKo": "외롭다/쓸쓸하다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "사비시이 데즈",
        "사비시이 테스",
        "사비지이 데스"
      ],
      "distractorsMeaning": [
        "그립네요",
        "도와주세요",
        "밖에 비 와요?"
      ],
      "id": "ext-r-155"
    },
    {
      "level": "beginner",
      "jp": "こわい です",
      "jpCompact": "こわいです",
      "readingKo": "코와이 데스",
      "readingParts": [
        {
          "text": "코와이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "무서워요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "무서운 영화나 높은 곳에서 쓰는 말이에요.",
      "acceptedTranscripts": [
        "こわいです",
        "怖いです"
      ],
      "tokens": [
        {
          "jp": "こわい",
          "readingKo": "코와이",
          "meaningKo": "무섭다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코와이 데즈",
        "고와이 데스",
        "코와이 테스"
      ],
      "distractorsMeaning": [
        "벌써 끝났어요?",
        "많이 더워졌네요",
        "계산 부탁드립니다"
      ],
      "id": "ext-r-156"
    },
    {
      "level": "beginner",
      "jp": "おどろきました",
      "jpCompact": "おどろきました",
      "readingKo": "오도로키마시타",
      "readingParts": [
        {
          "text": "오도로키마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "깜짝 놀랐어요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "예상 못한 일을 들었을 때 자연스러운 리액션이에요.",
      "acceptedTranscripts": [
        "おどろきました",
        "驚きました"
      ],
      "tokens": [
        {
          "jp": "おどろきました",
          "readingKo": "오도로키마시타",
          "meaningKo": "놀랐어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오도로키마시다",
        "오도로키마지타",
        "오토로키마시타"
      ],
      "distractorsMeaning": [
        "내일 시간 있어요",
        "포장해 주세요",
        "찬물 주세요"
      ],
      "id": "ext-r-157"
    },
    {
      "level": "beginner",
      "jp": "おしえて ください",
      "jpCompact": "おしえてください",
      "readingKo": "오시에테 쿠다사이",
      "readingParts": [
        {
          "text": "오시에테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "알려 주세요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "길·메뉴·뜻을 물어볼 때 만능으로 써요.",
      "acceptedTranscripts": [
        "おしえてください",
        "教えてください"
      ],
      "tokens": [
        {
          "jp": "おしえて",
          "readingKo": "오시에테",
          "meaningKo": "알려줘",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오시에테 쿠타사이",
        "오시에데 쿠다사이",
        "오지에테 쿠다사이"
      ],
      "distractorsMeaning": [
        "매운 건 못 먹어요",
        "따로 계산해 주세요",
        "이거 좀 보여주세요"
      ],
      "id": "ext-r-158"
    },
    {
      "level": "beginner",
      "jp": "たすけて ください",
      "jpCompact": "たすけてください",
      "readingKo": "타스케테 쿠다사이",
      "readingParts": [
        {
          "text": "타스케테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "도와주세요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "곤란한 상황에서 정중하게 도움을 요청할 때 써요.",
      "acceptedTranscripts": [
        "たすけてください",
        "助けてください"
      ],
      "tokens": [
        {
          "jp": "たすけて",
          "readingKo": "타스케테",
          "meaningKo": "도와줘",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "타즈케테 쿠다사이",
        "다스케테 쿠다사이",
        "타스케데 쿠다사이"
      ],
      "distractorsMeaning": [
        "여기 맛이 좋아요",
        "다른 색도 있어요?",
        "정말 싸네요!"
      ],
      "id": "ext-r-159"
    },
    {
      "level": "beginner",
      "jp": "かして ください",
      "jpCompact": "かしてください",
      "readingKo": "카시테 쿠다사이",
      "readingParts": [
        {
          "text": "카시테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "잠깐 빌려주세요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "우산·충전기·볼펜 등을 빌릴 때 써요.",
      "acceptedTranscripts": [
        "かしてください",
        "貸してください"
      ],
      "tokens": [
        {
          "jp": "かして",
          "readingKo": "카시테",
          "meaningKo": "빌려줘",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "카시테 쿠타사이",
        "가시테 쿠다사이",
        "카시데 쿠다사이"
      ],
      "distractorsMeaning": [
        "작은 사이즈도 있어요?",
        "곧 문 닫아요",
        "여기가 어디예요?"
      ],
      "id": "ext-r-160"
    },
    {
      "level": "beginner",
      "jp": "もう おわりました か",
      "jpCompact": "もうおわりましたか",
      "readingKo": "모우 오와리마시타 카",
      "readingParts": [
        {
          "text": "모우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오와리마시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "벌써 끝났어요?",
      "toneTag": "존댓말",
      "situationTag": "시간 묻기",
      "nuanceNote": "일이나 수업이 끝났는지 확인할 때 써요.",
      "acceptedTranscripts": [
        "もうおわりましたか",
        "もう終わりましたか"
      ],
      "tokens": [
        {
          "jp": "もう",
          "readingKo": "모우",
          "meaningKo": "벌써/이미/이제",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "おわりました",
          "readingKo": "오와리마시타",
          "meaningKo": "끝났어요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모우 오와리마시다 카",
        "모우 오와리마시타 가",
        "모우 오와리마지타 카"
      ],
      "distractorsMeaning": [
        "기념품을 사고 싶어요",
        "역에서 가까워요?",
        "미안해요, 조금 늦을 것 같아요"
      ],
      "id": "ext-r-161"
    },
    {
      "level": "beginner",
      "jp": "まだ おわりません",
      "jpCompact": "まだおわりません",
      "readingKo": "마다 오와리마센",
      "readingParts": [
        {
          "text": "마다",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오와리마센",
          "isParticleHa": false
        }
      ],
      "meaningKo": "아직 안 끝났어요",
      "toneTag": "존댓말",
      "situationTag": "시간 묻기",
      "nuanceNote": "야근이나 숙제 중일 때 답하기 딱 좋아요.",
      "acceptedTranscripts": [
        "まだおわりません",
        "まだ終わりません"
      ],
      "tokens": [
        {
          "jp": "まだ",
          "readingKo": "마다",
          "meaningKo": "아직",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "おわりません",
          "readingKo": "오와리마센",
          "meaningKo": "안 끝나요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "마타 오와리마센",
        "마다 우와리마센",
        "마다 오와리마센 데스"
      ],
      "distractorsMeaning": [
        "지하철 타요",
        "5분 뒤에 도착해요",
        "괜찮으세요?"
      ],
      "id": "ext-r-162"
    },
    {
      "level": "beginner",
      "jp": "おそく なりました",
      "jpCompact": "おそくなりました",
      "readingKo": "오소쿠 나리마시타",
      "readingParts": [
        {
          "text": "오소쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나리마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "늦어서 죄송해요",
      "toneTag": "존댓말",
      "situationTag": "시간 묻기",
      "nuanceNote": "도착이 늦어졌을 때 인사로 자주 써요.",
      "acceptedTranscripts": [
        "おそくなりました",
        "遅くなりました"
      ],
      "tokens": [
        {
          "jp": "おそく",
          "readingKo": "오소쿠",
          "meaningKo": "늦게",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "なりました",
          "readingKo": "나리마시타",
          "meaningKo": "됐어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오소쿠 나리마시다",
        "오소쿠 나리마지타",
        "오소구 나리마시타"
      ],
      "distractorsMeaning": [
        "지금 뭐 해?",
        "조심해서 들어가!",
        "정말 큰 도움이 됐어요"
      ],
      "id": "ext-r-163"
    },
    {
      "level": "beginner",
      "jp": "そと は あめ です か",
      "jpCompact": "そとはあめですか",
      "readingKo": "소토 와 아메 데스 카",
      "readingParts": [
        {
          "text": "소토",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아메",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "밖에 비 와요?",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "창밖이 궁금할 때 가볍게 묻는 말이에요.",
      "acceptedTranscripts": [
        "そとはあめですか",
        "外は雨ですか"
      ],
      "tokens": [
        {
          "jp": "そと",
          "readingKo": "소토",
          "meaningKo": "밖",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "あめ",
          "readingKo": "아메",
          "meaningKo": "비",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "소토 하 아메 데스 카",
        "소토 와 아메 데즈 카",
        "소토 와 아메 데스 가"
      ],
      "distractorsMeaning": [
        "아하, 알겠어요",
        "진짜 기쁘다!",
        "잠깐 쉬고 싶어요"
      ],
      "id": "ext-r-164"
    },
    {
      "level": "beginner",
      "jp": "さむく なりました ね",
      "jpCompact": "さむくなりましたね",
      "readingKo": "사무쿠 나리마시타 네",
      "readingParts": [
        {
          "text": "사무쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나리마시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "많이 추워졌네요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "환절기에 일본 사람들이 정말 자주 하는 인사말이에요.",
      "acceptedTranscripts": [
        "さむくなりましたね",
        "寒くなりましたね"
      ],
      "tokens": [
        {
          "jp": "さむく",
          "readingKo": "사무쿠",
          "meaningKo": "춥게",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "なりました",
          "readingKo": "나리마시타",
          "meaningKo": "됐어요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "사무쿠 나리마시다 네",
        "사무쿠 나리마지타 네",
        "사무구 나리마시타 네"
      ],
      "distractorsMeaning": [
        "일본에 가고 싶어요",
        "일본어로 말하고 싶어요",
        "영화 보고 싶어요"
      ],
      "id": "ext-r-165"
    },
    {
      "level": "beginner",
      "jp": "あつく なりました ね",
      "jpCompact": "あつくなりましたね",
      "readingKo": "아츠쿠 나리마시타 네",
      "readingParts": [
        {
          "text": "아츠쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나리마시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "많이 더워졌네요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "초여름에 엘리베이터나 가게에서 자주 들려요.",
      "acceptedTranscripts": [
        "あつくなりましたね",
        "暑くなりましたね"
      ],
      "tokens": [
        {
          "jp": "あつく",
          "readingKo": "아츠쿠",
          "meaningKo": "덥게",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "なりました",
          "readingKo": "나리마시타",
          "meaningKo": "됐어요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아츠쿠 나리마시다 네",
        "아츠쿠 나리마지타 네",
        "아츠구 나리마시타 네"
      ],
      "distractorsMeaning": [
        "어디 가고 싶어요?",
        "엄청 졸려요",
        "내일 몇 시에 만날까요?"
      ],
      "id": "ext-r-166"
    },
    {
      "level": "beginner",
      "jp": "さくら が さきました",
      "jpCompact": "さくらがさきました",
      "readingKo": "사쿠라 가 사키마시타",
      "readingParts": [
        {
          "text": "사쿠라",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "사키마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "벚꽃이 폈어요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "봄철에 기분 좋게 나누는 계절 인사예요.",
      "acceptedTranscripts": [
        "さくらがさきました",
        "桜が咲きました"
      ],
      "tokens": [
        {
          "jp": "さくら",
          "readingKo": "사쿠라",
          "meaningKo": "벚꽃",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "さきました",
          "readingKo": "사키마시타",
          "meaningKo": "폈어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "사쿠라 가 사키마시다",
        "사쿠라 카 사키마시타",
        "사쿠라 가 사키마지타"
      ],
      "distractorsMeaning": [
        "감기에 걸렸어요",
        "내일은 어때요?",
        "아직 시간 있어요"
      ],
      "id": "ext-r-167"
    },
    {
      "level": "beginner",
      "jp": "あした は ひま です",
      "jpCompact": "あしたはひまです",
      "readingKo": "아시타 와 히마 데스",
      "readingParts": [
        {
          "text": "아시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "히마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "내일 시간 있어요",
      "toneTag": "존댓말",
      "situationTag": "밥 약속",
      "nuanceNote": "약속 잡을 때 상대에게 편하게 알리는 말이에요.",
      "acceptedTranscripts": [
        "あしたはひまです",
        "明日は暇です"
      ],
      "tokens": [
        {
          "jp": "あした",
          "readingKo": "아시타",
          "meaningKo": "내일",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "ひま",
          "readingKo": "히마",
          "meaningKo": "한가함",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아시타 하 히마 데스",
        "아시타 와 히마 데즈",
        "아시다 와 히마 데스"
      ],
      "distractorsMeaning": [
        "내일 뭐 해요?",
        "한 번 더 알려 주세요",
        "창문 닫아 주세요"
      ],
      "id": "ext-r-168"
    },
    {
      "level": "beginner",
      "jp": "みて いる だけ です",
      "jpCompact": "みているだけです",
      "readingKo": "미테 이루 다케 데스",
      "readingParts": [
        {
          "text": "미테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이루",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "다케",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "그냥 둘러보고 있어요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "점원이 말을 걸어올 때 부담 없이 답하는 필수 표현!",
      "acceptedTranscripts": [
        "みているだけです",
        "見ているだけです"
      ],
      "tokens": [
        {
          "jp": "みて",
          "readingKo": "미테",
          "meaningKo": "봐",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いる",
          "readingKo": "이루",
          "meaningKo": "있다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "だけ",
          "readingKo": "다케",
          "meaningKo": "~만/~뿐",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "미테 이루 다케 데즈",
        "미테 이루 타케 데스",
        "미데 이루 다케 데스"
      ],
      "distractorsMeaning": [
        "여기 좀 봐주세요",
        "불 좀 꺼 주세요",
        "안심하세요 / 걱정 마세요"
      ],
      "id": "ext-r-169"
    },
    {
      "level": "beginner",
      "jp": "おねがい",
      "jpCompact": "おねがい",
      "readingKo": "오네가이",
      "readingParts": [
        {
          "text": "오네가이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "부탁해!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "일상 대화",
      "nuanceNote": "친한 사이에서 가볍게 무언가 부탁할 때 써요.",
      "acceptedTranscripts": [
        "おねがい",
        "お願い"
      ],
      "tokens": [
        {
          "jp": "おねがい",
          "readingKo": "오네가이",
          "meaningKo": "부탁",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오네카이",
        "우네가이",
        "오네가에"
      ],
      "distractorsMeaning": [
        "여기에 둬도 돼요?",
        "어디서 내리면 돼요?",
        "혼자 있고 싶어요"
      ],
      "id": "ext-r-170"
    },
    {
      "level": "intermediate",
      "jp": "おかいけい おねがい します",
      "jpCompact": "おかいけいおねがいします",
      "readingKo": "오카이케이 오네가이 시마스",
      "readingParts": [
        {
          "text": "오카이케이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오네가이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "계산 부탁드립니다",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "일본 식당에서 식사 마치고 꼭 쓰는 1순위 표현이에요.",
      "acceptedTranscripts": [
        "おかいけいおねがいします",
        "お会計お願いします"
      ],
      "tokens": [
        {
          "jp": "おかいけい",
          "readingKo": "오카이케이",
          "meaningKo": "계산",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "おねがい",
          "readingKo": "오네가이",
          "meaningKo": "부탁",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다/할게요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오카이케이 오네가이 시마즈",
        "오가이케이 오네가이 시마스",
        "오카이케이 오네가이 지마스"
      ],
      "distractorsMeaning": [
        "지금은 아무것도 하기 싫어요",
        "한국에서 왔어요",
        "잘 안 들려요"
      ],
      "id": "ext-r-171"
    },
    {
      "level": "intermediate",
      "jp": "おすすめ は なん です か",
      "jpCompact": "おすすめはなんですか",
      "readingKo": "오스스메 와 난 데스 카",
      "readingParts": [
        {
          "text": "오스스메",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "난",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "추천 메뉴가 뭐예요?",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "메뉴 고르기 어려울 때 직원에게 물어보세요.",
      "acceptedTranscripts": [
        "おすすめはなんですか",
        "おすすめは何ですか"
      ],
      "tokens": [
        {
          "jp": "おすすめ",
          "readingKo": "오스스메",
          "meaningKo": "추천 메뉴",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "なん",
          "readingKo": "난",
          "meaningKo": "무엇/몇",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오스스메 하 난 데스 카",
        "오즈스메 와 난 데스 카",
        "오스스메 와 난 데스 가"
      ],
      "distractorsMeaning": [
        "아직 조금밖에 못 해요",
        "일본은 처음이에요",
        "또 만날 수 있으면 좋겠네요"
      ],
      "id": "ext-r-172"
    },
    {
      "level": "intermediate",
      "jp": "もちかえり で おねがい します",
      "jpCompact": "もちかえりでおねがいします",
      "readingKo": "모치카에리 데 오네가이 시마스",
      "readingParts": [
        {
          "text": "모치카에리",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오네가이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "포장해 주세요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "카페나 식당에서 테이크아웃 주문할 때 그대로 써요.",
      "acceptedTranscripts": [
        "もちかえりでおねがいします",
        "持ち帰りでお願いします"
      ],
      "tokens": [
        {
          "jp": "もちかえり",
          "readingKo": "모치카에리",
          "meaningKo": "포장/테이크아웃",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "おねがい",
          "readingKo": "오네가이",
          "meaningKo": "부탁",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다/할게요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모치카에리 데 오네가이 시마즈",
        "모치가에리 데 오네가이 시마스",
        "모치카에리 테 오네가이 시마스"
      ],
      "distractorsMeaning": [
        "쉬는 날엔 뭐 하세요?",
        "이제 다 나았어요 / 괜찮아졌어요",
        "전화를 안 받아요"
      ],
      "id": "ext-r-173"
    },
    {
      "level": "intermediate",
      "jp": "もう ひとつ おねがい します",
      "jpCompact": "もうひとつおねがいします",
      "readingKo": "모우 히토츠 오네가이 시마스",
      "readingParts": [
        {
          "text": "모우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "히토츠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오네가이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "하나 더 주세요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "맛있어서 추가 주문할 때 딱 좋은 말이에요.",
      "acceptedTranscripts": [
        "もうひとつおねがいします",
        "もう一つお願いします"
      ],
      "tokens": [
        {
          "jp": "もう",
          "readingKo": "모우",
          "meaningKo": "벌써/이미/이제",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ひとつ",
          "readingKo": "히토츠",
          "meaningKo": "하나",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "おねがい",
          "readingKo": "오네가이",
          "meaningKo": "부탁",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다/할게요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모우 히토츠 오네가이 시마즈",
        "모우 히토츠 오네카이 시마스",
        "모우 히토츠 오네가이 지마스"
      ],
      "distractorsMeaning": [
        "다음 휴일에 만나요",
        "열쇠를 잃어버렸어요",
        "바람이 차갑네요"
      ],
      "id": "ext-r-174"
    },
    {
      "level": "intermediate",
      "jp": "からい の は だめ です",
      "jpCompact": "からいのはだめです",
      "readingKo": "카라이 노 와 다메 데스",
      "readingParts": [
        {
          "text": "카라이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "다메",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "매운 건 못 먹어요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "식당에서 음식 고를 때 미리 말하면 좋아요.",
      "acceptedTranscripts": [
        "からいのはだめです",
        "辛いのはだめです"
      ],
      "tokens": [
        {
          "jp": "からい",
          "readingKo": "카라이",
          "meaningKo": "맵다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "だめ",
          "readingKo": "다메",
          "meaningKo": "안 됨",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "카라이 노 하 다메 데스",
        "카라이 노 와 다메 데즈",
        "카라이 노 와 타메 데스"
      ],
      "distractorsMeaning": [
        "노래 듣는 걸 좋아해요",
        "처음 뵙겠습니다",
        "이거 두 개 주세요"
      ],
      "id": "ext-r-175"
    },
    {
      "level": "intermediate",
      "jp": "あまい の が すき です",
      "jpCompact": "あまいのがすきです",
      "readingKo": "아마이 노 가 스키 데스",
      "readingParts": [
        {
          "text": "아마이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "단 걸 좋아해요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "디저트나 음료 취향 얘기할 때 자주 써요.",
      "acceptedTranscripts": [
        "あまいのがすきです",
        "甘いのが好きです"
      ],
      "tokens": [
        {
          "jp": "あまい",
          "readingKo": "아마이",
          "meaningKo": "달다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すき",
          "readingKo": "스키",
          "meaningKo": "좋아함",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아마이 노 가 즈키 데스",
        "아마이 노 카 스키 데스",
        "아마이 노 가 스키 테스"
      ],
      "distractorsMeaning": [
        "봉투는 괜찮아요",
        "여기서 내릴게요",
        "지금 집에 왔어요"
      ],
      "id": "ext-r-176"
    },
    {
      "level": "intermediate",
      "jp": "おさけ は のみません",
      "jpCompact": "おさけはのみません",
      "readingKo": "오사케 와 노미마센",
      "readingParts": [
        {
          "text": "오사케",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노미마센",
          "isParticleHa": false
        }
      ],
      "meaningKo": "술은 안 마셔요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "회식이나 술자리에서 부드럽게 거절하는 표현이에요.",
      "acceptedTranscripts": [
        "おさけはのみません",
        "お酒は飲みません"
      ],
      "tokens": [
        {
          "jp": "おさけ",
          "readingKo": "오사케",
          "meaningKo": "술",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "のみません",
          "readingKo": "노미마센",
          "meaningKo": "안 마셔요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오사케 하 노미마센",
        "우사케 와 노미마센",
        "오사케 와 노미마센 데스"
      ],
      "distractorsMeaning": [
        "이제 곧 도착해요",
        "방금 일어났어",
        "다음에 놀자!"
      ],
      "id": "ext-r-177"
    },
    {
      "level": "intermediate",
      "jp": "つめたい おみず を ください",
      "jpCompact": "つめたいおみずをください",
      "readingKo": "츠메타이 오미즈 오 쿠다사이",
      "readingParts": [
        {
          "text": "츠메타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오미즈",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "찬물 주세요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "여름에 식당 들어가자마자 쓰기 좋아요.",
      "acceptedTranscripts": [
        "つめたいおみずをください",
        "冷たいお水をください"
      ],
      "tokens": [
        {
          "jp": "つめたい",
          "readingKo": "츠메타이",
          "meaningKo": "차갑다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "おみず",
          "readingKo": "오미즈",
          "meaningKo": "물",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "츠메타이 오미즈 워 쿠다사이",
        "츠메타이 오미스 오 쿠다사이",
        "츠메다이 오미즈 오 쿠다사이"
      ],
      "distractorsMeaning": [
        "미안, 깜빡했어!",
        "배고파!",
        "아쉽네요 / 쓸쓸해요"
      ],
      "id": "ext-r-178"
    },
    {
      "level": "intermediate",
      "jp": "あたたかい おみず を ください",
      "jpCompact": "あたたかいおみずをください",
      "readingKo": "아타타카이 오미즈 오 쿠다사이",
      "readingParts": [
        {
          "text": "아타타카이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오미즈",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "따뜻한 물 주세요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "속 편하게 따뜻한 물 마시고 싶을 때 써요.",
      "acceptedTranscripts": [
        "あたたかいおみずをください",
        "温かいお水をください"
      ],
      "tokens": [
        {
          "jp": "あたたかい",
          "readingKo": "아타타카이",
          "meaningKo": "따뜻하다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "おみず",
          "readingKo": "오미즈",
          "meaningKo": "물",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아타타카이 오미즈 워 쿠다사이",
        "아타타카이 오미스 오 쿠다사이",
        "아다타카이 오미즈 오 쿠다사이"
      ],
      "distractorsMeaning": [
        "보고 싶어요",
        "깜짝 놀랐어요",
        "아직 안 끝났어요"
      ],
      "id": "ext-r-179"
    },
    {
      "level": "intermediate",
      "jp": "べつべつ で おねがい します",
      "jpCompact": "べつべつでおねがいします",
      "readingKo": "베츠베츠 데 오네가이 시마스",
      "readingParts": [
        {
          "text": "베츠베츠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오네가이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "따로 계산해 주세요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "친구들과 더치페이할 때 꼭 알아두면 편해요.",
      "acceptedTranscripts": [
        "べつべつでおねがいします",
        "別々でお願いします"
      ],
      "tokens": [
        {
          "jp": "べつべつ",
          "readingKo": "베츠베츠",
          "meaningKo": "따로따로",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "おねがい",
          "readingKo": "오네가이",
          "meaningKo": "부탁",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다/할게요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "베츠베츠 데 오네가이 시마즈",
        "베츠베츠 데 오네카이 시마스",
        "베츠베츠 테 오네가이 시마스"
      ],
      "distractorsMeaning": [
        "도와주세요",
        "밖에 비 와요?",
        "그냥 둘러보고 있어요"
      ],
      "id": "ext-r-180"
    },
    {
      "level": "intermediate",
      "jp": "おいしい おみせ が あります",
      "jpCompact": "おいしいおみせがあります",
      "readingKo": "오이시이 오미세 가 아리마스",
      "readingParts": [
        {
          "text": "오이시이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오미세",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "맛있는 가게가 있어요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "맛집 추천할 때 자연스럽게 꺼내는 말이에요.",
      "acceptedTranscripts": [
        "おいしいおみせがあります",
        "美味しいお店があります"
      ],
      "tokens": [
        {
          "jp": "おいしい",
          "readingKo": "오이시이",
          "meaningKo": "맛있다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "おみせ",
          "readingKo": "오미세",
          "meaningKo": "가게",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あります",
          "readingKo": "아리마스",
          "meaningKo": "있습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오이시이 오미세 가 아리마즈",
        "오이시이 오미세 카 아리마스",
        "오이지이 오미세 가 아리마스"
      ],
      "distractorsMeaning": [
        "많이 더워졌네요",
        "계산 부탁드립니다",
        "단 걸 좋아해요"
      ],
      "id": "ext-r-181"
    },
    {
      "level": "intermediate",
      "jp": "ここ の あじ が すき です",
      "jpCompact": "ここのあじがすきです",
      "readingKo": "코코 노 아지 가 스키 데스",
      "readingParts": [
        {
          "text": "코코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아지",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "여기 맛이 좋아요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "단골 가게나 맛집 칭찬할 때 딱 맞아요.",
      "acceptedTranscripts": [
        "ここのあじがすきです",
        "ここの味が好きです"
      ],
      "tokens": [
        {
          "jp": "ここ",
          "readingKo": "코코",
          "meaningKo": "여기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あじ",
          "readingKo": "아지",
          "meaningKo": "맛",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すき",
          "readingKo": "스키",
          "meaningKo": "좋아함",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코코 노 아지 가 즈키 데스",
        "코코 노 아지 카 스키 데스",
        "고코 노 아지 가 스키 데스"
      ],
      "distractorsMeaning": [
        "포장해 주세요",
        "찬물 주세요",
        "조금 더 먹고 싶어요"
      ],
      "id": "ext-r-182"
    },
    {
      "level": "intermediate",
      "jp": "もう すこし たべたい です",
      "jpCompact": "もうすこしたべたいです",
      "readingKo": "모우 스코시 타베타이 데스",
      "readingParts": [
        {
          "text": "모우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스코시",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타베타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "조금 더 먹고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "맛있어서 더 먹고 싶을 때 편하게 말해요.",
      "acceptedTranscripts": [
        "もうすこしたべたいです",
        "もう少し食べたいです"
      ],
      "tokens": [
        {
          "jp": "もう",
          "readingKo": "모우",
          "meaningKo": "벌써/이미/이제",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "すこし",
          "readingKo": "스코시",
          "meaningKo": "조금/잠깐",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "たべたい",
          "readingKo": "타베타이",
          "meaningKo": "먹고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모우 즈코시 타베타이 데스",
        "모우 스코시 다베타이 데스",
        "모우 스고시 타베타이 데스"
      ],
      "distractorsMeaning": [
        "따로 계산해 주세요",
        "이거 좀 보여주세요",
        "이거 엄청 귀엽네요"
      ],
      "id": "ext-r-183"
    },
    {
      "level": "intermediate",
      "jp": "おひる ごはん たべました か",
      "jpCompact": "おひるごはんたべましたか",
      "readingKo": "오히루 고한 타베마시타 카",
      "readingParts": [
        {
          "text": "오히루",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "고한",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타베마시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "점심 먹었어요?",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "점심시간쯤 자연스럽게 건네는 안부예요.",
      "acceptedTranscripts": [
        "おひるごはんたべましたか",
        "お昼ご飯食べましたか"
      ],
      "tokens": [
        {
          "jp": "おひる",
          "readingKo": "오히루",
          "meaningKo": "점심",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "ごはん",
          "readingKo": "고한",
          "meaningKo": "밥/식사",
          "pos": "명사",
          "particleNote": "단어 속 は는 \"하\"로 발음"
        },
        {
          "jp": "たべました",
          "readingKo": "타베마시타",
          "meaningKo": "먹었어요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오히루 고한 다베마시타 카",
        "오히루 고한 타베마시타 가",
        "오히루 코한 타베마시타 카"
      ],
      "distractorsMeaning": [
        "다른 색도 있어요?",
        "정말 싸네요!",
        "이거 정말 잘 어울려요"
      ],
      "id": "ext-r-184"
    },
    {
      "level": "intermediate",
      "jp": "これ みせて ください",
      "jpCompact": "これみせてください",
      "readingKo": "코레 미세테 쿠다사이",
      "readingParts": [
        {
          "text": "코레",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "미세테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이거 좀 보여주세요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "진열장 안 물건을 가까이 보고 싶을 때 써요.",
      "acceptedTranscripts": [
        "これみせてください",
        "これ見せてください"
      ],
      "tokens": [
        {
          "jp": "これ",
          "readingKo": "코레",
          "meaningKo": "이거",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "みせて",
          "readingKo": "미세테",
          "meaningKo": "보여줘",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코레 미세테 쿠타사이",
        "고레 미세테 쿠다사이",
        "코레 미세데 쿠다사이"
      ],
      "distractorsMeaning": [
        "곧 문 닫아요",
        "여기가 어디예요?",
        "길 좀 알려주세요"
      ],
      "id": "ext-r-185"
    },
    {
      "level": "intermediate",
      "jp": "ぜんぶ で いくら です か",
      "jpCompact": "ぜんぶでいくらですか",
      "readingKo": "젠부 데 이쿠라 데스 카",
      "readingParts": [
        {
          "text": "젠부",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이쿠라",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "전부 얼마예요?",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "여러 개 고른 뒤 총액을 물어볼 때 써요.",
      "acceptedTranscripts": [
        "ぜんぶでいくらですか",
        "全部でいくらですか"
      ],
      "tokens": [
        {
          "jp": "ぜんぶ",
          "readingKo": "젠부",
          "meaningKo": "전부/다",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "いくら",
          "readingKo": "이쿠라",
          "meaningKo": "얼마",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "젠부 데 이쿠라 데즈 카",
        "젠부 데 이쿠라 데스 가",
        "젠부 테 이쿠라 데스 카"
      ],
      "distractorsMeaning": [
        "역에서 가까워요?",
        "미안해요, 조금 늦을 것 같아요",
        "내일 시간 돼요?"
      ],
      "id": "ext-r-186"
    },
    {
      "level": "intermediate",
      "jp": "ほか の いろ は あります か",
      "jpCompact": "ほかのいろはありますか",
      "readingKo": "호카 노 이로 와 아리마스 카",
      "readingParts": [
        {
          "text": "호카",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이로",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아리마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "다른 색도 있어요?",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "옷이나 소품 살 때 거의 매번 쓰는 말이에요.",
      "acceptedTranscripts": [
        "ほかのいろはありますか",
        "他の色はありますか"
      ],
      "tokens": [
        {
          "jp": "ほか",
          "readingKo": "호카",
          "meaningKo": "다른",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "いろ",
          "readingKo": "이로",
          "meaningKo": "색상",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "あります",
          "readingKo": "아리마스",
          "meaningKo": "있습니다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "호카 노 이로 하 아리마스 카",
        "호카 노 이로 와 아리마즈 카",
        "호가 노 이로 와 아리마스 카"
      ],
      "distractorsMeaning": [
        "5분 뒤에 도착해요",
        "괜찮으세요?",
        "그러게요, 맞네요"
      ],
      "id": "ext-r-187"
    },
    {
      "level": "intermediate",
      "jp": "おおきい の は あります か",
      "jpCompact": "おおきいのはありますか",
      "readingKo": "오오키이 노 와 아리마스 카",
      "readingParts": [
        {
          "text": "오오키이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아리마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "큰 사이즈도 있어요?",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "옷가게나 신발가게에서 사이즈 찾을 때 써요.",
      "acceptedTranscripts": [
        "おおきいのはありますか",
        "大きいのはありますか"
      ],
      "tokens": [
        {
          "jp": "おおきい",
          "readingKo": "오오키이",
          "meaningKo": "크다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "あります",
          "readingKo": "아리마스",
          "meaningKo": "있습니다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오오키이 노 하 아리마스 카",
        "오오키이 노 와 아리마즈 카",
        "오오키이 노 와 아리마스 가"
      ],
      "distractorsMeaning": [
        "조심해서 들어가!",
        "정말 큰 도움이 됐어요",
        "초밥 먹고 싶어요"
      ],
      "id": "ext-r-188"
    },
    {
      "level": "intermediate",
      "jp": "ちいさい の は あります か",
      "jpCompact": "ちいさいのはありますか",
      "readingKo": "치이사이 노 와 아리마스 카",
      "readingParts": [
        {
          "text": "치이사이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아리마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "작은 사이즈도 있어요?",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "おおきい(크다)↔ちいさい(작다) 세트로 외우면 좋아요.",
      "acceptedTranscripts": [
        "ちいさいのはありますか",
        "小さいのはありますか"
      ],
      "tokens": [
        {
          "jp": "ちいさい",
          "readingKo": "치이사이",
          "meaningKo": "작다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "あります",
          "readingKo": "아리마스",
          "meaningKo": "있습니다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "치이사이 노 하 아리마스 카",
        "치이사이 노 와 아리마즈 카",
        "치이사이 노 와 아리마스 가"
      ],
      "distractorsMeaning": [
        "진짜 기쁘다!",
        "잠깐 쉬고 싶어요",
        "뭐 좀 마시고 싶어요"
      ],
      "id": "ext-r-189"
    },
    {
      "level": "intermediate",
      "jp": "これ すごく かわいい です ね",
      "jpCompact": "これすごくかわいいですね",
      "readingKo": "코레 스고쿠 카와이이 데스 네",
      "readingParts": [
        {
          "text": "코레",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스고쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카와이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이거 엄청 귀엽네요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "소품샵이나 카페에서 친구와 수다 떨 때 써요.",
      "acceptedTranscripts": [
        "これすごくかわいいですね",
        "これすごく可愛いですね"
      ],
      "tokens": [
        {
          "jp": "これ",
          "readingKo": "코레",
          "meaningKo": "이거",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "すごく",
          "readingKo": "스고쿠",
          "meaningKo": "엄청/진짜",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "かわいい",
          "readingKo": "카와이이",
          "meaningKo": "귀엽다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코레 즈고쿠 카와이이 데스 네",
        "코레 스고쿠 가와이이 데스 네",
        "고레 스고쿠 카와이이 데스 네"
      ],
      "distractorsMeaning": [
        "일본어로 말하고 싶어요",
        "영화 보고 싶어요",
        "열이 있어요"
      ],
      "id": "ext-r-190"
    },
    {
      "level": "intermediate",
      "jp": "すこし たかい です ね",
      "jpCompact": "すこしたかいですね",
      "readingKo": "스코시 타카이 데스 네",
      "readingParts": [
        {
          "text": "스코시",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타카이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "좀 비싸네요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "가격표 보고 솔직하게 반응할 때 쓰는 말이에요.",
      "acceptedTranscripts": [
        "すこしたかいですね",
        "少し高いですね"
      ],
      "tokens": [
        {
          "jp": "すこし",
          "readingKo": "스코시",
          "meaningKo": "조금/잠깐",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "たかい",
          "readingKo": "타카이",
          "meaningKo": "비싸다/높다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "즈코시 타카이 데스 네",
        "스코시 다카이 데스 네",
        "스코시 타가이 데스 네"
      ],
      "distractorsMeaning": [
        "엄청 졸려요",
        "내일 몇 시에 만날까요?",
        "지금 너무 바빠요"
      ],
      "id": "ext-r-191"
    },
    {
      "level": "intermediate",
      "jp": "とても やすい です ね",
      "jpCompact": "とてもやすいですね",
      "readingKo": "토테모 야스이 데스 네",
      "readingParts": [
        {
          "text": "토테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "야스이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "정말 싸네요!",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "세일이나 가성비 좋은 물건 발견했을 때 써요.",
      "acceptedTranscripts": [
        "とてもやすいですね",
        "とても安いですね"
      ],
      "tokens": [
        {
          "jp": "とても",
          "readingKo": "토테모",
          "meaningKo": "정말/아주",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "やすい",
          "readingKo": "야스이",
          "meaningKo": "싸다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "토테모 야즈이 데스 네",
        "토데모 야스이 데스 네",
        "도테모 야스이 데스 네"
      ],
      "distractorsMeaning": [
        "내일은 어때요?",
        "아직 시간 있어요",
        "이거 봐도 돼요?"
      ],
      "id": "ext-r-192"
    },
    {
      "level": "intermediate",
      "jp": "これ を かいます",
      "jpCompact": "これをかいます",
      "readingKo": "코레 오 카이마스",
      "readingParts": [
        {
          "text": "코레",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이걸로 살게요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "고민 끝에 결제 결정할 때 시원하게 말해요.",
      "acceptedTranscripts": [
        "これをかいます",
        "これを買います"
      ],
      "tokens": [
        {
          "jp": "これ",
          "readingKo": "코레",
          "meaningKo": "이거",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "かいます",
          "readingKo": "카이마스",
          "meaningKo": "삽니다/살게요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코레 워 카이마스",
        "코레 오 카이마즈",
        "코레 오 가이마스"
      ],
      "distractorsMeaning": [
        "한 번 더 알려 주세요",
        "창문 닫아 주세요",
        "잊지 마세요"
      ],
      "id": "ext-r-193"
    },
    {
      "level": "intermediate",
      "jp": "もう すぐ しまります",
      "jpCompact": "もうすぐしまります",
      "readingKo": "모우 스구 시마리마스",
      "readingParts": [
        {
          "text": "모우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스구",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "곧 문 닫아요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "가게 마감 시간 다가올 때 자주 듣는 말이에요.",
      "acceptedTranscripts": [
        "もうすぐしまります",
        "もうすぐ閉まります"
      ],
      "tokens": [
        {
          "jp": "もう",
          "readingKo": "모우",
          "meaningKo": "벌써/이미/이제",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "すぐ",
          "readingKo": "스구",
          "meaningKo": "곧/금방",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "しまります",
          "readingKo": "시마리마스",
          "meaningKo": "문 닫아요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모우 즈구 시마리마스",
        "모우 스구 지마리마스",
        "모우 스쿠 시마리마스"
      ],
      "distractorsMeaning": [
        "불 좀 꺼 주세요",
        "안심하세요 / 걱정 마세요",
        "밖에 나가기 싫어요"
      ],
      "id": "ext-r-194"
    },
    {
      "level": "intermediate",
      "jp": "なんじ まで あいて います か",
      "jpCompact": "なんじまであいていますか",
      "readingKo": "난지 마데 아이테 이마스 카",
      "readingParts": [
        {
          "text": "난지",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "마데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아이테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "몇 시까지 영업해요?",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "가게나 카페 영업시간 물어볼 때 필수 문장!",
      "acceptedTranscripts": [
        "なんじまであいていますか",
        "何時まで開いていますか"
      ],
      "tokens": [
        {
          "jp": "なんじ",
          "readingKo": "난지",
          "meaningKo": "몇 시",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "まで",
          "readingKo": "마데",
          "meaningKo": "~까지",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あいて",
          "readingKo": "아이테",
          "meaningKo": "열려",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "います",
          "readingKo": "이마스",
          "meaningKo": "있습니다/있어요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "난지 마데 아이테 이마즈 카",
        "난지 마데 아이테 이마스 가",
        "난지 마데 아이데 이마스 카"
      ],
      "distractorsMeaning": [
        "어디서 내리면 돼요?",
        "혼자 있고 싶어요",
        "이건 일본어로 뭐라고 해요?"
      ],
      "id": "ext-r-195"
    },
    {
      "level": "intermediate",
      "jp": "おみやげ を かいたい です",
      "jpCompact": "おみやげをかいたいです",
      "readingKo": "오미야게 오 카이타이 데스",
      "readingParts": [
        {
          "text": "오미야게",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카이타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "기념품을 사고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "여행 마지막 날 친구나 가족 선물 살 때 써요.",
      "acceptedTranscripts": [
        "おみやげをかいたいです",
        "お土産を買いたいです"
      ],
      "tokens": [
        {
          "jp": "おみやげ",
          "readingKo": "오미야게",
          "meaningKo": "기념품/선물",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "かいたい",
          "readingKo": "카이타이",
          "meaningKo": "사고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오미야게 워 카이타이 데스",
        "오미야게 오 카이타이 데즈",
        "오미야게 오 카이다이 데스"
      ],
      "distractorsMeaning": [
        "한국에서 왔어요",
        "잘 안 들려요",
        "어디에 사세요?"
      ],
      "id": "ext-r-196"
    },
    {
      "level": "intermediate",
      "jp": "これ とても にあいます よ",
      "jpCompact": "これとてもにあいますよ",
      "readingKo": "코레 토테모 니아이마스 요",
      "readingParts": [
        {
          "text": "코레",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니아이마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "요",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이거 정말 잘 어울려요",
      "toneTag": "존댓말",
      "situationTag": "쇼핑",
      "nuanceNote": "친구가 옷 입어봤을 때 칭찬으로 딱이에요.",
      "acceptedTranscripts": [
        "これとてもにあいますよ",
        "これとても似合いますよ"
      ],
      "tokens": [
        {
          "jp": "これ",
          "readingKo": "코레",
          "meaningKo": "이거",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "とても",
          "readingKo": "토테모",
          "meaningKo": "정말/아주",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "にあいます",
          "readingKo": "니아이마스",
          "meaningKo": "잘 어울려요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "よ",
          "readingKo": "요",
          "meaningKo": "~야/~요 (강조)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코레 토테모 니아이마즈 요",
        "고레 토테모 니아이마스 요",
        "코레 토데모 니아이마스 요"
      ],
      "distractorsMeaning": [
        "일본은 처음이에요",
        "또 만날 수 있으면 좋겠네요",
        "어제는 늦게 잤어요"
      ],
      "id": "ext-r-197"
    },
    {
      "level": "intermediate",
      "jp": "すみません えき は どこ です か",
      "jpCompact": "すみませんえきはどこですか",
      "readingKo": "스미마센 에키 와 도코 데스 카",
      "readingParts": [
        {
          "text": "스미마센",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "에키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "도코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "저기요, 역이 어디예요?",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "일본 여행 중 길 물을 때 가장 먼저 쓰는 문장!",
      "acceptedTranscripts": [
        "すみませんえきはどこですか",
        "すみません駅はどこですか"
      ],
      "tokens": [
        {
          "jp": "すみません",
          "readingKo": "스미마센",
          "meaningKo": "저기요/죄송합니다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "えき",
          "readingKo": "에키",
          "meaningKo": "역",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "どこ",
          "readingKo": "도코",
          "meaningKo": "어디",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "스미마센 에키 하 도코 데스 카",
        "즈미마센 에키 와 도코 데스 카",
        "스미마센 에키 와 도코 데스 가"
      ],
      "distractorsMeaning": [
        "이제 다 나았어요 / 괜찮아졌어요",
        "전화를 안 받아요",
        "요리하는 걸 좋아해요"
      ],
      "id": "ext-r-198"
    },
    {
      "level": "intermediate",
      "jp": "ここ は どこ です か",
      "jpCompact": "ここはどこですか",
      "readingKo": "코코 와 도코 데스 카",
      "readingParts": [
        {
          "text": "코코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "도코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "여기가 어디예요?",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "지도 보다가 현재 위치 확인할 때 써요.",
      "acceptedTranscripts": [
        "ここはどこですか",
        "ここはどこですか"
      ],
      "tokens": [
        {
          "jp": "ここ",
          "readingKo": "코코",
          "meaningKo": "여기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "どこ",
          "readingKo": "도코",
          "meaningKo": "어디",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코코 하 도코 데스 카",
        "코코 와 도코 데즈 카",
        "코코 와 도코 데스 가"
      ],
      "distractorsMeaning": [
        "열쇠를 잃어버렸어요",
        "바람이 차갑네요",
        "봉투 하나 주세요"
      ],
      "id": "ext-r-199"
    },
    {
      "level": "intermediate",
      "jp": "あるいて どれくらい です か",
      "jpCompact": "あるいてどれくらいですか",
      "readingKo": "아루이테 도레쿠라이 데스 카",
      "readingParts": [
        {
          "text": "아루이테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "도레쿠라이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "걸어서 얼마나 걸려요?",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "역이나 관광지까지 도보 시간을 물을 때 써요.",
      "acceptedTranscripts": [
        "あるいてどれくらいですか",
        "歩いてどれくらいですか"
      ],
      "tokens": [
        {
          "jp": "あるいて",
          "readingKo": "아루이테",
          "meaningKo": "걸어서",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "どれくらい",
          "readingKo": "도레쿠라이",
          "meaningKo": "얼마나(걸려요)",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아루이테 도레쿠라이 데즈 카",
        "아루이테 도레쿠라이 데스 가",
        "아루이데 도레쿠라이 데스 카"
      ],
      "distractorsMeaning": [
        "처음 뵙겠습니다",
        "이거 두 개 주세요",
        "금방 나갈게요"
      ],
      "id": "ext-r-200"
    },
    {
      "level": "intermediate",
      "jp": "えき から ちかい です か",
      "jpCompact": "えきからちかいですか",
      "readingKo": "에키 카라 치카이 데스 카",
      "readingParts": [
        {
          "text": "에키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카라",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "치카이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "역에서 가까워요?",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "숙소나 식당 위치 물어볼 때 정말 자주 써요.",
      "acceptedTranscripts": [
        "えきからちかいですか",
        "駅から近いですか"
      ],
      "tokens": [
        {
          "jp": "えき",
          "readingKo": "에키",
          "meaningKo": "역",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "から",
          "readingKo": "카라",
          "meaningKo": "~부터/~에서",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ちかい",
          "readingKo": "치카이",
          "meaningKo": "가깝다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "에키 카라 치카이 데즈 카",
        "에키 가라 치카이 데스 카",
        "에키 카라 치카이 테스 카"
      ],
      "distractorsMeaning": [
        "여기서 내릴게요",
        "지금 집에 왔어요",
        "전혀 괜찮아!"
      ],
      "id": "ext-r-201"
    },
    {
      "level": "intermediate",
      "jp": "えき は すぐ そこ です",
      "jpCompact": "えきはすぐそこです",
      "readingKo": "에키 와 스구 소코 데스",
      "readingParts": [
        {
          "text": "에키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스구",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "소코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "역은 바로 저기예요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "방향 알려줄 때 친근하게 자주 듣는 말이에요.",
      "acceptedTranscripts": [
        "えきはすぐそこです",
        "駅はすぐそこです"
      ],
      "tokens": [
        {
          "jp": "えき",
          "readingKo": "에키",
          "meaningKo": "역",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "すぐ",
          "readingKo": "스구",
          "meaningKo": "곧/금방",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "そこ",
          "readingKo": "소코",
          "meaningKo": "거기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "에키 하 스구 소코 데스",
        "에키 와 즈구 소코 데스",
        "에키 와 스구 소고 데스"
      ],
      "distractorsMeaning": [
        "방금 일어났어",
        "다음에 놀자!",
        "부럽네요"
      ],
      "id": "ext-r-202"
    },
    {
      "level": "intermediate",
      "jp": "ちかてつ に のります",
      "jpCompact": "ちかてつにのります",
      "readingKo": "치카테츠 니 노리마스",
      "readingParts": [
        {
          "text": "치카테츠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "지하철 타요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "이동 수단 말할 때는 조사 に + のります!",
      "acceptedTranscripts": [
        "ちかてつにのります",
        "地下鉄に乗ります"
      ],
      "tokens": [
        {
          "jp": "ちかてつ",
          "readingKo": "치카테츠",
          "meaningKo": "지하철",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "のります",
          "readingKo": "노리마스",
          "meaningKo": "탑니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "치카테츠 니 노리마즈",
        "치가테츠 니 노리마스",
        "치카데츠 니 노리마스"
      ],
      "distractorsMeaning": [
        "배고파!",
        "아쉽네요 / 쓸쓸해요",
        "잠깐 빌려주세요"
      ],
      "id": "ext-r-203"
    },
    {
      "level": "intermediate",
      "jp": "みち を おしえて ください",
      "jpCompact": "みちをおしえてください",
      "readingKo": "미치 오 오시에테 쿠다사이",
      "readingParts": [
        {
          "text": "미치",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오시에테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "길 좀 알려주세요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "초행길에서 정중하게 길 물을 때 써요.",
      "acceptedTranscripts": [
        "みちをおしえてください",
        "道を教えてください"
      ],
      "tokens": [
        {
          "jp": "みち",
          "readingKo": "미치",
          "meaningKo": "길",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "おしえて",
          "readingKo": "오시에테",
          "meaningKo": "알려줘",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "미치 워 오시에테 쿠다사이",
        "미치 오 오시에테 쿠타사이",
        "미치 오 오시에데 쿠다사이"
      ],
      "distractorsMeaning": [
        "깜짝 놀랐어요",
        "아직 안 끝났어요",
        "벚꽃이 폈어요"
      ],
      "id": "ext-r-204"
    },
    {
      "level": "intermediate",
      "jp": "いま えき に います",
      "jpCompact": "いまえきにいます",
      "readingKo": "이마 에키 니 이마스",
      "readingParts": [
        {
          "text": "이마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "에키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "지금 역에 있어요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "만나기 전에 위치 공유할 때 바로 써먹어요.",
      "acceptedTranscripts": [
        "いまえきにいます",
        "今駅にいます"
      ],
      "tokens": [
        {
          "jp": "いま",
          "readingKo": "이마",
          "meaningKo": "지금",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "えき",
          "readingKo": "에키",
          "meaningKo": "역",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "います",
          "readingKo": "이마스",
          "meaningKo": "있습니다/있어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이마 에키 니 이마즈",
        "이마 에기 니 이마스",
        "에마 에키 니 이마스"
      ],
      "distractorsMeaning": [
        "밖에 비 와요?",
        "그냥 둘러보고 있어요",
        "하나 더 주세요"
      ],
      "id": "ext-r-205"
    },
    {
      "level": "intermediate",
      "jp": "ごめん すこし おくれます",
      "jpCompact": "ごめんすこしおくれます",
      "readingKo": "고멘 스코시 오쿠레마스",
      "readingParts": [
        {
          "text": "고멘",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스코시",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오쿠레마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "미안해요, 조금 늦을 것 같아요",
      "toneTag": "존댓말",
      "situationTag": "시간 묻기",
      "nuanceNote": "약속 시간에 살짝 늦을 때 미리 연락하는 말이에요.",
      "acceptedTranscripts": [
        "ごめんすこしおくれます",
        "ごめん少し遅れます"
      ],
      "tokens": [
        {
          "jp": "ごめん",
          "readingKo": "고멘",
          "meaningKo": "미안해",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "すこし",
          "readingKo": "스코시",
          "meaningKo": "조금/잠깐",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "おくれます",
          "readingKo": "오쿠레마스",
          "meaningKo": "늦어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "고멘 즈코시 오쿠레마스",
        "고멘 스고시 오쿠레마스",
        "고멘 스코지 오쿠레마스"
      ],
      "distractorsMeaning": [
        "계산 부탁드립니다",
        "단 걸 좋아해요",
        "맛있는 가게가 있어요"
      ],
      "id": "ext-r-206"
    },
    {
      "level": "intermediate",
      "jp": "いま むかいます",
      "jpCompact": "いまむかいます",
      "readingKo": "이마 무카이마스",
      "readingParts": [
        {
          "text": "이마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "무카이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "지금 출발해서 가고 있어요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "약속 장소로 향한다는 아주 자연스러운 표현이에요.",
      "acceptedTranscripts": [
        "いまむかいます",
        "今向かいます"
      ],
      "tokens": [
        {
          "jp": "いま",
          "readingKo": "이마",
          "meaningKo": "지금",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "むかいます",
          "readingKo": "무카이마스",
          "meaningKo": "향하고 있어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이마 무카이마즈",
        "이마 무가이마스",
        "에마 무카이마스"
      ],
      "distractorsMeaning": [
        "찬물 주세요",
        "조금 더 먹고 싶어요",
        "큰 사이즈도 있어요?"
      ],
      "id": "ext-r-207"
    },
    {
      "level": "intermediate",
      "jp": "あと ごふん で つきます",
      "jpCompact": "あとごふんでつきます",
      "readingKo": "아토 고훈 데 츠키마스",
      "readingParts": [
        {
          "text": "아토",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "고훈",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠키마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "5분 뒤에 도착해요",
      "toneTag": "존댓말",
      "situationTag": "시간 묻기",
      "nuanceNote": "시간 뒤에 で를 붙이면 \"~만에/~뒤에\"가 돼요.",
      "acceptedTranscripts": [
        "あとごふんでつきます",
        "あと五分で着きます"
      ],
      "tokens": [
        {
          "jp": "あと",
          "readingKo": "아토",
          "meaningKo": "앞으로/뒤",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "ごふん",
          "readingKo": "고훈",
          "meaningKo": "5분",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "つきます",
          "readingKo": "츠키마스",
          "meaningKo": "도착해요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아토 고훈 데 츠키마즈",
        "아토 코훈 데 츠키마스",
        "아토 고훈 테 츠키마스"
      ],
      "distractorsMeaning": [
        "이거 좀 보여주세요",
        "이거 엄청 귀엽네요",
        "몇 시까지 영업해요?"
      ],
      "id": "ext-r-208"
    },
    {
      "level": "intermediate",
      "jp": "いえ まで おくります よ",
      "jpCompact": "いえまでおくりますよ",
      "readingKo": "이에 마데 오쿠리마스 요",
      "readingParts": [
        {
          "text": "이에",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "마데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오쿠리마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "요",
          "isParticleHa": false
        }
      ],
      "meaningKo": "집까지 바래다줄게요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "늦은 밤 헤어질 때 따뜻하게 건네는 말이에요.",
      "acceptedTranscripts": [
        "いえまでおくりますよ",
        "家まで送りますよ"
      ],
      "tokens": [
        {
          "jp": "いえ",
          "readingKo": "이에",
          "meaningKo": "집",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "まで",
          "readingKo": "마데",
          "meaningKo": "~까지",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "おくります",
          "readingKo": "오쿠리마스",
          "meaningKo": "바래다줘요/보내요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "よ",
          "readingKo": "요",
          "meaningKo": "~야/~요 (강조)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이에 마데 오쿠리마즈 요",
        "이에 마테 오쿠리마스 요",
        "이에 마데 오구리마스 요"
      ],
      "distractorsMeaning": [
        "정말 싸네요!",
        "이거 정말 잘 어울려요",
        "역은 바로 저기예요"
      ],
      "id": "ext-r-209"
    },
    {
      "level": "intermediate",
      "jp": "いま なに してる",
      "jpCompact": "いまなにしてる",
      "readingKo": "이마 나니 시테루",
      "readingParts": [
        {
          "text": "이마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시테루",
          "isParticleHa": false
        }
      ],
      "meaningKo": "지금 뭐 해?",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "안부",
      "nuanceNote": "카톡에서 가장 많이 쓰는 가벼운 안부 인사예요.",
      "acceptedTranscripts": [
        "いまなにしてる",
        "今何してる"
      ],
      "tokens": [
        {
          "jp": "いま",
          "readingKo": "이마",
          "meaningKo": "지금",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "なに",
          "readingKo": "나니",
          "meaningKo": "뭐/무엇",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "してる",
          "readingKo": "시테루",
          "meaningKo": "하고 있어",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이마 나니 시데루",
        "이마 나니 지테루",
        "에마 나니 시테루"
      ],
      "distractorsMeaning": [
        "여기가 어디예요?",
        "길 좀 알려주세요",
        "집까지 바래다줄게요"
      ],
      "id": "ext-r-210"
    },
    {
      "level": "intermediate",
      "jp": "あした ひま です か",
      "jpCompact": "あしたひまですか",
      "readingKo": "아시타 히마 데스 카",
      "readingParts": [
        {
          "text": "아시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "히마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "내일 시간 돼요?",
      "toneTag": "존댓말",
      "situationTag": "밥 약속",
      "nuanceNote": "약속 잡기 전에 편하게 물어보는 표현이에요.",
      "acceptedTranscripts": [
        "あしたひまですか",
        "明日暇ですか"
      ],
      "tokens": [
        {
          "jp": "あした",
          "readingKo": "아시타",
          "meaningKo": "내일",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "ひま",
          "readingKo": "히마",
          "meaningKo": "한가함",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아시타 히마 데즈 카",
        "아시다 히마 데스 카",
        "아시타 히마 데스 가"
      ],
      "distractorsMeaning": [
        "미안해요, 조금 늦을 것 같아요",
        "저도 그렇게 생각해요",
        "정말 대단하시네요"
      ],
      "id": "ext-r-211"
    },
    {
      "level": "intermediate",
      "jp": "ついたら れんらく して ね",
      "jpCompact": "ついたられんらくしてね",
      "readingKo": "츠이타라 렌라쿠 시테 네",
      "readingParts": [
        {
          "text": "츠이타라",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "렌라쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "도착하면 연락해 줘",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "안부",
      "nuanceNote": "친구·가족 배웅할 때 습관처럼 하는 말이에요.",
      "acceptedTranscripts": [
        "ついたられんらくしてね",
        "着いたら連絡してね"
      ],
      "tokens": [
        {
          "jp": "ついたら",
          "readingKo": "츠이타라",
          "meaningKo": "도착하면",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "れんらく",
          "readingKo": "렌라쿠",
          "meaningKo": "연락",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "して",
          "readingKo": "시테",
          "meaningKo": "하고/해",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "츠이다라 렌라쿠 시테 네",
        "츠이타라 렌라쿠 시데 네",
        "츠이타라 렌라쿠 지테 네"
      ],
      "distractorsMeaning": [
        "괜찮으세요?",
        "그러게요, 맞네요",
        "진짜 재밌다!"
      ],
      "id": "ext-r-212"
    },
    {
      "level": "intermediate",
      "jp": "へいき です か",
      "jpCompact": "へいきですか",
      "readingKo": "헤이키 데스 카",
      "readingParts": [
        {
          "text": "헤이키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "괜찮으세요?",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "넘어지거나 힘들어 보일 때 걱정하며 묻는 말이에요.",
      "acceptedTranscripts": [
        "へいきですか",
        "平気ですか"
      ],
      "tokens": [
        {
          "jp": "へいき",
          "readingKo": "헤이키",
          "meaningKo": "괜찮음/아무렇지 않음",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "헤이키 데즈 카",
        "헤이키 데스 가",
        "헤이키 테스 카"
      ],
      "distractorsMeaning": [
        "정말 큰 도움이 됐어요",
        "초밥 먹고 싶어요",
        "뭐 먹고 싶어요?"
      ],
      "id": "ext-r-213"
    },
    {
      "level": "intermediate",
      "jp": "むり しない で ね",
      "jpCompact": "むりしないでね",
      "readingKo": "무리 시나이 데 네",
      "readingParts": [
        {
          "text": "무리",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시나이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "무리하지 마!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "건강/배려",
      "nuanceNote": "바쁘거나 아픈 친구 챙길 때 따뜻한 한마디예요.",
      "acceptedTranscripts": [
        "むりしないでね",
        "無理しないでね"
      ],
      "tokens": [
        {
          "jp": "むり",
          "readingKo": "무리",
          "meaningKo": "무리",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "しない",
          "readingKo": "시나이",
          "meaningKo": "하지 않는",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "무리 시나이 테 네",
        "무리 지나이 데 네",
        "무리 시나에 데 네"
      ],
      "distractorsMeaning": [
        "잠깐 쉬고 싶어요",
        "뭐 좀 마시고 싶어요",
        "정말 피곤해요 / 지쳤어요"
      ],
      "id": "ext-r-214"
    },
    {
      "level": "intermediate",
      "jp": "き を つけて ね",
      "jpCompact": "きをつけてね",
      "readingKo": "키 오 츠케테 네",
      "readingParts": [
        {
          "text": "키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠케테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "조심해서 들어가!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "안부",
      "nuanceNote": "밤길이나 여행 떠나는 친구에게 건네는 인사예요.",
      "acceptedTranscripts": [
        "きをつけてね",
        "気をつけてね"
      ],
      "tokens": [
        {
          "jp": "き",
          "readingKo": "키",
          "meaningKo": "마음/정신",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "つけて",
          "readingKo": "츠케테",
          "meaningKo": "켜/조심해",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "키 워 츠케테 네",
        "키 오 츠케데 네",
        "기 오 츠케테 네"
      ],
      "distractorsMeaning": [
        "영화 보고 싶어요",
        "열이 있어요",
        "어제 뭐 했어요?"
      ],
      "id": "ext-r-215"
    },
    {
      "level": "intermediate",
      "jp": "わたし も そう おもいます",
      "jpCompact": "わたしもそうおもいます",
      "readingKo": "와타시 모 소우 오모이마스",
      "readingParts": [
        {
          "text": "와타시",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "소우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오모이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "저도 그렇게 생각해요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "상대 의견에 공감할 때 만능으로 쓰는 말이에요.",
      "acceptedTranscripts": [
        "わたしもそうおもいます",
        "私もそう思います"
      ],
      "tokens": [
        {
          "jp": "わたし",
          "readingKo": "와타시",
          "meaningKo": "나/저",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "も",
          "readingKo": "모",
          "meaningKo": "~도",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "そう",
          "readingKo": "소우",
          "meaningKo": "그렇게/그래",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "おもいます",
          "readingKo": "오모이마스",
          "meaningKo": "생각해요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "와타시 모 소우 오모이마즈",
        "와다시 모 소우 오모이마스",
        "와타지 모 소우 오모이마스"
      ],
      "distractorsMeaning": [
        "내일 몇 시에 만날까요?",
        "지금 너무 바빠요",
        "여기에 적어 주세요"
      ],
      "id": "ext-r-216"
    },
    {
      "level": "intermediate",
      "jp": "なるほど わかりました",
      "jpCompact": "なるほどわかりました",
      "readingKo": "나루호도 와카리마시타",
      "readingParts": [
        {
          "text": "나루호도",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와카리마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "아하, 알겠어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "설명을 듣고 이해했을 때 자연스러운 리액션이에요.",
      "acceptedTranscripts": [
        "なるほどわかりました",
        "なるほど分かりました"
      ],
      "tokens": [
        {
          "jp": "なるほど",
          "readingKo": "나루호도",
          "meaningKo": "그렇구나/아하",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "わかりました",
          "readingKo": "와카리마시타",
          "meaningKo": "알겠습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "나루호도 와카리마시다",
        "나루호도 와가리마시타",
        "나루호도 와카리마지타"
      ],
      "distractorsMeaning": [
        "아직 시간 있어요",
        "이거 봐도 돼요?",
        "빌려도 될까요?"
      ],
      "id": "ext-r-217"
    },
    {
      "level": "intermediate",
      "jp": "たしかに そう です ね",
      "jpCompact": "たしかにそうですね",
      "readingKo": "타시카니 소우 데스 네",
      "readingParts": [
        {
          "text": "타시카니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "소우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "그러게요, 맞네요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "맞장구칠 때 일본인이 진짜 자주 쓰는 표현이에요.",
      "acceptedTranscripts": [
        "たしかにそうですね",
        "確かにそうですね"
      ],
      "tokens": [
        {
          "jp": "たしかに",
          "readingKo": "타시카니",
          "meaningKo": "확실히/맞아",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "そう",
          "readingKo": "소우",
          "meaningKo": "그렇게/그래",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "타시카니 소우 데즈 네",
        "다시카니 소우 데스 네",
        "타시가니 소우 데스 네"
      ],
      "distractorsMeaning": [
        "창문 닫아 주세요",
        "잊지 마세요",
        "저녁에 뭐 먹고 싶어요?"
      ],
      "id": "ext-r-218"
    },
    {
      "level": "intermediate",
      "jp": "あとで でんわ する ね",
      "jpCompact": "あとででんわするね",
      "readingKo": "아토데 덴와 스루 네",
      "readingParts": [
        {
          "text": "아토데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "덴와",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스루",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이따가 전화할게!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "안부",
      "nuanceNote": "지금 통화 어려울 때 카톡으로 보내기 딱 좋아요.",
      "acceptedTranscripts": [
        "あとででんわするね",
        "後で電話するね"
      ],
      "tokens": [
        {
          "jp": "あとで",
          "readingKo": "아토데",
          "meaningKo": "이따가",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "でんわ",
          "readingKo": "덴와",
          "meaningKo": "전화",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "する",
          "readingKo": "스루",
          "meaningKo": "하다/할게",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아토데 덴와 즈루 네",
        "아토테 덴와 스루 네",
        "아도데 덴와 스루 네"
      ],
      "distractorsMeaning": [
        "안심하세요 / 걱정 마세요",
        "밖에 나가기 싫어요",
        "일본어를 배우고 있어요"
      ],
      "id": "ext-r-219"
    },
    {
      "level": "intermediate",
      "jp": "とても たすかりました",
      "jpCompact": "とてもたすかりました",
      "readingKo": "토테모 타스카리마시타",
      "readingParts": [
        {
          "text": "토테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타스카리마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "정말 큰 도움이 됐어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "고마움을 한층 따뜻하게 전할 때 쓰는 말이에요.",
      "acceptedTranscripts": [
        "とてもたすかりました",
        "とても助かりました"
      ],
      "tokens": [
        {
          "jp": "とても",
          "readingKo": "토테모",
          "meaningKo": "정말/아주",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "たすかりました",
          "readingKo": "타스카리마시타",
          "meaningKo": "큰 도움 됐어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "토테모 타즈카리마시타",
        "토테모 다스카리마시타",
        "토테모 타스가리마시타"
      ],
      "distractorsMeaning": [
        "혼자 있고 싶어요",
        "이건 일본어로 뭐라고 해요?",
        "일본 음식을 좋아해요"
      ],
      "id": "ext-r-220"
    },
    {
      "level": "intermediate",
      "jp": "ほんとう に すごい です ね",
      "jpCompact": "ほんとうにすごいですね",
      "readingKo": "혼토우 니 스고이 데스 네",
      "readingParts": [
        {
          "text": "혼토우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스고이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "정말 대단하시네요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "상대방 칭찬할 때 기분 좋게 쓰기 좋아요.",
      "acceptedTranscripts": [
        "ほんとうにすごいですね",
        "本当にすごいですね"
      ],
      "tokens": [
        {
          "jp": "ほんとう",
          "readingKo": "혼토우",
          "meaningKo": "정말",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すごい",
          "readingKo": "스고이",
          "meaningKo": "대단하다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "혼토우 니 즈고이 데스 네",
        "혼토우 니 스코이 데스 네",
        "혼토우 니 스고이 테스 네"
      ],
      "distractorsMeaning": [
        "잘 안 들려요",
        "어디에 사세요?",
        "머리가 좀 아파요"
      ],
      "id": "ext-r-221"
    },
    {
      "level": "intermediate",
      "jp": "ほんとう に うれしい",
      "jpCompact": "ほんとうにうれしい",
      "readingKo": "혼토우 니 우레시이",
      "readingParts": [
        {
          "text": "혼토우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "우레시이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "진짜 기쁘다!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "감정/반응",
      "nuanceNote": "선물 받거나 좋은 소식 들었을 때 진심을 담아요.",
      "acceptedTranscripts": [
        "ほんとうにうれしい",
        "本当に嬉しい"
      ],
      "tokens": [
        {
          "jp": "ほんとう",
          "readingKo": "혼토우",
          "meaningKo": "정말",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "うれしい",
          "readingKo": "우레시이",
          "meaningKo": "기쁘다",
          "pos": "형용사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "혼토우 니 우레지이",
        "혼도우 니 우레시이",
        "혼토오 니 우레시이"
      ],
      "distractorsMeaning": [
        "또 만날 수 있으면 좋겠네요",
        "어제는 늦게 잤어요",
        "재밌는 영화였어요"
      ],
      "id": "ext-r-222"
    },
    {
      "level": "intermediate",
      "jp": "すごく たのしい ね",
      "jpCompact": "すごくたのしいね",
      "readingKo": "스고쿠 타노시이 네",
      "readingParts": [
        {
          "text": "스고쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타노시이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "진짜 재밌다!",
      "toneTag": "반말/친한 형·친구",
      "situationTag": "감정/반응",
      "nuanceNote": "같이 놀거나 여행 중일 때 자연스럽게 나와요.",
      "acceptedTranscripts": [
        "すごくたのしいね",
        "すごく楽しいね"
      ],
      "tokens": [
        {
          "jp": "すごく",
          "readingKo": "스고쿠",
          "meaningKo": "엄청/진짜",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "たのしい",
          "readingKo": "타노시이",
          "meaningKo": "즐겁다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "즈고쿠 타노시이 네",
        "스고쿠 다노시이 네",
        "스코쿠 타노시이 네"
      ],
      "distractorsMeaning": [
        "전화를 안 받아요",
        "요리하는 걸 좋아해요",
        "수고했어!"
      ],
      "id": "ext-r-223"
    },
    {
      "level": "intermediate",
      "jp": "にほん に いきたい です",
      "jpCompact": "にほんにいきたいです",
      "readingKo": "니혼 니 이키타이 데스",
      "readingParts": [
        {
          "text": "니혼",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이키타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "일본에 가고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "동사 ます형 어간 + たい = \"~하고 싶어요\"!",
      "acceptedTranscripts": [
        "にほんにいきたいです",
        "日本に行きたいです"
      ],
      "tokens": [
        {
          "jp": "にほん",
          "readingKo": "니혼",
          "meaningKo": "일본",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "いきたい",
          "readingKo": "이키타이",
          "meaningKo": "가고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "니혼 니 이키타이 데즈",
        "니혼 니 이키다이 데스",
        "니혼 니 이키타이 테스"
      ],
      "distractorsMeaning": [
        "바람이 차갑네요",
        "봉투 하나 주세요",
        "다음에서 내릴게요"
      ],
      "id": "ext-r-224"
    },
    {
      "level": "intermediate",
      "jp": "おすし が たべたい です",
      "jpCompact": "おすしがたべたいです",
      "readingKo": "오스시 가 타베타이 데스",
      "readingParts": [
        {
          "text": "오스시",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타베타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "초밥 먹고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "〜たい 앞에서는 を 대신 が도 정말 자주 써요.",
      "acceptedTranscripts": [
        "おすしがたべたいです",
        "お寿司が食べたいです"
      ],
      "tokens": [
        {
          "jp": "おすし",
          "readingKo": "오스시",
          "meaningKo": "초밥",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "たべたい",
          "readingKo": "타베타이",
          "meaningKo": "먹고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오즈시 가 타베타이 데스",
        "오스시 가 다베타이 데스",
        "오스시 카 타베타이 데스"
      ],
      "distractorsMeaning": [
        "이거 두 개 주세요",
        "금방 나갈게요",
        "나 이제 잘게!"
      ],
      "id": "ext-r-225"
    },
    {
      "level": "intermediate",
      "jp": "はやく かえりたい です",
      "jpCompact": "はやくかえりたいです",
      "readingKo": "하야쿠 카에리타이 데스",
      "readingParts": [
        {
          "text": "하야쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카에리타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "빨리 집에 가고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "퇴근 시간이나 피곤할 때 진심이 묻어나는 말이에요.",
      "acceptedTranscripts": [
        "はやくかえりたいです",
        "早く帰りたいです"
      ],
      "tokens": [
        {
          "jp": "はやく",
          "readingKo": "하야쿠",
          "meaningKo": "빨리/일찍",
          "pos": "표현",
          "particleNote": "단어 속 は는 \"하\"로 발음"
        },
        {
          "jp": "かえりたい",
          "readingKo": "카에리타이",
          "meaningKo": "돌아가고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "하야쿠 카에리타이 데즈",
        "하야쿠 카에리다이 데스",
        "하야쿠 가에리타이 데스"
      ],
      "distractorsMeaning": [
        "지금 집에 왔어요",
        "전혀 괜찮아!",
        "목말라!"
      ],
      "id": "ext-r-226"
    },
    {
      "level": "intermediate",
      "jp": "すこし やすみたい です",
      "jpCompact": "すこしやすみたいです",
      "readingKo": "스코시 야스미타이 데스",
      "readingParts": [
        {
          "text": "스코시",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "야스미타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "잠깐 쉬고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "오래 걸었거나 일한 뒤 솔직하게 말하는 표현이에요.",
      "acceptedTranscripts": [
        "すこしやすみたいです",
        "少し休みたいです"
      ],
      "tokens": [
        {
          "jp": "すこし",
          "readingKo": "스코시",
          "meaningKo": "조금/잠깐",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "やすみたい",
          "readingKo": "야스미타이",
          "meaningKo": "쉬고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "즈코시 야스미타이 데스",
        "스코시 야스미다이 데스",
        "스고시 야스미타이 데스"
      ],
      "distractorsMeaning": [
        "다음에 놀자!",
        "부럽네요",
        "알려 주세요"
      ],
      "id": "ext-r-227"
    },
    {
      "level": "intermediate",
      "jp": "はやく ねたい です",
      "jpCompact": "はやくねたいです",
      "readingKo": "하야쿠 네타이 데스",
      "readingParts": [
        {
          "text": "하야쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "일찍 자고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "밤 인사",
      "nuanceNote": "피곤한 날 저녁에 자주 쓰는 일상 문장이에요.",
      "acceptedTranscripts": [
        "はやくねたいです",
        "早く寝たいです"
      ],
      "tokens": [
        {
          "jp": "はやく",
          "readingKo": "하야쿠",
          "meaningKo": "빨리/일찍",
          "pos": "표현",
          "particleNote": "단어 속 は는 \"하\"로 발음"
        },
        {
          "jp": "ねたい",
          "readingKo": "네타이",
          "meaningKo": "자고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "하야쿠 네타이 데즈",
        "하야쿠 네다이 데스",
        "하야쿠 네타이 테스"
      ],
      "distractorsMeaning": [
        "아쉽네요 / 쓸쓸해요",
        "잠깐 빌려주세요",
        "많이 추워졌네요"
      ],
      "id": "ext-r-228"
    },
    {
      "level": "intermediate",
      "jp": "にほんご を はなしたい です",
      "jpCompact": "にほんごをはなしたいです",
      "readingKo": "니혼고 오 하나시타이 데스",
      "readingParts": [
        {
          "text": "니혼고",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "하나시타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "일본어로 말하고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "일본어 공부하는 마음을 전할 때 딱 맞아요.",
      "acceptedTranscripts": [
        "にほんごをはなしたいです",
        "日本語を話したいです"
      ],
      "tokens": [
        {
          "jp": "にほんご",
          "readingKo": "니혼고",
          "meaningKo": "일본어",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "はなしたい",
          "readingKo": "하나시타이",
          "meaningKo": "말하고 싶다",
          "pos": "표현",
          "particleNote": "단어 속 は는 \"하\"로 발음"
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "니혼고 워 하나시타이 데스",
        "니혼고 오 하나시타이 데즈",
        "니혼고 오 하나시다이 데스"
      ],
      "distractorsMeaning": [
        "아직 안 끝났어요",
        "벚꽃이 폈어요",
        "추천 메뉴가 뭐예요?"
      ],
      "id": "ext-r-229"
    },
    {
      "level": "intermediate",
      "jp": "なに が たべたい です か",
      "jpCompact": "なにがたべたいですか",
      "readingKo": "나니 가 타베타이 데스 카",
      "readingParts": [
        {
          "text": "나니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타베타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "뭐 먹고 싶어요?",
      "toneTag": "존댓말",
      "situationTag": "밥 약속",
      "nuanceNote": "메뉴 정할 때 가장 친근하게 묻는 질문이에요.",
      "acceptedTranscripts": [
        "なにがたべたいですか",
        "何が食べたいですか"
      ],
      "tokens": [
        {
          "jp": "なに",
          "readingKo": "나니",
          "meaningKo": "뭐/무엇",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "たべたい",
          "readingKo": "타베타이",
          "meaningKo": "먹고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "나니 가 타베타이 데즈 카",
        "나니 가 다베타이 데스 카",
        "나니 가 타베타이 데스 가"
      ],
      "distractorsMeaning": [
        "그냥 둘러보고 있어요",
        "하나 더 주세요",
        "따뜻한 물 주세요"
      ],
      "id": "ext-r-230"
    },
    {
      "level": "intermediate",
      "jp": "どこ に いきたい です か",
      "jpCompact": "どこにいきたいですか",
      "readingKo": "도코 니 이키타이 데스 카",
      "readingParts": [
        {
          "text": "도코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이키타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "어디 가고 싶어요?",
      "toneTag": "존댓말",
      "situationTag": "밥 약속",
      "nuanceNote": "주말 약속이나 여행 계획 세울 때 꼭 써요.",
      "acceptedTranscripts": [
        "どこにいきたいですか",
        "どこに行きたいですか"
      ],
      "tokens": [
        {
          "jp": "どこ",
          "readingKo": "도코",
          "meaningKo": "어디",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "いきたい",
          "readingKo": "이키타이",
          "meaningKo": "가고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "도코 니 이키타이 데즈 카",
        "도코 니 이키다이 데스 카",
        "도코 니 이키타이 데스 가"
      ],
      "distractorsMeaning": [
        "단 걸 좋아해요",
        "맛있는 가게가 있어요",
        "전부 얼마예요?"
      ],
      "id": "ext-r-231"
    },
    {
      "level": "intermediate",
      "jp": "なにか のみたい です",
      "jpCompact": "なにかのみたいです",
      "readingKo": "나니카 노미타이 데스",
      "readingParts": [
        {
          "text": "나니카",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노미타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "뭐 좀 마시고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "카페 가자는 신호로 자연스럽게 꺼내기 좋아요.",
      "acceptedTranscripts": [
        "なにかのみたいです",
        "何か飲みたいです"
      ],
      "tokens": [
        {
          "jp": "なにか",
          "readingKo": "나니카",
          "meaningKo": "무언가/뭐 좀",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "のみたい",
          "readingKo": "노미타이",
          "meaningKo": "마시고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "나니카 노미타이 데즈",
        "나니카 노미다이 데스",
        "나니가 노미타이 데스"
      ],
      "distractorsMeaning": [
        "조금 더 먹고 싶어요",
        "큰 사이즈도 있어요?",
        "이걸로 살게요"
      ],
      "id": "ext-r-232"
    },
    {
      "level": "intermediate",
      "jp": "うみ を みたい です",
      "jpCompact": "うみをみたいです",
      "readingKo": "우미 오 미타이 데스",
      "readingParts": [
        {
          "text": "우미",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "미타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "바다 보고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "기분 전환하고 싶을 때 떠올리기 좋은 문장이에요.",
      "acceptedTranscripts": [
        "うみをみたいです",
        "海を見たいです"
      ],
      "tokens": [
        {
          "jp": "うみ",
          "readingKo": "우미",
          "meaningKo": "바다",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "みたい",
          "readingKo": "미타이",
          "meaningKo": "보고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "우미 워 미타이 데스",
        "우미 오 미타이 데즈",
        "우미 오 미다이 데스"
      ],
      "distractorsMeaning": [
        "이거 엄청 귀엽네요",
        "몇 시까지 영업해요?",
        "걸어서 얼마나 걸려요?"
      ],
      "id": "ext-r-233"
    },
    {
      "level": "intermediate",
      "jp": "えいが が みたい です",
      "jpCompact": "えいががみたいです",
      "readingKo": "에이가 가 미타이 데스",
      "readingParts": [
        {
          "text": "에이가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "미타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "영화 보고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "주말에 뭐 할지 얘기할 때 자주 써요.",
      "acceptedTranscripts": [
        "えいががみたいです",
        "映画が見たいです"
      ],
      "tokens": [
        {
          "jp": "えいが",
          "readingKo": "에이가",
          "meaningKo": "영화",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "みたい",
          "readingKo": "미타이",
          "meaningKo": "보고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "에이가 가 미타이 데즈",
        "에이가 가 미다이 데스",
        "에이카 가 미타이 데스"
      ],
      "distractorsMeaning": [
        "이거 정말 잘 어울려요",
        "역은 바로 저기예요",
        "지금 출발해서 가고 있어요"
      ],
      "id": "ext-r-234"
    },
    {
      "level": "intermediate",
      "jp": "にほん に すみたい です",
      "jpCompact": "にほんにすみたいです",
      "readingKo": "니혼 니 스미타이 데스",
      "readingParts": [
        {
          "text": "니혼",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스미타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "일본에 살고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "미래의 꿈이나 로망을 말할 때 써요.",
      "acceptedTranscripts": [
        "にほんにすみたいです",
        "日本に住みたいです"
      ],
      "tokens": [
        {
          "jp": "にほん",
          "readingKo": "니혼",
          "meaningKo": "일본",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すみたい",
          "readingKo": "스미타이",
          "meaningKo": "살고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "니혼 니 즈미타이 데스",
        "니혼 니 스미다이 데스",
        "니혼 니 스미타이 테스"
      ],
      "distractorsMeaning": [
        "길 좀 알려주세요",
        "집까지 바래다줄게요",
        "무리하지 마!"
      ],
      "id": "ext-r-235"
    },
    {
      "level": "intermediate",
      "jp": "すごく ねむい です",
      "jpCompact": "すごくねむいです",
      "readingKo": "스고쿠 네무이 데스",
      "readingParts": [
        {
          "text": "스고쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네무이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "엄청 졸려요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "점심 먹고 나서나 밤늦게 자주 쓰는 말이에요.",
      "acceptedTranscripts": [
        "すごくねむいです",
        "すごく眠いです"
      ],
      "tokens": [
        {
          "jp": "すごく",
          "readingKo": "스고쿠",
          "meaningKo": "엄청/진짜",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ねむい",
          "readingKo": "네무이",
          "meaningKo": "졸리다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "즈고쿠 네무이 데스",
        "스코쿠 네무이 데스",
        "스고쿠 네무이 테스"
      ],
      "distractorsMeaning": [
        "내일 시간 돼요?",
        "저도 그렇게 생각해요",
        "정말 대단하시네요"
      ],
      "id": "ext-r-236"
    },
    {
      "level": "intermediate",
      "jp": "とても つかれました",
      "jpCompact": "とてもつかれました",
      "readingKo": "토테모 츠카레마시타",
      "readingParts": [
        {
          "text": "토테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠카레마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "정말 피곤해요 / 지쳤어요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "일본어는 지금 피곤하다는 뜻도 과거형 つかれました를 써요!",
      "acceptedTranscripts": [
        "とてもつかれました",
        "とても疲れました"
      ],
      "tokens": [
        {
          "jp": "とても",
          "readingKo": "토테모",
          "meaningKo": "정말/아주",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "つかれました",
          "readingKo": "츠카레마시타",
          "meaningKo": "피곤했어요/지쳤어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "토테모 츠카레마시다",
        "토테모 츠가레마시타",
        "토데모 츠카레마시타"
      ],
      "distractorsMeaning": [
        "그러게요, 맞네요",
        "진짜 재밌다!",
        "일찍 자고 싶어요"
      ],
      "id": "ext-r-237"
    },
    {
      "level": "intermediate",
      "jp": "かぜ を ひきました",
      "jpCompact": "かぜをひきました",
      "readingKo": "카제 오 히키마시타",
      "readingParts": [
        {
          "text": "카제",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "히키마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "감기에 걸렸어요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "감기 걸리다는 일본어로 \"かぜ を ひく\"라고 해요.",
      "acceptedTranscripts": [
        "かぜをひきました",
        "風邪をひきました"
      ],
      "tokens": [
        {
          "jp": "かぜ",
          "readingKo": "카제",
          "meaningKo": "바람/감기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "ひきました",
          "readingKo": "히키마시타",
          "meaningKo": "걸렸어요(감기)",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "카제 워 히키마시타",
        "카제 오 히키마시다",
        "가제 오 히키마시타"
      ],
      "distractorsMeaning": [
        "초밥 먹고 싶어요",
        "뭐 먹고 싶어요?",
        "일본에 살고 싶어요"
      ],
      "id": "ext-r-238"
    },
    {
      "level": "intermediate",
      "jp": "ねつ が あります",
      "jpCompact": "ねつがあります",
      "readingKo": "네츠 가 아리마스",
      "readingParts": [
        {
          "text": "네츠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "열이 있어요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "병원이나 약국 갈 때 꼭 필요한 필수 문장!",
      "acceptedTranscripts": [
        "ねつがあります",
        "熱があります"
      ],
      "tokens": [
        {
          "jp": "ねつ",
          "readingKo": "네츠",
          "meaningKo": "열",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あります",
          "readingKo": "아리마스",
          "meaningKo": "있습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "네츠 가 아리마즈",
        "네츠 카 아리마스",
        "네츠 가 아리마스 데스"
      ],
      "distractorsMeaning": [
        "뭐 좀 마시고 싶어요",
        "정말 피곤해요 / 지쳤어요",
        "언제가 좋으세요?"
      ],
      "id": "ext-r-239"
    },
    {
      "level": "intermediate",
      "jp": "おなか が いたい です",
      "jpCompact": "おなかがいたいです",
      "readingKo": "오나카 가 이타이 데스",
      "readingParts": [
        {
          "text": "오나카",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "배가 아파요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "아픈 부위 + が いたい です 패턴으로 다 통용돼요.",
      "acceptedTranscripts": [
        "おなかがいたいです",
        "お腹が痛いです"
      ],
      "tokens": [
        {
          "jp": "おなか",
          "readingKo": "오나카",
          "meaningKo": "배",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "いたい",
          "readingKo": "이타이",
          "meaningKo": "있고 싶다/아프다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오나카 가 이타이 데즈",
        "오나카 가 이다이 데스",
        "오나가 가 이타이 데스"
      ],
      "distractorsMeaning": [
        "열이 있어요",
        "어제 뭐 했어요?",
        "잠시만 기다려 주세요"
      ],
      "id": "ext-r-240"
    },
    {
      "level": "intermediate",
      "jp": "あした なんじ に あいます か",
      "jpCompact": "あしたなんじにあいますか",
      "readingKo": "아시타 난지 니 아이마스 카",
      "readingParts": [
        {
          "text": "아시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "난지",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아이마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "내일 몇 시에 만날까요?",
      "toneTag": "존댓말",
      "situationTag": "시간 묻기",
      "nuanceNote": "약속 시간 정할 때 바로 쓰는 실전 문장이에요.",
      "acceptedTranscripts": [
        "あしたなんじにあいますか",
        "明日何時に会いますか"
      ],
      "tokens": [
        {
          "jp": "あした",
          "readingKo": "아시타",
          "meaningKo": "내일",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "なんじ",
          "readingKo": "난지",
          "meaningKo": "몇 시",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あいます",
          "readingKo": "아이마스",
          "meaningKo": "만나요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아시타 난지 니 아이마즈 카",
        "아시다 난지 니 아이마스 카",
        "아시타 난지 니 아이마스 가"
      ],
      "distractorsMeaning": [
        "지금 너무 바빠요",
        "여기에 적어 주세요",
        "불 좀 켜 주세요"
      ],
      "id": "ext-r-241"
    },
    {
      "level": "intermediate",
      "jp": "いつ が いい です か",
      "jpCompact": "いつがいいですか",
      "readingKo": "이츠 가 이이 데스 카",
      "readingParts": [
        {
          "text": "이츠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "언제가 좋으세요?",
      "toneTag": "존댓말",
      "situationTag": "밥 약속",
      "nuanceNote": "일정 조율할 때 정말 자주 쓰는 질문이에요.",
      "acceptedTranscripts": [
        "いつがいいですか",
        "いつがいいですか"
      ],
      "tokens": [
        {
          "jp": "いつ",
          "readingKo": "이츠",
          "meaningKo": "언제",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "いい",
          "readingKo": "이이",
          "meaningKo": "좋다/괜찮다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이츠 가 이이 데즈 카",
        "이츠 가 이이 데스 가",
        "이츠 가 이이 테스 카"
      ],
      "distractorsMeaning": [
        "이거 봐도 돼요?",
        "빌려도 될까요?",
        "알기 쉽게 알려 주세요"
      ],
      "id": "ext-r-242"
    },
    {
      "level": "intermediate",
      "jp": "あした は どう です か",
      "jpCompact": "あしたはどうですか",
      "readingKo": "아시타 와 도우 데스 카",
      "readingParts": [
        {
          "text": "아시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "도우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "내일은 어때요?",
      "toneTag": "존댓말",
      "situationTag": "밥 약속",
      "nuanceNote": "가볍게 내일 약속을 제안할 때 딱 좋아요.",
      "acceptedTranscripts": [
        "あしたはどうですか",
        "明日はどうですか"
      ],
      "tokens": [
        {
          "jp": "あした",
          "readingKo": "아시타",
          "meaningKo": "내일",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "どう",
          "readingKo": "도우",
          "meaningKo": "어때",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아시타 하 도우 데스 카",
        "아시타 와 도우 데즈 카",
        "아시다 와 도우 데스 카"
      ],
      "distractorsMeaning": [
        "잊지 마세요",
        "저녁에 뭐 먹고 싶어요?",
        "바다 근처에 살고 싶어요"
      ],
      "id": "ext-r-243"
    },
    {
      "level": "intermediate",
      "jp": "きのう なに を しました か",
      "jpCompact": "きのうなにをしましたか",
      "readingKo": "키노우 나니 오 시마시타 카",
      "readingParts": [
        {
          "text": "키노우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "어제 뭐 했어요?",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "오랜만에 만난 친구와 대화 열기 좋아요.",
      "acceptedTranscripts": [
        "きのうなにをしましたか",
        "昨日何をしましたか"
      ],
      "tokens": [
        {
          "jp": "きのう",
          "readingKo": "키노우",
          "meaningKo": "어제",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "なに",
          "readingKo": "나니",
          "meaningKo": "뭐/무엇",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "しました",
          "readingKo": "시마시타",
          "meaningKo": "했어요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "키노우 나니 워 시마시타 카",
        "키노우 나니 오 시마시다 카",
        "키노우 나니 오 시마시타 가"
      ],
      "distractorsMeaning": [
        "밖에 나가기 싫어요",
        "일본어를 배우고 있어요",
        "다시 한번 여쭤봐도 될까요?"
      ],
      "id": "ext-r-244"
    },
    {
      "level": "intermediate",
      "jp": "あした なに を します か",
      "jpCompact": "あしたなにをしますか",
      "readingKo": "아시타 나니 오 시마스 카",
      "readingParts": [
        {
          "text": "아시타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "내일 뭐 해요?",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "주말이나 휴일 계획 물을 때 자주 써요.",
      "acceptedTranscripts": [
        "あしたなにをしますか",
        "明日何をしますか"
      ],
      "tokens": [
        {
          "jp": "あした",
          "readingKo": "아시타",
          "meaningKo": "내일",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "なに",
          "readingKo": "나니",
          "meaningKo": "뭐/무엇",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다/할게요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아시타 나니 워 시마스 카",
        "아시타 나니 오 시마즈 카",
        "아시다 나니 오 시마스 카"
      ],
      "distractorsMeaning": [
        "이건 일본어로 뭐라고 해요?",
        "일본 음식을 좋아해요",
        "정말 즐거운 시간이었어요"
      ],
      "id": "ext-r-245"
    },
    {
      "level": "intermediate",
      "jp": "いま とても いそがしい です",
      "jpCompact": "いまとてもいそがしいです",
      "readingKo": "이마 토테모 이소가시이 데스",
      "readingParts": [
        {
          "text": "이마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이소가시이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "지금 너무 바빠요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "업무나 시험 기간에 양해 구할 때 써요.",
      "acceptedTranscripts": [
        "いまとてもいそがしいです",
        "今とても忙しいです"
      ],
      "tokens": [
        {
          "jp": "いま",
          "readingKo": "이마",
          "meaningKo": "지금",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "とても",
          "readingKo": "토테모",
          "meaningKo": "정말/아주",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いそがしい",
          "readingKo": "이소가시이",
          "meaningKo": "바쁘다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이마 토테모 이소가시이 데즈",
        "이마 토테모 이소카시이 데스",
        "이마 토데모 이소가시이 데스"
      ],
      "distractorsMeaning": [
        "어디에 사세요?",
        "머리가 좀 아파요",
        "안경을 찾고 있어요"
      ],
      "id": "ext-r-246"
    },
    {
      "level": "intermediate",
      "jp": "もう じかん が ない です",
      "jpCompact": "もうじかんがないです",
      "readingKo": "모우 지칸 가 나이 데스",
      "readingParts": [
        {
          "text": "모우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "지칸",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이제 시간이 없어요",
      "toneTag": "존댓말",
      "situationTag": "시간 묻기",
      "nuanceNote": "서둘러야 할 때 쓰는 긴박한 한마디예요.",
      "acceptedTranscripts": [
        "もうじかんがないです",
        "もう時間がないです"
      ],
      "tokens": [
        {
          "jp": "もう",
          "readingKo": "모우",
          "meaningKo": "벌써/이미/이제",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "じかん",
          "readingKo": "지칸",
          "meaningKo": "시간",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ない",
          "readingKo": "나이",
          "meaningKo": "없다/안 ~해",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모우 지칸 가 나이 데즈",
        "모우 지칸 카 나이 데스",
        "모우 지칸 가 나이 테스"
      ],
      "distractorsMeaning": [
        "어제는 늦게 잤어요",
        "재밌는 영화였어요",
        "밤엔 조금 추워요"
      ],
      "id": "ext-r-247"
    },
    {
      "level": "intermediate",
      "jp": "まだ じかん が あります",
      "jpCompact": "まだじかんがあります",
      "readingKo": "마다 지칸 가 아리마스",
      "readingParts": [
        {
          "text": "마다",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "지칸",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아리마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "아직 시간 있어요",
      "toneTag": "존댓말",
      "situationTag": "시간 묻기",
      "nuanceNote": "여유 있게 커피 한잔 더 할 수 있을 때 써요.",
      "acceptedTranscripts": [
        "まだじかんがあります",
        "まだ時間があります"
      ],
      "tokens": [
        {
          "jp": "まだ",
          "readingKo": "마다",
          "meaningKo": "아직",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "じかん",
          "readingKo": "지칸",
          "meaningKo": "시간",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あります",
          "readingKo": "아리마스",
          "meaningKo": "있습니다",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "마다 지칸 가 아리마즈",
        "마타 지칸 가 아리마스",
        "마다 지칸 카 아리마스"
      ],
      "distractorsMeaning": [
        "요리하는 걸 좋아해요",
        "수고했어!",
        "먹고 갈게요"
      ],
      "id": "ext-r-248"
    },
    {
      "level": "advanced",
      "jp": "すこし おまち ください",
      "jpCompact": "すこしおまちください",
      "readingKo": "스코시 오마치 쿠다사이",
      "readingParts": [
        {
          "text": "스코시",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오마치",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "잠시만 기다려 주세요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "가게나 전화에서 정말 많이 듣는 정중한 표현이에요.",
      "acceptedTranscripts": [
        "すこしおまちください",
        "少しお待ちください"
      ],
      "tokens": [
        {
          "jp": "すこし",
          "readingKo": "스코시",
          "meaningKo": "조금/잠깐",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "おまち",
          "readingKo": "오마치",
          "meaningKo": "기다림",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "즈코시 오마치 쿠다사이",
        "스코시 오마치 쿠타사이",
        "스고시 오마치 쿠다사이"
      ],
      "distractorsMeaning": [
        "봉투 하나 주세요",
        "다음에서 내릴게요",
        "지금 갈게!"
      ],
      "id": "ext-r-249"
    },
    {
      "level": "advanced",
      "jp": "もう いちど おしえて ください",
      "jpCompact": "もういちどおしえてください",
      "readingKo": "모우 이치도 오시에테 쿠다사이",
      "readingParts": [
        {
          "text": "모우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이치도",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오시에테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "한 번 더 알려 주세요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "설명이 빠를 때 정중하게 다시 부탁하는 말이에요.",
      "acceptedTranscripts": [
        "もういちどおしえてください",
        "もう一度教えてください"
      ],
      "tokens": [
        {
          "jp": "もう",
          "readingKo": "모우",
          "meaningKo": "벌써/이미/이제",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いちど",
          "readingKo": "이치도",
          "meaningKo": "한 번",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "おしえて",
          "readingKo": "오시에테",
          "meaningKo": "알려줘",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모우 이치도 오시에테 쿠타사이",
        "모우 이치도 오시에데 쿠다사이",
        "모우 이치도 오지에테 쿠다사이"
      ],
      "distractorsMeaning": [
        "금방 나갈게요",
        "나 이제 잘게!",
        "또 연락할게!"
      ],
      "id": "ext-r-250"
    },
    {
      "level": "advanced",
      "jp": "ここ に かいて ください",
      "jpCompact": "ここにかいてください",
      "readingKo": "코코 니 카이테 쿠다사이",
      "readingParts": [
        {
          "text": "코코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카이테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "여기에 적어 주세요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "호텔 체크인이나 관공서에서 자주 듣는 말이에요.",
      "acceptedTranscripts": [
        "ここにかいてください",
        "ここに書いてください"
      ],
      "tokens": [
        {
          "jp": "ここ",
          "readingKo": "코코",
          "meaningKo": "여기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "かいて",
          "readingKo": "카이테",
          "meaningKo": "적어",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코코 니 카이테 쿠타사이",
        "코코 니 가이테 쿠다사이",
        "고코 니 카이테 쿠다사이"
      ],
      "distractorsMeaning": [
        "전혀 괜찮아!",
        "목말라!",
        "무서워요"
      ],
      "id": "ext-r-251"
    },
    {
      "level": "advanced",
      "jp": "ここ を みて ください",
      "jpCompact": "ここをみてください",
      "readingKo": "코코 오 미테 쿠다사이",
      "readingParts": [
        {
          "text": "코코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "미테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "여기 좀 봐주세요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "지도나 화면을 가리키며 쓸 수 있어요.",
      "acceptedTranscripts": [
        "ここをみてください",
        "ここを見てください"
      ],
      "tokens": [
        {
          "jp": "ここ",
          "readingKo": "코코",
          "meaningKo": "여기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "みて",
          "readingKo": "미테",
          "meaningKo": "봐",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코코 워 미테 쿠다사이",
        "코코 오 미테 쿠타사이",
        "고코 오 미테 쿠다사이"
      ],
      "distractorsMeaning": [
        "부럽네요",
        "알려 주세요",
        "늦어서 죄송해요"
      ],
      "id": "ext-r-252"
    },
    {
      "level": "advanced",
      "jp": "これ みても いい です か",
      "jpCompact": "これみてもいいですか",
      "readingKo": "코레 미테모 이이 데스 카",
      "readingParts": [
        {
          "text": "코레",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "미테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이거 봐도 돼요?",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "동사 て형 + も いい です か = \"~해도 돼요?\"",
      "acceptedTranscripts": [
        "これみてもいいですか",
        "これ見てもいいですか"
      ],
      "tokens": [
        {
          "jp": "これ",
          "readingKo": "코레",
          "meaningKo": "이거",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "みても",
          "readingKo": "미테모",
          "meaningKo": "봐도",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いい",
          "readingKo": "이이",
          "meaningKo": "좋다/괜찮다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코레 미테모 이이 데즈 카",
        "코레 미테모 이이 데스 가",
        "고레 미테모 이이 데스 카"
      ],
      "distractorsMeaning": [
        "잠깐 빌려주세요",
        "많이 추워졌네요",
        "부탁해!"
      ],
      "id": "ext-r-253"
    },
    {
      "level": "advanced",
      "jp": "ここ あけて も いい です か",
      "jpCompact": "ここあけてもいいですか",
      "readingKo": "코코 아케테 모 이이 데스 카",
      "readingParts": [
        {
          "text": "코코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아케테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "여기 열어도 돼요?",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "창문이나 문 열기 전에 배려하며 묻는 말이에요.",
      "acceptedTranscripts": [
        "ここあけてもいいですか",
        "ここ開けてもいいですか"
      ],
      "tokens": [
        {
          "jp": "ここ",
          "readingKo": "코코",
          "meaningKo": "여기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "あけて",
          "readingKo": "아케테",
          "meaningKo": "열어",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "も",
          "readingKo": "모",
          "meaningKo": "~도",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "いい",
          "readingKo": "이이",
          "meaningKo": "좋다/괜찮다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코코 아케테 모 이이 데즈 카",
        "코코 아케테 모 이이 데스 가",
        "고코 아케테 모 이이 데스 카"
      ],
      "distractorsMeaning": [
        "벚꽃이 폈어요",
        "추천 메뉴가 뭐예요?",
        "술은 안 마셔요"
      ],
      "id": "ext-r-254"
    },
    {
      "level": "advanced",
      "jp": "まど を しめて ください",
      "jpCompact": "まどをしめてください",
      "readingKo": "마도 오 시메테 쿠다사이",
      "readingParts": [
        {
          "text": "마도",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시메테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "창문 닫아 주세요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "에어컨 켜거나 추울 때 부탁하는 표현이에요.",
      "acceptedTranscripts": [
        "まどをしめてください",
        "窓を閉めてください"
      ],
      "tokens": [
        {
          "jp": "まど",
          "readingKo": "마도",
          "meaningKo": "창문",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "しめて",
          "readingKo": "시메테",
          "meaningKo": "닫아",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "마도 워 시메테 쿠다사이",
        "마도 오 시메테 쿠타사이",
        "마도 오 시메데 쿠다사이"
      ],
      "distractorsMeaning": [
        "하나 더 주세요",
        "따뜻한 물 주세요",
        "점심 먹었어요?"
      ],
      "id": "ext-r-255"
    },
    {
      "level": "advanced",
      "jp": "でんき を つけて ください",
      "jpCompact": "でんきをつけてください",
      "readingKo": "덴키 오 츠케테 쿠다사이",
      "readingParts": [
        {
          "text": "덴키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠케테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "불 좀 켜 주세요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "어두운 방에 들어갔을 때 바로 써요.",
      "acceptedTranscripts": [
        "でんきをつけてください",
        "電気をつけてください"
      ],
      "tokens": [
        {
          "jp": "でんき",
          "readingKo": "덴키",
          "meaningKo": "불/전기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "つけて",
          "readingKo": "츠케테",
          "meaningKo": "켜/조심해",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "덴키 워 츠케테 쿠다사이",
        "덴키 오 츠케테 쿠타사이",
        "덴키 오 츠케데 쿠다사이"
      ],
      "distractorsMeaning": [
        "맛있는 가게가 있어요",
        "전부 얼마예요?",
        "좀 비싸네요"
      ],
      "id": "ext-r-256"
    },
    {
      "level": "advanced",
      "jp": "でんき を けして ください",
      "jpCompact": "でんきをけしてください",
      "readingKo": "덴키 오 케시테 쿠다사이",
      "readingParts": [
        {
          "text": "덴키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "케시테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "불 좀 꺼 주세요",
      "toneTag": "존댓말",
      "situationTag": "밤 인사",
      "nuanceNote": "자기 전이나 외출 전에 쓰는 일상 표현이에요.",
      "acceptedTranscripts": [
        "でんきをけしてください",
        "電気を消してください"
      ],
      "tokens": [
        {
          "jp": "でんき",
          "readingKo": "덴키",
          "meaningKo": "불/전기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "けして",
          "readingKo": "케시테",
          "meaningKo": "꺼",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "덴키 워 케시테 쿠다사이",
        "덴키 오 케시테 쿠타사이",
        "덴키 오 케시데 쿠다사이"
      ],
      "distractorsMeaning": [
        "큰 사이즈도 있어요?",
        "이걸로 살게요",
        "저기요, 역이 어디예요?"
      ],
      "id": "ext-r-257"
    },
    {
      "level": "advanced",
      "jp": "かりても いい です か",
      "jpCompact": "かりてもいいですか",
      "readingKo": "카리테모 이이 데스 카",
      "readingParts": [
        {
          "text": "카리테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "빌려도 될까요?",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "정중하게 허락을 구할 때 자연스러운 문장이에요.",
      "acceptedTranscripts": [
        "かりてもいいですか",
        "借りてもいいですか"
      ],
      "tokens": [
        {
          "jp": "かりても",
          "readingKo": "카리테모",
          "meaningKo": "빌려도",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いい",
          "readingKo": "이이",
          "meaningKo": "좋다/괜찮다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "카리테모 이이 데즈 카",
        "가리테모 이이 데스 카",
        "카리데모 이이 데스 카"
      ],
      "distractorsMeaning": [
        "몇 시까지 영업해요?",
        "걸어서 얼마나 걸려요?",
        "지금 역에 있어요"
      ],
      "id": "ext-r-258"
    },
    {
      "level": "advanced",
      "jp": "ここ に おいても いい です か",
      "jpCompact": "ここにおいてもいいですか",
      "readingKo": "코코 니 오이테모 이이 데스 카",
      "readingParts": [
        {
          "text": "코코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오이테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "여기에 둬도 돼요?",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "짐이나 우산을 놓기 전에 물어보는 배려 표현이에요.",
      "acceptedTranscripts": [
        "ここにおいてもいいですか",
        "ここに置いてもいいですか"
      ],
      "tokens": [
        {
          "jp": "ここ",
          "readingKo": "코코",
          "meaningKo": "여기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "おいても",
          "readingKo": "오이테모",
          "meaningKo": "둬도",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いい",
          "readingKo": "이이",
          "meaningKo": "좋다/괜찮다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코코 니 오이테모 이이 데즈 카",
        "코코 니 오이테모 이이 데스 가",
        "고코 니 오이테모 이이 데스 카"
      ],
      "distractorsMeaning": [
        "역은 바로 저기예요",
        "지금 출발해서 가고 있어요",
        "도착하면 연락해 줘"
      ],
      "id": "ext-r-259"
    },
    {
      "level": "advanced",
      "jp": "わすれない で ください",
      "jpCompact": "わすれないでください",
      "readingKo": "와스레나이 데 쿠다사이",
      "readingParts": [
        {
          "text": "와스레나이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "잊지 마세요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "동사 ない형 + で ください = \"~하지 마세요\"",
      "acceptedTranscripts": [
        "わすれないでください",
        "忘れないでください"
      ],
      "tokens": [
        {
          "jp": "わすれない",
          "readingKo": "와스레나이",
          "meaningKo": "잊지 않는",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "와즈레나이 데 쿠다사이",
        "와스레나이 데 쿠타사이",
        "와스레나이 테 쿠다사이"
      ],
      "distractorsMeaning": [
        "집까지 바래다줄게요",
        "무리하지 마!",
        "이따가 전화할게!"
      ],
      "id": "ext-r-260"
    },
    {
      "level": "advanced",
      "jp": "むり しない で ください",
      "jpCompact": "むりしないでください",
      "readingKo": "무리 시나이 데 쿠다사이",
      "readingParts": [
        {
          "text": "무리",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시나이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "무리하지 마세요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "아프거나 바쁜 상대에게 건네는 따뜻한 인사예요.",
      "acceptedTranscripts": [
        "むりしないでください",
        "無理しないでください"
      ],
      "tokens": [
        {
          "jp": "むり",
          "readingKo": "무리",
          "meaningKo": "무리",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "しない",
          "readingKo": "시나이",
          "meaningKo": "하지 않는",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "무리 시나이 데 쿠타사이",
        "무리 시나이 테 쿠다사이",
        "무리 지나이 데 쿠다사이"
      ],
      "distractorsMeaning": [
        "저도 그렇게 생각해요",
        "정말 대단하시네요",
        "빨리 집에 가고 싶어요"
      ],
      "id": "ext-r-261"
    },
    {
      "level": "advanced",
      "jp": "あんしん して ください",
      "jpCompact": "あんしんしてください",
      "readingKo": "안신 시테 쿠다사이",
      "readingParts": [
        {
          "text": "안신",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "안심하세요 / 걱정 마세요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "불안해하는 상대를 달랠 때 믿음직한 말이에요.",
      "acceptedTranscripts": [
        "あんしんしてください",
        "安心してください"
      ],
      "tokens": [
        {
          "jp": "あんしん",
          "readingKo": "안신",
          "meaningKo": "안심",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "して",
          "readingKo": "시테",
          "meaningKo": "하고/해",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "안신 시테 쿠타사이",
        "안신 시데 쿠다사이",
        "안신 지테 쿠다사이"
      ],
      "distractorsMeaning": [
        "진짜 재밌다!",
        "일찍 자고 싶어요",
        "바다 보고 싶어요"
      ],
      "id": "ext-r-262"
    },
    {
      "level": "advanced",
      "jp": "わかりやすく おしえて ください",
      "jpCompact": "わかりやすくおしえてください",
      "readingKo": "와카리야스쿠 오시에테 쿠다사이",
      "readingParts": [
        {
          "text": "와카리야스쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오시에테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "쿠다사이",
          "isParticleHa": false
        }
      ],
      "meaningKo": "알기 쉽게 알려 주세요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "일본어 공부나 업무 설명 들을 때 유용해요.",
      "acceptedTranscripts": [
        "わかりやすくおしえてください",
        "分かりやすく教えてください"
      ],
      "tokens": [
        {
          "jp": "わかりやすく",
          "readingKo": "와카리야스쿠",
          "meaningKo": "이해하기 쉽게",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "おしえて",
          "readingKo": "오시에테",
          "meaningKo": "알려줘",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ください",
          "readingKo": "쿠다사이",
          "meaningKo": "주세요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "와카리야즈쿠 오시에테 쿠다사이",
        "와카리야스쿠 오시에테 쿠타사이",
        "와가리야스쿠 오시에테 쿠다사이"
      ],
      "distractorsMeaning": [
        "뭐 먹고 싶어요?",
        "일본에 살고 싶어요",
        "배가 아파요"
      ],
      "id": "ext-r-263"
    },
    {
      "level": "advanced",
      "jp": "どこ で おりれば いい です か",
      "jpCompact": "どこでおりればいいですか",
      "readingKo": "도코 데 오리레바 이이 데스 카",
      "readingParts": [
        {
          "text": "도코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오리레바",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "어디서 내리면 돼요?",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "버스나 지하철에서 목적지 찾을 때 필수 질문!",
      "acceptedTranscripts": [
        "どこでおりればいいですか",
        "どこで降りればいいですか"
      ],
      "tokens": [
        {
          "jp": "どこ",
          "readingKo": "도코",
          "meaningKo": "어디",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "おりれば",
          "readingKo": "오리레바",
          "meaningKo": "내리면",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いい",
          "readingKo": "이이",
          "meaningKo": "좋다/괜찮다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "도코 데 오리레바 이이 데즈 카",
        "도코 데 오리레바 이이 데스 가",
        "도고 데 오리레바 이이 데스 카"
      ],
      "distractorsMeaning": [
        "정말 피곤해요 / 지쳤어요",
        "언제가 좋으세요?",
        "이제 시간이 없어요"
      ],
      "id": "ext-r-264"
    },
    {
      "level": "advanced",
      "jp": "ばんごはん なに たべたい です か",
      "jpCompact": "ばんごはんなにたべたいですか",
      "readingKo": "반고한 나니 타베타이 데스 카",
      "readingParts": [
        {
          "text": "반고한",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타베타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "저녁에 뭐 먹고 싶어요?",
      "toneTag": "존댓말",
      "situationTag": "밥 약속",
      "nuanceNote": "퇴근 전이나 저녁 약속 잡을 때 자주 써요.",
      "acceptedTranscripts": [
        "ばんごはんなにたべたいですか",
        "晩ご飯何食べたいですか"
      ],
      "tokens": [
        {
          "jp": "ばんごはん",
          "readingKo": "반고한",
          "meaningKo": "저녁밥",
          "pos": "명사",
          "particleNote": "단어 속 は는 \"하\"로 발음"
        },
        {
          "jp": "なに",
          "readingKo": "나니",
          "meaningKo": "뭐/무엇",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "たべたい",
          "readingKo": "타베타이",
          "meaningKo": "먹고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "반고한 나니 타베타이 데즈 카",
        "반고한 나니 다베타이 데스 카",
        "반고한 나니 타베타이 데스 가"
      ],
      "distractorsMeaning": [
        "어제 뭐 했어요?",
        "잠시만 기다려 주세요",
        "여기 열어도 돼요?"
      ],
      "id": "ext-r-265"
    },
    {
      "level": "advanced",
      "jp": "いま は なにも したくない です",
      "jpCompact": "いまはなにもしたくないです",
      "readingKo": "이마 와 나니모 시타쿠나이 데스",
      "readingParts": [
        {
          "text": "이마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나니모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시타쿠나이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "지금은 아무것도 하기 싫어요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "완전 지친 날 솔직하게 쓰는 100% 리얼 표현!",
      "acceptedTranscripts": [
        "いまはなにもしたくないです",
        "今は何もしたくないです"
      ],
      "tokens": [
        {
          "jp": "いま",
          "readingKo": "이마",
          "meaningKo": "지금",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "なにも",
          "readingKo": "나니모",
          "meaningKo": "아무것도",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "したくない",
          "readingKo": "시타쿠나이",
          "meaningKo": "하기 싫어",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이마 하 나니모 시타쿠나이 데스",
        "이마 와 나니모 시타쿠나이 데즈",
        "이마 와 나니모 시다쿠나이 데스"
      ],
      "distractorsMeaning": [
        "여기에 적어 주세요",
        "불 좀 켜 주세요",
        "무리하지 마세요"
      ],
      "id": "ext-r-266"
    },
    {
      "level": "advanced",
      "jp": "そと に でたくない です",
      "jpCompact": "そとにでたくないです",
      "readingKo": "소토 니 데타쿠나이 데스",
      "readingParts": [
        {
          "text": "소토",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데타쿠나이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "밖에 나가기 싫어요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "날씨 안 좋거나 집에서 푹 쉬고 싶은 날 딱이에요.",
      "acceptedTranscripts": [
        "そとにでたくないです",
        "外に出たくないです"
      ],
      "tokens": [
        {
          "jp": "そと",
          "readingKo": "소토",
          "meaningKo": "밖",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "でたくない",
          "readingKo": "데타쿠나이",
          "meaningKo": "나가기 싫어",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "소토 니 데타쿠나이 데즈",
        "소토 니 데다쿠나이 데스",
        "소토 니 테타쿠나이 데스"
      ],
      "distractorsMeaning": [
        "빌려도 될까요?",
        "알기 쉽게 알려 주세요",
        "아직 돌아가기 싫어요"
      ],
      "id": "ext-r-267"
    },
    {
      "level": "advanced",
      "jp": "まだ かえりたくない です",
      "jpCompact": "まだかえりたくないです",
      "readingKo": "마다 카에리타쿠나이 데스",
      "readingParts": [
        {
          "text": "마다",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카에리타쿠나이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "아직 돌아가기 싫어요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "여행이나 즐거운 모임이 끝나갈 때 자주 써요.",
      "acceptedTranscripts": [
        "まだかえりたくないです",
        "まだ帰りたくないです"
      ],
      "tokens": [
        {
          "jp": "まだ",
          "readingKo": "마다",
          "meaningKo": "아직",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "かえりたくない",
          "readingKo": "카에리타쿠나이",
          "meaningKo": "돌아가기 싫어",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "마다 카에리타쿠나이 데즈",
        "마다 카에리다쿠나이 데스",
        "마다 가에리타쿠나이 데스"
      ],
      "distractorsMeaning": [
        "저녁에 뭐 먹고 싶어요?",
        "바다 근처에 살고 싶어요",
        "뜻을 모르겠어요"
      ],
      "id": "ext-r-268"
    },
    {
      "level": "advanced",
      "jp": "ひとり で いたい です",
      "jpCompact": "ひとりでいたいです",
      "readingKo": "히토리 데 이타이 데스",
      "readingParts": [
        {
          "text": "히토리",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "혼자 있고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "조용히 생각 정리하고 싶을 때 쓰는 표현이에요.",
      "acceptedTranscripts": [
        "ひとりでいたいです",
        "一人でいたいです"
      ],
      "tokens": [
        {
          "jp": "ひとり",
          "readingKo": "히토리",
          "meaningKo": "혼자/한 명",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "いたい",
          "readingKo": "이타이",
          "meaningKo": "있고 싶다/아프다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "히토리 데 이타이 데즈",
        "히토리 데 이다이 데스",
        "히토리 테 이타이 데스"
      ],
      "distractorsMeaning": [
        "일본어를 배우고 있어요",
        "다시 한번 여쭤봐도 될까요?",
        "어디에서 일하세요?"
      ],
      "id": "ext-r-269"
    },
    {
      "level": "advanced",
      "jp": "うみ の ちかく に すみたい です",
      "jpCompact": "うみのちかくにすみたいです",
      "readingKo": "우미 노 치카쿠 니 스미타이 데스",
      "readingParts": [
        {
          "text": "우미",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "치카쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스미타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "바다 근처에 살고 싶어요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "희망형 〜たい를 장소와 묶은 멋진 문장이에요.",
      "acceptedTranscripts": [
        "うみのちかくにすみたいです",
        "海の近くに住みたいです"
      ],
      "tokens": [
        {
          "jp": "うみ",
          "readingKo": "우미",
          "meaningKo": "바다",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ちかく",
          "readingKo": "치카쿠",
          "meaningKo": "근처",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すみたい",
          "readingKo": "스미타이",
          "meaningKo": "살고 싶다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "우미 노 치카쿠 니 즈미타이 데스",
        "우미 노 치카쿠 니 스미다이 데스",
        "우미 노 치가쿠 니 스미타이 데스"
      ],
      "distractorsMeaning": [
        "일본 음식을 좋아해요",
        "정말 즐거운 시간이었어요",
        "오늘 아침엔 일찍 일어났어요"
      ],
      "id": "ext-r-270"
    },
    {
      "level": "advanced",
      "jp": "かんこく から きました",
      "jpCompact": "かんこくからきました",
      "readingKo": "칸코쿠 카라 키마시타",
      "readingParts": [
        {
          "text": "칸코쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카라",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "키마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "한국에서 왔어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "일본 여행이나 첫 만남 자기소개 1순위 문장!",
      "acceptedTranscripts": [
        "かんこくからきました",
        "韓国から来ました"
      ],
      "tokens": [
        {
          "jp": "かんこく",
          "readingKo": "칸코쿠",
          "meaningKo": "한국",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "から",
          "readingKo": "카라",
          "meaningKo": "~부터/~에서",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "きました",
          "readingKo": "키마시타",
          "meaningKo": "왔어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "칸코쿠 카라 키마시다",
        "칸코쿠 가라 키마시타",
        "칸고쿠 카라 키마시타"
      ],
      "distractorsMeaning": [
        "머리가 좀 아파요",
        "안경을 찾고 있어요",
        "하늘이 엄청 예쁘네요"
      ],
      "id": "ext-r-271"
    },
    {
      "level": "advanced",
      "jp": "にほんご を まなんで います",
      "jpCompact": "にほんごをまなんでいます",
      "readingKo": "니혼고 오 마난데 이마스",
      "readingParts": [
        {
          "text": "니혼고",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "마난데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "일본어를 배우고 있어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "지금도 꾸준히 공부 중이라는 진행형 표현이에요.",
      "acceptedTranscripts": [
        "にほんごをまなんでいます",
        "日本語を学んでいます"
      ],
      "tokens": [
        {
          "jp": "にほんご",
          "readingKo": "니혼고",
          "meaningKo": "일본어",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "まなんで",
          "readingKo": "마난데",
          "meaningKo": "배우고",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "います",
          "readingKo": "이마스",
          "meaningKo": "있습니다/있어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "니혼고 워 마난데 이마스",
        "니혼고 오 마난데 이마즈",
        "니혼코 오 마난데 이마스"
      ],
      "distractorsMeaning": [
        "재밌는 영화였어요",
        "밤엔 조금 추워요",
        "이거 하나 주세요"
      ],
      "id": "ext-r-272"
    },
    {
      "level": "advanced",
      "jp": "まだ すこし だけ はなせます",
      "jpCompact": "まだすこしだけはなせます",
      "readingKo": "마다 스코시 다케 하나세마스",
      "readingParts": [
        {
          "text": "마다",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스코시",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "다케",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "하나세마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "아직 조금밖에 못 해요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "일본어 실력을 겸손하게 말할 때 쓰기 좋아요.",
      "acceptedTranscripts": [
        "まだすこしだけはなせます",
        "まだ少しだけ話せます"
      ],
      "tokens": [
        {
          "jp": "まだ",
          "readingKo": "마다",
          "meaningKo": "아직",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "すこし",
          "readingKo": "스코시",
          "meaningKo": "조금/잠깐",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "だけ",
          "readingKo": "다케",
          "meaningKo": "~만/~뿐",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "はなせます",
          "readingKo": "하나세마스",
          "meaningKo": "말할 수 있어요",
          "pos": "표현",
          "particleNote": "단어 속 は는 \"하\"로 발음"
        }
      ],
      "distractorsReading": [
        "마다 즈코시 다케 하나세마스",
        "마타 스코시 다케 하나세마스",
        "마다 스고시 다케 하나세마스"
      ],
      "distractorsMeaning": [
        "수고했어!",
        "먹고 갈게요",
        "지금 외출해요"
      ],
      "id": "ext-r-273"
    },
    {
      "level": "advanced",
      "jp": "これ は にほんご で どう いいます か",
      "jpCompact": "これはにほんごでどういいますか",
      "readingKo": "코레 와 니혼고 데 도우 이이마스 카",
      "readingParts": [
        {
          "text": "코레",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니혼고",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "도우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이이마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이건 일본어로 뭐라고 해요?",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "일본어 공부할 때 가장 많이 쓰는 치트키 질문!",
      "acceptedTranscripts": [
        "これはにほんごでどういいますか",
        "これは日本語でどう言いますか"
      ],
      "tokens": [
        {
          "jp": "これ",
          "readingKo": "코레",
          "meaningKo": "이거",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "にほんご",
          "readingKo": "니혼고",
          "meaningKo": "일본어",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "どう",
          "readingKo": "도우",
          "meaningKo": "어때",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いいます",
          "readingKo": "이이마스",
          "meaningKo": "말해요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "코레 하 니혼고 데 도우 이이마스 카",
        "코레 와 니혼고 데 도우 이이마즈 카",
        "코레 와 니혼고 데 도우 이이마스 가"
      ],
      "distractorsMeaning": [
        "다음에서 내릴게요",
        "지금 갈게!",
        "거짓말이지? / 설마!"
      ],
      "id": "ext-r-274"
    },
    {
      "level": "advanced",
      "jp": "いみ が わかりません",
      "jpCompact": "いみがわかりません",
      "readingKo": "이미 가 와카리마센",
      "readingParts": [
        {
          "text": "이미",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와카리마센",
          "isParticleHa": false
        }
      ],
      "meaningKo": "뜻을 모르겠어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "모르는 단어가 나왔을 때 솔직하게 묻는 말이에요.",
      "acceptedTranscripts": [
        "いみがわかりません",
        "意味が分かりません"
      ],
      "tokens": [
        {
          "jp": "いみ",
          "readingKo": "이미",
          "meaningKo": "뜻/의미",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "わかりません",
          "readingKo": "와카리마센",
          "meaningKo": "모르겠어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "이미 가 와가리마센",
        "에미 가 와카리마센",
        "이미 가 와카리마센 데스"
      ],
      "distractorsMeaning": [
        "나 이제 잘게!",
        "또 연락할게!",
        "그립네요"
      ],
      "id": "ext-r-275"
    },
    {
      "level": "advanced",
      "jp": "よく きこえません",
      "jpCompact": "よくきこえません",
      "readingKo": "요쿠 키코에마센",
      "readingParts": [
        {
          "text": "요쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "키코에마센",
          "isParticleHa": false
        }
      ],
      "meaningKo": "잘 안 들려요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "전화 통화나 시끄러운 곳에서 꼭 쓰는 표현이에요.",
      "acceptedTranscripts": [
        "よくきこえません",
        "よく聞こえません"
      ],
      "tokens": [
        {
          "jp": "よく",
          "readingKo": "요쿠",
          "meaningKo": "잘/자주",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "きこえません",
          "readingKo": "키코에마센",
          "meaningKo": "잘 안 들려요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "요쿠 키고에마센",
        "요쿠 기코에마센",
        "요구 키코에마센"
      ],
      "distractorsMeaning": [
        "목말라!",
        "무서워요",
        "벌써 끝났어요?"
      ],
      "id": "ext-r-276"
    },
    {
      "level": "advanced",
      "jp": "もう いちど きいても いい です か",
      "jpCompact": "もういちどきいてもいいですか",
      "readingKo": "모우 이치도 키이테모 이이 데스 카",
      "readingParts": [
        {
          "text": "모우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이치도",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "키이테모",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "다시 한번 여쭤봐도 될까요?",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "못 들었을 때 정중하게 되묻는 표현이에요.",
      "acceptedTranscripts": [
        "もういちどきいてもいいですか",
        "もう一度聞いてもいいですか"
      ],
      "tokens": [
        {
          "jp": "もう",
          "readingKo": "모우",
          "meaningKo": "벌써/이미/이제",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いちど",
          "readingKo": "이치도",
          "meaningKo": "한 번",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "きいても",
          "readingKo": "키이테모",
          "meaningKo": "여쭤봐도/물어봐도",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いい",
          "readingKo": "이이",
          "meaningKo": "좋다/괜찮다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모우 이치도 키이테모 이이 데즈 카",
        "모우 이치도 키이테모 이이 데스 가",
        "모우 이치도 키이데모 이이 데스 카"
      ],
      "distractorsMeaning": [
        "알려 주세요",
        "늦어서 죄송해요",
        "내일 시간 있어요"
      ],
      "id": "ext-r-277"
    },
    {
      "level": "advanced",
      "jp": "にほん は はじめて です",
      "jpCompact": "にほんははじめてです",
      "readingKo": "니혼 와 하지메테 데스",
      "readingParts": [
        {
          "text": "니혼",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "하지메테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "일본은 처음이에요",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "첫 여행이나 유학 왔을 때 꼭 쓰는 자기소개예요.",
      "acceptedTranscripts": [
        "にほんははじめてです",
        "日本は初めてです"
      ],
      "tokens": [
        {
          "jp": "にほん",
          "readingKo": "니혼",
          "meaningKo": "일본",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "はじめて",
          "readingKo": "하지메테",
          "meaningKo": "처음",
          "pos": "명사",
          "particleNote": "단어 속 は는 \"하\"로 발음"
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "니혼 하 하지메테 데스",
        "니혼 와 하지메테 데즈",
        "니혼 와 하지메데 데스"
      ],
      "distractorsMeaning": [
        "많이 추워졌네요",
        "부탁해!",
        "매운 건 못 먹어요"
      ],
      "id": "ext-r-278"
    },
    {
      "level": "advanced",
      "jp": "にほん の たべもの が すき です",
      "jpCompact": "にほんのたべものがすきです",
      "readingKo": "니혼 노 타베모노 가 스키 데스",
      "readingParts": [
        {
          "text": "니혼",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타베모노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "일본 음식을 좋아해요",
      "toneTag": "존댓말",
      "situationTag": "식당/주문",
      "nuanceNote": "취향 얘기하며 대화를 이어가기 좋은 문장이에요.",
      "acceptedTranscripts": [
        "にほんのたべものがすきです",
        "日本の食べ物が好きです"
      ],
      "tokens": [
        {
          "jp": "にほん",
          "readingKo": "니혼",
          "meaningKo": "일본",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "たべもの",
          "readingKo": "타베모노",
          "meaningKo": "음식",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すき",
          "readingKo": "스키",
          "meaningKo": "좋아함",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "니혼 노 타베모노 가 즈키 데스",
        "니혼 노 다베모노 가 스키 데스",
        "니혼 노 타베모노 카 스키 데스"
      ],
      "distractorsMeaning": [
        "추천 메뉴가 뭐예요?",
        "술은 안 마셔요",
        "여기 맛이 좋아요"
      ],
      "id": "ext-r-279"
    },
    {
      "level": "advanced",
      "jp": "やすみ の ひ は なに を します か",
      "jpCompact": "やすみのひはなにをしますか",
      "readingKo": "야스미 노 히 와 나니 오 시마스 카",
      "readingParts": [
        {
          "text": "야스미",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "히",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "시마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "쉬는 날엔 뭐 하세요?",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "스몰토크로 친해질 때 가장 많이 하는 질문이에요.",
      "acceptedTranscripts": [
        "やすみのひはなにをしますか",
        "休みの日は何をしますか"
      ],
      "tokens": [
        {
          "jp": "やすみ",
          "readingKo": "야스미",
          "meaningKo": "쉬는 날/휴일",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "ひ",
          "readingKo": "히",
          "meaningKo": "날",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "なに",
          "readingKo": "나니",
          "meaningKo": "뭐/무엇",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "します",
          "readingKo": "시마스",
          "meaningKo": "합니다/할게요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "야스미 노 히 하 나니 오 시마스 카",
        "야스미 노 히 와 나니 워 시마스 카",
        "야즈미 노 히 와 나니 오 시마스 카"
      ],
      "distractorsMeaning": [
        "따뜻한 물 주세요",
        "점심 먹었어요?",
        "작은 사이즈도 있어요?"
      ],
      "id": "ext-r-280"
    },
    {
      "level": "advanced",
      "jp": "どこ に すんで います か",
      "jpCompact": "どこにすんでいますか",
      "readingKo": "도코 니 슨데 이마스 카",
      "readingParts": [
        {
          "text": "도코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "슨데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "어디에 사세요?",
      "toneTag": "존댓말",
      "situationTag": "장소/이동",
      "nuanceNote": "처음 친해진 사람과 대화할 때 자주 나와요.",
      "acceptedTranscripts": [
        "どこにすんでいますか",
        "どこに住んでいますか"
      ],
      "tokens": [
        {
          "jp": "どこ",
          "readingKo": "도코",
          "meaningKo": "어디",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すんで",
          "readingKo": "슨데",
          "meaningKo": "살고",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "います",
          "readingKo": "이마스",
          "meaningKo": "있습니다/있어요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "도코 니 슨데 이마즈 카",
        "도코 니 슨데 이마스 가",
        "도고 니 슨데 이마스 카"
      ],
      "distractorsMeaning": [
        "전부 얼마예요?",
        "좀 비싸네요",
        "기념품을 사고 싶어요"
      ],
      "id": "ext-r-281"
    },
    {
      "level": "advanced",
      "jp": "どこ で はたらいて います か",
      "jpCompact": "どこではたらいていますか",
      "readingKo": "도코 데 하타라이테 이마스 카",
      "readingParts": [
        {
          "text": "도코",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "하타라이테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이마스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "카",
          "isParticleHa": false
        }
      ],
      "meaningKo": "어디에서 일하세요?",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "직장이나 근무지를 자연스럽게 묻는 표현이에요.",
      "acceptedTranscripts": [
        "どこではたらいていますか",
        "どこで働いていますか"
      ],
      "tokens": [
        {
          "jp": "どこ",
          "readingKo": "도코",
          "meaningKo": "어디",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "で",
          "readingKo": "데",
          "meaningKo": "~에서/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "はたらいて",
          "readingKo": "하타라이테",
          "meaningKo": "일하고",
          "pos": "표현",
          "particleNote": "단어 속 は는 \"하\"로 발음"
        },
        {
          "jp": "います",
          "readingKo": "이마스",
          "meaningKo": "있습니다/있어요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "か",
          "readingKo": "카",
          "meaningKo": "(의문)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "도코 데 하타라이테 이마즈 카",
        "도코 데 하다라이테 이마스 카",
        "도코 데 하타라이테 이마스 가"
      ],
      "distractorsMeaning": [
        "이걸로 살게요",
        "저기요, 역이 어디예요?",
        "지하철 타요"
      ],
      "id": "ext-r-282"
    },
    {
      "level": "advanced",
      "jp": "また あえる と いい です ね",
      "jpCompact": "またあえるといいですね",
      "readingKo": "마타 아에루 토 이이 데스 네",
      "readingParts": [
        {
          "text": "마타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아에루",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "토",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네",
          "isParticleHa": false
        }
      ],
      "meaningKo": "또 만날 수 있으면 좋겠네요",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "여행 친구나 지인과 헤어질 때 여운 남기는 한마디!",
      "acceptedTranscripts": [
        "またあえるといいですね",
        "また会えるといいですね"
      ],
      "tokens": [
        {
          "jp": "また",
          "readingKo": "마타",
          "meaningKo": "또",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "あえる",
          "readingKo": "아에루",
          "meaningKo": "만날 수 있다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "と",
          "readingKo": "토",
          "meaningKo": "~랑/~와",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "いい",
          "readingKo": "이이",
          "meaningKo": "좋다/괜찮다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "ね",
          "readingKo": "네",
          "meaningKo": "~네/~죠 (공감)",
          "pos": "조사",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "마타 아에루 토 이이 데즈 네",
        "마다 아에루 토 이이 데스 네",
        "마타 아에루 토 이이 테스 네"
      ],
      "distractorsMeaning": [
        "걸어서 얼마나 걸려요?",
        "지금 역에 있어요",
        "지금 뭐 해?"
      ],
      "id": "ext-r-283"
    },
    {
      "level": "advanced",
      "jp": "ほんとう に たのしい じかん でした",
      "jpCompact": "ほんとうにたのしいじかんでした",
      "readingKo": "혼토우 니 타노시이 지칸 데시타",
      "readingParts": [
        {
          "text": "혼토우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "타노시이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "지칸",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "정말 즐거운 시간이었어요",
      "toneTag": "존댓말",
      "situationTag": "감정/반응",
      "nuanceNote": "모임이나 여행 마치고 감사 인사할 때 딱이에요.",
      "acceptedTranscripts": [
        "ほんとうにたのしいじかんでした",
        "本当に楽しい時間でした"
      ],
      "tokens": [
        {
          "jp": "ほんとう",
          "readingKo": "혼토우",
          "meaningKo": "정말",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "たのしい",
          "readingKo": "타노시이",
          "meaningKo": "즐겁다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "じかん",
          "readingKo": "지칸",
          "meaningKo": "시간",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "でした",
          "readingKo": "데시타",
          "meaningKo": "~였어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "혼토우 니 다노시이 지칸 데시타",
        "혼토우 니 타노시이 지칸 테시타",
        "혼토우 니 타노지이 지칸 데시타"
      ],
      "distractorsMeaning": [
        "지금 출발해서 가고 있어요",
        "도착하면 연락해 줘",
        "아하, 알겠어요"
      ],
      "id": "ext-r-284"
    },
    {
      "level": "advanced",
      "jp": "もう げんき に なりました",
      "jpCompact": "もうげんきになりました",
      "readingKo": "모우 겐키 니 나리마시타",
      "readingParts": [
        {
          "text": "모우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "겐키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나리마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "이제 다 나았어요 / 괜찮아졌어요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "아팠던 뒤 회복했다고 안부 전할 때 써요.",
      "acceptedTranscripts": [
        "もうげんきになりました",
        "もう元気になりました"
      ],
      "tokens": [
        {
          "jp": "もう",
          "readingKo": "모우",
          "meaningKo": "벌써/이미/이제",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "げんき",
          "readingKo": "겐키",
          "meaningKo": "건강/활기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "なりました",
          "readingKo": "나리마시타",
          "meaningKo": "됐어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "모우 겐키 니 나리마시다",
        "모우 겐키 니 나리마지타",
        "모우 겐기 니 나리마시타"
      ],
      "distractorsMeaning": [
        "무리하지 마!",
        "이따가 전화할게!",
        "일본에 가고 싶어요"
      ],
      "id": "ext-r-285"
    },
    {
      "level": "advanced",
      "jp": "あたま が すこし いたい です",
      "jpCompact": "あたまがすこしいたいです",
      "readingKo": "아타마 가 스코시 이타이 데스",
      "readingParts": [
        {
          "text": "아타마",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스코시",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "머리가 좀 아파요",
      "toneTag": "존댓말",
      "situationTag": "건강/배려",
      "nuanceNote": "컨디션 안 좋을 때 가볍게 알리는 말이에요.",
      "acceptedTranscripts": [
        "あたまがすこしいたいです",
        "頭が少し痛いです"
      ],
      "tokens": [
        {
          "jp": "あたま",
          "readingKo": "아타마",
          "meaningKo": "머리",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すこし",
          "readingKo": "스코시",
          "meaningKo": "조금/잠깐",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "いたい",
          "readingKo": "이타이",
          "meaningKo": "있고 싶다/아프다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "아타마 가 즈코시 이타이 데스",
        "아다마 가 스코시 이타이 데스",
        "아타마 카 스코시 이타이 데스"
      ],
      "distractorsMeaning": [
        "정말 대단하시네요",
        "빨리 집에 가고 싶어요",
        "어디 가고 싶어요?"
      ],
      "id": "ext-r-286"
    },
    {
      "level": "advanced",
      "jp": "つぎ の やすみ に あいます",
      "jpCompact": "つぎのやすみにあいます",
      "readingKo": "츠기 노 야스미 니 아이마스",
      "readingParts": [
        {
          "text": "츠기",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "야스미",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "아이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "다음 휴일에 만나요",
      "toneTag": "존댓말",
      "situationTag": "밥 약속",
      "nuanceNote": "일정 잡고 마무리할 때 자주 써요.",
      "acceptedTranscripts": [
        "つぎのやすみにあいます",
        "次の休みに会います"
      ],
      "tokens": [
        {
          "jp": "つぎ",
          "readingKo": "츠기",
          "meaningKo": "다음",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "やすみ",
          "readingKo": "야스미",
          "meaningKo": "쉬는 날/휴일",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "あいます",
          "readingKo": "아이마스",
          "meaningKo": "만나요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "츠기 노 야즈미 니 아이마스",
        "츠키 노 야스미 니 아이마스",
        "츠기 노 야스미 니 아에마스"
      ],
      "distractorsMeaning": [
        "일찍 자고 싶어요",
        "바다 보고 싶어요",
        "감기에 걸렸어요"
      ],
      "id": "ext-r-287"
    },
    {
      "level": "advanced",
      "jp": "きのう は おそく ねました",
      "jpCompact": "きのうはおそくねました",
      "readingKo": "키노우 와 오소쿠 네마시타",
      "readingParts": [
        {
          "text": "키노우",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오소쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "네마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "어제는 늦게 잤어요",
      "toneTag": "존댓말",
      "situationTag": "밤 인사",
      "nuanceNote": "아침에 피곤한 이유 말할 때 딱 맞아요.",
      "acceptedTranscripts": [
        "きのうはおそくねました",
        "昨日は遅く寝ました"
      ],
      "tokens": [
        {
          "jp": "きのう",
          "readingKo": "키노우",
          "meaningKo": "어제",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "おそく",
          "readingKo": "오소쿠",
          "meaningKo": "늦게",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "ねました",
          "readingKo": "네마시타",
          "meaningKo": "잤어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "키노우 하 오소쿠 네마시타",
        "키노우 와 오소쿠 네마시다",
        "키노우 와 오소쿠 네마지타"
      ],
      "distractorsMeaning": [
        "일본에 살고 싶어요",
        "배가 아파요",
        "내일 뭐 해요?"
      ],
      "id": "ext-r-288"
    },
    {
      "level": "advanced",
      "jp": "けさ は はやく おきました",
      "jpCompact": "けさははやくおきました",
      "readingKo": "케사 와 하야쿠 오키마시타",
      "readingParts": [
        {
          "text": "케사",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "하야쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오키마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "오늘 아침엔 일찍 일어났어요",
      "toneTag": "존댓말",
      "situationTag": "안부",
      "nuanceNote": "けさ(오늘 아침)는 일상에서 정말 많이 쓰는 단어예요.",
      "acceptedTranscripts": [
        "けさははやくおきました",
        "今朝は早く起きました"
      ],
      "tokens": [
        {
          "jp": "けさ",
          "readingKo": "케사",
          "meaningKo": "오늘 아침",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "はやく",
          "readingKo": "하야쿠",
          "meaningKo": "빨리/일찍",
          "pos": "표현",
          "particleNote": "단어 속 は는 \"하\"로 발음"
        },
        {
          "jp": "おきました",
          "readingKo": "오키마시타",
          "meaningKo": "일어났어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "케사 하 하야쿠 오키마시타",
        "케사 와 하야쿠 오키마시다",
        "케사 와 하야쿠 오키마지타"
      ],
      "distractorsMeaning": [
        "언제가 좋으세요?",
        "이제 시간이 없어요",
        "여기 좀 봐주세요"
      ],
      "id": "ext-r-289"
    },
    {
      "level": "advanced",
      "jp": "でんわ に でません",
      "jpCompact": "でんわにでません",
      "readingKo": "덴와 니 데마센",
      "readingParts": [
        {
          "text": "덴와",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "니",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데마센",
          "isParticleHa": false
        }
      ],
      "meaningKo": "전화를 안 받아요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "전화 받다는 일본어로 \"でんわ に でる\"라고 해요.",
      "acceptedTranscripts": [
        "でんわにでません",
        "電話に出ません"
      ],
      "tokens": [
        {
          "jp": "でんわ",
          "readingKo": "덴와",
          "meaningKo": "전화",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "に",
          "readingKo": "니",
          "meaningKo": "~에/~로",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "でません",
          "readingKo": "데마센",
          "meaningKo": "안 받아요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "덴와 니 테마센",
        "덴와 니 데마센 데스",
        "덴와니데마센"
      ],
      "distractorsMeaning": [
        "잠시만 기다려 주세요",
        "여기 열어도 돼요?",
        "여기에 둬도 돼요?"
      ],
      "id": "ext-r-290"
    },
    {
      "level": "advanced",
      "jp": "めがね を さがして います",
      "jpCompact": "めがねをさがしています",
      "readingKo": "메가네 오 사가시테 이마스",
      "readingParts": [
        {
          "text": "메가네",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "사가시테",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "이마스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "안경을 찾고 있어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "물건 잃어버렸을 때 〜を さがして います 패턴!",
      "acceptedTranscripts": [
        "めがねをさがしています",
        "眼鏡を探しています"
      ],
      "tokens": [
        {
          "jp": "めがね",
          "readingKo": "메가네",
          "meaningKo": "안경",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "さがして",
          "readingKo": "사가시테",
          "meaningKo": "찾고",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "います",
          "readingKo": "이마스",
          "meaningKo": "있습니다/있어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "메가네 워 사가시테 이마스",
        "메가네 오 사가시테 이마즈",
        "메카네 오 사가시테 이마스"
      ],
      "distractorsMeaning": [
        "불 좀 켜 주세요",
        "무리하지 마세요",
        "지금은 아무것도 하기 싫어요"
      ],
      "id": "ext-r-291"
    },
    {
      "level": "advanced",
      "jp": "かぎ を なくしました",
      "jpCompact": "かぎをなくしました",
      "readingKo": "카기 오 나쿠시마시타",
      "readingParts": [
        {
          "text": "카기",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "나쿠시마시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "열쇠를 잃어버렸어요",
      "toneTag": "존댓말",
      "situationTag": "일상 대화",
      "nuanceNote": "なくす(잃어버리다)의 과거형으로 자주 써요.",
      "acceptedTranscripts": [
        "かぎをなくしました",
        "鍵をなくしました"
      ],
      "tokens": [
        {
          "jp": "かぎ",
          "readingKo": "카기",
          "meaningKo": "열쇠",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "なくしました",
          "readingKo": "나쿠시마시타",
          "meaningKo": "잃어버렸어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "카기 워 나쿠시마시타",
        "카기 오 나쿠시마시다",
        "가기 오 나쿠시마시타"
      ],
      "distractorsMeaning": [
        "알기 쉽게 알려 주세요",
        "아직 돌아가기 싫어요",
        "아직 조금밖에 못 해요"
      ],
      "id": "ext-r-292"
    },
    {
      "level": "advanced",
      "jp": "おもしろい えいが でした",
      "jpCompact": "おもしろいえいがでした",
      "readingKo": "오모시로이 에이가 데시타",
      "readingParts": [
        {
          "text": "오모시로이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "에이가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데시타",
          "isParticleHa": false
        }
      ],
      "meaningKo": "재밌는 영화였어요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "영화 보고 나와서 소감 나눌 때 쓰는 말이에요.",
      "acceptedTranscripts": [
        "おもしろいえいがでした",
        "面白い映画でした"
      ],
      "tokens": [
        {
          "jp": "おもしろい",
          "readingKo": "오모시로이",
          "meaningKo": "재미있다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "えいが",
          "readingKo": "에이가",
          "meaningKo": "영화",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "でした",
          "readingKo": "데시타",
          "meaningKo": "~였어요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "오모시로이 에이가 데시다",
        "오모시로이 에이카 데시타",
        "오모시로이 에이가 테시타"
      ],
      "distractorsMeaning": [
        "바다 근처에 살고 싶어요",
        "뜻을 모르겠어요",
        "쉬는 날엔 뭐 하세요?"
      ],
      "id": "ext-r-293"
    },
    {
      "level": "advanced",
      "jp": "うた を きく の が すき です",
      "jpCompact": "うたをきくのがすきです",
      "readingKo": "우타 오 키쿠 노 가 스키 데스",
      "readingParts": [
        {
          "text": "우타",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "키쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "노래 듣는 걸 좋아해요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "취미 소개할 때 〜の が すき です 만능 공식!",
      "acceptedTranscripts": [
        "うたをきくのがすきです",
        "歌を聴くのが好きです"
      ],
      "tokens": [
        {
          "jp": "うた",
          "readingKo": "우타",
          "meaningKo": "노래",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "きく",
          "readingKo": "키쿠",
          "meaningKo": "듣다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すき",
          "readingKo": "스키",
          "meaningKo": "좋아함",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "우타 워 키쿠 노 가 스키 데스",
        "우타 오 키쿠 노 가 즈키 데스",
        "우다 오 키쿠 노 가 스키 데스"
      ],
      "distractorsMeaning": [
        "다시 한번 여쭤봐도 될까요?",
        "어디에서 일하세요?",
        "다음 휴일에 만나요"
      ],
      "id": "ext-r-294"
    },
    {
      "level": "advanced",
      "jp": "ごはん を つくる の が すき です",
      "jpCompact": "ごはんをつくるのがすきです",
      "readingKo": "고한 오 츠쿠루 노 가 스키 데스",
      "readingParts": [
        {
          "text": "고한",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "오",
          "isParticleHa": true,
          "label": "조사 を→오"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠쿠루",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "노",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스키",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "요리하는 걸 좋아해요",
      "toneTag": "존댓말",
      "situationTag": "취미/여가",
      "nuanceNote": "자신의 취미를 자연스럽게 말하는 표현이에요.",
      "acceptedTranscripts": [
        "ごはんをつくるのがすきです",
        "ご飯を作るのが好きです"
      ],
      "tokens": [
        {
          "jp": "ごはん",
          "readingKo": "고한",
          "meaningKo": "밥/식사",
          "pos": "명사",
          "particleNote": "단어 속 は는 \"하\"로 발음"
        },
        {
          "jp": "を",
          "readingKo": "오",
          "meaningKo": "~을/를",
          "pos": "조사",
          "particleNote": "조사 を는 \"오\"로 발음"
        },
        {
          "jp": "つくる",
          "readingKo": "츠쿠루",
          "meaningKo": "만들다",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "の",
          "readingKo": "노",
          "meaningKo": "~의/~거",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すき",
          "readingKo": "스키",
          "meaningKo": "좋아함",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "고한 워 츠쿠루 노 가 스키 데스",
        "고한 오 츠쿠루 노 가 즈키 데스",
        "고한 오 츠쿠루 노 카 스키 데스"
      ],
      "distractorsMeaning": [
        "정말 즐거운 시간이었어요",
        "오늘 아침엔 일찍 일어났어요",
        "노래 듣는 걸 좋아해요"
      ],
      "id": "ext-r-295"
    },
    {
      "level": "advanced",
      "jp": "そら が すごく きれい です",
      "jpCompact": "そらがすごくきれいです",
      "readingKo": "소라 가 스고쿠 키레이 데스",
      "readingParts": [
        {
          "text": "소라",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스고쿠",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "키레이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "하늘이 엄청 예쁘네요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "맑은 날 하늘 올려다보며 건네는 한마디예요.",
      "acceptedTranscripts": [
        "そらがすごくきれいです",
        "空がすごく綺麗です"
      ],
      "tokens": [
        {
          "jp": "そら",
          "readingKo": "소라",
          "meaningKo": "하늘",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "すごく",
          "readingKo": "스고쿠",
          "meaningKo": "엄청/진짜",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "きれい",
          "readingKo": "키레이",
          "meaningKo": "예쁘다/깨끗하다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "소라 가 즈고쿠 키레이 데스",
        "소라 카 스고쿠 키레이 데스",
        "소라 가 스코쿠 키레이 데스"
      ],
      "distractorsMeaning": [
        "안경을 찾고 있어요",
        "봉투는 괜찮아요",
        "여기서 내릴게요"
      ],
      "id": "ext-r-296"
    },
    {
      "level": "advanced",
      "jp": "かぜ が つめたい です",
      "jpCompact": "かぜがつめたいです",
      "readingKo": "카제 가 츠메타이 데스",
      "readingParts": [
        {
          "text": "카제",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "가",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "츠메타이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "바람이 차갑네요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "가을·겨울 저녁에 자주 쓰는 날씨 표현이에요.",
      "acceptedTranscripts": [
        "かぜがつめたいです",
        "風が冷たいです"
      ],
      "tokens": [
        {
          "jp": "かぜ",
          "readingKo": "카제",
          "meaningKo": "바람/감기",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "が",
          "readingKo": "가",
          "meaningKo": "~이/가",
          "pos": "조사",
          "particleNote": ""
        },
        {
          "jp": "つめたい",
          "readingKo": "츠메타이",
          "meaningKo": "차갑다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "카제 가 츠메타이 데즈",
        "카제 가 츠메다이 데스",
        "가제 가 츠메타이 데스"
      ],
      "distractorsMeaning": [
        "밤엔 조금 추워요",
        "이거 하나 주세요",
        "이제 곧 도착해요"
      ],
      "id": "ext-r-297"
    },
    {
      "level": "advanced",
      "jp": "よる は すこし さむい です",
      "jpCompact": "よるはすこしさむいです",
      "readingKo": "요루 와 스코시 사무이 데스",
      "readingParts": [
        {
          "text": "요루",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "와",
          "isParticleHa": true,
          "label": "조사 は→와"
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "스코시",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "사무이",
          "isParticleHa": false
        },
        {
          "text": " ",
          "isParticleHa": false
        },
        {
          "text": "데스",
          "isParticleHa": false
        }
      ],
      "meaningKo": "밤엔 조금 추워요",
      "toneTag": "존댓말",
      "situationTag": "날씨/계절",
      "nuanceNote": "일교차 큰 날 겉옷 챙기라고 말할 때 좋아요.",
      "acceptedTranscripts": [
        "よるはすこしさむいです",
        "夜は少し寒いです"
      ],
      "tokens": [
        {
          "jp": "よる",
          "readingKo": "요루",
          "meaningKo": "밤",
          "pos": "명사",
          "particleNote": ""
        },
        {
          "jp": "は",
          "readingKo": "와",
          "meaningKo": "~은/는",
          "pos": "조사",
          "particleNote": "조사 は는 \"와\"로 발음"
        },
        {
          "jp": "すこし",
          "readingKo": "스코시",
          "meaningKo": "조금/잠깐",
          "pos": "표현",
          "particleNote": ""
        },
        {
          "jp": "さむい",
          "readingKo": "사무이",
          "meaningKo": "춥다",
          "pos": "형용사",
          "particleNote": ""
        },
        {
          "jp": "です",
          "readingKo": "데스",
          "meaningKo": "~입니다/~예요",
          "pos": "표현",
          "particleNote": ""
        }
      ],
      "distractorsReading": [
        "요루 하 스코시 사무이 데스",
        "요루 와 즈코시 사무이 데스",
        "요루 와 스고시 사무이 데스"
      ],
      "distractorsMeaning": [
        "먹고 갈게요",
        "지금 외출해요",
        "미안, 깜빡했어!"
      ],
      "id": "ext-r-298"
    },
  ];

  const exported = {
    CORPUS_33,
    CORPUS_UNLOCKABLE,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.corpus = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
