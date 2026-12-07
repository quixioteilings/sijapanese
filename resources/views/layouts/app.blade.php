<!DOCTYPE html>
<html lang="id">
<head>
  @include('partials.head')
  @if(session('auth_welcome_loading'))
  <style id="sij-auth-loading-critical">
    body.sij-auth-loading {
      overflow: hidden;
    }
    body.sij-auth-loading #app {
      filter: blur(14px);
      -webkit-filter: blur(14px);
      opacity: 0.25;
      pointer-events: none;
      user-select: none;
      transition: filter 260ms ease, opacity 260ms ease;
    }
  </style>
  @endif
</head>
<body class="{{ session('auth_welcome_loading') ? 'sij-auth-loading' : '' }}" data-page="{{ $currentPage ?? 'home' }}" @if(isset($kanaType)) data-kana-type="{{ $kanaType }}" @endif data-home-layout="flat-v6">
  @include('partials.auth-welcome-popup')

  <div id="app">
    @include('partials.header', ['currentPage' => $currentPage ?? 'home'])
    @include('partials.page-nav', ['currentPage' => $currentPage ?? 'home', 'kanaType' => $kanaType ?? null])

    @yield('content')

    @include('partials.modals')
    @include('partials.bottom-nav', ['currentPage' => $currentPage ?? 'home'])
  </div>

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
        class_room: {!! json_encode($authUser->class_room ?: ($authUser->isGuru() ? 'Guru' : 'Kelas 10')) !!},
        major: {!! json_encode($authUser->major ?: ($authUser->isGuru() ? '' : 'RPL')) !!},
        gender: {!! json_encode($authUser->gender ?: 'Laki-laki (MALE)') !!},
        birthdate: {!! json_encode($authUser->birthdate ?: '2007-09-16') !!}
      };
    @else
      window.LARAVEL_USER = null;
    @endif
  </script>

  <script src="{{ asset('js/button.js') }}?v=4" defer></script>
  <script src="{{ asset('js/radio.js') }}?v=1" defer></script>
  @if(session('auth_welcome_loading'))
    <script src="{{ asset('js/progress.js') }}?v=3" defer></script>
  @endif
  <script src="{{ asset('js/data.js') }}?v=30" defer></script>
  <script src="{{ asset('js/app.js') }}?v=46" defer></script>
  <script src="{{ asset('js/materi.js') }}?v=42" defer></script>
  <script src="{{ asset('js/auth.js') }}?v=35" defer></script>
  @stack('scripts')
  <script>
    // Multi-page init: call the right init function based on current page
    document.addEventListener('DOMContentLoaded', function() {
      var page = document.body.dataset.page || 'home';

      // Load saved state
      if (typeof loadState === 'function') loadState();
      if (typeof updateScoreDisplay === 'function') updateScoreDisplay();

      // Mark current page as active without full showPage() navigation
      var targetEl = document.getElementById('page-' + page);
      if (targetEl) {
        targetEl.classList.add('active');
      }

      // Page-specific init
      switch(page) {
        case 'home':
          if (typeof updateProgressBars === 'function') updateProgressBars();
          if (typeof initDailyWordCard === 'function') initDailyWordCard();
          break;
        case 'aksara':
        case 'hiragana':
        case 'katakana':
          var kanaType = document.body.dataset.kanaType || (window.location.pathname.includes('katakana') ? 'katakana' : 'hiragana');
          if (typeof renderCharGrid === 'function') renderCharGrid(kanaType);
          break;
        case 'vocabulary':
          if (typeof initVocabularySystem === 'function') initVocabularySystem();
          break;
        case 'materi':
          if (typeof initMateriPage === 'function') initMateriPage();
          break;
        case 'games':
          if (typeof showGameMenu === 'function') showGameMenu();
          break;
        case 'monster':
          if (typeof initMonsterLobby === 'function') initMonsterLobby();
          break;
      }

      // Footer only on home
      var siteFooter = document.querySelector('.site-footer');
      if (siteFooter) {
        siteFooter.style.display = (page === 'home') ? '' : 'none';
      }

      // Store active page for sessionStorage compat
      try { sessionStorage.setItem('sijapanese_active_page', page); } catch(e) {}
    });
  </script>
</body>
</html>
