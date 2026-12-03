@extends('layouts.app')

@section('title', 'Sky Atk Defense — SIJapanese')

@section('content')
<div id="page-monster" class="page active">
  <div class="shell-container">
    <header class="shell-page-header">
      <div class="shell-page-header-row">
        <div class="shell-page-header-main">
          <a href="{{ route('games') }}" class="shell-back-btn" aria-label="Kembali ke Mini Games" title="Kembali ke Mini Games">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          </a>
          <div class="shell-page-title-block">
            <div class="shell-page-title-line">
              <h1 class="shell-page-title">Sky Atk Defense</h1>
              <span class="shell-page-glyph" lang="ja" aria-hidden="true">防</span>
            </div>
            <p class="shell-page-subtitle">Ketik pelafalan romaji aksara pada siluman tanpa petunjuk romaji sebelum mencapai gerbang.</p>
          </div>
        </div>
        <div class="monster-header-controls">
          <button type="button" class="btn-icon" id="ms-sound-btn" onclick="toggleMonsterSound()" title="Aktif/Nonaktifkan Efek Suara">
            <svg viewBox="0 0 24 24" class="svg-icon-mini" id="ms-sound-icon"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
            <span id="ms-sound-text">Suara: ON</span>
          </button>
        </div>
      </div>
    </header>

  <div class="monster-arena-wrapper">
    <!-- LOBBY / SETTINGS SCREEN -->
    <div id="ms-lobby" class="ms-lobby-card">
      
      <div class="ms-lobby-hero">
        <div class="ms-lobby-mascot-art">
          <svg class="lobby-banner-svg" viewBox="0 0 140 100">
            <circle cx="70" cy="50" r="42" fill="#C6533E" opacity="0.12"/>
            <!-- Crossed Katanas -->
            <line x1="25" y1="25" x2="115" y2="75" stroke="#C6533E" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="25" y1="75" x2="115" y2="25" stroke="#8C3F33" stroke-width="3.5" stroke-linecap="round"/>
            <!-- Center Shield Crest -->
            <polygon points="70,28 88,43 82,73 70,82 58,73 52,43" fill="#2D2520" stroke="#C98A2C" stroke-width="2"/>
            <text x="70" y="60" text-anchor="middle" fill="#FAF6F0" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="14">討</text>
          </svg>
        </div>
        <h2>Sky Atk Defense</h2>
        <p>Ketik pelafalan romaji aksara pada siluman sebelum melewati garis batas pertahanan.</p>
      </div>

      <div class="ms-settings-grid">
        <div class="ms-setting-group">
          <label>Pilihan Aksara Latihan:</label>
          <div class="ms-pill-selector ms-mode-selector">
            <button class="ms-pill active" data-mode="hiragana" onclick="setMonsterMode('hiragana')" title="Hiragana (ひらがな)">
              <span class="ms-pill-badge">あ</span>
              <span>Hiragana</span>
            </button>
            <button class="ms-pill" data-mode="katakana" onclick="setMonsterMode('katakana')" title="Katakana (カタカナ)">
              <span class="ms-pill-badge">ア</span>
              <span>Katakana</span>
            </button>
            <button class="ms-pill" data-mode="kanji-n5" onclick="setMonsterMode('kanji-n5')" title="Kanji N5 Dasar">
              <span class="ms-pill-badge">漢</span>
              <span>Kanji N5</span>
            </button>
            <button class="ms-pill" data-mode="mix" onclick="setMonsterMode('mix')" title="Campuran (Kana)">
              <span class="ms-pill-badge">混</span>
              <span>Campuran</span>
            </button>
            <button class="ms-pill" data-mode="words" onclick="setMonsterMode('words')" title="Kosakata Pendek">
              <span class="ms-pill-badge">語</span>
              <span>Kosakata</span>
            </button>
          </div>
        </div>

        <div class="ms-setting-group">
          <label for="ms-speed-radio">Kecepatan Jatuh Monster:</label>
          <sakuga-radio id="ms-speed-radio" class="ms-speed-sakuga" label="Kecepatan Jatuh Monster" value="normal">
            <option value="slow">Santai (Pemula)</option>
            <option value="normal" selected>Sedang (Standar)</option>
            <option value="fast">Kilat (Tantangan)</option>
          </sakuga-radio>
        </div>
      </div>

      <div class="ms-lobby-stats">
        <div class="ms-stat-box">
          <span class="ms-stat-title">Skor Tertinggi</span>
          <span class="ms-stat-val" id="ms-high-score">0</span>
        </div>
        <div class="ms-stat-box">
          <span class="ms-stat-title">Monster Ditebas</span>
          <span class="ms-stat-val" id="ms-total-kills">0</span>
        </div>
        <div class="ms-stat-box">
          <span class="ms-stat-title">Kombo Maksimum</span>
          <span class="ms-stat-val" id="ms-max-combo">0x</span>
        </div>
      </div>

      <div style="display:flex;justify-content:center;margin-top:6px;">
        <sakuga-button id="ms-start-btn" onclick="startMonsterGame()">Mulai Pertarungan!</sakuga-button>
      </div>
    </div>

    <!-- BATTLE SCREEN -->
    <div id="ms-battle" class="ms-battle-card hidden">
      <!-- TOP HUD -->
      <div class="ms-hud">
        <button class="btn-game-back" onclick="exitMonsterGame()" style="padding:0.35rem 0.85rem; font-size:0.8rem; background:rgba(15,23,42,0.7); color:#F8FAFC; border-color:#475569;" title="Kembali ke Menu Game">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
          <span>Keluar</span>
        </button>
        <div class="ms-hud-lives" id="ms-lives">
          <!-- Dynamically rendered SVG hearts -->
        </div>
        <div class="ms-hud-info">
          <div class="ms-hud-item"><span class="label">Wave:</span> <strong id="ms-wave-display">1</strong></div>
          <div class="ms-hud-item"><span class="label">Skor:</span> <strong id="ms-score-display">0</strong></div>
          <div class="ms-hud-item"><span class="label">Kombo:</span> <strong id="ms-combo-display" class="combo-text">0x</strong></div>
        </div>
        <button class="btn-pause" id="ms-pause-btn" onclick="toggleMonsterPause()" title="Jeda Pertarungan">
          <svg viewBox="0 0 24 24" class="svg-icon-mini" id="ms-pause-icon"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
        </button>
      </div>

      <!-- BATTLE ARENA (TOP-DOWN SERBUAN LANGIT) -->
      <div class="ms-arena" id="ms-arena">
        <div class="ms-arena-bg">
          <!-- Sky Moon & Stars at top -->
          <div class="ms-bg-stars"></div>
          <div class="ms-bg-moon-art">
            <svg viewBox="0 0 60 60" class="arena-moon-svg">
              <circle cx="30" cy="30" r="24" fill="#FEF08A"/>
              <circle cx="25" cy="24" r="4" fill="#FDE047" opacity="0.4"/>
              <circle cx="37" cy="34" r="5" fill="#FDE047" opacity="0.3"/>
            </svg>
          </div>

          <!-- Village Roofs / Torii Gate at Bottom -->
          <div class="ms-bg-village-silhouette">
            <svg viewBox="0 0 800 120" preserveAspectRatio="none" class="village-roofs-svg">
              <!-- Torii gate center left -->
              <path d="M220 50Q260 44 300 50" stroke="#DC2626" stroke-width="4" stroke-linecap="round" fill="none"/>
              <line x1="228" y1="58" x2="292" y2="58" stroke="#DC2626" stroke-width="3"/>
              <line x1="236" y1="50" x2="236" y2="120" stroke="#991B1B" stroke-width="4"/>
              <line x1="284" y1="50" x2="284" y2="120" stroke="#991B1B" stroke-width="4"/>
              <!-- Traditional Pagoda Roof Curves -->
              <path d="M0 120L0 90Q50 78 100 86L100 120" fill="#0B0F19"/>
              <path d="M90 120L90 80Q150 68 210 76L210 120" fill="#090D16"/>
              <path d="M310 120L310 75Q370 65 430 74L430 120" fill="#0B0F19"/>
              <path d="M420 120L420 85Q500 70 580 80L580 120" fill="#090D16"/>
              <path d="M570 120L570 78Q680 62 800 75L800 120" fill="#0B0F19"/>
            </svg>
          </div>
        </div>

        <!-- MONSTER CONTAINER (SPAWN FROM TOP) -->
        <div class="ms-monsters-track" id="ms-monsters-track"></div>

        <!-- LUSH JAPANESE VILLAGE GRASS & LANTERNS GROUND -->
        <div class="ms-village-grass-ground">
          <svg viewBox="0 0 800 85" preserveAspectRatio="none" class="ms-grass-svg">
            <!-- Back Hill Layer (Deep Pine Green) -->
            <path d="M0,85 L0,40 Q150,18 320,34 T650,22 Q740,30 800,40 L800,85 Z" fill="#143020" />
            <!-- Mid Grass Layer (Forest/Bamboo Green) -->
            <path d="M0,85 L0,50 Q180,30 380,44 T720,36 Q760,42 800,50 L800,85 Z" fill="#1F472D" />
            <!-- Front Lush Grass Layer (Vibrant Village Green) -->
            <path d="M0,85 L0,62 Q140,46 280,56 T580,50 Q700,58 800,62 L800,85 Z" fill="#2D5E3C" />
            <!-- Grass Tufts Along Ground -->
            <path d="M40,62 Q42,52 44,62" stroke="#3D7A4F" stroke-width="1.5" fill="none"/>
            <path d="M120,58 Q122,48 124,58" stroke="#3D7A4F" stroke-width="1.5" fill="none"/>
            <path d="M230,54 Q232,44 234,54" stroke="#3D7A4F" stroke-width="1.5" fill="none"/>
            <path d="M380,52 Q382,42 384,52" stroke="#3D7A4F" stroke-width="1.5" fill="none"/>
            <path d="M520,54 Q522,44 524,54" stroke="#3D7A4F" stroke-width="1.5" fill="none"/>
            <path d="M660,56 Q662,46 664,56" stroke="#3D7A4F" stroke-width="1.5" fill="none"/>
            <path d="M740,60 Q742,50 744,60" stroke="#3D7A4F" stroke-width="1.5" fill="none"/>
          </svg>
          <!-- Hanging Lanterns -->
          <div class="ms-lanterns-row">
            <div class="ms-lantern" style="left:12%"><div class="lantern-body"></div><div class="lantern-glow"></div></div>
            <div class="ms-lantern" style="left:35%"><div class="lantern-body"></div><div class="lantern-glow"></div></div>
            <div class="ms-lantern" style="left:58%"><div class="lantern-body"></div><div class="lantern-glow"></div></div>
            <div class="ms-lantern" style="left:82%"><div class="lantern-body"></div><div class="lantern-glow"></div></div>
          </div>
        </div>

        <!-- DEFENSE BARRIER AT BOTTOM -->
        <div class="ms-defense-barrier-bottom">
          <div class="ms-barrier-line"></div>
          <div class="ms-barrier-glow"></div>
          <div class="ms-player-hero" id="ms-player">
            <div class="hero-character-art">
              <svg class="hero-ninja-svg" viewBox="0 0 64 64" width="56" height="56">
                <circle cx="32" cy="22" r="13" fill="#1F2937"/>
                <rect x="19" y="16" width="26" height="6" fill="#DC2626" rx="2"/>
                <path d="M19 18C13 16 9 20 5 18M19 20C15 22 11 26 7 28" stroke="#DC2626" stroke-width="2.5" stroke-linecap="round"/>
                <rect x="22" y="22" width="20" height="5" rx="2" fill="#F9FAFB"/>
                <circle cx="27" cy="24.5" r="1.5" fill="#111827"/>
                <circle cx="37" cy="24.5" r="1.5" fill="#111827"/>
                <path d="M20 35C20 31 24 29 32 29C40 29 44 31 44 35L42 50H22L20 35Z" fill="#111827"/>
                <line x1="14" y1="48" x2="48" y2="14" stroke="#E5E7EB" stroke-width="3" stroke-linecap="round"/>
                <line x1="12" y1="50" x2="18" y2="44" stroke="#DC2626" stroke-width="4" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="hero-barrier-tag">GERBANG DESA</div>
          </div>
        </div>

        <!-- SLASH & FX LAYER -->
        <div class="ms-fx-layer" id="ms-fx-layer"></div>

        <!-- WAVE ANNOUNCEMENT -->
        <div id="ms-wave-banner" class="ms-wave-banner hidden">
          <span id="ms-wave-text">WAVE 1</span>
        </div>
      </div>

      <!-- INPUT CONTROLS -->
      <div class="ms-controls">
        <div class="ms-input-bar">
          <span class="ms-input-icon">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="6" x2="6" y1="9" y2="9"/><line x1="10" x2="10" y1="9" y2="9"/><line x1="14" x2="14" y1="9" y2="9"/><line x1="18" x2="18" y1="9" y2="9"/><line x1="6" x2="6" y1="13" y2="13"/><line x1="18" x2="18" y1="13" y2="13"/><line x1="10" x2="14" y1="13" y2="13"/></svg>
          </span>
          <input type="text" id="ms-input" class="ms-input-field" placeholder="Ketik romaji (contoh: ka, sa, tsu)..." autocomplete="off" autocapitalize="off" spellcheck="false" />
          <button class="ms-clear-btn" onclick="clearMonsterInput()" title="Bersihkan input">x</button>
        </div>
      </div>
    </div>

    <!-- GAME OVER MODAL -->
    <div id="ms-gameover-modal" class="ms-modal-overlay hidden">
      <div class="ms-gameover-card">
        <div class="ms-go-icon-art">
          <svg viewBox="0 0 64 64" class="go-crest-svg">
            <circle cx="32" cy="32" r="28" fill="#1F2937" stroke="#DC2626" stroke-width="3"/>
            <line x1="20" y1="20" x2="44" y2="44" stroke="#DC2626" stroke-width="4" stroke-linecap="round"/>
            <line x1="44" y1="20" x2="20" y2="44" stroke="#DC2626" stroke-width="4" stroke-linecap="round"/>
          </svg>
        </div>
        <h2>Pertahanan Telah Tembus!</h2>
        <p>Monster berhasil melintasi garis batas desa. Tetap semangat dan asah kembali kecepatan mengetikmu!</p>

        <div class="ms-go-stats">
          <div class="go-stat-item">
            <span>Skor Akhir</span>
            <strong id="ms-final-score">0</strong>
          </div>
          <div class="go-stat-item">
            <span>Wave Tercapai</span>
            <strong id="ms-final-wave">1</strong>
          </div>
          <div class="go-stat-item">
            <span>Monster Ditebas</span>
            <strong id="ms-final-kills">0</strong>
          </div>
          <div class="go-stat-item">
            <span>Kombo Tertinggi</span>
            <strong id="ms-final-combo">0x</strong>
          </div>
        </div>

        <div class="ms-go-actions">
          <button class="btn-primary" onclick="restartMonsterGame()">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
            <span>Coba Lagi</span>
          </button>
          <button class="btn-secondary" onclick="exitMonsterGame()">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
            <span>Kembali ke Menu</span>
          </button>
        </div>
      </div>
    </div>
  </div>
  </div>
</div>
@endsection
