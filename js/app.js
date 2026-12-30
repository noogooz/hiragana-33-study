(function () {
  'use strict';

  const { charset, grammar: grammarMod, verbs: verbsMod, starterData: starterDataMod, storage: storageMod, sync: syncMod, speech, generator: generatorMod, ui } = window.KanaApp;

  const store = storageMod.createStorage();
  const gen = generatorMod.createGenerator(store);

  const initialSettings = store.getState().settings;

  const syncManager = syncMod
    ? syncMod.createSyncManager(
        store,
        () => {
          renderHeaderSyncPill();
          if (appState.modalOpen && appState.modalTab === 'sync') renderSettingsModal();
        },
        () => {
          const s = store.getState().settings;
          if (s.level) appState.level = s.level;
          if (s.mode) appState.mode = s.mode;
          const seenSet = new Set(typeof store.getSeenJp === 'function' ? store.getSeenJp() : []);
          const unstarted =
            appState.activeTab === 'quiz' &&
            !appState.answered &&
            appState.currentIndex === 0 &&
            !appState.reviewCustomItems &&
            Array.isArray(appState.questions) &&
            appState.questions.length > 0;
          const hasAlreadySeen = unstarted && appState.questions.some((q) => seenSet.has(q.item.jpCompact));
          if (hasAlreadySeen) {
            startNewQuestionSet({ silentToast: true });
          } else {
            renderAll();
          }
        }
      )
    : null;

  function renderHeaderSyncPill() {
    const pill = document.getElementById('btn-open-sync');
    const label = document.getElementById('header-sync-label');
    if (!pill || !label || !syncManager) return;
    const st = syncManager.getStatus();
    pill.classList.remove('is-synced', 'is-syncing', 'is-error');
    if (st.state === 'synced') {
      pill.classList.add('is-synced');
      label.textContent = '동기화됨';
    } else if (st.state === 'syncing' || st.state === 'connecting') {
      pill.classList.add('is-syncing');
      label.textContent = '동기화 중';
    } else if (st.state === 'error') {
      pill.classList.add('is-error');
      label.textContent = '연동 오류';
    } else {
      label.textContent = '미연동';
    }
  }

  const appState = {
    activeTab: 'quiz',
    level: initialSettings.level || 'beginner',
    mode: initialSettings.mode || 'reading',
    questions: [],
    currentIndex: 0,
    answered: false,
    selectedChoiceIndex: null,
    lastCorrect: false,
    lastNearMiss: false,
    lastUserAnswer: '',
    sessionCorrect: 0,
    sessionWrongItems: [],
    sessionComplete: false,
    answeredCompactsInSet: new Set(),
    answeredIdsInSet: new Set(),
    reviewContextLabel: '',
    reviewCustomItems: null,

    // 한→일 조립 / 직역 상태
    buildSelectedTileIds: [],
    buildHintShown: false,
    translateHintLevel: 0,

    // AI 선생님 바로 질문 상태
    tutorMessages: [],
    tutorDraft: '',
    tutorLoading: false,

    // 음성 인식 상태
    isListening: false,
    speechFallback: false,
    speechStatusText: '',
    speechTranscript: '',
    manualInputDraft: '',

    // UI 보조 상태
    studioSubTab: 'grammar',
    vocabSubTab: 'basic_vocab',
    reviewSubTab: 'wrong',
    quizDataset: 'corpus',
    quizStarterCategory: '전체',
    vocabSearch: '',
    vocabPosFilter: '전체',
    vocabOnlyUnmastered: false,
    basicVocabCategory: '전체',
    basicVocabSearch: '',
    basicHideReading: false,
    basicHideMeaning: false,
    basicRevealedIds: {},
    basicOnlyUnmastered: false,
    lifeSentenceCategory: '전체',
    lifeSentenceSearch: '',
    lifeHideReading: false,
    lifeHideMeaning: false,
    lifeRevealedIds: {},
    lifeOnlyUnmastered: false,
    flashcardDeck: 'basic_vocab',
    flashcardCategory: '전체',
    flashcardDirection: 'jp2ko',
    flashcardOnlyUnmastered: true,
    flashcardIndex: 0,
    flashcardFlipped: false,
    activeDialogueId: 'dlg-01',
    dialoguePlayingTurn: -1,
    dialogueHideKo: false,
    dialogueRoleplayMode: false,
    dialogueRoleplayInputs: {},
    dialogueRoleplayResults: {},
    dailyGoalCelebratedDate: '',

    // 동사 마스터 상태
    verbSubTab: 'cards',
    verbGroupFilter: 'all',
    verbSearch: '',
    verbTableMode: 'basic',
    verbExpandedDesireIds: {},
    verbCardIndex: 0,
    verbCardFlipped: false,
    verbQuizType: 'mix',
    verbQuestions: [],
    lastVerbSetIds: [],
    verbQuizIndex: 0,
    verbAnswered: false,
    verbSelectedChoice: null,
    verbLastCorrect: false,
    verbLastUserAnswer: '',
    verbInputDraft: '',
    verbSessionCorrect: 0,
    verbSessionComplete: false,

    confirmClearWrongs: false,
    bookmarkFilter: '전체',
    modalOpen: false,
    modalTab: 'charset',
    syncCodeDraft: '',
  };

  const recognizer = new speech.SpeechRecognizer({
    onStart: () => {
      appState.isListening = true;
      appState.speechFallback = false;
      appState.speechStatusText = '듣고 있어요... 일본어로 또렷하게 읽어보세요!';
      appState.speechTranscript = '';
      renderCurrentTab();
    },
    onInterim: (text) => {
      appState.speechTranscript = text;
      renderCurrentTab();
    },
    onResult: (finalText, alternatives) => {
      appState.isListening = false;
      appState.speechTranscript = finalText;
      const currentQ = appState.questions[appState.currentIndex];
      if (!currentQ || appState.answered) return;

      const list = [finalText].concat(Array.isArray(alternatives) ? alternatives : []);
      const isTranslate = currentQ.questionMode === 'ko2jp_translate';
      const evalFn = isTranslate ? speech.evaluateTranslationAnswer : speech.evaluateSpeechAnswer;
      let matched = null;
      let anyNearMiss = false;
      for (const candidate of list) {
        const res = evalFn(candidate, currentQ.item);
        if (res.isCorrect) {
          matched = { candidate, res };
          break;
        }
        if (res.isNearMiss) anyNearMiss = true;
      }
      if (matched) {
        finalizeAnswer(true, matched.candidate, false);
      } else {
        finalizeAnswer(false, finalText, anyNearMiss);
      }
    },
    onFallback: (msg) => {
      appState.isListening = false;
      appState.speechFallback = true;
      appState.speechStatusText = msg;
      renderCurrentTab();
    },
    onError: (msg) => {
      appState.isListening = false;
      appState.speechStatusText = msg;
      renderCurrentTab();
    },
    onEnd: () => {
      if (appState.isListening) {
        appState.isListening = false;
        renderCurrentTab();
      }
    },
  });

  function resetTutorState() {
    if (gen && typeof gen.cancelTutorRequest === 'function') {
      gen.cancelTutorRequest();
    }
    appState.tutorMessages = [];
    appState.tutorDraft = '';
    appState.tutorLoading = false;
  }

  function startNewQuestionSet(options) {
    const opts = options || {};
    speech.stopSpeaking();
    recognizer.stop();
    resetTutorState();

    if (opts.customItems) {
      appState.reviewCustomItems = opts.customItems;
      appState.reviewContextLabel = opts.reviewLabel || '선택한 문장 집중 복습 중';
    } else if (!opts.keepReview) {
      appState.reviewCustomItems = null;
      appState.reviewContextLabel = '';
    }

    const count = appState.reviewCustomItems
      ? appState.reviewCustomItems.length
      : initialSettings.questionCount || 10;

    // 0초 즉시 로컬 풀 기반 세트 생성
    appState.questions = gen.buildQuestionSet({
      dataset: appState.quizDataset,
      category: appState.quizStarterCategory,
      level: appState.level,
      mode: appState.mode,
      count,
      customItems: appState.reviewCustomItems,
      prioritizeChars: opts.prioritizeChars,
    });
    appState.currentIndex = 0;
    appState.answered = false;
    appState.selectedChoiceIndex = null;
    appState.lastCorrect = false;
    appState.lastNearMiss = false;
    appState.lastUserAnswer = '';
    appState.buildSelectedTileIds = [];
    appState.buildHintShown = false;
    appState.translateHintLevel = 0;
    appState.sessionCorrect = 0;
    appState.sessionWrongItems = [];
    appState.sessionComplete = false;
    appState.answeredCompactsInSet = new Set();
    appState.answeredIdsInSet = new Set();
    appState.isListening = false;
    appState.speechTranscript = '';
    appState.speechStatusText = speech.isSpeechRecognitionSupported()
      ? '마이크 버튼을 눌러 일본어로 읽어보세요 (ja-JP)'
      : '이 브라우저는 음성 인식을 지원하지 않아요. 아래 직접 입력창을 이용해 주세요.';
    appState.speechFallback = !speech.isSpeechRecognitionSupported();
    appState.manualInputDraft = '';

    renderAll();

    if (!opts.silentToast && !appState.reviewCustomItems) {
      const prog = gen.getDeckProgress(appState.level, appState.quizDataset, appState.quizStarterCategory);
      if (prog.total > 0 && prog.remaining === 0) {
        ui.showToast('🎉 이 세트의 모든 새 문장을 완주했어요! 다음 세트부터 새 순환을 시작해요.');
      }
    }

    // 선택적 백그라운드 AI 프리패치 (기본 33자/확장 코퍼스일 때만)
    if (
      !appState.reviewCustomItems &&
      appState.quizDataset === 'corpus' &&
      store.getState().settings.aiEnabled &&
      gen.getPrefetchStatus().bufferedCount < 6
    ) {
      gen.prefetchAiInBackground(appState.level).then(() => {
        const isTyping =
          appState.manualInputDraft.length > 0 ||
          appState.buildSelectedTileIds.length > 0 ||
          appState.tutorDraft.length > 0 ||
          appState.tutorLoading ||
          appState.tutorMessages.length > 0 ||
          appState.isListening;
        if (appState.activeTab === 'quiz' && !isTyping) renderQuiz();
        if (appState.modalOpen && appState.modalTab === 'ai') renderSettingsModal();
      });
    }
  }

  function finalizeAnswer(isCorrect, userAnswerText, isNearMiss) {
    const currentQ = appState.questions[appState.currentIndex];
    if (!currentQ || appState.answered) return;

    recognizer.stop();
    appState.answered = true;
    appState.lastCorrect = isCorrect;
    appState.lastNearMiss = Boolean(isNearMiss);
    appState.lastUserAnswer = String(userAnswerText || '');

    if (isCorrect) {
      appState.sessionCorrect += 1;
    } else {
      appState.sessionWrongItems.push(currentQ.item);
    }
    if (currentQ.item) {
      appState.answeredIdsInSet.add(currentQ.item.id);
      appState.answeredCompactsInSet.add(currentQ.item.jpCompact || charset.stripToCompact(currentQ.item.jp));
    }

    store.recordAnswer(currentQ.item, isCorrect, userAnswerText);
    const dp = typeof store.getDailyProgress === 'function' ? store.getDailyProgress() : null;
    if (dp && dp.count === dp.goal && appState.dailyGoalCelebratedDate !== dp.date) {
      appState.dailyGoalCelebratedDate = dp.date;
      ui.showToast(`🎉 오늘 목표 ${dp.goal}문제를 달성했어요!`);
    }
    renderHeaderAndSummary();
    renderQuiz();
  }

  function handleSpeak(text, rate) {
    const ok = speech.speak(text, rate, (evt) => {
      if (evt === 'unsupported') {
        ui.showToast('이 브라우저는 음성 읽기(TTS)를 지원하지 않아요.');
      }
    });
    if (!ok) {
      ui.showToast('음성을 재생할 수 없어요.');
    }
  }

  function renderHeaderAndSummary() {
    const activeSet = store.getActiveCharset();
    const isStrict = store.isStrict33Mode();
    const wrongCount = store.getWrongNotes().length;
    const bookmarkCount = store.getBookmarks().length;

    const charsetBtn = document.getElementById('btn-open-charset');
    const charsetLabel = document.getElementById('header-charset-label');
    if (charsetLabel && charsetBtn) {
      charsetLabel.textContent = isStrict ? '33자 엄격' : `커스텀 ${activeSet.size}자`;
      charsetBtn.classList.toggle('is-custom', !isStrict);
    }

    const navChartLabel = document.getElementById('nav-chart-label');
    if (navChartLabel) {
      navChartLabel.textContent = isStrict ? '글자표 (33)' : `글자표 (${activeSet.size})`;
    }

    const wrongBadges = [
      document.getElementById('nav-wrong-count'),
      document.getElementById('mobile-wrong-count'),
    ];
    for (const badge of wrongBadges) {
      if (!badge) continue;
      badge.textContent = String(wrongCount);
      badge.hidden = wrongCount === 0;
    }

    const summaryEl = document.getElementById('summary-bar');
    ui.renderSummaryBar(
      summaryEl,
      {
        stats: store.getStats(),
        weakChars: store.getWeakChars(5),
        dailyProgress: typeof store.getDailyProgress === 'function' ? store.getDailyProgress() : { count: 0, goal: 20 },
      },
      { onSpeak: handleSpeak }
    );
  }

  function renderQuiz() {
    const container = document.getElementById('view-quiz');
    const isStarterQuiz =
      appState.quizDataset === 'basic_vocab' || appState.quizDataset === 'life_sentences';
    const quizCategories = starterDataMod && isStarterQuiz
      ? appState.quizDataset === 'basic_vocab'
        ? starterDataMod.BASIC_VOCAB_CATEGORIES
        : starterDataMod.LIFE_SENTENCE_CATEGORIES
      : [];
    const quizCategoryCounts = starterDataMod && isStarterQuiz
      ? appState.quizDataset === 'basic_vocab'
        ? starterDataMod.getBasicVocabCategoryCounts()
        : starterDataMod.getLifeSentenceCategoryCounts()
      : {};

    ui.renderQuizView(
      container,
      {
        quizDataset: appState.quizDataset,
        quizStarterCategory: appState.quizStarterCategory,
        quizCategories,
        quizCategoryCounts,
        level: appState.level,
        mode: appState.mode,
        questions: appState.questions,
        currentIndex: appState.currentIndex,
        answered: appState.answered,
        selectedChoiceIndex: appState.selectedChoiceIndex,
        lastCorrect: appState.lastCorrect,
        lastNearMiss: appState.lastNearMiss,
        lastUserAnswer: appState.lastUserAnswer,
        buildSelectedTileIds: appState.buildSelectedTileIds,
        buildHintShown: appState.buildHintShown,
        translateHintLevel: appState.translateHintLevel,
        sessionCorrect: appState.sessionCorrect,
        sessionWrongItems: appState.sessionWrongItems,
        sessionComplete: appState.sessionComplete,
        reviewContextLabel: appState.reviewContextLabel,
        isListening: appState.isListening,
        speechFallback: appState.speechFallback,
        speechStatusText: appState.speechStatusText,
        speechTranscript: appState.speechTranscript,
        manualInputDraft: appState.manualInputDraft,
        stats: store.getStats(),
        deckProgress: gen.getDeckProgress(appState.level, appState.quizDataset, appState.quizStarterCategory),
        aiStatus: gen.getPrefetchStatus(),
        hasAiApiKey: Boolean(store.getState().settings && store.getState().settings.aiApiKey),
        tutorMessages: appState.tutorMessages,
        tutorDraft: appState.tutorDraft,
        tutorLoading: appState.tutorLoading,
      },
      {
        onChangeQuizDataset: (ds) => {
          if (appState.quizDataset === 'corpus') rollbackUnansweredFromCurrentSet();
          appState.quizDataset = ds;
          appState.quizStarterCategory = '전체';
          startNewQuestionSet();
        },
        onChangeQuizCategory: (cat) => {
          appState.quizStarterCategory = cat || '전체';
          startNewQuestionSet();
        },
        onChangeLevel: (lv) => {
          rollbackUnansweredFromCurrentSet();
          appState.level = lv;
          store.updateSettings({ level: lv });
          startNewQuestionSet();
        },
        onChangeMode: (m) => {
          rollbackUnansweredFromCurrentSet();
          appState.mode = m;
          store.updateSettings({ mode: m });
          startNewQuestionSet();
        },
        onNewSet: () => {
          startNewQuestionSet();
          ui.showToast('새 문제 세트를 즉시 시작했어요!');
        },
        onExitReviewMode: () => {
          startNewQuestionSet();
        },
        onRetrySessionWrongs: () => {
          if (appState.sessionWrongItems.length === 0) return;
          const items = appState.sessionWrongItems.slice();
          startNewQuestionSet({
            customItems: items,
            reviewLabel: `방금 틀린 ${items.length}문제 집중 복습`,
          });
        },
        onSelectChoice: (idx) => {
          if (appState.answered) return;
          const currentQ = appState.questions[appState.currentIndex];
          if (!currentQ || !currentQ.choices[idx]) return;
          appState.selectedChoiceIndex = idx;
          finalizeAnswer(currentQ.choices[idx].isCorrect, currentQ.choices[idx].text);
        },
        onToggleMic: () => {
          if (appState.answered) return;
          if (appState.isListening) {
            recognizer.stop();
            appState.speechStatusText = '음성 인식을 중지했어요.';
            renderQuiz();
          } else {
            recognizer.start();
          }
        },
        onManualInputDraft: (val) => {
          appState.manualInputDraft = val;
        },
        onAddBuildTile: (tileId) => {
          if (appState.answered) return;
          if (!appState.buildSelectedTileIds.includes(tileId)) {
            appState.buildSelectedTileIds.push(tileId);
            renderQuiz();
          }
        },
        onRemoveBuildTile: (tileId) => {
          if (appState.answered) return;
          appState.buildSelectedTileIds = appState.buildSelectedTileIds.filter((id) => id !== tileId);
          renderQuiz();
        },
        onUndoBuildTile: () => {
          if (appState.answered || appState.buildSelectedTileIds.length === 0) return;
          appState.buildSelectedTileIds.pop();
          renderQuiz();
        },
        onResetBuildTiles: () => {
          if (appState.answered) return;
          appState.buildSelectedTileIds = [];
          renderQuiz();
        },
        onShowBuildHint: () => {
          appState.buildHintShown = true;
          renderQuiz();
        },
        onSubmitBuildAnswer: () => {
          if (appState.answered) return;
          const currentQ = appState.questions[appState.currentIndex];
          if (!currentQ || !currentQ.tileChallenge) return;
          const tileMap = new Map(currentQ.tileChallenge.tiles.map((t) => [t.tileId, t]));
          const userTokens = appState.buildSelectedTileIds.map((id) => (tileMap.get(id) ? tileMap.get(id).text : '')).filter(Boolean);
          const userStr = userTokens.join(' ');
          const targetCompact = speech.normalizeForMatch(currentQ.tileChallenge.answerTokens.join(''));
          const userCompact = speech.normalizeForMatch(userTokens.join(''));
          const isCorrect = targetCompact === userCompact;
          const near = !isCorrect && speech.evaluateTranslationAnswer(userStr, currentQ.item).isNearMiss;
          finalizeAnswer(isCorrect, userStr, near);
        },
        onCycleTranslateHint: (level) => {
          appState.translateHintLevel = Math.max(appState.translateHintLevel, level);
          renderQuiz();
        },
        onSubmitManualSpeech: (val) => {
          if (appState.answered) return;
          const trimmed = String(val || '').trim();
          if (!trimmed) {
            ui.showToast('히라가나 또는 한글 발음을 입력해 주세요.');
            return;
          }
          const currentQ = appState.questions[appState.currentIndex];
          const isTranslate = currentQ.questionMode === 'ko2jp_translate';
          const res = isTranslate
            ? speech.evaluateTranslationAnswer(trimmed, currentQ.item)
            : speech.evaluateSpeechAnswer(trimmed, currentQ.item);
          appState.speechTranscript = trimmed;
          finalizeAnswer(res.isCorrect, trimmed, res.isNearMiss);
        },
        onNextQuestion: () => {
          if (!appState.answered) return;
          advanceToNextQuestion();
        },
        onSpeak: handleSpeak,
        isBookmarked: (id) => store.isBookmarked(id),
        onToggleBookmark: (item) => {
          const saved = store.toggleBookmark(item);
          ui.showToast(saved ? '즐겨찾기에 저장했어요 ★' : '즐겨찾기를 해제했어요');
          renderHeaderAndSummary();
          renderQuiz();
        },
        onOpenCharsetModal: () => openSettingsModal('charset'),
        onOpenAiSettings: () => openSettingsModal('ai'),
        onTutorDraft: (val) => {
          appState.tutorDraft = val;
        },
        onClearTutor: () => {
          resetTutorState();
          renderQuiz();
        },
        onAskTutor: async (rawQuestion) => {
          const q = String(rawQuestion || '').trim();
          if (!q || appState.tutorLoading) return;
          const currentQ = appState.questions[appState.currentIndex];
          if (!currentQ || !appState.answered) return;

          const capturedIndex = appState.currentIndex;
          const capturedItemId = currentQ.item.id;
          const history = appState.tutorMessages.filter(
            (m) => m && (m.role === 'user' || m.role === 'assistant')
          );

          appState.tutorMessages.push({ role: 'user', text: q });
          appState.tutorDraft = '';
          appState.tutorLoading = true;
          renderQuiz();

          const res = await gen.askAiTutor(
            {
              item: currentQ.item,
              questionMode: currentQ.questionMode,
              lastCorrect: appState.lastCorrect,
              lastUserAnswer: appState.lastUserAnswer,
              activeCharCount: store.getActiveCharset().size,
            },
            q,
            history
          );

          const stillSame =
            appState.activeTab === 'quiz' &&
            appState.answered &&
            appState.currentIndex === capturedIndex &&
            appState.questions[capturedIndex] &&
            appState.questions[capturedIndex].item.id === capturedItemId;

          if (!stillSame) return;

          appState.tutorLoading = false;
          if (res.ok) {
            appState.tutorMessages.push({ role: 'assistant', text: res.answer });
          } else if (res.reason !== 'aborted') {
            appState.tutorMessages.push({
              role: 'error',
              text: res.message || '답변을 가져오지 못했어요. 다시 시도해 주세요.',
            });
          }
          renderQuiz();

          const thread = document.querySelector('#view-quiz .tutor-thread');
          if (thread && thread.lastElementChild && typeof thread.lastElementChild.scrollIntoView === 'function') {
            thread.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          }
        },
      }
    );
  }

  function rollbackUnansweredFromCurrentSet() {
    if (appState.reviewCustomItems || appState.quizDataset !== 'corpus' || !Array.isArray(appState.questions) || appState.questions.length === 0) {
      return;
    }
    const unansweredIds = [];
    const unansweredCompacts = [];
    for (const q of appState.questions) {
      if (!q || !q.item) continue;
      const compact = q.item.jpCompact || charset.stripToCompact(q.item.jp);
      if (!appState.answeredIdsInSet.has(q.item.id) && !q.item.isAiGenerated) {
        unansweredIds.push(q.item.id);
      }
      if (!appState.answeredCompactsInSet.has(compact) && !q.item.isAiGenerated) {
        unansweredCompacts.push(compact);
      }
    }
    if (unansweredIds.length > 0 && typeof store.removeRecentIds === 'function') {
      store.removeRecentIds(appState.level, unansweredIds);
    }
    if (unansweredCompacts.length > 0 && typeof store.removeSeenJp === 'function') {
      store.removeSeenJp(unansweredCompacts);
    }
  }

  function advanceToNextQuestion() {
    resetTutorState();
    if (appState.currentIndex >= appState.questions.length - 1) {
      appState.sessionComplete = true;
    } else {
      appState.currentIndex += 1;
      appState.answered = false;
      appState.selectedChoiceIndex = null;
      appState.lastCorrect = false;
      appState.lastNearMiss = false;
      appState.lastUserAnswer = '';
      appState.buildSelectedTileIds = [];
      appState.buildHintShown = false;
      appState.translateHintLevel = 0;
      appState.speechTranscript = '';
      appState.manualInputDraft = '';
      appState.speechStatusText = speech.isSpeechRecognitionSupported()
        ? '마이크 버튼을 눌러 일본어로 읽어보세요 (ja-JP)'
        : '이 브라우저는 음성 인식을 지원하지 않아요. 아래 직접 입력창을 이용해 주세요.';
      appState.speechFallback = !speech.isSpeechRecognitionSupported();
    }
    renderQuiz();
  }

  function startNewVerbQuizSet() {
    if (!verbsMod) return;
    const pool = verbsMod.filterVerbs(appState.verbGroupFilter);
    const vp = typeof store.getVerbProgress === 'function' ? store.getVerbProgress() : { recentIds: [] };
    const recentSet = new Set(vp.recentIds || []);
    const lastSet = new Set(appState.lastVerbSetIds || []);
    const unseenCount = pool.filter((v) => !recentSet.has(v.id) && !lastSet.has(v.id)).length;
    if (unseenCount < Math.min(10, pool.length) && typeof store.resetRecentVerbIds === 'function') {
      store.resetRecentVerbIds();
    }
    const freshVp = typeof store.getVerbProgress === 'function' ? store.getVerbProgress() : { recentIds: [] };
    const excludeIds = Array.from(new Set((freshVp.recentIds || []).concat(appState.lastVerbSetIds || [])));

    appState.verbQuestions = verbsMod.buildVerbQuizSet({
      filter: appState.verbGroupFilter,
      quizType: appState.verbQuizType,
      count: 10,
      recentIds: excludeIds,
    });
    const nextIds = appState.verbQuestions.map((q) => q.verb.id);
    appState.lastVerbSetIds = nextIds;
    if (typeof store.pushRecentVerbIds === 'function' && nextIds.length > 0) {
      store.pushRecentVerbIds(nextIds, 90);
    }

    appState.verbQuizIndex = 0;
    appState.verbAnswered = false;
    appState.verbSelectedChoice = null;
    appState.verbLastCorrect = false;
    appState.verbLastUserAnswer = '';
    appState.verbInputDraft = '';
    appState.verbSessionCorrect = 0;
    appState.verbSessionComplete = false;
  }

  function finalizeVerbAnswer(isCorrect, userAnswerText) {
    const q = appState.verbQuestions[appState.verbQuizIndex];
    if (!q || appState.verbAnswered) return;
    appState.verbAnswered = true;
    appState.verbLastCorrect = isCorrect;
    appState.verbLastUserAnswer = String(userAnswerText || '');
    if (isCorrect) appState.verbSessionCorrect += 1;
    if (typeof store.recordVerbAnswer === 'function') {
      store.recordVerbAnswer(q.verb.id, isCorrect);
    }
    const dp = typeof store.getDailyProgress === 'function' ? store.getDailyProgress() : null;
    if (dp && dp.count === dp.goal && appState.dailyGoalCelebratedDate !== dp.date) {
      appState.dailyGoalCelebratedDate = dp.date;
      ui.showToast(`🎉 오늘 목표 ${dp.goal}문제를 달성했어요!`);
    }
    renderHeaderAndSummary();
    renderVerbs();
  }

  function renderVerbs() {
    const container = document.getElementById('view-verbs');
    if (!container || !verbsMod) return;
    const vp = typeof store.getVerbProgress === 'function'
      ? store.getVerbProgress()
      : { answered: 0, correct: 0, masteredIds: [], showKanji: false };
    const filteredVerbs = verbsMod.filterVerbs(appState.verbGroupFilter);

    ui.renderVerbsView(
      container,
      {
        subTab: appState.verbSubTab,
        groupFilter: appState.verbGroupFilter,
        groupCounts: verbsMod.getGroupCounts(),
        filteredVerbs,
        allVerbsCount: verbsMod.VERBS.length,
        search: appState.verbSearch,
        tableMode: appState.verbTableMode,
        expandedDesireIds: appState.verbExpandedDesireIds,
        masteredSet: new Set(vp.masteredIds || []),
        showKanji: Boolean(vp.showKanji),
        cardIndex: appState.verbCardIndex,
        cardFlipped: appState.verbCardFlipped,
        quizType: appState.verbQuizType,
        questions: appState.verbQuestions,
        quizIndex: appState.verbQuizIndex,
        answered: appState.verbAnswered,
        selectedChoice: appState.verbSelectedChoice,
        lastCorrect: appState.verbLastCorrect,
        lastUserAnswer: appState.verbLastUserAnswer,
        inputDraft: appState.verbInputDraft,
        sessionCorrect: appState.verbSessionCorrect,
        sessionComplete: appState.verbSessionComplete,
        verbStats: { answered: vp.answered || 0, correct: vp.correct || 0 },
      },
      {
        onToggleKanji: () => {
          const next = !vp.showKanji;
          if (typeof store.setVerbShowKanji === 'function') store.setVerbShowKanji(next);
          renderVerbs();
        },
        onChangeSubTab: (st) => {
          speech.stopSpeaking();
          appState.verbSubTab = st;
          if (st === 'quiz' && appState.verbQuestions.length === 0) startNewVerbQuizSet();
          renderVerbs();
        },
        onChangeFilter: (f) => {
          appState.verbGroupFilter = f;
          appState.verbCardIndex = 0;
          appState.verbCardFlipped = false;
          if (appState.verbSubTab === 'quiz') startNewVerbQuizSet();
          renderVerbs();
        },
        onSearch: (val) => {
          appState.verbSearch = val;
          renderVerbs();
          const inp = container.querySelector('.verb-search-input');
          if (inp) {
            inp.focus();
            inp.setSelectionRange(val.length, val.length);
          }
        },
        onChangeTableMode: (mode) => {
          appState.verbTableMode = mode;
          renderVerbs();
        },
        onToggleRowDesire: (verbId) => {
          appState.verbExpandedDesireIds[verbId] = !appState.verbExpandedDesireIds[verbId];
          renderVerbs();
        },
        onFlipCard: () => {
          appState.verbCardFlipped = !appState.verbCardFlipped;
          renderVerbs();
        },
        onMoveCard: (delta) => {
          appState.verbCardIndex += delta;
          appState.verbCardFlipped = false;
          renderVerbs();
        },
        onMarkVerb: (verbId, mastered) => {
          const cur = typeof store.isVerbMastered === 'function' ? store.isVerbMastered(verbId) : false;
          if (mastered !== cur && typeof store.toggleMasteredVerb === 'function') {
            store.toggleMasteredVerb(verbId);
          }
          appState.verbCardFlipped = false;
          appState.verbCardIndex += 1;
          ui.showToast(mastered ? '✅ 외웠어요! 다음 동사로 넘어가요.' : '😅 다시 볼 동사로 남겼어요.');
          renderVerbs();
        },
        onToggleMastered: (verbId) => {
          if (typeof store.toggleMasteredVerb === 'function') {
            const m = store.toggleMasteredVerb(verbId);
            ui.showToast(m ? '외운 동사로 체크했어요!' : '다시 학습할 동사로 옮겼어요.');
          }
          renderVerbs();
        },
        onChangeQuizType: (t) => {
          appState.verbQuizType = t;
          startNewVerbQuizSet();
          renderVerbs();
        },
        onNewQuizSet: () => {
          startNewVerbQuizSet();
          renderVerbs();
          ui.showToast('새 동사 퀴즈 세트를 시작했어요!');
        },
        onSelectChoice: (idx) => {
          if (appState.verbAnswered) return;
          const q = appState.verbQuestions[appState.verbQuizIndex];
          if (!q || !q.choices[idx]) return;
          appState.verbSelectedChoice = idx;
          finalizeVerbAnswer(q.choices[idx].isCorrect, q.choices[idx].hiragana);
        },
        onInputDraft: (val) => {
          appState.verbInputDraft = val;
        },
        onSubmitInput: (val) => {
          if (appState.verbAnswered) return;
          const trimmed = String(val || '').trim();
          if (!trimmed) {
            ui.showToast('히라가나 또는 한글 발음을 입력해 주세요.');
            return;
          }
          const q = appState.verbQuestions[appState.verbQuizIndex];
          if (!q) return;
          const res = verbsMod.evaluateVerbInput(trimmed, q.verb, q.targetFormKey);
          finalizeVerbAnswer(res.isCorrect, trimmed);
        },
        onNextQuestion: () => {
          if (!appState.verbAnswered) return;
          if (appState.verbQuizIndex >= appState.verbQuestions.length - 1) {
            appState.verbSessionComplete = true;
          } else {
            appState.verbQuizIndex += 1;
            appState.verbAnswered = false;
            appState.verbSelectedChoice = null;
            appState.verbLastCorrect = false;
            appState.verbLastUserAnswer = '';
            appState.verbInputDraft = '';
          }
          renderVerbs();
        },
        onSpeak: handleSpeak,
      }
    );
  }

  function renderStudio() {
    const container = document.getElementById('view-studio');
    if (!container || !grammarMod) return;
    const lessons = grammarMod.getGrammarLessonsWithStatus(store.getActiveCharset());
    ui.renderStudioView(
      container,
      {
        subTab: appState.studioSubTab,
        lessons,
        dialogues: grammarMod.DIALOGUES,
        activeDialogueId: appState.activeDialogueId,
        playingTurn: appState.dialoguePlayingTurn,
        hideKo: appState.dialogueHideKo,
        roleplayMode: appState.dialogueRoleplayMode,
        roleplayInputs: appState.dialogueRoleplayInputs,
        roleplayResults: appState.dialogueRoleplayResults,
      },
      {
        onChangeSubTab: (st) => {
          speech.stopSpeaking();
          appState.dialoguePlayingTurn = -1;
          appState.studioSubTab = st;
          renderStudio();
        },
        onSpeak: handleSpeak,
        onUnlockChars: (chars) => {
          if (!Array.isArray(chars) || chars.length === 0) return;
          const active = store.getActiveCharset();
          let added = 0;
          for (const ch of chars) {
            if (!active.has(ch)) {
              store.toggleCharsetChar(ch);
              added += 1;
            }
          }
          gen.clearAiBuffer();
          ui.showToast(`🔓 ${chars.join(', ')} (${added}자) 해금 완료! 문법과 퀴즈에 바로 반영됐어요.`);
          renderHeaderAndSummary();
          renderStudio();
          renderChart();
        },
        onPracticeGrammar: (lesson) => {
          const pool = gen.getEligiblePool('all');
          const keywords = Array.isArray(lesson.quizKeywords) ? lesson.quizKeywords : [];
          let matched = pool.filter((item) => keywords.some((kw) => item.jp.includes(kw)));
          if (matched.length === 0) {
            matched = lesson.examples.map((ex, i) => ({
              id: `${lesson.id}-ex-${i}`,
              level: 'beginner',
              jp: ex.jp,
              jpCompact: charset.stripToCompact(ex.jp),
              readingKo: ex.readingKo,
              readingParts: [{ text: ex.readingKo, isParticleHa: false }],
              meaningKo: ex.meaningKo,
              toneTag: '문법 연습',
              situationTag: lesson.title,
              nuanceNote: lesson.tip,
              acceptedTranscripts: [charset.stripToCompact(ex.jp)],
              tokens: ex.jp.split(/\s+/).map((tok) => ({ jp: tok, readingKo: tok, meaningKo: '', pos: '표현' })),
              distractorsReading: [],
              distractorsMeaning: [],
            }));
          }
          switchTab('quiz');
          appState.mode = 'ko2jp_translate';
          startNewQuestionSet({
            customItems: matched.slice(0, 6),
            reviewLabel: `문법 집중: ${lesson.title} (${Math.min(6, matched.length)}문제)`,
          });
        },
        onSelectDialogue: (dlgId) => {
          speech.stopSpeaking();
          appState.dialoguePlayingTurn = -1;
          appState.activeDialogueId = dlgId;
          renderStudio();
        },
        onPlayDialogue: (dlg) => {
          if (!dlg || !Array.isArray(dlg.lines)) return;
          const texts = dlg.lines.map((l) => l.jp);
          const ok = speech.speakSequence(texts, 0.95, {
            onTurnStart: (idx) => {
              appState.dialoguePlayingTurn = idx;
              if (appState.activeTab === 'studio') renderStudio();
            },
            onComplete: () => {
              appState.dialoguePlayingTurn = -1;
              if (appState.activeTab === 'studio') renderStudio();
            },
            onError: () => {
              appState.dialoguePlayingTurn = -1;
              ui.showToast('이 브라우저에서는 대화 순차 재생을 지원하지 않아요.');
              if (appState.activeTab === 'studio') renderStudio();
            },
          });
          if (!ok) {
            ui.showToast('음성을 재생할 수 없어요.');
          }
        },
        onStopDialogue: () => {
          speech.stopSpeaking();
          appState.dialoguePlayingTurn = -1;
          renderStudio();
        },
        onToggleHideKo: () => {
          appState.dialogueHideKo = !appState.dialogueHideKo;
          renderStudio();
        },
        onToggleRoleplay: () => {
          appState.dialogueRoleplayMode = !appState.dialogueRoleplayMode;
          if (appState.dialogueRoleplayMode) {
            appState.dialogueRoleplayResults = {};
          }
          renderStudio();
        },
        onRoleplayInput: (lineKey, val) => {
          appState.dialogueRoleplayInputs[lineKey] = val;
        },
        onSubmitRoleplayLine: (dlgId, idx, line, rawVal) => {
          const val = String(rawVal || '').trim();
          if (!val) {
            ui.showToast('일본어 또는 한글 발음을 입력해 주세요.');
            return;
          }
          const lineKey = `${dlgId}:${idx}`;
          const fakeItem = {
            jp: line.jp,
            jpCompact: charset.stripToCompact(line.jp),
            readingKo: line.readingKo,
            acceptedTranscripts: line.acceptedTranscripts || [],
          };
          const res = speech.evaluateTranslationAnswer(val, fakeItem);
          appState.dialogueRoleplayResults[lineKey] = {
            isCorrect: res.isCorrect,
            input: val,
          };
          renderStudio();
        },
      }
    );
  }

  function renderVocab() {
    const container = document.getElementById('view-vocab');
    if (!container) return;
    const allWords = gen.extractVocabulary();
    const masteredSet = new Set(store.getMasteredWords());

    ui.renderVocabView(
      container,
      {
        subTab: appState.vocabSubTab,
        allWords,
        masteredSet,
        search: appState.vocabSearch,
        posFilter: appState.vocabPosFilter,
        onlyUnmastered: appState.vocabOnlyUnmastered,
        basicVocab: starterDataMod ? starterDataMod.BASIC_VOCAB : [],
        basicCategories: starterDataMod ? starterDataMod.BASIC_VOCAB_CATEGORIES : [],
        basicCounts: starterDataMod ? starterDataMod.getBasicVocabCategoryCounts() : {},
        basicCategory: appState.basicVocabCategory,
        basicSearch: appState.basicVocabSearch,
        basicHideReading: appState.basicHideReading,
        basicHideMeaning: appState.basicHideMeaning,
        basicRevealedIds: appState.basicRevealedIds,
        basicOnlyUnmastered: appState.basicOnlyUnmastered,
        lifeSentences: starterDataMod ? starterDataMod.LIFE_SENTENCES : [],
        lifeCategories: starterDataMod ? starterDataMod.LIFE_SENTENCE_CATEGORIES : [],
        lifeCounts: starterDataMod ? starterDataMod.getLifeSentenceCategoryCounts() : {},
        lifeCategory: appState.lifeSentenceCategory,
        lifeSearch: appState.lifeSentenceSearch,
        lifeHideReading: appState.lifeHideReading,
        lifeHideMeaning: appState.lifeHideMeaning,
        lifeRevealedIds: appState.lifeRevealedIds,
        lifeOnlyUnmastered: appState.lifeOnlyUnmastered,
        flashcardDeck: appState.flashcardDeck,
        flashcardCategory: appState.flashcardCategory,
        flashcardDirection: appState.flashcardDirection,
        flashcardOnlyUnmastered: appState.flashcardOnlyUnmastered,
        flashcardIndex: appState.flashcardIndex,
        flashcardFlipped: appState.flashcardFlipped,
      },
      {
        onChangeSubTab: (st) => {
          appState.vocabSubTab = st;
          appState.flashcardFlipped = false;
          renderVocab();
        },
        getStarterTtsText: (entry) => (starterDataMod ? starterDataMod.getTtsText(entry) : (entry.kana || entry.jp)),
        isBookmarked: (id) => store.isBookmarked(id),
        onToggleLifeBookmark: (entry) => {
          if (!starterDataMod) return;
          const qItem = starterDataMod.toQuizItem(entry, 'life_sentences', starterDataMod.LIFE_SENTENCES);
          const saved = store.toggleBookmark(qItem);
          ui.showToast(saved ? '즐겨찾기에 저장했어요 ★' : '즐겨찾기를 해제했어요');
          renderHeaderAndSummary();
          renderVocab();
        },
        onBasicCategory: (cat) => {
          appState.basicVocabCategory = cat;
          appState.basicRevealedIds = {};
          renderVocab();
        },
        onBasicSearch: (val) => {
          appState.basicVocabSearch = val;
          renderVocab();
          const inp = container.querySelector('.basic-vocab-search');
          if (inp) {
            inp.focus();
            inp.setSelectionRange(val.length, val.length);
          }
        },
        onToggleBasicHideReading: () => {
          appState.basicHideReading = !appState.basicHideReading;
          appState.basicRevealedIds = {};
          renderVocab();
        },
        onToggleBasicHideMeaning: () => {
          appState.basicHideMeaning = !appState.basicHideMeaning;
          appState.basicRevealedIds = {};
          renderVocab();
        },
        onToggleBasicReveal: (id) => {
          appState.basicRevealedIds[id] = !appState.basicRevealedIds[id];
          renderVocab();
        },
        onToggleBasicUnmastered: () => {
          appState.basicOnlyUnmastered = !appState.basicOnlyUnmastered;
          renderVocab();
        },
        onLifeCategory: (cat) => {
          appState.lifeSentenceCategory = cat;
          appState.lifeRevealedIds = {};
          renderVocab();
        },
        onLifeSearch: (val) => {
          appState.lifeSentenceSearch = val;
          renderVocab();
          const inp = container.querySelector('.life-sentence-search');
          if (inp) {
            inp.focus();
            inp.setSelectionRange(val.length, val.length);
          }
        },
        onToggleLifeHideReading: () => {
          appState.lifeHideReading = !appState.lifeHideReading;
          appState.lifeRevealedIds = {};
          renderVocab();
        },
        onToggleLifeHideMeaning: () => {
          appState.lifeHideMeaning = !appState.lifeHideMeaning;
          appState.lifeRevealedIds = {};
          renderVocab();
        },
        onToggleLifeReveal: (id) => {
          appState.lifeRevealedIds[id] = !appState.lifeRevealedIds[id];
          renderVocab();
        },
        onToggleLifeUnmastered: () => {
          appState.lifeOnlyUnmastered = !appState.lifeOnlyUnmastered;
          renderVocab();
        },
        onJumpToStarterQuiz: (ds, cat) => {
          appState.quizDataset = ds;
          appState.quizStarterCategory = cat || '전체';
          switchTab('quiz');
          startNewQuestionSet();
          ui.showToast(`${cat === '전체' ? '' : cat + ' '}퀴즈를 바로 시작했어요!`);
        },
        onJumpToStarterFlashcard: (ds, cat) => {
          appState.flashcardDeck = ds;
          appState.flashcardCategory = cat || '전체';
          appState.flashcardIndex = 0;
          appState.flashcardFlipped = false;
          appState.vocabSubTab = 'flashcard';
          renderVocab();
        },
        onChangeFlashcardDeck: (deckType) => {
          appState.flashcardDeck = deckType;
          appState.flashcardCategory = '전체';
          appState.flashcardIndex = 0;
          appState.flashcardFlipped = false;
          renderVocab();
        },
        onChangeFlashcardCategory: (cat) => {
          appState.flashcardCategory = cat || '전체';
          appState.flashcardIndex = 0;
          appState.flashcardFlipped = false;
          renderVocab();
        },
        onSearch: (val) => {
          appState.vocabSearch = val;
          renderVocab();
          const inp = container.querySelector('.vocab-search');
          if (inp) {
            inp.focus();
            inp.setSelectionRange(val.length, val.length);
          }
        },
        onPosFilter: (pos) => {
          appState.vocabPosFilter = pos;
          renderVocab();
        },
        onToggleOnlyUnmastered: () => {
          appState.vocabOnlyUnmastered = !appState.vocabOnlyUnmastered;
          renderVocab();
        },
        onToggleMastered: (jp) => {
          const mastered = store.toggleMasteredWord(jp);
          ui.showToast(mastered ? '외운 단어로 체크했어요!' : '다시 학습할 단어로 옮겼어요.');
          renderVocab();
        },
        onChangeFlashcardDirection: (dir) => {
          appState.flashcardDirection = dir;
          appState.flashcardFlipped = false;
          renderVocab();
        },
        onToggleFlashcardFilter: () => {
          appState.flashcardOnlyUnmastered = !appState.flashcardOnlyUnmastered;
          appState.flashcardIndex = 0;
          appState.flashcardFlipped = false;
          renderVocab();
        },
        onFlipFlashcard: () => {
          appState.flashcardFlipped = !appState.flashcardFlipped;
          renderVocab();
        },
        onMoveFlashcard: (delta) => {
          appState.flashcardIndex += delta;
          appState.flashcardFlipped = false;
          renderVocab();
        },
        onMarkFlashcard: (jp, mastered) => {
          const currently = store.isWordMastered(jp);
          if (mastered && !currently) store.toggleMasteredWord(jp);
          else if (!mastered && currently) store.toggleMasteredWord(jp);
          appState.flashcardFlipped = false;
          if (!(mastered && appState.flashcardOnlyUnmastered)) {
            appState.flashcardIndex += 1;
          }
          ui.showToast(mastered ? '✅ 외웠어요! 다음 카드로 넘어가요.' : '😅 다시 볼 카드로 남겼어요.');
          renderVocab();
        },
        onSpeak: handleSpeak,
      }
    );
  }

  function renderReview() {
    const container = document.getElementById('view-review');
    if (!container) return;
    ui.renderReviewView(
      container,
      {
        subTab: appState.reviewSubTab,
        wrongNotes: store.getWrongNotes(),
        confirmClearAll: appState.confirmClearWrongs,
        bookmarks: store.getBookmarks(),
        bookmarkFilter: appState.bookmarkFilter,
      },
      {
        onChangeSubTab: (st) => {
          appState.reviewSubTab = st;
          appState.confirmClearWrongs = false;
          renderReview();
        },
        onStartWrongReview: () => {
          const items = store.getWrongNotes().map((entry) => entry.item);
          if (items.length === 0) return;
          switchTab('quiz');
          startNewQuestionSet({
            customItems: items,
            reviewLabel: `오답 노트 ${items.length}문제 집중 복습`,
          });
        },
        onAskClearWrongs: () => {
          appState.confirmClearWrongs = true;
          renderReview();
        },
        onCancelClearWrongs: () => {
          appState.confirmClearWrongs = false;
          renderReview();
        },
        onConfirmClearWrongs: () => {
          store.clearWrongNotes();
          appState.confirmClearWrongs = false;
          ui.showToast('오답 노트를 초기화했어요.');
          renderHeaderAndSummary();
          renderReview();
        },
        onDeleteWrong: (id) => {
          store.removeWrongNote(id);
          renderHeaderAndSummary();
          renderReview();
        },
        onChangeFilter: (f) => {
          appState.bookmarkFilter = f;
          renderReview();
        },
        onStartBookmarkReview: (items) => {
          if (!items || items.length === 0) return;
          switchTab('quiz');
          startNewQuestionSet({
            customItems: items,
            reviewLabel: `즐겨찾기 ${items.length}문장 복습`,
          });
        },
        onSpeak: handleSpeak,
        isBookmarked: (id) => store.isBookmarked(id),
        onToggleBookmark: (item) => {
          const saved = store.toggleBookmark(item);
          ui.showToast(saved ? '즐겨찾기에 저장했어요 ★' : '즐겨찾기를 해제했어요');
          renderHeaderAndSummary();
          renderReview();
        },
      }
    );
  }

  function renderChart() {
    const container = document.getElementById('view-chart');
    const state = store.getState();
    const unlockedSet = new Set(state.settings.unlockedExtraChars || []);
    const unlockedExtras = charset.EXTRA_HIRAGANA.filter((k) => unlockedSet.has(k.char));

    ui.renderChartView(
      container,
      {
        basic22: charset.BASIC_22,
        dakuten11: charset.DAKUTEN_11,
        unlockedExtras,
        weakMap: state.charWeakness || {},
      },
      {
        onSpeak: handleSpeak,
        onOpenCharsetModal: () => openSettingsModal('charset'),
      }
    );
  }

  function renderSettingsModal() {
    const modal = document.getElementById('settings-modal');
    const body = document.getElementById('settings-modal-body');
    if (!modal || !body) return;
    modal.hidden = !appState.modalOpen;
    if (!appState.modalOpen) return;

    const modalTabs = modal.querySelectorAll('.modal-tab');
    for (const tabBtn of modalTabs) {
      tabBtn.classList.toggle('is-active', tabBtn.dataset.modalTab === appState.modalTab);
    }

    const unlockedItemsAll = gen.getUnlockedMatchingItems('all');
    const totalEligible = gen.getAllEligibleCount();

    ui.renderSettingsModalBody(
      body,
      appState.modalTab,
      {
        activeSet: store.getActiveCharset(),
        isStrict33: store.isStrict33Mode(),
        baseEligibleCount: Math.max(0, totalEligible - unlockedItemsAll.length),
        unlockedMatchCount: unlockedItemsAll.length,
        eligibleCount: totalEligible,
        basic22: charset.BASIC_22,
        dakuten11: charset.DAKUTEN_11,
        extraHiragana: charset.EXTRA_HIRAGANA,
        settings: store.getState().settings,
        prefetchStatus: gen.getPrefetchStatus(),
        syncStatus: syncManager ? syncManager.getStatus() : { state: 'disconnected', code: '', lastSyncedAt: 0, message: '동기화 모듈을 불러오지 못했어요.' },
        syncLink: syncManager && syncManager.getStatus().code ? syncManager.getSyncLink(syncManager.getStatus().code) : '',
        syncCodeDraft: appState.syncCodeDraft,
      },
      {
        onGenerateAndFillSyncCode: () => {
          if (!syncManager) return;
          appState.syncCodeDraft = syncManager.generateSyncCode();
          renderSettingsModal();
          ui.showToast('새 동기화 코드를 만들었어요! [연동 시작]을 눌러주세요.');
        },
        onConnectSync: async (rawCode) => {
          if (!syncManager) return;
          appState.syncCodeDraft = rawCode;
          const res = await syncManager.connect(rawCode);
          if (res.ok) {
            ui.showToast('☁️ 기기 연동 완료! 기존 기록이 유지·동기화됩니다.');
            renderAll();
          } else {
            renderSettingsModal();
          }
        },
        onCopySyncLink: (link) => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).then(
              () => ui.showToast('연동 링크를 복사했어요! 다른 기기에서 열어주세요.'),
              () => ui.showToast('복사에 실패했어요. 동기화 코드를 직접 입력해 주세요.')
            );
          } else {
            ui.showToast('동기화 코드를 복사해 다른 기기에 입력해 주세요.');
          }
        },
        onPushSyncNow: async () => {
          if (!syncManager) return;
          const res = await syncManager.pushNow();
          if (res.ok) ui.showToast('클라우드에 최신 기록을 저장했어요!');
        },
        onDisconnectSync: () => {
          if (!syncManager) return;
          syncManager.disconnect();
          renderHeaderSyncPill();
          renderSettingsModal();
          ui.showToast('연동을 해제했어요. 로컬 기록은 그대로 남습니다.');
        },
        onToggleChar: (ch) => {
          const isExtra = !charset.ALLOWED_33_SET.has(ch);
          const wasOn = store.getActiveCharset().has(ch);
          const ok = store.toggleCharsetChar(ch);
          if (!ok) {
            ui.showToast('최소 3자 이상은 유지해야 해요.');
            return;
          }
          gen.clearAiBuffer();
          const newUnlockedCount = gen.getUnlockedMatchingItems('all').length;
          if (isExtra) {
            if (!wasOn) {
              ui.showToast(`'${ch}' 해금! 해금 문장 ${newUnlockedCount}개가 퀴즈에 우선 출제돼요.`);
            } else {
              ui.showToast(`'${ch}' 해제했어요. (남은 해금 문장 ${newUnlockedCount}개)`);
            }
          }
          renderHeaderAndSummary();
          renderSettingsModal();
          renderChart();
          if (isExtra && !wasOn) {
            startNewQuestionSet({ prioritizeChars: [ch] });
          } else {
            startNewQuestionSet();
          }
        },
        onPracticeUnlocked: () => {
          const items = gen.getUnlockedMatchingItems('all');
          if (items.length === 0) {
            ui.showToast('현재 해금된 추가 문장이 없어요.');
            return;
          }
          closeSettingsModal();
          switchTab('quiz');
          startNewQuestionSet({
            customItems: items,
            reviewLabel: `해금한 글자 문장 집중 학습 (${items.length}개)`,
          });
        },
        onResetCharset: () => {
          store.resetCharsetTo33();
          gen.clearAiBuffer();
          ui.showToast('기본 33자 엄격 모드로 복원했어요.');
          renderHeaderAndSummary();
          renderSettingsModal();
          renderChart();
          startNewQuestionSet();
        },
        onSaveAiSettings: (partial) => {
          store.updateSettings(partial);
          ui.showToast('AI 확장 설정을 저장했어요.');
          renderSettingsModal();
          if (partial.aiEnabled) {
            gen.prefetchAiInBackground(appState.level).then(() => {
              if (appState.modalOpen && appState.modalTab === 'ai') renderSettingsModal();
            });
          }
        },
        onClearAiBuffer: () => {
          gen.clearAiBuffer();
          renderSettingsModal();
          ui.showToast('AI 버퍼를 비웠어요.');
        },
        onTestAiPrefetch: () => {
          gen.prefetchAiInBackground(appState.level, null, { force: true }).then((res) => {
            renderSettingsModal();
            if (res.ok) {
              ui.showToast(`검증 통과 AI 문장 ${res.added}개를 받아왔어요!`);
            } else if (res.reason === 'filtered-out') {
              ui.showToast('AI 연결 정상! 이번 배치는 33자 기준에 안 맞아 로컬 풀을 유지해요.');
            } else {
              ui.showToast('응답이 지연되어 로컬 검증 풀로 계속해요.');
            }
          });
        },
      }
    );
  }

  function openSettingsModal(tab) {
    appState.modalOpen = true;
    appState.modalTab = tab || 'charset';
    renderSettingsModal();
  }

  function closeSettingsModal() {
    appState.modalOpen = false;
    renderSettingsModal();
  }

  function switchTab(tab) {
    appState.activeTab = tab;
    appState.confirmClearWrongs = false;
    speech.stopSpeaking();
    appState.dialoguePlayingTurn = -1;
    recognizer.stop();
    resetTutorState();

    const views = {
      quiz: document.getElementById('view-quiz'),
      verbs: document.getElementById('view-verbs'),
      studio: document.getElementById('view-studio'),
      vocab: document.getElementById('view-vocab'),
      review: document.getElementById('view-review'),
      chart: document.getElementById('view-chart'),
    };
    for (const [key, node] of Object.entries(views)) {
      if (!node) continue;
      const active = key === tab;
      node.hidden = !active;
      node.classList.toggle('is-active', active);
    }

    const tabBtns = document.querySelectorAll('[data-tab]');
    for (const btn of tabBtns) {
      btn.classList.toggle('is-active', btn.dataset.tab === tab);
    }

    if (tab === 'verbs' && appState.verbSubTab === 'quiz' && appState.verbQuestions.length === 0) {
      startNewVerbQuizSet();
    }

    renderCurrentTab();
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function renderCurrentTab() {
    if (appState.activeTab === 'quiz') renderQuiz();
    else if (appState.activeTab === 'verbs') renderVerbs();
    else if (appState.activeTab === 'studio') renderStudio();
    else if (appState.activeTab === 'vocab') renderVocab();
    else if (appState.activeTab === 'review') renderReview();
    else if (appState.activeTab === 'chart') renderChart();
  }

  function renderAll() {
    renderHeaderAndSummary();
    renderCurrentTab();
    renderSettingsModal();
  }

  function bindGlobalEvents() {
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    const openSyncBtn = document.getElementById('btn-open-sync');
    if (openSyncBtn) openSyncBtn.addEventListener('click', () => openSettingsModal('sync'));

    const openSettingsBtn = document.getElementById('btn-open-settings');
    if (openSettingsBtn) openSettingsBtn.addEventListener('click', () => openSettingsModal('charset'));

    const openCharsetBtn = document.getElementById('btn-open-charset');
    if (openCharsetBtn) openCharsetBtn.addEventListener('click', () => openSettingsModal('charset'));

    const closeSettingsBtn = document.getElementById('btn-close-settings');
    if (closeSettingsBtn) closeSettingsBtn.addEventListener('click', closeSettingsModal);

    const modalBackdrop = document.getElementById('settings-modal');
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) closeSettingsModal();
      });
    }

    document.querySelectorAll('[data-modal-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.modalTab = btn.dataset.modalTab;
        renderSettingsModal();
      });
    });

    // 키보드 단축키: 1~4 보기 선택, Enter/Space 다음 문제, R 다시 듣기, Shift+R 느리게
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && appState.modalOpen) {
        closeSettingsModal();
        return;
      }

      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || appState.modalOpen) return;

      // 동사 마스터 키보드 단축키
      if (appState.activeTab === 'verbs' && verbsMod) {
        if (appState.verbSubTab === 'cards') {
          const list = verbsMod.filterVerbs(appState.verbGroupFilter);
          if (list.length === 0) return;
          if (e.key === ' ') {
            e.preventDefault();
            appState.verbCardFlipped = !appState.verbCardFlipped;
            renderVerbs();
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            appState.verbCardIndex += 1;
            appState.verbCardFlipped = false;
            renderVerbs();
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            appState.verbCardIndex -= 1;
            appState.verbCardFlipped = false;
            renderVerbs();
          } else if (e.key === 'r' || e.key === 'R') {
            e.preventDefault();
            const safeIdx = ((appState.verbCardIndex % list.length) + list.length) % list.length;
            handleSpeak(list[safeIdx].example.jp_hiragana, e.shiftKey ? 0.7 : 1.0);
          }
          return;
        }
        if (appState.verbSubTab === 'quiz' && !appState.verbSessionComplete) {
          const vq = appState.verbQuestions[appState.verbQuizIndex];
          if (!vq) return;
          if (e.key >= '1' && e.key <= '4' && !appState.verbAnswered && (vq.type === 'group' || vq.type === 'conj_choice' || vq.type === 'desire_choice')) {
            const idx = Number(e.key) - 1;
            if (vq.choices[idx]) {
              e.preventDefault();
              appState.verbSelectedChoice = idx;
              finalizeVerbAnswer(vq.choices[idx].isCorrect, vq.choices[idx].hiragana);
            }
            return;
          }
          if ((e.key === 'Enter' || e.key === ' ') && appState.verbAnswered) {
            e.preventDefault();
            if (appState.verbQuizIndex >= appState.verbQuestions.length - 1) {
              appState.verbSessionComplete = true;
            } else {
              appState.verbQuizIndex += 1;
              appState.verbAnswered = false;
              appState.verbSelectedChoice = null;
              appState.verbLastCorrect = false;
              appState.verbLastUserAnswer = '';
              appState.verbInputDraft = '';
            }
            renderVerbs();
            return;
          }
          if (e.key === 'r' || e.key === 'R') {
            e.preventDefault();
            handleSpeak(appState.verbAnswered && vq.type !== 'group' ? vq.answerHiragana : vq.verb.forms.dict.hiragana, e.shiftKey ? 0.7 : 1.0);
          }
          return;
        }
      }

      // 단어장 플래시카드 Space 뒤집기
      if (appState.activeTab === 'vocab' && appState.vocabSubTab === 'flashcard' && e.key === ' ') {
        e.preventDefault();
        appState.flashcardFlipped = !appState.flashcardFlipped;
        renderVocab();
        return;
      }

      if (appState.activeTab !== 'quiz' || appState.sessionComplete) return;

      const currentQ = appState.questions[appState.currentIndex];
      if (!currentQ) return;

      if (e.key >= '1' && e.key <= '4' && !appState.answered) {
        if (
          currentQ.questionMode === 'reading' ||
          currentQ.questionMode === 'meaning' ||
          currentQ.questionMode === 'ko2jp_choice'
        ) {
          const idx = Number(e.key) - 1;
          if (currentQ.choices[idx]) {
            e.preventDefault();
            appState.selectedChoiceIndex = idx;
            finalizeAnswer(currentQ.choices[idx].isCorrect, currentQ.choices[idx].text, false);
          }
        }
        return;
      }

      if (e.key === 'Backspace' && !appState.answered && currentQ.questionMode === 'ko2jp_build') {
        if (appState.buildSelectedTileIds.length > 0) {
          e.preventDefault();
          appState.buildSelectedTileIds.pop();
          renderQuiz();
        }
        return;
      }

      if (e.key === 'Enter' && !appState.answered && currentQ.questionMode === 'ko2jp_build') {
        if (appState.buildSelectedTileIds.length > 0 && currentQ.tileChallenge) {
          e.preventDefault();
          const tileMap = new Map(currentQ.tileChallenge.tiles.map((t) => [t.tileId, t]));
          const userTokens = appState.buildSelectedTileIds.map((id) => (tileMap.get(id) ? tileMap.get(id).text : '')).filter(Boolean);
          const userStr = userTokens.join(' ');
          const targetCompact = speech.normalizeForMatch(currentQ.tileChallenge.answerTokens.join(''));
          const userCompact = speech.normalizeForMatch(userTokens.join(''));
          const isCorrect = targetCompact === userCompact;
          const near = !isCorrect && speech.evaluateTranslationAnswer(userStr, currentQ.item).isNearMiss;
          finalizeAnswer(isCorrect, userStr, near);
        }
        return;
      }

      if ((e.key === 'Enter' || e.key === ' ') && appState.answered) {
        e.preventDefault();
        advanceToNextQuestion();
        return;
      }

      if (e.key === 'r' || e.key === 'R') {
        // 스포일러 방지: 한→일 객관식·조립 미응답 상태에서는 TTS 차단
        if (
          !appState.answered &&
          (currentQ.questionMode === 'ko2jp_choice' || currentQ.questionMode === 'ko2jp_build')
        ) {
          return;
        }
        e.preventDefault();
        handleSpeak(currentQ.item.ttsText || currentQ.item.jp, e.shiftKey ? 0.7 : 1.0);
      }
    });
  }

  function init() {
    bindGlobalEvents();
    renderHeaderSyncPill();
    startNewQuestionSet();

    // URL 쿼리(?sync=...) 또는 저장된 syncCode로 자동 기기 연동
    if (syncManager) {
      let urlSyncCode = '';
      try {
        const params = new URLSearchParams(window.location.search);
        urlSyncCode = params.get('sync') || '';
        if (urlSyncCode && window.history && window.history.replaceState) {
          const cleanUrl = new URL(window.location.href);
          cleanUrl.searchParams.delete('sync');
          window.history.replaceState({}, document.title, cleanUrl.toString());
        }
      } catch (_) {
        urlSyncCode = '';
      }
      const savedSyncCode = store.getState().settings.syncCode || '';
      const codeToConnect = urlSyncCode || savedSyncCode;
      if (codeToConnect) {
        syncManager.connect(codeToConnect).then((res) => {
          if (res.ok && urlSyncCode) {
            ui.showToast('☁️ 연동 링크로 기존 학습 기록을 불러왔어요!');
          }
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
