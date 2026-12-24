(function (root) {
  'use strict';

  const LEVEL_LABELS = {
    all: '전체',
    beginner: '초급',
    intermediate: '중급',
    advanced: '고급',
  };

  const MODE_LABELS = {
    reading: '발음 맞히기',
    meaning: '뜻 맞히기',
    speech: '음성 인식',
    mix: '랜덤 믹스',
  };

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs && typeof attrs === 'object') {
      for (const [key, val] of Object.entries(attrs)) {
        if (val === undefined || val === null || val === false) continue;
        if (key === 'className') {
          node.className = String(val);
        } else if (key === 'text') {
          node.textContent = String(val);
        } else if (key === 'dataset' && typeof val === 'object') {
          for (const [dKey, dVal] of Object.entries(val)) {
            node.dataset[dKey] = String(dVal);
          }
        } else if (key.startsWith('on') && typeof val === 'function') {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else if (key === 'checked' || key === 'disabled' || key === 'hidden' || key === 'selected') {
          node[key] = Boolean(val);
        } else {
          node.setAttribute(key, val === true ? '' : String(val));
        }
      }
    }
    appendChildren(node, children);
    return node;
  }

  function appendChildren(parent, children) {
    if (children === undefined || children === null || children === false) return;
    const list = Array.isArray(children) ? children : [children];
    for (const child of list) {
      if (child === undefined || child === null || child === false) continue;
      if (typeof child === 'string' || typeof child === 'number') {
        parent.appendChild(document.createTextNode(String(child)));
      } else {
        parent.appendChild(child);
      }
    }
  }

  function clearAndAppend(container, node) {
    if (!container) return;
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    appendChildren(container, node);
  }

  function renderPronunciationNode(item, showBadge) {
    const wrap = el('span');
    const parts = Array.isArray(item.readingParts) && item.readingParts.length > 0
      ? item.readingParts
      : [{ text: item.readingKo, isParticleHa: false }];

    const labels = [];
    for (const part of parts) {
      if (part.isParticleHa) {
        wrap.appendChild(
          el('span', {
            className: 'particle-highlight',
            text: part.text,
            title: part.label || '조사 발음 강조',
          })
        );
        if (part.label && !labels.includes(part.label)) {
          labels.push(part.label);
        }
      } else {
        wrap.appendChild(document.createTextNode(part.text));
      }
    }

    if (showBadge !== false && labels.length > 0) {
      for (const lbl of labels) {
        wrap.appendChild(el('span', { className: 'particle-note-inline', text: lbl }));
      }
    }
    return wrap;
  }

  function renderWordBreakdown(item) {
    const section = el('div', { className: 'breakdown-section' });
    section.appendChild(el('p', { className: 'breakdown-title', text: '단어별 뜻 풀이' }));

    const grid = el('div', { className: 'token-grid' });
    const tokens = Array.isArray(item.tokens) ? item.tokens : [];
    for (const token of tokens) {
      const isSpecialParticle =
        token.pos === '조사' && (token.jp === 'は' || token.jp === 'へ' || token.jp === 'を');
      const card = el('div', {
        className: 'token-card' + (isSpecialParticle ? ' is-particle-ha' : ''),
      });

      const posClass = 'pos-tag pos-' + (['명사', '조사', '형용사', '표현'].includes(token.pos) ? token.pos : '표현');
      card.appendChild(
        el('div', { className: 'token-top' }, [
          el('span', { className: 'token-jp', text: token.jp }),
          el('span', { className: posClass, text: token.pos || '표현' }),
        ])
      );
      card.appendChild(
        el('div', { className: 'token-reading' }, [
          isSpecialParticle
            ? el('span', { className: 'particle-highlight', text: token.readingKo })
            : document.createTextNode(token.readingKo),
        ])
      );
      card.appendChild(el('div', { className: 'token-meaning', text: token.meaningKo }));
      if (token.particleNote) {
        card.appendChild(el('div', { className: 'token-note', text: token.particleNote }));
      }
      grid.appendChild(card);
    }
    section.appendChild(grid);
    return section;
  }

  function renderSummaryBar(container, data, handlers) {
    const { stats, weakChars } = data;
    const statsRow = el('div', { className: 'stats-row' }, [
      el('div', { className: 'stat-item' }, [
        el('span', { text: '누적 정답률' }),
        el('span', { className: 'stat-value', text: `${stats.accuracy}%` }),
        el('span', { text: `(${stats.totalCorrect}/${stats.totalAnswered})` }),
      ]),
      el('div', { className: 'stat-item' }, [
        el('span', { text: '연속 정답' }),
        el('span', { className: 'stat-value is-streak', text: `${stats.currentStreak}` }),
        el('span', { text: `최고 ${stats.bestStreak}` }),
      ]),
    ]);

    const weakRow = el('div', { className: 'weak-row' });
    weakRow.appendChild(el('span', { className: 'weak-label', text: '자주 틀린 글자:' }));
    if (!weakChars || weakChars.length === 0) {
      weakRow.appendChild(el('span', { className: 'stat-item', text: '아직 없음 ✨' }));
    } else {
      for (const entry of weakChars) {
        weakRow.appendChild(
          el(
            'button',
            {
              type: 'button',
              className: 'weak-chip',
              title: `${entry.char} (${entry.wrong}회 오답 / 오답률 ${entry.rate}%) · 클릭하면 발음 듣기`,
              onClick: () => handlers.onSpeak(entry.char, 1.0),
            },
            [
              document.createTextNode(entry.char),
              el('small', { text: `${entry.wrong}` }),
            ]
          )
        );
      }
    }

    clearAndAppend(container, [statsRow, weakRow]);
  }

  function renderQuizView(container, state, handlers) {
    const nodes = [];

    // 상단 난이도 / 모드 / 새 문제 세트 컨트롤
    const controls = el('div', { className: 'quiz-controls' });

    const levelRow = el('div', { className: 'control-row' });
    const levelGroup = el('div', { className: 'control-group' }, [
      el('span', { className: 'control-label', text: '난이도' }),
    ]);
    for (const lv of ['all', 'beginner', 'intermediate', 'advanced']) {
      levelGroup.appendChild(
        el('button', {
          type: 'button',
          className: 'seg-btn' + (state.level === lv ? ' is-active' : ''),
          text: LEVEL_LABELS[lv],
          onClick: () => handlers.onChangeLevel(lv),
        })
      );
    }
    levelRow.appendChild(levelGroup);
    levelRow.appendChild(
      el('button', {
        type: 'button',
        className: 'btn btn-primary btn-sm',
        text: '↻ 새 문제 세트',
        onClick: () => handlers.onNewSet(),
      })
    );
    controls.appendChild(levelRow);

    const modeRow = el('div', { className: 'control-row' });
    const modeGroup = el('div', { className: 'control-group' }, [
      el('span', { className: 'control-label', text: '모드' }),
    ]);
    for (const m of ['reading', 'meaning', 'speech', 'mix']) {
      modeGroup.appendChild(
        el('button', {
          type: 'button',
          className: 'seg-btn' + (state.mode === m ? ' is-active' : ''),
          text: MODE_LABELS[m],
          onClick: () => handlers.onChangeMode(m),
        })
      );
    }
    modeRow.appendChild(modeGroup);
    controls.appendChild(modeRow);
    nodes.push(controls);

    // 집중 복습 배너
    if (state.reviewContextLabel) {
      nodes.push(
        el('div', { className: 'review-banner' }, [
          el('span', { text: `📌 ${state.reviewContextLabel}` }),
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '일반 퀴즈로 복귀',
            onClick: () => handlers.onExitReviewMode(),
          }),
        ])
      );
    }

    // 세트 완료 화면
    if (state.sessionComplete) {
      const total = state.questions.length;
      const correct = state.sessionCorrect;
      const rate = total > 0 ? Math.round((correct / total) * 100) : 0;
      const emoji = rate >= 90 ? '🎉' : rate >= 70 ? '👏' : '💪';

      const completeActions = [];
      if (state.sessionWrongItems.length > 0) {
        completeActions.push(
          el('button', {
            type: 'button',
            className: 'btn btn-accent',
            text: `방금 틀린 ${state.sessionWrongItems.length}문제 다시 풀기`,
            onClick: () => handlers.onRetrySessionWrongs(),
          })
        );
      }
      completeActions.push(
        el('button', {
          type: 'button',
          className: 'btn btn-primary',
          text: '↻ 바로 다음 세트 시작',
          onClick: () => handlers.onNewSet(),
        })
      );

      nodes.push(
        el('div', { className: 'complete-card' }, [
          el('div', { className: 'complete-emoji', text: emoji }),
          el('h2', { className: 'complete-title', text: '세트 완료!' }),
          el('p', {
            className: 'complete-sub',
            text: rate >= 80 ? '자연스러운 일상 회화가 입에 붙고 있어요!' : '단어별 뜻 풀이를 떠올리며 한 번 더 도전해 봐요.',
          }),
          el('div', { className: 'complete-stats' }, [
            el('div', { className: 'complete-stat-box' }, [
              el('span', { className: 'complete-stat-num', text: `${correct}/${total}` }),
              el('span', { className: 'complete-stat-label', text: '맞힌 문제' }),
            ]),
            el('div', { className: 'complete-stat-box' }, [
              el('span', { className: 'complete-stat-num', text: `${rate}%` }),
              el('span', { className: 'complete-stat-label', text: '세트 정답률' }),
            ]),
            el('div', { className: 'complete-stat-box' }, [
              el('span', { className: 'complete-stat-num', text: `${state.stats.currentStreak}` }),
              el('span', { className: 'complete-stat-label', text: '현재 스트릭' }),
            ]),
          ]),
          el('div', { className: 'complete-actions' }, completeActions),
        ])
      );

      clearAndAppend(container, nodes);
      return;
    }

    const currentQ = state.questions[state.currentIndex];
    if (!currentQ) {
      nodes.push(
        el('div', { className: 'empty-state' }, [
          el('div', { className: 'empty-state-icon', text: '📚' }),
          el('h3', { className: 'empty-state-title', text: '출제할 수 있는 문장이 없어요' }),
          el('p', { text: '설정에서 허용 글자를 더 켜거나 기본 33자로 복원해 주세요.' }),
          el('button', {
            type: 'button',
            className: 'btn btn-primary',
            text: '설정 열기',
            onClick: () => handlers.onOpenCharsetModal(),
          }),
        ])
      );
      clearAndAppend(container, nodes);
      return;
    }

    // 진행률 바
    const total = state.questions.length;
    const progressPct = Math.round(((state.currentIndex + (state.answered ? 1 : 0)) / total) * 100);
    const deckLabel =
      !state.reviewContextLabel && state.deckProgress && state.deckProgress.total > 0
        ? ` · 새 문장 ${state.deckProgress.remaining}/${state.deckProgress.total}`
        : '';
    nodes.push(
      el('div', { className: 'progress-wrap' }, [
        el('div', { className: 'progress-track' }, [
          el('div', { className: 'progress-fill', style: `width: ${progressPct}%` }),
        ]),
        el('span', { className: 'progress-text', text: `${state.currentIndex + 1} / ${total}${deckLabel}` }),
      ])
    );

    if (state.aiStatus && state.aiStatus.state !== 'idle') {
      nodes.push(el('div', { className: 'ai-status-line', text: `⚡ ${state.aiStatus.message}` }));
    }

    // 문제 카드
    const item = currentQ.item;
    const qMode = currentQ.questionMode;
    const isSaved = handlers.isBookmarked(item.id);

    const card = el('article', { className: 'quiz-card' });
    const tags = [
      el('span', { className: 'tag tag-mode', text: MODE_LABELS[qMode] }),
      el('span', { className: 'tag tag-tone', text: item.toneTag || '중립/공통' }),
      el('span', { className: 'tag tag-situation', text: item.situationTag || '일상 대화' }),
    ];
    if (Array.isArray(currentQ.unlockedChars) && currentQ.unlockedChars.length > 0) {
      tags.push(
        el('span', {
          className: 'tag tag-unlocked',
          text: `🔓 해금 글자 (${currentQ.unlockedChars.join(', ')})`,
        })
      );
    }
    if (item.isAiGenerated) {
      tags.push(el('span', { className: 'tag tag-ai', text: 'AI 검증됨' }));
    }

    card.appendChild(
      el('div', { className: 'card-meta-row' }, [
        el('div', { className: 'tag-group' }, tags),
        el('button', {
          type: 'button',
          className: 'bookmark-btn' + (isSaved ? ' is-saved' : ''),
          'aria-label': isSaved ? '즐겨찾기 해제' : '즐겨찾기 저장',
          title: isSaved ? '즐겨찾기 해제' : '즐겨찾기 저장',
          text: isSaved ? '★' : '☆',
          onClick: () => handlers.onToggleBookmark(item),
        }),
      ])
    );

    const instructionMap = {
      reading: '다음 일본어의 자연스러운 한글 발음을 고르세요',
      meaning: '다음 일본어의 뜻을 고르세요',
      speech: '마이크로 소리 내어 읽거나 직접 입력해 보세요',
    };

    const promptArea = el('div', { className: 'question-prompt-area' }, [
      el('p', { className: 'prompt-instruction', text: instructionMap[qMode] || '' }),
      el('p', { className: 'prompt-jp', text: item.jp }),
    ]);

    if (qMode === 'speech') {
      promptArea.appendChild(el('p', { className: 'prompt-hint', text: `뜻 힌트: ${item.meaningKo}` }));
    }

    promptArea.appendChild(
      el('div', { className: 'tts-row' }, [
        el('button', {
          type: 'button',
          className: 'tts-btn',
          text: '🔊 1.0x 듣기',
          onClick: () => handlers.onSpeak(item.jp, 1.0),
        }),
        el('button', {
          type: 'button',
          className: 'tts-btn',
          text: '🐢 0.7x 느리게',
          onClick: () => handlers.onSpeak(item.jp, 0.7),
        }),
      ])
    );
    card.appendChild(promptArea);

    // 객관식 보기
    if (qMode === 'reading' || qMode === 'meaning') {
      const grid = el('div', { className: 'choices-grid' });
      currentQ.choices.forEach((choice, idx) => {
        let cls = 'choice-btn';
        if (state.answered) {
          if (choice.isCorrect) cls += ' is-correct';
          else if (state.selectedChoiceIndex === idx) cls += ' is-wrong';
          else cls += ' is-dim';
        }
        grid.appendChild(
          el(
            'button',
            {
              type: 'button',
              className: cls,
              disabled: state.answered,
              onClick: () => handlers.onSelectChoice(idx),
            },
            [
              el('span', { className: 'choice-key', text: String(idx + 1) }),
              el('span', { text: choice.text }),
            ]
          )
        );
      });
      card.appendChild(grid);
    } else {
      // 음성 인식 + 직접 입력 폴백
      const panel = el('div', { className: 'speech-panel' });
      const micIcon = el('span', { text: state.isListening ? '■' : '🎤', style: 'font-size: 26px;' });
      panel.appendChild(
        el(
          'button',
          {
            type: 'button',
            className: 'mic-btn' + (state.isListening ? ' is-listening' : ''),
            'aria-label': state.isListening ? '음성 인식 중지' : '마이크로 말하기',
            disabled: state.answered,
            onClick: () => handlers.onToggleMic(),
          },
          micIcon
        )
      );

      panel.appendChild(
        el('p', {
          className: 'speech-status' + (state.speechFallback ? ' is-fallback' : ''),
          text: state.speechStatusText || '마이크 버튼을 눌러 일본어로 읽어보세요 (ja-JP)',
        })
      );

      if (state.speechTranscript) {
        panel.appendChild(
          el('div', { className: 'speech-transcript', text: state.speechTranscript })
        );
      }

      if (!state.answered) {
        const form = el(
          'form',
          {
            className: 'fallback-form',
            onSubmit: (e) => {
              e.preventDefault();
              const inputEl = e.currentTarget.querySelector('input');
              handlers.onSubmitManualSpeech(inputEl ? inputEl.value : '');
            },
          },
          [
            el('input', {
              type: 'text',
              className: 'text-input',
              placeholder: '직접 입력 (히라가나 또는 한글 발음)',
              value: state.manualInputDraft || '',
              'aria-label': '음성 인식 대체 직접 입력',
              onInput: (e) => handlers.onManualInputDraft(e.target.value),
            }),
            el('button', {
              type: 'submit',
              className: 'btn btn-primary btn-sm',
              text: '확인',
            }),
          ]
        );
        panel.appendChild(form);
      }
      card.appendChild(panel);
    }

    // 정답/오답 직후 피드백 + 단어별 뜻 풀이
    if (state.answered) {
      const fb = el('div', {
        className: 'feedback-panel ' + (state.lastCorrect ? 'is-correct' : 'is-wrong'),
      });

      const verdictText = state.lastCorrect ? '✅ 정답이에요!' : '❌ 아쉬워요! 다시 확인해 봐요';
      fb.appendChild(
        el('div', { className: 'feedback-head' }, [
          el('span', { className: 'feedback-verdict', text: verdictText }),
          !state.lastCorrect && state.lastUserAnswer
            ? el('span', {
                className: 'tag tag-situation',
                text: `내 답: ${state.lastUserAnswer}`,
              })
            : null,
        ])
      );

      fb.appendChild(
        el('div', { className: 'feedback-answer-box' }, [
          el('div', { className: 'feedback-reading' }, [renderPronunciationNode(item, true)]),
          el('div', { className: 'feedback-meaning', text: `뜻: ${item.meaningKo}` }),
        ])
      );

      if (item.nuanceNote) {
        fb.appendChild(
          el('div', { className: 'nuance-box' }, [
            el('span', { className: 'nuance-title', text: '💡 뉘앙스 메모' }),
            document.createTextNode(item.nuanceNote),
          ])
        );
      }

      fb.appendChild(renderWordBreakdown(item));

      const isLast = state.currentIndex >= state.questions.length - 1;
      fb.appendChild(
        el('div', { className: 'feedback-actions' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-primary',
            text: isLast ? '결과 보기 →' : '다음 문제 →',
            onClick: () => handlers.onNextQuestion(),
          }),
        ])
      );

      card.appendChild(fb);
    }

    nodes.push(card);

    nodes.push(
      el('p', { className: 'shortcut-hint' }, [
        document.createTextNode('단축키: '),
        el('span', { className: 'kbd', text: '1~4' }),
        document.createTextNode(' 보기 선택 · '),
        el('span', { className: 'kbd', text: 'Enter' }),
        document.createTextNode('/'),
        el('span', { className: 'kbd', text: 'Space' }),
        document.createTextNode(' 다음 문제 · '),
        el('span', { className: 'kbd', text: 'R' }),
        document.createTextNode(' 다시 듣기 · '),
        el('span', { className: 'kbd', text: 'Shift+R' }),
        document.createTextNode(' 느리게'),
      ])
    );

    clearAndAppend(container, nodes);
  }

  function renderWrongNotesView(container, wrongNotes, confirmClearAll, handlers) {
    const nodes = [];
    const actions = [];

    if (wrongNotes.length > 0) {
      actions.push(
        el('button', {
          type: 'button',
          className: 'btn btn-primary btn-sm',
          text: `↺ 오답만 다시 풀기 (${wrongNotes.length})`,
          onClick: () => handlers.onStartWrongReview(),
        })
      );
      if (confirmClearAll) {
        actions.push(
          el('div', { className: 'confirm-bar' }, [
            el('span', { text: '모두 지울까요?' }),
            el('button', {
              type: 'button',
              className: 'btn btn-accent btn-sm',
              text: '삭제',
              onClick: () => handlers.onConfirmClearWrongs(),
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-ghost btn-sm',
              text: '취소',
              onClick: () => handlers.onCancelClearWrongs(),
            }),
          ])
        );
      } else {
        actions.push(
          el('button', {
            type: 'button',
            className: 'btn btn-danger-outline btn-sm',
            text: '전체 초기화',
            onClick: () => handlers.onAskClearWrongs(),
          })
        );
      }
    }

    nodes.push(
      el('div', { className: 'view-header-card' }, [
        el('div', null, [
          el('h2', { className: 'view-title', text: '오답 노트' }),
          el('p', {
            className: 'view-desc',
            text: `틀린 문제 ${wrongNotes.length}개가 단어별 뜻 풀이와 함께 자동 저장되어 있어요.`,
          }),
        ]),
        el('div', { className: 'note-actions' }, actions),
      ])
    );

    if (wrongNotes.length === 0) {
      nodes.push(
        el('div', { className: 'empty-state' }, [
          el('div', { className: 'empty-state-icon', text: '✨' }),
          el('h3', { className: 'empty-state-title', text: '저장된 오답이 없어요' }),
          el('p', { text: '퀴즈에서 틀린 문제는 자동으로 이곳에 쌓여 복습할 수 있어요.' }),
        ])
      );
      clearAndAppend(container, nodes);
      return;
    }

    const list = el('div', { className: 'note-list' });
    for (const entry of wrongNotes) {
      const item = entry.item;
      const isSaved = handlers.isBookmarked(item.id);
      const card = el('article', { className: 'note-card' });

      card.appendChild(
        el('div', { className: 'note-head' }, [
          el('div', null, [
            el('div', { className: 'tag-group' }, [
              el('span', { className: 'wrong-count-badge', text: `${entry.wrongCount}회 오답` }),
              el('span', { className: 'tag tag-tone', text: item.toneTag || '중립/공통' }),
              el('span', { className: 'tag tag-situation', text: item.situationTag || '일상 대화' }),
            ]),
            el('div', { className: 'note-jp', text: item.jp }),
            el('div', { className: 'note-reading' }, [renderPronunciationNode(item, true)]),
            el('div', { className: 'note-meaning', text: item.meaningKo }),
          ]),
          el('div', { className: 'note-actions' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-outline btn-sm',
              text: '🔊',
              title: '1.0x 듣기',
              onClick: () => handlers.onSpeak(item.jp, 1.0),
            }),
            el('button', {
              type: 'button',
              className: 'bookmark-btn' + (isSaved ? ' is-saved' : ''),
              style: 'width:32px;height:32px;font-size:15px;',
              title: isSaved ? '즐겨찾기 해제' : '즐겨찾기 저장',
              text: isSaved ? '★' : '☆',
              onClick: () => handlers.onToggleBookmark(item),
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-danger-outline btn-sm',
              text: '삭제',
              onClick: () => handlers.onDeleteWrong(entry.id),
            }),
          ]),
        ])
      );

      if (item.nuanceNote) {
        card.appendChild(
          el('div', { className: 'nuance-box' }, [
            el('span', { className: 'nuance-title', text: '💡 뉘앙스' }),
            document.createTextNode(item.nuanceNote),
          ])
        );
      }

      card.appendChild(renderWordBreakdown(item));
      list.appendChild(card);
    }

    nodes.push(list);
    clearAndAppend(container, nodes);
  }

  function renderBookmarksView(container, bookmarks, situationFilter, handlers) {
    const nodes = [];
    const situations = ['전체'];
    for (const b of bookmarks) {
      const s = b.item.situationTag || '일상 대화';
      if (!situations.includes(s)) situations.push(s);
    }

    const activeFilter = situations.includes(situationFilter) ? situationFilter : '전체';
    const filtered =
      activeFilter === '전체'
        ? bookmarks
        : bookmarks.filter((b) => (b.item.situationTag || '일상 대화') === activeFilter);

    nodes.push(
      el('div', { className: 'view-header-card' }, [
        el('div', null, [
          el('h2', { className: 'view-title', text: '즐겨찾기 문장' }),
          el('p', {
            className: 'view-desc',
            text: `실생활에 바로 써먹을 문장 ${bookmarks.length}개를 모아뒀어요.`,
          }),
        ]),
        filtered.length > 0
          ? el('button', {
              type: 'button',
              className: 'btn btn-primary btn-sm',
              text: `▶ 이 문장들 퀴즈로 풀기 (${filtered.length})`,
              onClick: () => handlers.onStartBookmarkReview(filtered.map((b) => b.item)),
            })
          : null,
      ])
    );

    if (bookmarks.length === 0) {
      nodes.push(
        el('div', { className: 'empty-state' }, [
          el('div', { className: 'empty-state-icon', text: '⭐' }),
          el('h3', { className: 'empty-state-title', text: '저장된 문장이 없어요' }),
          el('p', { text: '퀴즈나 오답 노트에서 ☆ 버튼을 눌러 자주 쓸 표현을 저장해 보세요.' }),
        ])
      );
      clearAndAppend(container, nodes);
      return;
    }

    if (situations.length > 2) {
      const chips = el('div', { className: 'filter-chips' });
      for (const s of situations) {
        chips.appendChild(
          el('button', {
            type: 'button',
            className: 'seg-btn' + (activeFilter === s ? ' is-active' : ''),
            text: s,
            onClick: () => handlers.onChangeFilter(s),
          })
        );
      }
      nodes.push(chips);
    }

    const list = el('div', { className: 'note-list' });
    for (const entry of filtered) {
      const item = entry.item;
      const card = el('article', { className: 'note-card' });
      card.appendChild(
        el('div', { className: 'note-head' }, [
          el('div', null, [
            el('div', { className: 'tag-group' }, [
              el('span', { className: 'tag tag-tone', text: item.toneTag || '중립/공통' }),
              el('span', { className: 'tag tag-situation', text: item.situationTag || '일상 대화' }),
            ]),
            el('div', { className: 'note-jp', text: item.jp }),
            el('div', { className: 'note-reading' }, [renderPronunciationNode(item, true)]),
            el('div', { className: 'note-meaning', text: item.meaningKo }),
          ]),
          el('div', { className: 'note-actions' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-outline btn-sm',
              text: '🔊 1.0x',
              onClick: () => handlers.onSpeak(item.jp, 1.0),
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-outline btn-sm',
              text: '🐢 0.7x',
              onClick: () => handlers.onSpeak(item.jp, 0.7),
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-ghost btn-sm',
              text: '해제',
              onClick: () => handlers.onToggleBookmark(item),
            }),
          ]),
        ])
      );
      if (item.nuanceNote) {
        card.appendChild(
          el('div', { className: 'nuance-box' }, [
            el('span', { className: 'nuance-title', text: '💡 뉘앙스' }),
            document.createTextNode(item.nuanceNote),
          ])
        );
      }
      card.appendChild(renderWordBreakdown(item));
      list.appendChild(card);
    }

    nodes.push(list);
    clearAndAppend(container, nodes);
  }

  function renderChartView(container, data, handlers) {
    const { basic22, dakuten11, unlockedExtras, weakMap } = data;
    const nodes = [];

    nodes.push(
      el('div', { className: 'view-header-card' }, [
        el('div', null, [
          el('h2', {
            className: 'view-title',
            text:
              unlockedExtras.length > 0
                ? `배운 글자표 (기본 33 + 해금 ${unlockedExtras.length})`
                : '배운 글자표 (33)',
          }),
          el('p', {
            className: 'view-desc',
            text: '글자를 터치하거나 클릭하면 일본어 발음을 바로 들을 수 있어요.',
          }),
        ]),
        el('button', {
          type: 'button',
          className: 'btn btn-outline btn-sm',
          text: '⚙️ 글자 해금 시뮬레이터',
          onClick: () => handlers.onOpenCharsetModal(),
        }),
      ])
    );

    const makeGridSection = (title, items, extraClass) => {
      const sec = el('div', { className: 'chart-section' });
      sec.appendChild(el('h3', { className: 'chart-section-title', text: title }));
      const grid = el('div', { className: 'kana-grid' });
      for (const k of items) {
        const weak = weakMap[k.char] && weakMap[k.char].wrong > 0;
        const tile = el(
          'button',
          {
            type: 'button',
            className: `kana-tile ${extraClass || ''}${weak ? ' is-weak' : ''}`,
            title: k.note ? `${k.char} (${k.ko}) · ${k.note}` : `${k.char} (${k.ko}) · 클릭 시 발음 재생`,
            onClick: () => handlers.onSpeak(k.char, 1.0),
          },
          [
            weak ? el('span', { className: 'kana-weak-dot', title: '자주 틀린 글자' }) : null,
            k.char === 'は'
              ? el('span', { className: 'kana-special', text: '와*' })
              : k.char === 'へ'
                ? el('span', { className: 'kana-special', text: '에*' })
                : null,
            el('span', { className: 'kana-char', text: k.char }),
            el('span', { className: 'kana-ko', text: k.ko }),
            el('span', { className: 'kana-romaji', text: k.romaji }),
          ]
        );
        grid.appendChild(tile);
      }
      sec.appendChild(grid);
      return sec;
    };

    nodes.push(makeGridSection('기본음 (22자)', basic22, ''));
    nodes.push(makeGridSection('탁음 (11자)', dakuten11, 'is-dakuten'));
    if (unlockedExtras.length > 0) {
      nodes.push(makeGridSection(`시뮬레이터 해금 글자 (${unlockedExtras.length}자)`, unlockedExtras, 'is-extra'));
    }

    clearAndAppend(container, nodes);
  }

  function renderSettingsModalBody(container, modalTab, data, handlers) {
    if (modalTab === 'charset') {
      const { activeSet, isStrict33, baseEligibleCount, unlockedMatchCount, eligibleCount, basic22, dakuten11, extraHiragana } = data;
      const nodes = [];

      const summaryActions = [];
      if (unlockedMatchCount > 0) {
        summaryActions.push(
          el('button', {
            type: 'button',
            className: 'btn btn-primary btn-sm',
            text: `🔓 해금 문장만 바로 풀기 (${unlockedMatchCount}개)`,
            onClick: () => handlers.onPracticeUnlocked(),
          })
        );
      }
      summaryActions.push(
        el('button', {
          type: 'button',
          className: 'btn btn-outline btn-sm',
          text: '기본 33자로 복원',
          onClick: () => handlers.onResetCharset(),
        })
      );

      nodes.push(
        el('div', { className: 'sim-summary' }, [
          el('div', null, [
            el('strong', { text: isStrict33 ? '기본 33자 엄격 모드' : `커스텀 모드 (${activeSet.size}자)` }),
            el('div', {
              style: 'color: var(--text-secondary); font-size: 12px; margin-top: 2px;',
              text:
                unlockedMatchCount > 0
                  ? `기본 ${baseEligibleCount}개 + 해금 문장 ${unlockedMatchCount}개 = 총 ${eligibleCount}개`
                  : `현재 출제 가능한 일상 회화 문장: 총 ${eligibleCount}개`,
            }),
          ]),
          el('div', { className: 'note-actions' }, summaryActions),
        ])
      );

      nodes.push(
        el('p', {
          style: 'font-size: 12px; color: var(--text-muted); margin: 0 0 8px;',
          text: '앞으로 새로 배운 히라가나를 켜면 해당 글자가 들어간 새 문장 풀이 즉시 열려요.',
        })
      );

      const renderSimGrid = (title, items, isExtra) => {
        const wrap = el('div');
        wrap.appendChild(el('p', { className: 'sim-grid-title', text: title }));
        const grid = el('div', { className: 'sim-grid' });
        for (const k of items) {
          const on = activeSet.has(k.char);
          grid.appendChild(
            el(
              'button',
              {
                type: 'button',
                className: 'sim-chip' + (isExtra ? ' is-extra' : '') + (on ? ' is-on' : ''),
                'aria-pressed': on ? 'true' : 'false',
                onClick: () => handlers.onToggleChar(k.char),
              },
              [
                el('span', { className: 'sim-char', text: k.char }),
                el('span', { className: 'sim-ko', text: k.ko }),
              ]
            )
          );
        }
        wrap.appendChild(grid);
        return wrap;
      };

      nodes.push(renderSimGrid('기본음 (22자)', basic22, false));
      nodes.push(renderSimGrid('탁음 (11자)', dakuten11, false));
      nodes.push(renderSimGrid('추가 해금 가능 히라가나 (테스트 시뮬레이터)', extraHiragana, true));
      clearAndAppend(container, nodes);
      return;
    }

    // 기기 연동 탭
    if (modalTab === 'sync') {
      const { syncStatus, syncLink } = data;
      const nodes = [];
      const isSynced = syncStatus.state === 'synced';
      const isError = syncStatus.state === 'error';
      const statusBoxClass = 'ai-status-box' + (isSynced ? ' is-ready' : isError ? ' is-error' : '');

      const timeStr = syncStatus.lastSyncedAt
        ? new Date(syncStatus.lastSyncedAt).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        : '';

      nodes.push(
        el('div', { className: statusBoxClass }, [
          el('strong', { text: '연동 상태: ' }),
          document.createTextNode(syncStatus.message),
          timeStr
            ? el('div', { style: 'margin-top: 3px;', text: `최근 동기화: ${timeStr}` })
            : null,
        ])
      );

      if (syncStatus.code && syncStatus.state !== 'disconnected') {
        nodes.push(
          el('div', { className: 'sync-code-card' }, [
            el('div', { style: 'font-size: 12px; color: var(--text-secondary); font-weight: 700;', text: '내 동기화 코드 (다른 기기에 동일하게 입력)' }),
            el('div', { className: 'sync-code-value', text: syncStatus.code }),
            el('div', { className: 'note-actions', style: 'justify-content: center;' }, [
              syncLink
                ? el('button', {
                    type: 'button',
                    className: 'btn btn-primary btn-sm',
                    text: '🔗 연동 링크 복사',
                    onClick: () => handlers.onCopySyncLink(syncLink),
                  })
                : null,
              el('button', {
                type: 'button',
                className: 'btn btn-outline btn-sm',
                text: '↻ 지금 동기화',
                onClick: () => handlers.onPushSyncNow(),
              }),
              el('button', {
                type: 'button',
                className: 'btn btn-danger-outline btn-sm',
                text: '연동 해제',
                onClick: () => handlers.onDisconnectSync(),
              }),
            ]),
          ])
        );
      } else {
        const codeInput = el('input', {
          type: 'text',
          className: 'text-input',
          id: 'sync-code-input',
          placeholder: '예: KANA-AB12-CD34',
          value: data.syncCodeDraft || '',
          style: 'text-transform: uppercase; letter-spacing: 0.05em;',
        });

        nodes.push(
          el('form', {
            onSubmit: (e) => {
              e.preventDefault();
              handlers.onConnectSync(codeInput.value.trim());
            },
          }, [
            el('div', { className: 'form-group' }, [
              el('label', { className: 'form-label', for: 'sync-code-input', text: '동기화 코드 입력 또는 새로 생성' }),
              codeInput,
              el('p', {
                className: 'form-hint',
                text: '처음 연결하면 기존 이 기기의 학습 기록(정답률·오답·즐겨찾기·해금 글자)이 그대로 유지·병합됩니다.',
              }),
            ]),
            el('div', { className: 'note-actions', style: 'justify-content: flex-end;' }, [
              el('button', {
                type: 'button',
                className: 'btn btn-outline btn-sm',
                text: '🎲 새 코드 생성',
                onClick: () => handlers.onGenerateAndFillSyncCode(),
              }),
              el('button', {
                type: 'submit',
                className: 'btn btn-primary btn-sm',
                text: '☁️ 연동 시작',
              }),
            ]),
          ])
        );
      }

      nodes.push(
        el('div', { className: 'nuance-box', style: 'margin-top: 14px; margin-bottom: 0;' }, [
          el('span', { className: 'nuance-title', text: '🔒 보안 안내' }),
          document.createTextNode(
            '동기화 코드는 SHA-256으로 해시되어 저장되며, Gemini/OpenAI API 키는 보안을 위해 클라우드에 올리지 않고 각 기기에만 보관합니다.'
          ),
        ])
      );

      clearAndAppend(container, nodes);
      return;
    }

    // AI 확장 설정 탭
    const { settings, prefetchStatus } = data;
    const nodes = [];

    const aiStatusCls =
      'ai-status-box' +
      (prefetchStatus.state === 'ready'
        ? ' is-ready'
        : prefetchStatus.state === 'fallback' || prefetchStatus.state === 'error'
          ? ' is-error'
          : '');

    nodes.push(
      el('div', { className: aiStatusCls }, [
        el('strong', { text: 'AI 연결 상태: ' }),
        document.createTextNode(prefetchStatus.message),
        el('div', {
          style: 'margin-top: 3px;',
          text: `버퍼 대기 중인 검증 문장: ${prefetchStatus.bufferedCount}개 · 실패/타임아웃 시 0초 로컬 140문장 풀 자동 폴백`,
        }),
      ])
    );

    const enabledCheckbox = el('input', {
      type: 'checkbox',
      id: 'ai-enabled-toggle',
      checked: Boolean(settings.aiEnabled),
      style: 'width: 18px; height: 18px;',
    });

    nodes.push(
      el('div', { className: 'switch-row' }, [
        el('div', null, [
          el('strong', { text: '선택적 AI 백그라운드 프리패치' }),
          el('div', {
            style: 'font-size: 12px; color: var(--text-secondary);',
            text: 'Gemini 또는 OpenAI 호환 API로 33자 검증 문장을 미리 받아옵니다.',
          }),
        ]),
        enabledCheckbox,
      ])
    );

    const currentProvider = settings.aiProvider || 'gemini-aistudio';
    const providerSelect = el(
      'select',
      {
        className: 'select-input',
        id: 'ai-provider-select',
      },
      [
        el('option', { value: 'gemini-aistudio', text: 'Gemini AI Studio (AIza... 키)', selected: currentProvider === 'gemini-aistudio' }),
        el('option', { value: 'gemini-vertex-express', text: 'Gemini Vertex Express (AQ.... 키)', selected: currentProvider === 'gemini-vertex-express' }),
        el('option', { value: 'openai-compat', text: 'OpenAI 호환 엔드포인트 (직접 입력)', selected: currentProvider === 'openai-compat' }),
      ]
    );

    const endpointInput = el('input', {
      type: 'url',
      className: 'text-input',
      id: 'ai-endpoint-input',
      placeholder:
        currentProvider === 'openai-compat'
          ? 'https://api.openai.com/v1/chat/completions'
          : '비워두면 자동 설정됩니다',
      value: settings.aiEndpoint || '',
    });
    const endpointHint = el('p', {
      className: 'form-hint',
      text:
        currentProvider === 'openai-compat'
          ? 'OpenAI 호환 chat/completions 전체 URL을 입력하세요.'
          : 'Gemini 프리셋은 엔드포인트를 비워두면 모델명에 맞춰 자동으로 채워집니다.',
    });

    const modelInput = el('input', {
      type: 'text',
      className: 'text-input',
      id: 'ai-model-input',
      placeholder: currentProvider === 'openai-compat' ? 'gpt-4o-mini' : 'gemini-2.5-flash-lite',
      value: settings.aiModel || (currentProvider === 'openai-compat' ? '' : 'gemini-2.5-flash-lite'),
    });
    const keyInput = el('input', {
      type: 'password',
      className: 'text-input',
      id: 'ai-key-input',
      placeholder: 'API Key (이 기기 localStorage에만 저장)',
      value: settings.aiApiKey || '',
    });
    const keyHint = el('p', {
      className: 'form-hint',
      text: '보안을 위해 클라우드 기기 연동에는 API 키가 전송되지 않습니다.',
    });

    providerSelect.addEventListener('change', () => {
      const p = providerSelect.value;
      if (p === 'openai-compat') {
        endpointInput.placeholder = 'https://api.openai.com/v1/chat/completions';
        endpointHint.textContent = 'OpenAI 호환 chat/completions 전체 URL을 입력하세요.';
        modelInput.placeholder = 'gpt-4o-mini';
      } else {
        endpointInput.placeholder = '비워두면 자동 설정됩니다';
        endpointHint.textContent = 'Gemini 프리셋은 엔드포인트를 비워두면 모델명에 맞춰 자동으로 채워집니다.';
        modelInput.placeholder = 'gemini-2.5-flash-lite';
        if (!modelInput.value.trim() || modelInput.value.trim() === 'gpt-4o-mini') {
          modelInput.value = 'gemini-2.5-flash-lite';
        }
      }
    });

    keyInput.addEventListener('input', () => {
      const v = keyInput.value.trim();
      if (v.startsWith('AQ.') && providerSelect.value !== 'gemini-vertex-express') {
        providerSelect.value = 'gemini-vertex-express';
        providerSelect.dispatchEvent(new Event('change'));
        keyHint.textContent = 'AQ. 키가 감지되어 Gemini Vertex Express로 자동 선택했어요.';
      } else if (v.startsWith('AIza') && providerSelect.value !== 'gemini-aistudio') {
        providerSelect.value = 'gemini-aistudio';
        providerSelect.dispatchEvent(new Event('change'));
        keyHint.textContent = 'AIza 키가 감지되어 Gemini AI Studio로 자동 선택했어요.';
      }
    });

    const timeoutInput = el('input', {
      type: 'number',
      className: 'text-input',
      id: 'ai-timeout-input',
      min: '3000',
      max: '5000',
      step: '500',
      value: String(settings.aiTimeoutMs || 5000),
    });

    nodes.push(
      el('form', {
        onSubmit: (e) => {
          e.preventDefault();
          handlers.onSaveAiSettings({
            aiEnabled: enabledCheckbox.checked,
            aiProvider: providerSelect.value,
            aiEndpoint: endpointInput.value.trim(),
            aiModel: modelInput.value.trim(),
            aiApiKey: keyInput.value.trim(),
            aiTimeoutMs: Number(timeoutInput.value) || 5000,
          });
        },
      }, [
        el('div', { className: 'form-group' }, [
          el('label', { className: 'form-label', for: 'ai-provider-select', text: 'AI 제공자 프리셋' }),
          providerSelect,
        ]),
        el('div', { className: 'form-group' }, [
          el('label', { className: 'form-label', for: 'ai-model-input', text: '모델명' }),
          modelInput,
        ]),
        el('div', { className: 'form-group' }, [
          el('label', { className: 'form-label', for: 'ai-key-input', text: 'API Key' }),
          keyInput,
          keyHint,
        ]),
        el('div', { className: 'form-group' }, [
          el('label', { className: 'form-label', for: 'ai-endpoint-input', text: 'API 엔드포인트 (선택)' }),
          endpointInput,
          endpointHint,
        ]),
        el('div', { className: 'form-group' }, [
          el('label', { className: 'form-label', for: 'ai-timeout-input', text: '타임아웃 (ms, 3000~5000)' }),
          timeoutInput,
        ]),
        el('div', { className: 'note-actions', style: 'justify-content: flex-end; margin-top: 12px;' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '버퍼 비우기',
            onClick: () => handlers.onClearAiBuffer(),
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '프리패치 테스트',
            onClick: () => handlers.onTestAiPrefetch(),
          }),
          el('button', {
            type: 'submit',
            className: 'btn btn-primary btn-sm',
            text: '저장',
          }),
        ]),
      ])
    );

    clearAndAppend(container, nodes);
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = el('div', { className: 'toast', text: message });
    container.appendChild(toast);
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 2400);
  }

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.ui = {
    el,
    renderSummaryBar,
    renderQuizView,
    renderWrongNotesView,
    renderBookmarksView,
    renderChartView,
    renderSettingsModalBody,
    showToast,
  };
})(typeof window !== 'undefined' ? window : globalThis);
