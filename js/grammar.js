(function (root) {
  'use strict';

  const GRAMMAR_LESSONS = [
    // ==================== 기본 33자 전용 7강 ====================
    {
      id: 'gram-01',
      title: '조사 は(와) vs 단어 속 は(하)',
      badge: '기본 33자 · 필수',
      formula: '[주제] + は(와) + [설명]',
      summary: 'は는 평소 단어 안에서는 "하"로 읽지만, 문장의 주제를 꺼내는 조사로 쓰이면 "와"로 읽어요. 바로 앞 명사를 "~은/는"으로 묶어주는 핵심 뼈대입니다.',
      tip: 'はは は(하하 와)처럼 한 문장 안에 "하"와 "와"가 나란히 나오는 경우가 아주 많아요. 혼자 띄어쓰기된 は는 거의 항상 "와"입니다!',
      requiredExtraChars: [],
      quizKeywords: ['は ', 'こんばんは', 'はは'],
      examples: [
        { jp: 'これ は なん です か', readingKo: '코레 와 난 데스 카', meaningKo: '이것은 무엇입니까?', highlight: 'は→와' },
        { jp: 'はは は いま おみせ に います', readingKo: '하하 와 이마 오미세 니 이마스', meaningKo: '어머니는 지금 가게에 계세요', highlight: 'はは(하하) / は(와)' },
        { jp: 'いま は ひま です', readingKo: '이마 와 히마 데스', meaningKo: '지금은 한가해요', highlight: 'は→와' },
        { jp: 'こんばんは', readingKo: '콘반와', meaningKo: '안녕하세요 (저녁 인사)', highlight: '끝 は→와' },
      ],
    },
    {
      id: 'gram-02',
      title: '방향 조사 へ(에) vs 단어 속 へ(헤)',
      badge: '기본 33자 · 필수',
      formula: '[장소] + へ(에) + いく',
      summary: 'へ도 단어 안에서는 "헤"로 읽지만, 이동 방향을 나타내는 조사(~쪽으로/~에)로 쓰이면 "에"로 읽어요.',
      tip: '장소 뒤에 へ가 오고 뒤에 いく(가다) 같은 이동 동사가 이어지면 망설이지 말고 "에"로 발음하세요!',
      requiredExtraChars: [],
      quizKeywords: [' へ '],
      examples: [
        { jp: 'にほん へ いく', readingKo: '니혼 에 이쿠', meaningKo: '일본에 가다', highlight: 'へ→에' },
        { jp: 'おみせ へ いく', readingKo: '오미세 에 이쿠', meaningKo: '가게에 가다', highlight: 'へ→에' },
        { jp: 'へや は すずしい です', readingKo: '헤야 와 스즈시이 데스', meaningKo: '방은 시원해요', highlight: 'へや(헤야)' },
        { jp: 'にほんじん と にほん へ いく', readingKo: '니혼진 토 니혼 에 이쿠', meaningKo: '일본인 친구와 일본에 가요', highlight: 'へ→에' },
      ],
    },
    {
      id: 'gram-03',
      title: '정중형 ~です & 질문 ~ですか',
      badge: '기본 33자 · 필수',
      formula: '[명사/형용사] + です(입니다) / ですか(입니까?)',
      summary: '문장 끝에 です만 붙이면 자연스러운 존댓말이 되고, 그 뒤에 か만 붙이면 바로 질문이 돼요. 한국어 "입니다/입니까?"와 어순이 똑같아 쉬워요!',
      tip: '일본어 문장 끝 か는 물음표(?) 역할까지 겸해요. 말끝을 살짝 올리면 더 자연스럽게 들려요.',
      requiredExtraChars: [],
      quizKeywords: ['です', 'か'],
      examples: [
        { jp: 'これ は やすい です か', readingKo: '코레 와 야스이 데스 카', meaningKo: '이것은 저렴합니까?', highlight: 'ですか' },
        { jp: 'いま なんじ です か', readingKo: '이마 난지 데스 카', meaningKo: '지금 몇 시입니까?', highlight: 'なんじ ですか' },
        { jp: 'すずしい です', readingKo: '스즈시이 데스', meaningKo: '시원합니다', highlight: 'です' },
        { jp: 'おいしい です か', readingKo: '오이시이 데스 카', meaningKo: '맛있습니까?', highlight: 'ですか' },
      ],
    },
    {
      id: 'gram-04',
      title: '주문·결정 만능 패턴 ~に します',
      badge: '기본 33자 · 실전',
      formula: '[선택할 것] + に します (~로 할게요)',
      summary: '식당·카페에서 메뉴를 고르거나 친구와 약속을 결정할 때 일본인이 매일 쓰는 만능 표현이에요. "~으로 정할게요/할게요"라는 뜻입니다.',
      tip: '메뉴판을 가리키며 "これ に します(이걸로 할게요)" 한마디면 여행지 주문이 정말 쉬워집니다!',
      requiredExtraChars: [],
      quizKeywords: ['に します', 'に しよう'],
      examples: [
        { jp: 'これ に します', readingKo: '코레 니 시마스', meaningKo: '이것으로 할게요', highlight: 'に します' },
        { jp: 'おすし に します', readingKo: '오스시 니 시마스', meaningKo: '초밥으로 할게요', highlight: 'に します' },
        { jp: 'ごはん に します', readingKo: '고한 니 시마스', meaningKo: '밥으로 할게요', highlight: 'に します' },
        { jp: 'おみせ に します', readingKo: '오미세 니 시마스', meaningKo: '가게로 정할게요', highlight: 'に します' },
      ],
    },
    {
      id: 'gram-05',
      title: '연결 조사 も(~도) · と(~랑) · で(함께)',
      badge: '기본 33자 · 확장',
      formula: 'A も(~도) / A と B(A랑 B) / みんな で(다 같이)',
      summary: '짧은 문장 두 개를 이어주는 3총사 조사예요. も는 "도", と는 "와/과/랑", で는 "함께/수단/장소"를 나타내요.',
      tip: 'は 자리에 も를 그대로 바꾸면 "~은"이 "~도"로 바뀌어요. (これ は → これ も)',
      requiredExtraChars: [],
      quizKeywords: [' も ', ' と ', ' で '],
      examples: [
        { jp: 'これ も おいしい です', readingKo: '코레 모 오이시이 데스', meaningKo: '이것도 맛있어요', highlight: 'も(~도)' },
        { jp: 'はは と おみせ へ いく', readingKo: '하하 토 오미세 에 이쿠', meaningKo: '엄마랑 가게에 가요', highlight: 'と(~랑)' },
        { jp: 'みんな で ごはん に します', readingKo: '민나 데 고한 니 시마스', meaningKo: '다 같이 밥으로 할게요', highlight: 'で(함께)' },
        { jp: 'おみせ で ごはん に します', readingKo: '오미세 데 고한 니 시마스', meaningKo: '가게에서 밥으로 할게요', highlight: 'で(장소)' },
      ],
    },
    {
      id: 'gram-06',
      title: '존재와 부정 います / いません / ない',
      badge: '기본 33자 · 필수',
      formula: '[장소] + に います(있어요) / に いません(없어요)',
      summary: '사람이나 동물이 어디에 "있다/없다"고 말할 때는 います / いません을 써요. 시간이나 돈 같은 사물이 없을 때는 ない(없다)를 씁니다.',
      tip: '존재하는 장소 뒤에는 반드시 に가 붙어요. "いま へや に います(지금 방에 있어요)"를 통째로 익혀보세요!',
      requiredExtraChars: [],
      quizKeywords: ['います', 'いません', 'ない'],
      examples: [
        { jp: 'いま へや に います', readingKo: '이마 헤야 니 이마스', meaningKo: '지금 방에 있어요', highlight: 'に います' },
        { jp: 'いま おみせ に いません', readingKo: '이마 오미세 니 이마센', meaningKo: '지금 가게에 없어요', highlight: 'に いません' },
        { jp: 'じかん は ない です', readingKo: '지칸 와 나이 데스', meaningKo: '시간은 없어요', highlight: 'ない です' },
        { jp: 'いま ひま は ない です', readingKo: '이마 히마 와 나이 데스', meaningKo: '지금은 한가한 시간이 없어요', highlight: 'ない です' },
      ],
    },
    {
      id: 'gram-07',
      title: '반말(だ · な · ぜ) vs 존댓말(です)',
      badge: '기본 33자 · 뉘앙스',
      formula: '[친한 사이] だ / な / ぜ  ↔  [정중] です / ます',
      summary: '친구·친한 형 사이에서는 です 대신 だ를 쓰거나 감탄의 な, 살짝 힘 있는 말투인 ぜ를 붙여 친근함을 표현해요.',
      tip: '형용사 뒤에는 だ를 붙이지 않고 그대로 말해요. "すごい!"는 자연스럽지만 "すごい だ"는 어색해요.',
      requiredExtraChars: [],
      quizKeywords: [' だ', ' な', ' ぜ'],
      examples: [
        { jp: 'いま ひま だ', readingKo: '이마 히마 다', meaningKo: '지금 한가해', highlight: 'だ(반말)' },
        { jp: 'ほんと だ', readingKo: '혼토 다', meaningKo: '진짜네 / 정말이야', highlight: 'だ(반말)' },
        { jp: 'すごい な', readingKo: '스고이 나', meaningKo: '대단하네 / 굉장하다', highlight: 'な(감탄)' },
        { jp: 'いい ぜ', readingKo: '이이 제', meaningKo: '좋아! / 괜찮지!', highlight: 'ぜ(친근)' },
      ],
    },

    // ==================== 해금 보너스 3강 ====================
    {
      id: 'gram-08',
      title: '목적어 조사 を(오) — "~을/를"',
      badge: '해금 보너스',
      formula: '[명사] + を(오) + [동사]',
      summary: '동작의 대상(~을/를)을 표시하는 조사 を는 항상 "오"로 발음해요. 이 조사를 알면 "밥을 먹다", "물을 마시다" 같은 핵심 행동 문장이 전부 열립니다!',
      tip: '발음은 あ행의 お와 같지만, 목적격 조사로 쓸 때만 반드시 を 글자로 표기해요.',
      requiredExtraChars: ['を', 'た', 'の', 'む', 'る'],
      quizKeywords: [' を '],
      examples: [
        { jp: 'ごはん を たべる', readingKo: '고한 오 타베루', meaningKo: '밥을 먹다', highlight: 'を→오' },
        { jp: 'おすし を たべる', readingKo: '오스시 오 타베루', meaningKo: '초밥을 먹다', highlight: 'を→오' },
        { jp: 'おみず を のむ', readingKo: '오미즈 오 노무', meaningKo: '물을 마시다', highlight: 'を→오' },
        { jp: 'しごと を する', readingKo: '시고토 오 스루', meaningKo: '일을 하다', highlight: 'を→오' },
      ],
    },
    {
      id: 'gram-09',
      title: '말끝 뉘앙스 ね(공감) · よ(알려줌)',
      badge: '해금 보너스',
      formula: '[문장] + ね(~네요/그렇죠?) / よ(~예요/알려줄게요)',
      summary: '일본어 회화가 진짜 자연스러워지는 비결은 말끝 조사예요. ね는 상대와 공감·확인할 때, よ는 새로운 정보나 확신을 전할 때 붙여요.',
      tip: '"おいしい ね(맛있네~)"는 같이 공감, "おいしい よ(맛있어!)"는 추천하며 알려주는 느낌이에요.',
      requiredExtraChars: ['ね', 'よ'],
      quizKeywords: [' ね', ' よ'],
      examples: [
        { jp: 'おいしい ね', readingKo: '오이시이 네', meaningKo: '맛있네 / 맛있죠?', highlight: 'ね(공감)' },
        { jp: 'すごい よ', readingKo: '스고이 요', meaningKo: '대단해! / 굉장해요!', highlight: 'よ(강조)' },
        { jp: 'これ は やすい ね', readingKo: '코레 와 야스이 네', meaningKo: '이건 싸네요 / 저렴하네', highlight: 'ね(공감)' },
        { jp: 'いま ひま だ よ', readingKo: '이마 히마 다 요', meaningKo: '지금 한가해!', highlight: 'よ(알려줌)' },
      ],
    },
    {
      id: 'gram-10',
      title: '주격 が(좋아함/대상) & 소유 の("~의")',
      badge: '해금 보너스',
      formula: '[좋아하는 것] + が すき です / [주인] + の + [물건]',
      summary: 'すき(좋아하다) 앞에는 を가 아니라 が를 써요. 그리고 の는 한국어 "~의"와 똑같이 소유나 소속을 나타냅니다.',
      tip: '한국인 학습자가 가장 자주 실수하는 포인트! "스시를 좋아해요"는 を가 아니라 "おすし が すき です"예요.',
      requiredExtraChars: ['が', 'の', 'き'],
      quizKeywords: [' が ', ' の '],
      examples: [
        { jp: 'おすし が すき です', readingKo: '오스시 가 스키 데스', meaningKo: '초밥을 좋아해요', highlight: 'が すき' },
        { jp: 'にほんご が すき です', readingKo: '니혼고 가 스키 데스', meaningKo: '일본어를 좋아해요', highlight: 'が すき' },
        { jp: 'これ は せんせい の ほん です', readingKo: '코레 와 센세이 노 혼 데스', meaningKo: '이것은 선생님의 책이에요', highlight: 'の(~의)' },
        { jp: 'これ は はは の かばん です', readingKo: '코레 와 하하 노 카반 데스', meaningKo: '이것은 엄마의 가방이에요', highlight: 'の(~의)' },
      ],
    },
  ];

  // ==================== 실전 미니 회화 6편 (전부 기본 33자 엄격!) ====================
  const DIALOGUES = [
    {
      id: 'dlg-01',
      title: '식당에서 주문하기',
      situation: '식당/주문',
      tone: '존댓말',
      lines: [
        {
          speaker: 'A',
          role: '손님',
          jp: 'すみません これ は なん です か',
          readingKo: '스미마센 코레 와 난 데스 카',
          meaningKo: '저기요, 이것은 무엇입니까?',
          acceptedTranscripts: ['すみませんこれはなんですか', 'すみませんこれは何ですか'],
        },
        {
          speaker: 'B',
          role: '점원',
          jp: 'おすし です おいしい です',
          readingKo: '오스시 데스 오이시이 데스',
          meaningKo: '초밥입니다. 맛있어요.',
          acceptedTranscripts: ['おすしですおいしいです', 'お寿司です美味しいです'],
        },
        {
          speaker: 'A',
          role: '손님',
          jp: 'おすし に します',
          readingKo: '오스시 니 시마스',
          meaningKo: '초밥으로 할게요.',
          acceptedTranscripts: ['おすしにします', 'お寿司にします'],
        },
        {
          speaker: 'B',
          role: '점원',
          jp: 'はい いま します',
          readingKo: '하이 이마 시마스',
          meaningKo: '네, 지금 준비할게요.',
          acceptedTranscripts: ['はいいまします', 'はい今します'],
        },
      ],
    },
    {
      id: 'dlg-02',
      title: '저녁 인사 & 밥 약속',
      situation: '밥 약속',
      tone: '친한 사이',
      lines: [
        {
          speaker: 'A',
          role: '친구',
          jp: 'こんばんは いま ひま です か',
          readingKo: '콘반와 이마 히마 데스 카',
          meaningKo: '안녕하세요, 지금 한가해요?',
          acceptedTranscripts: ['こんばんはひまですか', '今晩は今暇ですか'],
        },
        {
          speaker: 'B',
          role: '나',
          jp: 'はい いま ひま です',
          readingKo: '하이 이마 히마 데스',
          meaningKo: '네, 지금 한가해요.',
          acceptedTranscripts: ['はいいまひまです', 'はい今暇です'],
        },
        {
          speaker: 'A',
          role: '친구',
          jp: 'みんな で ごはん に します か',
          readingKo: '민나 데 고한 니 시마스 카',
          meaningKo: '다 같이 밥으로 할까요?',
          acceptedTranscripts: ['みんなでごはんにしますか', 'みんなでご飯にしますか'],
        },
        {
          speaker: 'B',
          role: '나',
          jp: 'いい です ごはん に します',
          readingKo: '이이 데스 고한 니 시마스',
          meaningKo: '좋아요, 밥으로 할게요.',
          acceptedTranscripts: ['いいですごはんにします', 'いいですご飯にします'],
        },
      ],
    },
    {
      id: 'dlg-03',
      title: '가게에서 물건 고르기',
      situation: '쇼핑',
      tone: '존댓말',
      lines: [
        {
          speaker: 'A',
          role: '손님',
          jp: 'すみません これ は やすい です か',
          readingKo: '스미마센 코레 와 야스이 데스 카',
          meaningKo: '저기요, 이것은 저렴합니까?',
          acceptedTranscripts: ['すみませんこれはやすいですか', 'すみませんこれは安いですか'],
        },
        {
          speaker: 'B',
          role: '점원',
          jp: 'はい やすい です',
          readingKo: '하이 야스이 데스',
          meaningKo: '네, 저렴합니다.',
          acceptedTranscripts: ['はいやすいです', 'はい安いです'],
        },
        {
          speaker: 'A',
          role: '손님',
          jp: 'これ も いい です か',
          readingKo: '코레 모 이이 데스 카',
          meaningKo: '이것도 괜찮나요?',
          acceptedTranscripts: ['これもいいですか'],
        },
        {
          speaker: 'B',
          role: '점원',
          jp: 'はい これ に します か',
          readingKo: '하이 코레 니 시마스 카',
          meaningKo: '네, 이것으로 하시겠어요?',
          acceptedTranscripts: ['はいこれにしますか'],
        },
      ],
    },
    {
      id: 'dlg-04',
      title: '감기 걸린 친구 안부 챙기기',
      situation: '건강/배려',
      tone: '존댓말·배려',
      lines: [
        {
          speaker: 'A',
          role: '친구',
          jp: 'いま へや に います か',
          readingKo: '이마 헤야 니 이마스 카',
          meaningKo: '지금 방에 있나요?',
          acceptedTranscripts: ['いまへやにいますか', '今部屋にいますか'],
        },
        {
          speaker: 'B',
          role: '나',
          jp: 'はい へや は すずしい です',
          readingKo: '하이 헤야 와 스즈시이 데스',
          meaningKo: '네, 방은 시원해요.',
          acceptedTranscripts: ['はいへやはすずしいです', 'はい部屋は涼しいです'],
        },
        {
          speaker: 'A',
          role: '친구',
          jp: 'はい おだいじに',
          readingKo: '하이 오다이지니',
          meaningKo: '네, 몸조리 잘하세요.',
          acceptedTranscripts: ['はいおだいじに', 'はいお大事に'],
        },
        {
          speaker: 'B',
          role: '나',
          jp: 'はい おやすみ',
          readingKo: '하이 오야스미',
          meaningKo: '응, 잘 자.',
          acceptedTranscripts: ['はいおやすみ', 'はいお休み'],
        },
      ],
    },
    {
      id: 'dlg-05',
      title: '집에서 가족과 외출 이야기',
      situation: '일상 대화',
      tone: '중립/공통',
      lines: [
        {
          speaker: 'A',
          role: '가족',
          jp: 'はは は いま おみせ に います か',
          readingKo: '하하 와 이마 오미세 니 이마스 카',
          meaningKo: '엄마는 지금 가게에 계신가요?',
          acceptedTranscripts: ['はははいまおみせにいますか', '母は今お店にいますか'],
        },
        {
          speaker: 'B',
          role: '나',
          jp: 'いま おみせ に いません',
          readingKo: '이마 오미세 니 이마센',
          meaningKo: '지금 가게에 안 계세요.',
          acceptedTranscripts: ['いまおみせにいません', '今お店にいません'],
        },
        {
          speaker: 'A',
          role: '가족',
          jp: 'いま にほん へ いく',
          readingKo: '이마 니혼 에 이쿠',
          meaningKo: '지금 일본에 가요?',
          acceptedTranscripts: ['いまにほんへいく', '今日本へ行く'],
        },
        {
          speaker: 'B',
          role: '나',
          jp: 'はい はは と にほん へ いく',
          readingKo: '하이 하하 토 니혼 에 이쿠',
          meaningKo: '네, 엄마랑 일본에 가요.',
          acceptedTranscripts: ['はいははとにほんへいく', 'はい母と日本へ行く'],
        },
      ],
    },
    {
      id: 'dlg-06',
      title: '밤 인사와 시간 확인하기',
      situation: '밤 인사',
      tone: '반말/친한 형·친구',
      lines: [
        {
          speaker: 'A',
          role: '친구',
          jp: 'いま なんじ です か',
          readingKo: '이마 난지 데스 카',
          meaningKo: '지금 몇 시예요?',
          acceptedTranscripts: ['いまなんじですか', '今何時ですか'],
        },
        {
          speaker: 'B',
          role: '나',
          jp: 'じかん は ない です',
          readingKo: '지칸 와 나이 데스',
          meaningKo: '시간이 없어요.',
          acceptedTranscripts: ['じかんはないです', '時間はないです'],
        },
        {
          speaker: 'A',
          role: '친구',
          jp: 'ほんと だ おやすみ',
          readingKo: '혼토 다 오야스미',
          meaningKo: '진짜네. 잘 자.',
          acceptedTranscripts: ['ほんとだおやすみ', '本当だおやすみ'],
        },
        {
          speaker: 'B',
          role: '나',
          jp: 'おやすみ ばいばい',
          readingKo: '오야스미 바이바이',
          meaningKo: '잘 자, 바이바이.',
          acceptedTranscripts: ['おやすみばいばい', 'お休みバイバイ'],
        },
      ],
    },
  ];

  function getGrammarLessonsWithStatus(activeCharset) {
    const allowed = activeCharset instanceof Set ? activeCharset : null;
    return GRAMMAR_LESSONS.map((lesson) => {
      const req = Array.isArray(lesson.requiredExtraChars) ? lesson.requiredExtraChars : [];
      const missingChars = allowed ? req.filter((ch) => !allowed.has(ch)) : [];
      return Object.assign({}, lesson, {
        isUnlocked: missingChars.length === 0,
        missingChars,
      });
    });
  }

  const exported = {
    GRAMMAR_LESSONS,
    DIALOGUES,
    getGrammarLessonsWithStatus,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.grammar = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
