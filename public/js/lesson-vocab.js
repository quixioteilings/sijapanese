/* ============================================================================
   SIJapanese - Lesson Reader Kosakata Step (Scoped exclusively to /materi)
   Uses lesson-prefixed storage key & .lesson-vocab-* classes.
   ============================================================================ */

(function () {
  const LESSON_VOCAB_ROMAJI_KEY = 'lesson_vocab_romaji_visible';

  function getLessonVocabRomajiVisible() {
    try {
      const saved = localStorage.getItem(LESSON_VOCAB_ROMAJI_KEY);
      return saved === null ? true : saved === 'true';
    } catch (e) {
      return true;
    }
  }

  function setLessonVocabRomajiVisible(visible) {
    try {
      localStorage.setItem(LESSON_VOCAB_ROMAJI_KEY, visible ? 'true' : 'false');
    } catch (e) {}
  }

  window.toggleLessonVocabRomaji = function () {
    const nextVisible = !getLessonVocabRomajiVisible();
    setLessonVocabRomajiVisible(nextVisible);

    const btn = document.getElementById('lesson-vocab-romaji-switch');
    if (btn) {
      btn.setAttribute('aria-checked', nextVisible ? 'true' : 'false');
    }

    const grid = document.getElementById('lesson-vocab-grid');
    if (grid) {
      grid.classList.toggle('is-romaji-hidden', !nextVisible);
    }
  };

  window.playLessonVocabAudio = function (cardOrBtn, event, audioText) {
    if (event && typeof event.stopPropagation === 'function') {
      event.stopPropagation();
    }

    const card = cardOrBtn && cardOrBtn.closest ? cardOrBtn.closest('.lesson-vocab-card') : null;
    if (card) {
      document.querySelectorAll('.lesson-vocab-card.is-playing').forEach(function (el) {
        el.classList.remove('is-playing');
      });
      card.classList.add('is-playing');
      setTimeout(function () {
        card.classList.remove('is-playing');
      }, 900);
    }

    if (typeof window.speakJapanese === 'function' && audioText) {
      window.speakJapanese(audioText);
    }
  };

  window.renderStepLatihan = function (lesson) {
    const vocabList = (lesson && Array.isArray(lesson.vocabList)) ? lesson.vocabList : [];
    const showRomaji = getLessonVocabRomajiVisible();

    const cardsHtml = vocabList.length > 0
      ? vocabList.map(function (v) {
          const rawJp = v.jp || '';
          const audioRaw = v.audio || (typeof window.stripRubyForAudio === 'function' ? window.stripRubyForAudio(rawJp) : rawJp);
          const safeAudioAttr = typeof window.escapeHtml === 'function' ? window.escapeHtml(audioRaw).replace(/'/g, '&#39;') : audioRaw;
          const jpHtml = typeof window.renderRubyHtml === 'function' ? window.renderRubyHtml(rawJp) : rawJp;
          const romajiHtml = v.romaji ? `<div class="lesson-vocab-romaji">${typeof window.escapeHtml === 'function' ? window.escapeHtml(v.romaji) : v.romaji}</div>` : '';
          const meaningHtml = v.meaning ? `<div class="lesson-vocab-meaning">${typeof window.escapeHtml === 'function' ? window.escapeHtml(v.meaning) : v.meaning}</div>` : '';

          return `
            <div class="lesson-vocab-card" role="button" tabindex="0"
                 onclick="playLessonVocabAudio(this, event, '${safeAudioAttr}')"
                 onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();playLessonVocabAudio(this, event, '${safeAudioAttr}');}">
              <div class="lesson-vocab-body">
                <div class="lesson-vocab-jp">${jpHtml}</div>
                ${romajiHtml}
                ${meaningHtml}
              </div>
              <button type="button" class="lesson-vocab-audio-btn"
                      aria-label="Dengarkan pelafalan ${safeAudioAttr}"
                      onclick="playLessonVocabAudio(this, event, '${safeAudioAttr}')">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                </svg>
                <span>Audio</span>
              </button>
            </div>
          `;
        }).join('')
      : `<div class="lesson-vocab-empty">Belum ada daftar kosakata pada modul ini.</div>`;

    return `
      <div class="step-header-banner">
        <span class="step-label-pill">Langkah • Latihan Kosakata</span>
        <h2 class="step-main-title">Latihan Interaktif Kosakata Modul Ini</h2>
        <p class="step-desc-text">Daftar kosakata modul. Klik kartu atau tombol audio untuk mendengar pelafalan:</p>
      </div>

      <div class="nihongo-study-card lesson-vocab-card-shell">
        <div class="lesson-vocab-toolbar">
          <span class="lesson-vocab-count">${vocabList.length} Kosakata Modul</span>
          <button type="button"
                  id="lesson-vocab-romaji-switch"
                  class="lesson-vocab-switch"
                  role="switch"
                  aria-checked="${showRomaji ? 'true' : 'false'}"
                  onclick="toggleLessonVocabRomaji()"
                  title="Tampilkan atau sembunyikan Romaji">
            <span>Romaji</span>
            <span class="lesson-vocab-switch-track" aria-hidden="true">
              <span class="lesson-vocab-switch-thumb"></span>
            </span>
          </button>
        </div>

        <div class="lesson-vocab-grid ${showRomaji ? '' : 'is-romaji-hidden'}" id="lesson-vocab-grid">
          ${cardsHtml}
        </div>
      </div>
    `;
  };
})();
