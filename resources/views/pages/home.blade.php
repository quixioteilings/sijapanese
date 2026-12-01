@extends('layouts.app')

@section('title', 'SIJapanese - Belajar Bahasa Jepang Interaktif')

@section('content')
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

            <!-- ILUSTRASI SVG ART NAIK KE ATAS -->
            <div class="hero-visual">
          <div class="hero-seamless-art">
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
              <circle cx="190" cy="148" r="102" fill="url(#ensoRed)"/>
              <path d="M90 245 L165 95 L178 95 L184 108 L196 108 L202 95 L215 95 L290 245 Z" fill="url(#fujiGrad)"/>
              <path d="M165 95 L178 95 L184 108 L196 108 L202 95 L215 95 L226 122 L212 130 L204 120 L195 132 L185 118 L175 130 L165 120 Z" fill="#FFFFFF" opacity="0.9"/>
              <g transform="translate(268, 178) scale(0.65)" opacity="0.55">
                <path d="M8 12 Q30 8 52 12" stroke="#B33E2B" stroke-width="5" stroke-linecap="round" fill="none"/>
                <line x1="12" y1="18" x2="48" y2="18" stroke="#B33E2B" stroke-width="3.5"/>
                <line x1="18" y1="12" x2="18" y2="52" stroke="#B33E2B" stroke-width="4.5"/>
                <line x1="42" y1="12" x2="42" y2="52" stroke="#B33E2B" stroke-width="4.5"/>
                <rect x="27" y="13" width="6" height="6" fill="#B33E2B"/>
              </g>
            </svg>

            <div class="seamless-art-content">
              <div class="seamless-top-bar">
                <span class="seamless-sub-label">SIJapanese &bull; Belajar Bahasa Jepang</span>
                <div class="hanko-seal" onclick="speakJapanese('にほんご')" title="Klik untuk mendengarkan: にほんご">
                  <span class="hanko-text">日本<br/>語</span>
                </div>
              </div>

              <div class="seamless-center-kanji" onclick="speakJapanese('にほんご')" title="Klik untuk memutar audio: にほんご">
                <span class="seamless-rubi">にほんご</span>
                <span class="seamless-kanji-title">日本語</span>
                <span class="seamless-romaji-tag">NIHONGO &bull; SIJAPANESE</span>
              </div>

              <div class="seamless-kana-row flat-kana-links">
                <a href="{{ route('hiragana') }}" class="seamless-kana-link" aria-label="Buka Huruf Hiragana">
                  <span class="s-kana-char">あ</span>
                  <span class="s-kana-sub">Hiragana</span>
                </a>
                <span class="kana-link-divider" aria-hidden="true"></span>
                <a href="{{ route('katakana') }}" class="seamless-kana-link" aria-label="Buka Huruf Katakana">
                  <span class="s-kana-char">ア</span>
                  <span class="s-kana-sub">Katakana</span>
                </a>
                <span class="kana-link-divider" aria-hidden="true"></span>
                <a href="{{ route('vocabulary') }}" class="seamless-kana-link" aria-label="Buka Kosakata">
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

            <!-- KARTU AKSI DI BAWAH SVG -->
            <div class="hero-action-cards">
            <a href="{{ route('materi') }}" class="hero-act-card card-learn" role="button" aria-label="Mulai Belajar 19 Modul Terstruktur">
              <div class="act-card-top">
                <span class="act-kanji-badge">学</span>
                <span class="act-pill-tag">Kurikulum</span>
              </div>
              <div class="act-card-body">
                <h2 class="act-card-title">Mulai Belajar</h2>
                <p class="act-card-desc">19 Modul Terstruktur &amp; Budaya</p>
              </div>
              <div class="act-card-footer">
                <span>Buka Modul</span>
                <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </div>
            </a>

            <a href="{{ route('games') }}" class="hero-act-card card-play" role="button" aria-label="Buka Mini Games Edukasi">
              <div class="act-card-top">
                <span class="act-kanji-badge badge-gold">遊</span>
                <span class="act-pill-tag tag-gold">Interaktif</span>
              </div>
              <div class="act-card-body">
                <h2 class="act-card-title">Mini Games</h2>
                <p class="act-card-desc">Tantangan Refleks &amp; Kuis</p>
              </div>
              <div class="act-card-footer">
                <span>Mulai Main</span>
                <svg viewBox="0 0 24 24" class="svg-act-arrow"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </div>
            </a>
          </div>
        </div>
      </div>
      </section>

      <section class="features-section">
        <div class="section-header">
          <span class="section-tag">MENU PEMBELAJARAN</span>
          <h2>Modul Pembelajaran</h2>
          <p>Pilihan materi dan latihan terstruktur sesuai jenjang belajar</p>
        </div>

        <div class="feature-cards module-flat-list">
          <a href="{{ route('materi') }}" class="feature-card module-flat-row feature-card-materi" aria-label="Buka Materi Pembelajaran">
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
          </a>

          <a href="{{ route('hiragana') }}" class="feature-card module-flat-row feature-card-hiragana" aria-label="Buka Huruf Hiragana">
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
          </a>

          <a href="{{ route('katakana') }}" class="feature-card module-flat-row feature-card-katakana" aria-label="Buka Huruf Katakana">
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
          </a>

          <a href="{{ route('vocabulary') }}" class="feature-card module-flat-row feature-card-vocab" aria-label="Buka Bank Kosakata">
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
          </a>
        </div>
      </section>

      @include('partials.footer')
    </div>
@endsection
