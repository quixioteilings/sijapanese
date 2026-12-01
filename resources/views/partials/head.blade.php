<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content" />
<meta name="theme-color" content="#FAF4EE" />
<meta name="description" content="SIJapanese - Platform Edukasi Bahasa Jepang Interaktif untuk Menguasai Hiragana, Katakana, Kosakata, dan Sky Atk Defense." />
<title>@yield('title', 'SIJapanese - Belajar Bahasa Jepang Interaktif')</title>
<link rel="icon" type="image/jpeg" href="{{ asset('img/logo-sijapanese.jpg') }}" />
<link rel="apple-touch-icon" href="{{ asset('img/logo-sijapanese.jpg') }}" />
<link rel="dns-prefetch" href="https://fonts.googleapis.com" />
<link rel="dns-prefetch" href="https://fonts.googleapis.com" />
<link rel="dns-prefetch" href="https://fonts.gstatic.com" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&family=Shippori+Mincho:wght@500;700&family=Klee+One:wght@400;600&display=swap" media="print" onload="this.media='all'" />
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&family=Shippori+Mincho:wght@500;700&family=Klee+One:wght@400;600&display=swap" /></noscript>
<link rel="preload" href="{{ asset('css/bundle.min.css') }}?v=6" as="style" />
<link rel="stylesheet" href="{{ asset('css/bundle.min.css') }}?v=6" />
<link rel="stylesheet" href="{{ asset('css/responsive-webview.css') }}?v=65" />
<meta name="csrf-token" content="{{ csrf_token() }}">
<style>
  .sij-modal-backdrop, .sij-loading-overlay {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 9999;
  }
  a, a:hover, a:focus, a:active, a:visited,
  .hero-act-card, .hero-act-card *,
  .mob-nav-btn, .mob-nav-btn *,
  .nav-btn, .nav-btn *,
  .module-flat-row, .module-flat-row *,
  .seamless-kana-link, .seamless-kana-link * {
    text-decoration: none !important;
  }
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
    padding-bottom: 0 !important;
  }
  #page-home {
    margin-bottom: 0 !important;
    padding-bottom: 0 !important;
  }
  @media (max-width: 900px) {
    #page-home .site-footer {
      padding-bottom: calc(84px + env(safe-area-inset-bottom, 0px)) !important;
    }
  }
</style>
@stack('head')
