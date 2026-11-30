<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <meta name="description" content="SIJapanese - Platform Edukasi Bahasa Jepang Interaktif untuk Menguasai Hiragana, Katakana, Kosakata, dan Sky Atk Defense." />
  <title>SIJapanese - Belajar Bahasa Jepang Interaktif</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Klee+One:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Shippori+Mincho:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/style.css?v=18" />
  <link rel="stylesheet" href="css/materi.css?v=19" />
  <link rel="stylesheet" href="css/auth.css?v=18" />
  <link rel="stylesheet" href="css/mobile_vibrant.css?v=18" />
  <link rel="stylesheet" href="css/visual_overhaul_v2.css?v=18" />
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <style>
    html, body {
      background-color: #FAF4EE !important;
      color: #2B211E;
      margin: 0;
      padding: 0;
      padding-bottom: 0 !important;
    }
    #app {
      min-height: 100vh;
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
      background-color: #FAF4EE;
      margin-bottom: 0 !important;
    }
  </style>
</head>
<body data-home-layout="flat-v6">

    <!-- ZERO-FLICKER SESSION PRELOADER (Mencegah Dashboard Muncul Singkat Saat Reload) -->
    <script>
      (function() {
        try {
          if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
          }
          window.scrollTo(0, 0);
          var savedPage = sessionStorage.getItem('sijapanese_active_page');
          var validPages = ['home', 'materi', 'hiragana', 'katakana', 'vocabulary', 'games', 'monster'];
          if (savedPage && savedPage !== 'home' && validPages.indexOf(savedPage) !== -1) {
            var footerHide = (savedPage !== 'home') ? ' .site-footer { display: none !important; }' : '';
            document.write('<style id="pre-active-style">#page-home { display: none !important; } #page-' + savedPage + ' { display: block !important; }' + footerHide + '</style>');
          } else {
            sessionStorage.setItem('sijapanese_active_page', 'home');
          }
        } catch(e) {}
      })();
    </script>

  <div id="app">
    <!-- TOP NAVIGATION -->
    <nav class="navbar" id="navbar">
      <a href="javascript:void(0)" class="nav-logo" onclick="showPage('home')" title="Ke beranda" aria-label="Ke beranda">
        <span class="logo-crest" aria-hidden="true">
          <svg viewBox="0 0 32 32" class="svg-crest">
            <circle cx="16" cy="16" r="14" fill="#C6533E"/>
            <path d="M8 11h16M9 8v15M23 8v15M7 14h18" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="logo-text">SI<span class="logo-accent">Japanese</span></span>
      </a>

            <div class="nav-links">
        <button class="nav-btn" data-page="materi" onclick="showPage('materi')">
          <span>Materi</span>
        </button>
        <button class="nav-btn" data-page="hiragana" onclick="showPage('hiragana')">
          <span>Hiragana</span>
        </button>
        <button class="nav-btn" data-page="katakana" onclick="showPage('katakana')">
          <span>Katakana</span>
        </button>
        <button class="nav-btn" data-page="vocabulary" onclick="showPage('vocabulary')">
          <span>Kosakata</span>
        </button>
        <button class="nav-btn" data-page="games" onclick="showPage('games')">
          <span>Game</span>
        </button>
      </div>

      <!-- Widget Profil & Auth Pengguna (Sesuai Desain KondangSensei Adaptasi) -->
      <div class="nav-user-widget" id="nav-user-widget"></div>
    </nav>

    <!-- HOME PAGE -->
    <div id="page-home" class="page active" data-home-layout="flat-v6">
      <section class="hero">
        <div class="hero-bg">
          <div class="sakura-container" id="sakura-container"></div>
          <div class="hero-shapes">
            <div class="shape shape-1"></div>
            <div class="shape shape-2"></div>
            <div class="shape shape-3"></div>
          </div>
        </div>

        <div class="hero-inner">
        <div class="hero-content">
          <h1 class="hero-title">
            Belajar Bahasa Jepang<br/>
            Lebih Mudah &amp; Terstruktur
          </h1>

          <p class="hero-subtitle">
            Platform belajar aksara, percakapan, dan kosakata bahasa Jepang terstruktur dengan latihan interaktif.
          </p>

          <div class="hero-action-cards">
            <!-- KARTU 1: MULAI BELAJAR (学) -->
            <div class="hero-act-card card-learn" onclick="showPage('materi')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showPage('materi');}" role="button" tabindex="0" aria-label="Mulai Belajar 19 Modul Terstruktur">
              <div class="act-card-top">
                <span class="act-kanji-badge">学</span>
                <span class="act-pill-tag">Kurikulum</span>
              </div>
              <div class="act-card-body">
                <h3 class="act-card-title">Mulai Belajar</h3>
                <p class="act-card-desc">19 Modul Terstruktur &amp; Budaya</p>
              </div>
              <div class="act-card-footer">
                <span>Buka Modul</span>
                <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </div>
            </div>

            <!-- KARTU 2: MINI GAMES (遊) -->
            <div class="hero-act-card card-play" onclick="showPage('games')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showPage('games');}" role="button" tabindex="0" aria-label="Buka Mini Games Edukasi">
              <div class="act-card-top">
                <span class="act-kanji-badge badge-gold">遊</span>
                <span class="act-pill-tag tag-gold">Interaktif</span>
              </div>
              <div class="act-card-body">
                <h3 class="act-card-title">Mini Games</h3>
                <p class="act-card-desc">Tantangan Refleks &amp; Kuis</p>
              </div>
              <div class="act-card-footer">
                <span>Mulai Main</span>
                <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </div>
            </div>
          </div>

          
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-seamless-art">
            <!-- Ornamen Artistik Latar: Lingkaran Enso, Gunung Fuji, Torii -->
            <svg class="seamless-art-bg-svg" viewBox="0 0 380 320" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="fujiGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
                  <stop offset="28%" stop-color="#EAE3D9" stop-opacity="0.8"/>
                  <stop offset="100%" stop-color="#DDD3C5" stop-opacity="0.45"/>
                </linearGradient>
                <linearGradient id="ensoRed" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#B33E2B" stop-opacity="0.14"/>
                  <stop offset="100%" stop-color="#C94C38" stop-opacity="0.04"/>
                </linearGradient>
              </defs>
              <!-- Enso Circle -->
              <circle cx="190" cy="148" r="102" fill="url(#ensoRed)"/>
              <circle cx="190" cy="148" r="92" fill="none" stroke="#B33E2B" stroke-width="2.5" stroke-dasharray="18 8 36 6 8 8" opacity="0.22"/>
              <!-- Mount Fuji Silhouette -->
              <path d="M90 245 L165 95 L178 95 L184 108 L196 108 L202 95 L215 95 L290 245 Z" fill="url(#fujiGrad)"/>
              <!-- Snow cap zigzag -->
              <path d="M165 95 L178 95 L184 108 L196 108 L202 95 L215 95 L226 122 L212 130 L204 120 L195 132 L185 118 L175 130 L165 120 Z" fill="#FFFFFF" opacity="0.9"/>
              <!-- Torii Gate Silhouette (Right side accent) -->
              <g transform="translate(268, 178) scale(0.65)" opacity="0.55">
                <path d="M8 12 Q30 8 52 12" stroke="#B33E2B" stroke-width="5" stroke-linecap="round" fill="none"/>
                <line x1="12" y1="18" x2="48" y2="18" stroke="#B33E2B" stroke-width="3.5"/>
                <line x1="18" y1="12" x2="18" y2="52" stroke="#B33E2B" stroke-width="4.5"/>
                <line x1="42" y1="12" x2="42" y2="52" stroke="#B33E2B" stroke-width="4.5"/>
                <rect x="27" y="13" width="6" height="6" fill="#B33E2B"/>
              </g>
              <!-- Gentle mist ripples -->
              <path d="M60 252 C120 246 160 256 220 250 C270 246 300 252 340 248" stroke="#D8CFC2" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.7"/>
              <path d="M100 262 C150 258 200 264 260 260" stroke="#D8CFC2" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.5"/>
            </svg>

            <!-- Foreground Interactive Content -->
            <div class="seamless-art-content">
              <div class="seamless-top-bar">
                <span class="seamless-sub-label">SIJapanese • Belajar Bahasa Jepang</span>
                <div class="hanko-seal" onclick="speakJapanese('にほんご')" title="Klik untuk mendengarkan: にほんご">
                  <span class="hanko-text">日本<br/>語</span>
                </div>
              </div>

              <div class="seamless-center-kanji" onclick="speakJapanese('にほんご')" title="Klik untuk memutar audio: にほんご">
                <span class="seamless-rubi">にほんご</span>
                <span class="seamless-kanji-title">日本語</span>
                <span class="seamless-romaji-tag">NIHONGO • SIJAPANESE</span>
              </div>

              <div class="seamless-kana-row flat-kana-links">
                <a href="javascript:void(0)" class="seamless-kana-link" onclick="showPage('hiragana')" role="button" aria-label="Buka Huruf Hiragana">
                  <span class="s-kana-char">あ</span>
                  <span class="s-kana-sub">Hiragana</span>
                </a>
                <span class="kana-link-divider" aria-hidden="true"></span>
                <a href="javascript:void(0)" class="seamless-kana-link" onclick="showPage('katakana')" role="button" aria-label="Buka Huruf Katakana">
                  <span class="s-kana-char">ア</span>
                  <span class="s-kana-sub">Katakana</span>
                </a>
                <span class="kana-link-divider" aria-hidden="true"></span>
                <a href="javascript:void(0)" class="seamless-kana-link" onclick="showPage('vocabulary')" role="button" aria-label="Buka Kosakata">
                  <span class="s-kana-char s-kana-kotoba">ことば</span>
                  <span class="s-kana-sub">Kosakata</span>
                </a>
              </div>

              <div class="seamless-quote-wrap">
                <span class="seamless-quote-jp">「はじめの一歩」</span>
                <span class="seamless-quote-id">Langkah awal terstruktur menguasai bahasa Jepang</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- MODULES SECTION -->
      <section class="features-section">
        <div class="section-header">
          <span class="section-tag">MENU PEMBELAJARAN</span>
          <h2>Modul Pembelajaran</h2>
          <p>Pilihan materi dan latihan terstruktur sesuai jenjang belajar</p>
        </div>

        <div class="feature-cards module-flat-list">
          <div class="feature-card module-flat-row feature-card-materi" onclick="showPage('materi')" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showPage('materi');}" aria-label="Buka Materi Pembelajaran">
            <div class="module-flat-left">
              <span class="module-flat-glyph" lang="ja">文</span>
            </div>
            <div class="module-flat-center">
              <h3 class="module-flat-title">Materi Pembelajaran</h3>
              <p class="module-flat-desc">19 modul tematik tata bahasa, percakapan, dan budaya.</p>
            </div>
            <div class="module-flat-right">
              <span class="module-flat-meta">19 Modul</span>
              <svg viewBox="0 0 24 24" class="svg-flat-arrow" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          <div class="feature-card module-flat-row feature-card-hiragana" onclick="showPage('hiragana')" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showPage('hiragana');}" aria-label="Buka Huruf Hiragana">
            <div class="module-flat-left">
              <span class="module-flat-glyph" lang="ja">ひ</span>
            </div>
            <div class="module-flat-center">
              <h3 class="module-flat-title">Hiragana</h3>
              <p class="module-flat-desc">104 aksara dasar, variasi bunyi tenten/maru, dan gabungan.</p>
            </div>
            <div class="module-flat-right">
              <span class="module-flat-meta">104 Aksara</span>
              <svg viewBox="0 0 24 24" class="svg-flat-arrow" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          <div class="feature-card module-flat-row feature-card-katakana" onclick="showPage('katakana')" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showPage('katakana');}" aria-label="Buka Huruf Katakana">
            <div class="module-flat-left">
              <span class="module-flat-glyph" lang="ja">カ</span>
            </div>
            <div class="module-flat-center">
              <h3 class="module-flat-title">Katakana</h3>
              <p class="module-flat-desc">104 aksara serapan asing dan penulisan nama luar negeri.</p>
            </div>
            <div class="module-flat-right">
              <span class="module-flat-meta">104 Aksara</span>
              <svg viewBox="0 0 24 24" class="svg-flat-arrow" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          <div class="feature-card module-flat-row feature-card-vocab" onclick="showPage('vocabulary')" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();showPage('vocabulary');}" aria-label="Buka Bank Kosakata">
            <div class="module-flat-left">
              <span class="module-flat-glyph" lang="ja">語</span>
            </div>
            <div class="module-flat-center">
              <h3 class="module-flat-title">Kosakata</h3>
              <p class="module-flat-desc">200+ kosakata esensial harian dengan audio dan kartu.</p>
            </div>
            <div class="module-flat-right">
              <span class="module-flat-meta">200+ Kata</span>
              <svg viewBox="0 0 24 24" class="svg-flat-arrow" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>
        </div>
      </section>

      <!-- FOOTER STANDAR EDUKASI (Hanya di Landing Page / Beranda) -->
      <footer class="site-footer">
          <div class="footer-inner">
            <div class="footer-grid">
              <div class="footer-col footer-col-brand">
                <div class="footer-brand-header">
                  <span class="footer-crest-svg" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M7 9 Q12 6 17 9"/>
                      <line x1="8" y1="12" x2="16" y2="12"/>
                      <line x1="10" y1="9" x2="10" y2="18"/>
                      <line x1="14" y1="9" x2="14" y2="18"/>
                    </svg>
                  </span>
                  <span class="footer-brand-name">SIJapanese</span>
                </div>
                <p class="footer-brand-desc">
                  Platform pembelajaran interaktif aksara, tata bahasa, dan kosakata bahasa Jepang terstruktur untuk pembelajar pemula dan menengah.
                </p>
                <div class="footer-plain-note">Kurikulum Acuan JLPT N5</div>
              </div>

              <div class="footer-col">
                <h4 class="footer-col-title">Kurikulum Materi</h4>
                <ul class="footer-nav-list">
                  <li><a href="javascript:void(0)" onclick="showPage('materi')">19 Modul Terstruktur</a></li>
                  <li><a href="javascript:void(0)" onclick="showPage('hiragana')">104 Aksara Hiragana</a></li>
                  <li><a href="javascript:void(0)" onclick="showPage('katakana')">104 Aksara Katakana</a></li>
                  <li><a href="javascript:void(0)" onclick="showPage('vocabulary')">Bank Kosakata Tematik</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4 class="footer-col-title">Latihan &amp; Permainan</h4>
                <ul class="footer-nav-list">
                  <li><a href="javascript:void(0)" onclick="startGame('kana-blast')">Kana Blast</a></li>
                  <li><a href="javascript:void(0)" onclick="showPage('monster')">Sky Atk Defense</a></li>
                  <li><a href="javascript:void(0)" onclick="startGame('flash-card')">Flash Card Interaktif</a></li>
                  <li><a href="javascript:void(0)" onclick="showPage('games')">Semua Mini Games</a></li>
                </ul>
              </div>

              <div class="footer-col">
                <h4 class="footer-col-title">Fasilitas Belajar</h4>
                <ul class="footer-nav-list">
                  <li><span>Audio Penutur Asli</span></li>
                  <li><span>Rapor Nilai Siswa</span></li>
                  <li><span>Papan Evaluasi Guru</span></li>
                  <li><span>Latihan Interaktif Terstruktur</span></li>
                </ul>
              </div>
            </div>

            <div class="footer-bottom-bar">
              <p class="footer-copy">&copy; 2026 SIJapanese. Hak Cipta Dilindungi Undang-Undang.</p>
              <div class="footer-sub-note">Sistem Edukasi Bahasa Jepang Berkelanjutan</div>
            </div>
          </div>
        </footer>
    </div>

    <!-- HIRAGANA PAGE -->
    <div id="page-hiragana" class="page">
      <div class="page-header green-header">
        <div class="page-header-content">
          <button class="back-btn" onclick="handleKanaBack('hiragana')">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            <span>Kembali</span>
          </button>
          <div class="page-title-wrap">
            <h1>ひらがな <span class="sub-title">Hiragana</span></h1>
            <p>104 Huruf Lengkap: Huruf Dasar, Tenten, Maru, dan Gabungan</p>
          </div>
          <div class="page-mode-toggle">
            <button class="mode-btn" onclick="showPage('materi')">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              <span class="mode-lbl-full">Modul Pembelajaran</span>
              <span class="mode-lbl-short">Modul</span>
            </button>
            <button class="mode-btn active" id="hiragana-mode-catalog" onclick="showPage('hiragana')">
              <span>Hiragana</span>
            </button>
            <button class="mode-btn" onclick="showPage('katakana')">
              <span>Katakana</span>
            </button>
          </div>
        </div>
      </div>

      <!-- KANA ACTION TOOLBAR (BELAJAR / KUIS / ROMAJI TOGGLE) -->
      <div class="kana-toolbar-container">
        <div class="kana-mode-pills">
          <button type="button" class="mode-sub-btn active" id="hiragana-mode-learn" onclick="setMode('hiragana','learn')">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            <span>Belajar</span>
          </button>
          <button type="button" class="mode-sub-btn" id="hiragana-mode-quiz" onclick="setMode('hiragana','quiz')">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            <span>Kuis</span>
          </button>
        </div>
        <button type="button" class="mode-sub-btn romaji-btn" id="hiragana-romaji-toggle" onclick="toggleRomajiVisibility('hiragana')" title="Sembunyikan/Tampilkan Romaji untuk Hafalan">
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
          <span id="hiragana-romaji-label">Romaji: ON</span>
        </button>
      </div>

      <div id="hiragana-learn-mode" class="char-grid-container"></div>
      <div id="hiragana-quiz-mode" class="quiz-container hidden">
        <div class="quiz-card-wrap" id="hiragana-quiz-wrap"></div>
      </div>
    </div>

    <!-- KATAKANA PAGE -->
    <div id="page-katakana" class="page">
      <div class="page-header blue-header">
        <div class="page-header-content">
          <button class="back-btn" onclick="handleKanaBack('katakana')">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            <span>Kembali</span>
          </button>
          <div class="page-title-wrap">
            <h1>カタカナ <span class="sub-title">Katakana</span></h1>
            <p>104 Huruf Lengkap: Huruf Dasar, Tenten, Maru, dan Gabungan</p>
          </div>
          <div class="page-mode-toggle">
            <button class="mode-btn" onclick="showPage('materi')">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              <span class="mode-lbl-full">Modul Pembelajaran</span>
              <span class="mode-lbl-short">Modul</span>
            </button>
            <button class="mode-btn" onclick="showPage('hiragana')">
              <span>Hiragana</span>
            </button>
            <button class="mode-btn active" id="katakana-mode-catalog" onclick="showPage('katakana')">
              <span>Katakana</span>
            </button>
          </div>
        </div>
      </div>

      <!-- KANA ACTION TOOLBAR (BELAJAR / KUIS / ROMAJI TOGGLE) -->
      <div class="kana-toolbar-container">
        <div class="kana-mode-pills">
          <button type="button" class="mode-sub-btn active" id="katakana-mode-learn" onclick="setMode('katakana','learn')">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            <span>Belajar</span>
          </button>
          <button type="button" class="mode-sub-btn" id="katakana-mode-quiz" onclick="setMode('katakana','quiz')">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            <span>Kuis</span>
          </button>
        </div>
        <button type="button" class="mode-sub-btn romaji-btn" id="katakana-romaji-toggle" onclick="toggleRomajiVisibility('katakana')" title="Sembunyikan/Tampilkan Romaji untuk Hafalan">
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
          <span id="katakana-romaji-label">Romaji: ON</span>
        </button>
      </div>

      <div id="katakana-learn-mode" class="char-grid-container"></div>
      <div id="katakana-quiz-mode" class="quiz-container hidden">
        <div class="quiz-card-wrap" id="katakana-quiz-wrap"></div>
      </div>
    </div>

    <!-- VOCABULARY PAGE -->
    <div id="page-vocabulary" class="page">
      <div class="page-header yellow-header">
        <div class="page-header-content">
          <button class="back-btn" onclick="handleVocabBack()">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            <span>Kembali</span>
          </button>
          <div class="page-title-wrap">
            <h1>Kosakata <span class="sub-title">Bahasa Jepang</span></h1>
            <p>Kosakata esensial harian dengan audio, flashcard, dan kuis pemahaman.</p>
          </div>
          <div class="page-mode-toggle">
            <button class="mode-btn active" id="btn-vocab-mode-explore" onclick="switchVocabMode('explore')">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              <span>Kamus</span>
            </button>
            <button class="mode-btn" id="btn-vocab-mode-flashcard" onclick="switchVocabMode('flashcard')">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 8 6 4-6 4Z"/></svg>
              <span>Flashcard</span>
            </button>
            <button class="mode-btn" id="btn-vocab-mode-quiz" onclick="switchVocabMode('quiz')">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
              <span>Kuis</span>
            </button>
          </div>
        </div>
      </div>

      <!-- VIEW 1: KAMUS & EKSPLORASI -->
      <div id="vocab-view-explore" class="vocab-mode-view">
        <div class="vocab-explore-controls">
          <div class="vocab-search-wrap">
            <input type="text" id="vocab-search-input" class="vocab-search-input" placeholder="Cari kanji, hiragana, romaji, atau arti bahasa Indonesia..." oninput="handleVocabSearch(this.value)" />
            <button type="button" class="vocab-search-clear-btn" onclick="clearVocabSearch()">Reset</button>
          </div>
          <div class="vocab-categories-bar" id="vocab-categories-bar"></div>
          <div class="vocab-results-summary" id="vocab-results-summary"></div>
        </div>
        <div class="vocab-grid" id="vocab-grid"></div>
      </div>

      <!-- VIEW 2: FLASHCARD AUDIO -->
      <div id="vocab-view-flashcard" class="vocab-mode-view hidden">
        <div class="vocab-flashcard-container">
          <div class="vocab-flashcard-header">
            <div class="vocab-deck-selector-row" style="display: flex; gap: 12px; flex-wrap: wrap; align-items: flex-end;">
              <div style="flex: 1; min-width: 200px;">
                <label class="vocab-control-label">Pilih Kategori Deck:</label>
                <select id="vocab-flashcard-deck-select" class="vocab-select-control" onchange="changeFlashcardDeck(this.value)">
                  <option value="all" selected>Semua Kosakata</option>
                  <option value="greetings">Salam &amp; Sapaan</option>
                  <option value="questions">Kata Tanya &amp; Bertanya</option>
                  <option value="food">Makanan &amp; Minuman</option>
                  <option value="verbs">Kata Kerja Harian</option>
                  <option value="adjectives">Kata Sifat &amp; Kondisi</option>
                  <option value="school">Sekolah &amp; Benda Kelas</option>
                  <option value="numbers_time">Angka, Hari &amp; Waktu</option>
                  <option value="family">Keluarga</option>
                  <option value="places">Tempat &amp; Transportasi</option>
                </select>
              </div>
              <div style="min-width: 140px;">
                <label class="vocab-control-label">Target Hafalan:</label>
                <select id="vocab-flashcard-batch-select" class="vocab-select-control" onchange="changeFlashcardBatch(this.value)">
                  <option value="15">15 Kartu</option>
                  <option value="30" selected>30 Kartu</option>
                  <option value="45">45 Kartu</option>
                  <option value="60">60 Kartu</option>
                  <option value="all">Semua Kartu</option>
                </select>
              </div>
            </div>
            <div class="vocab-flashcard-progress-bar-wrap">
              <div class="vocab-flashcard-progress-info">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <span id="flashcard-round-badge" style="font-size: 0.75rem; font-weight: 700; padding: 2px 8px; border-radius: 50px; background: #EFF6FF; color: #1D4ED8;">Putaran 1</span>
                  <span id="flashcard-counter-text">Sisa 0 dari 0 kartu</span>
                </div>
                <div style="display:flex; gap:8px; align-items:center;">
                  <span style="font-size:0.75rem; font-weight:700; padding:2px 8px; border-radius:50px; background:#DCFCE7; color:#15803D;"><strong id="flashcard-mastered-text">0 Dikuasai</strong></span>
                  <span style="font-size:0.75rem; font-weight:700; padding:2px 8px; border-radius:50px; background:#FEF3C7; color:#B45309;"><strong id="flashcard-review-badge">0 Perlu Ulang</strong></span>
                </div>
              </div>
              <div class="vocab-progress-track">
                <div class="vocab-progress-fill" id="flashcard-progress-fill" style="width:0%"></div>
              </div>
            </div>
          </div>

          <!-- THE FLIP CARD -->
          <div class="vocab-card-scene" onclick="flipFlashcard()">
            <div class="vocab-flipper" id="vocab-flipper">
              <!-- FRONT -->
              <div class="vocab-flashcard-side vocab-flashcard-front">
                <div class="vocab-flashcard-badge-row">
                  <span class="vocab-level-chip" id="flash-front-level">N5</span>
                  <span class="vocab-tap-hint">Klik untuk Membalik</span>
                </div>
                <div class="vocab-flashcard-main-jp" id="flash-front-jp">わたし</div>
                <div class="vocab-flashcard-sub-kana" id="flash-front-kana"></div>
                <div class="vocab-flashcard-romaji" id="flash-front-romaji">watashi</div>
                <button type="button" class="btn-flashcard-audio" onclick="event.stopPropagation(); playFlashcardAudio()">
                  <span>Dengar Pelafalan Audio</span>
                </button>
              </div>

              <!-- BACK -->
              <div class="vocab-flashcard-side vocab-flashcard-back">
                <div class="vocab-flashcard-badge-row">
                  <span class="vocab-level-chip" id="flash-back-level">N5</span>
                  <span class="vocab-tap-hint">Sisi Terjemahan</span>
                </div>
                <div class="vocab-flashcard-meaning" id="flash-back-meaning">Saya / Aku</div>
                <div class="vocab-flashcard-example-box">
                  <div class="vocab-example-jp" id="flash-back-example-jp">わたし は がくせい です。</div>
                  <div class="vocab-example-id" id="flash-back-example-id">Saya adalah murid.</div>
                </div>
                <button type="button" class="btn-flashcard-audio" onclick="event.stopPropagation(); playFlashcardAudio()">
                  <span>Dengar Pelafalan Audio</span>
                </button>
              </div>
            </div>
          </div>

          <!-- ACTION CONTROLS -->
          <div class="vocab-flashcard-actions">
            <button type="button" class="btn-flash-nav" onclick="prevFlashcard()">
              <span>Sebelumnya</span>
            </button>
            <button type="button" class="btn-flash-flip" onclick="flipFlashcard()">
              <span>Balik Kartu</span>
            </button>
            <button type="button" class="btn-flash-review" onclick="markFlashcardReview()">
              <span>Belum Hafal</span>
            </button>
            <button type="button" class="btn-flash-master" onclick="markFlashcardMastered()">
              <span>Sudah Hafal</span>
            </button>
            <button type="button" class="btn-flash-nav" onclick="nextFlashcard()">
              <span>Selanjutnya</span>
            </button>
          </div>

          <!-- QUIZLET-STYLE ROUND CHECKPOINT CARD (JIKA ADA KARTU BELUM HAFAL) -->
          <div id="vocab-flashcard-checkpoint" class="vocab-flashcard-checkpoint hidden" style="background: var(--card); border: 2px solid var(--border); border-radius: 12px; padding: 32px 24px; text-align: center; margin-top: 10px; box-shadow: 0 12px 32px rgba(45,37,32,0.08);">
            <div style="width: 68px; height: 68px; border-radius: 50%; background: #FEF3C7; color: #D97706; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
              <svg viewBox="0 0 24 24" style="width: 34px; height: 34px; fill: none; stroke: currentColor; stroke-width: 2.3; stroke-linecap: round; stroke-linejoin: round;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <span style="display: inline-block; padding: 4px 14px; border-radius: 50px; background: #FEF3C7; color: #B45309; font-size: 0.8rem; font-weight: 700; margin-bottom: 10px;">PUTARAN <span id="flash-checkpoint-round-num">1</span> SELESAI</span>
            <h2 style="font-size: 1.45rem; font-weight: 700; color: #2F2620; margin-bottom: 8px;">Progres Bagus! Mari Tuntaskan Sisanya</h2>
            <p style="font-size: 0.92rem; color: #6E6157; max-width: 480px; margin: 0 auto 20px; line-height: 1.5;">Kamu telah menyelesaikan kartu di putaran ini. Yuk fokus ulangi sisa kartu yang belum hafal sampai semuanya tuntas 100%!</p>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; max-width: 400px; margin: 0 auto 24px;">
              <div style="background: #DCFCE7; padding: 14px 12px; border-radius: 12px; border: 1px solid #86EFAC;">
                <span style="font-size: 0.75rem; color: #15803D; font-weight: 700; display: block; margin-bottom: 4px;">Sudah Hafal</span>
                <strong id="flash-checkpoint-mastered-count" style="font-size: 1.45rem; color: #166534;">0 Kartu</strong>
              </div>
              <div style="background: #FEF2F2; padding: 14px 12px; border-radius: 12px; border: 1px solid #FECACA;">
                <span style="font-size: 0.75rem; color: #B91C1C; font-weight: 700; display: block; margin-bottom: 4px;">Perlu Diulang</span>
                <strong id="flash-checkpoint-unmastered-count" style="font-size: 1.45rem; color: #991B1B;">0 Kartu</strong>
              </div>
            </div>

            <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
              <button type="button" class="btn-primary" onclick="continueFlashcardNextRound()" style="padding: 12px 24px; font-weight: 700; border-radius: 12px;">
                <span>Lanjutkan Sisa <span id="flash-checkpoint-next-count">0</span> Kartu</span>
              </button>
              <button type="button" class="btn-secondary" onclick="restartCurrentFlashcardDeck()" style="padding: 12px 20px; font-weight: 700; border-radius: 12px;">
                <span>Ulangi Semua Dari Awal</span>
              </button>
            </div>
          </div>

          <!-- QUIZLET-STYLE COMPLETION CARD (OTOMATIS MASUK DATABASE GURU) -->
          <div id="vocab-flashcard-complete" class="vocab-flashcard-complete hidden" style="background: var(--card); border: 2px solid var(--border); border-radius: 12px; padding: 36px 24px; text-align: center; margin-top: 10px; box-shadow: 0 12px 32px rgba(45,37,32,0.08);">
            <div style="width: 72px; height: 72px; border-radius: 50%; background: #DCFCE7; color: #16A34A; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
              <svg viewBox="0 0 24 24" style="width: 38px; height: 38px; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <span style="display: inline-block; padding: 5px 16px; border-radius: 50px; background: #DCFCE7; color: #15803D; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.5px; margin-bottom: 12px;">SELESAI 100% &bull; TERSIMPAN KE DATABASE GURU</span>
            <h2 style="font-size: 1.55rem; font-weight: 700; color: #2F2620; margin-bottom: 8px;">Semua Kartu Berhasil Dikuasai</h2>
            <p style="font-size: 0.95rem; color: #6E6157; max-width: 480px; margin: 0 auto 24px; line-height: 1.55;">Seluruh kosakata pada set ini selesai dihafal. Kartu yang belum hafal telah diulang hingga tuntas, dan hasil latihan tercatat di sistem.</p>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 14px; max-width: 520px; margin: 0 auto 28px;">
              <div style="background: var(--card-warm); padding: 16px 12px; border-radius: 12px; border: 1px solid var(--border);">
                <span style="font-size: 0.75rem; color: #6E6157; font-weight: 700; display: block; margin-bottom: 4px;">Total Kosakata</span>
                <strong id="flash-result-total" style="font-size: 1.45rem; color: #2F2620;">0 Kartu</strong>
              </div>
              <div style="background: var(--card-warm); padding: 16px 12px; border-radius: 12px; border: 1px solid var(--border);">
                <span style="font-size: 0.75rem; color: #6E6157; font-weight: 700; display: block; margin-bottom: 4px;">Pengulangan</span>
                <strong id="flash-result-reviews" style="font-size: 1.45rem; color: #D97706;">0x Ulang</strong>
              </div>
              <div style="background: var(--card-warm); padding: 16px 12px; border-radius: 12px; border: 1px solid var(--border);">
                <span style="font-size: 0.75rem; color: #6E6157; font-weight: 700; display: block; margin-bottom: 4px;">Tingkat Kuasai</span>
                <strong id="flash-result-points" style="font-size: 1.45rem; color: #16A34A;">100%</strong>
              </div>
            </div>

            <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
              <button type="button" class="btn-primary" onclick="restartCurrentFlashcardDeck()" style="padding: 12px 24px; font-weight: 700; border-radius: 12px;">
                <span>Ulangi Deck Ini</span>
              </button>
              <button type="button" class="btn-secondary" onclick="switchVocabMode('explore')" style="padding: 12px 24px; font-weight: 700; border-radius: 12px;">
                <span>Buka Kamus</span>
              </button>
              <button type="button" class="btn-secondary" onclick="switchVocabMode('quiz')" style="padding: 12px 24px; font-weight: 700; border-radius: 12px;">
                <span>Lanjut ke Kuis</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- VIEW 3: LATIHAN & KUIS KOSAKATA -->
      <div id="vocab-view-quiz" class="vocab-mode-view hidden">
        <!-- LOBBY -->
        <div id="vocab-quiz-lobby" class="vocab-quiz-lobby">
          <div class="vocab-quiz-intro-card">
            <span class="badge-pill-brand">EVALUASI AKADEMIK</span>
            <h2>Latihan &amp; Kuis Kosakata Interaktif</h2>
            <p>Uji penguasaan kosakata melalui kuis pilihan ganda. Nilai latihan otomatis tercatat di laporan Guru.</p>
          </div>

          <div class="vocab-quiz-settings-bar" style="background: var(--card); border: 1px solid var(--border); border-radius: 12px; padding: 14px 20px; margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <label for="vocab-quiz-count-select" style="font-size: 0.88rem; font-weight: 700; color: var(--text);">Jumlah Soal per Paket:</label>
              <select id="vocab-quiz-count-select" class="vocab-select-control" style="padding: 6px 14px; font-weight: 700; border-radius: 10px;">
                <option value="10">10 Soal (Cepat)</option>
                <option value="15" selected>15 Soal (Standar)</option>
                <option value="30">30 Soal (Mendalam)</option>
                <option value="45">45 Soal</option>
                <option value="60">60 Soal</option>
                <option value="all">Semua Soal Tersedia</option>
              </select>
            </div>
            <div id="vocab-quiz-resume-badge" class="hidden" style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 0.78rem; font-weight: 700; padding: 4px 10px; border-radius: 50px; background: #FEF3C7; color: #B45309;">Ada sesi kuis tersimpan</span>
              <button type="button" onclick="resumeSavedQuizSession()" style="padding: 5px 14px; font-size: 0.82rem; font-weight: 700; border-radius: 8px; background: #C6533E; color: #FFF; border: none; cursor: pointer;">Lanjutkan</button>
            </div>
          </div>

          <div class="vocab-quiz-packets-grid">
            <div class="vocab-packet-card" onclick="selectVocabQuizPacket('greetings')">
              <div class="vocab-packet-badge">SALAM &amp; SAPAAN</div>
              <h3>Salam &amp; Ungkapan Sehari-hari</h3>
              <p>10 Soal pemahaman salam pagi, terima kasih, perkenalan, dan etika.</p>
              <div class="vocab-packet-footer">
                <span class="packet-kkm">KKM: 70</span>
                <span class="btn-packet-start">Mulai Latihan</span>
              </div>
            </div>

            <div class="vocab-packet-card" onclick="selectVocabQuizPacket('questions')">
              <div class="vocab-packet-badge">KATA TANYA</div>
              <h3>Pola &amp; Kata Tanya Fondasi</h3>
              <p>10 Soal penggunaan apa, siapa, di mana, kapan, kenapa, dan berapa.</p>
              <div class="vocab-packet-footer">
                <span class="packet-kkm">KKM: 70</span>
                <span class="btn-packet-start">Mulai Latihan</span>
              </div>
            </div>

            <div class="vocab-packet-card" onclick="selectVocabQuizPacket('food')">
              <div class="vocab-packet-badge">KULINER</div>
              <h3>Makanan &amp; Minuman N5</h3>
              <p>10 Soal seputar hidangan, minuman, memesan makanan, dan rasa.</p>
              <div class="vocab-packet-footer">
                <span class="packet-kkm">KKM: 70</span>
                <span class="btn-packet-start">Mulai Latihan</span>
              </div>
            </div>

            <div class="vocab-packet-card" onclick="selectVocabQuizPacket('verbs')">
              <div class="vocab-packet-badge">KATA KERJA</div>
              <h3>Kata Kerja Harian (Doushi)</h3>
              <p>10 Soal pemahaman makan, minum, pergi, melihat, menulis, dll.</p>
              <div class="vocab-packet-footer">
                <span class="packet-kkm">KKM: 70</span>
                <span class="btn-packet-start">Mulai Latihan</span>
              </div>
            </div>

            <div class="vocab-packet-card" onclick="selectVocabQuizPacket('adjectives')">
              <div class="vocab-packet-badge">KATA SIFAT</div>
              <h3>Kata Sifat Dasar (Keiyoushi)</h3>
              <p>10 Soal antonim, rasa makanan, kondisi, dan sifat benda.</p>
              <div class="vocab-packet-footer">
                <span class="packet-kkm">KKM: 70</span>
                <span class="btn-packet-start">Mulai Latihan</span>
              </div>
            </div>

            <div class="vocab-packet-card" onclick="selectVocabQuizPacket('school')">
              <div class="vocab-packet-badge">SEKOLAH</div>
              <h3>Sekolah &amp; Benda Kelas</h3>
              <p>10 Soal seputar alat tulis, ruang kelas, guru, dan teman belajar.</p>
              <div class="vocab-packet-footer">
                <span class="packet-kkm">KKM: 70</span>
                <span class="btn-packet-start">Mulai Latihan</span>
              </div>
            </div>

            <div class="vocab-packet-card" onclick="selectVocabQuizPacket('numbers_time')">
              <div class="vocab-packet-badge">ANGKA &amp; WAKTU</div>
              <h3>Angka, Hari &amp; Waktu</h3>
              <p>10 Soal menghitung angka, harga Yen, jam, dan nama-nama hari.</p>
              <div class="vocab-packet-footer">
                <span class="packet-kkm">KKM: 70</span>
                <span class="btn-packet-start">Mulai Latihan</span>
              </div>
            </div>

            <div class="vocab-packet-card" onclick="selectVocabQuizPacket('mixed')">
              <div class="vocab-packet-badge">TANTANGAN</div>
              <h3>Campuran Semua Kosakata</h3>
              <p>10 Soal acak komprehensif dari seluruh perbendaharaan kosakata.</p>
              <div class="vocab-packet-footer">
                <span class="packet-kkm">KKM: 70</span>
                <span class="btn-packet-start">Mulai Latihan</span>
              </div>
            </div>
          </div>
        </div>

        <!-- ACTIVE QUIZ PLAY -->
        <div id="vocab-quiz-play" class="vocab-quiz-play hidden">
          <div class="vocab-quiz-header-bar">
            <div class="vocab-quiz-status-col">
              <span class="vocab-quiz-packet-name" id="vocab-quiz-packet-title">Paket: JLPT N5</span>
              <span class="vocab-quiz-step-info" id="vocab-quiz-step-text">Soal 1 dari 10</span>
            </div>
            <div class="vocab-quiz-score-badge">
              <span>Nilai Sementara: </span>
              <strong id="vocab-quiz-live-score">0</strong>
            </div>
            <button type="button" class="btn-vocab-quiz-quit" onclick="quitVocabQuiz()">Keluar Latihan</button>
          </div>

          <div class="vocab-quiz-progress-bar-wrap">
            <div class="vocab-quiz-progress-fill" id="vocab-quiz-progress-fill" style="width:10%"></div>
          </div>

          <div class="vocab-quiz-question-box">
            <div class="vocab-quiz-type-badge" id="vocab-q-type-badge">Tebak Arti Kosakata</div>
            <div class="vocab-quiz-prompt" id="vocab-q-prompt">Apa arti dari kosakata bahasa Jepang berikut?</div>
            
            <div class="vocab-quiz-target-word-wrap">
              <div class="vocab-quiz-main-jp" id="vocab-q-main-jp">せんせい</div>
              <div class="vocab-quiz-sub-reading" id="vocab-q-sub-reading">sensei</div>
              <button type="button" class="btn-quiz-audio-play" id="btn-quiz-audio" onclick="playQuizTargetAudio()">
                <span>Dengar Audio Pelafalan</span>
              </button>
            </div>

            <div class="vocab-quiz-options-grid" id="vocab-quiz-options-container"></div>

            <div class="vocab-quiz-feedback-box" id="vocab-quiz-feedback-box"></div>
          </div>
        </div>

        <!-- QUIZ RESULT -->
        <div id="vocab-quiz-result" class="vocab-quiz-result hidden">
          <div class="vocab-result-card">
            <span class="vocab-result-pill" id="vocab-result-grade-pill">Grade A - Sangat Baik</span>
            <h2 class="vocab-result-title" id="vocab-result-heading">Latihan Selesai!</h2>
            <div class="vocab-result-score-circle">
              <div class="vocab-result-number" id="vocab-result-score-val">90</div>
              <div class="vocab-result-denom">/ 100</div>
            </div>
            <div class="vocab-result-stats-row">
              <div class="result-stat-col">
                <span class="stat-col-label">Jawaban Benar</span>
                <span class="stat-col-val text-green" id="vocab-result-correct-count">9 Soal</span>
              </div>
              <div class="result-stat-col">
                <span class="stat-col-label">Jawaban Salah</span>
                <span class="stat-col-val text-red" id="vocab-result-wrong-count">1 Soal</span>
              </div>
              <div class="result-stat-col">
                <span class="stat-col-label">Predikat Nilai</span>
                <span class="stat-col-val text-amber" id="vocab-result-points-val">Grade A</span>
              </div>
              <div class="result-stat-col">
                <span class="stat-col-label">Status Kelulusan</span>
                <span class="stat-col-val" id="vocab-result-status-text">LULUS</span>
              </div>
            </div>
            <div class="vocab-result-note">
              <span>Hasil penilaian ini telah disinkronkan ke rekapitulasi evaluasi Guru.</span>
            </div>
            <div class="vocab-result-actions">
              <button type="button" class="btn-result-review-missed hidden" id="btn-quiz-retry-missed" onclick="retryMissedVocabQuiz()" style="background: #C6533E; color: #FFFFFF; font-weight: 700; padding: 12px 20px; border-radius: 12px; border: none; cursor: pointer;">
                <span>Latih Soal yang Salah Saja (<span id="quiz-missed-count-badge">0</span> Soal)</span>
              </button>
              <button type="button" class="btn-result-restart" onclick="retryCurrentVocabQuiz()">
                <span>Ulangi Kuis Ini</span>
              </button>
              <button type="button" class="btn-result-change-packet" onclick="backToVocabLobby()">
                <span>Pilih Paket Latihan Lain</span>
              </button>
              <button type="button" class="btn-result-back-explore" onclick="switchVocabMode('explore')">
                <span>Kembali ke Kamus</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MATERI & STORY LEARNING PAGE -->
    <div id="page-materi" class="page">

      <!-- 1. CATALOG / CURRICULUM VIEW -->
      <div id="materi-catalog-view" class="materi-catalog-view">
        <!-- HEADER IDENTIK DENGAN HIRAGANA / KATAKANA / KOSAKATA (GAMBAR 2) -->
        <div class="page-header red-header">
          <div class="page-header-content">
            <button class="back-btn" onclick="handleMateriBack()">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              <span>Kembali</span>
            </button>
            <div class="page-title-wrap">
              <h1>Modul Pembelajaran <span class="sub-title">Bahasa Jepang</span></h1>
              <p>Panduan bertahap tata bahasa, percakapan, dan budaya Jepang.</p>
            </div>
            <div class="page-mode-toggle">
              <button class="mode-btn active" id="materi-mode-catalog" onclick="closeLessonToCatalog()">
                <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                <span class="mode-lbl-full">Modul Pembelajaran</span>
                <span class="mode-lbl-short">Modul</span>
              </button>
              <button class="mode-btn" onclick="showPage('hiragana')">
                <span>Hiragana</span>
              </button>
              <button class="mode-btn" onclick="showPage('katakana')">
                <span>Katakana</span>
              </button>
            </div>
          </div>
        </div>

        <div class="materi-page-container">
          <!-- Filter Tingkatan Level (JLPT / Kurikulum SMK: N5, N4, N3, dll.) -->
          <div class="char-filter-section materi-level-filter-section" style="display:none;">
            <div class="char-filter-label">Tingkatan:</div>
            <div class="char-filter-bar category-filter-bar" id="materi-level-pills-bar">
              <!-- Rendered dynamically by js/materi.js -->
            </div>
          </div>

          <!-- Section Title Identik dengan Hiragana (Gaya Gambar 2) -->
          <div class="char-group-title" style="margin-top: 14px; margin-bottom: 18px;">
            <span class="group-name" id="materi-group-name">Pengetahuan Umum Jepang</span>
          </div>

          <!-- Lessons List Berurutan (1..16) -->
          <div class="materi-lesson-list" id="materi-lesson-items">
            <div class="irodori-curriculum-overview">
              <div class="irodori-overview-top">
                <div>
                  <h2 class="irodori-curriculum-heading" id="materi-group-name">Pengetahuan Umum Jepang</h2>
                  <p class="irodori-curriculum-desc">19 modul tematik terstruktur berorientasi kemampuan komunikasi praktis (Can-do) di Jepang.</p>
                </div>
                <div class="irodori-progress-stat">
                  <span>Progres: <strong id="materi-progress-count">0</strong> / 16 Selesai (<span id="materi-progress-pct">0</span>%)</span>
                </div>
              </div>
              <div class="irodori-progress-track">
                <div class="irodori-progress-fill" id="materi-progress-bar" style="width: 0%;"></div>
              </div>
            </div>

            <div class="irodori-topic-milestone">
              <span class="irodori-topic-badge">TOPIC 01</span>
              <h3 class="irodori-topic-title">Fondasi Bahasa &amp; Budaya Jepang</h3>
              <span class="irodori-topic-sub">Pelajaran 1 – 3</span>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-1" onclick="openLesson(1)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-1"><span class="node-num">01</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 1</span>
                  <span class="irodori-time-badge">15 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Etika, Budaya &amp; Kebiasaan Unik Masyarakat Jepang</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Tata krama dasar, etika membungkuk, aturan ruangan, dan norma publik Jepang.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-1"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-2" onclick="openLesson(2)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-2"><span class="node-num">02</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 2</span>
                  <span class="irodori-time-badge">20 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Mengenal 3 Aksara Jepang (Hiragana, Katakana, Kanji)</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Pengenalan Hiragana, Katakana, Kanji, dan aturan penulisan dasar.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-2"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-3" onclick="openLesson(3)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-3"><span class="node-num">03</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 3</span>
                  <span class="irodori-time-badge">15 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Aisatsu (Sapaan Harian, Kata Sakti &amp; Respons Obrolan)</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Sapaan harian, etika percakapan santun, dan respons obrolan natural.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-3"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-topic-milestone">
              <span class="irodori-topic-badge">TOPIC 02</span>
              <h3 class="irodori-topic-title">Perkenalan Diri &amp; Lingkungan Belajar</h3>
              <span class="irodori-topic-sub">Pelajaran 4 – 6</span>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-4" onclick="openLesson(4)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-4"><span class="node-num">04</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 4</span>
                  <span class="irodori-time-badge">18 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Kalimat Pengenalan Diri (Jikoshoukai) &amp; Keluarga (Kazoku)</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Pola perkenalan diri, struktur kalimat dasar desu, dan sebutan keluarga.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-4"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-5" onclick="openLesson(5)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-5"><span class="node-num">05</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 5</span>
                  <span class="irodori-time-badge">15 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Kata Tunjuk &amp; Kehidupan Sekolah (Benda di Kelas)</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Kata tunjuk benda, lokasi, dan kosakata peralatan ruang kelas.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-5"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-6" onclick="openLesson(6)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-6"><span class="node-num">06</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 6</span>
                  <span class="irodori-time-badge">15 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Keberadaan: Arimasu dan Imasu</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Perbedaan keberadaan benda mati (arimasu) dan makhluk bernyawa (imasu).</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-6"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-topic-milestone">
              <span class="irodori-topic-badge">TOPIC 03</span>
              <h3 class="irodori-topic-title">Karakter, Minat &amp; Satuan Waktu</h3>
              <span class="irodori-topic-sub">Pelajaran 7 – 9</span>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-7" onclick="openLesson(7)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-7"><span class="node-num">07</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 7</span>
                  <span class="irodori-time-badge">15 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Kata Sifat (Keiyoushi): Rasa, Harga, dan Suasana</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Membedakan i-keiyoushi dan na-keiyoushi dalam kalimat predikat dan modifikasi kata benda.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-7"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-8" onclick="openLesson(8)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-8"><span class="node-num">08</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 8</span>
                  <span class="irodori-time-badge">15 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Kesukaan (Suki/Kirai), Hobi &amp; Kemampuan (Dekimasu)</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Menyatakan kesukaan, ketidaksukaan, hobi, dan tingkat kemahiran praktis.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-8"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-9" onclick="openLesson(9)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-9"><span class="node-num">09</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 9</span>
                  <span class="irodori-time-badge">20 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Angka, Harga Yen, Jam &amp; Kalender (Hari &amp; Tanggal)</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Membaca bilangan ratusan/ribuan/puluh ribuan (man), harga barang, jam-menit, dan tanggal.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-9"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-topic-milestone">
              <span class="irodori-topic-badge">TOPIC 04</span>
              <h3 class="irodori-topic-title">Aktivitas Harian &amp; Navigasi Praktis</h3>
              <span class="irodori-topic-sub">Pelajaran 10 – 12</span>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-10" onclick="openLesson(10)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-10"><span class="node-num">10</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 10</span>
                  <span class="irodori-time-badge">20 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Aktivitas Harian, Kata Kerja Dasar &amp; Fungsi Partikel</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Bentuk kata kerja ~masu/~masen/~mashita dan penerapan partikel wo, de, ni, he.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-10"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-11" onclick="openLesson(11)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-11"><span class="node-num">11</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 11</span>
                  <span class="irodori-time-badge">18 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Keinginan ("Ingin"), Ajakan ("Ayo") &amp; Izin/Larangan ("Boleh / Tidak Boleh")</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Menyatakan keinginan (~tai), ajakan ramah (~mashou / ~masenka), dan izin (~temo ii desu).</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-11"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-12" onclick="openLesson(12)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-12"><span class="node-num">12</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 12</span>
                  <span class="irodori-time-badge">18 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Menanyakan Arah, Posisi &amp; Navigasi Transportasi Jepang</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Menanyakan rute perjalanan, membaca peta posisi (migi, hidari, mae, ushiro), dan tiket kereta.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-12"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-topic-milestone">
              <span class="irodori-topic-badge">TOPIC 05</span>
              <h3 class="irodori-topic-title">Eksplorasi Kehidupan &amp; Budaya Jepang</h3>
              <span class="irodori-topic-sub">Pelajaran 13 – 16</span>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-13" onclick="openLesson(13)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-13"><span class="node-num">13</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 13</span>
                  <span class="irodori-time-badge">18 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Survival Kuliner, Restoran &amp; Konbini (Minimarket Jepang)</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Cara memesan makanan di kedai, etika makan, dan layanan khas minimarket Konbini.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-13"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-14" onclick="openLesson(14)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-14"><span class="node-num">14</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 14</span>
                  <span class="irodori-time-badge">18 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Belanja, Kendala Bahasa &amp; Situasi Darurat</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Frasa transaksi belanja, penanganan kendala komunikasi, dan bantuan darurat.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-14"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-15" onclick="openLesson(15)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-15"><span class="node-num">15</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 15</span>
                  <span class="irodori-time-badge">20 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Jelajah Kota Ikonik &amp; Destinasi Populer Jepang</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Gambaran kota-kota utama dan ragam kebudayaan daerah di Jepang.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-15"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>

            <div class="irodori-lesson-card" id="lesson-card-16" onclick="openLesson(16)">
              <div class="irodori-card-spine">
                <div class="irodori-step-node" id="lesson-node-16"><span class="node-num">16</span></div>
              </div>
              <div class="irodori-card-content">
                <div class="irodori-card-topbar">
                  <span class="irodori-lesson-kicker">Pelajaran 16</span>
                  <span class="irodori-time-badge">20 menit</span>
                </div>
                <h4 class="irodori-lesson-title">Empat Musim (Shiki), Budaya Tradisional &amp; Teknologi Unik Jepang</h4>
                <div class="irodori-cando-card">
                  <span class="irodori-cando-chip">Can-do</span>
                  <p class="irodori-cando-desc">Karakteristik empat musim, tradisi khas, dan budaya kehidupan harian.</p>
                </div>
                <div class="irodori-card-bottom">
                  <div class="irodori-status-wrap" id="lesson-status-16"><span class="irodori-status-tag status-ready">Siap Dipelajari</span></div>
                  <div class="irodori-card-arrow"><span>Buka</span><svg viewBox="0 0 24 24" class="irodori-arrow-svg"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></div>
                </div>
              </div>
            </div>
          </div>

          </div>
      </div>

          </div>
      </div>

      <!-- 2. DETAIL LESSON VIEW (9-STEP STEPPER NIHONGOTOJAPAN) -->
      <div id="materi-lesson-view" class="materi-lesson-view">
        <div class="materi-page-container">
          <!-- Top Navigation Header -->
          <div class="lesson-nav-top">
            <button class="btn-back-catalog" onclick="closeLessonToCatalog()" title="Kembali ke Daftar Modul">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              <span>Daftar Modul</span>
            </button>

            <div class="lesson-top-meta" id="lesson-top-title-text">
              <span class="lesson-chapter-label">Pelajaran 1</span>
            </div>
          </div>

          <!-- HORIZONTAL STEPPER NAVIGATION TABS (GAYA NIHONGOTOJAPAN) -->
          <div class="nihongo-stepper-container">
            <div class="nihongo-stepper-scroll" id="nihongo-stepper-tabs">
              <!-- Rendered dynamically by js/materi.js -->
            </div>
          </div>

          <!-- DYNAMIC STEP BODY -->
          <div id="lesson-active-step-container" class="lesson-active-step-container">
            <!-- Rendered dynamically by js/materi.js -->
          </div>

          <!-- HIDDEN ASSET TEMPLATES (COMIC 4-PANELS & BEDAH KALIMAT) -->
          <div id="comic-panels-source" style="display:none !important">
          <!-- STEP 2: KOMIK CERITA (SEDERHANA & BERSIH) -->
          <div class="lesson-step-content" id="step-content-komik">
            <div class="manga-book-container">
              <!-- Manga Header Sederhana -->
              <div class="manga-book-header" style="margin-bottom:1.2rem; padding-bottom:0.8rem;">
                <div class="manga-title-wrap">
                  <span class="manga-badge-brand">Langkah 2 • Komik</span>
                  <h2>Pengalaman pertama Rin di Jepang</h2>
                  <p style="color:#64748B; font-size:0.92rem; margin:0.3rem 0 0 0;">Rin si shiba akhirnya tiba di Jepang, dengan surat tua kakeknya dan sebuah foto lama di dalam ranselnya!</p>
                </div>
              </div>

              <!-- 4-Panel Manga Strip List (Bersih & Fokus pada Gambar) -->
              <div class="manga-panel-list">

                <!-- PANEL 1: KEDATANGAN DI TOKYO -->
                <div class="manga-panel-item">
                  <div class="manga-panel-topbar bar-station">
                    <span class="manga-panel-tag">Panel 1</span>
                    <span>Pertama kali Rin ke Jepang...</span>
                  </div>
                  <div class="manga-panel-art-wrap">
                    <svg viewBox="0 0 700 360" class="manga-panel-svg" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="p1Sky" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#38BDF8"/>
                          <stop offset="60%" stop-color="#BAE6FD"/>
                          <stop offset="100%" stop-color="#F0F9FF"/>
                        </linearGradient>
                        <linearGradient id="p1Building" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#FEF3C7"/>
                          <stop offset="100%" stop-color="#FDE68A"/>
                        </linearGradient>
                        <linearGradient id="p1Jihanki" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stop-color="#3B82F6"/>
                          <stop offset="100%" stop-color="#1D4ED8"/>
                        </linearGradient>
                        <linearGradient id="p1Blossom" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stop-color="#F472B6"/>
                          <stop offset="100%" stop-color="#FDA4AF"/>
                        </linearGradient>
                        <linearGradient id="p1Suitcase" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#94A3B8"/>
                          <stop offset="100%" stop-color="#475569"/>
                        </linearGradient>
                      </defs>

                      <!-- Sky Background -->
                      <rect width="700" height="240" fill="url(#p1Sky)"/>

                      <!-- Tokyo Tower & Distant Skyline -->
                      <path d="M520 220 L532 110 L534 110 L546 220 Z" fill="#FDA4AF" opacity="0.6"/>
                      <line x1="533" y1="110" x2="533" y2="85" stroke="#F43F5E" stroke-width="2" opacity="0.7"/>
                      <rect x="470" y="150" width="35" height="70" fill="#CBD5E1" opacity="0.5"/>
                      <rect x="560" y="160" width="45" height="60" fill="#CBD5E1" opacity="0.5"/>

                      <!-- Clouds -->
                      <ellipse cx="160" cy="65" rx="55" ry="20" fill="#FFFFFF" opacity="0.9"/>
                      <ellipse cx="190" cy="55" rx="40" ry="22" fill="#FFFFFF" opacity="0.9"/>
                      <ellipse cx="420" cy="80" rx="65" ry="22" fill="#FFFFFF" opacity="0.85"/>
                      <ellipse cx="460" cy="70" rx="45" ry="24" fill="#FFFFFF" opacity="0.85"/>

                      <!-- Japanese Houses & Stores Background -->
                      <rect x="0" y="110" width="180" height="110" fill="#F1F5F9"/>
                      <polygon points="-10,110 90,70 190,110" fill="#334155"/>
                      <rect x="25" y="130" width="55" height="50" fill="#FEF08A" stroke="#78350F" stroke-width="2"/>
                      <line x1="52" y1="130" x2="52" y2="180" stroke="#78350F" stroke-width="2"/>
                      <line x1="25" y1="155" x2="80" y2="155" stroke="#78350F" stroke-width="2"/>

                      <rect x="180" y="125" width="220" height="95" fill="url(#p1Building)"/>
                      <polygon points="170,125 290,92 410,125" fill="#1E293B"/>
                      <rect x="200" y="145" width="80" height="75" fill="#FFFFFF" stroke="#9A3412" stroke-width="2"/>
                      <line x1="240" y1="145" x2="240" y2="220" stroke="#9A3412" stroke-width="2"/>
                      <rect x="300" y="145" width="75" height="55" fill="#FEF08A" stroke="#9A3412" stroke-width="2"/>

                      <rect x="400" y="115" width="300" height="105" fill="#E2E8F0"/>
                      <polygon points="390,115 550,80 710,115" fill="#475569"/>

                      <!-- Telephone Pole (Denchu) with Wires -->
                      <rect x="155" y="40" width="8" height="180" fill="#64748B"/>
                      <rect x="140" y="60" width="38" height="5" fill="#475569"/>
                      <rect x="145" y="80" width="28" height="4" fill="#475569"/>
                      <path d="M-20 62 Q155 75 350 64 T720 70" fill="none" stroke="#334155" stroke-width="1.8"/>
                      <path d="M-20 82 Q155 95 400 85 T720 90" fill="none" stroke="#334155" stroke-width="1.4"/>

                      <!-- Street & Sidewalk Ground -->
                      <rect x="0" y="220" width="700" height="140" fill="#94A3B8"/>
                      <rect x="0" y="220" width="700" height="25" fill="#CBD5E1"/>
                      <line x1="0" y1="245" x2="700" y2="245" stroke="#64748B" stroke-width="3"/>
                      <rect x="0" y="238" width="700" height="5" fill="#F59E0B"/>

                      <!-- Vending Machine (Jihanki) on Right -->
                      <rect x="580" y="130" width="65" height="105" rx="5" fill="url(#p1Jihanki)" stroke="#1E3A8A" stroke-width="2"/>
                      <rect x="588" y="140" width="49" height="35" rx="3" fill="#FFFFFF"/>
                      <circle cx="595" cy="150" r="4" fill="#EF4444"/>
                      <circle cx="605" cy="150" r="4" fill="#10B981"/>
                      <circle cx="615" cy="150" r="4" fill="#F59E0B"/>
                      <circle cx="625" cy="150" r="4" fill="#3B82F6"/>
                      <circle cx="595" cy="165" r="4" fill="#8B5CF6"/>
                      <circle cx="605" cy="165" r="4" fill="#06B6D4"/>
                      <circle cx="615" cy="165" r="4" fill="#EC4899"/>
                      <circle cx="625" cy="165" r="4" fill="#10B981"/>
                      <rect x="592" y="205" width="41" height="20" rx="3" fill="#1E293B"/>

                      <!-- Parked City Bicycle -->
                      <circle cx="510" cy="235" r="18" fill="none" stroke="#334155" stroke-width="2.5"/>
                      <circle cx="550" cy="235" r="18" fill="none" stroke="#334155" stroke-width="2.5"/>
                      <path d="M510 235 L530 235 L545 215 L525 215 Z" fill="none" stroke="#0284C7" stroke-width="3"/>
                      <line x1="545" y1="215" x2="550" y2="235" stroke="#0284C7" stroke-width="3"/>
                      <line x1="525" y1="215" x2="520" y2="205" stroke="#334155" stroke-width="3"/>
                      <line x1="515" y1="205" x2="525" y2="205" stroke="#1E293B" stroke-width="4"/>
                      <rect x="546" y="205" width="12" height="10" fill="#E2E8F0" stroke="#475569" stroke-width="1.5"/>

                      <!-- Cherry Blossom Tree on Left -->
                      <path d="M-20 235 Q30 180 50 100 Q60 50 90 20" fill="none" stroke="#78350F" stroke-width="16" stroke-linecap="round"/>
                      <path d="M45 130 Q80 110 110 80" fill="none" stroke="#78350F" stroke-width="8" stroke-linecap="round"/>
                      <circle cx="70" cy="35" r="28" fill="url(#p1Blossom)"/>
                      <circle cx="105" cy="45" r="32" fill="url(#p1Blossom)"/>
                      <circle cx="50" cy="70" r="26" fill="url(#p1Blossom)"/>
                      <circle cx="120" cy="85" r="24" fill="url(#p1Blossom)"/>
                      <circle cx="85" cy="65" r="30" fill="#FBCFE8"/>
                      <!-- Drifting Sakura Petals -->
                      <path d="M140 100 Q150 95 155 105 Q145 115 140 100 Z" fill="#F472B6"/>
                      <path d="M220 120 Q230 115 235 125 Q225 135 220 120 Z" fill="#F472B6"/>
                      <path d="M320 90 Q330 85 335 95 Q325 105 320 90 Z" fill="#FDA4AF"/>

                      <!-- Kenji Character -->
                      <ellipse cx="330" cy="335" rx="42" ry="10" fill="#475569" opacity="0.4"/>
                      <ellipse cx="400" cy="338" rx="22" ry="7" fill="#475569" opacity="0.4"/>

                      <!-- Trolley Suitcase -->
                      <rect x="385" y="270" width="34" height="58" rx="6" fill="url(#p1Suitcase)" stroke="#1E293B" stroke-width="2"/>
                      <line x1="392" y1="270" x2="392" y2="320" stroke="#CBD5E1" stroke-width="2"/>
                      <line x1="412" y1="270" x2="412" y2="320" stroke="#CBD5E1" stroke-width="2"/>
                      <path d="M397 270 L397 235 L407 235 L407 270" fill="none" stroke="#1E293B" stroke-width="3"/>
                      <rect x="394" y="232" width="16" height="5" rx="2" fill="#D9383A"/>
                      <circle cx="392" cy="330" r="5" fill="#1E293B"/>
                      <circle cx="412" cy="330" r="5" fill="#1E293B"/>

                      <!-- Kenji Body -->
                      <rect x="296" y="222" width="22" height="38" rx="8" fill="#B45309" stroke="#78350F" stroke-width="2"/>
                      <path d="M318 275 L310 325 L325 330" fill="none" stroke="#1E3A8A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M336 275 L346 322 L360 326" fill="none" stroke="#1E3A8A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                      <ellipse cx="320" cy="330" rx="12" ry="6" fill="#EF4444"/>
                      <ellipse cx="355" cy="326" rx="12" ry="6" fill="#EF4444"/>

                      <rect x="312" y="215" width="34" height="65" rx="8" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2"/>
                      <polygon points="324,215 334,215 331,250 327,250" fill="#FFFFFF"/>
                      <path d="M320 215 Q318 240 322 265" fill="none" stroke="#B45309" stroke-width="4"/>

                      <path d="M340 225 Q375 235 397 235" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>
                      <path d="M315 225 Q295 240 305 260" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>

                      <circle cx="332" cy="185" r="24" fill="#FFEDD5"/>
                      <ellipse cx="318" cy="192" rx="4" ry="2" fill="#FDA4AF"/>
                      <ellipse cx="344" cy="192" rx="4" ry="2" fill="#FDA4AF"/>
                      <ellipse cx="322" cy="182" rx="3.5" ry="5.5" fill="#1E293B"/>
                      <circle cx="323" cy="180" r="1.5" fill="#FFFFFF"/>
                      <ellipse cx="342" cy="182" rx="3.5" ry="5.5" fill="#1E293B"/>
                      <circle cx="343" cy="180" r="1.5" fill="#FFFFFF"/>
                      <path d="M328 193 Q332 201 336 193 Z" fill="#EF4444"/>

                      <path d="M310 180 Q305 160 328 158 Q355 158 355 180 Q350 166 332 168 Q315 168 310 180 Z" fill="#78350F"/>
                      <path d="M312 170 Q332 150 352 170 Z" fill="#DC2626"/>
                      <path d="M348 168 Q368 165 372 173 Q355 174 348 168 Z" fill="#991B1B"/>

                      <!-- COMIC SPEECH BUBBLE (SINGKAT & JELAS) -->
                      <g transform="translate(190, 20)">
                        <rect x="0" y="0" width="220" height="52" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="120,52 130,64 138,52" fill="#FFFFFF"/>
                        <polyline points="120,52 130,64 138,52" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
                        <line x1="121" y1="52" x2="137" y2="52" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="14" y="20" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#EA580C"> Rin</text>
                        <text x="14" y="38" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="13.5" fill="#0F172A">Wah~ akhirnya di Jepang!</text>
                      </g>
                    </svg>
                    <div class="manga-panel-num-tag">1</div>
                  </div>
                </div>

                <!-- PANEL 2: KEDAI RAMEN (KATAKANA) -->
                <div class="manga-panel-item">
                  <div class="manga-panel-topbar bar-ramen">
                    <span class="manga-panel-tag">Panel 2</span>
                    <span>Kedai Ramen</span>
                  </div>
                  <div class="manga-panel-art-wrap">
                    <svg viewBox="0 0 700 360" class="manga-panel-svg" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="p2Roof" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#334155"/>
                          <stop offset="100%" stop-color="#1E293B"/>
                        </linearGradient>
                        <linearGradient id="p2SignWood" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stop-color="#FDE68A"/>
                          <stop offset="50%" stop-color="#FEF3C7"/>
                          <stop offset="100%" stop-color="#FCD34D"/>
                        </linearGradient>
                        <linearGradient id="p2Lantern" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stop-color="#EF4444"/>
                          <stop offset="60%" stop-color="#DC2626"/>
                          <stop offset="100%" stop-color="#991B1B"/>
                        </linearGradient>
                      </defs>

                      <rect width="700" height="240" fill="#FEF9C3" opacity="0.5"/>

                      <!-- Ramen Storefront -->
                      <rect x="140" y="70" width="420" height="170" fill="#78350F"/>
                      <polygon points="100,70 350,25 600,70" fill="url(#p2Roof)"/>
                      <polygon points="80,80 350,35 620,80" fill="#0F172A"/>

                      <!-- Plang: ラーメン -->
                      <rect x="230" y="80" width="240" height="65" rx="8" fill="url(#p2SignWood)" stroke="#92400E" stroke-width="4"/>
                      <text x="350" y="125" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="36" fill="#78350F" text-anchor="middle" letter-spacing="4">ラーメン</text>

                      <!-- Noren Curtains -->
                      <rect x="220" y="150" width="80" height="65" fill="#1E3A8A"/>
                      <rect x="310" y="150" width="80" height="65" fill="#1E3A8A"/>
                      <rect x="400" y="150" width="80" height="65" fill="#1E3A8A"/>
                      <circle cx="260" cy="180" r="12" fill="none" stroke="#FFFFFF" stroke-width="3"/>
                      <circle cx="350" cy="180" r="12" fill="none" stroke="#FFFFFF" stroke-width="3"/>
                      <circle cx="440" cy="180" r="12" fill="none" stroke="#FFFFFF" stroke-width="3"/>

                      <!-- Lanterns -->
                      <ellipse cx="177" cy="140" rx="22" ry="32" fill="url(#p2Lantern)"/>
                      <text x="177" y="146" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="16" fill="#FEF2F2" text-anchor="middle">拉麺</text>
                      <ellipse cx="527" cy="140" rx="22" ry="32" fill="url(#p2Lantern)"/>
                      <text x="527" y="146" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="16" fill="#FEF2F2" text-anchor="middle">拉麺</text>

                      <!-- Ground -->
                      <rect x="0" y="240" width="700" height="120" fill="#CBD5E1"/>

                      <!-- Stool with Steaming Ramen Bowl -->
                      <rect x="330" y="240" width="40" height="45" rx="3" fill="#B45309"/>
                      <ellipse cx="350" cy="240" rx="25" ry="12" fill="#1E293B"/>
                      <ellipse cx="350" cy="238" rx="21" ry="8" fill="#F59E0B"/>
                      <circle cx="344" cy="237" r="5" fill="#FFFFFF"/>
                      <circle cx="344" cy="237" r="3" fill="none" stroke="#EC4899" stroke-width="1.5"/>
                      <ellipse cx="356" cy="236" rx="4" ry="3" fill="#FFFFFF"/>
                      <circle cx="356" cy="236" r="2" fill="#F97316"/>
                      <path d="M345 228 Q340 215 348 205 Q355 195 348 185" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.8" stroke-linecap="round"/>
                      <path d="M355 228 Q362 215 355 205 Q348 195 356 185" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.8" stroke-linecap="round"/>

                      <!-- Kenji (Bingung) -->
                      <ellipse cx="220" cy="335" rx="32" ry="8" fill="#475569" opacity="0.35"/>
                      <line x1="212" y1="275" x2="208" y2="330" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <line x1="228" y1="275" x2="232" y2="330" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <ellipse cx="206" cy="332" rx="10" ry="5" fill="#EF4444"/>
                      <ellipse cx="234" cy="332" rx="10" ry="5" fill="#EF4444"/>
                      <rect x="204" y="215" width="32" height="62" rx="8" fill="#3B82F6"/>
                      <path d="M206 225 Q188 205 204 180" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>
                      <path d="M234 225 Q245 240 240 260" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>
                      <circle cx="220" cy="182" r="23" fill="#FFEDD5"/>
                      <ellipse cx="210" cy="190" rx="3" ry="2" fill="#FDA4AF"/>
                      <ellipse cx="230" cy="190" rx="3" ry="2" fill="#FDA4AF"/>
                      <circle cx="212" cy="180" r="3.5" fill="#1E293B"/>
                      <circle cx="228" cy="180" r="3.5" fill="#1E293B"/>
                      <path d="M214 195 Q220 192 226 195" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
                      <path d="M202 176 Q198 156 220 155 Q242 155 242 176 Z" fill="#78350F"/>
                      <g transform="translate(165, 140)">
                        <circle cx="16" cy="16" r="16" fill="#FEF08A" stroke="#EAB308" stroke-width="2"/>
                        <text x="16" y="23" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="20" fill="#B45309" text-anchor="middle">?</text>
                      </g>

                      <!-- Sensei Tanaka (Menunjuk Plang) -->
                      <ellipse cx="480" cy="335" rx="34" ry="8" fill="#475569" opacity="0.35"/>
                      <line x1="472" y1="270" x2="470" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <line x1="488" y1="270" x2="490" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <ellipse cx="468" cy="332" rx="10" ry="5" fill="#1E293B"/>
                      <ellipse cx="492" cy="332" rx="10" ry="5" fill="#1E293B"/>
                      <rect x="464" y="210" width="34" height="65" rx="8" fill="#15803D" stroke="#14532D" stroke-width="2"/>
                      <polygon points="475,210 487,210 484,240 478,240" fill="#FFFFFF"/>
                      <polygon points="480,215 483,215 482,245 480,245" fill="#DC2626"/>
                      <path d="M466 220 L420 170" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <line x1="422" y1="172" x2="380" y2="135" stroke="#B45309" stroke-width="3.5" stroke-linecap="round"/>
                      <circle cx="379" cy="134" r="4" fill="#DC2626"/>
                      <circle cx="482" cy="178" r="23" fill="#FFEDD5"/>
                      <circle cx="475" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <circle cx="489" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <path d="M478 190 Q482 196 486 190" fill="none" stroke="#B91C1C" stroke-width="2.5" stroke-linecap="round"/>
                      <path d="M464 172 Q460 152 482 152 Q504 152 502 172 Z" fill="#1E293B"/>

                      <!-- BUBBLE RIN -->
                      <g transform="translate(30, 20)">
                        <rect x="0" y="0" width="230" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="170,48 180,60 188,48" fill="#FFFFFF"/>
                        <polyline points="170,48 180,60 188,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="171" y1="48" x2="187" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#EA580C"> Rin</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="12.5" fill="#0F172A">Huruf kotak itu... nggak kebaca!</text>
                      </g>

                      <!-- BUBBLE SENSEI TANAKA -->
                      <g transform="translate(425, 20)">
                        <rect x="0" y="0" width="245" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="70,48 60,60 52,48" fill="#FFFFFF"/>
                        <polyline points="70,48 60,60 52,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="53" y1="48" x2="69" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#D9383A"> Sensei Tanaka</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="12.5" fill="#0F172A">Itu aksara Katakana: ラーメン dibaca ramen.</text>
                      </g>
                    </svg>
                    <div class="manga-panel-num-tag">2</div>
                  </div>
                </div>

                <!-- PANEL 3: STASIUN KERETA (KANJI) -->
                <div class="manga-panel-item">
                  <div class="manga-panel-topbar bar-kanji">
                    <span class="manga-panel-tag">Panel 3</span>
                    <span>Stasiun Kereta</span>
                  </div>
                  <div class="manga-panel-art-wrap">
                    <svg viewBox="0 0 700 360" class="manga-panel-svg" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="p3Train" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#F8FAFC"/>
                          <stop offset="100%" stop-color="#E2E8F0"/>
                        </linearGradient>
                      </defs>

                      <rect width="700" height="150" fill="#E0F2FE"/>
                      <rect x="0" y="0" width="700" height="28" fill="#334155"/>

                      <!-- Plang: 東京 -->
                      <g transform="translate(200, 35)">
                        <line x1="50" y1="-10" x2="50" y2="10" stroke="#0F172A" stroke-width="3"/>
                        <line x1="250" y1="-10" x2="250" y2="10" stroke="#0F172A" stroke-width="3"/>
                        <rect x="0" y="10" width="300" height="78" rx="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
                        <rect x="10" y="18" width="280" height="7" fill="#10B981" rx="2"/>
                        <text x="150" y="56" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="34" fill="#0F172A" text-anchor="middle" letter-spacing="8">東京</text>
                        <text x="150" y="74" font-family="'Noto Sans JP', sans-serif" font-weight="700" font-size="12" fill="#475569" text-anchor="middle">とうきょう • TOKYO</text>
                      </g>

                      <!-- Train -->
                      <rect x="420" y="125" width="300" height="145" rx="12" fill="url(#p3Train)" stroke="#334155" stroke-width="3"/>
                      <rect x="420" y="185" width="300" height="18" fill="#10B981"/>
                      <rect x="440" y="140" width="70" height="38" rx="5" fill="#38BDF8" stroke="#0369A1" stroke-width="2"/>
                      <rect x="530" y="140" width="70" height="38" rx="5" fill="#38BDF8" stroke="#0369A1" stroke-width="2"/>

                      <!-- Platform -->
                      <rect x="0" y="240" width="700" height="120" fill="#94A3B8"/>
                      <rect x="0" y="255" width="700" height="14" fill="#F59E0B"/>

                      <!-- Kenji Lompat Senang -->
                      <ellipse cx="210" cy="340" rx="28" ry="7" fill="#475569" opacity="0.3"/>
                      <path d="M202 265 L190 295 L180 290" fill="none" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <path d="M218 265 L230 295 L242 290" fill="none" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <rect x="195" y="200" width="30" height="65" rx="8" fill="#3B82F6"/>
                      <path d="M198 215 L170 175" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>
                      <path d="M222 215 L250 175" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>
                      <circle cx="210" cy="165" r="23" fill="#FFEDD5"/>
                      <polygon points="202,160 204,164 208,164 205,167 206,171 202,168 198,171 199,167 196,164 200,164" fill="#EAB308"/>
                      <polygon points="218,160 220,164 224,164 221,167 222,171 218,168 214,171 215,167 212,164 216,164" fill="#EAB308"/>
                      <path d="M205 174 Q210 183 215 174 Z" fill="#DC2626"/>
                      <path d="M192 160 Q188 140 210 138 Q232 138 230 160 Z" fill="#78350F"/>

                      <!-- Sensei Jempol Ganda -->
                      <ellipse cx="360" cy="335" rx="32" ry="8" fill="#475569" opacity="0.35"/>
                      <line x1="352" y1="270" x2="350" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <line x1="368" y1="270" x2="370" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <rect x="344" y="210" width="34" height="65" rx="8" fill="#15803D" stroke="#14532D" stroke-width="2"/>
                      <path d="M346 220 Q330 230 332 215" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <circle cx="332" cy="212" r="5" fill="#FFEDD5"/>
                      <path d="M376 220 Q392 230 390 215" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <circle cx="390" cy="212" r="5" fill="#FFEDD5"/>
                      <circle cx="362" cy="178" r="23" fill="#FFEDD5"/>
                      <circle cx="355" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <circle cx="369" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <path d="M358 190 Q362 196 366 190" fill="none" stroke="#B91C1C" stroke-width="2.5" stroke-linecap="round"/>
                      <path d="M344 172 Q340 152 362 152 Q384 152 382 172 Z" fill="#1E293B"/>

                      <!-- BUBBLE RIN -->
                      <g transform="translate(20, 18)">
                        <rect x="0" y="0" width="225" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="150,48 160,60 170,48" fill="#FFFFFF"/>
                        <polyline points="150,48 160,60 170,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="151" y1="48" x2="169" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#EA580C"> Rin</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="12.5" fill="#0F172A">Yang ini aku bisa baca! Tokyo!</text>
                      </g>

                      <!-- BUBBLE SENSEI TANAKA -->
                      <g transform="translate(425, 18)">
                        <rect x="0" y="0" width="245" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="40,48 30,60 24,48" fill="#FFFFFF"/>
                        <polyline points="40,48 30,60 24,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="25" y1="48" x2="39" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#D9383A"> Sensei Tanaka</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="12.5" fill="#0F172A">Itu aksara Kanji, tiap lambang memiliki makna.</text>
                      </g>
                    </svg>
                    <div class="manga-panel-num-tag">3</div>
                  </div>
                </div>

                <!-- PANEL 4: RESTORAN SUSHI (HIRAGANA) -->
                <div class="manga-panel-item">
                  <div class="manga-panel-topbar bar-sushi">
                    <span class="manga-panel-tag">Panel 4</span>
                    <span>Kedai Sushi</span>
                  </div>
                  <div class="manga-panel-art-wrap">
                    <svg viewBox="0 0 700 360" class="manga-panel-svg" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="p4Noren" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#166534"/>
                          <stop offset="100%" stop-color="#14532D"/>
                        </linearGradient>
                        <linearGradient id="p4Wood" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stop-color="#D97706"/>
                          <stop offset="50%" stop-color="#FBBF24"/>
                          <stop offset="100%" stop-color="#B45309"/>
                        </linearGradient>
                      </defs>

                      <rect width="700" height="230" fill="#FEF3C7" opacity="0.4"/>
                      <rect x="150" y="80" width="400" height="160" fill="#78350F"/>
                      <polygon points="110,80 350,38 590,80" fill="#1E293B"/>

                      <!-- Plang: すし -->
                      <rect x="250" y="85" width="200" height="60" rx="6" fill="url(#p4Wood)" stroke="#78350F" stroke-width="3"/>
                      <text x="350" y="128" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="36" fill="#78350F" text-anchor="middle" letter-spacing="8">すし</text>

                      <!-- Noren & Lantern -->
                      <rect x="230" y="150" width="75" height="60" fill="url(#p4Noren)"/>
                      <rect x="315" y="150" width="75" height="60" fill="url(#p4Noren)"/>
                      <rect x="400" y="150" width="75" height="60" fill="url(#p4Noren)"/>
                      <ellipse cx="195" cy="140" rx="18" ry="26" fill="#DC2626"/>
                      <text x="195" y="146" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="14" fill="#FFFFFF" text-anchor="middle">寿し</text>

                      <!-- Ground & Counter -->
                      <rect x="0" y="240" width="700" height="120" fill="#E2E8F0"/>
                      <rect x="420" y="225" width="90" height="35" rx="4" fill="#B45309"/>
                      <rect x="430" y="220" width="70" height="10" rx="2" fill="#FDE68A" stroke="#78350F" stroke-width="1.5"/>
                      <rect x="435" y="213" width="18" height="9" rx="3" fill="#EA580C"/>
                      <rect x="458" y="213" width="18" height="9" rx="3" fill="#B91C1C"/>
                      <rect x="479" y="213" width="18" height="9" rx="3" fill="#EAB308"/>

                      <!-- Kenji Pusing (Mata Spiral) -->
                      <ellipse cx="230" cy="335" rx="34" ry="8" fill="#475569" opacity="0.35"/>
                      <line x1="222" y1="275" x2="216" y2="330" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <line x1="238" y1="275" x2="244" y2="330" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <rect x="214" y="215" width="32" height="62" rx="8" fill="#3B82F6"/>
                      <path d="M216 230 L205 200 L212 192" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <path d="M244 230 L255 200 L248 192" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <circle cx="230" cy="182" r="23" fill="#FFEDD5"/>
                      <!-- Spiral eyes -->
                      <path d="M220 180 A3 3 0 0 1 223 183 A5 5 0 0 1 217 184 A7 7 0 0 1 224 176" fill="none" stroke="#1E293B" stroke-width="2"/>
                      <path d="M236 180 A3 3 0 0 1 239 183 A5 5 0 0 1 233 184 A7 7 0 0 1 240 176" fill="none" stroke="#1E293B" stroke-width="2"/>
                      <path d="M224 196 Q228 193 232 196 Q236 199 240 196" fill="none" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
                      <ellipse cx="230" cy="150" rx="16" ry="6" fill="none" stroke="#EAB308" stroke-width="2"/>
                      <path d="M212 176 Q208 156 230 155 Q252 155 252 176 Z" fill="#78350F"/>

                      <!-- Sensei Senyum Ramah -->
                      <ellipse cx="360" cy="335" rx="32" ry="8" fill="#475569" opacity="0.35"/>
                      <line x1="352" y1="270" x2="350" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <line x1="368" y1="270" x2="370" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <rect x="344" y="210" width="34" height="65" rx="8" fill="#15803D" stroke="#14532D" stroke-width="2"/>
                      <path d="M346 220 Q290 220 252 222" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <circle cx="362" cy="178" r="23" fill="#FFEDD5"/>
                      <circle cx="355" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <circle cx="369" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <path d="M352 176 Q355 172 358 176" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <path d="M366 176 Q369 172 372 176" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <path d="M358 190 Q362 196 366 190" fill="none" stroke="#B91C1C" stroke-width="2.5" stroke-linecap="round"/>
                      <path d="M344 172 Q340 152 362 152 Q384 152 382 172 Z" fill="#1E293B"/>

                      <!-- BUBBLE RIN -->
                      <g transform="translate(25, 20)">
                        <rect x="0" y="0" width="230" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="160,48 170,60 178,48" fill="#FFFFFF"/>
                        <polyline points="160,48 170,60 178,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="161" y1="48" x2="177" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#EA580C"> Rin</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="12.5" fill="#0F172A">Bentuk melengkung ini aksara apa?</text>
                      </g>

                      <!-- BUBBLE SENSEI TANAKA -->
                      <g transform="translate(425, 20)">
                        <rect x="0" y="0" width="245" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="50,48 40,60 32,48" fill="#FFFFFF"/>
                        <polyline points="50,48 40,60 32,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="33" y1="48" x2="49" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#D9383A"> Sensei Tanaka</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="12.5" fill="#0F172A">Itu Hiragana, aksara fonetik dasar Jepang.</text>
                      </g>
                    </svg>
                    <div class="manga-panel-num-tag">4</div>
                  </div>
                </div>

              </div>

                            <!-- Catatan Penjelasan Sensei Tanaka (Matching Screenshot 2) -->
              <div class="manga-teacher-note">
                <div class="manga-teacher-avatar">
                  <img src="img/avatar_tanaka.svg" alt="Sensei Tanaka" />
                </div>
                <div class="manga-teacher-body">
                  <div class="manga-teacher-title">Catatan Sensei Tanaka</div>
                  <div class="manga-teacher-text">
                    <strong>びよういん</strong> = salon kecantikan<br>
                    <strong>びょういん</strong> = rumah sakit<br><br>
                    Vokal panjang (<strong>ょ</strong> vs <strong>よ</strong>) mengubah arti kata.<br>
                    Satu kalimat Jepang memadukan tiga aksara: <strong>Kanji</strong>, <strong>Hiragana</strong>, dan <strong>Katakana</strong>.
                  </div>
                </div>
              </div>
            </div>
          </div>

                    <!-- STEP 3: 3 JENIS HURUF (AESTHETIC ACCORDING TO SCREENSHOT 1) -->
          <div class="lesson-step-content" id="step-content-huruf">
            <div class="huruf-header-section">
              <div class="huruf-header-text">
                <h2>3 jenis huruf</h2>
                <div class="huruf-subtitle">
                  Tulisan Jepang = <span class="hl-kanji">kanji</span> + <span class="hl-hira">hiragana</span> + <span class="hl-kata">katakana</span>
                </div>
              </div>

              <!-- Mascot Cat Sensei with Speech Bubble -->
              <div class="huruf-mascot-wrap">
                <div class="mascot-speech-bubble">
                  Ketiganya muncul dalam satu kalimat!
                </div>
                <svg class="mascot-cat-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" onclick="speakJapanese('日本語の文字は、漢字とひらがなとカタカナです')" title="Ketuk Sensei Cat untuk dengar suara!">
                  <!-- Ears -->
                  <polygon points="28,25 45,5 54,32" fill="#EA580C" stroke="#9A3412" stroke-width="2.5" stroke-linejoin="round"/>
                  <polygon points="34,22 44,11 50,28" fill="#FDBA74"/>
                  <polygon points="92,25 75,5 66,32" fill="#EA580C" stroke="#9A3412" stroke-width="2.5" stroke-linejoin="round"/>
                  <polygon points="86,22 76,11 70,28" fill="#FDBA74"/>
                  <!-- Head -->
                  <ellipse cx="60" cy="52" rx="42" ry="34" fill="#FB923C" stroke="#9A3412" stroke-width="2.5"/>
                  <!-- Forehead Stripes -->
                  <path d="M60 22 L60 33" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round"/>
                  <path d="M52 25 L55 34" stroke="#9A3412" stroke-width="2" stroke-linecap="round"/>
                  <path d="M68 25 L65 34" stroke="#9A3412" stroke-width="2" stroke-linecap="round"/>
                  <!-- Cheeks / Muzzle -->
                  <ellipse cx="53" cy="62" rx="10" ry="7" fill="#FFF7ED"/>
                  <ellipse cx="67" cy="62" rx="10" ry="7" fill="#FFF7ED"/>
                  <polygon points="60,57 56,53 64,53" fill="#BE123C"/>
                  <path d="M57 60 Q60 64 63 60" stroke="#7C2D12" stroke-width="1.8" fill="none" stroke-linecap="round"/>
                  <!-- Eyeglasses -->
                  <circle cx="45" cy="48" r="11" fill="none" stroke="#1E293B" stroke-width="2.8"/>
                  <circle cx="75" cy="48" r="11" fill="none" stroke="#1E293B" stroke-width="2.8"/>
                  <line x1="56" y1="48" x2="64" y2="48" stroke="#1E293B" stroke-width="2.8"/>
                  <line x1="34" y1="46" x2="26" y2="44" stroke="#1E293B" stroke-width="2.5"/>
                  <line x1="86" y1="46" x2="94" y2="44" stroke="#1E293B" stroke-width="2.5"/>
                  <!-- Eyes inside glasses -->
                  <circle cx="45" cy="48" r="4.5" fill="#1E293B"/>
                  <circle cx="43" cy="46" r="1.5" fill="#FFFFFF"/>
                  <circle cx="75" cy="48" r="4.5" fill="#1E293B"/>
                  <circle cx="73" cy="46" r="1.5" fill="#FFFFFF"/>
                  <!-- Whiskers -->
                  <line x1="28" y1="58" x2="14" y2="55" stroke="#7C2D12" stroke-width="1.8" stroke-linecap="round"/>
                  <line x1="28" y1="63" x2="14" y2="65" stroke="#7C2D12" stroke-width="1.8" stroke-linecap="round"/>
                  <line x1="92" y1="58" x2="106" y2="55" stroke="#7C2D12" stroke-width="1.8" stroke-linecap="round"/>
                  <line x1="92" y1="63" x2="106" y2="65" stroke="#7C2D12" stroke-width="1.8" stroke-linecap="round"/>
                  <!-- Body & Vest -->
                  <path d="M38 82 Q60 76 82 82 L88 116 Q60 120 32 116 Z" fill="#92400E" stroke="#78350F" stroke-width="2"/>
                  <!-- Shirt collar & Tie -->
                  <polygon points="60,82 54,76 66,76" fill="#FFFFFF"/>
                  <polygon points="60,82 57,98 60,102 63,98" fill="#DC2626"/>
                  <!-- Book in Right Arm -->
                  <rect x="22" y="88" width="28" height="26" rx="3" fill="#3B82F6" stroke="#1E3A8A" stroke-width="1.8" transform="rotate(-15 22 88)"/>
                  <line x1="26" y1="94" x2="44" y2="89" stroke="#DBEAFE" stroke-width="2" transform="rotate(-15 22 88)"/>
                  <line x1="26" y1="100" x2="44" y2="95" stroke="#DBEAFE" stroke-width="2" transform="rotate(-15 22 88)"/>
                  <circle cx="38" cy="98" r="6" fill="#FB923C"/>
                  <!-- Pointer Stick in Left Arm -->
                  <line x1="84" y1="92" x2="114" y2="28" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
                  <circle cx="114" cy="28" r="3.5" fill="#F59E0B"/>
                  <circle cx="84" cy="92" r="6" fill="#FB923C"/>
                </svg>
              </div>
            </div>

            <!-- Frame Showcase: 3 Cards + Sentence Circles -->
            <div class="huruf-showcase-box">
              <div class="huruf-3cards-grid">
                <!-- Kanji Card -->
                <div class="huruf-main-card card-kanji" onclick="speakJapanese('かんじ')">
                  <div class="huruf-big-char">字</div>
                  <div class="huruf-card-title">Kanji</div>
                  <div class="huruf-role-pill">Menunjukkan arti</div>
                </div>

                <!-- Hiragana Card -->
                <div class="huruf-main-card card-hiragana" onclick="speakJapanese('ひらがな')">
                  <div class="huruf-big-char">あ</div>
                  <div class="huruf-card-title">Hiragana</div>
                  <div class="huruf-role-pill">Menulis tata bahasa &amp; kata asli Jepang</div>
                </div>

                <!-- Katakana Card -->
                <div class="huruf-main-card card-katakana" onclick="speakJapanese('カタカナ')">
                  <div class="huruf-big-char">ア</div>
                  <div class="huruf-card-title">Katakana</div>
                  <div class="huruf-role-pill">Menulis kata serapan asing</div>
                </div>
              </div>

              <!-- Combined Sentence Showcase in Frame -->
              <div class="huruf-combined-box">
                <div class="huruf-combined-label">Ketiga jenis huruf dipakai bersama: Makan ramen di Tokyo.</div>
                <div class="huruf-chars-flex">
                  <span class="char-circle-item c-kanji" title="Kanji: Tou" onclick="speakJapanese('とう')">東</span>
                  <span class="char-circle-item c-kanji" title="Kanji: Kyou" onclick="speakJapanese('きょう')">京</span>
                  <span class="char-circle-item c-hira" title="Hiragana: de" onclick="speakJapanese('で')">で</span>
                  <span class="char-circle-item c-kata" title="Katakana: ra" onclick="speakJapanese('ラ')">ラ</span>
                  <span class="char-circle-item c-kata" title="Katakana: tanda panjang ー" onclick="speakJapanese('ー')">ー</span>
                  <span class="char-circle-item c-kata" title="Katakana: me" onclick="speakJapanese('メ')">メ</span>
                  <span class="char-circle-item c-kata" title="Katakana: n" onclick="speakJapanese('ン')">ン</span>
                  <span class="char-circle-item c-hira" title="Hiragana: o" onclick="speakJapanese('を')">を</span>
                  <span class="char-circle-item c-kanji" title="Kanji: ta" onclick="speakJapanese('た')">食</span>
                  <span class="char-circle-item c-hira" title="Hiragana: be" onclick="speakJapanese('べ')">べ</span>
                  <span class="char-circle-item c-hira" title="Hiragana: ma" onclick="speakJapanese('ま')">ま</span>
                  <span class="char-circle-item c-hira" title="Hiragana: su" onclick="speakJapanese('す')">す</span>
                  <span class="char-circle-item c-punct">。</span>
                </div>
              </div>
            </div>

            <!-- 3 Informational Chips Row -->
            <div class="huruf-chips-row">
              <div class="huruf-info-chip">
                <span></span>
                <span>Romaji ≠ huruf Jepang</span>
              </div>
              <div class="huruf-info-chip">
                <span></span>
                <span>46 hiragana, 46 katakana</span>
              </div>
              <div class="huruf-info-chip">
                <span>#1</span>
                <span>Mulai dari hiragana</span>
              </div>
            </div>

            <!-- 3 Expandable Rows with "Lihat contoh" -->
            <div class="huruf-rows-list">
              <!-- Row 1: Kanji -->
              <div class="huruf-row-card row-kanji">
                <div class="huruf-row-header" onclick="toggleHurufExamples('kanji')">
                  <div class="huruf-row-left">
                    <div class="huruf-circle-badge">字</div>
                    <div class="huruf-row-info">
                      <h4>Kanji</h4>
                      <p>Menunjukkan arti • Rumit, mirip huruf Mandarin</p>
                    </div>
                  </div>
                  <button class="btn-toggle-examples" id="btn-toggle-kanji">
                    <span>Lihat contoh</span>
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
                <div class="huruf-examples-panel" id="panel-examples-kanji">
                  <div class="huruf-examples-grid">
                    <div class="huruf-example-chip" onclick="speakJapanese('にほん')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">日本</span>
                        <span class="ex-meaning">Nihon • Jepang</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('やま')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">山</span>
                        <span class="ex-meaning">Yama • Gunung</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('かわ')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">川</span>
                        <span class="ex-meaning">Kawa • Sungai</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('みず')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">水</span>
                        <span class="ex-meaning">Mizu • Air</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Row 2: Hiragana -->
              <div class="huruf-row-card row-hiragana">
                <div class="huruf-row-header" onclick="toggleHurufExamples('hiragana')">
                  <div class="huruf-row-left">
                    <div class="huruf-circle-badge">あ</div>
                    <div class="huruf-row-info">
                      <h4>Hiragana</h4>
                      <p>Menulis tata bahasa &amp; kata asli Jepang • Bulat dan melengkung</p>
                    </div>
                  </div>
                  <button class="btn-toggle-examples" id="btn-toggle-hiragana">
                    <span>Lihat contoh</span>
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
                <div class="huruf-examples-panel" id="panel-examples-hiragana">
                  <div class="huruf-examples-grid">
                    <div class="huruf-example-chip" onclick="speakJapanese('ありがとう')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">ありがとう</span>
                        <span class="ex-meaning">Arigatou • Terima kasih</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('こんにちは')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">こんにちは</span>
                        <span class="ex-meaning">Konnichiwa • Halo</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('さようなら')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">さようなら</span>
                        <span class="ex-meaning">Sayounara • Selamat tinggal</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('ねこ')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">ねこ</span>
                        <span class="ex-meaning">Neko • Kucing</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Row 3: Katakana -->
              <div class="huruf-row-card row-katakana">
                <div class="huruf-row-header" onclick="toggleHurufExamples('katakana')">
                  <div class="huruf-row-left">
                    <div class="huruf-circle-badge">ア</div>
                    <div class="huruf-row-info">
                      <h4>Katakana</h4>
                      <p>Menulis kata serapan asing • Kotak, runcing, garisnya lurus</p>
                    </div>
                  </div>
                  <button class="btn-toggle-examples" id="btn-toggle-katakana">
                    <span>Lihat contoh</span>
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
                <div class="huruf-examples-panel" id="panel-examples-katakana">
                  <div class="huruf-examples-grid">
                    <div class="huruf-example-chip" onclick="speakJapanese('ラーメン')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">ラーメン</span>
                        <span class="ex-meaning">Raamen • Ramen</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('コーヒー')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">コーヒー</span>
                        <span class="ex-meaning">Koohii • Kopi</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('アニメ')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">アニメ</span>
                        <span class="ex-meaning">Anime • Animasi</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('テレビ')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">テレビ</span>
                        <span class="ex-meaning">Terebi • Televisi</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- STEP 4: BEDAH KALIMAT (AESTHETIC ACCORDING TO SCREENSHOT 2 + INTERACTIVE FEATURES) -->
          <div class="lesson-step-content" id="step-content-kalimat">
            <div class="kalimat-step-header">
              <span class="kalimat-step-tag">Langkah 4 • Kalimat</span>
              <h2 class="kalimat-step-title">Tiga jenis huruf dalam satu kalimat</h2>
              <p class="kalimat-step-desc">Tekan tombol di bawah untuk menyorot satu jenis huruf saja, lalu lihat tugas masing-masing.</p>
            </div>

            <!-- Big Interactive Sentence Card -->
            <div class="kalimat-hero-box">
              <div class="kalimat-toolbar">
                <button class="btn-tool-pill" id="furigana-toggle-btn" onclick="toggleFurigana()" title="Sembunyikan atau tampilkan cara baca kanji">
                  <span>読</span>
                  <span id="furigana-toggle-label">Furigana: ON</span>
                </button>
                <button class="btn-tool-pill" onclick="speakJapanese('とうきょうで ラーメンを たべます')" title="Dengarkan pelafalan penuh kalimat ini">
                  <span>Audio: </span>
                  <span>Dengar Pelafalan Kalimat</span>
                </button>
              </div>

              <!-- Sentence Bubbles Row -->
              <div class="kalimat-chars-container">
                <!-- Group 1: 東京 (Kanji) -->
                <div class="kalimat-word-group" data-word="tokyo" onclick="highlightWordInSentence('tokyo'); speakJapanese('とうきょう');">
                  <div class="kalimat-char-bubble k-kanji" data-type="kanji" title="Kanji: Tou">
                    <span class="furigana-ruby">とう</span>
                    <span>東</span>
                  </div>
                  <div class="kalimat-char-bubble k-kanji" data-type="kanji" title="Kanji: Kyou">
                    <span class="furigana-ruby">きょう</span>
                    <span>京</span>
                  </div>
                </div>

                <!-- Group 2: で (Hiragana) -->
                <div class="kalimat-word-group" data-word="de" onclick="highlightWordInSentence('de'); speakJapanese('で');">
                  <div class="kalimat-char-bubble k-hira" data-type="hiragana" title="Hiragana: de">
                    <span>で</span>
                  </div>
                </div>

                <!-- Group 3: ラーメン (Katakana) -->
                <div class="kalimat-word-group" data-word="ramen" onclick="highlightWordInSentence('ramen'); speakJapanese('ラーメン');">
                  <div class="kalimat-char-bubble k-kata" data-type="katakana" title="Katakana: ra">
                    <span>ラ</span>
                  </div>
                  <div class="kalimat-char-bubble k-kata" data-type="katakana" title="Katakana: ー">
                    <span>ー</span>
                  </div>
                  <div class="kalimat-char-bubble k-kata" data-type="katakana" title="Katakana: me">
                    <span>メ</span>
                  </div>
                  <div class="kalimat-char-bubble k-kata" data-type="katakana" title="Katakana: n">
                    <span>ン</span>
                  </div>
                </div>

                <!-- Group 4: を (Hiragana) -->
                <div class="kalimat-word-group" data-word="o" onclick="highlightWordInSentence('o'); speakJapanese('を');">
                  <div class="kalimat-char-bubble k-hira" data-type="hiragana" title="Hiragana: o">
                    <span>を</span>
                  </div>
                </div>

                <!-- Group 5: 食 (Kanji) -->
                <div class="kalimat-word-group" data-word="tabe" onclick="highlightWordInSentence('tabe'); speakJapanese('た');">
                  <div class="kalimat-char-bubble k-kanji" data-type="kanji" title="Kanji: ta">
                    <span class="furigana-ruby">た</span>
                    <span>食</span>
                  </div>
                </div>

                <!-- Group 6: べます (Hiragana) -->
                <div class="kalimat-word-group" data-word="masu" onclick="highlightWordInSentence('masu'); speakJapanese('べます');">
                  <div class="kalimat-char-bubble k-hira" data-type="hiragana" title="Hiragana: be">
                    <span>べ</span>
                  </div>
                  <div class="kalimat-char-bubble k-hira" data-type="hiragana" title="Hiragana: ma">
                    <span>ま</span>
                  </div>
                  <div class="kalimat-char-bubble k-hira" data-type="hiragana" title="Hiragana: su">
                    <span>す</span>
                  </div>
                </div>

                <div class="kalimat-char-bubble k-punct">。</div>
              </div>

              <!-- Sentence Romaji and Meaning -->
              <div class="kalimat-meta-wrap">
                <div class="kalimat-romaji-text">Tokyo de ramen o tabemasu.</div>
                <h3 class="kalimat-arti-text">Makan ramen di Tokyo.</h3>
              </div>
            </div>

            <!-- Filter Buttons Bar (Matching Screenshot 2) -->
            <div class="kalimat-filter-pills">
              <button class="btn-filter-tag active" data-filter="all" onclick="filterSentenceScript('all')">
                Semua
              </button>
              <button class="btn-filter-tag" data-filter="kanji" onclick="filterSentenceScript('kanji')">
                Hanya kanji
              </button>
              <button class="btn-filter-tag" data-filter="hiragana" onclick="filterSentenceScript('hiragana')">
                Hanya hiragana
              </button>
              <button class="btn-filter-tag" data-filter="katakana" onclick="filterSentenceScript('katakana')">
                Hanya katakana
              </button>
            </div>

            <!-- 6 Detailed Breakdown Cards (Matching Screenshot 2) -->
            <div class="kalimat-breakdown-list">
              <!-- Item 1: 東京 -->
              <div class="kalimat-breakdown-card" data-type="kanji" data-word="tokyo" onclick="highlightWordInSentence('tokyo'); speakJapanese('とうきょう');">
                <div class="breakdown-badge-pill pill-kanji"><ruby>東京<rt>とうきょう</rt></ruby></div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-kanji">kanji</span> • Nama tempat, ditulis dengan kanji. Setiap kanji punya arti: 東 = timur, 京 = ibu kota.
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('とうきょう');" title="Dengar pelafalan">Audio: </button>
              </div>

              <!-- Item 2: で -->
              <div class="kalimat-breakdown-card" data-type="hiragana" data-word="de" onclick="highlightWordInSentence('de'); speakJapanese('で');">
                <div class="breakdown-badge-pill pill-hiragana">で</div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-hiragana">hiragana</span> • Kata kecil yang berarti "di", tapi letaknya sesudah nama tempat (Tokyo de = di Tokyo). Unsur tata bahasa ditulis dengan hiragana.
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('で');" title="Dengar pelafalan">Audio: </button>
              </div>

              <!-- Item 3: ラーメン -->
              <div class="kalimat-breakdown-card" data-type="katakana" data-word="ramen" onclick="highlightWordInSentence('ramen'); speakJapanese('ラーメン');">
                <div class="breakdown-badge-pill pill-katakana">ラーメン</div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-katakana">katakana</span> • Ramen adalah kata dari luar negeri yang masuk ke Jepang, jadi ditulis dengan katakana. ー adalah tanda bunyi panjang (ra → raa).
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('ラーメン');" title="Dengar pelafalan">Audio: </button>
              </div>

              <!-- Item 4: を -->
              <div class="kalimat-breakdown-card" data-type="hiragana" data-word="o" onclick="highlightWordInSentence('o'); speakJapanese('を');">
                <div class="breakdown-badge-pill pill-hiragana">を</div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-hiragana">hiragana</span> • Kata kecil penanda "apa yang dimakan", ditulis dengan hiragana.
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('を');" title="Dengar pelafalan">Audio: </button>
              </div>

              <!-- Item 5: 食 -->
              <div class="kalimat-breakdown-card" data-type="kanji" data-word="tabe" onclick="highlightWordInSentence('tabe'); speakJapanese('た');">
                <div class="breakdown-badge-pill pill-kanji"><ruby>食<rt>た</rt></ruby></div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-kanji">kanji</span> • Artinya "makan", ditulis dengan kanji.
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('たべる');" title="Dengar pelafalan">Audio: </button>
              </div>

              <!-- Item 6: べます -->
              <div class="kalimat-breakdown-card" data-type="hiragana" data-word="masu" onclick="highlightWordInSentence('masu'); speakJapanese('べます');">
                <div class="breakdown-badge-pill pill-hiragana">べます</div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-hiragana">hiragana</span> • Bagian akhir kata kerja (menunjukkan bentuk sopan dan waktu), ditulis dengan hiragana.
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('べます');" title="Dengar pelafalan">Audio: </button>
              </div>
            </div>

            <!-- Gamified Interactive Mini Challenge -->
            <div class="kalimat-challenge-card">
              <div class="challenge-header">
                
                <span>Tantangan Cepat: Uji Pemahaman Aksara</span>
              </div>
              <div class="challenge-question">
                Mengapa kata <strong>「ラーメン」 (Ramen)</strong> harus ditulis menggunakan huruf Katakana dan bukan Hiragana?
              </div>
              <div class="challenge-options-grid">
                <button class="btn-challenge-opt" onclick="checkMiniChallenge(this, false, 'Kurang tepat. Ramen bukan makanan tradisional kuno, melainkan adaptasi mie gandum dari luar negeri.')">
                  A. Karena ramen adalah makanan tradisional kuno para kaisar Jepang.
                </button>
                <button class="btn-challenge-opt" onclick="checkMiniChallenge(this, true, 'Tepat sekali! Katakana difungsikan khusus untuk menyerap kosakata luar negeri atau internasional.')">
                  B. Karena ramen adalah kata serapan dari luar negeri yang masuk dan populer di Jepang.
                </button>
                <button class="btn-challenge-opt" onclick="checkMiniChallenge(this, false, 'Bukan itu alasannya. Makanan asli Jepang seperti udon (うどん) tetap ditulis dengan Hiragana.')">
                  C. Karena semua menu mie wajib ditulis dengan huruf Katakana.
                </button>
              </div>
              <div class="challenge-feedback-box" id="mini-challenge-feedback"></div>
            </div>
          </div>


          <!-- STEP 5: ROMAJI -->
          <div class="lesson-step-content" id="step-content-romaji">
            <div style="margin-bottom:1.5rem;">
              <span class="badge-pill-sub">Langkah 5 • Alfabet Latin</span>
              <h2 style="font-size:1.6rem; font-weight:700; color:var(--text); margin:0.4rem 0 0.2rem;">Kedudukan Romaji dalam Bahasa Jepang</h2>
              <p style="color:var(--text-soft); font-size:0.92rem;">Romaji (ローマ字) adalah transkripsi bunyi aksara Jepang ke huruf latin (a, b, c...)</p>
            </div>

            <div style="background:#FFFBEB; border:1px solid #FCD34D; border-radius:16px; padding:1.8rem; margin-bottom:1.5rem;">
              <h3 style="font-size:1.15rem; color:#92400E; margin-bottom:0.8rem;"> Catatan Penting untuk Siswa di Kelas:</h3>
              <p style="color:#78350F; line-height:1.6; margin-bottom:1rem;">
                Meskipun Romaji mudah dibaca, masyarakat Jepang <strong>tidak pernah menggunakan Romaji</strong> untuk komunikasi resmi atau buku bacaan. Romaji hanya berfungsi sebagai:
              </p>
              <ul style="margin-left:1.5rem; color:#78350F; line-height:1.7; margin-bottom:1.2rem;">
                <li>Alat bantu input keyboard saat mengetik di smartphone dan laptop.</li>
                <li>Rambu petunjuk jalur kereta cepat bagi turis mancanegara.</li>
                <li>Jembatan fonetik di pertemuan awal sebelum siswa menghafal aksara sejati.</li>
              </ul>
              <div style="background:var(--card); border:1px solid #FDE68A; border-radius:12px; padding:1rem; color:#B45309; font-size:0.9rem; line-height:1.5;">
                <strong> Kunci Sukses:</strong> Untuk fasih membaca teks bahasa Jepang asli, jangan terlalu lama bergantung pada Romaji. Di Pelajaran 2, kita akan langsung menaklukkan <strong>Hiragana</strong> bersama-sama!
              </div>
            </div>
          </div>

          <!-- STEP 6: SOAL QUEST ORISINAL -->
          <div class="lesson-step-content" id="step-content-kuis">
            <div style="margin-bottom:1.5rem;">
              <span class="badge-pill-brand">Langkah 6 • Tantangan Quest Kelas</span>
              <h2 style="font-size:1.6rem; font-weight:700; color:var(--text); margin:0.4rem 0 0.2rem;">Quest Evaluasi: Uji Pemahamanmu!</h2>
              <p style="color:var(--text-soft); font-size:0.92rem;">Jawab 3 soal tantangan orisinal berikut untuk mengklaim reward poin pembelajaran.</p>
            </div>

                        <!-- Wadah Soal Dinamis dari Database Guru / SQLite -->
            <div id="dynamic-quests-container">
              <!-- Soal Quest Bersih Terpadu Scroll ke Bawah -->
              <div class="quest-card quest-box" data-quest-id="1" data-explanation="Dalam percakapan, Sensei Tanaka menjelaskan bahwa kata 東京 ditulis dengan Kanji, sedangkan ラーメン ditulis dengan Katakana." data-points="25">
                <div class="quest-illustration-card">
                  <img src="img/comic_station.svg" class="quest-illustration-img" alt="Papan Stasiun Tokyo" draggable="false" />
                </div>
                <div class="quest-card-header">
                  <span class="quest-q-num">Soal 1</span>
                  <span class="quest-q-content" style="font-size:1.22rem; font-weight:700; line-height:1.5;">
                    Dengarkan percakapan antara Rin dan Sensei Tanaka di depan stasiun. Berdasarkan penjelasan sensei, aksara apakah yang digunakan untuk menulis kata 「東京」(Tōkyō)?
                  </span>
                </div>
                <div class="chokai-audio-player">
                  <button type="button" class="btn-chokai-play" onclick="playChokaiAudio(this, '先生、駅前の看板に「東京ラーメン」と書いてありますが、ぜんぶ同じ種類の文字ですか？……いいえ、違いますよ。「東京」は漢字で、「ラーメン」はカタカナで書かれていますよ。……なるほど、外国から来た言葉だからカタカナなんですね！')">
                    <span class="chokai-play-label">Putar Audio Percakapan</span>
                  </button>
                  <div class="chokai-audio-hint">Dengarkan percakapan audio untuk menjawab pertanyaan di bawah.</div>
                </div>
                <div class="quest-pill-options">
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="1" onclick="handleQuestOptionClick(this, event)">
                    <span>Kanji (漢字): Aksara lambang makna asal Tiongkok</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Katakana (カタカナ): Aksara serapan luar negeri</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Hiragana (ひらがな): Aksara tata bahasa asli Jepang</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Romaji: Aksara alfabet latin</span>
                  </button>
                </div>
                <div class="quest-feedback-box"></div>
              </div>

              <div class="quest-card quest-box" data-quest-id="2" data-explanation="Rin dan gurunya membahas penulisan すし dengan aksara Hiragana yang berkarakter melengkung lentur khas Jepang." data-points="25">
                <div class="quest-card-header">
                  <span class="quest-q-num">Soal 2</span>
                  <span class="quest-q-content" style="font-size:1.22rem; font-weight:700; line-height:1.5;">
                    Dengarkan percakapan belajar menulis berikut. Ciri aksara apa yang sedang dibahas saat Rin menulis kata 「すし」 (Sushi)?
                  </span>
                </div>
                <div class="chokai-audio-player">
                  <button type="button" class="btn-chokai-play" onclick="playChokaiAudio(this, 'りんは今、ひらがなを練習しているの？……はい！「すし」の「す」と「し」を書いています。曲がり角が多くて柔らかい形ですね！……そうですね、それが日本のひらがなの特徴ですよ。')">
                    <span class="chokai-play-label">Putar Audio Percakapan</span>
                  </button>
                  <div class="chokai-audio-hint">Dengarkan percakapan audio untuk menjawab pertanyaan di bawah.</div>
                </div>
                <div class="quest-pill-options">
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="1" onclick="handleQuestOptionClick(this, event)">
                    <span>Hiragana: Berbentuk garis melengkung lentur asli Jepang</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Kanji: Berasal dari guratan simbol makna</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Katakana: Bergaris kaku dan lurus tegas</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Romaji: Ditulis dengan alfabet latin</span>
                  </button>
                </div>
                <div class="quest-feedback-box"></div>
              </div>
            </div>

            <div class="step-bottom-nav">
              <button class="btn-step-prev" onclick="setLessonStep('romaji')">
                <svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="15 18 9 12 15 6"/></svg>
                <span>Huruf Romaji</span>
              </button>
              <button class="btn-step-next" style="background:var(--green);" onclick="finishCurrentLesson()">
                <span>Tuntaskan Quest Pelajaran </span>
                <svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            </div>
          </div>

                    <!-- STEP 7: SELESAI -->
          <div class="lesson-step-content" id="step-content-selesai">
            <div class="celebrate-card">
              <div class="celebrate-badge-tag">Pencapaian Modul</div>
              <h2 class="celebrate-title">Modul Selesai Dikuasai</h2>
              <div class="celebrate-module-name">Pelajaran 1: Misteri 3 Aksara (Kanji, Hiragana, &amp; Katakana)</div>
              <p class="celebrate-desc">
                Anda telah menuntaskan seluruh materi, komik, dan latihan pada modul ini dengan baik.
              </p>

              <div class="celebrate-reward-pill">
                <div class="celebrate-reward-item">
                  <span class="celebrate-reward-label">Status</span>
                  <span class="celebrate-reward-val">Tuntas</span>
                </div>
                <div class="celebrate-reward-item">
                  <span class="celebrate-reward-label">Evaluasi</span>
                  <span class="celebrate-reward-val highlight">KKM 70</span>
                </div>
                <div class="celebrate-reward-item">
                  <span class="celebrate-reward-label">Tingkat</span>
                  <span class="celebrate-reward-val">Modul Dasar</span>
                </div>
              </div>

              <div class="celebrate-actions">
                <button type="button" class="btn-celebrate-primary" onclick="openLesson(2)">
                  <span>Lanjut Pelajaran 2: Salam Ramah &amp; Sumimasen</span>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                </button>

                <div class="celebrate-sub-actions">
                  <button type="button" class="btn-celebrate-secondary" onclick="setLessonStep('kuis')">
                    <span>Review Pembahasan Kuis</span>
                  </button>
                  <button type="button" class="btn-celebrate-secondary" onclick="closeLessonToCatalog()">
                    <span>Daftar Modul Kurikulum</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          </div>
          </div>
        </div>
      </div>

          <!-- MINI GAMES PAGE -->
    <div id="page-games" class="page">
      <div class="page-header coral-header">
        <div class="page-header-content">
          <button class="back-btn" id="games-back-btn" onclick="handleGamesBack()">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            <span>Kembali</span>
          </button>
          <div class="page-title-wrap">
            <h1 id="game-page-title">Mini Games <span class="sub-title">Bahasa Jepang</span></h1>
            <p id="game-page-subtitle">Latihan interaktif kecepatan membaca dan mengingat aksara Jepang.</p>
          </div>
          <div class="page-mode-toggle">
            <button class="mode-btn active" id="btn-game-filter-all" onclick="filterGameCards('all')">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><rect width="20" height="12" x="2" y="6" rx="6"/><path d="M6 12h4m-2-2v4m10-2h.01m-4 0h.01"/></svg>
              <span>Semua Game</span>
            </button>
            <button class="mode-btn" id="btn-game-filter-action" onclick="filterGameCards('action')">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              <span>Aksi &amp; Refleks</span>
            </button>
            <button class="mode-btn" id="btn-game-filter-quiz" onclick="filterGameCards('quiz')">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
              <span>Kuis &amp; Kartu</span>
            </button>
          </div>
        </div>
      </div>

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
          <h3>Kana Blast</h3>
          <p>Tembak gelembung huruf sesuai bacaan romaji secara akurat dan tepat waktu.</p>
          <div class="game-card-action">
            <span>Mulai Main</span>
            <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>

        <div class="game-card game-card-defense" onclick="showPage('monster')" data-game-category="action">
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
          <h3>Sky Atk Defense</h3>
          <p>Ketik bacaan aksara siluman untuk melindungi gerbang desa.</p>
          <div class="game-card-action">
            <span>Mulai Main</span>
            <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>

        <div class="game-card game-card-flash" onclick="startGame('flash-card')" data-game-category="quiz">
          <span class="game-watermark-kanji" aria-hidden="true">札</span>
          <div class="game-card-header-row">
            <div class="game-icon-wrap icon-cyan">
              <svg viewBox="0 0 24 24" class="svg-icon-large"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
            </div>
            <span class="game-badge-tag tag-cyan">Hafalan Visual</span>
          </div>
          <h3>Flash Card</h3>
          <p>Latihan hafalan visual aksara bolak-balik interaktif dengan pelafalan audio.</p>
          <div class="game-card-action">
            <span>Mulai Main</span>
            <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>

        <div class="game-card game-card-karakuri" onclick="startGame('karakuri-kotodama')" data-game-category="action">
          <span class="game-watermark-kanji" aria-hidden="true">機</span>
          <div class="game-card-header-row">
            <div class="game-icon-wrap icon-terracotta">
              <svg viewBox="0 0 24 24" class="svg-icon-large" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
              </svg>
            </div>
            <span class="game-badge-tag tag-red">Lintasan Aksara</span>
          </div>
          <h3>Karakuri Kotodama</h3>
          <p>Tangkap tablet aksara yang sesuai pada lintasan mekanik bergerak.</p>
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
          <h3>Speed Quiz</h3>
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
          <h3>Word Builder</h3>
          <p>Susun potongan suku kata menjadi kosakata yang utuh dan tepat.</p>
          <div class="game-card-action">
            <span>Mulai Main</span>
            <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>
        </div>
      </div>

      <div id="game-screen" class="game-screen hidden"></div>
    </div>

    <!-- MONSTER SLAYER PAGE -->
    <div id="page-monster" class="page">
      <div class="page-header blue-header">
        <div class="page-header-content">
          <button class="back-btn" onclick="exitMonsterGame()">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            <span>Kembali</span>
          </button>
          <div class="page-title-wrap">
            <h1>Sky Atk Defense <span class="sub-title">Pertahanan Gerbang Desa</span></h1>
            <p>Hafalkan aksara! Siluman menyerbu turun dari atas tanpa romaji. Tebas sebelum mencapai gerbang!</p>
          </div>
          <div class="monster-header-controls">
            <div class="ms-pure-badge">
              <span class="badge-dot-amber"></span>
              <span>Hafalan Murni (Tanpa Romaji)</span>
            </div>
            <button class="btn-icon" id="ms-sound-btn" onclick="toggleMonsterSound()" title="Aktif/Nonaktifkan Efek Suara">
              <svg viewBox="0 0 24 24" class="svg-icon-mini" id="ms-sound-icon"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
              <span id="ms-sound-text">Suara: ON</span>
            </button>
          </div>
        </div>
      </div>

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
              <label>Kecepatan Jatuh Monster:</label>
              <div class="ms-pill-selector ms-speed-selector">
                <button class="ms-pill" data-speed="slow" onclick="setMonsterSpeed('slow')">
                  <span class="ms-speed-dot speed-slow"></span>
                  <span>Santai (Pemula)</span>
                </button>
                <button class="ms-pill active" data-speed="normal" onclick="setMonsterSpeed('normal')">
                  <span class="ms-speed-dot speed-normal"></span>
                  <span>Sedang (Standar)</span>
                </button>
                <button class="ms-pill" data-speed="fast" onclick="setMonsterSpeed('fast')">
                  <span class="ms-speed-dot speed-fast"></span>
                  <span>Kilat (Tantangan)</span>
                </button>
              </div>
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

          <button class="btn-start-battle" onclick="startMonsterGame()">
            <svg viewBox="0 0 24 24" class="svg-icon"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/></svg>
            <span>Mulai Pertarungan!</span>
          </button>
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
                <path d="M60,60 L63,40 L67,60 M72,61 L76,37 L80,61 M85,62 L90,43 L94,62" stroke="#48865A" stroke-width="2.5" stroke-linecap="round" fill="none" />
                <path d="M190,57 L193,37 L198,57 M204,58 L208,34 L213,58 M219,59 L224,41 L229,59" stroke="#48865A" stroke-width="2.5" stroke-linecap="round" fill="none" />
                <path d="M370,53 L374,33 L379,53 M385,54 L390,30 L395,54 M402,55 L407,37 L412,55" stroke="#48865A" stroke-width="2.5" stroke-linecap="round" fill="none" />
                <path d="M560,52 L564,32 L569,52 M576,53 L580,29 L585,53 M592,54 L597,36 L602,54" stroke="#48865A" stroke-width="2.5" stroke-linecap="round" fill="none" />
                <path d="M710,59 L713,39 L718,59 M724,60 L728,36 L733,60 M740,61 L745,42 L750,61" stroke="#48865A" stroke-width="2.5" stroke-linecap="round" fill="none" />
                <!-- Traditional Stone Lanterns (Tōrō) on Grass -->
                <g transform="translate(100, 16)">
                  <polygon points="12,0 20,6 4,6" fill="#4B5563" />
                  <rect x="7" y="6" width="10" height="8" rx="1" fill="#FDE047" opacity="0.9" />
                  <rect x="9" y="14" width="6" height="18" fill="#374151" />
                  <rect x="5" y="32" width="14" height="6" rx="2" fill="#1F2937" />
                </g>
                <g transform="translate(680, 14)">
                  <polygon points="12,0 20,6 4,6" fill="#4B5563" />
                  <rect x="7" y="6" width="10" height="8" rx="1" fill="#FDE047" opacity="0.9" />
                  <rect x="9" y="14" width="6" height="18" fill="#374151" />
                  <rect x="5" y="32" width="14" height="6" rx="2" fill="#1F2937" />
                </g>
              </svg>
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

  <!-- MOBILE BOTTOM NAVIGATION BAR (MAX 5 TABS PER GUIDELINES) -->
    <nav class="mobile-bottom-nav" id="bottom-nav" aria-label="Navigasi Utama">
    <button class="mob-nav-btn" data-page="materi" onclick="showPage('materi')" aria-label="Materi">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
      <span class="mob-label">Materi</span>
    </button>
    <button class="mob-nav-btn" data-page="hiragana" onclick="showPage('hiragana')" aria-label="Hiragana">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="16.5" font-family="'Shippori Mincho', 'Klee One', serif" font-size="13" font-weight="600" text-anchor="middle" fill="currentColor">あ</text></svg>
      <span class="mob-label">Hiragana</span>
    </button>
    <button class="mob-nav-btn" data-page="katakana" onclick="showPage('katakana')" aria-label="Katakana">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="16.5" font-family="'Shippori Mincho', 'Klee One', serif" font-size="13" font-weight="600" text-anchor="middle" fill="currentColor">ア</text></svg>
      <span class="mob-label">Katakana</span>
    </button>
    <button class="mob-nav-btn" data-page="vocabulary" onclick="showPage('vocabulary')" aria-label="Kosakata">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
      <span class="mob-label">Kosakata</span>
    </button>
    <button class="mob-nav-btn" data-page="games" onclick="showPage('games')" aria-label="Game">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="12" x="2" y="6" rx="6"/><path d="M6 12h4m-2-2v4m10-2h.01m-4 0h.01"/></svg>
      <span class="mob-label">Game</span>
    </button>
  </nav>

  <!-- CUSTOM CONFIRMATION MODAL (ZERO BROWSER POPUP) -->
  <div id="custom-confirm-modal" class="modal-overlay hidden" style="z-index: 999999;">
    <div class="modal-card" style="max-width: 440px; padding: 28px 24px; text-align: center; border-radius: 12px; border: 1px solid var(--border); box-shadow: 0 16px 40px rgba(45,37,32,0.18);" onclick="event.stopPropagation()">
      <div id="custom-confirm-icon-wrap" style="width: 58px; height: 58px; border-radius: 50%; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; background: #FAF1EE; color: #C6533E;">
        <svg viewBox="0 0 24 24" style="width: 28px; height: 28px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      </div>
      <h3 id="custom-confirm-title" style="font-size: 1.25rem; font-weight: 700; color: #2F2620; margin-bottom: 8px;">Konfirmasi</h3>
      <p id="custom-confirm-msg" style="font-size: 0.92rem; color: #6E6157; line-height: 1.55; margin-bottom: 24px;">Apakah Anda yakin ingin melanjutkan tindakan ini?</p>
      <div style="display: flex; gap: 12px; justify-content: center;">
        <button type="button" id="custom-confirm-cancel-btn" style="flex: 1; padding: 12px 18px; border-radius: 12px; border: 1px solid var(--border); background: #FAF6F0; color: #2F2620; font-weight: 700; cursor: pointer; transition: 0.2s;">
          Batal
        </button>
        <button type="button" id="custom-confirm-ok-btn" style="flex: 1; padding: 12px 18px; border-radius: 12px; border: none; background: #C6533E; color: #FFFFFF; font-weight: 700; cursor: pointer; transition: 0.2s;">
          Lanjutkan
        </button>
      </div>
    </div>
  </div>

  <!-- CHARACTER DETAIL MODAL -->
  <div id="char-modal" class="modal-overlay hidden" onclick="closeModal()">
    <div class="modal-card" onclick="event.stopPropagation()">
      <button class="modal-close" onclick="closeModal()" title="Tutup Modal">
        <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>

      <div class="modal-char" id="modal-char">あ</div>
      <div class="modal-romaji" id="modal-romaji">a</div>

      <div class="modal-audio-row">
        <button class="modal-audio-btn" id="modal-audio-btn" title="Dengarkan pelafalan">
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
          <span>Dengarkan Pelafalan</span>
        </button>
      </div>

      <div class="modal-example" id="modal-example"></div>
      <div class="modal-mnemonic" id="modal-mnemonic"></div>

      <div class="modal-actions">
        <button class="modal-btn primary" id="modal-mark-btn" onclick="markLearned()">
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="20 6 9 17 4 12"/></svg>
          <span>Tandai Sudah Hafal</span>
        </button>
      </div>
    </div>
  </div>

  <!-- AUTH MODAL (LOGIN & REGISTER) -->
  <div id="auth-modal" class="modal-overlay hidden" onclick="closeAuthModal()">
    <div class="modal-card auth-modal-card" onclick="event.stopPropagation()">
      <button class="modal-close" onclick="closeAuthModal()" title="Tutup Modal">
        <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>

      <div class="auth-modal-header">
        <div class="auth-logo-badge"></div>
        <h2 class="auth-modal-title">SIJapanese Akun</h2>
        <p class="auth-modal-sub">Masuk untuk menyimpan nilai, kemajuan belajar &amp; akses dashboard!</p>
      </div>

      <!-- Tab Buttons -->
      <div class="auth-tabs-row">
        <button id="tab-btn-login" class="auth-tab-btn active" onclick="switchAuthTab('login')">Masuk (Login)</button>
        <button id="tab-btn-register" class="auth-tab-btn" onclick="switchAuthTab('register')">Daftar Akun Baru</button>
      </div>

      <!-- Quick Demo Switcher -->
      <div class="auth-quick-demo">
        <span class="quick-demo-label">Akses Cepat Uji Coba Belajar (1-Klik):</span>
        <div class="quick-demo-btns">
          <button type="button" class="btn-demo-chip chip-siswa" onclick="loginDemo('siswa')" title="Masuk sebagai Siswa (Kenji Pratama)">
            <strong>Siswa (Kenji)</strong>
          </button>
          <button type="button" class="btn-demo-chip chip-guru" onclick="loginDemo('guru')" title="Masuk sebagai Guru Bahasa Jepang">
            <strong>Guru (Sensei Tanaka)</strong>
          </button>
        </div>
      </div>

      <!-- Login Form -->
      <form id="auth-login-form" onsubmit="handleLoginSubmit(event)" class="auth-form">
        <div id="auth-login-error" class="auth-error-alert" style="display:none;"></div>

        <div class="form-group">
          <label>Email Pengguna</label>
          <input type="email" name="email" placeholder="contoh: guru@sijapanese.sch.id" required />
        </div>

        <div class="form-group">
          <label>Kata Sandi</label>
          <input type="password" name="password" placeholder="Masukkan kata sandi..." required />
        </div>

        <button type="submit" class="btn-auth-submit btn-red">
          <span>Masuk Sekarang</span>
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
      </form>

      <!-- Register Form -->
      <form id="auth-register-form" onsubmit="handleRegisterSubmit(event)" class="auth-form" style="display:none;">
        <div id="auth-register-error" class="auth-error-alert" style="display:none;"></div>

        <div class="form-group">
          <label>Nama Lengkap Siswa</label>
          <input type="text" name="name" placeholder="contoh: Kenji Pratama" required />
        </div>

        <div class="form-group">
          <label>Email Siswa</label>
          <input type="email" name="email" placeholder="contoh: kenji@sekolah.sch.id" required />
        </div>

        <div class="form-group">
          <label>Jenis Kelamin Siswa</label>
          <select name="gender">
            <option value="Laki-laki (MALE)">Laki-laki (MALE)</option>
            <option value="Perempuan (FEMALE)">Perempuan (FEMALE)</option>
          </select>
          <input type="hidden" name="avatar" value="img/avatar_default.svg" />
        </div>

        <div class="form-group">
          <label>Kata Sandi</label>
          <input type="password" name="password" placeholder="Minimal 6 karakter..." required minlength="6" />
        </div>

        <button type="submit" class="btn-auth-submit btn-blue">
          <span>Buat Akun Siswa</span>
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
      </form>
    </div>
  </div>

  <div id="toast" class="toast hidden"></div>

  <form id="logout-form" action="{{ route('logout') }}" method="POST" style="display: none;">
    @csrf
  </form>

  <script>
    @if(auth()->check())
      @php
        $authUser = auth()->user();
        $avatarRaw = $authUser->avatar ?: 'img/avatar_default.svg';
        $avatarUrl = (str_starts_with($avatarRaw, 'http://') || str_starts_with($avatarRaw, 'https://') || str_starts_with($avatarRaw, 'data:'))
          ? $avatarRaw 
          : asset($avatarRaw);
      @endphp
      window.LARAVEL_USER = {
        id: {{ $authUser->id }},
        name: {!! json_encode($authUser->name) !!},
        email: {!! json_encode($authUser->email) !!},
        role: {!! json_encode($authUser->role) !!},
        avatar: {!! json_encode($avatarUrl) !!},
        score: {{ $authUser->score ?? 0 }},
        reg_no: {!! json_encode($authUser->reg_no ?: ($authUser->isGuru() ? 'SIJ-2026-GURU01' : 'JFT-2026-51720')) !!},
        class_room: {!! json_encode($authUser->class_room ?: ($authUser->isGuru() ? 'Guru' : 'Kelas X-A')) !!},
        gender: {!! json_encode($authUser->gender ?: 'Laki-laki (MALE)') !!},
        birthdate: {!! json_encode($authUser->birthdate ?: '2007-09-16') !!}
      };
    @else
      window.LARAVEL_USER = null;
    @endif

    @if(isset($lessons))
      window.LARAVEL_LESSONS = {!! json_encode($lessons) !!};
    @else
      window.LARAVEL_LESSONS = null;
    @endif

    @if(isset($levels))
      window.LARAVEL_LEVELS = {!! json_encode($levels) !!};
    @else
      window.LARAVEL_LEVELS = null;
    @endif
  </script>

  <script src="js/data.js?v=18"></script>
  <script src="js/app.js?v=18"></script>
  <script src="js/materi.js?v=19"></script>
  <script src="js/auth.js?v=18"></script>
</body>
</html>
