@extends('layouts.app')

@section('title', 'Kosakata - SIJapanese')

@section('content')
    <!-- VOCABULARY PAGE -->
    <div id="page-vocabulary" class="page active vocab-page-wrap">
      <div class="shell-container vocab-shell-container">
        <!-- 1. HEADER (KOSAKATA + ことば + ROMAJI TOGGLE) -->
        <header class="vocab-hero-header">
          <div class="vocab-header-main-row">
            <div class="vocab-header-info">
              <h1 class="vocab-hero-title">
                <span class="vocab-title-text">Kosakata</span>
                <span class="vocab-title-glyph" lang="ja" aria-hidden="true">ことば</span>
              </h1>
              <p class="vocab-hero-subtitle" id="vocab-hero-subtitle">206 kata · ketuk untuk detail</p>
            </div>
            <div class="vocab-header-switch-wrap">
              <x-switch
                id="vocab-romaji-toggle"
                label="Romaji"
                labelId="vocab-romaji-label"
                :checked="true"
                onclick="toggleVocabRomajiVisibility()"
                title="Sembunyikan/Tampilkan Romaji"
              />
            </div>
          </div>
        </header>

        <!-- 2. SEARCH BAR WITH EMBEDDED SEARCH ICON & CLEAR BUTTON -->
        <div class="vocab-search-row">
          <div class="vocab-search-field">
            <svg viewBox="0 0 24 24" class="vocab-search-icon" aria-hidden="true">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/>
              <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <input type="text"
                   id="vocab-search-input"
                   class="vocab-search-input-compact"
                   placeholder="Cari kanji, hiragana, romaji, atau arti..."
                   aria-label="Cari kosakata"
                   oninput="handleVocabSearch(this.value)" />
            <button type="button"
                    class="vocab-search-clear-btn-compact hidden"
                    id="vocab-search-clear-btn"
                    onclick="clearVocabSearch()"
                    aria-label="Hapus kata kunci pencarian">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- 3. STICKY CATEGORY TABS (HORIZONTAL SCROLL + SNAP) -->
        <nav class="vocab-cat-tabs-bar" id="vocab-cat-tabs-bar" aria-label="Kategori Kosakata">
          <!-- Rendered dynamically by renderVocabCategoriesBar() -->
        </nav>

        <!-- 4. INFO ROW (CATEGORY META & HIDE MASTERED SWITCH) -->
        <div class="vocab-info-row">
          <div class="vocab-info-meta" id="vocab-info-meta">
            Semua Kosakata · 206 kata
          </div>
          <div class="vocab-hide-mastered-wrap">
            <label class="vocab-toggle-label" for="vocab-hide-mastered-toggle">Sembunyikan dikuasai</label>
            <x-switch
              id="vocab-hide-mastered-toggle"
              label=""
              labelId="vocab-hide-mastered-label"
              :checked="false"
              onclick="toggleVocabHideMastered()"
              title="Sembunyikan kosakata yang sudah dikuasai"
            />
          </div>
        </div>

        <!-- 5. COMPACT VOCABULARY LIST CONTAINER -->
        <main class="vocab-list-container" id="vocab-list-container">
          <!-- Rendered dynamically (DocumentFragment) -->
        </main>

        <!-- EMPTY STATE -->
        <div class="vocab-empty-state hidden" id="vocab-empty-state">
          <div class="empty-state-card">
            <h2 class="empty-state-title">Tidak ada kata yang cocok</h2>
            <p class="empty-state-desc" id="vocab-empty-desc">Coba gunakan kata kunci pencarian lain atau pilih kategori lain.</p>
            <button type="button" class="btn-clear-search-action" onclick="clearVocabSearch()">
              Hapus pencarian
            </button>
          </div>
        </div>
      </div>

      <!-- STICKY ACTION BAR ABOVE BOTTOM NAV (FASE 3) -->
      <aside class="vocab-bottom-action-bar" id="vocab-action-bar" aria-label="Aksi Latihan Kosakata">
        <div class="vocab-action-summary">
          <span class="vocab-action-heading">Latihan</span>
          <span class="vocab-action-meta" id="vocab-action-meta">Semua · 206 kata</span>
        </div>
        <sakuga-button id="vocab-btn-open-practice" onclick="openVocabPracticeSheet()">Mulai Latihan</sakuga-button>
      </aside>

      <!-- DETAIL KATA BOTTOM SHEET DIALOG (FASE 2) -->
      <dialog id="vocab-detail-sheet" class="vocab-sheet-dialog" aria-labelledby="vocab-sheet-word-title">
        <div class="vocab-sheet-scrim" onclick="closeVocabDetailSheet()"></div>
        <div class="vocab-sheet-panel" role="document">
          <div class="vocab-sheet-handle-bar" aria-hidden="true">
            <span class="vocab-sheet-handle"></span>
          </div>
          <div class="vocab-sheet-header">
            <span class="vocab-sheet-meta-tag" id="vocab-sheet-meta-tag">Kategori · N5</span>
            <button type="button" class="vocab-sheet-close-btn" onclick="closeVocabDetailSheet()" aria-label="Tutup detail kata">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <div class="vocab-sheet-body">
            <div class="vocab-sheet-word-zone">
              <h2 id="vocab-sheet-word-title" class="vocab-sheet-jp" lang="ja">日本語</h2>
              <div class="vocab-sheet-romaji" id="vocab-sheet-romaji">nihongo</div>
              <div class="vocab-sheet-id" id="vocab-sheet-id">Bahasa Jepang</div>
            </div>

            <div class="vocab-sheet-example-box" id="vocab-sheet-example-box">
              <span class="example-box-label">Contoh Kalimat:</span>
              <div class="example-box-jp" id="vocab-sheet-example-jp" lang="ja"></div>
              <div class="example-box-id" id="vocab-sheet-example-id"></div>
            </div>

            <div class="vocab-sheet-action-row">
              <button type="button" class="btn-sheet-audio" id="vocab-sheet-audio-btn" onclick="playCurrentSheetAudio()">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                </svg>
                <span>Dengar Audio</span>
              </button>
              <button type="button" class="btn-sheet-master" id="vocab-sheet-master-btn" onclick="toggleCurrentSheetMastered()">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="check-icon" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span id="vocab-sheet-master-text">Tandai Sudah Dikuasai</span>
              </button>
            </div>
          </div>

          <div class="vocab-sheet-footer">
            <button type="button" class="vocab-sheet-nav-btn" id="vocab-sheet-prev-btn" onclick="navVocabDetail(-1)" aria-label="Kata sebelumnya">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <span class="vocab-sheet-nav-counter" id="vocab-sheet-nav-counter">1 dari 18</span>
            <button type="button" class="vocab-sheet-nav-btn" id="vocab-sheet-next-btn" onclick="navVocabDetail(1)" aria-label="Kata berikutnya">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
        </div>
      </dialog>

      <!-- ATUR LATIHAN BOTTOM SHEET DIALOG (FASE 3) -->
      <dialog id="vocab-practice-sheet" class="vocab-practice-sheet-dialog" aria-labelledby="vocab-practice-sheet-title">
        <div class="vocab-sheet-scrim" onclick="closeVocabPracticeSheet()"></div>
        <div class="vocab-sheet-panel" role="document">
          <div class="vocab-sheet-handle-bar" aria-hidden="true">
            <span class="vocab-sheet-handle"></span>
          </div>
          <div class="vocab-sheet-header">
            <h2 id="vocab-practice-sheet-title" class="vocab-sheet-title">Atur Latihan Kosakata</h2>
            <button type="button" class="vocab-sheet-close-btn" onclick="closeVocabPracticeSheet()" aria-label="Tutup pengaturan latihan">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <div class="vocab-sheet-body">
            <!-- 1. Mode Latihan (Flashcard / Kuis) -->
            <div class="vocab-sheet-section">
              <label class="vocab-sheet-label">Mode Latihan</label>
              <div class="vocab-practice-mode-grid" role="radiogroup" aria-label="Pilih mode latihan">
                <label class="vocab-mode-card active" id="card-mode-flashcard">
                  <input type="radio" name="practice_mode" value="flashcard" checked class="sr-only" onchange="setPracticeMode('flashcard')" />
                  <div class="mode-card-inner">
                    <div class="mode-card-badge">
                      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
                    </div>
                    <div class="mode-card-info">
                      <span class="mode-card-title">Flashcard</span>
                      <span class="mode-card-desc">Latihan kartu bolak-balik & audio</span>
                    </div>
                  </div>
                </label>

                <label class="vocab-mode-card" id="card-mode-quiz">
                  <input type="radio" name="practice_mode" value="quiz" class="sr-only" onchange="setPracticeMode('quiz')" />
                  <div class="mode-card-inner">
                    <div class="mode-card-badge">
                      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                    </div>
                    <div class="mode-card-info">
                      <span class="mode-card-title">Kuis Evaluasi</span>
                      <span class="mode-card-desc">Tes pilihan ganda & nilai resmi</span>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <!-- 2. Kata yang dilatih -->
            <div class="vocab-sheet-section">
              <label class="vocab-sheet-label">Kata yang dilatih</label>
              <div class="vocab-scope-segments" role="radiogroup" aria-label="Cakupan kata latihan">
                <button type="button" class="vocab-scope-seg active" id="btn-scope-current" onclick="setPracticeScope('current')">
                  <span id="scope-current-label">Kategori Ini</span>
                </button>
                <button type="button" class="vocab-scope-seg" id="btn-scope-all" onclick="setPracticeScope('all')">
                  <span>Semua Kata</span>
                </button>
                <button type="button" class="vocab-scope-seg" id="btn-scope-unmastered" onclick="setPracticeScope('unmastered')">
                  <span>Belum Hafal</span>
                </button>
              </div>
            </div>

            <!-- 3. Jumlah Soal / Kartu (DIDUKUNG MESIN: 10, 15, 30, all) -->
            <div class="vocab-sheet-section">
              <label class="vocab-sheet-label">Jumlah</label>
              <div class="vocab-count-segments" role="radiogroup" aria-label="Jumlah soal latihan">
                <button type="button" class="vocab-count-seg" data-count="10" onclick="setPracticeBatch('10')">
                  <span>10</span>
                </button>
                <button type="button" class="vocab-count-seg active" data-count="15" onclick="setPracticeBatch('15')">
                  <span>15</span>
                </button>
                <button type="button" class="vocab-count-seg" data-count="30" onclick="setPracticeBatch('30')">
                  <span>30</span>
                </button>
                <button type="button" class="vocab-count-seg" data-count="all" onclick="setPracticeBatch('all')">
                  <span>Semua</span>
                </button>
              </div>
            </div>
          </div>

          <div class="vocab-sheet-footer">
            <button type="button" class="btn-sheet-submit" id="vocab-btn-practice-submit" onclick="submitVocabPracticeSheet()">
              Mulai · 15 kata
            </button>
          </div>
        </div>
      </dialog>

      <!-- FULLSCREEN FLASHCARD OVERLAY (FASE 3) -->
      <div id="vocab-view-flashcard" class="vocab-mode-view hidden vocab-fullscreen-exercise" role="region" aria-label="Flashcard Layar Penuh">
        <div class="exercise-fullscreen-layout">
          <!-- Top Bar -->
          <div class="exercise-top-bar">
            <button type="button" class="btn-exercise-exit" onclick="confirmExitVocabExercise('flashcard')" aria-label="Keluar latihan">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
            <div class="exercise-progress-wrap">
              <div class="exercise-progress-track">
                <div class="exercise-progress-fill" id="flashcard-progress-fill" style="width: 0%;"></div>
              </div>
              <span class="exercise-progress-text" id="flashcard-counter-text">1 / 15</span>
            </div>
          </div>

          <!-- Flashcard Container -->
          <div class="flashcard-interactive-card" id="flashcard-card" onclick="flipFlashcard()">
            <div class="flashcard-face flashcard-front">
              <span class="flashcard-hint-badge" id="flashcard-round-badge">Putaran 1</span>
              <div class="flashcard-main-jp" id="flashcard-front-jp" lang="ja">日本語</div>
              <p class="flashcard-tap-hint">Ketuk untuk membalik</p>
            </div>
            <div class="flashcard-face flashcard-back">
              <div class="flashcard-reading" id="flashcard-back-reading">nihongo</div>
              <div class="flashcard-meaning" id="flashcard-back-meaning">Bahasa Jepang</div>
              <div class="flashcard-example" id="flashcard-back-example"></div>
            </div>
          </div>

          <!-- Thumb Zone Action Buttons -->
          <div class="flashcard-thumb-actions">
            <button type="button" class="btn-flash-action btn-flash-sound" onclick="playCurrentFlashcardAudio(event)" aria-label="Putar audio">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              </svg>
              <span>Dengar</span>
            </button>
            <button type="button" class="btn-flash-action btn-flash-review" onclick="markFlashcardReview(event)">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              <span>Ulangi Lagi</span>
            </button>
            <button type="button" class="btn-flash-action btn-flash-master" onclick="markFlashcardMastered(event)">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
              <span>Hafal</span>
            </button>
          </div>
        </div>

        <!-- Flashcard Checkpoint / Selesai -->
        <div id="flash-checkpoint-modal" class="exercise-result-overlay hidden">
          <div class="quiz-result-card-v2">
            <span class="quiz-result-badge-status status-pass">PUTARAN SELESAI</span>
            <h2 class="quiz-result-heading" id="flash-checkpoint-title">Hasil Sesi Flashcard</h2>
            <div class="quiz-result-score-circle">
              <span class="score-number" id="flash-checkpoint-mastered-count">0</span>
              <span class="score-total">Hafal</span>
            </div>
            <div class="quiz-result-meta-row">
              <span id="flash-checkpoint-unmastered-count">0 perlu diulang</span>
            </div>
            <div class="quiz-result-actions-v2">
              <button type="button" class="btn-quiz-retry" id="btn-flash-next-round" onclick="continueToNextFlashcardRound()">
                Lanjut Putaran Berikutnya
              </button>
              <button type="button" class="btn-quiz-back-table" onclick="exitVocabFullscreenExercise('flashcard')">
                Kembali ke Kosakata
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- FULLSCREEN QUIZ OVERLAY (FASE 3) -->
      <div id="vocab-view-quiz" class="vocab-mode-view hidden vocab-fullscreen-exercise" role="region" aria-label="Kuis Kosakata Layar Penuh">
        <div class="exercise-fullscreen-layout" id="vocab-quiz-play">
          <!-- Top Bar -->
          <div class="exercise-top-bar">
            <button type="button" class="btn-exercise-exit" onclick="confirmExitVocabExercise('quiz')" aria-label="Keluar kuis">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
            <div class="exercise-progress-wrap">
              <div class="exercise-progress-track">
                <div class="exercise-progress-fill" id="vocab-quiz-progress-fill" style="width: 10%;"></div>
              </div>
              <span class="exercise-progress-text" id="vocab-quiz-step-text">1 / 15</span>
            </div>
          </div>

          <!-- Prompt Zone -->
          <div class="quiz-prompt-zone">
            <span class="quiz-prompt-type-badge" id="vocab-q-type-badge">Tebak Arti Kata</span>
            <div class="quiz-prompt-char vocab-prompt-jp" id="vocab-q-main-jp" lang="ja">先生</div>
            <div class="quiz-prompt-romaji" id="vocab-q-sub-reading">sensei</div>
            <button type="button" class="btn-quiz-sound" id="btn-quiz-audio" onclick="playQuizTargetAudio()" aria-label="Dengar audio pelafalan">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
              </svg>
            </button>
            <p class="quiz-prompt-instruction" id="vocab-q-prompt">Pilih arti yang tepat:</p>
          </div>

          <!-- Answers Zone (Thumb Zone) -->
          <div class="quiz-answers-zone">
            <div class="quiz-options-grid" id="vocab-quiz-options-container"></div>
            <div class="quiz-feedback-bar hidden" id="vocab-quiz-feedback-box"></div>
          </div>
        </div>

        <!-- Quiz Result Screen -->
        <div id="vocab-quiz-result" class="exercise-result-overlay hidden">
          <div class="quiz-fullscreen-layout result-layout">
            <div class="quiz-result-card-v2">
              <span class="quiz-result-badge-status status-pass" id="vocab-result-status-text">LULUS EVALUASI</span>
              <h2 class="quiz-result-heading" id="vocab-result-heading">Kuis Selesai!</h2>
              <div class="quiz-result-score-circle">
                <span class="score-number" id="vocab-result-score-val">100</span>
                <span class="score-total">/ 100</span>
              </div>
              <div class="quiz-result-meta-row">
                <span id="vocab-result-points-val">Grade A</span>
                <span>·</span>
                <span id="vocab-result-correct-count">15 benar</span>
              </div>

              <div class="quiz-missed-box hidden" id="vocab-quiz-missed-box">
                <h3 class="quiz-missed-title">Kata yang perlu diulang:</h3>
                <div class="quiz-missed-grid" id="vocab-quiz-missed-grid"></div>
              </div>

              <div class="quiz-result-actions-v2">
                <button type="button" class="btn-quiz-retry" onclick="retryCurrentVocabQuiz()">
                  Ulangi Kuis
                </button>
                <button type="button" class="btn-quiz-back-table" onclick="exitVocabFullscreenExercise('quiz')">
                  Kembali ke Kosakata
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
@push('scripts')
<script>
  (function() {
    function bootVocab() {
      if (typeof initVocabularySystem === 'function') {
        initVocabularySystem();
      } else {
        setTimeout(bootVocab, 20);
      }
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootVocab);
    } else {
      bootVocab();
    }
  })();
</script>
@endpush
@endsection
