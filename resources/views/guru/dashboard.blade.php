<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content" />
  <meta name="theme-color" content="#FAF4EE" />
  <meta name="csrf-token" content="{{ csrf_token() }}" />
  <title>Dashboard Guru - SIJapanese</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Klee+One:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Shippori+Mincho:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="{{ asset('css/style.css') }}?v=20261119_v21_irodori_pages" />
  <link rel="stylesheet" href="{{ asset('css/materi.css') }}?v=20261119_v21_irodori_pages" />
  <link rel="stylesheet" href="{{ asset('css/auth.css') }}?v=20261119_v21_irodori_pages" />
  <link rel="stylesheet" href="{{ asset('css/guru.css') }}?v=20261126_v2" />
  <link rel="stylesheet" href="{{ asset('css/responsive-webview.css') }}?v=91" />
  @if(session('auth_welcome_loading'))
  <style id="sij-auth-loading-critical">
    body.sij-auth-loading {
      overflow: hidden;
    }
    body.sij-auth-loading .guru-navbar,
    body.sij-auth-loading .guru-container {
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
<body class="{{ session('auth_welcome_loading') ? 'sij-auth-loading' : '' }}" data-page="guru">
  @if(session('auth_welcome_loading'))
  @include('partials.auth-welcome-popup', ['welcomeLabel' => 'Menyiapkan dashboard guru'])
  <script src="{{ asset('js/progress.js') }}?v=3" defer></script>
  @endif

  @include('guru.partials.navbar')

  <main class="guru-container">

    @if(session('success'))
    <div style="background:#ECFDF5; border:1px solid #10B981; color:#065F46; padding:0.95rem 1.4rem; border-radius:12px; margin-bottom:1.5rem; display:flex; align-items:center; justify-content:space-between; font-weight:700; box-shadow:0 1px 3px rgba(16,185,129,0.1);">
      <div style="display:flex; align-items:center; gap:0.65rem;">
        <span>{{ session('success') }}</span>
      </div>
      <button type="button" onclick="this.parentElement.remove()" style="background:transparent; border:none; font-size:1.3rem; cursor:pointer; color:#065F46; line-height:1;" aria-label="Tutup notifikasi">&times;</button>
    </div>
    @endif

    @if(session('error'))
    <div style="background:#FEF2F2; border:1px solid #EF4444; color:#991B1B; padding:0.95rem 1.4rem; border-radius:12px; margin-bottom:1.5rem; display:flex; align-items:center; justify-content:space-between; font-weight:700; box-shadow:0 1px 3px rgba(239,68,68,0.1);">
      <div style="display:flex; align-items:center; gap:0.65rem;">
        <span>{{ session('error') }}</span>
      </div>
      <button type="button" onclick="this.parentElement.remove()" style="background:transparent; border:none; font-size:1.3rem; cursor:pointer; color:#991B1B; line-height:1;" aria-label="Tutup notifikasi">&times;</button>
    </div>
    @endif

    @if(isset($errors) && $errors->any())
    <div style="background:#FEF2F2; border:1px solid #EF4444; color:#991B1B; padding:0.95rem 1.4rem; border-radius:12px; margin-bottom:1.5rem; font-weight:600;">
      <div style="font-weight:700; margin-bottom:0.4rem;">Perhatian: Ada kesalahan input data:</div>
      <ul style="margin:0; padding-left:1.2rem;">
        @foreach($errors->all() as $err)
        <li>{{ $err }}</li>
        @endforeach
      </ul>
    </div>
    @endif

    @include('guru.partials.kpi')
    @include('guru.partials.tabs-nav')
    @include('guru.partials.tab-levels')
    @include('guru.partials.tab-lessons')
    @include('guru.partials.tab-quests')
    @include('guru.partials.tab-students')
    @include('guru.partials.tab-minigames')

  </main>

  @include('guru.partials.modals')
  @include('guru.partials.scripts')

</body>
</html>
