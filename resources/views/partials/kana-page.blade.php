@php
  $kanaType = $type; // 'hiragana' | 'katakana'
@endphp
<div id="page-{{ $kanaType }}" class="page active kana-page-wrap">
  <div class="shell-container kana-shell-container">
    <!-- AKSARA HEADER WITH TWO-OPTION SEGMENT (FASE 2) -->
    <header class="kana-hero-header">
      <div class="kana-header-main-row">
        <div class="kana-header-info">
          <h1 class="kana-hero-title">
            <span class="kana-title-text">Aksara</span>
            <span class="kana-title-glyph" lang="ja" aria-hidden="true">{{ $kanaType === 'hiragana' ? 'あ' : 'ア' }}</span>
          </h1>
          <p class="kana-hero-subtitle">Ketuk huruf untuk mendengar suaranya</p>
        </div>
        <div class="kana-header-switch-wrap">
          <x-switch
            id="{{ $kanaType }}-romaji-toggle"
            label="Romaji"
            labelId="{{ $kanaType }}-romaji-label"
            :checked="true"
            onclick="toggleRomajiVisibility('{{ $kanaType }}')"
            title="Sembunyikan/Tampilkan Romaji untuk Hafalan"
          />
        </div>
      </div>

      <!-- SEGMENT DUA PILIHAN: HIRAGANA | KATAKANA (LINK TAUTAN aria-current) -->
      <nav class="aksara-type-segment" aria-label="Pilih jenis aksara">
        <a href="{{ route('aksara.hiragana') }}"
           class="aksara-segment-btn {{ $kanaType === 'hiragana' ? 'active' : '' }}"
           @if($kanaType === 'hiragana') aria-current="page" @endif
           onclick="if(window.recordLastAksaraType) recordLastAksaraType('hiragana')">
          <span>Hiragana</span>
        </a>
        <a href="{{ route('aksara.katakana') }}"
           class="aksara-segment-btn {{ $kanaType === 'katakana' ? 'active' : '' }}"
           @if($kanaType === 'katakana') aria-current="page" @endif
           onclick="if(window.recordLastAksaraType) recordLastAksaraType('katakana')">
          <span>Katakana</span>
        </a>
      </nav>
    </header>

    <!-- STICKY CATEGORY TABS (FASE 1 & 3) -->
    <nav class="kana-cat-tabs-bar" id="{{ $kanaType }}-cat-tabs" aria-label="Kategori Huruf {{ $title }}">
      <button type="button" class="kana-cat-tab active" data-target="sec-{{ $kanaType }}-dasar" onclick="scrollToKanaSection('{{ $kanaType }}', 'dasar')">
        <span>Dasar</span>
      </button>
      <button type="button" class="kana-cat-tab" data-target="sec-{{ $kanaType }}-tenten" onclick="scrollToKanaSection('{{ $kanaType }}', 'tenten')">
        <span>Tenten</span>
      </button>
      <button type="button" class="kana-cat-tab" data-target="sec-{{ $kanaType }}-maru" onclick="scrollToKanaSection('{{ $kanaType }}', 'maru')">
        <span>Maru</span>
      </button>
      <button type="button" class="kana-cat-tab" data-target="sec-{{ $kanaType }}-gabungan" onclick="scrollToKanaSection('{{ $kanaType }}', 'gabungan')">
        <span>Gabungan</span>
      </button>
    </nav>

    <!-- KANA TABLE VIEW (ALL SECTIONS) -->
    <div id="{{ $kanaType }}-learn-mode" class="char-grid-container kana-table-unified">{!! \App\Support\KanaData::renderGridHtml($kanaType) !!}</div>

    <!-- FULLSCREEN QUIZ OVERLAY (FASE 3) -->
    <div id="{{ $kanaType }}-quiz-mode" class="quiz-container kana-quiz-fullscreen hidden" role="region" aria-label="Latihan Kuis {{ $title }}">
      <div class="quiz-card-wrap" id="{{ $kanaType }}-quiz-wrap"></div>
    </div>
  </div>

  <!-- STICKY ACTION BAR ABOVE BOTTOM NAV (FASE 2 & 3) -->
  <aside class="kana-bottom-action-bar" id="{{ $kanaType }}-action-bar" aria-label="Aksi Latihan {{ $title }}">
    <div class="kana-action-summary">
      <span class="kana-action-heading">Latihan</span>
      <span class="kana-action-meta" id="{{ $kanaType }}-action-meta">Dasar · 46 huruf</span>
    </div>
    <sakuga-button id="{{ $kanaType }}-btn-open-sheet" onclick="openKanaPracticeSheet('{{ $kanaType }}')">Mulai Latihan</sakuga-button>
  </aside>

  <!-- PRACTICE CONFIG BOTTOM SHEET MODAL -->
  <dialog id="{{ $kanaType }}-practice-sheet" class="kana-practice-sheet-dialog" aria-labelledby="{{ $kanaType }}-sheet-title">
    <div class="kana-sheet-scrim" onclick="closeKanaPracticeSheet('{{ $kanaType }}')"></div>
    <div class="kana-sheet-panel" role="document">
      <div class="kana-sheet-handle-bar" aria-hidden="true">
        <span class="kana-sheet-handle"></span>
      </div>
      <div class="kana-sheet-header">
        <h2 id="{{ $kanaType }}-sheet-title" class="kana-sheet-title">Atur Latihan</h2>
        <button type="button" class="kana-sheet-close-btn" onclick="closeKanaPracticeSheet('{{ $kanaType }}')" aria-label="Tutup pengaturan latihan">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <div class="kana-sheet-body">
        <!-- 1. Aksara yang dilatih (Multi-select) -->
        <div class="kana-sheet-section">
          <label class="kana-sheet-label">Aksara yang dilatih</label>
          <div class="kana-sheet-chips-group" role="group" aria-label="Pilih kategori aksara">
            <button type="button" class="kana-scope-chip active" data-scope="Dasar" onclick="toggleKanaSheetScope('{{ $kanaType }}', 'Dasar')" aria-pressed="true">
              <span class="chip-check" aria-hidden="true">✓</span>
              <span>Dasar</span>
              <span class="chip-count">46</span>
            </button>
            <button type="button" class="kana-scope-chip" data-scope="Tenten" onclick="toggleKanaSheetScope('{{ $kanaType }}', 'Tenten')" aria-pressed="false">
              <span class="chip-check" aria-hidden="true">✓</span>
              <span>Tenten</span>
              <span class="chip-count">20</span>
            </button>
            <button type="button" class="kana-scope-chip" data-scope="Maru" onclick="toggleKanaSheetScope('{{ $kanaType }}', 'Maru')" aria-pressed="false">
              <span class="chip-check" aria-hidden="true">✓</span>
              <span>Maru</span>
              <span class="chip-count">5</span>
            </button>
            <button type="button" class="kana-scope-chip" data-scope="Gabungan" onclick="toggleKanaSheetScope('{{ $kanaType }}', 'Gabungan')" aria-pressed="false">
              <span class="chip-check" aria-hidden="true">✓</span>
              <span>Gabungan</span>
              <span class="chip-count">33</span>
            </button>
          </div>
          <p class="kana-sheet-error hidden" id="{{ $kanaType }}-scope-error">Pilih minimal satu kategori aksara</p>
        </div>

        <!-- 2. Jenis Soal (Radio Card - HANYA yang didukung mesin kuis) -->
        <div class="kana-sheet-section">
          <label class="kana-sheet-label">Jenis soal</label>
          <div class="kana-qtype-radios" role="radiogroup" aria-label="Pilih format pertanyaan">
            <label class="kana-qtype-card active">
              <input type="radio" name="{{ $kanaType }}_qtype" value="kana-to-romaji" checked class="sr-only" />
              <div class="qtype-card-inner">
                <div class="qtype-icon-badge" aria-hidden="true">
                  <span lang="ja">{{ $glyph }}</span>
                  <span class="qtype-arrow">→</span>
                  <span class="qtype-latin">a</span>
                </div>
                <div class="qtype-info">
                  <span class="qtype-title">Kana → Romaji</span>
                  <span class="qtype-desc">Tebak bacaan romaji dari huruf aksara</span>
                </div>
                <span class="qtype-radio-dot" aria-hidden="true"></span>
              </div>
            </label>
          </div>
        </div>

        <!-- 3. Jumlah Soal (Segmented) -->
        <div class="kana-sheet-section">
          <label class="kana-sheet-label">Jumlah soal</label>
          <div class="kana-count-segments" role="radiogroup" aria-label="Jumlah soal kuis">
            <button type="button" class="kana-count-seg active" data-count="10" onclick="setKanaSheetCount('{{ $kanaType }}', 10)">
              <span>10</span>
            </button>
            <button type="button" class="kana-count-seg" data-count="20" onclick="setKanaSheetCount('{{ $kanaType }}', 20)">
              <span>20</span>
            </button>
            <button type="button" class="kana-count-seg" data-count="all" onclick="setKanaSheetCount('{{ $kanaType }}', 'all')">
              <span>Semua</span>
            </button>
          </div>
        </div>
      </div>

      <div class="kana-sheet-footer">
        <button type="button" class="btn-sheet-submit" id="{{ $kanaType }}-btn-sheet-submit" onclick="submitKanaPracticeSheet('{{ $kanaType }}')">
          Mulai · 10 soal
        </button>
      </div>
    </div>
  </dialog>

  <script>
    (function() {
      function bootKana() {
        var kType = '<?php echo $kanaType; ?>';
        if (typeof renderCharGrid === 'function') {
          renderCharGrid(kType);
        } else {
          document.addEventListener('DOMContentLoaded', bootKana, { once: true });
        }
      }
      bootKana();
    })();
  </script>
</div>
