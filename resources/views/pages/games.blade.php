@extends('layouts.app')

@section('title', 'Mini Games - SIJapanese')

@section('content')
          <!-- MINI GAMES PAGE -->
    <div id="page-games" class="page active">
      <div class="shell-container">
        <header class="shell-page-header">
          <div class="shell-page-header-row">
            <div class="shell-page-header-main">
              <button type="button" class="shell-back-btn" id="games-back-btn" onclick="handleGamesBack()" aria-label="Kembali ke Mini Games" title="Kembali ke Mini Games" hidden>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              </button>
              <div class="shell-page-title-block">
                <div class="shell-page-title-line">
                  <h1 class="shell-page-title" id="game-page-title">Mini Games</h1>
                  <span class="shell-page-glyph" lang="ja" aria-hidden="true">遊</span>
                </div>
                <p class="shell-page-subtitle" id="game-page-subtitle">Latihan interaktif kecepatan membaca dan mengingat aksara Jepang.</p>
              </div>
            </div>
          </div>
        </header>

      <div id="game-menu" class="game-menu">
        <div class="game-card game-card-blast" onclick="startGame('kana-blast')" data-game-category="action">
          <span class="game-watermark-kanji" aria-hidden="true">撃</span>
          <div class="game-card-header-row">
            <div class="game-icon-wrap icon-cyan-blast">
              <svg viewBox="0 0 24 24" class="svg-icon-large">
                <circle cx="12" cy="17" r="5" fill="none" stroke="currentColor" stroke-width="2"/>
                <line x1="12" y1="12" x2="12" y2="4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                <line x1="9" y1="7" x2="15" y2="7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <circle cx="6" cy="7" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 2"/>
                <circle cx="18" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
              </svg>
            </div>
            <span class="game-badge-tag tag-blue">Refleks Cepat</span>
          </div>
          <h2>Kana Blast</h2>
          <p>Tembak gelembung huruf sesuai bacaan romaji secara akurat dan tepat waktu.</p>
          <div class="game-card-action">
            <span>Mulai Main</span>
            <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>

        <a href="{{ route('monster') }}" class="game-card game-card-defense" data-game-category="action">
          <span class="game-watermark-kanji" aria-hidden="true">防</span>
          <div class="game-card-header-row">
            <div class="game-icon-wrap icon-indigo">
              <svg viewBox="0 0 24 24" class="svg-icon-large">
                <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/>
                <line x1="13" x2="19" y1="19" y2="13"/>
                <line x1="16" x2="20" y1="16" y2="20"/>
                <polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/>
              </svg>
            </div>
            <span class="game-badge-tag tag-indigo">Pertahanan</span>
          </div>
          <h2>Sky Atk Defense</h2>
          <p>Ketik bacaan aksara siluman untuk melindungi gerbang desa.</p>
          <div class="game-card-action">
            <span>Mulai Main</span>
            <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </a>

        <div class="game-card game-card-flash" onclick="startGame('flash-card')" data-game-category="quiz">
          <span class="game-watermark-kanji" aria-hidden="true">札</span>
          <div class="game-card-header-row">
            <div class="game-icon-wrap icon-cyan">
              <svg viewBox="0 0 24 24" class="svg-icon-large"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
            </div>
            <span class="game-badge-tag tag-cyan">Hafalan Visual</span>
          </div>
          <h2>Flash Card</h2>
          <p>Latihan hafalan visual aksara bolak-balik interaktif dengan pelafalan audio.</p>
          <div class="game-card-action">
            <span>Mulai Main</span>
            <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>

        <div class="game-card game-card-karakuri" onclick="startGame('karakuri-kotodama')" data-game-category="action">
          <span class="game-watermark-kanji" aria-hidden="true">対</span>
          <div class="game-card-header-row">
            <div class="game-icon-wrap icon-terracotta">
              <svg viewBox="0 0 24 24" class="svg-icon-large" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="8" height="11" rx="2"/>
                <rect x="13" y="9" width="8" height="11" rx="2"/>
                <path d="M11 9h2"/>
              </svg>
            </div>
            <span class="game-badge-tag tag-red">Cocok Pasangan</span>
          </div>
          <h2>Pasangkan Kata</h2>
          <p>Pasangkan aksara atau kosakata Jepang dengan arti dan bacaannya secara tepat.</p>
          <div class="game-card-action">
            <span>Mulai Main</span>
            <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>

        <div class="game-card game-card-speed" onclick="startGame('speed-quiz')" data-game-category="quiz">
          <span class="game-watermark-kanji" aria-hidden="true">速</span>
          <div class="game-card-header-row">
            <div class="game-icon-wrap icon-orange">
              <svg viewBox="0 0 24 24" class="svg-icon-large"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 14 14"/><path d="m13 2 4 4"/></svg>
            </div>
            <span class="game-badge-tag tag-yellow">Tantangan Waktu</span>
          </div>
          <h2>Speed Quiz</h2>
          <p>Kuis kilat berbatas waktu untuk menguji refleks dan kecepatan membaca.</p>
          <div class="game-card-action">
            <span>Mulai Main</span>
            <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>

        <div class="game-card game-card-builder" onclick="startGame('word-builder')" data-game-category="quiz">
          <span class="game-watermark-kanji" aria-hidden="true">組</span>
          <div class="game-card-header-row">
            <div class="game-icon-wrap icon-rose">
              <svg viewBox="0 0 24 24" class="svg-icon-large"><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/></svg>
            </div>
            <span class="game-badge-tag tag-green">Susun Kata</span>
          </div>
          <h2>Word Builder</h2>
          <p>Susun potongan suku kata menjadi kosakata yang utuh dan tepat.</p>
          <div class="game-card-action">
            <span>Mulai Main</span>
            <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>
      </div>

      <div id="game-screen" class="game-screen hidden"></div>
      </div>
    </div>
@endsection
