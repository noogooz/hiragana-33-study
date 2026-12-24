(function (root) {
  'use strict';

  let cachedJaVoice = null;
  let activeSpeaking = false;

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
    if (!isTtsSupported()) return;
    try {
      window.speechSynthesis.cancel();
    } catch (_) {
      // ignore
    }
    activeSpeaking = false;
  }

  function speak(text, rate, onStateChange) {
    if (!isTtsSupported()) {
      if (typeof onStateChange === 'function') onStateChange('unsupported');
      return false;
    }
    const cleanText = String(text || '').replace(/\s+/g, '');
    if (!cleanText) return false;

    try {
      window.speechSynthesis.cancel();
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
      .replace(/[\s、。？！?!・〜～「」'".,\-]/g, '');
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
      const rec = new Ctor();
      rec.lang = 'ja-JP';
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 5;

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
    stopSpeaking,
    isSpeaking: () => activeSpeaking,
    isSpeechRecognitionSupported,
    evaluateSpeechAnswer,
    normalizeForMatch,
    SpeechRecognizer,
  };

  root.KanaApp = root.KanaApp || {};
  root.KanaApp.speech = exported;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof window !== 'undefined' ? window : globalThis);
