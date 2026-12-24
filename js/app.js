(function () {
  'use strict';

  const { charset, storage: storageMod, sync: syncMod, speech, generator: generatorMod, ui } = window.KanaApp;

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
    lastUserAnswer: '',
    sessionCorrect: 0,
    sessionWrongItems: [],
    sessionComplete: false,
    reviewContextLabel: '',
    reviewCustomItems: null,

    // 음성 인식 상태
    isListening: false,
    speechFallback: false,
    speechStatusText: '',
    speechTranscript: '',
    manualInputDraft: '',

    // UI 보조 상태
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
      let matched = null;
      for (const candidate of list) {
        const res = speech.evaluateSpeechAnswer(candidate, currentQ.item);
        if (res.isCorrect) {
          matched = { candidate, res };
          break;
        }
      }
      if (matched) {
        finalizeAnswer(true, matched.candidate);
      } else {
        finalizeAnswer(false, finalText);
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

  function startNewQuestionSet(options) {
    const opts = options || {};
    speech.stopSpeaking();
    recognizer.stop();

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
    appState.lastUserAnswer = '';
    appState.sessionCorrect = 0;
    appState.sessionWrongItems = [];
    appState.sessionComplete = false;
    appState.isListening = false;
    appState.speechTranscript = '';
    appState.speechStatusText = speech.isSpeechRecognitionSupported()
      ? '마이크 버튼을 눌러 일본어로 읽어보세요 (ja-JP)'
      : '이 브라우저는 음성 인식을 지원하지 않아요. 아래 직접 입력창을 이용해 주세요.';
    appState.speechFallback = !speech.isSpeechRecognitionSupported();
    appState.manualInputDraft = '';

    renderAll();

    if (!opts.silentToast && !appState.reviewCustomItems) {
      const prog = gen.getDeckProgress(appState.level);
      if (prog.total > 0 && prog.remaining === 0) {
        ui.showToast('🎉 이 난이도의 모든 새 문장을 완주했어요! 다음 세트부터 새 순환을 시작해요.');
      }
    }

    // 선택적 백그라운드 AI 프리패치 (버퍼 3개 미만일 때 UI 비차단 보충)
    if (!appState.reviewCustomItems && store.getState().settings.aiEnabled && gen.getPrefetchStatus().bufferedCount < 3) {
      gen.prefetchAiInBackground(appState.level).then(() => {
        if (appState.activeTab === 'quiz') renderQuiz();
        if (appState.modalOpen && appState.modalTab === 'ai') renderSettingsModal();
      });
    }
  }

  function finalizeAnswer(isCorrect, userAnswerText) {
    const currentQ = appState.questions[appState.currentIndex];
    if (!currentQ || appState.answered) return;

    recognizer.stop();
    appState.answered = true;
    appState.lastCorrect = isCorrect;
    appState.lastUserAnswer = String(userAnswerText || '');

    if (isCorrect) {
      appState.sessionCorrect += 1;
    } else {
      appState.sessionWrongItems.push(currentQ.item);
    }

    store.recordAnswer(currentQ.item, isCorrect, userAnswerText);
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
      navChartLabel.textContent = isStrict ? '배운 글자표 (33)' : `배운 글자표 (${activeSet.size})`;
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

    const bmBadge = document.getElementById('nav-bookmark-count');
    if (bmBadge) {
      bmBadge.textContent = String(bookmarkCount);
      bmBadge.hidden = bookmarkCount === 0;
    }

    const summaryEl = document.getElementById('summary-bar');
    ui.renderSummaryBar(
      summaryEl,
      {
        stats: store.getStats(),
        weakChars: store.getWeakChars(5),
      },
      { onSpeak: handleSpeak }
    );
  }

  function renderQuiz() {
    const container = document.getElementById('view-quiz');
    ui.renderQuizView(
      container,
      {
        level: appState.level,
        mode: appState.mode,
        questions: appState.questions,
        currentIndex: appState.currentIndex,
        answered: appState.answered,
        selectedChoiceIndex: appState.selectedChoiceIndex,
        lastCorrect: appState.lastCorrect,
        lastUserAnswer: appState.lastUserAnswer,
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
        deckProgress: gen.getDeckProgress(appState.level),
        aiStatus: gen.getPrefetchStatus(),
      },
      {
        onChangeLevel: (lv) => {
          appState.level = lv;
          store.updateSettings({ level: lv });
          startNewQuestionSet();
        },
        onChangeMode: (m) => {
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
        onSubmitManualSpeech: (val) => {
          if (appState.answered) return;
          const trimmed = String(val || '').trim();
          if (!trimmed) {
            ui.showToast('히라가나 또는 한글 발음을 입력해 주세요.');
            return;
          }
          const currentQ = appState.questions[appState.currentIndex];
          const res = speech.evaluateSpeechAnswer(trimmed, currentQ.item);
          appState.speechTranscript = trimmed;
          finalizeAnswer(res.isCorrect, trimmed);
        },
        onNextQuestion: () => {
          if (!appState.answered) return;
          if (appState.currentIndex >= appState.questions.length - 1) {
            appState.sessionComplete = true;
          } else {
            appState.currentIndex += 1;
            appState.answered = false;
            appState.selectedChoiceIndex = null;
            appState.lastCorrect = false;
            appState.lastUserAnswer = '';
            appState.speechTranscript = '';
            appState.manualInputDraft = '';
            appState.speechStatusText = speech.isSpeechRecognitionSupported()
              ? '마이크 버튼을 눌러 일본어로 읽어보세요 (ja-JP)'
              : '이 브라우저는 음성 인식을 지원하지 않아요. 아래 직접 입력창을 이용해 주세요.';
            appState.speechFallback = !speech.isSpeechRecognitionSupported();
          }
          renderQuiz();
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
      }
    );
  }

  function renderWrongNotes() {
    const container = document.getElementById('view-wrong');
    ui.renderWrongNotesView(container, store.getWrongNotes(), appState.confirmClearWrongs, {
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
        renderWrongNotes();
      },
      onCancelClearWrongs: () => {
        appState.confirmClearWrongs = false;
        renderWrongNotes();
      },
      onConfirmClearWrongs: () => {
        store.clearWrongNotes();
        appState.confirmClearWrongs = false;
        ui.showToast('오답 노트를 초기화했어요.');
        renderHeaderAndSummary();
        renderWrongNotes();
      },
      onDeleteWrong: (id) => {
        store.removeWrongNote(id);
        renderHeaderAndSummary();
        renderWrongNotes();
      },
      onSpeak: handleSpeak,
      isBookmarked: (id) => store.isBookmarked(id),
      onToggleBookmark: (item) => {
        const saved = store.toggleBookmark(item);
        ui.showToast(saved ? '즐겨찾기에 저장했어요 ★' : '즐겨찾기를 해제했어요');
        renderHeaderAndSummary();
        renderWrongNotes();
      },
    });
  }

  function renderBookmarks() {
    const container = document.getElementById('view-bookmarks');
    ui.renderBookmarksView(container, store.getBookmarks(), appState.bookmarkFilter, {
      onChangeFilter: (f) => {
        appState.bookmarkFilter = f;
        renderBookmarks();
      },
      onStartBookmarkReview: (items) => {
        if (!items || items.length === 0) return;
        switchTab('quiz');
        startNewQuestionSet({
          customItems: items,
          reviewLabel: `즐겨찾기 ${items.length}문장 복습`,
        });
      },
      onToggleBookmark: (item) => {
        const saved = store.toggleBookmark(item);
        ui.showToast(saved ? '즐겨찾기에 저장했어요 ★' : '즐겨찾기를 해제했어요');
        renderHeaderAndSummary();
        renderBookmarks();
      },
      onSpeak: handleSpeak,
    });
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
          gen.prefetchAiInBackground(appState.level).then((res) => {
            renderSettingsModal();
            if (res.ok) {
              ui.showToast(`검증 통과 AI 문장 ${res.added}개를 받아왔어요!`);
            } else {
              ui.showToast('로컬 검증 풀로 자동 폴백되었어요.');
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
    recognizer.stop();

    const views = {
      quiz: document.getElementById('view-quiz'),
      wrong: document.getElementById('view-wrong'),
      bookmarks: document.getElementById('view-bookmarks'),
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

    renderCurrentTab();
  }

  function renderCurrentTab() {
    if (appState.activeTab === 'quiz') renderQuiz();
    else if (appState.activeTab === 'wrong') renderWrongNotes();
    else if (appState.activeTab === 'bookmarks') renderBookmarks();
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
      if (appState.activeTab !== 'quiz' || appState.sessionComplete) return;

      const currentQ = appState.questions[appState.currentIndex];
      if (!currentQ) return;

      if (e.key >= '1' && e.key <= '4' && !appState.answered) {
        if (currentQ.questionMode === 'reading' || currentQ.questionMode === 'meaning') {
          const idx = Number(e.key) - 1;
          if (currentQ.choices[idx]) {
            e.preventDefault();
            appState.selectedChoiceIndex = idx;
            finalizeAnswer(currentQ.choices[idx].isCorrect, currentQ.choices[idx].text);
          }
        }
        return;
      }

      if ((e.key === 'Enter' || e.key === ' ') && appState.answered) {
        e.preventDefault();
        if (appState.currentIndex >= appState.questions.length - 1) {
          appState.sessionComplete = true;
        } else {
          appState.currentIndex += 1;
          appState.answered = false;
          appState.selectedChoiceIndex = null;
          appState.lastCorrect = false;
          appState.lastUserAnswer = '';
          appState.speechTranscript = '';
          appState.manualInputDraft = '';
        }
        renderQuiz();
        return;
      }

      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleSpeak(currentQ.item.jp, e.shiftKey ? 0.7 : 1.0);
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
