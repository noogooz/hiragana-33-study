(function (root) {
  'use strict';

  const FORM_LABELS = {
    dict: { short: '기본형', usage: '반말 · 현재', label: '기본형 (반말 · 현재)', hint: '~하다 / ~해 (사전형)' },
    masu: { short: '〜ます', usage: '존댓말 · 현재', label: '존댓말 현재형 (~ます)', hint: '~해요 (질문: +か)' },
    nai: { short: '〜ない', usage: '반말 · 부정', label: '반말 부정형 (~ない)', hint: '안 ~해 / ~하지 않아' },
    ta: { short: '〜た', usage: '반말 · 과거', label: '반말 과거형 (~た)', hint: '~했어 / ~했다' },
    masu_past: { short: '〜ました', usage: '존댓말 · 과거', label: '존댓말 과거형 (~ました)', hint: '~했어요 (질문: +か)' },
    te: { short: '〜て', usage: '부탁 · 연결', label: '연결·부탁형 (~て)', hint: '~해 줘 / ~하고' },
    tai: { short: '〜たい', usage: '희망 · 반말 현재', label: '희망 반말 현재 (~たい)', hint: '~하고 싶어' },
    tai_polite: { short: '〜たい です', usage: '희망 · 존댓말 현재', label: '희망 존댓말 현재 (~たい です)', hint: '~하고 싶어요' },
    tai_neg: { short: '〜たくない', usage: '희망 · 반말 부정', label: '희망 반말 부정 (~たくない)', hint: '~하고 싶지 않아' },
    tai_neg_polite: { short: '〜たくない です', usage: '희망 · 존댓말 부정', label: '희망 존댓말 부정 (~たくない です)', hint: '~하고 싶지 않아요' },
    tai_past: { short: '〜たかった', usage: '희망 · 반말 과거', label: '희망 반말 과거 (~たかった)', hint: '~하고 싶었어' },
    tai_past_polite: { short: '〜たかった です', usage: '희망 · 존댓말 과거', label: '희망 존댓말 과거 (~たかった です)', hint: '~하고 싶었어요' },
    tai_past_neg: { short: '〜たくなかった', usage: '희망 · 반말 과거부정', label: '희망 반말 과거부정 (~たくなかった)', hint: '~하고 싶지 않았어' },
    tai_past_neg_polite: { short: '〜たくなかった です', usage: '희망 · 존댓말 과거부정', label: '희망 존댓말 과거부정 (~たくなかった です)', hint: '~하고 싶지 않았어요' },
    tai_q: { short: '〜たい？', usage: '희망 · 반말 질문', label: '희망 반말 질문 (~たい？)', hint: '~하고 싶어? (끝 올리기)' },
    tai_q_polite: { short: '〜たい です か', usage: '희망 · 존댓말 질문', label: '희망 존댓말 질문 (~たい です か)', hint: '~하고 싶어요?' },
  };

  const QUIZ_FORM_KEYS = ['masu', 'nai', 'ta', 'masu_past', 'te'];
  const DESIRE_FORM_KEYS = [
    'tai',
    'tai_polite',
    'tai_neg',
    'tai_neg_polite',
    'tai_past',
    'tai_past_polite',
    'tai_past_neg',
    'tai_past_neg_polite',
    'tai_q',
    'tai_q_polite',
  ];
  const DESIRE_QUIZ_FORM_KEYS = [
    'tai',
    'tai_polite',
    'tai_neg',
    'tai_neg_polite',
    'tai_past',
    'tai_past_polite',
    'tai_past_neg',
    'tai_q_polite',
  ];
  const NON_VOLITIONAL_IDS = new Set([
    'verb-15', 'verb-44', 'verb-45', 'verb-63', 'verb-66',
    'verb-69', 'verb-70', 'verb-71', 'verb-72', 'verb-83', 'verb-88',
  ]);

  function isDesireFormKey(key) {
    return DESIRE_FORM_KEYS.includes(key);
  }

  const VERBS = [
    // ==================== 1그룹 일반 (16개) ====================
    {
      id: 'verb-01',
      group: 1,
      isException: false,
      meaning: '만나다',
      kanji: { dict: '会う', masu: '会います', nai: '会わない', ta: '会った', masu_past: '会いました', te: '会って' },
      ruleNote: '어미 う → い(ます) / わ(ない, 주의!) / った(た)',
      forms: {
        dict: { hiragana: 'あう', reading: '아우' },
        masu: { hiragana: 'あいます', reading: '아이마스' },
        nai: { hiragana: 'あわない', reading: '아와나이' },
        ta: { hiragana: 'あった', reading: '앗타' },
        masu_past: { hiragana: 'あいました', reading: '아이마시타' },
        te: { hiragana: 'あって', reading: '앗테' },
      },
      example: {
        jp_hiragana: 'あした ともだち と あう よ',
        jp_kanji: '明日 友達 と 会う よ',
        reading: '아시타 토모다치 토 아우 요',
        kr_natural: '내일 친구 만나러 가!',
      },
    },
    {
      id: 'verb-02',
      group: 1,
      isException: false,
      meaning: '사다',
      kanji: { dict: '買う', masu: '買います', nai: '買わない', ta: '買った', masu_past: '買いました', te: '買って' },
      ruleNote: '어미 う → い(ます) / わ(ない, 주의!) / った(た)',
      forms: {
        dict: { hiragana: 'かう', reading: '카우' },
        masu: { hiragana: 'かいます', reading: '카이마스' },
        nai: { hiragana: 'かわない', reading: '카와나이' },
        ta: { hiragana: 'かった', reading: '캇타' },
        masu_past: { hiragana: 'かいました', reading: '카이마시타' },
        te: { hiragana: 'かって', reading: '캇테' },
      },
      example: {
        jp_hiragana: 'おみせ で おかし を かった よ',
        jp_kanji: 'お店 で お菓子 を 買った よ',
        reading: '오미세 데 오카시 오 캇타 요',
        kr_natural: '가게에서 과자 사 왔어!',
      },
    },
    {
      id: 'verb-03',
      group: 1,
      isException: false,
      meaning: '쓰다 / 사용하다',
      kanji: { dict: '使う', masu: '使います', nai: '使わない', ta: '使った', masu_past: '使いました', te: '使って' },
      ruleNote: '어미 う → い(ます) / わ(ない, 주의!) / った(た)',
      forms: {
        dict: { hiragana: 'つかう', reading: '츠카우' },
        masu: { hiragana: 'つかいます', reading: '츠카이마스' },
        nai: { hiragana: 'つかわない', reading: '츠카와나이' },
        ta: { hiragana: 'つかった', reading: '츠캇타' },
        masu_past: { hiragana: 'つかいました', reading: '츠카이마시타' },
        te: { hiragana: 'つかって', reading: '츠캇테' },
      },
      example: {
        jp_hiragana: 'これ いま つかって いい？',
        jp_kanji: 'これ 今 使って いい？',
        reading: '코레 이마 츠캇테 이이?',
        kr_natural: '이거 지금 써도 돼?',
      },
    },
    {
      id: 'verb-04',
      group: 1,
      isException: false,
      meaning: '가다',
      kanji: { dict: '行く', masu: '行きます', nai: '行かない', ta: '行った', masu_past: '行きました', te: '行って' },
      ruleNote: '어미 く → き(ます) / か(ない), 단 た·て형만 예외로 いった·いって!',
      forms: {
        dict: { hiragana: 'いく', reading: '이쿠' },
        masu: { hiragana: 'いきます', reading: '이키마스' },
        nai: { hiragana: 'いかない', reading: '이카나이' },
        ta: { hiragana: 'いった', reading: '잇타' },
        masu_past: { hiragana: 'いきました', reading: '이키마시타' },
        te: { hiragana: 'いって', reading: '잇테' },
      },
      example: {
        jp_hiragana: 'いま そっち に いく ね',
        jp_kanji: '今 そっち に 行く ね',
        reading: '이마 솟치 니 이쿠 네',
        kr_natural: '지금 그쪽으로 갈게!',
      },
    },
    {
      id: 'verb-05',
      group: 1,
      isException: false,
      meaning: '쓰다 / 적다',
      kanji: { dict: '書く', masu: '書きます', nai: '書かない', ta: '書いた', masu_past: '書きました', te: '書いて' },
      ruleNote: '어미 く → き(ます) / か(ない) / いた(た)',
      forms: {
        dict: { hiragana: 'かく', reading: '카쿠' },
        masu: { hiragana: 'かきます', reading: '카키마스' },
        nai: { hiragana: 'かかない', reading: '카카나이' },
        ta: { hiragana: 'かいた', reading: '카이타' },
        masu_past: { hiragana: 'かきました', reading: '카키마시타' },
        te: { hiragana: 'かいて', reading: '카이테' },
      },
      example: {
        jp_hiragana: 'ここ に なまえ を かいて ね',
        jp_kanji: 'ここ に 名前 を 書いて ね',
        reading: '코코 니 나마에 오 카이테 네',
        kr_natural: '여기에 이름 적어 줘!',
      },
    },
    {
      id: 'verb-06',
      group: 1,
      isException: false,
      meaning: '듣다 / 물어보다',
      kanji: { dict: '聞く', masu: '聞きます', nai: '聞かない', ta: '聞いた', masu_past: '聞きました', te: '聞いて' },
      ruleNote: '어미 く → き(ます) / か(ない) / いた(た)',
      forms: {
        dict: { hiragana: 'きく', reading: '키쿠' },
        masu: { hiragana: 'ききます', reading: '키키마스' },
        nai: { hiragana: 'きかない', reading: '키카나이' },
        ta: { hiragana: 'きいた', reading: '키이타' },
        masu_past: { hiragana: 'ききました', reading: '키키마시타' },
        te: { hiragana: 'きいて', reading: '키이테' },
      },
      example: {
        jp_hiragana: 'ちょっと きいて いい？',
        jp_kanji: 'ちょっと 聞いて いい？',
        reading: '촛토 키이테 이이?',
        kr_natural: '잠깐 하나만 물어봐도 돼?',
      },
    },
    {
      id: 'verb-07',
      group: 1,
      isException: false,
      meaning: '수영하다',
      kanji: { dict: '泳ぐ', masu: '泳ぎます', nai: '泳がない', ta: '泳いだ', masu_past: '泳ぎました', te: '泳いで' },
      ruleNote: '어미 ぐ → ぎ(ます) / が(ない) / いだ(た, 탁음 유지!)',
      forms: {
        dict: { hiragana: 'およぐ', reading: '오요구' },
        masu: { hiragana: 'およぎます', reading: '오요기마스' },
        nai: { hiragana: 'およがない', reading: '오요가나이' },
        ta: { hiragana: 'およいだ', reading: '오요이다' },
        masu_past: { hiragana: 'およぎました', reading: '오요기마시타' },
        te: { hiragana: 'およいで', reading: '오요이데' },
      },
      example: {
        jp_hiragana: 'なつ は うみ で およぎたい な',
        jp_kanji: '夏 は 海 で 泳ぎたい な',
        reading: '나츠 와 우미 데 오요기타이 나',
        kr_natural: '여름엔 바다 가서 수영하고 싶다~',
      },
    },
    {
      id: 'verb-08',
      group: 1,
      isException: false,
      meaning: '서두르다',
      kanji: { dict: '急ぐ', masu: '急ぎます', nai: '急がない', ta: '急いだ', masu_past: '急ぎました', te: '急いで' },
      ruleNote: '어미 ぐ → ぎ(ます) / が(ない) / いだ(た, 탁음 유지!)',
      forms: {
        dict: { hiragana: 'いそぐ', reading: '이소구' },
        masu: { hiragana: 'いそぎます', reading: '이소기마스' },
        nai: { hiragana: 'いそがない', reading: '이소가나이' },
        ta: { hiragana: 'いそいだ', reading: '이소이다' },
        masu_past: { hiragana: 'いそぎました', reading: '이소기마시타' },
        te: { hiragana: 'いそいで', reading: '이소이데' },
      },
      example: {
        jp_hiragana: 'ごめん いそいで いく ね',
        jp_kanji: 'ごめん 急いで 行く ね',
        reading: '고멘 이소이데 이쿠 네',
        kr_natural: '미안, 얼른 갈게!',
      },
    },
    {
      id: 'verb-09',
      group: 1,
      isException: false,
      meaning: '이야기하다 / 말하다',
      kanji: { dict: '話す', masu: '話します', nai: '話さない', ta: '話した', masu_past: '話しました', te: '話して' },
      ruleNote: '어미 す → し(ます) / さ(ない) / した(た)',
      forms: {
        dict: { hiragana: 'はなす', reading: '하나스' },
        masu: { hiragana: 'はなします', reading: '하나시마스' },
        nai: { hiragana: 'はなさない', reading: '하나사나이' },
        ta: { hiragana: 'はなした', reading: '하나시타' },
        masu_past: { hiragana: 'はなしました', reading: '하나시마시타' },
        te: { hiragana: 'はなして', reading: '하나시테' },
      },
      example: {
        jp_hiragana: 'また あと で はなそう',
        jp_kanji: 'また 後 で 話そう',
        reading: '마타 아토 데 하나소우',
        kr_natural: '이따가 다시 얘기하자!',
      },
    },
    {
      id: 'verb-10',
      group: 1,
      isException: false,
      meaning: '기다리다',
      kanji: { dict: '待つ', masu: '待ちます', nai: '待たない', ta: '待った', masu_past: '待ちました', te: '待って' },
      ruleNote: '어미 つ → ち(ます) / た(ない) / った(た)',
      forms: {
        dict: { hiragana: 'まつ', reading: '마츠' },
        masu: { hiragana: 'まちます', reading: '마치마스' },
        nai: { hiragana: 'またない', reading: '마타나이' },
        ta: { hiragana: 'まった', reading: '맛타' },
        masu_past: { hiragana: 'まちました', reading: '마치마시타' },
        te: { hiragana: 'まって', reading: '맛테' },
      },
      example: {
        jp_hiragana: 'ちょっと まって て ね',
        jp_kanji: 'ちょっと 待って て ね',
        reading: '촛토 맛테 테 네',
        kr_natural: '잠깐만 기다려 줘!',
      },
    },
    {
      id: 'verb-11',
      group: 1,
      isException: false,
      meaning: '마시다',
      kanji: { dict: '飲む', masu: '飲みます', nai: '飲まない', ta: '飲んだ', masu_past: '飲みました', te: '飲んで' },
      ruleNote: '어미 む → み(ます) / ま(ない) / んだ(た, 탁음!)',
      forms: {
        dict: { hiragana: 'のむ', reading: '노무' },
        masu: { hiragana: 'のみます', reading: '노미마스' },
        nai: { hiragana: 'のまない', reading: '노마나이' },
        ta: { hiragana: 'のんだ', reading: '논다' },
        masu_past: { hiragana: 'のみました', reading: '노미마시타' },
        te: { hiragana: 'のんで', reading: '논데' },
      },
      example: {
        jp_hiragana: 'きょう は おさけ のまない よ',
        jp_kanji: '今日 は お酒 飲まない よ',
        reading: '쿄우 와 오사케 노마나이 요',
        kr_natural: '오늘은 술 안 마실 거야!',
      },
    },
    {
      id: 'verb-12',
      group: 1,
      isException: false,
      meaning: '읽다',
      kanji: { dict: '読む', masu: '読みます', nai: '読まない', ta: '読んだ', masu_past: '読みました', te: '読んで' },
      ruleNote: '어미 む → み(ます) / ま(ない) / んだ(た, 탁음!)',
      forms: {
        dict: { hiragana: 'よむ', reading: '요무' },
        masu: { hiragana: 'よみます', reading: '요미마스' },
        nai: { hiragana: 'よまない', reading: '요마나이' },
        ta: { hiragana: 'よんだ', reading: '욘다' },
        masu_past: { hiragana: 'よみました', reading: '요미마시타' },
        te: { hiragana: 'よんで', reading: '욘데' },
      },
      example: {
        jp_hiragana: 'さっき の れんらく よんだ よ',
        jp_kanji: 'さっき の 連絡 読んだ よ',
        reading: '삿키 노 렌라쿠 욘다 요',
        kr_natural: '방금 보낸 연락 읽었어!',
      },
    },
    {
      id: 'verb-13',
      group: 1,
      isException: false,
      meaning: '쉬다 / 하루 쉬다',
      kanji: { dict: '休む', masu: '休みます', nai: '休まない', ta: '休んだ', masu_past: '休みました', te: '休んで' },
      ruleNote: '어미 む → み(ます) / ま(ない) / んだ(た, 탁음!)',
      forms: {
        dict: { hiragana: 'やすむ', reading: '야스무' },
        masu: { hiragana: 'やすみます', reading: '야스미마스' },
        nai: { hiragana: 'やすまない', reading: '야스마나이' },
        ta: { hiragana: 'やすんだ', reading: '야슨다' },
        masu_past: { hiragana: 'やすみました', reading: '야스미마시타' },
        te: { hiragana: 'やすんで', reading: '야슨데' },
      },
      example: {
        jp_hiragana: 'きょう は ゆっくり やすんで ね',
        jp_kanji: '今日 は ゆっくり 休んで ね',
        reading: '쿄우 와 윳쿠리 야슨데 네',
        kr_natural: '오늘은 푹 쉬어!',
      },
    },
    {
      id: 'verb-14',
      group: 1,
      isException: false,
      meaning: '놀다',
      kanji: { dict: '遊ぶ', masu: '遊びます', nai: '遊ばない', ta: '遊んだ', masu_past: '遊びました', te: '遊んで' },
      ruleNote: '어미 ぶ → び(ます) / ば(ない) / んだ(た, 탁음!)',
      forms: {
        dict: { hiragana: 'あそぶ', reading: '아소부' },
        masu: { hiragana: 'あそびます', reading: '아소비마스' },
        nai: { hiragana: 'あそばない', reading: '아소바나이' },
        ta: { hiragana: 'あそんだ', reading: '아손다' },
        masu_past: { hiragana: 'あそびました', reading: '아소비마시타' },
        te: { hiragana: 'あそんで', reading: '아손데' },
      },
      example: {
        jp_hiragana: 'しゅうまつ いっしょ に あそぼう',
        jp_kanji: '週末 一緒 に 遊ぼう',
        reading: '슈우마츠 잇쇼 니 아소보우',
        kr_natural: '주말에 같이 놀자!',
      },
    },
    {
      id: 'verb-15',
      group: 1,
      isException: false,
      meaning: '알겠다 / 이해하다',
      kanji: { dict: '分かる', masu: '分かります', nai: '分からない', ta: '分かった', masu_past: '分かりました', te: '分かって' },
      ruleNote: 'る 앞이 か(a단)라서 1그룹! る → り / ら / った',
      forms: {
        dict: { hiragana: 'わかる', reading: '와카루' },
        masu: { hiragana: 'わかります', reading: '와카리마스' },
        nai: { hiragana: 'わからない', reading: '와카라나이' },
        ta: { hiragana: 'わかった', reading: '와캇타' },
        masu_past: { hiragana: 'わかりました', reading: '와카리마시타' },
        te: { hiragana: 'わかって', reading: '와캇테' },
      },
      example: {
        jp_hiragana: 'うん わかった よ',
        jp_kanji: 'うん 分かった よ',
        reading: '운 와캇타 요',
        kr_natural: '응, 알겠어!',
      },
    },
    {
      id: 'verb-16',
      group: 1,
      isException: false,
      meaning: '찍다 / 집다',
      kanji: { dict: '撮る', masu: '撮ります', nai: '撮らない', ta: '撮った', masu_past: '撮りました', te: '撮って' },
      ruleNote: 'る 앞이 と(o단)라서 1그룹! る → り / ら / った',
      forms: {
        dict: { hiragana: 'とる', reading: '토루' },
        masu: { hiragana: 'とります', reading: '토리마스' },
        nai: { hiragana: 'とらない', reading: '토라나이' },
        ta: { hiragana: 'とった', reading: '톳타' },
        masu_past: { hiragana: 'とりました', reading: '토리마시타' },
        te: { hiragana: 'とって', reading: '톳테' },
      },
      example: {
        jp_hiragana: 'しゃしん いっしょ に とろう',
        jp_kanji: '写真 一緒 に 撮ろう',
        reading: '샤신 잇쇼 니 토로우',
        kr_natural: '같이 사진 찍자!',
      },
    },

    // ==================== 1그룹 헷갈리는 예외 (6개) ====================
    {
      id: 'verb-17',
      group: 1,
      isException: true,
      meaning: '집에 가다 / 돌아가다',
      kanji: { dict: '帰る', masu: '帰ります', nai: '帰らない', ta: '帰った', masu_past: '帰りました', te: '帰って' },
      ruleNote: '⚠️ 예외! える로 끝나 2그룹 같지만 1그룹이에요 (かえた❌ → かえった⭕)',
      forms: {
        dict: { hiragana: 'かえる', reading: '카에루' },
        masu: { hiragana: 'かえります', reading: '카에리마스' },
        nai: { hiragana: 'かえらない', reading: '카에라나이' },
        ta: { hiragana: 'かえった', reading: '카엣타' },
        masu_past: { hiragana: 'かえりました', reading: '카에리마시타' },
        te: { hiragana: 'かえって', reading: '카엣테' },
      },
      example: {
        jp_hiragana: 'いま いえ に かえった よ',
        jp_kanji: '今 家 に 帰った よ',
        reading: '이마 이에 니 카엣타 요',
        kr_natural: '방금 집에 도착했어!',
      },
    },
    {
      id: 'verb-18',
      group: 1,
      isException: true,
      meaning: '들어가다',
      kanji: { dict: '入る', masu: '入ります', nai: '入らない', ta: '入った', masu_past: '入りました', te: '入って' },
      ruleNote: '⚠️ 예외! いる로 끝나 2그룹 같지만 1그룹이에요 (はいた❌ → はいった⭕)',
      forms: {
        dict: { hiragana: 'はいる', reading: '하이루' },
        masu: { hiragana: 'はいります', reading: '하이리마스' },
        nai: { hiragana: 'はいらない', reading: '하이라나이' },
        ta: { hiragana: 'はいった', reading: '하잇타' },
        masu_past: { hiragana: 'はいりました', reading: '하이리마시타' },
        te: { hiragana: 'はいって', reading: '하잇테' },
      },
      example: {
        jp_hiragana: 'おみせ に はいった から おいで',
        jp_kanji: 'お店 に 入った から おいで',
        reading: '오미세 니 하잇타 카라 오이데',
        kr_natural: '가게 들어왔으니까 이리로 와!',
      },
    },
    {
      id: 'verb-19',
      group: 1,
      isException: true,
      meaning: '달리다 / 뛰다',
      kanji: { dict: '走る', masu: '走ります', nai: '走らない', ta: '走った', masu_past: '走りました', te: '走って' },
      ruleNote: '⚠️ 예외! いる로 끝나 2그룹 같지만 1그룹이에요 (はした❌ → はしった⭕)',
      forms: {
        dict: { hiragana: 'はしる', reading: '하시루' },
        masu: { hiragana: 'はしります', reading: '하시리마스' },
        nai: { hiragana: 'はしらない', reading: '하시라나이' },
        ta: { hiragana: 'はしった', reading: '하싯타' },
        masu_past: { hiragana: 'はしりました', reading: '하시리마시타' },
        te: { hiragana: 'はしって', reading: '하싯테' },
      },
      example: {
        jp_hiragana: 'やばい おくれそう で はしった',
        jp_kanji: 'やばい 遅れそう で 走った',
        reading: '야바이 오쿠레소우 데 하싯타',
        kr_natural: '헐 늦을 것 같아서 뛰었어!',
      },
    },
    {
      id: 'verb-20',
      group: 1,
      isException: true,
      meaning: '알다 / 알고 있다',
      kanji: { dict: '知る', masu: '知ります', nai: '知らない', ta: '知った', masu_past: '知りました', te: '知って' },
      ruleNote: '⚠️ 예외! いる로 끝나 2그룹 같지만 1그룹이에요 (しない❌ → しらない⭕)',
      forms: {
        dict: { hiragana: 'しる', reading: '시루' },
        masu: { hiragana: 'しります', reading: '시리마스' },
        nai: { hiragana: 'しらない', reading: '시라나이' },
        ta: { hiragana: 'しった', reading: '싯타' },
        masu_past: { hiragana: 'しりました', reading: '시리마시타' },
        te: { hiragana: 'しって', reading: '싯테' },
      },
      example: {
        jp_hiragana: 'ごめん それ は しらない や',
        jp_kanji: 'ごめん それ は 知らない や',
        reading: '고멘 소레 와 시라나이 야',
        kr_natural: '미안, 그건 나도 잘 모르겠어',
      },
    },
    {
      id: 'verb-21',
      group: 1,
      isException: true,
      meaning: '자르다',
      kanji: { dict: '切る', masu: '切ります', nai: '切らない', ta: '切った', masu_past: '切りました', te: '切って' },
      ruleNote: '⚠️ 예외! いる로 끝나 2그룹 같지만 1그룹이에요 (きた❌ → きった⭕)',
      forms: {
        dict: { hiragana: 'きる', reading: '키루' },
        masu: { hiragana: 'きります', reading: '키리마스' },
        nai: { hiragana: 'きらない', reading: '키라나이' },
        ta: { hiragana: 'きった', reading: '킷타' },
        masu_past: { hiragana: 'きりました', reading: '키리마시타' },
        te: { hiragana: 'きって', reading: '킷테' },
      },
      example: {
        jp_hiragana: 'きのう かみ を きった んだ',
        jp_kanji: '昨日 髪 を 切った んだ',
        reading: '키노우 카미 오 킷탄다',
        kr_natural: '어제 머리 잘랐어!',
      },
    },
    {
      id: 'verb-22',
      group: 1,
      isException: true,
      meaning: '수다 떨다',
      kanji: { dict: '喋る', masu: '喋ります', nai: '喋らない', ta: '喋った', masu_past: '喋りました', te: '喋って' },
      ruleNote: '⚠️ 예외! える로 끝나 2그룹 같지만 1그룹이에요 (しゃべた❌ → しゃべった⭕)',
      forms: {
        dict: { hiragana: 'しゃべる', reading: '샤베루' },
        masu: { hiragana: 'しゃべります', reading: '샤베리마스' },
        nai: { hiragana: 'しゃべらない', reading: '샤베라나이' },
        ta: { hiragana: 'しゃべった', reading: '샤벳타' },
        masu_past: { hiragana: 'しゃべりました', reading: '샤베리마시타' },
        te: { hiragana: 'しゃべって', reading: '샤벳테' },
      },
      example: {
        jp_hiragana: 'きょう ともだち と ずっと しゃべった',
        jp_kanji: '今日 友達 と ずっと 喋った',
        reading: '쿄우 토모다치 토 즛토 샤벳타',
        kr_natural: '오늘 친구랑 계속 수다 떨었어!',
      },
    },

    // ==================== 2그룹 (10개) ====================
    {
      id: 'verb-23',
      group: 2,
      isException: false,
      meaning: '먹다',
      kanji: { dict: '食べる', masu: '食べます', nai: '食べない', ta: '食べた', masu_past: '食べました', te: '食べて' },
      ruleNote: '2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!',
      forms: {
        dict: { hiragana: 'たべる', reading: '타베루' },
        masu: { hiragana: 'たべます', reading: '타베마스' },
        nai: { hiragana: 'たべない', reading: '타베나이' },
        ta: { hiragana: 'たべた', reading: '타베타' },
        masu_past: { hiragana: 'たべました', reading: '타베마시타' },
        te: { hiragana: 'たべて', reading: '타베테' },
      },
      example: {
        jp_hiragana: 'ごはん もう たべた？',
        jp_kanji: 'ご飯 もう 食べた？',
        reading: '고한 모우 타베타?',
        kr_natural: '밥 벌써 먹었어?',
      },
    },
    {
      id: 'verb-24',
      group: 2,
      isException: false,
      meaning: '보다',
      kanji: { dict: '見る', masu: '見ます', nai: '見ない', ta: '見た', masu_past: '見ました', te: '見て' },
      ruleNote: '2그룹(いる): 끝의 る만 떼고 ます / ない / た를 붙여요!',
      forms: {
        dict: { hiragana: 'みる', reading: '미루' },
        masu: { hiragana: 'みます', reading: '미마스' },
        nai: { hiragana: 'みない', reading: '미나이' },
        ta: { hiragana: 'みた', reading: '미타' },
        masu_past: { hiragana: 'みました', reading: '미마시타' },
        te: { hiragana: 'みて', reading: '미테' },
      },
      example: {
        jp_hiragana: 'これ めっちゃ おもしろい よ みて',
        jp_kanji: 'これ めっちゃ 面白い よ 見て',
        reading: '코레 멧챠 오모시로이 요 미테',
        kr_natural: '이거 진짜 재밌어, 봐 봐!',
      },
    },
    {
      id: 'verb-25',
      group: 2,
      isException: false,
      meaning: '자다',
      kanji: { dict: '寝る', masu: '寝ます', nai: '寝ない', ta: '寝た', masu_past: '寝ました', te: '寝て' },
      ruleNote: '2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!',
      forms: {
        dict: { hiragana: 'ねる', reading: '네루' },
        masu: { hiragana: 'ねます', reading: '네마스' },
        nai: { hiragana: 'ねない', reading: '네나이' },
        ta: { hiragana: 'ねた', reading: '네타' },
        masu_past: { hiragana: 'ねました', reading: '네마시타' },
        te: { hiragana: 'ねて', reading: '네테' },
      },
      example: {
        jp_hiragana: 'ねむい から もう ねる ね',
        jp_kanji: '眠い から もう 寝る ね',
        reading: '네무이 카라 모우 네루 네',
        kr_natural: '졸려서 먼저 잘게!',
      },
    },
    {
      id: 'verb-26',
      group: 2,
      isException: false,
      meaning: '일어나다',
      kanji: { dict: '起きる', masu: '起きます', nai: '起きない', ta: '起きた', masu_past: '起きました', te: '起きて' },
      ruleNote: '2그룹(いる): 끝의 る만 떼고 ます / ない / た를 붙여요!',
      forms: {
        dict: { hiragana: 'おきる', reading: '오키루' },
        masu: { hiragana: 'おきます', reading: '오키마스' },
        nai: { hiragana: 'おきない', reading: '오키나이' },
        ta: { hiragana: 'おきた', reading: '오키타' },
        masu_past: { hiragana: 'おきました', reading: '오키마시타' },
        te: { hiragana: 'おきて', reading: '오키테' },
      },
      example: {
        jp_hiragana: 'いま おきた よ おはよう',
        jp_kanji: '今 起きた よ おはよう',
        reading: '이마 오키타 요 오하요우',
        kr_natural: '방금 일어났어, 잘 잤어?',
      },
    },
    {
      id: 'verb-27',
      group: 2,
      isException: false,
      meaning: '열다',
      kanji: { dict: '開ける', masu: '開けます', nai: '開けない', ta: '開けた', masu_past: '開けました', te: '開けて' },
      ruleNote: '2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!',
      forms: {
        dict: { hiragana: 'あける', reading: '아케루' },
        masu: { hiragana: 'あけます', reading: '아케마스' },
        nai: { hiragana: 'あけない', reading: '아케나이' },
        ta: { hiragana: 'あけた', reading: '아케타' },
        masu_past: { hiragana: 'あけました', reading: '아케마시타' },
        te: { hiragana: 'あけて', reading: '아케테' },
      },
      example: {
        jp_hiragana: 'あつい から まど あけて いい？',
        jp_kanji: '暑い から 窓 開けて いい？',
        reading: '아츠이 카라 마도 아케테 이이?',
        kr_natural: '더운데 창문 좀 열어도 돼?',
      },
    },
    {
      id: 'verb-28',
      group: 2,
      isException: false,
      meaning: '닫다',
      kanji: { dict: '閉める', masu: '閉めます', nai: '閉めない', ta: '閉めた', masu_past: '閉めました', te: '閉めて' },
      ruleNote: '2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!',
      forms: {
        dict: { hiragana: 'しめる', reading: '시메루' },
        masu: { hiragana: 'しめます', reading: '시메마스' },
        nai: { hiragana: 'しめない', reading: '시메나이' },
        ta: { hiragana: 'しめた', reading: '시메타' },
        masu_past: { hiragana: 'しめました', reading: '시메마시타' },
        te: { hiragana: 'しめて', reading: '시메테' },
      },
      example: {
        jp_hiragana: 'さむい から まど しめて くれる？',
        jp_kanji: '寒い から 窓 閉めて くれる？',
        reading: '사무이 카라 마도 시메테 쿠레루?',
        kr_natural: '추우니까 창문 좀 닫아 줄래?',
      },
    },
    {
      id: 'verb-29',
      group: 2,
      isException: false,
      meaning: '알려주다 / 가르치다',
      kanji: { dict: '教える', masu: '教えます', nai: '教えない', ta: '教えた', masu_past: '教えました', te: '教えて' },
      ruleNote: '2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!',
      forms: {
        dict: { hiragana: 'おしえる', reading: '오시에루' },
        masu: { hiragana: 'おしえます', reading: '오시에마스' },
        nai: { hiragana: 'おしえない', reading: '오시에나이' },
        ta: { hiragana: 'おしえた', reading: '오시에타' },
        masu_past: { hiragana: 'おしえました', reading: '오시에마시타' },
        te: { hiragana: 'おしえて', reading: '오시에테' },
      },
      example: {
        jp_hiragana: 'これ やりかた おしえて ほしい',
        jp_kanji: 'これ やり方 教えて ほしい',
        reading: '코레 야리카타 오시에테 호시이',
        kr_natural: '이거 하는 법 좀 알려 줄 수 있어?',
      },
    },
    {
      id: 'verb-30',
      group: 2,
      isException: false,
      meaning: '까먹다 / 잊다',
      kanji: { dict: '忘れる', masu: '忘れます', nai: '忘れない', ta: '忘れた', masu_past: '忘れました', te: '忘れて' },
      ruleNote: '2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!',
      forms: {
        dict: { hiragana: 'わすれる', reading: '와스레루' },
        masu: { hiragana: 'わすれます', reading: '와스레마스' },
        nai: { hiragana: 'わすれない', reading: '와스레나이' },
        ta: { hiragana: 'わすれた', reading: '와스레타' },
        masu_past: { hiragana: 'わすれました', reading: '와스레마시타' },
        te: { hiragana: 'わすれて', reading: '와스레테' },
      },
      example: {
        jp_hiragana: 'あ じゅうでんき わすれた',
        jp_kanji: 'あ 充電器 忘れた',
        reading: '아 주우덴키 와스레타',
        kr_natural: '아, 충전기 놓고 왔다!',
      },
    },
    {
      id: 'verb-31',
      group: 2,
      isException: false,
      meaning: '외우다 / 기억하다',
      kanji: { dict: '覚える', masu: '覚えます', nai: '覚えない', ta: '覚えた', masu_past: '覚えました', te: '覚えて' },
      ruleNote: '2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!',
      forms: {
        dict: { hiragana: 'おぼえる', reading: '오보에루' },
        masu: { hiragana: 'おぼえます', reading: '오보에마스' },
        nai: { hiragana: 'おぼえない', reading: '오보에나이' },
        ta: { hiragana: 'おぼえた', reading: '오보에타' },
        masu_past: { hiragana: 'おぼえました', reading: '오보에마시타' },
        te: { hiragana: 'おぼえて', reading: '오보에테' },
      },
      example: {
        jp_hiragana: 'あ これ ちゃんと おぼえた よ',
        jp_kanji: 'あ これ ちゃんと 覚えた よ',
        reading: '아 코레 챤토 오보에타 요',
        kr_natural: '아, 이거 이제 확실히 외웠어!',
      },
    },
    {
      id: 'verb-32',
      group: 2,
      isException: false,
      meaning: '나가다 / 나오다',
      kanji: { dict: '出る', masu: '出ます', nai: '出ない', ta: '出た', masu_past: '出ました', te: '出て' },
      ruleNote: '2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!',
      forms: {
        dict: { hiragana: 'でる', reading: '데루' },
        masu: { hiragana: 'でます', reading: '데마스' },
        nai: { hiragana: 'でない', reading: '데나이' },
        ta: { hiragana: 'でた', reading: '데타' },
        masu_past: { hiragana: 'でました', reading: '데마시타' },
        te: { hiragana: 'でて', reading: '데테' },
      },
      example: {
        jp_hiragana: 'いま いえ を でた よ',
        jp_kanji: '今 家 を 出た よ',
        reading: '이마 이에 오 데타 요',
        kr_natural: '방금 집에서 출발했어!',
      },
    },

    // ==================== 3그룹 불규칙 (4개) ====================
    {
      id: 'verb-33',
      group: 3,
      isException: false,
      meaning: '하다',
      kanji: { dict: 'する', masu: 'します', nai: 'しない', ta: 'した', masu_past: 'しました', te: 'して' },
      ruleNote: '3그룹 불규칙: 규칙 없이 통째로 외워야 해요 (する → します / しない / した)',
      forms: {
        dict: { hiragana: 'する', reading: '스루' },
        masu: { hiragana: 'します', reading: '시마스' },
        nai: { hiragana: 'しない', reading: '시나이' },
        ta: { hiragana: 'した', reading: '시타' },
        masu_past: { hiragana: 'しました', reading: '시마시타' },
        te: { hiragana: 'して', reading: '시테' },
      },
      example: {
        jp_hiragana: 'あと で れんらく する ね',
        jp_kanji: '後 で 連絡 する ね',
        reading: '아토 데 렌라쿠 스루 네',
        kr_natural: '이따가 연락할게!',
      },
    },
    {
      id: 'verb-34',
      group: 3,
      isException: false,
      meaning: '오다',
      kanji: { dict: '来る', masu: '来ます', nai: '来ない', ta: '来た', masu_past: '来ました', te: '来て' },
      ruleNote: '3그룹 불규칙: 발음이 く→き→こ로 바뀌어요! (ない형은 こない!)',
      forms: {
        dict: { hiragana: 'くる', reading: '쿠루' },
        masu: { hiragana: 'きます', reading: '키마스' },
        nai: { hiragana: 'こない', reading: '코나이' },
        ta: { hiragana: 'きた', reading: '키타' },
        masu_past: { hiragana: 'きました', reading: '키마시타' },
        te: { hiragana: 'きて', reading: '키테' },
      },
      example: {
        jp_hiragana: 'いま えき に きた よ',
        jp_kanji: '今 駅 に 来た よ',
        reading: '이마 에키 니 키타 요',
        kr_natural: '지금 역에 왔어!',
      },
    },
    {
      id: 'verb-35',
      group: 3,
      isException: false,
      meaning: '공부하다',
      kanji: { dict: '勉強する', masu: '勉強します', nai: '勉強しない', ta: '勉強した', masu_past: '勉強しました', te: '勉強して' },
      ruleNote: '3그룹(명사 + する): 뒤의 する만 します / しない / した로 바꿔요!',
      forms: {
        dict: { hiragana: 'べんきょう する', reading: '벤쿄우 스루' },
        masu: { hiragana: 'べんきょう します', reading: '벤쿄우 시마스' },
        nai: { hiragana: 'べんきょう しない', reading: '벤쿄우 시나이' },
        ta: { hiragana: 'べんきょう した', reading: '벤쿄우 시타' },
        masu_past: { hiragana: 'べんきょう しました', reading: '벤쿄우 시마시타' },
        te: { hiragana: 'べんきょう して', reading: '벤쿄우 시테' },
      },
      example: {
        jp_hiragana: 'きょう は にほんご べんきょう した',
        jp_kanji: '今日 は 日本語 勉強 した',
        reading: '쿄우 와 니혼고 벤쿄우 시타',
        kr_natural: '오늘 일본어 공부 좀 했어!',
      },
    },
    {
      id: 'verb-36',
      group: 3,
      isException: false,
      meaning: '전화하다',
      kanji: { dict: '電話する', masu: '電話します', nai: '電話しない', ta: '電話した', masu_past: '電話しました', te: '電話して' },
      ruleNote: '3그룹(명사 + する): 뒤의 する만 します / しない / した로 바꿔요!',
      forms: {
        dict: { hiragana: 'でんわ する', reading: '덴와 스루' },
        masu: { hiragana: 'でんわ します', reading: '덴와 시마스' },
        nai: { hiragana: 'でんわ しない', reading: '덴와 시나이' },
        ta: { hiragana: 'でんわ した', reading: '덴와 시타' },
        masu_past: { hiragana: 'でんわ しました', reading: '덴와 시마시타' },
        te: { hiragana: 'でんわ して', reading: '덴와 시테' },
      },
      example: {
        jp_hiragana: 'ひま な とき でんわ して ね',
        jp_kanji: '暇 な 時 電話 して ね',
        reading: '히마 나 토키 덴와 시테 네',
        kr_natural: '시간 될 때 전화해!',
      },
    },
    // ==================== 확장 필수 일상 동사 64개 (verb-37 ~ 100) ====================
    {
      "id": "verb-37",
      "group": 1,
      "isException": false,
      "meaning": "말하다",
      "kanji": {
        "dict": "言う",
        "masu": "言います",
        "nai": "言わない",
        "ta": "言った",
        "masu_past": "言いました",
        "te": "言って"
      },
      "ruleNote": "어미 う → い(ます) / わ(ない) / った(た)",
      "forms": {
        "dict": {
          "hiragana": "いう",
          "reading": "이우"
        },
        "masu": {
          "hiragana": "いいます",
          "reading": "이이마스"
        },
        "nai": {
          "hiragana": "いわない",
          "reading": "이와나이"
        },
        "ta": {
          "hiragana": "いった",
          "reading": "잇타"
        },
        "masu_past": {
          "hiragana": "いいました",
          "reading": "이이마시타"
        },
        "te": {
          "hiragana": "いって",
          "reading": "잇테"
        }
      },
      "example": {
        "jp_hiragana": "ほんとう の こと を いう ね",
        "jp_kanji": "本当 の こと を 言う ね",
        "reading": "혼토우 노 코토 오 이우 네",
        "kr_natural": "솔직하게 말해 줄게!"
      }
    },
    {
      "id": "verb-38",
      "group": 1,
      "isException": false,
      "meaning": "웃다",
      "kanji": {
        "dict": "笑う",
        "masu": "笑います",
        "nai": "笑わない",
        "ta": "笑った",
        "masu_past": "笑いました",
        "te": "笑って"
      },
      "ruleNote": "어미 う → い(ます) / わ(ない) / った(た)",
      "forms": {
        "dict": {
          "hiragana": "わらう",
          "reading": "와라우"
        },
        "masu": {
          "hiragana": "わらいます",
          "reading": "와라이마스"
        },
        "nai": {
          "hiragana": "わらわない",
          "reading": "와라와나이"
        },
        "ta": {
          "hiragana": "わらった",
          "reading": "와랏타"
        },
        "masu_past": {
          "hiragana": "わらいました",
          "reading": "와라이마시타"
        },
        "te": {
          "hiragana": "わらって",
          "reading": "와랏테"
        }
      },
      "example": {
        "jp_hiragana": "みんな で めっちゃ わらった",
        "jp_kanji": "みんな で めっちゃ 笑った",
        "reading": "민나 데 멧챠 와랏타",
        "kr_natural": "다 같이 진짜 배 잡고 웃었어!"
      }
    },
    {
      "id": "verb-39",
      "group": 1,
      "isException": false,
      "meaning": "씻다",
      "kanji": {
        "dict": "洗う",
        "masu": "洗います",
        "nai": "洗わない",
        "ta": "洗った",
        "masu_past": "洗いました",
        "te": "洗って"
      },
      "ruleNote": "어미 う → い(ます) / わ(ない) / った(た)",
      "forms": {
        "dict": {
          "hiragana": "あらう",
          "reading": "아라우"
        },
        "masu": {
          "hiragana": "あらいます",
          "reading": "아라이마스"
        },
        "nai": {
          "hiragana": "あらわない",
          "reading": "아라와나이"
        },
        "ta": {
          "hiragana": "あらった",
          "reading": "아랏타"
        },
        "masu_past": {
          "hiragana": "あらいました",
          "reading": "아라이마시타"
        },
        "te": {
          "hiragana": "あらって",
          "reading": "아랏테"
        }
      },
      "example": {
        "jp_hiragana": "ごはん の まえ に て を あらって ね",
        "jp_kanji": "ご飯 の 前 に 手 を 洗って ね",
        "reading": "고한 노 마에 니 테 오 아랏테 네",
        "kr_natural": "밥 먹기 전에 손 씻어!"
      }
    },
    {
      "id": "verb-40",
      "group": 1,
      "isException": false,
      "meaning": "받다",
      "kanji": {
        "dict": "貰う",
        "masu": "貰います",
        "nai": "貰わない",
        "ta": "貰った",
        "masu_past": "貰いました",
        "te": "貰って"
      },
      "ruleNote": "어미 う → い(ます) / わ(ない) / った(た)",
      "forms": {
        "dict": {
          "hiragana": "もらう",
          "reading": "모라우"
        },
        "masu": {
          "hiragana": "もらいます",
          "reading": "모라이마스"
        },
        "nai": {
          "hiragana": "もらわない",
          "reading": "모라와나이"
        },
        "ta": {
          "hiragana": "もらった",
          "reading": "모랏타"
        },
        "masu_past": {
          "hiragana": "もらいました",
          "reading": "모라이마시타"
        },
        "te": {
          "hiragana": "もらって",
          "reading": "모랏테"
        }
      },
      "example": {
        "jp_hiragana": "たんじょうび に おくりもの もらった よ",
        "jp_kanji": "誕生日 に 贈り物 もらった よ",
        "reading": "탄죠우비 니 오쿠리모노 모랏타 요",
        "kr_natural": "생일에 선물 받았어!"
      }
    },
    {
      "id": "verb-41",
      "group": 1,
      "isException": false,
      "meaning": "도와주다",
      "kanji": {
        "dict": "手伝う",
        "masu": "手伝います",
        "nai": "手伝わない",
        "ta": "手伝った",
        "masu_past": "手伝いました",
        "te": "手伝って"
      },
      "ruleNote": "어미 う → い(ます) / わ(ない) / った(た)",
      "forms": {
        "dict": {
          "hiragana": "てつだう",
          "reading": "테츠다우"
        },
        "masu": {
          "hiragana": "てつだいます",
          "reading": "테츠다이마스"
        },
        "nai": {
          "hiragana": "てつだわない",
          "reading": "테츠다와나이"
        },
        "ta": {
          "hiragana": "てつだった",
          "reading": "테츠닷타"
        },
        "masu_past": {
          "hiragana": "てつだいました",
          "reading": "테츠다이마시타"
        },
        "te": {
          "hiragana": "てつだって",
          "reading": "테츠닷테"
        }
      },
      "example": {
        "jp_hiragana": "おもい から わたし が てつだう よ",
        "jp_kanji": "重い から 私 が 手伝う よ",
        "reading": "오모이 카라 와타시 가 테츠다우 요",
        "kr_natural": "무거우니까 내가 들어줄게!"
      }
    },
    {
      "id": "verb-42",
      "group": 1,
      "isException": false,
      "meaning": "노래하다",
      "kanji": {
        "dict": "歌う",
        "masu": "歌います",
        "nai": "歌わない",
        "ta": "歌った",
        "masu_past": "歌いました",
        "te": "歌って"
      },
      "ruleNote": "어미 う → い(ます) / わ(ない) / った(た)",
      "forms": {
        "dict": {
          "hiragana": "うたう",
          "reading": "우타우"
        },
        "masu": {
          "hiragana": "うたいます",
          "reading": "우타이마스"
        },
        "nai": {
          "hiragana": "うたわない",
          "reading": "우타와나이"
        },
        "ta": {
          "hiragana": "うたった",
          "reading": "우탓타"
        },
        "masu_past": {
          "hiragana": "うたいました",
          "reading": "우타이마시타"
        },
        "te": {
          "hiragana": "うたって",
          "reading": "우탓테"
        }
      },
      "example": {
        "jp_hiragana": "きょう いっしょ に うたおう よ",
        "jp_kanji": "今日 一緒 に 歌おう よ",
        "reading": "쿄우 잇쇼 니 우타오우 요",
        "kr_natural": "오늘 같이 노래 부르러 가자!"
      }
    },
    {
      "id": "verb-43",
      "group": 1,
      "isException": false,
      "meaning": "배우다",
      "kanji": {
        "dict": "習う",
        "masu": "習います",
        "nai": "習わない",
        "ta": "習った",
        "masu_past": "習いました",
        "te": "習って"
      },
      "ruleNote": "어미 う → い(ます) / わ(ない) / った(た)",
      "forms": {
        "dict": {
          "hiragana": "ならう",
          "reading": "나라우"
        },
        "masu": {
          "hiragana": "ならいます",
          "reading": "나라이마스"
        },
        "nai": {
          "hiragana": "ならわない",
          "reading": "나라와나이"
        },
        "ta": {
          "hiragana": "ならった",
          "reading": "나랏타"
        },
        "masu_past": {
          "hiragana": "ならいました",
          "reading": "나라이마시타"
        },
        "te": {
          "hiragana": "ならって",
          "reading": "나랏테"
        }
      },
      "example": {
        "jp_hiragana": "せんせい に にほんご ならってる の",
        "jp_kanji": "先生 に 日本語 習ってる の",
        "reading": "센세이 니 니혼고 나랏테루 노",
        "kr_natural": "선생님한테 일본어 배우고 있어!"
      }
    },
    {
      "id": "verb-44",
      "group": 1,
      "isException": false,
      "meaning": "다르다 / 틀리다",
      "kanji": {
        "dict": "違う",
        "masu": "違います",
        "nai": "違わない",
        "ta": "違った",
        "masu_past": "違いました",
        "te": "違って"
      },
      "ruleNote": "어미 う → い(ます) / わ(ない) / った(た)",
      "forms": {
        "dict": {
          "hiragana": "ちがう",
          "reading": "치가우"
        },
        "masu": {
          "hiragana": "ちがいます",
          "reading": "치가이마스"
        },
        "nai": {
          "hiragana": "ちがわない",
          "reading": "치가와나이"
        },
        "ta": {
          "hiragana": "ちがった",
          "reading": "치갓타"
        },
        "masu_past": {
          "hiragana": "ちがいました",
          "reading": "치가이마시타"
        },
        "te": {
          "hiragana": "ちがって",
          "reading": "치갓테"
        }
      },
      "example": {
        "jp_hiragana": "あ それ は ちょっと ちがう よ",
        "jp_kanji": "あ それ は ちょっと 違う よ",
        "reading": "아 소레 와 촛토 치가우 요",
        "kr_natural": "아, 그건 좀 다른데!"
      }
    },
    {
      "id": "verb-45",
      "group": 1,
      "isException": false,
      "meaning": "헤매다 / 고민하다",
      "kanji": {
        "dict": "迷う",
        "masu": "迷います",
        "nai": "迷わない",
        "ta": "迷った",
        "masu_past": "迷いました",
        "te": "迷って"
      },
      "ruleNote": "어미 う → い(ます) / わ(ない) / った(た)",
      "forms": {
        "dict": {
          "hiragana": "まよう",
          "reading": "마요우"
        },
        "masu": {
          "hiragana": "まよいます",
          "reading": "마요이마스"
        },
        "nai": {
          "hiragana": "まよわない",
          "reading": "마요와나이"
        },
        "ta": {
          "hiragana": "まよった",
          "reading": "마욧타"
        },
        "masu_past": {
          "hiragana": "まよいました",
          "reading": "마요이마시타"
        },
        "te": {
          "hiragana": "まよって",
          "reading": "마욧테"
        }
      },
      "example": {
        "jp_hiragana": "なに たべる か めっちゃ まよう",
        "jp_kanji": "何 食べる か めっちゃ 迷う",
        "reading": "나니 타베루 카 멧챠 마요우",
        "kr_natural": "뭐 먹을지 진짜 고민돼!"
      }
    },
    {
      "id": "verb-46",
      "group": 1,
      "isException": false,
      "meaning": "걷다",
      "kanji": {
        "dict": "歩く",
        "masu": "歩きます",
        "nai": "歩かない",
        "ta": "歩いた",
        "masu_past": "歩きました",
        "te": "歩いて"
      },
      "ruleNote": "어미 く → き(ます) / か(ない) / いた(た)",
      "forms": {
        "dict": {
          "hiragana": "あるく",
          "reading": "아루쿠"
        },
        "masu": {
          "hiragana": "あるきます",
          "reading": "아루키마스"
        },
        "nai": {
          "hiragana": "あるかない",
          "reading": "아루카나이"
        },
        "ta": {
          "hiragana": "あるいた",
          "reading": "아루이타"
        },
        "masu_past": {
          "hiragana": "あるきました",
          "reading": "아루키마시타"
        },
        "te": {
          "hiragana": "あるいて",
          "reading": "아루이테"
        }
      },
      "example": {
        "jp_hiragana": "ちかい から あるいて いこう",
        "jp_kanji": "近い から 歩いて 行こう",
        "reading": "치카이 카라 아루이테 이코우",
        "kr_natural": "가까우니까 걸어가자!"
      }
    },
    {
      "id": "verb-47",
      "group": 1,
      "isException": false,
      "meaning": "일하다",
      "kanji": {
        "dict": "働く",
        "masu": "働きます",
        "nai": "働かない",
        "ta": "働いた",
        "masu_past": "働きました",
        "te": "働いて"
      },
      "ruleNote": "어미 く → き(ます) / か(ない) / いた(た)",
      "forms": {
        "dict": {
          "hiragana": "はたらく",
          "reading": "하타라쿠"
        },
        "masu": {
          "hiragana": "はたらきます",
          "reading": "하타라키마스"
        },
        "nai": {
          "hiragana": "はたらかない",
          "reading": "하타라카나이"
        },
        "ta": {
          "hiragana": "はたらいた",
          "reading": "하타라이타"
        },
        "masu_past": {
          "hiragana": "はたらきました",
          "reading": "하타라키마시타"
        },
        "te": {
          "hiragana": "はたらいて",
          "reading": "하타라이테"
        }
      },
      "example": {
        "jp_hiragana": "きょう は おそく まで はたらいた",
        "jp_kanji": "今日 は おそく まで 働いた",
        "reading": "쿄우 와 오소쿠 마데 하타라이타",
        "kr_natural": "오늘은 늦게까지 일했어"
      }
    },
    {
      "id": "verb-48",
      "group": 1,
      "isException": false,
      "meaning": "도착하다",
      "kanji": {
        "dict": "着く",
        "masu": "着きます",
        "nai": "着かない",
        "ta": "着いた",
        "masu_past": "着きました",
        "te": "着いて"
      },
      "ruleNote": "어미 く → き(ます) / か(ない) / いた(た)",
      "forms": {
        "dict": {
          "hiragana": "つく",
          "reading": "츠쿠"
        },
        "masu": {
          "hiragana": "つきます",
          "reading": "츠키마스"
        },
        "nai": {
          "hiragana": "つかない",
          "reading": "츠카나이"
        },
        "ta": {
          "hiragana": "ついた",
          "reading": "츠이타"
        },
        "masu_past": {
          "hiragana": "つきました",
          "reading": "츠키마시타"
        },
        "te": {
          "hiragana": "ついて",
          "reading": "츠이테"
        }
      },
      "example": {
        "jp_hiragana": "いま えき に ついた よ",
        "jp_kanji": "今 駅 に 着いた よ",
        "reading": "이마 에키 니 츠이타 요",
        "kr_natural": "방금 역에 도착했어!"
      }
    },
    {
      "id": "verb-49",
      "group": 1,
      "isException": false,
      "meaning": "놓다 / 두다",
      "kanji": {
        "dict": "置く",
        "masu": "置きます",
        "nai": "置かない",
        "ta": "置いた",
        "masu_past": "置きました",
        "te": "置いて"
      },
      "ruleNote": "어미 く → き(ます) / か(ない) / いた(た)",
      "forms": {
        "dict": {
          "hiragana": "おく",
          "reading": "오쿠"
        },
        "masu": {
          "hiragana": "おきます",
          "reading": "오키마스"
        },
        "nai": {
          "hiragana": "おかない",
          "reading": "오카나이"
        },
        "ta": {
          "hiragana": "おいた",
          "reading": "오이타"
        },
        "masu_past": {
          "hiragana": "おきました",
          "reading": "오키마시타"
        },
        "te": {
          "hiragana": "おいて",
          "reading": "오이테"
        }
      },
      "example": {
        "jp_hiragana": "かばん ここ に おいて いい？",
        "jp_kanji": "かばん ここ に 置いて いい？",
        "reading": "카반 코코 니 오이테 이이?",
        "kr_natural": "가방 여기 놔도 돼?"
      }
    },
    {
      "id": "verb-50",
      "group": 1,
      "isException": false,
      "meaning": "신다 / 입다(하의)",
      "kanji": {
        "dict": "履く",
        "masu": "履きます",
        "nai": "履かない",
        "ta": "履いた",
        "masu_past": "履きました",
        "te": "履いて"
      },
      "ruleNote": "어미 く → き(ます) / か(ない) / いた(た)",
      "forms": {
        "dict": {
          "hiragana": "はく",
          "reading": "하쿠"
        },
        "masu": {
          "hiragana": "はきます",
          "reading": "하키마스"
        },
        "nai": {
          "hiragana": "はかない",
          "reading": "하카나이"
        },
        "ta": {
          "hiragana": "はいた",
          "reading": "하이타"
        },
        "masu_past": {
          "hiragana": "はきました",
          "reading": "하키마시타"
        },
        "te": {
          "hiragana": "はいて",
          "reading": "하이테"
        }
      },
      "example": {
        "jp_hiragana": "あたらしい くつ はいて きた よ",
        "jp_kanji": "新しい 靴 履いて 来た よ",
        "reading": "아타라시이 쿠츠 하이테 키타 요",
        "kr_natural": "오늘 새 신발 신고 왔어!"
      }
    },
    {
      "id": "verb-51",
      "group": 1,
      "isException": false,
      "meaning": "벗다",
      "kanji": {
        "dict": "脱ぐ",
        "masu": "脱ぎます",
        "nai": "脱がない",
        "ta": "脱いだ",
        "masu_past": "脱ぎました",
        "te": "脱いで"
      },
      "ruleNote": "어미 ぐ → ぎ(ます) / が(ない) / いだ(た, 탁음!)",
      "forms": {
        "dict": {
          "hiragana": "ぬぐ",
          "reading": "누구"
        },
        "masu": {
          "hiragana": "ぬぎます",
          "reading": "누기마스"
        },
        "nai": {
          "hiragana": "ぬがない",
          "reading": "누가나이"
        },
        "ta": {
          "hiragana": "ぬいだ",
          "reading": "누이다"
        },
        "masu_past": {
          "hiragana": "ぬぎました",
          "reading": "누기마시타"
        },
        "te": {
          "hiragana": "ぬいで",
          "reading": "누이데"
        }
      },
      "example": {
        "jp_hiragana": "あつい から うわぎ ぬいで いい よ",
        "jp_kanji": "暑い から 上着 脱いで いい よ",
        "reading": "아츠이 카라 우와기 누이데 이이 요",
        "kr_natural": "더우면 겉옷 벗어도 돼!"
      }
    },
    {
      "id": "verb-52",
      "group": 1,
      "isException": false,
      "meaning": "내다 / 꺼내다",
      "kanji": {
        "dict": "出す",
        "masu": "出します",
        "nai": "出さない",
        "ta": "出した",
        "masu_past": "出しました",
        "te": "出して"
      },
      "ruleNote": "어미 す → し(ます) / さ(ない) / した(た)",
      "forms": {
        "dict": {
          "hiragana": "だす",
          "reading": "다스"
        },
        "masu": {
          "hiragana": "だします",
          "reading": "다시마스"
        },
        "nai": {
          "hiragana": "ださない",
          "reading": "다사나이"
        },
        "ta": {
          "hiragana": "だした",
          "reading": "다시타"
        },
        "masu_past": {
          "hiragana": "だしました",
          "reading": "다시마시타"
        },
        "te": {
          "hiragana": "だして",
          "reading": "다시테"
        }
      },
      "example": {
        "jp_hiragana": "しゅくだい もう だした？",
        "jp_kanji": "宿題 もう 出した？",
        "reading": "슈쿠다이 모우 다시타?",
        "kr_natural": "숙제 벌써 냈어?"
      }
    },
    {
      "id": "verb-53",
      "group": 1,
      "isException": false,
      "meaning": "끄다 / 지우다",
      "kanji": {
        "dict": "消す",
        "masu": "消します",
        "nai": "消さない",
        "ta": "消した",
        "masu_past": "消しました",
        "te": "消して"
      },
      "ruleNote": "어미 す → し(ます) / さ(ない) / した(た)",
      "forms": {
        "dict": {
          "hiragana": "けす",
          "reading": "케스"
        },
        "masu": {
          "hiragana": "けします",
          "reading": "케시마스"
        },
        "nai": {
          "hiragana": "けさない",
          "reading": "케사나이"
        },
        "ta": {
          "hiragana": "けした",
          "reading": "케시타"
        },
        "masu_past": {
          "hiragana": "けしました",
          "reading": "케시마시타"
        },
        "te": {
          "hiragana": "けして",
          "reading": "케시테"
        }
      },
      "example": {
        "jp_hiragana": "ねる まえ に でんき けして ね",
        "jp_kanji": "寝る 前 に 電気 消して ね",
        "reading": "네루 마에 니 덴키 케시테 네",
        "kr_natural": "자기 전에 불 끄고 자!"
      }
    },
    {
      "id": "verb-54",
      "group": 1,
      "isException": false,
      "meaning": "돌려주다",
      "kanji": {
        "dict": "返す",
        "masu": "返します",
        "nai": "返さない",
        "ta": "返した",
        "masu_past": "返しました",
        "te": "返して"
      },
      "ruleNote": "어미 す → し(ます) / さ(ない) / した(た)",
      "forms": {
        "dict": {
          "hiragana": "かえす",
          "reading": "카에스"
        },
        "masu": {
          "hiragana": "かえします",
          "reading": "카에시마스"
        },
        "nai": {
          "hiragana": "かえさない",
          "reading": "카에사나이"
        },
        "ta": {
          "hiragana": "かえした",
          "reading": "카에시타"
        },
        "masu_past": {
          "hiragana": "かえしました",
          "reading": "카에시마시타"
        },
        "te": {
          "hiragana": "かえして",
          "reading": "카에시테"
        }
      },
      "example": {
        "jp_hiragana": "かりた ほん あした かえす ね",
        "jp_kanji": "借りた 本 明日 返す ね",
        "reading": "카리타 혼 아시타 카에스 네",
        "kr_natural": "빌린 책 내일 돌려줄게!"
      }
    },
    {
      "id": "verb-55",
      "group": 1,
      "isException": false,
      "meaning": "찾다",
      "kanji": {
        "dict": "探す",
        "masu": "探します",
        "nai": "探さない",
        "ta": "探した",
        "masu_past": "探しました",
        "te": "探して"
      },
      "ruleNote": "어미 す → し(ます) / さ(ない) / した(た)",
      "forms": {
        "dict": {
          "hiragana": "さがす",
          "reading": "사가스"
        },
        "masu": {
          "hiragana": "さがします",
          "reading": "사가시마스"
        },
        "nai": {
          "hiragana": "さがさない",
          "reading": "사가사나이"
        },
        "ta": {
          "hiragana": "さがした",
          "reading": "사가시타"
        },
        "masu_past": {
          "hiragana": "さがしました",
          "reading": "사가시마시타"
        },
        "te": {
          "hiragana": "さがして",
          "reading": "사가시테"
        }
      },
      "example": {
        "jp_hiragana": "いま かぎ さがしてる の",
        "jp_kanji": "今 鍵 探してる の",
        "reading": "이마 카기 사가시테루 노",
        "kr_natural": "지금 열쇠 찾고 있어!"
      }
    },
    {
      "id": "verb-56",
      "group": 1,
      "isException": false,
      "meaning": "누르다 / 밀다",
      "kanji": {
        "dict": "押す",
        "masu": "押します",
        "nai": "押さない",
        "ta": "押した",
        "masu_past": "押しました",
        "te": "押して"
      },
      "ruleNote": "어미 す → し(ます) / さ(ない) / した(た)",
      "forms": {
        "dict": {
          "hiragana": "おす",
          "reading": "오스"
        },
        "masu": {
          "hiragana": "おします",
          "reading": "오시마스"
        },
        "nai": {
          "hiragana": "おさない",
          "reading": "오사나이"
        },
        "ta": {
          "hiragana": "おした",
          "reading": "오시타"
        },
        "masu_past": {
          "hiragana": "おしました",
          "reading": "오시마시타"
        },
        "te": {
          "hiragana": "おして",
          "reading": "오시테"
        }
      },
      "example": {
        "jp_hiragana": "ここ を ちょっと おして みて",
        "jp_kanji": "ここ を ちょっと 押して みて",
        "reading": "코코 오 촛토 오시테 미테",
        "kr_natural": "여기 잠깐 눌러 봐!"
      }
    },
    {
      "id": "verb-57",
      "group": 1,
      "isException": false,
      "meaning": "들다 / 챙기다",
      "kanji": {
        "dict": "持つ",
        "masu": "持ちます",
        "nai": "持たない",
        "ta": "持った",
        "masu_past": "持ちました",
        "te": "持って"
      },
      "ruleNote": "어미 つ → ち(ます) / た(ない) / った(た)",
      "forms": {
        "dict": {
          "hiragana": "もつ",
          "reading": "모츠"
        },
        "masu": {
          "hiragana": "もちます",
          "reading": "모치마스"
        },
        "nai": {
          "hiragana": "もたない",
          "reading": "모타나이"
        },
        "ta": {
          "hiragana": "もった",
          "reading": "못타"
        },
        "masu_past": {
          "hiragana": "もちました",
          "reading": "모치마시타"
        },
        "te": {
          "hiragana": "もって",
          "reading": "못테"
        }
      },
      "example": {
        "jp_hiragana": "あめ ふりそう だ から かさ もって",
        "jp_kanji": "雨 降りそう だ から 傘 持って",
        "reading": "아메 후리소우 다 카라 카사 못테",
        "kr_natural": "비 올 것 같으니까 우산 챙겨!"
      }
    },
    {
      "id": "verb-58",
      "group": 1,
      "isException": false,
      "meaning": "서다",
      "kanji": {
        "dict": "立つ",
        "masu": "立ちます",
        "nai": "立たない",
        "ta": "立った",
        "masu_past": "立ちました",
        "te": "立って"
      },
      "ruleNote": "어미 つ → ち(ます) / た(ない) / った(た)",
      "forms": {
        "dict": {
          "hiragana": "たつ",
          "reading": "타츠"
        },
        "masu": {
          "hiragana": "たちます",
          "reading": "타치마스"
        },
        "nai": {
          "hiragana": "たたない",
          "reading": "타타나이"
        },
        "ta": {
          "hiragana": "たった",
          "reading": "탓타"
        },
        "masu_past": {
          "hiragana": "たちました",
          "reading": "타치마시타"
        },
        "te": {
          "hiragana": "たって",
          "reading": "탓테"
        }
      },
      "example": {
        "jp_hiragana": "えき の まえ に たってる よ",
        "jp_kanji": "駅 の 前 に 立ってる よ",
        "reading": "에키 노 마에 니 탓테루 요",
        "kr_natural": "역 앞에 서 있어!"
      }
    },
    {
      "id": "verb-59",
      "group": 1,
      "isException": false,
      "meaning": "살다",
      "kanji": {
        "dict": "住む",
        "masu": "住みます",
        "nai": "住まない",
        "ta": "住んだ",
        "masu_past": "住みました",
        "te": "住んで"
      },
      "ruleNote": "어미 む → み(ます) / ま(ない) / んだ(た, 탁음!)",
      "forms": {
        "dict": {
          "hiragana": "すむ",
          "reading": "스무"
        },
        "masu": {
          "hiragana": "すみます",
          "reading": "스미마스"
        },
        "nai": {
          "hiragana": "すまない",
          "reading": "스마나이"
        },
        "ta": {
          "hiragana": "すんだ",
          "reading": "슨다"
        },
        "masu_past": {
          "hiragana": "すみました",
          "reading": "스미마시타"
        },
        "te": {
          "hiragana": "すんで",
          "reading": "슨데"
        }
      },
      "example": {
        "jp_hiragana": "いま どこ に すんでる の？",
        "jp_kanji": "今 どこ に 住んでる の？",
        "reading": "이마 도코 니 슨데루 노?",
        "kr_natural": "지금 어디 살아?"
      }
    },
    {
      "id": "verb-60",
      "group": 1,
      "isException": false,
      "meaning": "부탁하다",
      "kanji": {
        "dict": "頼む",
        "masu": "頼みます",
        "nai": "頼まない",
        "ta": "頼んだ",
        "masu_past": "頼みました",
        "te": "頼んで"
      },
      "ruleNote": "어미 む → み(ます) / ま(ない) / んだ(た, 탁음!)",
      "forms": {
        "dict": {
          "hiragana": "たのむ",
          "reading": "타노무"
        },
        "masu": {
          "hiragana": "たのみます",
          "reading": "타노미마스"
        },
        "nai": {
          "hiragana": "たのまない",
          "reading": "타노마나이"
        },
        "ta": {
          "hiragana": "たのんだ",
          "reading": "타논다"
        },
        "masu_past": {
          "hiragana": "たのみました",
          "reading": "타노미마시타"
        },
        "te": {
          "hiragana": "たのんで",
          "reading": "타논데"
        }
      },
      "example": {
        "jp_hiragana": "あした の こと たのむ ね",
        "jp_kanji": "明日 の こと 頼む ね",
        "reading": "아시타 노 코토 타노무 네",
        "kr_natural": "내일 일 잘 부탁해!"
      }
    },
    {
      "id": "verb-61",
      "group": 1,
      "isException": false,
      "meaning": "부르다",
      "kanji": {
        "dict": "呼ぶ",
        "masu": "呼びます",
        "nai": "呼ばない",
        "ta": "呼んだ",
        "masu_past": "呼びました",
        "te": "呼んで"
      },
      "ruleNote": "어미 ぶ → び(ます) / ば(ない) / んだ(た, 탁음!)",
      "forms": {
        "dict": {
          "hiragana": "よぶ",
          "reading": "요부"
        },
        "masu": {
          "hiragana": "よびます",
          "reading": "요비마스"
        },
        "nai": {
          "hiragana": "よばない",
          "reading": "요바나이"
        },
        "ta": {
          "hiragana": "よんだ",
          "reading": "욘다"
        },
        "masu_past": {
          "hiragana": "よびました",
          "reading": "요비마시타"
        },
        "te": {
          "hiragana": "よんで",
          "reading": "욘데"
        }
      },
      "example": {
        "jp_hiragana": "おわったら よんで ね",
        "jp_kanji": "終わったら 呼んで ね",
        "reading": "오왓타라 욘데 네",
        "kr_natural": "끝나면 불러 줘!"
      }
    },
    {
      "id": "verb-62",
      "group": 1,
      "isException": false,
      "meaning": "고르다",
      "kanji": {
        "dict": "選ぶ",
        "masu": "選びます",
        "nai": "選ばない",
        "ta": "選んだ",
        "masu_past": "選びました",
        "te": "選んで"
      },
      "ruleNote": "어미 ぶ → び(ます) / ば(ない) / んだ(た, 탁음!)",
      "forms": {
        "dict": {
          "hiragana": "えらぶ",
          "reading": "에라부"
        },
        "masu": {
          "hiragana": "えらびます",
          "reading": "에라비마스"
        },
        "nai": {
          "hiragana": "えらばない",
          "reading": "에라바나이"
        },
        "ta": {
          "hiragana": "えらんだ",
          "reading": "에란다"
        },
        "masu_past": {
          "hiragana": "えらびました",
          "reading": "에라비마시타"
        },
        "te": {
          "hiragana": "えらんで",
          "reading": "에란데"
        }
      },
      "example": {
        "jp_hiragana": "すき な いろ えらんで いい よ",
        "jp_kanji": "好き な 色 選んで いい よ",
        "reading": "스키 나 이로 에란데 이이 요",
        "kr_natural": "맘에 드는 색 골라도 돼!"
      }
    },
    {
      "id": "verb-63",
      "group": 1,
      "isException": false,
      "meaning": "있다 (사물·장소)",
      "kanji": {
        "dict": "ある",
        "masu": "あります",
        "nai": "ない",
        "ta": "あった",
        "masu_past": "ありました",
        "te": "あって"
      },
      "ruleNote": "⚠️ 특수 예외! 부정은 あらない❌ → ない⭕",
      "forms": {
        "dict": {
          "hiragana": "ある",
          "reading": "아루"
        },
        "masu": {
          "hiragana": "あります",
          "reading": "아리마스"
        },
        "nai": {
          "hiragana": "ない",
          "reading": "나이"
        },
        "ta": {
          "hiragana": "あった",
          "reading": "앗타"
        },
        "masu_past": {
          "hiragana": "ありました",
          "reading": "아리마시타"
        },
        "te": {
          "hiragana": "あって",
          "reading": "앗테"
        }
      },
      "example": {
        "jp_hiragana": "ちかく に いい おみせ ある よ",
        "jp_kanji": "近く に いい お店 ある よ",
        "reading": "치카쿠 니 이이 오미세 아루 요",
        "kr_natural": "근처에 괜찮은 가게 있어!"
      }
    },
    {
      "id": "verb-64",
      "group": 1,
      "isException": false,
      "meaning": "되다",
      "kanji": {
        "dict": "なる",
        "masu": "なります",
        "nai": "ならない",
        "ta": "なった",
        "masu_past": "なりました",
        "te": "なって"
      },
      "ruleNote": "る 앞이 な(a단)라서 1그룹! る → り / ら / った",
      "forms": {
        "dict": {
          "hiragana": "なる",
          "reading": "나루"
        },
        "masu": {
          "hiragana": "なります",
          "reading": "나리마스"
        },
        "nai": {
          "hiragana": "ならない",
          "reading": "나라나이"
        },
        "ta": {
          "hiragana": "なった",
          "reading": "낫타"
        },
        "masu_past": {
          "hiragana": "なりました",
          "reading": "나리마시타"
        },
        "te": {
          "hiragana": "なって",
          "reading": "낫테"
        }
      },
      "example": {
        "jp_hiragana": "もう すこし で じかん に なる よ",
        "jp_kanji": "もう 少し で 時間 に なる よ",
        "reading": "모우 스코시 데 지칸 니 나루 요",
        "kr_natural": "이제 곧 시간 다 돼 가!"
      }
    },
    {
      "id": "verb-65",
      "group": 1,
      "isException": false,
      "meaning": "만들다",
      "kanji": {
        "dict": "作る",
        "masu": "作ります",
        "nai": "作らない",
        "ta": "作った",
        "masu_past": "作りました",
        "te": "作って"
      },
      "ruleNote": "る 앞이 く(u단)라서 1그룹! る → り / ら / った",
      "forms": {
        "dict": {
          "hiragana": "つくる",
          "reading": "츠쿠루"
        },
        "masu": {
          "hiragana": "つくります",
          "reading": "츠쿠리마스"
        },
        "nai": {
          "hiragana": "つくらない",
          "reading": "츠쿠라나이"
        },
        "ta": {
          "hiragana": "つくった",
          "reading": "츠쿳타"
        },
        "masu_past": {
          "hiragana": "つくりました",
          "reading": "츠쿠리마시타"
        },
        "te": {
          "hiragana": "つくって",
          "reading": "츠쿳테"
        }
      },
      "example": {
        "jp_hiragana": "きょう の よる ごはん つくる ね",
        "jp_kanji": "今日 の 夜 ご飯 作る ね",
        "reading": "쿄우 노 요루 고한 츠쿠루 네",
        "kr_natural": "오늘 저녁은 내가 만들게!"
      }
    },
    {
      "id": "verb-66",
      "group": 1,
      "isException": false,
      "meaning": "끝나다",
      "kanji": {
        "dict": "終わる",
        "masu": "終ります",
        "nai": "終らない",
        "ta": "終った",
        "masu_past": "終りました",
        "te": "終って"
      },
      "ruleNote": "る 앞이 わ(a단)라서 1그룹! る → り / ら / った",
      "forms": {
        "dict": {
          "hiragana": "おわる",
          "reading": "오와루"
        },
        "masu": {
          "hiragana": "おわります",
          "reading": "오와리마스"
        },
        "nai": {
          "hiragana": "おわらない",
          "reading": "오와라나이"
        },
        "ta": {
          "hiragana": "おわった",
          "reading": "오왓타"
        },
        "masu_past": {
          "hiragana": "おわりました",
          "reading": "오와리마시타"
        },
        "te": {
          "hiragana": "おわって",
          "reading": "오왓테"
        }
      },
      "example": {
        "jp_hiragana": "しごと いま おわった よ",
        "jp_kanji": "仕事 今 終わった よ",
        "reading": "시고토 이마 오왓타 요",
        "kr_natural": "방금 일 끝났어!"
      }
    },
    {
      "id": "verb-67",
      "group": 1,
      "isException": false,
      "meaning": "타다",
      "kanji": {
        "dict": "乗る",
        "masu": "乗ります",
        "nai": "乗らない",
        "ta": "乗った",
        "masu_past": "乗りました",
        "te": "乗って"
      },
      "ruleNote": "る 앞이 の(o단)라서 1그룹! る → り / ら / った",
      "forms": {
        "dict": {
          "hiragana": "のる",
          "reading": "노루"
        },
        "masu": {
          "hiragana": "のります",
          "reading": "노리마스"
        },
        "nai": {
          "hiragana": "のらない",
          "reading": "노라나이"
        },
        "ta": {
          "hiragana": "のった",
          "reading": "놋타"
        },
        "masu_past": {
          "hiragana": "のりました",
          "reading": "노리마시타"
        },
        "te": {
          "hiragana": "のって",
          "reading": "놋테"
        }
      },
      "example": {
        "jp_hiragana": "いま でんしゃ に のった よ",
        "jp_kanji": "今 電車 に 乗った よ",
        "reading": "이마 덴샤 니 놋타 요",
        "kr_natural": "지금 지하철 탔어!"
      }
    },
    {
      "id": "verb-68",
      "group": 1,
      "isException": false,
      "meaning": "보내다",
      "kanji": {
        "dict": "送る",
        "masu": "送ります",
        "nai": "送らない",
        "ta": "送った",
        "masu_past": "送りました",
        "te": "送って"
      },
      "ruleNote": "る 앞이 く(u단)라서 1그룹! る → り / ら / った",
      "forms": {
        "dict": {
          "hiragana": "おくる",
          "reading": "오쿠루"
        },
        "masu": {
          "hiragana": "おくります",
          "reading": "오쿠리마스"
        },
        "nai": {
          "hiragana": "おくらない",
          "reading": "오쿠라나이"
        },
        "ta": {
          "hiragana": "おくった",
          "reading": "오쿳타"
        },
        "masu_past": {
          "hiragana": "おくりました",
          "reading": "오쿠리마시타"
        },
        "te": {
          "hiragana": "おくって",
          "reading": "오쿳테"
        }
      },
      "example": {
        "jp_hiragana": "あと で しゃしん おくる ね",
        "jp_kanji": "後 で 写真 送る ね",
        "reading": "아토 데 샤신 오쿠루 네",
        "kr_natural": "이따가 사진 보내 줄게!"
      }
    },
    {
      "id": "verb-69",
      "group": 1,
      "isException": true,
      "meaning": "필요하다 (※いる=있다와 구분!)",
      "kanji": {
        "dict": "要る",
        "masu": "要ります",
        "nai": "要らない",
        "ta": "要った",
        "masu_past": "要りました",
        "te": "要って"
      },
      "ruleNote": "⚠️ 예외! いる(필요하다)는 1그룹 (いらない/いった)! (2그룹 いる=있다)",
      "forms": {
        "dict": {
          "hiragana": "いる",
          "reading": "이루"
        },
        "masu": {
          "hiragana": "いります",
          "reading": "이리마스"
        },
        "nai": {
          "hiragana": "いらない",
          "reading": "이라나이"
        },
        "ta": {
          "hiragana": "いった",
          "reading": "잇타"
        },
        "masu_past": {
          "hiragana": "いりました",
          "reading": "이리마시타"
        },
        "te": {
          "hiragana": "いって",
          "reading": "잇테"
        }
      },
      "example": {
        "jp_hiragana": "これ まだ いる？",
        "jp_kanji": "これ まだ 要る？",
        "reading": "코레 마다 이루?",
        "kr_natural": "이거 아직 필요해?"
      }
    },
    {
      "id": "verb-70",
      "group": 1,
      "isException": true,
      "meaning": "줄어들다",
      "kanji": {
        "dict": "減る",
        "masu": "減ります",
        "nai": "減らない",
        "ta": "減った",
        "masu_past": "減りました",
        "te": "減って"
      },
      "ruleNote": "⚠️ 예외! える로 끝나지만 1그룹이에요 (へらない/へった)",
      "forms": {
        "dict": {
          "hiragana": "へる",
          "reading": "헤루"
        },
        "masu": {
          "hiragana": "へります",
          "reading": "헤리마스"
        },
        "nai": {
          "hiragana": "へらない",
          "reading": "헤라나이"
        },
        "ta": {
          "hiragana": "へった",
          "reading": "헷타"
        },
        "masu_past": {
          "hiragana": "へりました",
          "reading": "헤리마시타"
        },
        "te": {
          "hiragana": "へって",
          "reading": "헷테"
        }
      },
      "example": {
        "jp_hiragana": "おなか めっちゃ へった",
        "jp_kanji": "お腹 めっちゃ 減った",
        "reading": "오나카 멧챠 헷타",
        "kr_natural": "아, 배고파 죽겠어!"
      }
    },
    {
      "id": "verb-71",
      "group": 1,
      "isException": true,
      "meaning": "미끄러지다",
      "kanji": {
        "dict": "滑る",
        "masu": "滑ります",
        "nai": "滑らない",
        "ta": "滑った",
        "masu_past": "滑りました",
        "te": "滑って"
      },
      "ruleNote": "⚠️ 예외! える로 끝나지만 1그룹이에요 (すべらない/すべった)",
      "forms": {
        "dict": {
          "hiragana": "すべる",
          "reading": "스베루"
        },
        "masu": {
          "hiragana": "すべります",
          "reading": "스베리마스"
        },
        "nai": {
          "hiragana": "すべらない",
          "reading": "스베라나이"
        },
        "ta": {
          "hiragana": "すべった",
          "reading": "스벳타"
        },
        "masu_past": {
          "hiragana": "すべりました",
          "reading": "스베리마시타"
        },
        "te": {
          "hiragana": "すべって",
          "reading": "스벳테"
        }
      },
      "example": {
        "jp_hiragana": "あめ で みち すべる から きをつけて",
        "jp_kanji": "雨 で 道 滑る から 気を付けて",
        "reading": "아메 데 미치 스베루 카라 키오 츠케테",
        "kr_natural": "비 와서 길 미끄러우니까 조심해!"
      }
    },
    {
      "id": "verb-72",
      "group": 1,
      "isException": true,
      "meaning": "초조해하다 / 당황하다",
      "kanji": {
        "dict": "焦る",
        "masu": "焦ります",
        "nai": "焦らない",
        "ta": "焦った",
        "masu_past": "焦りました",
        "te": "焦って"
      },
      "ruleNote": "⚠️ 예외! える로 끝나지만 1그룹이에요 (あせらない/あせった)",
      "forms": {
        "dict": {
          "hiragana": "あせる",
          "reading": "아세루"
        },
        "masu": {
          "hiragana": "あせります",
          "reading": "아세리마스"
        },
        "nai": {
          "hiragana": "あせらない",
          "reading": "아세라나이"
        },
        "ta": {
          "hiragana": "あせった",
          "reading": "아셋타"
        },
        "masu_past": {
          "hiragana": "あせりました",
          "reading": "아세리마시타"
        },
        "te": {
          "hiragana": "あせって",
          "reading": "아셋테"
        }
      },
      "example": {
        "jp_hiragana": "あせらない で ゆっくり やって ね",
        "jp_kanji": "焦らない で ゆっくり やって ね",
        "reading": "아세라나이 데 윳쿠리 얏테 네",
        "kr_natural": "조급해하지 말고 천천히 해!"
      }
    },
    {
      "id": "verb-73",
      "group": 1,
      "isException": true,
      "meaning": "꽉 쥐다 / 잡다",
      "kanji": {
        "dict": "握る",
        "masu": "握ります",
        "nai": "握らない",
        "ta": "握った",
        "masu_past": "握りました",
        "te": "握って"
      },
      "ruleNote": "⚠️ 예외! いる로 끝나지만 1그룹이에요 (にぎらない/にぎった)",
      "forms": {
        "dict": {
          "hiragana": "にぎる",
          "reading": "니기루"
        },
        "masu": {
          "hiragana": "にぎります",
          "reading": "니기리마스"
        },
        "nai": {
          "hiragana": "にぎらない",
          "reading": "니기라나이"
        },
        "ta": {
          "hiragana": "にぎった",
          "reading": "니깃타"
        },
        "masu_past": {
          "hiragana": "にぎりました",
          "reading": "니기리마시타"
        },
        "te": {
          "hiragana": "にぎって",
          "reading": "니깃테"
        }
      },
      "example": {
        "jp_hiragana": "しっかり て を にぎって ね",
        "jp_kanji": "しっかり 手 を 握って ね",
        "reading": "싯카리 테 오 니깃테 네",
        "kr_natural": "손 꼭 잡아!"
      }
    },
    {
      "id": "verb-74",
      "group": 1,
      "isException": true,
      "meaning": "발로 차다",
      "kanji": {
        "dict": "蹴る",
        "masu": "蹴ります",
        "nai": "蹴らない",
        "ta": "蹴った",
        "masu_past": "蹴りました",
        "te": "蹴って"
      },
      "ruleNote": "⚠️ 예외! える로 끝나지만 1그룹이에요 (けらない/けった)",
      "forms": {
        "dict": {
          "hiragana": "ける",
          "reading": "케루"
        },
        "masu": {
          "hiragana": "けります",
          "reading": "케리마스"
        },
        "nai": {
          "hiragana": "けらない",
          "reading": "케라나이"
        },
        "ta": {
          "hiragana": "けった",
          "reading": "켓타"
        },
        "masu_past": {
          "hiragana": "けりました",
          "reading": "케리마시타"
        },
        "te": {
          "hiragana": "けって",
          "reading": "켓테"
        }
      },
      "example": {
        "jp_hiragana": "こいし を かるく けった よ",
        "jp_kanji": "小石 を 軽く 蹴った よ",
        "reading": "코이시 오 카루쿠 켓타 요",
        "kr_natural": "돌멩이를 가볍게 찼어!"
      }
    },
    {
      "id": "verb-75",
      "group": 2,
      "isException": false,
      "meaning": "있다 (사람·동물, ※いる=필요하다와 구분!)",
      "kanji": {
        "dict": "居る",
        "masu": "居ます",
        "nai": "居ない",
        "ta": "居た",
        "masu_past": "居ました",
        "te": "居て"
      },
      "ruleNote": "2그룹(いる): 끝의 る만 떼고 ます/ない/た! (1그룹 いる=필요하다)",
      "forms": {
        "dict": {
          "hiragana": "いる",
          "reading": "이루"
        },
        "masu": {
          "hiragana": "います",
          "reading": "이마스"
        },
        "nai": {
          "hiragana": "いない",
          "reading": "이나이"
        },
        "ta": {
          "hiragana": "いた",
          "reading": "이타"
        },
        "masu_past": {
          "hiragana": "いました",
          "reading": "이마시타"
        },
        "te": {
          "hiragana": "いて",
          "reading": "이테"
        }
      },
      "example": {
        "jp_hiragana": "いま いえ に いる よ",
        "jp_kanji": "今 家 に 居る よ",
        "reading": "이마 이에 니 이루 요",
        "kr_natural": "지금 집에 있어!"
      }
    },
    {
      "id": "verb-76",
      "group": 2,
      "isException": false,
      "meaning": "입다 (상의)",
      "kanji": {
        "dict": "着る",
        "masu": "着ます",
        "nai": "着ない",
        "ta": "着た",
        "masu_past": "着ました",
        "te": "着て"
      },
      "ruleNote": "2그룹(いる): 끝의 る만 떼요! (1그룹 예외 きる=자르다와 구분)",
      "forms": {
        "dict": {
          "hiragana": "きる",
          "reading": "키루"
        },
        "masu": {
          "hiragana": "きます",
          "reading": "키마스"
        },
        "nai": {
          "hiragana": "きない",
          "reading": "키나이"
        },
        "ta": {
          "hiragana": "きた",
          "reading": "키타"
        },
        "masu_past": {
          "hiragana": "きました",
          "reading": "키마시타"
        },
        "te": {
          "hiragana": "きて",
          "reading": "키테"
        }
      },
      "example": {
        "jp_hiragana": "きょう は あたたかい ふく きる ね",
        "jp_kanji": "今日 は 暖かい 服 着る ね",
        "reading": "쿄우 와 아타타카이 후쿠 키루 네",
        "kr_natural": "오늘은 따뜻한 옷 입고 갈게!"
      }
    },
    {
      "id": "verb-77",
      "group": 2,
      "isException": false,
      "meaning": "빌리다",
      "kanji": {
        "dict": "借りる",
        "masu": "借ます",
        "nai": "借ない",
        "ta": "借た",
        "masu_past": "借ました",
        "te": "借て"
      },
      "ruleNote": "2그룹(いる): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "かりる",
          "reading": "카리루"
        },
        "masu": {
          "hiragana": "かります",
          "reading": "카리마스"
        },
        "nai": {
          "hiragana": "かりない",
          "reading": "카리나이"
        },
        "ta": {
          "hiragana": "かりた",
          "reading": "카리타"
        },
        "masu_past": {
          "hiragana": "かりました",
          "reading": "카리마시타"
        },
        "te": {
          "hiragana": "かりて",
          "reading": "카리테"
        }
      },
      "example": {
        "jp_hiragana": "かさ ちょっと かりて いい？",
        "jp_kanji": "傘 ちょっと 借りて いい？",
        "reading": "카사 촛토 카리테 이이?",
        "kr_natural": "우산 잠깐만 빌려도 돼?"
      }
    },
    {
      "id": "verb-78",
      "group": 2,
      "isException": false,
      "meaning": "내리다",
      "kanji": {
        "dict": "降りる",
        "masu": "降ます",
        "nai": "降ない",
        "ta": "降た",
        "masu_past": "降ました",
        "te": "降て"
      },
      "ruleNote": "2그룹(いる): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "おりる",
          "reading": "오리루"
        },
        "masu": {
          "hiragana": "おります",
          "reading": "오리마스"
        },
        "nai": {
          "hiragana": "おりない",
          "reading": "오리나이"
        },
        "ta": {
          "hiragana": "おりた",
          "reading": "오리타"
        },
        "masu_past": {
          "hiragana": "おりました",
          "reading": "오리마시타"
        },
        "te": {
          "hiragana": "おりて",
          "reading": "오리테"
        }
      },
      "example": {
        "jp_hiragana": "つぎ の えき で おりる よ",
        "jp_kanji": "次 の 駅 で 降りる よ",
        "reading": "츠기 노 에키 데 오리루 요",
        "kr_natural": "다음 역에서 내려!"
      }
    },
    {
      "id": "verb-79",
      "group": 2,
      "isException": false,
      "meaning": "샤워하다 / 뒤집어쓰다",
      "kanji": {
        "dict": "浴びる",
        "masu": "浴ます",
        "nai": "浴ない",
        "ta": "浴た",
        "masu_past": "浴ました",
        "te": "浴て"
      },
      "ruleNote": "2그룹(いる): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "あびる",
          "reading": "아비루"
        },
        "masu": {
          "hiragana": "あびます",
          "reading": "아비마스"
        },
        "nai": {
          "hiragana": "あびない",
          "reading": "아비나이"
        },
        "ta": {
          "hiragana": "あびた",
          "reading": "아비타"
        },
        "masu_past": {
          "hiragana": "あびました",
          "reading": "아비마시타"
        },
        "te": {
          "hiragana": "あびて",
          "reading": "아비테"
        }
      },
      "example": {
        "jp_hiragana": "まず おゆ を あびて くる ね",
        "jp_kanji": "まず お湯 を 浴びて 来る ね",
        "reading": "마즈 오유 오 아비테 쿠루 네",
        "kr_natural": "먼저 따뜻하게 씻고 올게!"
      }
    },
    {
      "id": "verb-80",
      "group": 2,
      "isException": false,
      "meaning": "믿다",
      "kanji": {
        "dict": "信じる",
        "masu": "信ます",
        "nai": "信ない",
        "ta": "信た",
        "masu_past": "信ました",
        "te": "信て"
      },
      "ruleNote": "2그룹(いる): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "しんじる",
          "reading": "신지루"
        },
        "masu": {
          "hiragana": "しんじます",
          "reading": "신지마스"
        },
        "nai": {
          "hiragana": "しんじない",
          "reading": "신지나이"
        },
        "ta": {
          "hiragana": "しんじた",
          "reading": "신지타"
        },
        "masu_past": {
          "hiragana": "しんじました",
          "reading": "신지마시타"
        },
        "te": {
          "hiragana": "しんじて",
          "reading": "신지테"
        }
      },
      "example": {
        "jp_hiragana": "わたし は あなた を しんじてる よ",
        "jp_kanji": "私 は あなた を 信じてる よ",
        "reading": "와타시 와 아나타 오 신지테루 요",
        "kr_natural": "나는 너 믿어!"
      }
    },
    {
      "id": "verb-81",
      "group": 2,
      "isException": false,
      "meaning": "보여주다",
      "kanji": {
        "dict": "見せる",
        "masu": "見ます",
        "nai": "見ない",
        "ta": "見た",
        "masu_past": "見ました",
        "te": "見て"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "みせる",
          "reading": "미세루"
        },
        "masu": {
          "hiragana": "みせます",
          "reading": "미세마스"
        },
        "nai": {
          "hiragana": "みせない",
          "reading": "미세나이"
        },
        "ta": {
          "hiragana": "みせた",
          "reading": "미세타"
        },
        "masu_past": {
          "hiragana": "みせました",
          "reading": "미세마시타"
        },
        "te": {
          "hiragana": "みせて",
          "reading": "미세테"
        }
      },
      "example": {
        "jp_hiragana": "さっき の しゃしん みせて",
        "jp_kanji": "さっき の 写真 見せて",
        "reading": "삿키 노 샤신 미세테",
        "kr_natural": "아까 찍은 사진 보여 줘!"
      }
    },
    {
      "id": "verb-82",
      "group": 2,
      "isException": false,
      "meaning": "주다",
      "kanji": {
        "dict": "あげる",
        "masu": "あげます",
        "nai": "あげない",
        "ta": "あげた",
        "masu_past": "あげました",
        "te": "あげて"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "あげる",
          "reading": "아게루"
        },
        "masu": {
          "hiragana": "あげます",
          "reading": "아게마스"
        },
        "nai": {
          "hiragana": "あげない",
          "reading": "아게나이"
        },
        "ta": {
          "hiragana": "あげた",
          "reading": "아게타"
        },
        "masu_past": {
          "hiragana": "あげました",
          "reading": "아게마시타"
        },
        "te": {
          "hiragana": "あげて",
          "reading": "아게테"
        }
      },
      "example": {
        "jp_hiragana": "あと で おかし あげる ね",
        "jp_kanji": "後 で お菓子 あげる ね",
        "reading": "아토 데 오카시 아게루 네",
        "kr_natural": "이따가 과자 줄게!"
      }
    },
    {
      "id": "verb-83",
      "group": 2,
      "isException": false,
      "meaning": "(나에게) 주다",
      "kanji": {
        "dict": "くれる",
        "masu": "くれます",
        "nai": "くれない",
        "ta": "くれた",
        "masu_past": "くれました",
        "te": "くれて"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "くれる",
          "reading": "쿠레루"
        },
        "masu": {
          "hiragana": "くれます",
          "reading": "쿠레마스"
        },
        "nai": {
          "hiragana": "くれない",
          "reading": "쿠레나이"
        },
        "ta": {
          "hiragana": "くれた",
          "reading": "쿠레타"
        },
        "masu_past": {
          "hiragana": "くれました",
          "reading": "쿠레마시타"
        },
        "te": {
          "hiragana": "くれて",
          "reading": "쿠레테"
        }
      },
      "example": {
        "jp_hiragana": "おしえて くれて ありがとう",
        "jp_kanji": "教えて くれて ありがとう",
        "reading": "오시에테 쿠레테 아리가토우",
        "kr_natural": "알려 줘서 고마워!"
      }
    },
    {
      "id": "verb-84",
      "group": 2,
      "isException": false,
      "meaning": "넣다",
      "kanji": {
        "dict": "入れる",
        "masu": "入ます",
        "nai": "入ない",
        "ta": "入た",
        "masu_past": "入ました",
        "te": "入て"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "いれる",
          "reading": "이레루"
        },
        "masu": {
          "hiragana": "いれます",
          "reading": "이레마스"
        },
        "nai": {
          "hiragana": "いれない",
          "reading": "이레나이"
        },
        "ta": {
          "hiragana": "いれた",
          "reading": "이레타"
        },
        "masu_past": {
          "hiragana": "いれました",
          "reading": "이레마시타"
        },
        "te": {
          "hiragana": "いれて",
          "reading": "이레테"
        }
      },
      "example": {
        "jp_hiragana": "かばん に いれて おく ね",
        "jp_kanji": "かばん に 入れて おく ね",
        "reading": "카반 니 이레테 오쿠 네",
        "kr_natural": "가방에 넣어 둘게!"
      }
    },
    {
      "id": "verb-85",
      "group": 2,
      "isException": false,
      "meaning": "켜다 / 붙이다",
      "kanji": {
        "dict": "付ける",
        "masu": "付ます",
        "nai": "付ない",
        "ta": "付た",
        "masu_past": "付ました",
        "te": "付て"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "つける",
          "reading": "츠케루"
        },
        "masu": {
          "hiragana": "つけます",
          "reading": "츠케마스"
        },
        "nai": {
          "hiragana": "つけない",
          "reading": "츠케나이"
        },
        "ta": {
          "hiragana": "つけた",
          "reading": "츠케타"
        },
        "masu_past": {
          "hiragana": "つけました",
          "reading": "츠케마시타"
        },
        "te": {
          "hiragana": "つけて",
          "reading": "츠케테"
        }
      },
      "example": {
        "jp_hiragana": "くらい から でんき つける ね",
        "jp_kanji": "暗い から 電気 付ける ね",
        "reading": "쿠라이 카라 덴키 츠케루 네",
        "kr_natural": "어두우니까 불 켤게!"
      }
    },
    {
      "id": "verb-86",
      "group": 2,
      "isException": false,
      "meaning": "걸다 / 안경 쓰다",
      "kanji": {
        "dict": "かける",
        "masu": "かけます",
        "nai": "かけない",
        "ta": "かけた",
        "masu_past": "かけました",
        "te": "かけて"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "かける",
          "reading": "카케루"
        },
        "masu": {
          "hiragana": "かけます",
          "reading": "카케마스"
        },
        "nai": {
          "hiragana": "かけない",
          "reading": "카케나이"
        },
        "ta": {
          "hiragana": "かけた",
          "reading": "카케타"
        },
        "masu_past": {
          "hiragana": "かけました",
          "reading": "카케마시타"
        },
        "te": {
          "hiragana": "かけて",
          "reading": "카케테"
        }
      },
      "example": {
        "jp_hiragana": "あと で でんわ かける ね",
        "jp_kanji": "後 で 電話 かける ね",
        "reading": "아토 데 덴와 카케루 네",
        "kr_natural": "이따가 전화 걸게!"
      }
    },
    {
      "id": "verb-87",
      "group": 2,
      "isException": false,
      "meaning": "그만두다",
      "kanji": {
        "dict": "やめる",
        "masu": "やめます",
        "nai": "やめない",
        "ta": "やめた",
        "masu_past": "やめました",
        "te": "やめて"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "やめる",
          "reading": "야메루"
        },
        "masu": {
          "hiragana": "やめます",
          "reading": "야메마스"
        },
        "nai": {
          "hiragana": "やめない",
          "reading": "야메나이"
        },
        "ta": {
          "hiragana": "やめた",
          "reading": "야메타"
        },
        "masu_past": {
          "hiragana": "やめました",
          "reading": "야메마시타"
        },
        "te": {
          "hiragana": "やめて",
          "reading": "야메테"
        }
      },
      "example": {
        "jp_hiragana": "きょう は やめて おこう",
        "jp_kanji": "今日 は やめて おこう",
        "reading": "쿄우 와 야메테 오코우",
        "kr_natural": "오늘은 그냥 쉬자(하지 말자)!"
      }
    },
    {
      "id": "verb-88",
      "group": 2,
      "isException": false,
      "meaning": "피곤하다 / 지치다",
      "kanji": {
        "dict": "疲れる",
        "masu": "疲ます",
        "nai": "疲ない",
        "ta": "疲た",
        "masu_past": "疲ました",
        "te": "疲て"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "つかれる",
          "reading": "츠카레루"
        },
        "masu": {
          "hiragana": "つかれます",
          "reading": "츠카레마스"
        },
        "nai": {
          "hiragana": "つかれない",
          "reading": "츠카레나이"
        },
        "ta": {
          "hiragana": "つかれた",
          "reading": "츠카레타"
        },
        "masu_past": {
          "hiragana": "つかれました",
          "reading": "츠카레마시타"
        },
        "te": {
          "hiragana": "つかれて",
          "reading": "츠카레테"
        }
      },
      "example": {
        "jp_hiragana": "きょう ほんと に つかれた",
        "jp_kanji": "今日 本当 に 疲れた",
        "reading": "쿄우 혼토 니 츠카레타",
        "kr_natural": "오늘 진짜 힘들었어"
      }
    },
    {
      "id": "verb-89",
      "group": 2,
      "isException": false,
      "meaning": "정하다 / 결정하다",
      "kanji": {
        "dict": "決める",
        "masu": "決ます",
        "nai": "決ない",
        "ta": "決た",
        "masu_past": "決ました",
        "te": "決て"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "きめる",
          "reading": "키메루"
        },
        "masu": {
          "hiragana": "きめます",
          "reading": "키메마스"
        },
        "nai": {
          "hiragana": "きめない",
          "reading": "키메나이"
        },
        "ta": {
          "hiragana": "きめた",
          "reading": "키메타"
        },
        "masu_past": {
          "hiragana": "きめました",
          "reading": "키메마시타"
        },
        "te": {
          "hiragana": "きめて",
          "reading": "키메테"
        }
      },
      "example": {
        "jp_hiragana": "あした の ばしょ もう きめた？",
        "jp_kanji": "明日 の 場所 もう 決めた？",
        "reading": "아시타 노 바쇼 모우 키메타?",
        "kr_natural": "내일 만날 곳 벌써 정했어?"
      }
    },
    {
      "id": "verb-90",
      "group": 2,
      "isException": false,
      "meaning": "찾아보다 / 검색하다",
      "kanji": {
        "dict": "調べる",
        "masu": "調ます",
        "nai": "調ない",
        "ta": "調た",
        "masu_past": "調ました",
        "te": "調て"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "しらべる",
          "reading": "시라베루"
        },
        "masu": {
          "hiragana": "しらべます",
          "reading": "시라베마스"
        },
        "nai": {
          "hiragana": "しらべない",
          "reading": "시라베나이"
        },
        "ta": {
          "hiragana": "しらべた",
          "reading": "시라베타"
        },
        "masu_past": {
          "hiragana": "しらべました",
          "reading": "시라베마시타"
        },
        "te": {
          "hiragana": "しらべて",
          "reading": "시라베테"
        }
      },
      "example": {
        "jp_hiragana": "いま すぐ しらべて みる ね",
        "jp_kanji": "今 すぐ 調べて みる ね",
        "reading": "이마 스구 시라베테 미루 네",
        "kr_natural": "지금 바로 찾아볼게!"
      }
    },
    {
      "id": "verb-91",
      "group": 2,
      "isException": false,
      "meaning": "생각하다 / 고민하다",
      "kanji": {
        "dict": "考える",
        "masu": "考ます",
        "nai": "考ない",
        "ta": "考た",
        "masu_past": "考ました",
        "te": "考て"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼고 ます / ない / た를 붙여요!",
      "forms": {
        "dict": {
          "hiragana": "かんがえる",
          "reading": "칸가에루"
        },
        "masu": {
          "hiragana": "かんがえます",
          "reading": "칸가에마스"
        },
        "nai": {
          "hiragana": "かんがえない",
          "reading": "칸가에나이"
        },
        "ta": {
          "hiragana": "かんがえた",
          "reading": "칸가에타"
        },
        "masu_past": {
          "hiragana": "かんがえました",
          "reading": "칸가에마시타"
        },
        "te": {
          "hiragana": "かんがえて",
          "reading": "칸가에테"
        }
      },
      "example": {
        "jp_hiragana": "ちょっと かんがえて みる ね",
        "jp_kanji": "ちょっと 考えて みる ね",
        "reading": "촛토 칸가에테 미루 네",
        "kr_natural": "좀 생각해 볼게!"
      }
    },
    {
      "id": "verb-92",
      "group": 2,
      "isException": false,
      "meaning": "바꾸다 (※かえる=귀가와 구분!)",
      "kanji": {
        "dict": "変える",
        "masu": "変ます",
        "nai": "変ない",
        "ta": "変た",
        "masu_past": "変ました",
        "te": "変て"
      },
      "ruleNote": "2그룹(える): 끝의 る만 떼요! (1그룹 예외 かえる=집에 가다와 구분)",
      "forms": {
        "dict": {
          "hiragana": "かえる",
          "reading": "카에루"
        },
        "masu": {
          "hiragana": "かえます",
          "reading": "카에마스"
        },
        "nai": {
          "hiragana": "かえない",
          "reading": "카에나이"
        },
        "ta": {
          "hiragana": "かえた",
          "reading": "카에타"
        },
        "masu_past": {
          "hiragana": "かえました",
          "reading": "카에마시타"
        },
        "te": {
          "hiragana": "かえて",
          "reading": "카에테"
        }
      },
      "example": {
        "jp_hiragana": "じかん すこし かえて も いい？",
        "jp_kanji": "時間 少し 変えて も いい？",
        "reading": "지칸 스코시 카에테 모 이이?",
        "kr_natural": "시간 좀 바꿔도 돼?"
      }
    },
    {
      "id": "verb-93",
      "group": 3,
      "isException": false,
      "meaning": "청소하다",
      "kanji": {
        "dict": "掃除 する",
        "masu": "掃除 します",
        "nai": "掃除 しない",
        "ta": "掃除 した",
        "masu_past": "掃除 しました",
        "te": "掃除 して"
      },
      "ruleNote": "3그룹(명사 + する): 뒤의 する만 します / しない / した로 바꿔요!",
      "forms": {
        "dict": {
          "hiragana": "そうじ する",
          "reading": "소우지 스루"
        },
        "masu": {
          "hiragana": "そうじ します",
          "reading": "소우지 시마스"
        },
        "nai": {
          "hiragana": "そうじ しない",
          "reading": "소우지 시나이"
        },
        "ta": {
          "hiragana": "そうじ した",
          "reading": "소우지 시타"
        },
        "masu_past": {
          "hiragana": "そうじ しました",
          "reading": "소우지 시마시타"
        },
        "te": {
          "hiragana": "そうじ して",
          "reading": "소우지 시테"
        }
      },
      "example": {
        "jp_hiragana": "しゅうまつ に へや そうじ した よ",
        "jp_kanji": "週末 に 部屋 掃除 した よ",
        "reading": "슈우마츠 니 헤야 소우지 시타 요",
        "kr_natural": "주말에 방 청소 싹 했어!"
      }
    },
    {
      "id": "verb-94",
      "group": 3,
      "isException": false,
      "meaning": "빨래하다",
      "kanji": {
        "dict": "洗濯 する",
        "masu": "洗濯 します",
        "nai": "洗濯 しない",
        "ta": "洗濯 した",
        "masu_past": "洗濯 しました",
        "te": "洗濯 して"
      },
      "ruleNote": "3그룹(명사 + する): 뒤의 する만 します / しない / した로 바꿔요!",
      "forms": {
        "dict": {
          "hiragana": "せんたく する",
          "reading": "센타쿠 스루"
        },
        "masu": {
          "hiragana": "せんたく します",
          "reading": "센타쿠 시마스"
        },
        "nai": {
          "hiragana": "せんたく しない",
          "reading": "센타쿠 시나이"
        },
        "ta": {
          "hiragana": "せんたく した",
          "reading": "센타쿠 시타"
        },
        "masu_past": {
          "hiragana": "せんたく しました",
          "reading": "센타쿠 시마시타"
        },
        "te": {
          "hiragana": "せんたく して",
          "reading": "센타쿠 시테"
        }
      },
      "example": {
        "jp_hiragana": "はれ だ から せんたく する ね",
        "jp_kanji": "晴れ だ から 洗濯 する ね",
        "reading": "하레 다 카라 센타쿠 스루 네",
        "kr_natural": "날씨 좋으니까 빨래 돌려야겠다!"
      }
    },
    {
      "id": "verb-95",
      "group": 3,
      "isException": false,
      "meaning": "장보다 / 쇼핑하다",
      "kanji": {
        "dict": "買い物 する",
        "masu": "買い物 します",
        "nai": "買い物 しない",
        "ta": "買い物 した",
        "masu_past": "買い物 しました",
        "te": "買い物 して"
      },
      "ruleNote": "3그룹(명사 + する): 뒤의 する만 します / しない / した로 바꿔요!",
      "forms": {
        "dict": {
          "hiragana": "かいもの する",
          "reading": "카이모노 스루"
        },
        "masu": {
          "hiragana": "かいもの します",
          "reading": "카이모노 시마스"
        },
        "nai": {
          "hiragana": "かいもの しない",
          "reading": "카이모노 시나이"
        },
        "ta": {
          "hiragana": "かいもの した",
          "reading": "카이모노 시타"
        },
        "masu_past": {
          "hiragana": "かいもの しました",
          "reading": "카이모노 시마시타"
        },
        "te": {
          "hiragana": "かいもの して",
          "reading": "카이모노 시테"
        }
      },
      "example": {
        "jp_hiragana": "きょう は ともだち と かいもの した",
        "jp_kanji": "今日 は 友達 と 買い物 した",
        "reading": "쿄우 와 토모다치 토 카이모노 시타",
        "kr_natural": "오늘 친구랑 쇼핑했어!"
      }
    },
    {
      "id": "verb-96",
      "group": 3,
      "isException": false,
      "meaning": "산책하다",
      "kanji": {
        "dict": "散歩 する",
        "masu": "散歩 します",
        "nai": "散歩 しない",
        "ta": "散歩 した",
        "masu_past": "散歩 しました",
        "te": "散歩 して"
      },
      "ruleNote": "3그룹(명사 + する): 뒤의 する만 します / しない / した로 바꿔요!",
      "forms": {
        "dict": {
          "hiragana": "さんぽ する",
          "reading": "산포 스루"
        },
        "masu": {
          "hiragana": "さんぽ します",
          "reading": "산포 시마스"
        },
        "nai": {
          "hiragana": "さんぽ しない",
          "reading": "산포 시나이"
        },
        "ta": {
          "hiragana": "さんぽ した",
          "reading": "산포 시타"
        },
        "masu_past": {
          "hiragana": "さんぽ しました",
          "reading": "산포 시마시타"
        },
        "te": {
          "hiragana": "さんぽ して",
          "reading": "산포 시테"
        }
      },
      "example": {
        "jp_hiragana": "よる に こうえん さんぽ しよう",
        "jp_kanji": "夜 に 公園 散歩 しよう",
        "reading": "요루 니 코우엔 산포 시요우",
        "kr_natural": "밤에 공원 산책할래?"
      }
    },
    {
      "id": "verb-97",
      "group": 3,
      "isException": false,
      "meaning": "운동하다",
      "kanji": {
        "dict": "運動 する",
        "masu": "運動 します",
        "nai": "運動 しない",
        "ta": "運動 した",
        "masu_past": "運動 しました",
        "te": "運動 して"
      },
      "ruleNote": "3그룹(명사 + する): 뒤의 する만 します / しない / した로 바꿔요!",
      "forms": {
        "dict": {
          "hiragana": "うんどう する",
          "reading": "운도우 스루"
        },
        "masu": {
          "hiragana": "うんどう します",
          "reading": "운도우 시마스"
        },
        "nai": {
          "hiragana": "うんどう しない",
          "reading": "운도우 시나이"
        },
        "ta": {
          "hiragana": "うんどう した",
          "reading": "운도우 시타"
        },
        "masu_past": {
          "hiragana": "うんどう しました",
          "reading": "운도우 시마시타"
        },
        "te": {
          "hiragana": "うんどう して",
          "reading": "운도우 시테"
        }
      },
      "example": {
        "jp_hiragana": "まいにち すこし うんどう してる",
        "jp_kanji": "毎日 少し 運動 してる",
        "reading": "마이니치 스코시 운도우 시테루",
        "kr_natural": "매일 조금씩 운동하고 있어!"
      }
    },
    {
      "id": "verb-98",
      "group": 3,
      "isException": false,
      "meaning": "예약하다",
      "kanji": {
        "dict": "予約 する",
        "masu": "予約 します",
        "nai": "予約 しない",
        "ta": "予約 した",
        "masu_past": "予約 しました",
        "te": "予約 して"
      },
      "ruleNote": "3그룹(명사 + する): 뒤의 する만 します / しない / した로 바꿔요!",
      "forms": {
        "dict": {
          "hiragana": "よやく する",
          "reading": "요야쿠 스루"
        },
        "masu": {
          "hiragana": "よやく します",
          "reading": "요야쿠 시마스"
        },
        "nai": {
          "hiragana": "よやく しない",
          "reading": "요야쿠 시나이"
        },
        "ta": {
          "hiragana": "よやく した",
          "reading": "요야쿠 시타"
        },
        "masu_past": {
          "hiragana": "よやく しました",
          "reading": "요야쿠 시마시타"
        },
        "te": {
          "hiragana": "よやく して",
          "reading": "요야쿠 시테"
        }
      },
      "example": {
        "jp_hiragana": "あした の おみせ よやく した よ",
        "jp_kanji": "明日 の お店 予約 した よ",
        "reading": "아시타 노 오미세 요야쿠 시타 요",
        "kr_natural": "내일 갈 가게 예약해 뒀어!"
      }
    },
    {
      "id": "verb-99",
      "group": 3,
      "isException": false,
      "meaning": "연락하다",
      "kanji": {
        "dict": "連絡 する",
        "masu": "連絡 します",
        "nai": "連絡 しない",
        "ta": "連絡 した",
        "masu_past": "連絡 しました",
        "te": "連絡 して"
      },
      "ruleNote": "3그룹(명사 + する): 뒤의 する만 します / しない / した로 바꿔요!",
      "forms": {
        "dict": {
          "hiragana": "れんらく する",
          "reading": "렌라쿠 스루"
        },
        "masu": {
          "hiragana": "れんらく します",
          "reading": "렌라쿠 시마스"
        },
        "nai": {
          "hiragana": "れんらく しない",
          "reading": "렌라쿠 시나이"
        },
        "ta": {
          "hiragana": "れんらく した",
          "reading": "렌라쿠 시타"
        },
        "masu_past": {
          "hiragana": "れんらく しました",
          "reading": "렌라쿠 시마시타"
        },
        "te": {
          "hiragana": "れんらく して",
          "reading": "렌라쿠 시테"
        }
      },
      "example": {
        "jp_hiragana": "ついたら すぐ れんらく する ね",
        "jp_kanji": "着いたら すぐ 連絡 する ね",
        "reading": "츠이타라 스구 렌라쿠 스루 네",
        "kr_natural": "도착하면 바로 연락할게!"
      }
    },
    {
      "id": "verb-100",
      "group": 3,
      "isException": false,
      "meaning": "준비하다",
      "kanji": {
        "dict": "準備 する",
        "masu": "準備 します",
        "nai": "準備 しない",
        "ta": "準備 した",
        "masu_past": "準備 しました",
        "te": "準備 して"
      },
      "ruleNote": "3그룹(명사 + する): 뒤의 する만 します / しない / した로 바꿔요!",
      "forms": {
        "dict": {
          "hiragana": "じゅんび する",
          "reading": "준비 스루"
        },
        "masu": {
          "hiragana": "じゅんび します",
          "reading": "준비 시마스"
        },
        "nai": {
          "hiragana": "じゅんび しない",
          "reading": "준비 시나이"
        },
        "ta": {
          "hiragana": "じゅんび した",
          "reading": "준비 시타"
        },
        "masu_past": {
          "hiragana": "じゅんび しました",
          "reading": "준비 시마시타"
        },
        "te": {
          "hiragana": "じゅんび して",
          "reading": "준비 시테"
        }
      },
      "example": {
        "jp_hiragana": "いま から でかける じゅんび する",
        "jp_kanji": "今 から 出かける 準備 する",
        "reading": "이마 카라 데카케루 준비 스루",
        "kr_natural": "이제 나갈 준비하려고!"
      }
    },

  ];

  function getMasuStems(verb) {
    const hMasu = verb.forms.masu.hiragana;
    const rMasu = verb.forms.masu.reading;
    const kMasu = (verb.kanji && verb.kanji.masu) || hMasu;
    return {
      hStem: hMasu.endsWith('ます') ? hMasu.slice(0, -2) : hMasu,
      rStem: rMasu.endsWith('마스') ? rMasu.slice(0, -2) : rMasu,
      kStem: kMasu.endsWith('ます') ? kMasu.slice(0, -2) : kMasu,
    };
  }

  function attachDesireForms(verb) {
    const { hStem, rStem, kStem } = getMasuStems(verb);
    verb.isNonVolitional = NON_VOLITIONAL_IDS.has(verb.id);
    verb.forms.tai = { hiragana: `${hStem}たい`, reading: `${rStem}타이` };
    verb.forms.tai_polite = { hiragana: `${hStem}たい です`, reading: `${rStem}타이 데스` };
    verb.forms.tai_neg = { hiragana: `${hStem}たくない`, reading: `${rStem}타쿠나이` };
    verb.forms.tai_neg_polite = { hiragana: `${hStem}たくない です`, reading: `${rStem}타쿠나이 데스` };
    verb.forms.tai_past = { hiragana: `${hStem}たかった`, reading: `${rStem}타캇타` };
    verb.forms.tai_past_polite = { hiragana: `${hStem}たかった です`, reading: `${rStem}타캇타 데스` };
    verb.forms.tai_past_neg = { hiragana: `${hStem}たくなかった`, reading: `${rStem}타쿠나캇타` };
    verb.forms.tai_past_neg_polite = { hiragana: `${hStem}たくなかった です`, reading: `${rStem}타쿠나캇타 데스` };
    verb.forms.tai_q = { hiragana: `${hStem}たい？`, reading: `${rStem}타이?` };
    verb.forms.tai_q_polite = { hiragana: `${hStem}たい です か`, reading: `${rStem}타이 데스 카` };

    verb.kanji = verb.kanji || {};
    verb.kanji.tai = `${kStem}たい`;
    verb.kanji.tai_polite = `${kStem}たい です`;
    verb.kanji.tai_neg = `${kStem}たくない`;
    verb.kanji.tai_neg_polite = `${kStem}たくない です`;
    verb.kanji.tai_past = `${kStem}たかった`;
    verb.kanji.tai_past_polite = `${kStem}たかった です`;
    verb.kanji.tai_past_neg = `${kStem}たくなかった`;
    verb.kanji.tai_past_neg_polite = `${kStem}たくなかった です`;
    verb.kanji.tai_q = `${kStem}たい？`;
    verb.kanji.tai_q_polite = `${kStem}たい です か`;
  }

  VERBS.forEach(attachDesireForms);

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

  function filterVerbs(filterKey) {
    if (filterKey === '1') return VERBS.filter((v) => v.group === 1);
    if (filterKey === '2') return VERBS.filter((v) => v.group === 2);
    if (filterKey === '3') return VERBS.filter((v) => v.group === 3);
    if (filterKey === 'exception') return VERBS.filter((v) => v.isException);
    return VERBS.slice();
  }

  function getGroupCounts() {
    return {
      all: VERBS.length,
      1: VERBS.filter((v) => v.group === 1).length,
      2: VERBS.filter((v) => v.group === 2).length,
      3: VERBS.filter((v) => v.group === 3).length,
      exception: VERBS.filter((v) => v.isException).length,
    };
  }

  function getGroupLabel(verb) {
    if (!verb) return '';
    if (verb.isException) return '1그룹 · 예외';
    return `${verb.group}그룹`;
  }

  function getGroupExplanation(verb) {
    if (!verb) return '';
    if (verb.isException) {
      return `"${verb.forms.dict.hiragana}(${verb.forms.dict.reading})"는 겉보기에 いる/える로 끝나서 2그룹처럼 보이지만, 꼭 외워야 하는 1그룹 예외 동사예요! 그래서 ${verb.forms.masu.hiragana}(${verb.forms.masu.reading}), ${verb.forms.ta.hiragana}(${verb.forms.ta.reading})처럼 1그룹 규칙으로 변해요.`;
    }
    if (verb.group === 3) {
      return `"${verb.forms.dict.hiragana}(${verb.forms.dict.reading})"는 3그룹 불규칙 동사예요. する(하다)·くる(오다) 계열은 딱 두 종류뿐이라 활용형을 통째로 외우는 게 가장 빨라요! (${verb.ruleNote})`;
    }
    if (verb.group === 2) {
      return `"${verb.forms.dict.hiragana}(${verb.forms.dict.reading})"는 끝이 い단/え단 + る로 끝나는 2그룹 동사예요. 끝의 る만 떼고 ます·ない·た를 그대로 붙이면 돼요!`;
    }
    return `"${verb.forms.dict.hiragana}(${verb.forms.dict.reading})"는 1그룹 동사예요. 어미가 다른 단으로 바뀌면서 활용해요. (${verb.ruleNote})`;
  }

  function getConjugationExplanation(verb, formKey) {
    if (!verb || !verb.forms[formKey]) return '';
    const dict = verb.forms.dict;
    const tgt = verb.forms[formKey];
    const meta = FORM_LABELS[formKey] || { label: formKey };

    if (isDesireFormKey(formKey)) {
      const { hStem } = getMasuStems(verb);
      const qTip =
        formKey === 'tai_q_polite'
          ? ` (반말 질문은 "${hStem}たい？"처럼 끝만 올려 말해요!)`
          : formKey === 'tai_q'
            ? ` (존댓말 질문은 "${hStem}たい です か"로 말해요!)`
            : '';
      return `희망 표현 공식! ます형("${verb.forms.masu.hiragana}")에서 ます를 뗀 어간 "${hStem}"에 たい를 붙이면 い형용사처럼 바뀌어요 → 부정: たくない / 과거: たかった / 과거부정: たくなかった / 존댓말: +です / 존댓말 질문: +ですか.${qTip}`;
    }

    if (verb.isException) {
      return `⚠️ 1그룹 예외 동사! "${dict.hiragana}"는 2그룹처럼 る만 떼면 안 되고, 1그룹 규칙으로 바뀌어 ${meta.label}이 "${tgt.hiragana}(${tgt.reading})"가 돼요.`;
    }
    if (verb.group === 3) {
      return `3그룹 불규칙! "${dict.hiragana}(${dict.reading})"의 ${meta.label}은 "${tgt.hiragana}(${tgt.reading})"로 외워 두세요. (${verb.ruleNote})`;
    }
    if (verb.group === 2) {
      const stem = dict.hiragana.slice(0, -1);
      return `2그룹은 정말 쉬워요! "${dict.hiragana}"에서 끝의 る를 떼면 "${stem}", 여기에 그대로 붙여서 "${tgt.hiragana}(${tgt.reading})"가 돼요.`;
    }
    if (verb.forms.dict.hiragana === 'いく' && (formKey === 'ta' || formKey === 'te')) {
      return `1그룹 중 유일한 예외! 원래 く는 いた가 되지만 "いく(가다)"만 "${tgt.hiragana}(${tgt.reading})"로 변해요.`;
    }
    return `1그룹 활용! "${dict.hiragana}(${dict.reading})"의 ${meta.label}은 "${tgt.hiragana}(${tgt.reading})"예요. (${verb.ruleNote})`;
  }

  // 학습자가 실제로 가장 많이 헷갈리는 오답 후보 생성
  function buildTrickyDistractor(verb, formKey) {
    const d = verb.forms.dict.hiragana;
    const r = verb.forms.dict.reading;

    if (isDesireFormKey(formKey)) {
      const { hStem, rStem } = getMasuStems(verb);
      if (formKey === 'tai') return { hiragana: `${d}たい`, reading: `${r}타이`, kanji: '', note: '❌ 기본형이 아니라 ます형 어간에 たい를 붙여야 해요!' };
      if (formKey === 'tai_polite') return { hiragana: `${hStem}たいます`, reading: `${rStem}타이마스`, kanji: '', note: '❌ 〜たい 존댓말은 ます가 아니라 です를 붙여요!' };
      if (formKey === 'tai_neg') return { hiragana: `${hStem}たいない`, reading: `${rStem}타이나이`, kanji: '', note: '❌ 〜たい는 い형용사라 い→くない로 바뀌어요!' };
      if (formKey === 'tai_neg_polite') return { hiragana: `${hStem}たいない です`, reading: `${rStem}타이나이 데스`, kanji: '', note: '❌ 〜たい 부정은 い→くない로 바꿔야 해요!' };
      if (formKey === 'tai_past') return { hiragana: `${hStem}たいた`, reading: `${rStem}타이타`, kanji: '', note: '❌ 〜たい 과거형은 い→かった로 바뀌어요!' };
      if (formKey === 'tai_past_polite') return { hiragana: `${hStem}たいた です`, reading: `${rStem}타이타 데스`, kanji: '', note: '❌ 〜たい 과거형은 たかった です예요!' };
      if (formKey === 'tai_past_neg') return { hiragana: `${hStem}たかったない`, reading: `${rStem}타캇타나이`, kanji: '', note: '❌ 과거부정은 たくない → たくなかった예요!' };
      if (formKey === 'tai_q_polite') return { hiragana: `${hStem}たい ます か`, reading: `${rStem}타이 마스 카`, kanji: '', note: '❌ 〜たい 존댓말 질문은 たい です か예요!' };
      return null;
    }

    if (verb.isException && d.endsWith('る')) {
      const stem = d.slice(0, -1);
      const rStem = r.slice(0, -1);
      if (formKey === 'masu') return { hiragana: `${stem}ます`, reading: `${rStem}마스`, kanji: '', note: '❌ 2그룹처럼 바꾼 흔한 실수!' };
      if (formKey === 'nai') return { hiragana: `${stem}ない`, reading: `${rStem}나이`, kanji: '', note: '❌ 2그룹처럼 바꾼 흔한 실수!' };
      if (formKey === 'ta') return { hiragana: `${stem}た`, reading: `${rStem}타`, kanji: '', note: '❌ 2그룹처럼 바꾼 흔한 실수!' };
      if (formKey === 'masu_past') return { hiragana: `${stem}ました`, reading: `${rStem}마시타`, kanji: '', note: '❌ 2그룹처럼 바꾼 흔한 실수!' };
      if (formKey === 'te') return { hiragana: `${stem}て`, reading: `${rStem}테`, kanji: '', note: '❌ 2그룹처럼 바꾼 흔한 실수!' };
    }
    if (d === 'いく') {
      if (formKey === 'ta') return { hiragana: 'いいた', reading: '이이타', kanji: '', note: '❌ 규칙대로 바꾼 흔한 실수!' };
      if (formKey === 'te') return { hiragana: 'いいて', reading: '이이테', kanji: '', note: '❌ 규칙대로 바꾼 흔한 실수!' };
    }
    if (d === 'くる') {
      if (formKey === 'nai') return { hiragana: 'きない', reading: '키나이', kanji: '', note: '❌ 발음이 こ로 바뀌어야 해요!' };
      if (formKey === 'masu') return { hiragana: 'くます', reading: '쿠마스', kanji: '', note: '❌ 발음이 き로 바뀌어야 해요!' };
      if (formKey === 'ta') return { hiragana: 'くた', reading: '쿠타', kanji: '', note: '❌ 발음이 き로 바뀌어야 해요!' };
    }
    if (d === 'ある' && formKey === 'nai') {
      return { hiragana: 'あらない', reading: '아라나이', kanji: '', note: '❌ 특수 예외! ある의 부정은 ない예요!' };
    }
    if (d.endsWith('う') && formKey === 'nai') {
      return {
        hiragana: `${d.slice(0, -1)}あない`,
        reading: `${r.slice(0, -1)}아나이`,
        kanji: '',
        note: '❌ う는 あ가 아니라 わ로 바뀌어요!',
      };
    }
    return null;
  }

  function buildConjugationChoices(verb, formKey) {
    const correctForm = verb.forms[formKey];
    const correctOption = {
      hiragana: correctForm.hiragana,
      reading: correctForm.reading,
      kanji: (verb.kanji && verb.kanji[formKey]) || '',
      isCorrect: true,
      note: `정답 · ${FORM_LABELS[formKey].short} (${FORM_LABELS[formKey].hint})`,
    };

    const used = new Set([correctForm.hiragana]);
    const distractors = [];

    const tricky = buildTrickyDistractor(verb, formKey);
    if (tricky && !used.has(tricky.hiragana)) {
      used.add(tricky.hiragana);
      distractors.push(Object.assign({}, tricky, { isCorrect: false }));
    }

    // 희망형은 희망형끼리, 기본형은 기본형끼리 비교하며 오답을 선택
    const candidateKeys = isDesireFormKey(formKey)
      ? DESIRE_QUIZ_FORM_KEYS.filter((k) => k !== formKey)
      : ['dict', 'masu', 'nai', 'ta', 'masu_past', 'te'].filter((k) => k !== formKey);
    const otherFormKeys = fisherYatesShuffle(candidateKeys);
    for (const k of otherFormKeys) {
      if (distractors.length >= 3) break;
      const f = verb.forms[k];
      if (!f || used.has(f.hiragana)) continue;
      used.add(f.hiragana);
      distractors.push({
        hiragana: f.hiragana,
        reading: f.reading,
        kanji: (verb.kanji && verb.kanji[k]) || '',
        isCorrect: false,
        note: `${FORM_LABELS[k].short} (${FORM_LABELS[k].hint})`,
      });
    }

    return fisherYatesShuffle([correctOption].concat(distractors.slice(0, 3)));
  }

  function buildGroupChoices(verb) {
    const defs = [
      { group: 1, title: '1그룹 (う동사)', reading: '어미 단이 바뀌는 동사', hiragana: '1그룹' },
      { group: 2, title: '2그룹 (る동사)', reading: 'る만 떼고 붙이는 동사', hiragana: '2그룹' },
      { group: 3, title: '3그룹 (불규칙)', reading: 'する · くる 계열', hiragana: '3그룹' },
    ];
    return defs.map((d) => ({
      value: String(d.group),
      hiragana: d.title,
      reading: d.reading,
      kanji: '',
      isCorrect: verb.group === d.group,
      note:
        verb.group === d.group
          ? verb.isException
            ? '정답 · 헷갈리는 1그룹 예외 동사!'
            : '정답'
          : d.group === 2 && verb.isException
            ? '⚠️ 끝이 いる/える지만 예외적으로 1그룹이에요'
            : '',
    }));
  }

  function buildVerbQuizSet(options) {
    const opts = options || {};
    const filter = opts.filter || 'all';
    const quizType = opts.quizType || 'mix'; // 'group' | 'conj_choice' | 'conj_input' | 'desire_choice' | 'desire_input' | 'mix'
    const count = opts.count || 10;
    const recentIds = new Set(Array.isArray(opts.recentIds) ? opts.recentIds : []);

    const fullPool = filterVerbs(filter);
    if (fullPool.length === 0) return [];
    const isDesireOnly = quizType === 'desire_choice' || quizType === 'desire_input';
    const volitionalPool = fullPool.filter((v) => !v.isNonVolitional);
    const pool = isDesireOnly && volitionalPool.length > 0 ? volitionalPool : fullPool;

    const unseen = pool.filter((v) => !recentIds.has(v.id));
    let selected = fisherYatesShuffle(unseen).slice(0, count);
    if (selected.length < count && pool.length > selected.length) {
      const pickedIds = new Set(selected.map((v) => v.id));
      const rest = fisherYatesShuffle(pool.filter((v) => !pickedIds.has(v.id)));
      selected = selected.concat(rest.slice(0, Math.min(count - selected.length, rest.length)));
    }

    const typePool =
      quizType === 'mix'
        ? ['group', 'conj_choice', 'conj_input', 'desire_choice', 'desire_input']
        : [quizType];

    return selected.map((verb, idx) => {
      let qType = typePool[idx % typePool.length];
      if ((qType === 'desire_choice' || qType === 'desire_input') && verb.isNonVolitional) {
        qType = qType === 'desire_choice' ? 'conj_choice' : 'conj_input';
      }
      if (qType === 'group') {
        return {
          index: idx,
          type: 'group',
          verb,
          targetFormKey: 'dict',
          promptLabel: '이 동사는 몇 그룹일까요?',
          choices: buildGroupChoices(verb),
          explanation: getGroupExplanation(verb),
          answerHiragana: getGroupLabel(verb),
          answerReading: verb.forms.dict.reading,
        };
      }
      const isDesireQ = qType === 'desire_choice' || qType === 'desire_input';
      const targetPool = isDesireQ ? DESIRE_QUIZ_FORM_KEYS : QUIZ_FORM_KEYS;
      const targetFormKey = targetPool[Math.floor(Math.random() * targetPool.length)];
      const meta = FORM_LABELS[targetFormKey];
      return {
        index: idx,
        type: qType, // 'conj_choice' | 'conj_input' | 'desire_choice' | 'desire_input'
        verb,
        targetFormKey,
        promptLabel: `${meta.label} (${meta.hint})`,
        choices: buildConjugationChoices(verb, targetFormKey),
        explanation: getConjugationExplanation(verb, targetFormKey),
        answerHiragana: verb.forms[targetFormKey].hiragana,
        answerReading: verb.forms[targetFormKey].reading,
      };
    });
  }

  function normalizeText(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[\s\u3000、。？！?!・〜～「」'".,\-]/g, '');
  }

  function evaluateVerbInput(inputText, verb, formKey) {
    const clean = normalizeText(inputText);
    if (!clean || !verb || !verb.forms[formKey]) {
      return { isCorrect: false, matched: '' };
    }
    const target = verb.forms[formKey];
    const candidates = [
      target.hiragana,
      target.reading,
      (verb.kanji && verb.kanji[formKey]) || '',
    ];
    if (formKey === 'tai_neg_polite') {
      const { hStem, rStem, kStem } = getMasuStems(verb);
      candidates.push(`${hStem}たくありません`, `${rStem}타쿠아리마센`, `${kStem}たくありません`);
    } else if (formKey === 'tai_past_neg_polite') {
      const { hStem, rStem, kStem } = getMasuStems(verb);
      candidates.push(`${hStem}たくありませんでした`, `${rStem}타쿠아리마센데시타`, `${kStem}たくありませんでした`);
    }
    for (const c of candidates) {
      if (c && normalizeText(c) === clean) {
        return { isCorrect: true, matched: c };
      }
    }
    return { isCorrect: false, matched: target.hiragana };
  }

  const exported = {
    VERBS,
    FORM_LABELS,
    QUIZ_FORM_KEYS,
    DESIRE_FORM_KEYS,
    DESIRE_QUIZ_FORM_KEYS,
    isDesireFormKey,
    filterVerbs,
    getGroupCounts,
    getGroupLabel,
    getGroupExplanation,
    getConjugationExplanation,
    buildConjugationChoices,
    buildGroupChoices,
    buildVerbQuizSet,
    evaluateVerbInput,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.verbs = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
