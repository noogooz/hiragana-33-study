(function (root) {
  'use strict';

  const FORM_LABELS = {
    dict: { short: '기본형', label: '기본형 (사전형)', hint: '~하다' },
    masu: { short: '〜ます', label: '존댓말 현재형 (~ます)', hint: '~해요 / ~합니다' },
    nai: { short: '〜ない', label: '반말 부정형 (~ない)', hint: '안 ~해 / ~하지 않아' },
    ta: { short: '〜た', label: '반말 과거형 (~た)', hint: '~했어 / ~했다' },
    masu_past: { short: '〜ました', label: '존댓말 과거형 (~ました)', hint: '~했어요 / ~했습니다' },
    te: { short: '〜て', label: '연결·부탁형 (~て)', hint: '~하고 / ~해줘' },
  };

  const QUIZ_FORM_KEYS = ['masu', 'nai', 'ta', 'masu_past', 'te'];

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
        jp_hiragana: 'コンビニ で パン を かった よ',
        jp_kanji: 'コンビニ で パン を 買った よ',
        reading: '콤비니 데 판 오 캇타 요',
        kr_natural: '편의점에서 빵 사 왔어!',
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
        jp_hiragana: 'きょう は さけ のまない で おく',
        jp_kanji: '今日 は 酒 飲まない で おく',
        reading: '쿄우 와 사케 노마나이 데 오쿠',
        kr_natural: '오늘은 술 안 마시려고!',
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
        jp_hiragana: 'さっき メッセージ よんだ よ',
        jp_kanji: 'さっき メッセージ 読んだ よ',
        reading: '삿키 멧세지 욘다 요',
        kr_natural: '방금 카톡 읽었어!',
      },
    },
    {
      id: 'verb-13',
      group: 1,
      isException: false,
      meaning: '쉬다 / 결근하다',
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
        jp_hiragana: 'カフェ に はいった から おいで',
        jp_kanji: 'カフェ に 入った から おいで',
        reading: '카페 니 하잇타 카라 오이데',
        kr_natural: '카페 들어왔으니까 이리로 와!',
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
        reading: '키노우 카미 오 킷타 은다',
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
        jp_hiragana: 'さむい から ドア しめて くれる？',
        jp_kanji: '寒い から ドア 閉めて くれる？',
        reading: '사무이 카라 도아 시메테 쿠레루?',
        kr_natural: '추우니까 문 좀 닫아 줄래?',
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
        jp_hiragana: 'いま 駅 に きた よ -> 교체',
        jp_kanji: '今 駅 に 来た よ',
        reading: '이마 에키 니 키타 요',
        kr_natural: '지금 역 도착했어!',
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
  ];

  // verb-34 예문 히라가나 전용 정리
  VERBS[33].example.jp_hiragana = 'いま えき に きた よ';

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

    // 같은 동사의 다른 활용형들을 오답으로 우선 활용 (비교 학습 효과!)
    const otherFormKeys = fisherYatesShuffle(
      ['dict', 'masu', 'nai', 'ta', 'masu_past', 'te'].filter((k) => k !== formKey)
    );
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
    const quizType = opts.quizType || 'mix'; // 'group' | 'conj_choice' | 'conj_input' | 'mix'
    const count = opts.count || 10;
    const recentIds = new Set(Array.isArray(opts.recentIds) ? opts.recentIds : []);

    const pool = filterVerbs(filter);
    if (pool.length === 0) return [];

    const unseen = pool.filter((v) => !recentIds.has(v.id));
    let selected = fisherYatesShuffle(unseen).slice(0, count);
    if (selected.length < count && pool.length > selected.length) {
      const pickedIds = new Set(selected.map((v) => v.id));
      const rest = fisherYatesShuffle(pool.filter((v) => !pickedIds.has(v.id)));
      selected = selected.concat(rest.slice(0, Math.min(count - selected.length, rest.length)));
    }

    const typePool =
      quizType === 'mix'
        ? ['group', 'conj_choice', 'conj_input']
        : [quizType];

    return selected.map((verb, idx) => {
      const qType = typePool[idx % typePool.length];
      const targetFormKey = QUIZ_FORM_KEYS[Math.floor(Math.random() * QUIZ_FORM_KEYS.length)];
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
      const meta = FORM_LABELS[targetFormKey];
      return {
        index: idx,
        type: qType, // 'conj_choice' | 'conj_input'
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
