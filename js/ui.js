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
    speech: '따라 말하기',
    ko2jp_choice: '한→일 맞히기',
    ko2jp_build: '한→일 문장 조립',
    ko2jp_translate: '한→일 직역·말하기',
    mix: '전체 믹스',
  };

  const MODE_GROUPS = [
    { label: '일→한', modes: ['reading', 'meaning', 'speech'] },
    { label: '한→일', modes: ['ko2jp_choice', 'ko2jp_build', 'ko2jp_translate'] },
    { label: '믹스', modes: ['mix'] },
  ];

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
    const { stats, weakChars, dailyProgress } = data;
    const goal = dailyProgress && dailyProgress.goal ? dailyProgress.goal : 20;
    const todayCount = dailyProgress && Number.isFinite(dailyProgress.count) ? dailyProgress.count : 0;
    const goalPct = Math.min(100, Math.round((todayCount / goal) * 100));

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
      el('div', { className: 'daily-goal-chip' + (todayCount >= goal ? ' is-done' : '') }, [
        el('span', { text: todayCount >= goal ? '오늘 목표 달성' : '오늘 목표' }),
        el('div', { className: 'daily-mini-track' }, [
          el('div', { className: 'daily-mini-fill', style: `width: ${goalPct}%` }),
        ]),
        el('span', { className: 'daily-goal-num', text: `${todayCount}/${goal}` }),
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

    // 상단 학습 세트 / 난이도(또는 카테고리) / 모드 / 새 문제 세트 컨트롤
    const controls = el('div', { className: 'quiz-controls' });
    const quizDataset = state.quizDataset || 'corpus';
    const datasetDefs = [
      { key: 'corpus', label: '33자·확장 회화' },
      { key: 'basic_vocab', label: '기초 단어 30' },
      { key: 'life_sentences', label: '생활 회화 100' },
    ];
    const datasetRow = el('div', { className: 'control-row quiz-dataset-row' });
    const datasetGrp = el('div', { className: 'control-group' }, [
      el('span', { className: 'control-label', text: '학습 세트' }),
    ]);
    for (const ds of datasetDefs) {
      datasetGrp.appendChild(
        el('button', {
          type: 'button',
          className: 'seg-btn' + (quizDataset === ds.key ? ' is-active' : ''),
          text: ds.label,
          onClick: () => handlers.onChangeQuizDataset(ds.key),
        })
      );
    }
    datasetRow.appendChild(datasetGrp);
    controls.appendChild(datasetRow);

    const levelRow = el('div', { className: 'control-row' });
    if (quizDataset === 'corpus') {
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
    } else {
      const catCounts = state.quizCategoryCounts || {};
      const catList = ['전체'].concat(Array.isArray(state.quizCategories) ? state.quizCategories : []);
      const catSelect = el(
        'select',
        {
          className: 'starter-select',
          'aria-label': '카테고리 선택',
          onChange: (e) => handlers.onChangeQuizCategory(e.target.value),
        },
        catList.map((cat) =>
          el('option', {
            value: cat,
            selected: (state.quizStarterCategory || '전체') === cat,
            text: `${cat} (${catCounts[cat] || 0})`,
          })
        )
      );
      levelRow.appendChild(
        el('div', { className: 'control-group' }, [
          el('span', { className: 'control-label', text: '카테고리' }),
          catSelect,
        ])
      );
    }
    levelRow.appendChild(
      el('button', {
        type: 'button',
        className: 'btn btn-primary btn-sm',
        text: '↻ 새 문제 세트',
        onClick: () => handlers.onNewSet(),
      })
    );
    controls.appendChild(levelRow);

    const modeRow = el('div', { className: 'control-row mode-row-multi' });
    for (const grp of MODE_GROUPS) {
      const grpWrap = el('div', { className: 'mode-group-wrap' }, [
        el('span', { className: 'mode-group-label', text: grp.label }),
      ]);
      for (const m of grp.modes) {
        grpWrap.appendChild(
          el('button', {
            type: 'button',
            className: 'seg-btn' + (state.mode === m ? ' is-active' : ''),
            text: MODE_LABELS[m],
            onClick: () => handlers.onChangeMode(m),
          })
        );
      }
      modeRow.appendChild(grpWrap);
    }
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

    if (state.aiStatus && state.aiStatus.bufferedCount > 0) {
      nodes.push(
        el('div', {
          className: 'ai-ready-chip',
          text: `✨ AI 새 문장 ${state.aiStatus.bufferedCount}개 대기 중`,
        })
      );
    }

    // 문제 카드
    const item = currentQ.item;
    const qMode = currentQ.questionMode;
    const isKoToJp = qMode === 'ko2jp_choice' || qMode === 'ko2jp_build' || qMode === 'ko2jp_translate';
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
      ko2jp_choice: '다음 한국어 표현에 맞는 일본어를 고르세요',
      ko2jp_build: '단어 타일을 순서대로 눌러 일본어 문장을 완성하세요',
      ko2jp_translate: '한국어를 보고 일본어로 직역해 말하거나 입력해 보세요',
    };

    const promptArea = el('div', { className: 'question-prompt-area' }, [
      el('p', { className: 'prompt-instruction', text: instructionMap[qMode] || '' }),
      el('p', {
        className: isKoToJp ? 'prompt-ko' : 'prompt-jp',
        text: isKoToJp ? item.meaningKo : item.jp,
      }),
    ]);

    if (qMode === 'speech') {
      promptArea.appendChild(el('p', { className: 'prompt-hint', text: `뜻 힌트: ${item.meaningKo}` }));
    }

    // 스포일러 방지: 한→일 맞히기·문장 조립은 정답 확인 전까지 TTS 숨김
    if (!isKoToJp || state.answered) {
      const ttsTarget = item.ttsText || item.jp;
      promptArea.appendChild(
        el('div', { className: 'tts-row' }, [
          el('button', {
            type: 'button',
            className: 'tts-btn',
            text: '🔊 1.0x 듣기',
            onClick: () => handlers.onSpeak(ttsTarget, 1.0),
          }),
          el('button', {
            type: 'button',
            className: 'tts-btn',
            text: '🐢 0.7x 느리게',
            onClick: () => handlers.onSpeak(ttsTarget, 0.7),
          }),
        ])
      );
    }
    card.appendChild(promptArea);

    // 객관식 보기 (일→한 & 한→일 맞히기)
    if (qMode === 'reading' || qMode === 'meaning' || qMode === 'ko2jp_choice') {
      const grid = el('div', { className: 'choices-grid' });
      currentQ.choices.forEach((choice, idx) => {
        let cls = 'choice-btn';
        if (qMode === 'ko2jp_choice') cls += ' is-jp-choice';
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
              qMode === 'ko2jp_choice' && state.answered && (choice.readingKo || choice.meaningKo)
                ? el('div', { className: 'choice-body-wrap' }, [
                    el('span', { className: 'choice-jp', text: choice.text }),
                    el('span', {
                      className: 'choice-sub-info',
                      text: `${choice.readingKo || ''}${choice.meaningKo ? ' · ' + choice.meaningKo : ''}`,
                    }),
                  ])
                : el('span', { className: qMode === 'ko2jp_choice' ? 'choice-jp' : '', text: choice.text }),
            ]
          )
        );
      });
      card.appendChild(grid);
    } else if (qMode === 'ko2jp_build') {
      // 한→일 문장 조립 (타일 빌더)
      const tc = currentQ.tileChallenge || { answerTokens: [], tiles: [] };
      const selectedIds = Array.isArray(state.buildSelectedTileIds) ? state.buildSelectedTileIds : [];
      const tileMap = new Map(tc.tiles.map((t) => [t.tileId, t]));

      const builderWrap = el('div', { className: 'builder-wrap' });
      const zone = el('div', { className: 'builder-zone' });
      if (selectedIds.length === 0) {
        zone.appendChild(
          el('span', {
            className: 'builder-placeholder',
            text: '아래 일본어 타일을 순서대로 눌러 문장을 만들어 보세요',
          })
        );
      } else {
        for (const tid of selectedIds) {
          const tile = tileMap.get(tid);
          if (!tile) continue;
          zone.appendChild(
            el('button', {
              type: 'button',
              className: 'word-tile is-selected',
              text: tile.text,
              disabled: state.answered,
              title: '클릭하면 빼기',
              onClick: () => handlers.onRemoveBuildTile(tid),
            })
          );
        }
      }
      builderWrap.appendChild(zone);

      if (state.buildHintShown && !state.answered && tc.answerTokens.length > 0) {
        builderWrap.appendChild(
          el('div', {
            className: 'hint-box',
            text: `💡 첫 어절 힌트: "${tc.answerTokens[0]}" (총 ${tc.answerTokens.length}어절)`,
          })
        );
      }

      const bank = el('div', { className: 'tile-bank' });
      const selectedSet = new Set(selectedIds);
      for (const tile of tc.tiles) {
        const used = selectedSet.has(tile.tileId);
        bank.appendChild(
          el('button', {
            type: 'button',
            className: 'word-tile' + (used ? ' is-used' : ''),
            text: tile.text,
            disabled: used || state.answered,
            onClick: () => handlers.onAddBuildTile(tile.tileId),
          })
        );
      }
      builderWrap.appendChild(bank);

      if (!state.answered) {
        builderWrap.appendChild(
          el('div', { className: 'tile-actions' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-ghost btn-sm',
              text: '💡 첫 어절 힌트',
              onClick: () => handlers.onShowBuildHint(),
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-outline btn-sm',
              text: '← 지우기',
              disabled: selectedIds.length === 0,
              onClick: () => handlers.onUndoBuildTile(),
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-outline btn-sm',
              text: '초기화',
              disabled: selectedIds.length === 0,
              onClick: () => handlers.onResetBuildTiles(),
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-primary btn-sm',
              text: '정답 확인',
              disabled: selectedIds.length === 0,
              onClick: () => handlers.onSubmitBuildAnswer(),
            }),
          ])
        );
      }
      card.appendChild(builderWrap);
    } else {
      // 음성 인식 + 한→일 직역·말하기 + 직접 입력 폴백
      const panel = el('div', { className: 'speech-panel' });

      if (qMode === 'ko2jp_translate' && !state.answered) {
        const tokens = Array.isArray(item.tokens) ? item.tokens : [];
        const hintLevel = state.translateHintLevel || 0;
        const hintBar = el('div', { className: 'hint-bar' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '💡 어절 힌트',
            onClick: () => handlers.onCycleTranslateHint(1),
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '💡 첫 단어 힌트',
            onClick: () => handlers.onCycleTranslateHint(2),
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '🔊 발음 힌트',
            onClick: () => handlers.onSpeak(item.ttsText || item.jp, 0.85),
          }),
        ]);
        panel.appendChild(hintBar);

        if (hintLevel >= 1 && tokens.length > 0) {
          const pattern = tokens
            .map((t) => `[${t.pos || '표현'}(${(t.jp || '').length})]`)
            .join(' + ');
          panel.appendChild(
            el('div', { className: 'hint-box', text: `어절 구조: ${pattern}` })
          );
        }
        if (hintLevel >= 2 && tokens.length > 0) {
          panel.appendChild(
            el('div', {
              className: 'hint-box',
              text: `첫 단어: ${tokens[0].jp} (${tokens[0].readingKo}) — ${tokens[0].meaningKo}`,
            })
          );
        }
      }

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
          text:
            state.speechStatusText ||
            (qMode === 'ko2jp_translate'
              ? '마이크로 일본어로 직역해 말하거나 아래에 직접 입력해 보세요 (ja-JP)'
              : '마이크 버튼을 눌러 일본어로 읽어보세요 (ja-JP)'),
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
              placeholder:
                qMode === 'ko2jp_translate'
                  ? '일본어 히라가나 또는 한글 발음으로 직역 입력'
                  : '직접 입력 (히라가나 또는 한글 발음)',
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

      const verdictText = state.lastCorrect
        ? '✅ 정답이에요!'
        : state.lastNearMiss
          ? '🟡 거의 맞았어요! 조사/어미를 한 번 더 확인해요'
          : '❌ 아쉬워요! 다시 확인해 봐요';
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
          isKoToJp
            ? el('div', { className: 'feedback-jp-answer', text: item.jp })
            : null,
          item.kana && item.kana !== item.jp
            ? el('div', { className: 'feedback-kana', text: item.kana })
            : null,
          el('div', { className: 'feedback-reading' }, [renderPronunciationNode(item, true)]),
          el('div', { className: 'feedback-meaning', text: `뜻: ${item.meaningKo}` }),
        ])
      );

      // 한↔일 직역 어순 대응 스트립 (한→일 모드 전용)
      if (isKoToJp && Array.isArray(item.tokens) && item.tokens.length > 0) {
        const mapWrap = el('div', { className: 'literal-map-section' }, [
          el('p', { className: 'breakdown-title', text: '한↔일 직역 어순 대응' }),
        ]);
        const strip = el('div', { className: 'literal-map' });
        for (const t of item.tokens) {
          strip.appendChild(
            el('div', { className: 'literal-chip' }, [
              el('span', { className: 'literal-jp', text: t.jp }),
              el('span', { className: 'literal-ko', text: t.meaningKo }),
            ])
          );
        }
        mapWrap.appendChild(strip);
        fb.appendChild(mapWrap);
      }

      if (item.nuanceNote) {
        fb.appendChild(
          el('div', { className: 'nuance-box' }, [
            el('span', { className: 'nuance-title', text: '💡 뉘앙스 메모' }),
            document.createTextNode(item.nuanceNote),
          ])
        );
      }

      fb.appendChild(renderWordBreakdown(item));

      // 한→일 맞히기 응답 후 모든 보기의 히라가나 · 발음 · 뜻 정리
      if (qMode === 'ko2jp_choice' && Array.isArray(currentQ.choices) && currentQ.choices.length > 0) {
        const rev = el('div', { className: 'verb-options-review' }, [
          el('p', { className: 'breakdown-title', text: '보기 전체 정리 (히라가나 · 발음 · 뜻)' }),
        ]);
        const rGrid = el('div', { className: 'verb-options-grid' });
        for (const c of currentQ.choices) {
          rGrid.appendChild(
            el('div', { className: 'verb-opt-card' + (c.isCorrect ? ' is-correct' : '') }, [
              el('div', { className: 'verb-opt-jp', text: c.text }),
              c.kana && c.kana !== c.text ? el('div', { className: 'verb-opt-note', text: c.kana }) : null,
              c.readingKo ? el('div', { className: 'verb-opt-reading', text: c.readingKo }) : null,
              c.meaningKo ? el('div', { className: 'verb-opt-note', text: c.isCorrect ? `정답 · ${c.meaningKo}` : c.meaningKo }) : null,
            ])
          );
        }
        rev.appendChild(rGrid);
        fb.appendChild(rev);
      }

      fb.appendChild(renderTutorSection(item, state, handlers));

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
            '동기화 코드는 SHA-256으로 해시되어 저장되며, API 키는 동기화 코드 기반 AES-GCM으로 종단간 암호화되어 모든 기기에 안전하게 자동 연동됩니다.'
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
      (prefetchStatus.state === 'ready' || prefetchStatus.state === 'ok_empty'
        ? ' is-ready'
        : prefetchStatus.state === 'error'
          ? ' is-error'
          : '');

    nodes.push(
      el('div', { className: aiStatusCls }, [
        el('strong', { text: 'AI 연결 상태: ' }),
        document.createTextNode(prefetchStatus.message),
        el('div', {
          style: 'margin-top: 3px;',
          text: `대기 중인 검증 문장: ${prefetchStatus.bufferedCount}개 · 지연/오류 시에도 퀴즈는 0초 로컬 140문장 풀로 진행`,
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
        el('option', { value: 'gemini-aistudio', text: 'Gemini AI Studio (AQ. / AIza 키 · 권장)', selected: currentProvider === 'gemini-aistudio' }),
        el('option', { value: 'gemini-vertex-express', text: 'Gemini Vertex Express (클라우드 전용)', selected: currentProvider === 'gemini-vertex-express' }),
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
      placeholder: currentProvider === 'openai-compat' ? 'gpt-4o-mini' : 'gemini-3.5-flash-lite',
      value: settings.aiModel || (currentProvider === 'openai-compat' ? '' : 'gemini-3.5-flash-lite'),
    });
    const keyInput = el('input', {
      type: 'password',
      className: 'text-input',
      id: 'ai-key-input',
      placeholder: 'API Key (동기화 시 AES-GCM 암호화 연동)',
      value: settings.aiApiKey || '',
    });
    const keyHint = el('p', {
      className: 'form-hint',
      text: '기기 연동이 켜져 있으면 동기화 코드로 종단간 암호화되어 다른 기기에도 자동 적용됩니다.',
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
        modelInput.placeholder = 'gemini-3.5-flash-lite';
        if (!modelInput.value.trim() || modelInput.value.trim() === 'gpt-4o-mini' || /^gemini-2\.5-flash/.test(modelInput.value.trim())) {
          modelInput.value = 'gemini-3.5-flash-lite';
        }
      }
    });

    keyInput.addEventListener('input', () => {
      const v = keyInput.value.trim();
      if (v.startsWith('AQ.') || v.startsWith('AIza')) {
        if (providerSelect.value !== 'gemini-aistudio') {
          providerSelect.value = 'gemini-aistudio';
          providerSelect.dispatchEvent(new Event('change'));
        }
        keyHint.textContent = 'Gemini 키가 감지되어 AI Studio (gemini-3.5-flash-lite)로 자동 설정했어요.';
      }
    });

    const timeoutInput = el('input', {
      type: 'number',
      className: 'text-input',
      id: 'ai-timeout-input',
      min: '4000',
      max: '12000',
      step: '1000',
      value: String(settings.aiTimeoutMs || 8000),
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
            aiTimeoutMs: Number(timeoutInput.value) || 8000,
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
          el('label', { className: 'form-label', for: 'ai-timeout-input', text: '백그라운드 타임아웃 (ms, 4000~12000 · UI 대기 0초)' }),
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

  function renderStudioView(container, data, handlers) {
    const {
      subTab,
      lessons,
      dialogues,
      activeDialogueId,
      playingTurn,
      hideKo,
      roleplayMode,
      roleplayInputs,
      roleplayResults,
    } = data;

    const nodes = [];
    nodes.push(
      el('div', { className: 'sub-tabs' }, [
        el('button', {
          type: 'button',
          className: 'sub-tab' + (subTab === 'grammar' ? ' is-active' : ''),
          text: `핵심 문법 (${lessons.length})`,
          onClick: () => handlers.onChangeSubTab('grammar'),
        }),
        el('button', {
          type: 'button',
          className: 'sub-tab' + (subTab === 'dialogue' ? ' is-active' : ''),
          text: `실전 회화 (${dialogues.length})`,
          onClick: () => handlers.onChangeSubTab('dialogue'),
        }),
      ])
    );

    if (subTab === 'grammar') {
      nodes.push(
        el('div', { className: 'view-header-card' }, [
          el('div', null, [
            el('h2', { className: 'view-title', text: '핵심 문법 가이드' }),
            el('p', {
              className: 'view-desc',
              text: '배운 히라가나 33자로 바로 쓸 수 있는 필수 문법 7강과, 해금하면 열리는 보너스 3강이에요.',
            }),
          ]),
        ])
      );

      const list = el('div', { className: 'grammar-list' });
      for (const lesson of lessons) {
        const card = el('article', {
          className: 'grammar-card' + (lesson.isUnlocked ? '' : ' is-locked'),
        });

        card.appendChild(
          el('div', { className: 'grammar-head' }, [
            el('div', null, [
              el('div', { className: 'tag-group' }, [
                el('span', {
                  className: lesson.isUnlocked ? 'tag tag-mode' : 'tag tag-unlocked',
                  text: lesson.isUnlocked ? lesson.badge : `🔒 해금 필요 (${lesson.missingChars.join(', ')})`,
                }),
              ]),
              el('h3', { className: 'grammar-title', text: lesson.title }),
            ]),
            lesson.isUnlocked
              ? el('button', {
                  type: 'button',
                  className: 'btn btn-primary btn-sm',
                  text: '이 문법으로 퀴즈 풀기',
                  onClick: () => handlers.onPracticeGrammar(lesson),
                })
              : el('button', {
                  type: 'button',
                  className: 'btn btn-accent btn-sm',
                  text: `🔓 필요 글자 해금 (${lesson.missingChars.length}자)`,
                  onClick: () => handlers.onUnlockChars(lesson.missingChars),
                }),
          ])
        );

        card.appendChild(el('div', { className: 'grammar-formula', text: lesson.formula }));
        card.appendChild(el('p', { className: 'grammar-summary', text: lesson.summary }));
        card.appendChild(
          el('div', { className: 'nuance-box' }, [
            el('span', { className: 'nuance-title', text: '💡 실수 방지 팁' }),
            document.createTextNode(lesson.tip),
          ])
        );

        const exList = el('div', { className: 'grammar-examples' });
        for (const ex of lesson.examples) {
          exList.appendChild(
            el('div', { className: 'grammar-example-row' }, [
              el('div', { className: 'grammar-ex-text' }, [
                el('div', { className: 'grammar-ex-jp-line' }, [
                  el('span', { className: 'grammar-ex-jp', text: ex.jp }),
                  ex.highlight
                    ? el('span', { className: 'particle-note-inline', text: ex.highlight })
                    : null,
                ]),
                el('div', { className: 'grammar-ex-reading', text: ex.readingKo }),
                el('div', { className: 'grammar-ex-meaning', text: ex.meaningKo }),
              ]),
              el('div', { className: 'note-actions' }, [
                el('button', {
                  type: 'button',
                  className: 'btn btn-outline btn-sm',
                  text: '🔊',
                  title: '1.0x 듣기',
                  onClick: () => handlers.onSpeak(ex.jp, 1.0),
                }),
                el('button', {
                  type: 'button',
                  className: 'btn btn-outline btn-sm',
                  text: '🐢',
                  title: '0.7x 느리게',
                  onClick: () => handlers.onSpeak(ex.jp, 0.7),
                }),
              ]),
            ])
          );
        }
        card.appendChild(exList);
        list.appendChild(card);
      }
      nodes.push(list);
      clearAndAppend(container, nodes);
      return;
    }

    // 실전 회화 서브탭
    const activeDlg = dialogues.find((d) => d.id === activeDialogueId) || dialogues[0];
    nodes.push(
      el('div', { className: 'view-header-card' }, [
        el('div', null, [
          el('h2', { className: 'view-title', text: '실전 미니 회화' }),
          el('p', {
            className: 'view-desc',
            text: '100% 배운 33자만으로 구성된 6가지 일상 대화예요. 순차 듣기와 B 역할 롤플레이를 연습해 보세요.',
          }),
        ]),
        el('div', { className: 'note-actions' }, [
          playingTurn >= 0
            ? el('button', {
                type: 'button',
                className: 'btn btn-accent btn-sm',
                text: '⏹ 정지',
                onClick: () => handlers.onStopDialogue(),
              })
            : el('button', {
                type: 'button',
                className: 'btn btn-primary btn-sm',
                text: '▶ 대화 전체 듣기',
                onClick: () => handlers.onPlayDialogue(activeDlg),
              }),
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: hideKo ? '한국어 뜻 보기' : '한국어 뜻 가리기',
            onClick: () => handlers.onToggleHideKo(),
          }),
          el('button', {
            type: 'button',
            className: roleplayMode ? 'btn btn-accent btn-sm' : 'btn btn-outline btn-sm',
            text: roleplayMode ? '✓ 롤플레이 진행 중' : '🎙️ B 역할 롤플레이',
            onClick: () => handlers.onToggleRoleplay(),
          }),
        ]),
      ])
    );

    const dlgTabs = el('div', { className: 'dialogue-tabs' });
    for (const d of dialogues) {
      dlgTabs.appendChild(
        el('button', {
          type: 'button',
          className: 'seg-btn' + (d.id === activeDlg.id ? ' is-active' : ''),
          text: d.title,
          onClick: () => handlers.onSelectDialogue(d.id),
        })
      );
    }
    nodes.push(dlgTabs);

    const stream = el('div', { className: 'chat-stream' });
    activeDlg.lines.forEach((line, idx) => {
      const isB = line.speaker === 'B';
      const isPlaying = playingTurn === idx;
      const lineKey = `${activeDlg.id}:${idx}`;
      const rpResult = roleplayResults[lineKey];
      const hideTargetJp = roleplayMode && isB && !rpResult;

      const bubble = el('div', {
        className: 'chat-bubble' + (isB ? ' is-b' : '') + (isPlaying ? ' is-playing' : ''),
      });
      bubble.appendChild(
        el('div', { className: 'chat-role-row' }, [
          el('span', { className: 'chat-role', text: `${line.speaker} · ${line.role}` }),
          !hideTargetJp
            ? el('div', { className: 'note-actions' }, [
                el('button', {
                  type: 'button',
                  className: 'btn btn-ghost btn-sm',
                  text: '🔊 1.0x',
                  onClick: () => handlers.onSpeak(line.jp, 1.0),
                }),
                el('button', {
                  type: 'button',
                  className: 'btn btn-ghost btn-sm',
                  text: '🐢 0.7x',
                  onClick: () => handlers.onSpeak(line.jp, 0.7),
                }),
              ])
            : null,
        ])
      );

      if (hideTargetJp) {
        bubble.appendChild(
          el('div', { className: 'roleplay-prompt', text: `미션: "${line.meaningKo}"` })
        );
        const rpForm = el(
          'form',
          {
            className: 'fallback-form',
            style: 'margin-top: 8px;',
            onSubmit: (e) => {
              e.preventDefault();
              const inp = e.currentTarget.querySelector('input');
              handlers.onSubmitRoleplayLine(activeDlg.id, idx, line, inp ? inp.value : '');
            },
          },
          [
            el('input', {
              type: 'text',
              className: 'text-input',
              placeholder: '일본어 히라가나 또는 한글 발음 입력',
              value: roleplayInputs[lineKey] || '',
              onInput: (e) => handlers.onRoleplayInput(lineKey, e.target.value),
            }),
            el('button', {
              type: 'submit',
              className: 'btn btn-primary btn-sm',
              text: '확인',
            }),
          ]
        );
        bubble.appendChild(rpForm);
      } else {
        bubble.appendChild(el('div', { className: 'chat-jp', text: line.jp }));
        bubble.appendChild(el('div', { className: 'chat-reading', text: line.readingKo }));
        if (!hideKo || (roleplayMode && isB)) {
          bubble.appendChild(el('div', { className: 'chat-ko', text: line.meaningKo }));
        }
        if (rpResult) {
          bubble.appendChild(
            el('div', {
              className: 'roleplay-result ' + (rpResult.isCorrect ? 'is-correct' : 'is-wrong'),
              text: rpResult.isCorrect
                ? `✅ 통과! (${rpResult.input})`
                : `다시 확인해요 (내 답: ${rpResult.input})`,
            })
          );
        }
      }

      stream.appendChild(
        el('div', { className: 'chat-row' + (isB ? ' is-b' : '') }, [bubble])
      );
    });
    nodes.push(stream);
    clearAndAppend(container, nodes);
  }

  function renderVocabView(container, data, handlers) {
    const {
      subTab,
      allWords,
      masteredSet,
      search,
      posFilter,
      onlyUnmastered,
      basicVocab,
      basicCategories,
      basicCounts,
      basicCategory,
      basicSearch,
      basicHideReading,
      basicHideMeaning,
      basicRevealedIds,
      basicOnlyUnmastered,
      lifeSentences,
      lifeCategories,
      lifeCounts,
      lifeCategory,
      lifeSearch,
      lifeHideReading,
      lifeHideMeaning,
      lifeRevealedIds,
      lifeOnlyUnmastered,
      flashcardDeck,
      flashcardCategory,
      flashcardDirection,
      flashcardOnlyUnmastered,
      flashcardIndex,
      flashcardFlipped,
    } = data;

    const nodes = [];
    const basicList = Array.isArray(basicVocab) ? basicVocab : [];
    const lifeList = Array.isArray(lifeSentences) ? lifeSentences : [];
    const masteredCount = allWords.filter((w) => masteredSet.has(w.jp)).length;
    const masteryPct = allWords.length > 0 ? Math.round((masteredCount / allWords.length) * 100) : 0;

    nodes.push(
      el('div', { className: 'sub-tabs' }, [
        el('button', {
          type: 'button',
          className: 'sub-tab' + (subTab === 'basic_vocab' ? ' is-active' : ''),
          text: `기초 단어 30 (${basicList.length})`,
          onClick: () => handlers.onChangeSubTab('basic_vocab'),
        }),
        el('button', {
          type: 'button',
          className: 'sub-tab' + (subTab === 'life_sentences' ? ' is-active' : ''),
          text: `생활 회화 (${lifeList.length})`,
          onClick: () => handlers.onChangeSubTab('life_sentences'),
        }),
        el('button', {
          type: 'button',
          className: 'sub-tab' + (subTab === 'list' ? ' is-active' : ''),
          text: `33자 단어 사전 (${allWords.length})`,
          onClick: () => handlers.onChangeSubTab('list'),
        }),
        el('button', {
          type: 'button',
          className: 'sub-tab' + (subTab === 'flashcard' ? ' is-active' : ''),
          text: '플래시카드',
          onClick: () => handlers.onChangeSubTab('flashcard'),
        }),
      ])
    );

    if (subTab === 'basic_vocab') {
      const cat = basicCategory || '전체';
      const catItems = cat === '전체'
        ? basicList
        : basicList.filter((v) => v.category === cat || (Array.isArray(v.tags) && v.tags.includes(cat)));
      const catMastered = catItems.filter((v) => masteredSet.has(v.jp)).length;
      const catPct = catItems.length > 0 ? Math.round((catMastered / catItems.length) * 100) : 0;

      nodes.push(
        el('div', { className: 'view-header-card' }, [
          el('div', null, [
            el('h2', { className: 'view-title', text: '왕초보 필수 단어 (30개 카테고리)' }),
            el('p', {
              className: 'view-desc',
              text: `${cat} ${catItems.length}개 · 외운 단어 ${catMastered}개 (${catPct}%)`,
            }),
          ]),
          el('div', { className: 'note-actions' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-outline btn-sm',
              text: '🃏 이 카테고리 플래시카드',
              onClick: () => handlers.onJumpToStarterFlashcard('basic_vocab', cat),
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-primary btn-sm',
              text: '📝 이 카테고리 퀴즈',
              onClick: () => handlers.onJumpToStarterQuiz('basic_vocab', cat),
            }),
          ]),
        ])
      );

      const chipRow = el('div', { className: 'starter-cat-chips' });
      for (const cName of ['전체'].concat(basicCategories || [])) {
        chipRow.appendChild(
          el('button', {
            type: 'button',
            className: 'starter-cat-btn' + (cat === cName ? ' is-active' : ''),
            onClick: () => handlers.onBasicCategory(cName),
          }, [
            document.createTextNode(cName),
            el('span', { className: 'starter-cat-count', text: String((basicCounts && basicCounts[cName]) || 0) }),
          ])
        );
      }
      nodes.push(chipRow);

      const resultsHost = el('div', { className: 'search-results-host', dataset: { searchHost: 'basic_vocab' } });
      let lastQuery = null;

      function renderBasicResults(rawQuery) {
        const q = String(rawQuery || '').trim().toLowerCase();
        if (q === lastQuery) return;
        lastQuery = q;

        const filtered = catItems.filter((v) => {
          if (basicOnlyUnmastered && masteredSet.has(v.jp)) return false;
          if (!q) return true;
          return (
            v.jp.toLowerCase().includes(q) ||
            v.kana.toLowerCase().includes(q) ||
            v.ko.toLowerCase().includes(q) ||
            v.meaning.toLowerCase().includes(q) ||
            v.category.toLowerCase().includes(q)
          );
        });

        if (filtered.length === 0) {
          clearAndAppend(
            resultsHost,
            el('div', { className: 'empty-state' }, [
              el('div', { className: 'empty-state-icon', text: '🔍' }),
              el('h3', { className: 'empty-state-title', text: '조건에 맞는 단어가 없어요' }),
              el('p', { text: '검색어 또는 카테고리를 바꿔 보세요.' }),
            ])
          );
          return;
        }

        const grid = el('div', { className: 'vocab-grid' });
        for (const v of filtered) {
          const isMastered = masteredSet.has(v.jp);
          const revealed = Boolean(basicRevealedIds && basicRevealedIds[v.id]);
          const hideRd = Boolean(basicHideReading && !revealed);
          const hideMn = Boolean(basicHideMeaning && !revealed);
          const ttsTarget = handlers.getStarterTtsText ? handlers.getStarterTtsText(v) : (v.kana || v.jp);

          const bodyNodes = [
            el('div', { className: 'token-top' }, [
              el('span', { className: 'vocab-jp', text: v.jp }),
              el('span', { className: 'starter-card-cat', text: v.category }),
            ]),
          ];
          if (hideRd) {
            bodyNodes.push(el('span', { className: 'vocab-hidden-mask', text: '발음 보기 (탭)' }));
          } else {
            if (v.kana && v.kana !== v.jp) {
              bodyNodes.push(el('div', { className: 'vocab-kana', text: v.kana }));
            }
            bodyNodes.push(el('div', { className: 'vocab-reading', text: v.ko }));
          }
          if (hideMn) {
            bodyNodes.push(el('span', { className: 'vocab-hidden-mask', text: '뜻 보기 (탭)' }));
          } else {
            bodyNodes.push(el('div', { className: 'vocab-meaning', text: v.meaning }));
          }
          if (v.note) {
            bodyNodes.push(el('div', { className: 'vocab-note-pill', text: `※ ${v.note}` }));
          }

          grid.appendChild(
            el('article', { className: 'vocab-card' + (isMastered ? ' is-mastered' : '') }, [
              el('div', {
                className: 'vocab-reveal-body',
                onClick: () => {
                  if (basicHideReading || basicHideMeaning) {
                    handlers.onToggleBasicReveal(v.id);
                  }
                },
              }, bodyNodes),
              el('div', { className: 'vocab-actions' }, [
                el('div', { className: 'note-actions' }, [
                  el('button', {
                    type: 'button',
                    className: 'btn btn-outline btn-sm',
                    text: '🔊',
                    title: '1.0x 듣기',
                    onClick: () => handlers.onSpeak(ttsTarget, 1.0),
                  }),
                  el('button', {
                    type: 'button',
                    className: 'btn btn-outline btn-sm',
                    text: '🐢',
                    title: '0.7x 느리게',
                    onClick: () => handlers.onSpeak(ttsTarget, 0.7),
                  }),
                ]),
                el('button', {
                  type: 'button',
                  className: isMastered ? 'btn btn-matcha btn-sm' : 'btn btn-outline btn-sm',
                  text: isMastered ? '✓ 외움' : '외웠어요',
                  onClick: () => handlers.onToggleMastered(v.jp),
                }),
              ]),
            ])
          );
        }
        clearAndAppend(resultsHost, grid);
      }

      let basicRafId = 0;
      function scheduleBasicResults(val) {
        if (typeof requestAnimationFrame !== 'function') {
          renderBasicResults(val);
          return;
        }
        if (basicRafId) cancelAnimationFrame(basicRafId);
        basicRafId = requestAnimationFrame(() => {
          basicRafId = 0;
          renderBasicResults(val);
        });
      }

      const handleBasicSearchInput = (e) => {
        const val = e.target.value;
        handlers.onBasicSearch(val);
        scheduleBasicResults(val);
      };

      nodes.push(
        el('div', { className: 'starter-controls-bar' }, [
          el('input', {
            type: 'search',
            className: 'text-input vocab-search basic-vocab-search',
            placeholder: '일본어, 히라가나, 한글 발음, 뜻 검색...',
            value: basicSearch || '',
            onInput: handleBasicSearchInput,
            onCompositionEnd: handleBasicSearchInput,
          }),
          el('button', {
            type: 'button',
            className: 'seg-btn' + (basicHideReading ? ' is-active' : ''),
            text: basicHideReading ? '발음 보이기' : '발음 가리기',
            onClick: () => handlers.onToggleBasicHideReading(),
          }),
          el('button', {
            type: 'button',
            className: 'seg-btn' + (basicHideMeaning ? ' is-active' : ''),
            text: basicHideMeaning ? '뜻 보이기' : '뜻 가리기',
            onClick: () => handlers.onToggleBasicHideMeaning(),
          }),
          el('button', {
            type: 'button',
            className: 'seg-btn' + (basicOnlyUnmastered ? ' is-active' : ''),
            text: basicOnlyUnmastered ? '✓ 미암기만' : '미암기만 보기',
            onClick: () => handlers.onToggleBasicUnmastered(),
          }),
        ])
      );

      renderBasicResults(basicSearch || '');
      nodes.push(resultsHost);
      clearAndAppend(container, nodes);
      return;
    }

    if (subTab === 'life_sentences') {
      const cat = lifeCategory || '전체';
      const catItems = cat === '전체'
        ? lifeList
        : lifeList.filter((s) => s.category === cat);
      const catMastered = catItems.filter((s) => masteredSet.has(s.jp)).length;
      const catPct = catItems.length > 0 ? Math.round((catMastered / catItems.length) * 100) : 0;

      nodes.push(
        el('div', { className: 'view-header-card' }, [
          el('div', null, [
            el('h2', { className: 'view-title', text: '기초 생활 일본어 회화 (100문장)' }),
            el('p', {
              className: 'view-desc',
              text: `${cat} ${catItems.length}문장 · 외운 문장 ${catMastered}개 (${catPct}%)`,
            }),
          ]),
          el('div', { className: 'note-actions' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-outline btn-sm',
              text: '🃏 플래시카드',
              onClick: () => handlers.onJumpToStarterFlashcard('life_sentences', cat),
            }),
            el('button', {
              type: 'button',
              className: 'btn btn-primary btn-sm',
              text: '📝 이 주제 퀴즈',
              onClick: () => handlers.onJumpToStarterQuiz('life_sentences', cat),
            }),
          ]),
        ])
      );

      const chipRow = el('div', { className: 'starter-cat-chips' });
      for (const cName of ['전체'].concat(lifeCategories || [])) {
        chipRow.appendChild(
          el('button', {
            type: 'button',
            className: 'starter-cat-btn' + (cat === cName ? ' is-active' : ''),
            onClick: () => handlers.onLifeCategory(cName),
          }, [
            document.createTextNode(cName),
            el('span', { className: 'starter-cat-count', text: String((lifeCounts && lifeCounts[cName]) || 0) }),
          ])
        );
      }
      nodes.push(chipRow);

      const resultsHost = el('div', { className: 'search-results-host', dataset: { searchHost: 'life_sentences' } });
      let lastQuery = null;

      function renderLifeResults(rawQuery) {
        const q = String(rawQuery || '').trim().toLowerCase();
        if (q === lastQuery) return;
        lastQuery = q;

        const filtered = catItems.filter((s) => {
          if (lifeOnlyUnmastered && masteredSet.has(s.jp)) return false;
          if (!q) return true;
          return (
            s.jp.toLowerCase().includes(q) ||
            s.kana.toLowerCase().includes(q) ||
            s.ko.toLowerCase().includes(q) ||
            s.meaning.toLowerCase().includes(q) ||
            s.category.toLowerCase().includes(q)
          );
        });

        if (filtered.length === 0) {
          clearAndAppend(
            resultsHost,
            el('div', { className: 'empty-state' }, [
              el('div', { className: 'empty-state-icon', text: '🔍' }),
              el('h3', { className: 'empty-state-title', text: '조건에 맞는 문장이 없어요' }),
              el('p', { text: '검색어 또는 카테고리를 바꿔 보세요.' }),
            ])
          );
          return;
        }

        const list = el('div', { className: 'life-sentence-list' });
        for (const s of filtered) {
          const isMastered = masteredSet.has(s.jp);
          const isSaved = handlers.isBookmarked ? handlers.isBookmarked(s.id) : false;
          const revealed = Boolean(lifeRevealedIds && lifeRevealedIds[s.id]);
          const hideRd = Boolean(lifeHideReading && !revealed);
          const hideMn = Boolean(lifeHideMeaning && !revealed);
          const numText = s.id.replace('life_s_', '#');
          const ttsTarget = handlers.getStarterTtsText ? handlers.getStarterTtsText(s) : (s.kana || s.jp);

          const bodyNodes = [
            el('div', { className: 'life-sentence-jp', text: s.jp }),
          ];
          if (hideRd) {
            bodyNodes.push(el('span', { className: 'vocab-hidden-mask', text: '읽기·발음 보기 (탭)' }));
          } else {
            bodyNodes.push(el('div', { className: 'vocab-kana', text: s.kana }));
            bodyNodes.push(el('div', { className: 'life-sentence-reading', text: s.ko }));
          }
          if (hideMn) {
            bodyNodes.push(el('span', { className: 'vocab-hidden-mask', text: '뜻 보기 (탭)' }));
          } else {
            bodyNodes.push(el('div', { className: 'life-sentence-meaning', text: s.meaning }));
          }
          if (s.note) {
            bodyNodes.push(el('div', { className: 'vocab-note-pill', text: `※ ${s.note}` }));
          }

          list.appendChild(
            el('article', { className: 'life-sentence-card' + (isMastered ? ' is-mastered' : '') }, [
              el('div', { className: 'life-sentence-head' }, [
                el('div', { className: 'tag-group' }, [
                  el('span', { className: 'life-sentence-num', text: numText }),
                  el('span', { className: 'starter-card-cat', text: s.category }),
                ]),
                el('div', { className: 'note-actions' }, [
                  el('button', {
                    type: 'button',
                    className: 'btn btn-outline btn-sm',
                    text: '🔊 1.0x',
                    onClick: () => handlers.onSpeak(ttsTarget, 1.0),
                  }),
                  el('button', {
                    type: 'button',
                    className: 'btn btn-outline btn-sm',
                    text: '🐢 0.7x',
                    onClick: () => handlers.onSpeak(ttsTarget, 0.7),
                  }),
                  el('button', {
                    type: 'button',
                    className: 'bookmark-btn' + (isSaved ? ' is-saved' : ''),
                    'aria-label': isSaved ? '즐겨찾기 해제' : '즐겨찾기 저장',
                    text: isSaved ? '★' : '☆',
                    onClick: () => handlers.onToggleLifeBookmark(s),
                  }),
                  el('button', {
                    type: 'button',
                    className: isMastered ? 'btn btn-matcha btn-sm' : 'btn btn-outline btn-sm',
                    text: isMastered ? '✓ 외움' : '외웠어요',
                    onClick: () => handlers.onToggleMastered(s.jp),
                  }),
                ]),
              ]),
              el('div', {
                className: 'vocab-reveal-body',
                onClick: () => {
                  if (lifeHideReading || lifeHideMeaning) {
                    handlers.onToggleLifeReveal(s.id);
                  }
                },
              }, bodyNodes),
            ])
          );
        }
        clearAndAppend(resultsHost, list);
      }

      let lifeRafId = 0;
      function scheduleLifeResults(val) {
        if (typeof requestAnimationFrame !== 'function') {
          renderLifeResults(val);
          return;
        }
        if (lifeRafId) cancelAnimationFrame(lifeRafId);
        lifeRafId = requestAnimationFrame(() => {
          lifeRafId = 0;
          renderLifeResults(val);
        });
      }

      const handleLifeSearchInput = (e) => {
        const val = e.target.value;
        handlers.onLifeSearch(val);
        scheduleLifeResults(val);
      };

      nodes.push(
        el('div', { className: 'starter-controls-bar' }, [
          el('input', {
            type: 'search',
            className: 'text-input vocab-search life-sentence-search',
            placeholder: '일본어, 히라가나, 한글 발음, 뜻 검색...',
            value: lifeSearch || '',
            onInput: handleLifeSearchInput,
            onCompositionEnd: handleLifeSearchInput,
          }),
          el('button', {
            type: 'button',
            className: 'seg-btn' + (lifeHideReading ? ' is-active' : ''),
            text: lifeHideReading ? '읽기·발음 보이기' : '읽기·발음 가리기',
            onClick: () => handlers.onToggleLifeHideReading(),
          }),
          el('button', {
            type: 'button',
            className: 'seg-btn' + (lifeHideMeaning ? ' is-active' : ''),
            text: lifeHideMeaning ? '뜻 보이기' : '뜻 가리기',
            onClick: () => handlers.onToggleLifeHideMeaning(),
          }),
          el('button', {
            type: 'button',
            className: 'seg-btn' + (lifeOnlyUnmastered ? ' is-active' : ''),
            text: lifeOnlyUnmastered ? '✓ 미암기만' : '미암기만 보기',
            onClick: () => handlers.onToggleLifeUnmastered(),
          }),
        ])
      );

      renderLifeResults(lifeSearch || '');
      nodes.push(resultsHost);
      clearAndAppend(container, nodes);
      return;
    }

    if (subTab === 'list') {
      nodes.push(
        el('div', { className: 'view-header-card' }, [
          el('div', null, [
            el('h2', { className: 'view-title', text: '단어 사전' }),
            el('p', {
              className: 'view-desc',
              text: `현재 문자셋 단어 ${allWords.length}개 · 외운 단어 ${masteredCount}개 (${masteryPct}%)`,
            }),
          ]),
          el('div', { className: 'vocab-mastery-track' }, [
            el('div', { className: 'progress-fill', style: `width: ${masteryPct}%` }),
          ]),
        ])
      );

      const resultsHost = el('div', { className: 'search-results-host', dataset: { searchHost: 'vocab_list' } });
      let lastQuery = null;

      function renderVocabListResults(rawQuery) {
        const q = String(rawQuery || '').trim().toLowerCase();
        if (q === lastQuery) return;
        lastQuery = q;

        const filtered = allWords.filter((w) => {
          if (posFilter !== '전체' && w.pos !== posFilter) return false;
          if (onlyUnmastered && masteredSet.has(w.jp)) return false;
          if (!q) return true;
          return (
            w.jp.toLowerCase().includes(q) ||
            w.readingKo.toLowerCase().includes(q) ||
            w.meaningKo.toLowerCase().includes(q)
          );
        });

        if (filtered.length === 0) {
          clearAndAppend(
            resultsHost,
            el('div', { className: 'empty-state' }, [
              el('div', { className: 'empty-state-icon', text: '🔍' }),
              el('h3', { className: 'empty-state-title', text: '조건에 맞는 단어가 없어요' }),
              el('p', { text: '검색어 또는 필터를 바꿔 보세요.' }),
            ])
          );
          return;
        }

        const grid = el('div', { className: 'vocab-grid' });
        for (const w of filtered) {
          const isMastered = masteredSet.has(w.jp);
          const posClass = 'pos-tag pos-' + (['명사', '조사', '형용사', '표현'].includes(w.pos) ? w.pos : '표현');
          const ex = w.examples && w.examples[0];
          grid.appendChild(
            el('article', { className: 'vocab-card' + (isMastered ? ' is-mastered' : '') }, [
              el('div', { className: 'token-top' }, [
                el('span', { className: 'vocab-jp', text: w.jp }),
                el('span', { className: posClass, text: w.pos }),
              ]),
              el('div', { className: 'vocab-reading', text: w.readingKo }),
              el('div', { className: 'vocab-meaning', text: w.meaningKo }),
              ex
                ? el('div', { className: 'vocab-example', text: `예: ${ex.jp} (${ex.meaningKo})` })
                : null,
              el('div', { className: 'vocab-actions' }, [
                el('div', { className: 'note-actions' }, [
                  el('button', {
                    type: 'button',
                    className: 'btn btn-outline btn-sm',
                    text: '🔊',
                    title: '1.0x 듣기',
                    onClick: () => handlers.onSpeak(w.jp, 1.0),
                  }),
                  el('button', {
                    type: 'button',
                    className: 'btn btn-outline btn-sm',
                    text: '🐢',
                    title: '0.7x 느리게',
                    onClick: () => handlers.onSpeak(w.jp, 0.7),
                  }),
                ]),
                el('button', {
                  type: 'button',
                  className: isMastered ? 'btn btn-matcha btn-sm' : 'btn btn-outline btn-sm',
                  text: isMastered ? '✓ 외움' : '외웠어요',
                  onClick: () => handlers.onToggleMastered(w.jp),
                }),
              ]),
            ])
          );
        }
        clearAndAppend(resultsHost, grid);
      }

      let vocabListRafId = 0;
      function scheduleVocabListResults(val) {
        if (typeof requestAnimationFrame !== 'function') {
          renderVocabListResults(val);
          return;
        }
        if (vocabListRafId) cancelAnimationFrame(vocabListRafId);
        vocabListRafId = requestAnimationFrame(() => {
          vocabListRafId = 0;
          renderVocabListResults(val);
        });
      }

      const handleVocabSearchInput = (e) => {
        const val = e.target.value;
        handlers.onSearch(val);
        scheduleVocabListResults(val);
      };

      const toolbar = el('div', { className: 'vocab-toolbar' });
      const searchInput = el('input', {
        type: 'search',
        className: 'text-input vocab-search',
        placeholder: '히라가나, 발음, 뜻 검색...',
        value: search || '',
        onInput: handleVocabSearchInput,
        onCompositionEnd: handleVocabSearchInput,
      });
      toolbar.appendChild(searchInput);

      const posWrap = el('div', { className: 'filter-chips', style: 'margin-bottom: 0;' });
      for (const pos of ['전체', '명사', '조사', '형용사', '표현']) {
        posWrap.appendChild(
          el('button', {
            type: 'button',
            className: 'seg-btn' + (posFilter === pos ? ' is-active' : ''),
            text: pos,
            onClick: () => handlers.onPosFilter(pos),
          })
        );
      }
      posWrap.appendChild(
        el('button', {
          type: 'button',
          className: 'seg-btn' + (onlyUnmastered ? ' is-active' : ''),
          text: onlyUnmastered ? '✓ 미암기만' : '미암기만 보기',
          onClick: () => handlers.onToggleOnlyUnmastered(),
        })
      );
      toolbar.appendChild(posWrap);
      nodes.push(toolbar);

      renderVocabListResults(search || '');
      nodes.push(resultsHost);
      clearAndAppend(container, nodes);
      return;
    }

    // 플래시카드 서브탭 (33자 단어 / 기초 단어 30 / 생활 회화 100)
    const activeDeckType = flashcardDeck || 'corpus';
    const activeDeckCat = flashcardCategory || '전체';
    let sourceCards = [];
    let deckCats = [];
    let deckCounts = {};

    if (activeDeckType === 'basic_vocab') {
      deckCats = basicCategories || [];
      deckCounts = basicCounts || {};
      const filtered = activeDeckCat === '전체'
        ? basicList
        : basicList.filter((v) => v.category === activeDeckCat || (Array.isArray(v.tags) && v.tags.includes(activeDeckCat)));
      sourceCards = filtered.map((v) => ({
        jp: v.jp,
        kana: v.kana,
        readingKo: v.ko,
        meaningKo: v.meaning,
        pos: v.category,
        note: v.note || '',
        ttsText: handlers.getStarterTtsText ? handlers.getStarterTtsText(v) : (v.kana || v.jp),
        examples: [],
      }));
    } else if (activeDeckType === 'life_sentences') {
      deckCats = lifeCategories || [];
      deckCounts = lifeCounts || {};
      const filtered = activeDeckCat === '전체'
        ? lifeList
        : lifeList.filter((s) => s.category === activeDeckCat);
      sourceCards = filtered.map((s) => ({
        jp: s.jp,
        kana: s.kana,
        readingKo: s.ko,
        meaningKo: s.meaning,
        pos: s.category,
        note: s.note || '',
        ttsText: handlers.getStarterTtsText ? handlers.getStarterTtsText(s) : (s.kana || s.jp),
        examples: [],
      }));
    } else {
      sourceCards = allWords.map((w) => Object.assign({}, w, { kana: '', note: '', ttsText: w.jp }));
    }

    const deck = flashcardOnlyUnmastered
      ? sourceCards.filter((w) => !masteredSet.has(w.jp))
      : sourceCards;

    const deckBarChildren = [
      el('button', {
        type: 'button',
        className: 'seg-btn' + (activeDeckType === 'basic_vocab' ? ' is-active' : ''),
        text: `기초 단어 30`,
        onClick: () => handlers.onChangeFlashcardDeck('basic_vocab'),
      }),
      el('button', {
        type: 'button',
        className: 'seg-btn' + (activeDeckType === 'life_sentences' ? ' is-active' : ''),
        text: `생활 회화 100`,
        onClick: () => handlers.onChangeFlashcardDeck('life_sentences'),
      }),
      el('button', {
        type: 'button',
        className: 'seg-btn' + (activeDeckType === 'corpus' ? ' is-active' : ''),
        text: `33자 단어`,
        onClick: () => handlers.onChangeFlashcardDeck('corpus'),
      }),
    ];
    if (activeDeckType !== 'corpus' && deckCats.length > 0) {
      deckBarChildren.push(
        el(
          'select',
          {
            className: 'starter-select',
            'aria-label': '플래시카드 카테고리 선택',
            onChange: (e) => handlers.onChangeFlashcardCategory(e.target.value),
          },
          ['전체'].concat(deckCats).map((c) =>
            el('option', {
              value: c,
              selected: activeDeckCat === c,
              text: `${c} (${deckCounts[c] || 0})`,
            })
          )
        )
      );
    }
    nodes.push(el('div', { className: 'flashcard-deck-bar' }, deckBarChildren));

    const deckMastered = sourceCards.filter((w) => masteredSet.has(w.jp)).length;
    nodes.push(
      el('div', { className: 'view-header-card' }, [
        el('div', null, [
          el('h2', { className: 'view-title', text: '플래시카드 암기' }),
          el('p', {
            className: 'view-desc',
            text: `카드를 클릭하거나 Space 키를 눌러 뒤집어요. · 남은 미암기 카드 ${Math.max(0, sourceCards.length - deckMastered)}개`,
          }),
        ]),
        el('div', { className: 'note-actions' }, [
          el('button', {
            type: 'button',
            className: 'seg-btn' + (flashcardDirection === 'jp2ko' ? ' is-active' : ''),
            text: '일→한',
            onClick: () => handlers.onChangeFlashcardDirection('jp2ko'),
          }),
          el('button', {
            type: 'button',
            className: 'seg-btn' + (flashcardDirection === 'ko2jp' ? ' is-active' : ''),
            text: '한→일',
            onClick: () => handlers.onChangeFlashcardDirection('ko2jp'),
          }),
          el('button', {
            type: 'button',
            className: 'seg-btn' + (flashcardOnlyUnmastered ? ' is-active' : ''),
            text: flashcardOnlyUnmastered ? '미암기만' : '전체 카드',
            onClick: () => handlers.onToggleFlashcardFilter(),
          }),
        ]),
      ])
    );

    if (deck.length === 0) {
      nodes.push(
        el('div', { className: 'empty-state' }, [
          el('div', { className: 'empty-state-icon', text: '🎉' }),
          el('h3', { className: 'empty-state-title', text: '모든 카드를 외웠어요!' }),
          el('p', { text: '전체 카드로 전환해 가볍게 복습해 보세요.' }),
          el('button', {
            type: 'button',
            className: 'btn btn-primary btn-sm',
            text: '전체 카드 보기',
            onClick: () => handlers.onToggleFlashcardFilter(),
          }),
        ])
      );
      clearAndAppend(container, nodes);
      return;
    }

    const safeIdx = ((flashcardIndex % deck.length) + deck.length) % deck.length;
    const cardWord = deck[safeIdx];
    const ex = cardWord.examples && cardWord.examples[0];
    const isMastered = masteredSet.has(cardWord.jp);

    nodes.push(
      el('div', { className: 'flashcard-wrap' }, [
        el('div', { className: 'flashcard-progress', text: `${safeIdx + 1} / ${deck.length}` }),
        el(
          'button',
          {
            type: 'button',
            className: 'flashcard' + (flashcardFlipped ? ' is-flipped' : ''),
            onClick: () => handlers.onFlipFlashcard(),
          },
          flashcardFlipped
            ? [
                el('span', { className: 'tag tag-mode', text: cardWord.pos }),
                el('div', { className: 'flashcard-main-jp', text: cardWord.jp }),
                cardWord.kana && cardWord.kana !== cardWord.jp
                  ? el('div', { className: 'flashcard-kana', text: cardWord.kana })
                  : null,
                el('div', { className: 'flashcard-reading', text: cardWord.readingKo }),
                el('div', { className: 'flashcard-meaning', text: cardWord.meaningKo }),
                cardWord.note
                  ? el('div', { className: 'flashcard-note', text: `※ ${cardWord.note}` })
                  : null,
                ex
                  ? el('div', { className: 'flashcard-example', text: `${ex.jp} — ${ex.meaningKo}` })
                  : null,
              ]
            : [
                el('span', {
                  className: 'flashcard-side-label',
                  text: flashcardDirection === 'jp2ko' ? '일본어 → 뜻 확인 (클릭해서 뒤집기)' : '한국어 → 일본어 떠올리기 (클릭해서 뒤집기)',
                }),
                el('div', {
                  className: flashcardDirection === 'jp2ko' ? 'flashcard-main-jp' : 'flashcard-main-ko',
                  text: flashcardDirection === 'jp2ko' ? cardWord.jp : cardWord.meaningKo,
                }),
                el('span', { className: 'tag tag-situation', text: cardWord.pos }),
              ]
        ),
        el('div', { className: 'flashcard-actions' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '← 이전',
            onClick: () => handlers.onMoveFlashcard(-1),
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '🔊 듣기',
            onClick: () => handlers.onSpeak(cardWord.ttsText || cardWord.jp, 1.0),
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '😅 다시 볼래요',
            onClick: () => handlers.onMarkFlashcard(cardWord.jp, false),
          }),
          el('button', {
            type: 'button',
            className: isMastered ? 'btn btn-matcha btn-sm' : 'btn btn-primary btn-sm',
            text: isMastered ? '✓ 외움 (다음)' : '✅ 외웠어요',
            onClick: () => handlers.onMarkFlashcard(cardWord.jp, true),
          }),
        ]),
      ])
    );

    clearAndAppend(container, nodes);
  }

  function renderReviewView(container, data, handlers) {
    const { subTab, wrongNotes, confirmClearAll, bookmarks, bookmarkFilter } = data;
    const nodes = [];
    nodes.push(
      el('div', { className: 'sub-tabs' }, [
        el('button', {
          type: 'button',
          className: 'sub-tab' + (subTab === 'wrong' ? ' is-active' : ''),
          text: `오답 노트 (${wrongNotes.length})`,
          onClick: () => handlers.onChangeSubTab('wrong'),
        }),
        el('button', {
          type: 'button',
          className: 'sub-tab' + (subTab === 'bookmarks' ? ' is-active' : ''),
          text: `즐겨찾기 (${bookmarks.length})`,
          onClick: () => handlers.onChangeSubTab('bookmarks'),
        }),
      ])
    );
    const body = el('div');
    if (subTab === 'wrong') {
      renderWrongNotesView(body, wrongNotes, confirmClearAll, handlers);
    } else {
      renderBookmarksView(body, bookmarks, bookmarkFilter, handlers);
    }
    nodes.push(body);
    clearAndAppend(container, nodes);
  }

  function buildTutorQuickQuestions(item, state) {
    const chips = [];
    const tokens = Array.isArray(item && item.tokens) ? item.tokens : [];
    const particle = tokens.find((t) => t && t.pos === '조사' && t.jp);
    if (particle) {
      chips.push(`여기서 '${particle.jp}'(${particle.readingKo})는 꼭 넣어야 해? 빼면 어때?`);
    }
    if (!state.lastCorrect && state.lastUserAnswer) {
      chips.push('내 답이랑 정답은 뭐가 다른 거야?');
    }
    chips.push('비슷한 뜻으로 다르게 말할 수 있어?');
    if (chips.length < 3) {
      chips.push('반말이나 존댓말로 바꾸면 어떻게 돼?');
    }
    return chips.slice(0, 3);
  }

  function renderTutorSection(item, state, handlers) {
    const messages = Array.isArray(state.tutorMessages) ? state.tutorMessages : [];
    const box = el('div', { className: 'tutor-box' });

    const headActions = [];
    if (messages.length > 0 && !state.tutorLoading) {
      headActions.push(
        el('button', {
          type: 'button',
          className: 'btn btn-ghost btn-sm',
          text: '대화 비우기',
          onClick: () => handlers.onClearTutor(),
        })
      );
    }

    box.appendChild(
      el('div', { className: 'tutor-head' }, [
        el('span', { className: 'tutor-title', text: '🤖 AI 선생님께 바로 질문하기' }),
        headActions.length > 0 ? el('div', { className: 'note-actions' }, headActions) : null,
      ])
    );

    if (!state.hasAiApiKey) {
      box.appendChild(
        el('div', { className: 'tutor-nokey' }, [
          el('span', { text: '이 문장의 조사·생략·뉘앙스를 바로 물어보려면 AI 키를 연결해 주세요.' }),
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '⚙️ AI 키 연결하기',
            onClick: () => handlers.onOpenAiSettings(),
          }),
        ])
      );
      return box;
    }

    const chips = buildTutorQuickQuestions(item, state);
    const chipRow = el('div', { className: 'tutor-chips' });
    for (const qText of chips) {
      chipRow.appendChild(
        el('button', {
          type: 'button',
          className: 'tutor-chip',
          text: qText,
          disabled: Boolean(state.tutorLoading),
          onClick: () => handlers.onAskTutor(qText),
        })
      );
    }
    box.appendChild(chipRow);

    if (messages.length > 0 || state.tutorLoading) {
      const thread = el('div', { className: 'tutor-thread' });
      for (const msg of messages) {
        const cls =
          msg.role === 'user'
            ? 'tutor-msg is-user'
            : msg.role === 'error'
              ? 'tutor-msg is-error'
              : 'tutor-msg is-assistant';
        thread.appendChild(el('div', { className: cls, text: msg.text }));
      }
      if (state.tutorLoading) {
        thread.appendChild(el('div', { className: 'tutor-msg is-assistant is-loading', text: '생각하는 중...' }));
      }
      box.appendChild(thread);
    }

    const inputEl = el('input', {
      type: 'text',
      className: 'text-input tutor-input',
      placeholder: "예: 오미즈랑 쿠다사이 사이에 '오'를 꼭 넣어야 돼?",
      value: state.tutorDraft || '',
      disabled: Boolean(state.tutorLoading),
      'aria-label': 'AI 선생님께 질문 입력',
      onInput: (e) => handlers.onTutorDraft(e.target.value),
    });

    box.appendChild(
      el(
        'form',
        {
          className: 'tutor-form',
          onSubmit: (e) => {
            e.preventDefault();
            handlers.onAskTutor(inputEl.value);
          },
        },
        [
          inputEl,
          el('button', {
            type: 'submit',
            className: 'btn btn-primary btn-sm',
            text: state.tutorLoading ? '답변 중...' : '질문',
            disabled: Boolean(state.tutorLoading),
          }),
        ]
      )
    );

    return box;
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

  function renderVerbBadge(verb) {
    const cls = verb.isException
      ? 'verb-group-badge is-exception'
      : `verb-group-badge is-g${verb.group}`;
    const label = verb.isException ? '1그룹 · ⚠️예외' : `${verb.group}그룹`;
    return el('span', { className: cls, text: label });
  }

  const VERB_FORM_META = {
    dict: { short: '기본형', usage: '반말 · 현재', hint: '~하다 / ~해', cls: 'is-dict' },
    masu: { short: '〜ます', usage: '존댓말 · 현재', hint: '~해요 (질문: +か)', cls: 'is-polite' },
    nai: { short: '〜ない', usage: '반말 · 부정', hint: '안 ~해 / ~하지 않아', cls: 'is-neg' },
    ta: { short: '〜た', usage: '반말 · 과거', hint: '~했어 / ~했다', cls: 'is-past' },
    masu_past: { short: '〜ました', usage: '존댓말 · 과거', hint: '~했어요 (질문: +か)', cls: 'is-polite-past' },
    te: { short: '〜て', usage: '부탁 · 연결', hint: '~해 줘 / ~하고', cls: 'is-te' },
    tai: { short: '〜たい', usage: '희망 · 반말', hint: '~하고 싶어', cls: 'is-desire' },
    tai_polite: { short: '〜たい です', usage: '희망 · 존댓말', hint: '~하고 싶어요', cls: 'is-desire-polite' },
    tai_neg: { short: '〜たくない', usage: '희망 · 부정', hint: '~하고 싶지 않아', cls: 'is-desire-neg' },
    tai_neg_polite: { short: '〜たくない です', usage: '희망 · 존댓말 부정', hint: '~하고 싶지 않아요', cls: 'is-desire-neg' },
    tai_past: { short: '〜たかった', usage: '희망 · 과거', hint: '~하고 싶었어', cls: 'is-desire-past' },
    tai_past_polite: { short: '〜たかった です', usage: '희망 · 존댓말 과거', hint: '~하고 싶었어요', cls: 'is-desire-past' },
    tai_past_neg: { short: '〜たくなかった', usage: '과거 부정 · 반말', hint: '~하고 싶지 않았어', cls: 'is-desire-neg' },
    tai_past_neg_polite: { short: '〜たくなかった です', usage: '과거 부정 · 존댓말', hint: '~하고 싶지 않았어요', cls: 'is-desire-neg' },
    tai_q: { short: '〜たい？', usage: '희망 · 반말 질문', hint: '~하고 싶어? (끝 ↑)', cls: 'is-desire-q' },
    tai_q_polite: { short: '〜たい です か', usage: '희망 · 존댓말 질문', hint: '~하고 싶어요?', cls: 'is-desire-q' },
  };

  function renderVerbFormCell(verb, formKey, shortLabel, hintLabel, showKanji, onSpeak) {
    const f = verb.forms[formKey];
    const meta = VERB_FORM_META[formKey] || { short: shortLabel, usage: '', hint: hintLabel || '', cls: '' };
    const kj = showKanji && verb.kanji && verb.kanji[formKey] && verb.kanji[formKey] !== f.hiragana
      ? verb.kanji[formKey]
      : '';
    return el('div', { className: `verb-form-cell ${meta.cls}` }, [
      el('div', { className: 'verb-form-top' }, [
        el('div', { className: 'verb-form-labels' }, [
          el('span', { className: 'verb-form-label', text: meta.short }),
          meta.usage ? el('span', { className: `verb-form-usage ${meta.cls}`, text: meta.usage }) : null,
        ]),
        el('button', {
          type: 'button',
          className: 'verb-mini-tts',
          title: `${f.hiragana} 발음 듣기`,
          'aria-label': `${f.hiragana} 발음 듣기`,
          text: '🔊',
          onClick: (e) => {
            e.stopPropagation();
            onSpeak(f.hiragana, 1.0);
          },
        }),
      ]),
      el('div', { className: 'verb-form-jp', text: f.hiragana }),
      kj ? el('div', { className: 'verb-form-kanji', text: kj }) : null,
      el('div', { className: 'verb-form-reading', text: f.reading }),
      el('div', { className: 'verb-form-hint', text: hintLabel || meta.hint }),
    ]);
  }

  function renderVerbBonusChips(verb, showKanji, onSpeak) {
    return el('div', { className: 'verb-bonus-row' }, [
      el('button', {
        type: 'button',
        className: 'verb-bonus-chip is-polite-past',
        onClick: (e) => {
          e.stopPropagation();
          onSpeak(verb.forms.masu_past.hiragana, 1.0);
        },
      }, [
        el('span', { className: 'verb-form-usage is-polite-past', text: '존댓말 · 과거' }),
        el('span', { className: 'verb-bonus-label', text: '〜ました' }),
        el('span', { className: 'verb-bonus-jp', text: verb.forms.masu_past.hiragana }),
        showKanji && verb.kanji.masu_past !== verb.forms.masu_past.hiragana
          ? el('span', { className: 'verb-form-kanji', text: `(${verb.kanji.masu_past})` })
          : null,
        el('span', { className: 'verb-bonus-reading', text: `${verb.forms.masu_past.reading} · ~했어요` }),
        el('span', { text: '🔊' }),
      ]),
      el('button', {
        type: 'button',
        className: 'verb-bonus-chip is-te',
        onClick: (e) => {
          e.stopPropagation();
          onSpeak(verb.forms.te.hiragana, 1.0);
        },
      }, [
        el('span', { className: 'verb-form-usage is-te', text: '부탁 · 연결' }),
        el('span', { className: 'verb-bonus-label', text: '〜て' }),
        el('span', { className: 'verb-bonus-jp', text: verb.forms.te.hiragana }),
        showKanji && verb.kanji.te !== verb.forms.te.hiragana
          ? el('span', { className: 'verb-form-kanji', text: `(${verb.kanji.te})` })
          : null,
        el('span', { className: 'verb-bonus-reading', text: `${verb.forms.te.reading} · ~해 줘` }),
        el('span', { text: '🔊' }),
      ]),
    ]);
  }

  function renderVerbDesireBlock(verb, showKanji, onSpeak) {
    const desireKeys = [
      'tai',
      'tai_polite',
      'tai_neg',
      'tai_neg_polite',
      'tai_past',
      'tai_past_polite',
      'tai_q',
      'tai_q_polite',
    ];
    return el('div', {
      className: 'verb-desire-section',
      onClick: (e) => e.stopPropagation(),
    }, [
      el('div', { className: 'verb-desire-head' }, [
        el('span', { className: 'verb-desire-title', text: '✨ 희망 표현 (〜たい · ~하고 싶다)' }),
        el('div', { className: 'tag-group' }, [
          el('span', { className: 'verb-desire-formula', text: 'ます 떼고 +たい · い형용사 변화' }),
          verb.isNonVolitional
            ? el('span', { className: 'verb-desire-note', text: '※ 문법 참고용' })
            : null,
        ]),
      ]),
      el(
        'div',
        { className: 'verb-forms-grid is-desire-grid' },
        desireKeys.map((k) => renderVerbFormCell(verb, k, '', '', showKanji, onSpeak))
      ),
      el('div', { className: 'verb-bonus-row' }, [
        el('button', {
          type: 'button',
          className: 'verb-bonus-chip is-desire-neg',
          onClick: (e) => {
            e.stopPropagation();
            onSpeak(verb.forms.tai_past_neg.hiragana, 1.0);
          },
        }, [
          el('span', { className: 'verb-form-usage is-desire-neg', text: '과거 부정 · 반말' }),
          el('span', { className: 'verb-bonus-label', text: '〜たくなかった' }),
          el('span', { className: 'verb-bonus-jp', text: verb.forms.tai_past_neg.hiragana }),
          showKanji && verb.kanji.tai_past_neg !== verb.forms.tai_past_neg.hiragana
            ? el('span', { className: 'verb-form-kanji', text: `(${verb.kanji.tai_past_neg})` })
            : null,
          el('span', { className: 'verb-bonus-reading', text: `${verb.forms.tai_past_neg.reading} · ~하고 싶지 않았어` }),
          el('span', { text: '🔊' }),
        ]),
        el('button', {
          type: 'button',
          className: 'verb-bonus-chip is-desire-neg',
          onClick: (e) => {
            e.stopPropagation();
            onSpeak(verb.forms.tai_past_neg_polite.hiragana, 1.0);
          },
        }, [
          el('span', { className: 'verb-form-usage is-desire-neg', text: '과거 부정 · 존댓말' }),
          el('span', { className: 'verb-bonus-label', text: '〜たくなかった です' }),
          el('span', { className: 'verb-bonus-jp', text: verb.forms.tai_past_neg_polite.hiragana }),
          showKanji && verb.kanji.tai_past_neg_polite !== verb.forms.tai_past_neg_polite.hiragana
            ? el('span', { className: 'verb-form-kanji', text: `(${verb.kanji.tai_past_neg_polite})` })
            : null,
          el('span', { className: 'verb-bonus-reading', text: `${verb.forms.tai_past_neg_polite.reading} · ~하고 싶지 않았어요` }),
          el('span', { text: '🔊' }),
        ]),
      ]),
    ]);
  }

  function renderVerbsView(container, data, handlers) {
    const {
      subTab,
      groupFilter,
      groupCounts,
      filteredVerbs,
      allVerbsCount,
      masteredSet,
      showKanji,
      cardIndex,
      cardFlipped,
      quizType,
      questions,
      quizIndex,
      answered,
      selectedChoice,
      lastCorrect,
      lastUserAnswer,
      inputDraft,
      sessionCorrect,
      sessionComplete,
      verbStats,
    } = data;

    const nodes = [];
    const masteredCount = masteredSet.size;
    const masteryPct = allVerbsCount > 0 ? Math.round((masteredCount / allVerbsCount) * 100) : 0;
    const accuracy = verbStats && verbStats.answered > 0
      ? Math.round((verbStats.correct / verbStats.answered) * 100)
      : 0;

    // 상단 헤더 카드 + 한자 보기 토글
    nodes.push(
      el('div', { className: 'view-header-card' }, [
        el('div', null, [
          el('h2', { className: 'view-title', text: '동사 그룹별·활용형 마스터' }),
          el('p', {
            className: 'view-desc',
            text: `필수 일상 동사 ${allVerbsCount}개 · 마스터 ${masteredCount}개 (${masteryPct}%) · 퀴즈 정답률 ${accuracy}% (${verbStats.correct}/${verbStats.answered})`,
          }),
        ]),
        el('div', { className: 'note-actions' }, [
          el('div', { className: 'vocab-mastery-track', style: 'width: 100px;' }, [
            el('div', { className: 'progress-fill', style: `width: ${masteryPct}%` }),
          ]),
          el('button', {
            type: 'button',
            className: 'verb-kanji-toggle' + (showKanji ? ' is-active' : ''),
            'aria-pressed': showKanji ? 'true' : 'false',
            text: showKanji ? '한자 보기: ON' : '한자 보기: OFF',
            onClick: () => handlers.onToggleKanji(),
          }),
        ]),
      ])
    );

    // 서브 탭 + 그룹 필터
    nodes.push(
      el('div', { className: 'sub-tabs' }, [
        el('button', {
          type: 'button',
          className: 'sub-tab' + (subTab === 'cards' ? ' is-active' : ''),
          text: '🃏 동사 카드',
          onClick: () => handlers.onChangeSubTab('cards'),
        }),
        el('button', {
          type: 'button',
          className: 'sub-tab' + (subTab === 'quiz' ? ' is-active' : ''),
          text: '📝 동사 퀴즈',
          onClick: () => handlers.onChangeSubTab('quiz'),
        }),
        el('button', {
          type: 'button',
          className: 'sub-tab' + (subTab === 'table' ? ' is-active' : ''),
          text: '📋 활용표 한눈에',
          onClick: () => handlers.onChangeSubTab('table'),
        }),
      ])
    );

    const filterDefs = [
      { key: 'all', label: `전체 (${groupCounts.all})` },
      { key: '1', label: `1그룹 (${groupCounts[1]})` },
      { key: '2', label: `2그룹 (${groupCounts[2]})` },
      { key: '3', label: `3그룹 (${groupCounts[3]})` },
      { key: 'exception', label: `헷갈리는 예외 (${groupCounts.exception})` },
    ];
    const filterRow = el('div', { className: 'verb-filter-row' });
    for (const f of filterDefs) {
      filterRow.appendChild(
        el('button', {
          type: 'button',
          className: 'seg-btn' + (groupFilter === f.key ? ' is-active' : '') + (f.key === 'exception' ? ' is-exc-tab' : ''),
          text: f.label,
          onClick: () => handlers.onChangeFilter(f.key),
        })
      );
    }
    nodes.push(filterRow);

    // 한눈에 보는 활용 용법 가이드 바
    nodes.push(
      el('div', { className: 'verb-legend-bar' }, [
        el('span', { className: 'verb-legend-item' }, [el('span', { className: 'verb-form-usage is-dict', text: '기본형' }), document.createTextNode(' 반말·현재 (~하다)')]),
        el('span', { className: 'verb-legend-item' }, [el('span', { className: 'verb-form-usage is-polite', text: '〜ます' }), document.createTextNode(' 존댓말·현재 (+か 질문)')]),
        el('span', { className: 'verb-legend-item' }, [el('span', { className: 'verb-form-usage is-neg', text: '〜ない' }), document.createTextNode(' 반말·부정 (안 ~해)')]),
        el('span', { className: 'verb-legend-item' }, [el('span', { className: 'verb-form-usage is-past', text: '〜た' }), document.createTextNode(' 반말·과거 (~했어)')]),
        el('span', { className: 'verb-legend-item' }, [el('span', { className: 'verb-form-usage is-polite-past', text: '〜ました' }), document.createTextNode(' 존댓말·과거 (~했어요)')]),
        el('span', { className: 'verb-legend-item' }, [el('span', { className: 'verb-form-usage is-te', text: '〜て' }), document.createTextNode(' 부탁·연결 (~해 줘)')]),
        el('span', { className: 'verb-legend-item' }, [el('span', { className: 'verb-form-usage is-desire', text: '〜たい' }), document.createTextNode(' 희망 (~하고 싶다 · 부정 たくない · 과거 たかった · 존댓말 +です · 질문 +ですか)')]),
      ])
    );

    if (filteredVerbs.length === 0) {
      nodes.push(
        el('div', { className: 'empty-state' }, [
          el('div', { className: 'empty-state-icon', text: '📘' }),
          el('h3', { className: 'empty-state-title', text: '표시할 동사가 없어요' }),
        ])
      );
      clearAndAppend(container, nodes);
      return;
    }

    // 1. 동사 카드 (플래시카드) 뷰
    if (subTab === 'cards') {
      const safeIdx = ((cardIndex % filteredVerbs.length) + filteredVerbs.length) % filteredVerbs.length;
      const verb = filteredVerbs[safeIdx];
      const isMastered = masteredSet.has(verb.id);

      const stage = el('div', { className: 'verb-card-stage' }, [
        el('div', { className: 'flashcard-progress', text: `${safeIdx + 1} / ${filteredVerbs.length}` }),
      ]);

      if (!cardFlipped) {
        stage.appendChild(
          el(
            'button',
            {
              type: 'button',
              className: 'verb-card-front',
              onClick: () => handlers.onFlipCard(),
            },
            [
              renderVerbBadge(verb),
              el('div', { className: 'verb-front-meaning', text: verb.meaning }),
              el('span', { className: 'verb-front-hint', text: '카드를 눌러 활용형 · 발음 · 예문 보기' }),
              isMastered ? el('span', { className: 'tag tag-ai', text: '✓ 마스터한 동사' }) : null,
            ]
          )
        );
      } else {
        const back = el('div', {
          className: 'verb-card-back',
          onClick: () => handlers.onFlipCard(),
          title: '클릭하면 앞면으로 접기',
        });

        back.appendChild(
          el('div', { className: 'verb-back-head' }, [
            el('div', { className: 'tag-group' }, [
              renderVerbBadge(verb),
              el('span', { className: 'verb-back-meaning', text: verb.meaning }),
            ]),
            el('button', {
              type: 'button',
              className: 'btn btn-outline btn-sm',
              text: '↺ 앞면으로',
              onClick: (e) => {
                e.stopPropagation();
                handlers.onFlipCard();
              },
            }),
          ])
        );

        back.appendChild(
          el('div', { className: 'verb-forms-grid' }, [
            renderVerbFormCell(verb, 'dict', '기본형', '~하다', showKanji, handlers.onSpeak),
            renderVerbFormCell(verb, 'masu', '〜ます', '해요', showKanji, handlers.onSpeak),
            renderVerbFormCell(verb, 'nai', '〜ない', '안 해요', showKanji, handlers.onSpeak),
            renderVerbFormCell(verb, 'ta', '〜た', '했어요', showKanji, handlers.onSpeak),
          ])
        );

        back.appendChild(renderVerbBonusChips(verb, showKanji, handlers.onSpeak));
        back.appendChild(renderVerbDesireBlock(verb, showKanji, handlers.onSpeak));

        back.appendChild(
          el('div', { className: 'nuance-box', style: 'margin: 12px 0;' }, [
            el('span', { className: 'nuance-title', text: '💡 어미 변화 공식' }),
            document.createTextNode(verb.ruleNote),
          ])
        );

        back.appendChild(
          el('div', {
            className: 'verb-example-box',
            onClick: (e) => e.stopPropagation(),
          }, [
            el('div', { className: 'verb-ex-head' }, [
              el('span', { className: 'verb-ex-tag', text: '카톡·일상 예문' }),
              el('div', { className: 'note-actions' }, [
                el('button', {
                  type: 'button',
                  className: 'btn btn-outline btn-sm',
                  text: '🔊 1.0x',
                  onClick: () => handlers.onSpeak(verb.example.jp_hiragana, 1.0),
                }),
                el('button', {
                  type: 'button',
                  className: 'btn btn-outline btn-sm',
                  text: '🐢 0.7x',
                  onClick: () => handlers.onSpeak(verb.example.jp_hiragana, 0.7),
                }),
              ]),
            ]),
            el('div', { className: 'verb-ex-jp', text: verb.example.jp_hiragana }),
            showKanji && verb.example.jp_kanji
              ? el('div', { className: 'verb-ex-kanji', text: verb.example.jp_kanji })
              : null,
            el('div', { className: 'verb-ex-reading', text: verb.example.reading }),
            el('div', { className: 'verb-ex-kr', text: verb.example.kr_natural }),
          ])
        );

        stage.appendChild(back);
      }

      stage.appendChild(
        el('div', { className: 'flashcard-actions' }, [
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '← 이전',
            onClick: () => handlers.onMoveCard(-1),
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '🔊 기본형 듣기',
            onClick: () => handlers.onSpeak(verb.forms.dict.hiragana, 1.0),
          }),
          el('button', {
            type: 'button',
            className: 'btn btn-outline btn-sm',
            text: '😅 다시 볼래요',
            onClick: () => handlers.onMarkVerb(verb.id, false),
          }),
          el('button', {
            type: 'button',
            className: isMastered ? 'btn btn-matcha btn-sm' : 'btn btn-primary btn-sm',
            text: isMastered ? '✓ 마스터 (다음)' : '✅ 외웠어요',
            onClick: () => handlers.onMarkVerb(verb.id, true),
          }),
        ])
      );
      nodes.push(stage);
      clearAndAppend(container, nodes);
      return;
    }

    // 2. 활용표 한눈에 뷰
    if (subTab === 'table') {
      const tableMode = data.tableMode || 'basic';
      const expandedDesireIds = data.expandedDesireIds || {};
      const countSpan = el('span', { className: 'verb-search-count', text: '' });
      const resultsHost = el('div', { className: 'search-results-host', dataset: { searchHost: 'verb_table' } });
      let lastQuery = null;

      function renderVerbTableResults(rawQuery) {
        const q = String(rawQuery || '').trim().toLowerCase();
        if (q === lastQuery) return;
        lastQuery = q;

        const visibleVerbs = q
          ? filteredVerbs.filter((v) =>
              v.meaning.toLowerCase().includes(q) ||
              v.forms.dict.hiragana.toLowerCase().includes(q) ||
              v.forms.dict.reading.toLowerCase().includes(q)
            )
          : filteredVerbs;

        countSpan.textContent = `${visibleVerbs.length}개`;

        if (visibleVerbs.length === 0) {
          clearAndAppend(
            resultsHost,
            el('div', { className: 'empty-state' }, [
              el('div', { className: 'empty-state-icon', text: '🔍' }),
              el('p', { text: '검색 조건에 맞는 동사가 없어요.' }),
            ])
          );
          return;
        }

        const list = el('div', { className: 'verb-table-list' });
        for (const v of visibleVerbs) {
          const isMastered = masteredSet.has(v.id);
          const isExpanded = Boolean(expandedDesireIds[v.id]);
          const rowChildren = [
            el('div', { className: 'verb-row-head' }, [
              el('div', { className: 'tag-group' }, [
                renderVerbBadge(v),
                el('strong', { className: 'verb-row-meaning', text: v.meaning }),
              ]),
              el('div', { className: 'note-actions' }, [
                el('button', {
                  type: 'button',
                  className: 'btn btn-outline btn-sm',
                  text: '🔊 예문',
                  onClick: () => handlers.onSpeak(v.example.jp_hiragana, 1.0),
                }),
                el('button', {
                  type: 'button',
                  className: isMastered ? 'btn btn-matcha btn-sm' : 'btn btn-outline btn-sm',
                  text: isMastered ? '✓ 외움' : '외웠어요',
                  onClick: () => handlers.onToggleMastered(v.id),
                }),
              ]),
            ]),
          ];

          if (tableMode === 'basic' || tableMode === 'both') {
            rowChildren.push(
              el('div', { className: 'verb-forms-grid is-compact' }, [
                renderVerbFormCell(v, 'dict', '기본형', '', showKanji, handlers.onSpeak),
                renderVerbFormCell(v, 'masu', '〜ます', '', showKanji, handlers.onSpeak),
                renderVerbFormCell(v, 'nai', '〜ない', '', showKanji, handlers.onSpeak),
                renderVerbFormCell(v, 'ta', '〜た', '', showKanji, handlers.onSpeak),
              ])
            );
            rowChildren.push(renderVerbBonusChips(v, showKanji, handlers.onSpeak));
          }

          if (tableMode === 'basic') {
            rowChildren.push(
              el('button', {
                type: 'button',
                className: 'verb-desire-toggle-bar' + (isExpanded ? ' is-open' : ''),
                'aria-expanded': isExpanded ? 'true' : 'false',
                onClick: () => handlers.onToggleRowDesire(v.id),
              }, [
                el('span', { className: 'verb-desire-toggle-preview' }, [
                  el('span', { text: '✨ 희망 (~たい)' }),
                  el('span', { className: 'verb-desire-toggle-jp', text: v.forms.tai.hiragana }),
                  el('span', { className: 'verb-desire-toggle-rd', text: `(${v.forms.tai.reading})` }),
                  el('span', { text: `· 과거 ${v.forms.tai_past.hiragana}` }),
                ]),
                el('span', {
                  className: 'verb-desire-toggle-action',
                  text: isExpanded ? '접기 ▴' : '과거·부정·질문·존대 펼치기 ▾',
                }),
              ])
            );
            if (isExpanded) {
              rowChildren.push(renderVerbDesireBlock(v, showKanji, handlers.onSpeak));
            }
          } else {
            rowChildren.push(renderVerbDesireBlock(v, showKanji, handlers.onSpeak));
          }

          rowChildren.push(
            el('div', { className: 'verb-row-ex' }, [
              el('span', { className: 'verb-row-ex-jp', text: v.example.jp_hiragana }),
              showKanji && v.example.jp_kanji
                ? el('span', { className: 'verb-form-kanji', text: ` (${v.example.jp_kanji})` })
                : null,
              el('span', { className: 'verb-row-ex-kr', text: ` — ${v.example.kr_natural}` }),
            ])
          );

          list.appendChild(
            el('article', { className: 'verb-row-card' + (isMastered ? ' is-mastered' : '') }, rowChildren)
          );
        }
        clearAndAppend(resultsHost, list);
      }

      let verbRafId = 0;
      function scheduleVerbTableResults(val) {
        if (typeof requestAnimationFrame !== 'function') {
          renderVerbTableResults(val);
          return;
        }
        if (verbRafId) cancelAnimationFrame(verbRafId);
        verbRafId = requestAnimationFrame(() => {
          verbRafId = 0;
          renderVerbTableResults(val);
        });
      }

      const handleVerbSearchInput = (e) => {
        const val = e.target.value;
        handlers.onSearch(val);
        scheduleVerbTableResults(val);
      };

      nodes.push(
        el('div', { className: 'verb-table-toolbar' }, [
          el('div', { className: 'verb-search-wrap' }, [
            el('input', {
              type: 'search',
              className: 'text-input verb-search-input',
              placeholder: '동사 뜻, 히라가나, 발음 검색... (예: 먹다, たべる, 타베루)',
              value: data.search || '',
              onInput: handleVerbSearchInput,
              onCompositionEnd: handleVerbSearchInput,
            }),
            countSpan,
          ]),
          el('div', { className: 'verb-table-mode-bar' }, [
            el('button', {
              type: 'button',
              className: 'seg-btn' + (tableMode === 'basic' ? ' is-active' : ''),
              text: '기본 활용',
              onClick: () => handlers.onChangeTableMode('basic'),
            }),
            el('button', {
              type: 'button',
              className: 'seg-btn' + (tableMode === 'desire' ? ' is-active' : ''),
              text: '✨ 희망 표현 (~たい)',
              onClick: () => handlers.onChangeTableMode('desire'),
            }),
            el('button', {
              type: 'button',
              className: 'seg-btn' + (tableMode === 'both' ? ' is-active' : ''),
              text: '전체 함께 보기',
              onClick: () => handlers.onChangeTableMode('both'),
            }),
          ]),
        ])
      );

      renderVerbTableResults(data.search || '');
      nodes.push(resultsHost);
      clearAndAppend(container, nodes);
      return;
    }

    // 3. 동사 퀴즈 뷰 (유형 A: 그룹 / 유형 B: 기본 활용 / 유형 C: 희망 표현)
    const quizTypeDefs = [
      { key: 'group', label: '그룹 맞히기' },
      { key: 'conj_choice', label: '기본 활용 객관식' },
      { key: 'conj_input', label: '기본 활용 입력' },
      { key: 'desire_choice', label: '✨ 희망 객관식' },
      { key: 'desire_input', label: '✨ 희망 입력' },
      { key: 'mix', label: '전체 믹스' },
    ];
    const typeRow = el('div', { className: 'control-row', style: 'margin-bottom: 14px;' });
    const typeGrp = el('div', { className: 'control-group' }, [
      el('span', { className: 'control-label', text: '퀴즈 유형' }),
    ]);
    for (const t of quizTypeDefs) {
      typeGrp.appendChild(
        el('button', {
          type: 'button',
          className: 'seg-btn' + (quizType === t.key ? ' is-active' : ''),
          text: t.label,
          onClick: () => handlers.onChangeQuizType(t.key),
        })
      );
    }
    typeRow.appendChild(typeGrp);
    typeRow.appendChild(
      el('button', {
        type: 'button',
        className: 'btn btn-primary btn-sm',
        text: '↻ 새 동사 세트',
        onClick: () => handlers.onNewQuizSet(),
      })
    );
    nodes.push(typeRow);

    if (sessionComplete) {
      const total = questions.length;
      const rate = total > 0 ? Math.round((sessionCorrect / total) * 100) : 0;
      nodes.push(
        el('div', { className: 'complete-card' }, [
          el('div', { className: 'complete-emoji', text: rate >= 80 ? '🎉' : '💪' }),
          el('h2', { className: 'complete-title', text: '동사 세트 완료!' }),
          el('p', {
            className: 'complete-sub',
            text: rate >= 80 ? '동사 그룹과 활용형이 입에 붙고 있어요!' : '해설과 예문을 한 번 더 떠올리며 도전해 봐요.',
          }),
          el('div', { className: 'complete-stats' }, [
            el('div', { className: 'complete-stat-box' }, [
              el('span', { className: 'complete-stat-num', text: `${sessionCorrect}/${total}` }),
              el('span', { className: 'complete-stat-label', text: '맞힌 문제' }),
            ]),
            el('div', { className: 'complete-stat-box' }, [
              el('span', { className: 'complete-stat-num', text: `${rate}%` }),
              el('span', { className: 'complete-stat-label', text: '세트 정답률' }),
            ]),
          ]),
          el('div', { className: 'complete-actions' }, [
            el('button', {
              type: 'button',
              className: 'btn btn-primary',
              text: '↻ 다음 동사 세트 시작',
              onClick: () => handlers.onNewQuizSet(),
            }),
          ]),
        ])
      );
      clearAndAppend(container, nodes);
      return;
    }

    const q = questions[quizIndex];
    if (!q) {
      nodes.push(
        el('div', { className: 'empty-state' }, [
          el('p', { text: '동사 퀴즈 세트를 생성해 주세요.' }),
          el('button', {
            type: 'button',
            className: 'btn btn-primary btn-sm',
            text: '퀴즈 시작',
            onClick: () => handlers.onNewQuizSet(),
          }),
        ])
      );
      clearAndAppend(container, nodes);
      return;
    }

    const total = questions.length;
    const progressPct = Math.round(((quizIndex + (answered ? 1 : 0)) / total) * 100);
    nodes.push(
      el('div', { className: 'progress-wrap' }, [
        el('div', { className: 'progress-track' }, [
          el('div', { className: 'progress-fill', style: `width: ${progressPct}%` }),
        ]),
        el('span', { className: 'progress-text', text: `${quizIndex + 1} / ${total}` }),
      ])
    );

    const verb = q.verb;
    const card = el('article', { className: 'quiz-card' });
    const typeLabel =
      q.type === 'group'
        ? '유형 A · 그룹 맞히기'
        : q.type === 'conj_choice'
          ? '유형 B · 활용형 선택'
          : q.type === 'conj_input'
            ? '유형 B · 활용형 입력'
            : q.type === 'desire_choice'
              ? '유형 C · 희망형 선택 (~たい)'
              : '유형 C · 희망형 입력 (~たい)';
    card.appendChild(
      el('div', { className: 'card-meta-row' }, [
        el('div', { className: 'tag-group' }, [
          el('span', { className: 'tag tag-mode', text: typeLabel }),
          answered ? renderVerbBadge(verb) : null,
        ]),
        el('button', {
          type: 'button',
          className: 'btn btn-outline btn-sm',
          text: '🔊 듣기',
          onClick: () => handlers.onSpeak(verb.forms.dict.hiragana, 1.0),
        }),
      ])
    );

    const promptArea = el('div', { className: 'question-prompt-area' }, [
      el('p', { className: 'prompt-instruction', text: q.promptLabel }),
      el('p', { className: 'prompt-jp', text: verb.forms.dict.hiragana }),
      showKanji && verb.kanji.dict !== verb.forms.dict.hiragana
        ? el('div', { className: 'verb-form-kanji', style: 'font-size:16px;margin-top:2px;', text: verb.kanji.dict })
        : null,
      el('p', { className: 'prompt-hint', text: `${verb.forms.dict.reading} · ${verb.meaning}` }),
    ]);
    card.appendChild(promptArea);

    if (q.type === 'group' || q.type === 'conj_choice' || q.type === 'desire_choice') {
      const grid = el('div', { className: 'choices-grid' });
      q.choices.forEach((choice, idx) => {
        let cls = 'choice-btn verb-choice-btn';
        if (answered) {
          if (choice.isCorrect) cls += ' is-correct';
          else if (selectedChoice === idx) cls += ' is-wrong';
          else cls += ' is-dim';
        }
        grid.appendChild(
          el(
            'button',
            {
              type: 'button',
              className: cls,
              disabled: answered,
              onClick: () => handlers.onSelectChoice(idx),
            },
            [
              el('span', { className: 'choice-key', text: String(idx + 1) }),
              el('div', { className: 'verb-choice-body' }, [
                el('span', { className: q.type === 'group' ? '' : 'choice-jp', text: choice.hiragana }),
                showKanji && choice.kanji && choice.kanji !== choice.hiragana
                  ? el('span', { className: 'verb-choice-kanji', text: choice.kanji })
                  : null,
                el('span', { className: 'verb-choice-reading', text: choice.reading }),
              ]),
            ]
          )
        );
      });
      card.appendChild(grid);
    } else {
      // 유형 B / C: 직접 입력
      if (!answered) {
        const inp = el('input', {
          type: 'text',
          className: 'text-input',
          placeholder:
            q.type === 'desire_input'
              ? '히라가나 또는 한글 발음 입력 (예: たべたかった / 타베타캇타)'
              : '히라가나 또는 한글 발음으로 입력 (예: たべた / 타베타)',
          value: inputDraft || '',
          onInput: (e) => handlers.onInputDraft(e.target.value),
        });
        card.appendChild(
          el('form', {
            className: 'fallback-form',
            style: 'margin-top: 16px;',
            onSubmit: (e) => {
              e.preventDefault();
              handlers.onSubmitInput(inp.value);
            },
          }, [
            inp,
            el('button', { type: 'submit', className: 'btn btn-primary btn-sm', text: '정답 확인' }),
          ])
        );
      }
    }

    // 정답/오답 직후 상세 피드백 (항상 모든 보기 히라가나·발음·해설 표시!)
    if (answered) {
      const fb = el('div', { className: 'feedback-panel ' + (lastCorrect ? 'is-correct' : 'is-wrong') });
      fb.appendChild(
        el('div', { className: 'feedback-head' }, [
          el('span', { className: 'feedback-verdict', text: lastCorrect ? '✅ 정답이에요!' : '❌ 아쉬워요! 해설을 확인해요' }),
          !lastCorrect && lastUserAnswer
            ? el('span', { className: 'tag tag-situation', text: `내 답: ${lastUserAnswer}` })
            : null,
        ])
      );

      const ansBox = el('div', { className: 'feedback-answer-box' }, [
        el('div', { className: 'feedback-jp-answer', text: q.answerHiragana }),
        el('div', { className: 'feedback-reading', text: q.type === 'group' ? `${verb.forms.dict.hiragana} (${verb.forms.dict.reading})` : q.answerReading }),
        q.type !== 'group'
          ? el('div', { className: 'note-actions', style: 'margin-top: 8px;' }, [
              el('button', {
                type: 'button',
                className: 'tts-btn',
                text: '🔊 1.0x 듣기',
                onClick: () => handlers.onSpeak(q.answerHiragana, 1.0),
              }),
              el('button', {
                type: 'button',
                className: 'tts-btn',
                text: '🐢 0.7x 느리게',
                onClick: () => handlers.onSpeak(q.answerHiragana, 0.7),
              }),
            ])
          : null,
      ]);
      fb.appendChild(ansBox);

      fb.appendChild(
        el('div', { className: 'nuance-box' }, [
          el('span', { className: 'nuance-title', text: '💡 어미 변화·그룹 해설' }),
          document.createTextNode(q.explanation),
        ])
      );

      // 모든 보기 히라가나·발음·설명 항상 표시
      if (Array.isArray(q.choices) && q.choices.length > 0) {
        const rev = el('div', { className: 'verb-options-review' }, [
          el('p', { className: 'breakdown-title', text: '보기 전체 정리 (히라가나 · 발음)' }),
        ]);
        const rGrid = el('div', { className: 'verb-options-grid' });
        for (const c of q.choices) {
          rGrid.appendChild(
            el('div', { className: 'verb-opt-card' + (c.isCorrect ? ' is-correct' : '') }, [
              el('div', { className: 'verb-opt-jp', text: c.hiragana }),
              el('div', { className: 'verb-opt-reading', text: c.reading }),
              c.note ? el('div', { className: 'verb-opt-note', text: c.note }) : null,
            ])
          );
        }
        rev.appendChild(rGrid);
        fb.appendChild(rev);
      }

      // 희망형 퀴즈면 희망 표현 전체표, 그 외엔 4대 기본 활용 미니 정리표
      if (q.type === 'desire_choice' || q.type === 'desire_input') {
        fb.appendChild(renderVerbDesireBlock(verb, showKanji, handlers.onSpeak));
      } else {
        fb.appendChild(
          el('div', { className: 'verb-forms-grid is-compact', style: 'margin-top: 12px;' }, [
            renderVerbFormCell(verb, 'dict', '기본형', '', showKanji, handlers.onSpeak),
            renderVerbFormCell(verb, 'masu', '〜ます', '', showKanji, handlers.onSpeak),
            renderVerbFormCell(verb, 'nai', '〜ない', '', showKanji, handlers.onSpeak),
            renderVerbFormCell(verb, 'ta', '〜た', '', showKanji, handlers.onSpeak),
          ])
        );
      }

      // 예문 박스
      fb.appendChild(
        el('div', { className: 'verb-example-box', style: 'margin-top: 12px;' }, [
          el('div', { className: 'verb-ex-head' }, [
            el('span', { className: 'verb-ex-tag', text: '카톡·일상 예문' }),
            el('button', {
              type: 'button',
              className: 'btn btn-outline btn-sm',
              text: '🔊 듣기',
              onClick: () => handlers.onSpeak(verb.example.jp_hiragana, 1.0),
            }),
          ]),
          el('div', { className: 'verb-ex-jp', text: verb.example.jp_hiragana }),
          showKanji && verb.example.jp_kanji
            ? el('div', { className: 'verb-ex-kanji', text: verb.example.jp_kanji })
            : null,
          el('div', { className: 'verb-ex-reading', text: verb.example.reading }),
          el('div', { className: 'verb-ex-kr', text: verb.example.kr_natural }),
        ])
      );

      const isLast = quizIndex >= questions.length - 1;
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
    clearAndAppend(container, nodes);
  }

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.ui = {
    el,
    renderSummaryBar,
    renderQuizView,
    renderVerbsView,
    renderStudioView,
    renderVocabView,
    renderReviewView,
    renderWrongNotesView,
    renderBookmarksView,
    renderChartView,
    renderSettingsModalBody,
    showToast,
  };
})(typeof window !== 'undefined' ? window : globalThis);
