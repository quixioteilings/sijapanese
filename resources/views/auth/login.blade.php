<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content" />
  <meta name="theme-color" content="#F8F4EC" />
  <title>Masuk Portal Siswa &amp; Guru - SIJapanese</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Klee+One:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Shippori+Mincho:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      /* Warm Japanese Terracotta (Akane-iro) */
      --red: #BA5444;
      --red-light: #CA6757;
      --red-dark: #9A3F31;
      --red-pale: #FAF1EE;
      --red-border: #F1D6CF;
      --sk-card: #B33E2B;
      --sk-ink: #FFFFFF;
      --sk-dim: #6B5E55;
      --sk-soft: #E5DCD2;
      --sk-pri: #B33E2B;
      --sk-pri-ink: #FFFFFF;
      --sk-acc: #FFFFFF;
      --sk-track: #E5DCD2;
      --sk-r: 10px;
      --sk-bw: 1.5px;
      --sk-sh: 0 3px 0 #8F2F20;
      --sk-btn-sh: 0 3px 0 #8F2F20;
      --sk-btn-line: #8F2F20;
      --sk-alt-sh: 0 2px 0 #E5DCD2;
      --sk-alt-line: #D5C9BC;
      --sk-tick: #2B211E;
      --sk-fill: #B33E2B;
      --sk-on-pri: #FFFFFF;

      /* Warm Muted Indigo */
      --blue: #3E6B89;
      --blue-light: #5281A1;
      --blue-dark: #2E5169;
      --blue-pale: #EFF4F8;
      --blue-border: #D1DFE9;

      /* Warm Matcha Green */
      --green: #437856;
      --green-pale: #F0F6F2;
      --green-border: #D0E4D7;

      /* Deep Warm Espresso Charcoal (Zero Glare) */
      --text: #2F2620;
      --text-soft: #6E6157;
      --text-light: #A3968B;

      /* Warm Washi Off-White (Kinari) - Harmonis dengan Dashboard & Profil */
      --bg: #F8F4EC;
      --bg-warm: #EFE8DC;
      --card: #FAF4EE;
      --card-warm: #F4EFE6;
      --card-inner: #EDE6DA;
      --border: #DFD7C8;
      --border-light: #EBE4D8;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    html {
      -webkit-tap-highlight-color: transparent;
      -webkit-text-size-adjust: 100%;
      overscroll-behavior-y: none;
    }
    h1, h2, .login-title, .register-title, .brand-text { font-family: 'Shippori Mincho', 'Noto Serif JP', serif; }
    h3, h4 { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; }
    body {
      font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 500;
      background: radial-gradient(circle at 10% 20%, #FAF1EE 0%, #F5EFE6 50%, #F8F4EC 100%);
      min-height: 100vh;
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: max(24px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) max(24px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
      color: var(--text);
    }
    .login-container {
      width: 100%;
      max-width: 480px;
    }
    .login-card {
      background: var(--card);
      border: 1.5px solid var(--border);
      border-radius: 24px;
      padding: 2.2rem 2rem;
      box-shadow: 0 20px 40px -15px rgba(60, 45, 30, 0.10);
      position: relative;
    }
    .login-header {
      text-align: center;
      margin-bottom: 1.8rem;
    }
    .logo-badge {
      width: 58px;
      height: 58px;
      border-radius: 18px;
      background: var(--red-pale);
      border: 2px solid var(--red-border);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 0.85rem;
      box-shadow: 0 4px 14px rgba(186, 84, 68, 0.15);
    }
    .logo-badge svg {
      width: 32px;
      height: 32px;
    }
    .login-title {
      font-size: 1.6rem;
      font-weight: 800;
      color: var(--text);
      letter-spacing: -0.02em;
    }
    .login-title span {
      color: var(--red);
    }
    .login-sub {
      font-size: 0.88rem;
      color: var(--text-soft);
      margin-top: 0.35rem;
    }
    .alert-box {
      padding: 0.85rem 1rem;
      border-radius: 12px;
      font-size: 0.86rem;
      font-weight: 700;
      margin-bottom: 1.25rem;
      display: flex;
      align-items: flex-start;
      gap: 0.65rem;
      line-height: 1.4;
    }
    .alert-icon-svg {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
      margin-top: 1px;
    }
    .alert-error {
      background: #FAF1EE;
      border: 1.5px solid #F1D6CF;
      color: #BA5444;
    }
    .alert-warning {
      background: #FFFBEB;
      border: 1.5px solid #FDE68A;
      color: #D97706;
    }
    .alert-success {
      background: var(--green-pale);
      border: 1.5px solid var(--green-border);
      color: var(--green);
    }
    .form-group {
      margin-bottom: 1.15rem;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }
    .form-group label {
      font-size: 0.86rem;
      font-weight: 700;
      color: var(--text);
    }
    .input-pass-wrap {
      position: relative;
      width: 100%;
    }
    .form-group input {
      width: 100%;
      padding: 0.85rem 1rem;
      border: 1.5px solid var(--border);
      border-radius: 12px;
      font-size: 0.95rem;
      font-family: inherit;
      color: var(--text);
      background: #FDFBF7;
      transition: all 0.2s ease;
      outline: none;
    }
    .input-pass-wrap input {
      padding-right: 2.85rem;
    }
    .form-group input:focus {
      border-color: var(--red);
      background: #FFFFFF;
      box-shadow: 0 0 0 3px rgba(186, 84, 68, 0.12);
    }
    .btn-toggle-pass {
      position: absolute;
      right: 6px;
      top: 50%;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      min-width: 44px;
      min-height: 44px;
      padding: 6px;
      cursor: pointer;
      color: var(--text-soft);
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      transition: color 0.15s ease;
    }
    .btn-toggle-pass:hover {
      color: var(--text);
    }
    .form-extras-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.85rem;
      font-size: 0.84rem;
    }
    .remember-wrap {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      color: var(--text-soft);
      cursor: pointer;
      user-select: none;
      font-weight: 600;
    }
    .remember-wrap input[type="checkbox"] {
      width: 16px;
      height: 16px;
      accent-color: var(--red);
      cursor: pointer;
    }
    .btn-submit-login {
      width: 100%;
      padding: 0.9rem 1.2rem;
      background: linear-gradient(135deg, var(--red) 0%, var(--red-dark) 100%);
      color: #FFFFFF;
      border: none;
      border-radius: 14px;
      font-size: 1rem;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(186, 84, 68, 0.28);
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }
    .btn-submit-login:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(186, 84, 68, 0.38);
    }
    .btn-submit-login:active {
      transform: translateY(0);
    }
    .btn-submit-login:disabled {
      opacity: 0.72;
      cursor: wait;
      transform: none;
    }

    .bottom-links {
      margin-top: 1.8rem;
      padding-top: 1.25rem;
      border-top: 1.5px solid var(--border-light);
      text-align: center;
      font-size: 0.88rem;
      color: var(--text-soft);
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }
    .bottom-links a {
      color: var(--blue);
      font-weight: 700;
      text-decoration: none;
      display: inline-block;
      padding: 10px 6px;
      transition: color 0.15s ease;
    }
    .bottom-links a:hover {
      color: var(--blue-dark);
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      .form-group input {
        font-size: 16px;
      }
      button, a {
        touch-action: manipulation;
      }
    }

    @media (max-width: 480px) {
      body {
        padding: max(16px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(16px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
      }
      .login-card {
        padding: 1.8rem 1.3rem;
        border-radius: 20px;
      }
      .login-title {
        font-size: 1.45rem;
      }
      .form-group input {
        font-size: 16px;
        padding: 0.8rem 0.9rem;
      }
      .btn-submit-login {
        padding: 0.85rem;
        font-size: 0.95rem;
        min-height: 46px;
      }
    }
  </style>
  <style>
    html { overflow-x: clip; }
    sakuga-button { width: 100%; max-width: 100%; display: block; cursor: pointer; }
    sakuga-button::part(button) {
      width: 100%;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-style: normal;
      font-size: 0.95rem;
      font-weight: 700;
      padding: 12px 20px;
      min-height: 46px;
      border-radius: 10px;
      border: 1px solid #8F2F20;
      box-shadow: 0 2px 6px rgba(43, 33, 30, 0.14);
      letter-spacing: 0;
    }
    sakuga-checkbox {
      --sk-card: #FFFFFF;
      --sk-ink: #B33E2B;
      --sk-tick: #B33E2B;
      --sk-acc: #B33E2B;
      --sk-sh: 0 1px 4px rgba(43, 33, 30, 0.08);
      --sk-bw: 1.5px;
      color: #5C524C;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.88rem;
      font-weight: 600;
    }
    sakuga-checkbox::part(box) {
      width: 24px;
      height: 24px;
      border-radius: 6px;
      box-shadow: 0 1px 4px rgba(43, 33, 30, 0.08);
    }
    .sij-auth-loading-popup {
      position: fixed;
      inset: 0;
      z-index: 12000;
      background: rgba(43, 33, 30, 0.28);
      backdrop-filter: blur(3px);
      -webkit-backdrop-filter: blur(3px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .sij-auth-loading-popup[hidden] {
      display: none !important;
    }
    .sij-auth-loading-card {
      background: #FFFFFF;
      border: 1px solid #E5DCD2;
      border-radius: 18px;
      padding: 22px 24px 28px;
      box-shadow: 0 12px 32px rgba(43, 33, 30, 0.16);
      display: flex;
      flex-direction: column;
      align-items: center;
      max-width: 100%;
    }
    .sij-auth-loading-title {
      font-size: 0.96rem;
      font-weight: 700;
      color: #2B211E;
      margin-bottom: 4px;
      text-align: center;
    }
    sakuga-progress#sij-auth-progress {
      --sk-progress-width: 280px;
      --sk-card: #FAF7F2;
      --sk-ink: #2B211E;
      --sk-fill: #B33E2B;
      --sk-acc: #B33E2B;
      --sk-soft: #E5DCD2;
      color: #2B211E;
    }
  </style>
</head>
<body>

  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <div class="logo-badge" style="overflow:hidden; padding:0;">
          <img src="{{ asset('img/logo-sijapanese.jpg') }}" alt="SIJapanese" style="width:100%; height:100%; object-fit:cover; display:block;" />
        </div>
        <h1 class="login-title">SI<span>Japanese</span></h1>
        <p class="login-sub">Masuk ke Portal Siswa &amp; Dashboard Guru</p>
      </div>

      <!-- Flash Alerts (STRICT ZERO EMOJI) -->
      @if(session('error'))
      <div class="alert-box alert-error">
        <svg viewBox="0 0 24 24" class="alert-icon-svg" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <span>{{ session('error') }}</span>
      </div>
      @endif

      @if(session('warning'))
      <div class="alert-box alert-warning">
        <svg viewBox="0 0 24 24" class="alert-icon-svg" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        <span>{{ session('warning') }}</span>
      </div>
      @endif

      @if(session('success'))
      <div class="alert-box alert-success">
        <svg viewBox="0 0 24 24" class="alert-icon-svg" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        <span>{{ session('success') }}</span>
      </div>
      @endif

      @if($errors->any())
      <div class="alert-box alert-error">
        <svg viewBox="0 0 24 24" class="alert-icon-svg" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <span>{{ $errors->first() }}</span>
      </div>
      @endif

      <!-- Form Login -->
      <form action="{{ route('login.post') }}" method="POST" id="main-login-form">
        @csrf

        <div class="form-group">
          <label for="input-email">Alamat Email atau NISN Siswa</label>
          <input type="text" name="email" id="input-email" placeholder="contoh: siswa@sekolah.sch.id atau NISN" value="{{ old('email') }}" required autofocus autocomplete="username" />
        </div>

        <div class="form-group">
          <label for="input-password">Kata Sandi</label>
          <div class="input-pass-wrap">
            <input type="password" name="password" id="input-password" placeholder="Masukkan kata sandi..." required autocomplete="current-password" />
            <button type="button" class="btn-toggle-pass" onclick="togglePassVisibility('input-password', this)" title="Lihat/Sembunyikan Sandi">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>

        <div class="form-extras-row">
          <sakuga-checkbox id="remember-checkbox" name="remember" value="1" checked>Ingat Saya di Perangkat Ini</sakuga-checkbox>
        </div>

        <div style="display:flex; justify-content:center; margin-top:8px;">
          <sakuga-button type="submit" id="btn-login-submit">Masuk Sekarang</sakuga-button>
        </div>
      </form>

      <div class="bottom-links">
        <div>Belum memiliki akun siswa? <a href="{{ route('register') }}">Daftar Akun Baru</a></div>
        <div><a href="{{ route('home') }}">Kembali ke Beranda</a></div>
      </div>
    </div>
  </div>

  <script src="{{ asset('js/button.js') }}?v=5"></script>
  <script src="{{ asset('js/checkbox.js') }}?v=4" defer></script>
  <script>
    (function() {
      const form = document.querySelector('.login-card form');
      const btn = document.getElementById('btn-login-submit');
      const rememberEl = document.getElementById('remember-checkbox');
      let submitting = false;
      if (rememberEl) {
        rememberEl.addEventListener('change', function() {
          rememberEl.setAttribute('aria-checked', rememberEl.checked ? 'true' : 'false');
        });
      }
      if (form && btn) {
        form.addEventListener('submit', function(e) {
          if (submitting) {
            e.preventDefault();
            return;
          }
          if (!form.checkValidity()) return;
          e.preventDefault();
          submitting = true;
          btn.style.pointerEvents = 'none';
          if (typeof btn.done === 'function') btn.done();
          setTimeout(function() {
            HTMLFormElement.prototype.submit.call(form);
          }, 420);
        });
      }
    })();
    function togglePassVisibility(inputId, btn) {
      const input = document.getElementById(inputId);
      if (!input) return;
      if (input.type === 'password') {
        input.type = 'text';
        btn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
      } else {
        input.type = 'password';
        btn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
      }
    }
  </script>
</body>
</html>
