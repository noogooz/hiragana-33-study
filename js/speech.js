(function (root) {
  'use strict';

  let cachedJaVoice = null;
  let activeSpeaking = false;
  let sequenceToken = 0;

  function pickJapaneseVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === 'ja-jp');
    if (exact) return exact;
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ja')) || null;
  }

  function initVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    cachedJaVoice = pickJapaneseVoice();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        cachedJaVoice = pickJapaneseVoice();
      });
    }
  }

  function isTtsSupported() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  }

  function stopSpeaking() {
    sequenceToken += 1;
    if (!isTtsSupported()) return;
    try {
      window.speechSynthesis.cancel();
    } catch (_) {
      // ignore
    }
    activeSpeaking = false;
  }

  function speakSequence(texts, rate, callbacks) {
    const cb = callbacks || {};
    if (!isTtsSupported()) {
      if (typeof cb.onError === 'function') cb.onError('unsupported');
      return false;
    }
    const list = Array.isArray(texts)
      ? texts.map((t) => String(t || '').replace(/\s+/g, '')).filter(Boolean)
      : [];
    if (list.length === 0) return false;

    stopSpeaking();
    const myToken = sequenceToken;
    const playRate = typeof rate === 'number' ? rate : 1.0;

    function playAt(index) {
      if (myToken !== sequenceToken) return;
      if (index >= list.length) {
        activeSpeaking = false;
        if (typeof cb.onComplete === 'function') cb.onComplete();
        return;
      }
      try {
        const utterance = new SpeechSynthesisUtterance(list[index]);
        utterance.lang = 'ja-JP';
        utterance.rate = playRate;
        utterance.pitch = 1.0;
        if (!cachedJaVoice) cachedJaVoice = pickJapaneseVoice();
        if (cachedJaVoice) utterance.voice = cachedJaVoice;

        utterance.onstart = () => {
          if (myToken !== sequenceToken) return;
          activeSpeaking = true;
          if (typeof cb.onTurnStart === 'function') cb.onTurnStart(index);
        };
        utterance.onend = () => {
          if (myToken !== sequenceToken) return;
          setTimeout(() => playAt(index + 1), 280);
        };
        utterance.onerror = () => {
          if (myToken !== sequenceToken) return;
          activeSpeaking = false;
          if (typeof cb.onError === 'function') cb.onError('error');
        };
        window.speechSynthesis.speak(utterance);
      } catch (_) {
        activeSpeaking = false;
        if (typeof cb.onError === 'function') cb.onError('error');
      }
    }

    playAt(0);
    return true;
  }

  function speak(text, rate, onStateChange) {
    if (!isTtsSupported()) {
      if (typeof onStateChange === 'function') onStateChange('unsupported');
      return false;
    }
    const cleanText = String(text || '').replace(/\s+/g, '');
    if (!cleanText) return false;

    try {
      stopSpeaking();
      if (window.speechSynthesis.paused && typeof window.speechSynthesis.resume === 'function') {
        window.speechSynthesis.resume();
      }
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'ja-JP';
      utterance.rate = typeof rate === 'number' ? rate : 1.0;
      utterance.pitch = 1.0;

      if (!cachedJaVoice) cachedJaVoice = pickJapaneseVoice();
      if (cachedJaVoice) utterance.voice = cachedJaVoice;

      utterance.onstart = () => {
        activeSpeaking = true;
        if (typeof onStateChange === 'function') onStateChange('start');
      };
      utterance.onend = () => {
        activeSpeaking = false;
        if (typeof onStateChange === 'function') onStateChange('end');
      };
      utterance.onerror = () => {
        activeSpeaking = false;
        if (typeof onStateChange === 'function') onStateChange('error');
      };

      window.speechSynthesis.speak(utterance);
      return true;
    } catch (_) {
      activeSpeaking = false;
      if (typeof onStateChange === 'function') onStateChange('error');
      return false;
    }
  }

  function isSpeechRecognitionSupported() {
    if (typeof window === 'undefined') return false;
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function normalizeForMatch(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[\s\u3000、。？！?!・〜～「」'".,\-]/g, '');
  }

  function calcCharOverlapRatio(a, b) {
    if (!a || !b) return 0;
    const freq = new Map();
    for (const ch of a) freq.set(ch, (freq.get(ch) || 0) + 1);
    let matched = 0;
    for (const ch of b) {
      const cnt = freq.get(ch) || 0;
      if (cnt > 0) {
        matched += 1;
        freq.set(ch, cnt - 1);
      }
    }
    return matched / Math.max(a.length, b.length);
  }

  /**
   * 한국어→일본어 직역/말하기 채점.
   * - 완전 일치: 히라가나, 한자 STT 변환, 한글 발음
   * - 근접 오답(isNearMiss): 문자 교집합 비율 65%↑ 또는 길이 3↑ 포함 관계
   */
  function evaluateTranslationAnswer(inputText, item) {
    const base = evaluateSpeechAnswer(inputText, item);
    if (base.isCorrect) {
      return Object.assign({}, base, { isNearMiss: false, reason: '정확하게 일본어로 옮겼어요!' });
    }
    const normalized = normalizeForMatch(inputText);
    if (!normalized || !item) {
      return Object.assign({}, base, { isNearMiss: false });
    }
    const targets = [normalizeForMatch(item.jpCompact || item.jp), normalizeForMatch(item.readingKo)];
    if (Array.isArray(item.acceptedTranscripts)) {
      for (const alt of item.acceptedTranscripts) targets.push(normalizeForMatch(alt));
    }
    let near = false;
    for (const tgt of targets) {
      if (!tgt) continue;
      if (calcCharOverlapRatio(normalized, tgt) >= 0.65) {
        near = true;
        break;
      }
      if (Math.min(normalized.length, tgt.length) >= 3 && (tgt.includes(normalized) || normalized.includes(tgt))) {
        near = true;
        break;
      }
    }
    return {
      isCorrect: false,
      isNearMiss: near,
      matchedTarget: item.jp,
      reason: near
        ? '거의 맞았어요! 조사(は/へ/に)나 어미(です/か)를 확인해 봐요.'
        : '조금 다르게 입력되었어요. 아래 직역 어순 풀이를 확인해 봐요.',
    };
  }

  /**
   * 음성 인식 결과(또는 직접 입력 폴백)가 정답과 일치하는지 판정한다.
   * - 히라가나 표기(jpCompact)
   * - STT가 한자 변환한 허용 표기(acceptedTranscripts)
   * - 직접 입력 폴백 편의를 위한 한글 발음(readingKo)
   */
  function evaluateSpeechAnswer(inputText, item) {
    const normalized = normalizeForMatch(inputText);
    if (!normalized || !item) {
      return { isCorrect: false, matchedTarget: '', reason: '입력이 비어 있어요.' };
    }

    const candidates = [
      { value: item.jpCompact, label: item.jp },
      { value: item.jp, label: item.jp },
      { value: item.readingKo, label: item.readingKo },
    ];
    if (Array.isArray(item.acceptedTranscripts)) {
      for (const alt of item.acceptedTranscripts) {
        candidates.push({ value: alt, label: alt });
      }
    }

    for (const c of candidates) {
      if (normalizeForMatch(c.value) === normalized) {
        return { isCorrect: true, matchedTarget: c.label, reason: '정확하게 발음/입력했어요!' };
      }
    }

    return { isCorrect: false, matchedTarget: item.jp, reason: '조금 다르게 인식되었어요.' };
  }

  class SpeechRecognizer {
    constructor(callbacks) {
      this.callbacks = callbacks || {};
      this.recognition = null;
      this.listening = false;
    }

    isSupported() {
      return isSpeechRecognitionSupported();
    }

    start() {
      if (!this.isSupported()) {
        if (this.callbacks.onFallback) {
          this.callbacks.onFallback('이 브라우저는 음성 인식을 지원하지 않아요. 아래 직접 입력창을 이용해 주세요.');
        }
        return false;
      }

      stopSpeaking();
      this.stop();

      const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
      let rec = null;
      try {
        rec = new Ctor();
        rec.lang = 'ja-JP';
        rec.interimResults = true;
        rec.continuous = false;
        rec.maxAlternatives = 5;
      } catch (_) {
        if (this.callbacks.onFallback) {
          this.callbacks.onFallback('이 환경에서는 음성 인식을 초기화할 수 없어요. 아래 직접 입력창을 이용해 주세요.');
        }
        return false;
      }

      let finalTranscript = '';
      let alternatives = [];

      rec.onstart = () => {
        this.listening = true;
        if (this.callbacks.onStart) this.callbacks.onStart();
      };

      rec.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) {
            finalTranscript = res[0].transcript;
            alternatives = [];
            for (let j = 0; j < res.length; j++) {
              alternatives.push(res[j].transcript);
            }
          } else {
            interim += res[0].transcript;
          }
        }
        if (this.callbacks.onInterim) {
          this.callbacks.onInterim(finalTranscript || interim);
        }
        if (finalTranscript && this.callbacks.onResult) {
          this.callbacks.onResult(finalTranscript, alternatives);
        }
      };

      rec.onerror = (event) => {
        this.listening = false;
        const code = event && event.error ? event.error : 'unknown';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          if (this.callbacks.onFallback) {
            this.callbacks.onFallback('마이크 권한이 거부되었어요. 아래 직접 입력창으로 바로 답할 수 있어요.');
          }
        } else if (code === 'no-speech') {
          if (this.callbacks.onError) {
            this.callbacks.onError('음성이 들리지 않았어요. 다시 눌러 말씀해 주세요.');
          }
        } else if (code === 'network' || code === 'audio-capture') {
          if (this.callbacks.onFallback) {
            this.callbacks.onFallback('마이크를 사용할 수 없어요. 아래 직접 입력창으로 연습해 주세요.');
          }
        } else if (code !== 'aborted') {
          if (this.callbacks.onError) {
            this.callbacks.onError('음성 인식에 실패했어요. 다시 시도하거나 직접 입력해 주세요.');
          }
        }
      };

      rec.onend = () => {
        this.listening = false;
        this.recognition = null;
        if (this.callbacks.onEnd) this.callbacks.onEnd();
      };

      this.recognition = rec;
      try {
        rec.start();
        return true;
      } catch (_) {
        this.listening = false;
        this.recognition = null;
        if (this.callbacks.onFallback) {
          this.callbacks.onFallback('마이크를 시작할 수 없어요. 아래 직접 입력창을 이용해 주세요.');
        }
        return false;
      }
    }

    stop() {
      if (this.recognition) {
        try {
          this.recognition.abort();
        } catch (_) {
          // ignore
        }
        this.recognition = null;
      }
      this.listening = false;
    }
  }

  initVoices();

  const exported = {
    isTtsSupported,
    speak,
    speakSequence,
    stopSpeaking,
    isSpeaking: () => activeSpeaking,
    isSpeechRecognitionSupported,
    evaluateSpeechAnswer,
    evaluateTranslationAnswer,
    normalizeForMatch,
    SpeechRecognizer,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.speech = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
