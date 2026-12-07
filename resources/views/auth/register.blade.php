<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content" />
  <meta name="theme-color" content="#F8F4EC" />
  <title>Daftar Akun Siswa Baru - SIJapanese</title>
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
      overflow-x: clip;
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
    .register-container {
      width: 100%;
      max-width: 500px;
    }
    .register-card {
      background: var(--card);
      border: 1.5px solid var(--border);
      border-radius: 24px;
      padding: 2.2rem 2rem;
      box-shadow: 0 20px 40px -15px rgba(60, 45, 30, 0.10);
      position: relative;
    }
    .header {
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
    .header-title {
      font-size: 1.6rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: var(--text);
    }
    .header-title span {
      color: var(--red);
    }
    .header-sub {
      color: var(--text-soft);
      font-size: 0.88rem;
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
      background: #FAF1EE;
      border: 1.5px solid #F1D6CF;
      color: #BA5444;
      line-height: 1.4;
    }
    .alert-icon-svg {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
      margin-top: 1px;
    }
    .form-group {
      margin-bottom: 1.15rem;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }
    .form-row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.85rem;
      align-items: end;
    }
    .form-group label {
      font-size: 0.86rem;
      font-weight: 700;
      color: var(--text);
    }
    .form-group input,
    .form-group select {
      width: 100%;
      padding: 0.85rem 1rem;
      border: 1.5px solid var(--border);
      border-radius: 12px;
      font-size: 0.95rem;
      font-family: inherit;
      color: var(--text);
      background: #FDFBF7;
      outline: none;
      transition: all 0.2s ease;
    }
    .form-group select {
      appearance: none;
      -webkit-appearance: none;
      -moz-appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236E6157' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
      background-repeat: no-repeat !important;
      background-position: right 1rem center !important;
      background-size: 16px 16px !important;
      padding-right: 2.75rem !important;
      cursor: pointer;
    }
    .form-group select:focus {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23BA5444' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
      background-repeat: no-repeat !important;
      background-position: right 1rem center !important;
      background-size: 16px 16px !important;
    }
    .form-group select option {
      background-color: #FAF4EE;
      color: #2F2620;
      padding: 0.5rem;
      font-weight: 600;
    }
    .input-pass-wrap {
      position: relative;
      width: 100%;
    }
    .input-pass-wrap input {
      padding-right: 2.85rem;
    }
    .form-group input:focus,
    .form-group select:focus {
      border-color: var(--red);
      background-color: #FFFFFF;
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

    /* Gender Cards Grid */
    .gender-cards-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      margin-top: 0.25rem;
    }
    .gender-card-item {
      cursor: pointer;
      position: relative;
    }
    .gender-card-item input {
      position: absolute;
      opacity: 0;
      pointer-events: none;
    }
    .gender-card-inner {
      border: 2px solid var(--border);
      border-radius: 14px;
      padding: 0.75rem 0.85rem;
      display: flex;
      align-items: center;
      gap: 0.65rem;
      background: var(--card-warm);
      transition: all 0.2s ease;
    }
    .gender-icon-wrap {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: var(--card);
      border: 1.5px solid var(--border);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--text-soft);
      flex-shrink: 0;
      transition: all 0.2s ease;
    }
    .gender-title {
      font-size: 0.90rem;
      font-weight: 800;
      color: var(--text);
      display: block;
      line-height: 1.2;
    }
    .gender-sub {
      font-size: 0.72rem;
      color: var(--text-soft);
      font-weight: 600;
    }
    .gender-card-item input:checked + .gender-card-inner {
      border-color: var(--red);
      background: var(--red-pale);
      box-shadow: 0 4px 12px rgba(186, 84, 68, 0.12);
    }
    .gender-card-item input:checked + .gender-card-inner .gender-icon-wrap {
      background: var(--red-pale);
      border-color: var(--red-border);
      color: var(--red);
    }

    sakuga-radio {
      --sk-card: #FFFFFF;
      --sk-ink: #C5B9AC;
      --sk-pri: #B33E2B;
      --sk-acc: #B33E2B;
      --sk-bw: 2px;
      display: block;
      margin-top: 0.35rem;
    }
    sakuga-radio::part(group) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.75rem;
      align-items: stretch;
    }
    sakuga-radio::part(option) {
      background: var(--card-warm);
      border: 1.5px solid var(--border);
      border-radius: 12px;
      padding: 0.7rem 0.85rem;
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--text);
      box-shadow: 0 1px 4px rgba(43, 33, 30, 0.08);
      min-height: 46px;
      height: 100%;
      display: flex;
      align-items: center;
    }
    sakuga-radio::part(dot) {
      width: 22px;
      height: 22px;
      box-shadow: 0 1px 3px rgba(43, 33, 30, 0.08);
    }
    @media (max-width: 480px) {
      sakuga-radio::part(group) {
        grid-template-columns: 1fr;
      }
    }

    /* Custom Photo Upload Card */
    .upload-avatar-box {
      border: 1.5px dashed var(--border);
      border-radius: 14px;
      padding: 0.75rem 0.9rem;
      background: var(--card-warm);
      transition: all 0.2s ease;
    }
    .upload-avatar-box.has-file {
      border-color: var(--blue);
      background: var(--blue-pale);
    }
    .upload-avatar-row {
      display: flex;
      align-items: center;
      gap: 0.85rem;
    }
    .upload-avatar-preview {
      width: 46px;
      height: 46px;
      border-radius: 50%;
      border: 2px solid var(--border);
      overflow: hidden;
      flex-shrink: 0;
      background: var(--card);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .upload-avatar-preview img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .upload-avatar-info {
      flex: 1;
      min-width: 0;
    }
    .upload-avatar-title {
      font-size: 0.84rem;
      font-weight: 700;
      color: var(--text);
    }
    .upload-avatar-desc {
      font-size: 0.72rem;
      color: var(--text-soft);
      margin-bottom: 0.35rem;
    }
    .upload-avatar-btns {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .btn-choose-file {
      min-height: 44px;
      padding: 0.5rem 0.9rem;
      border-radius: 8px;
      font-size: 0.78rem;
      font-weight: 700;
      font-family: inherit;
      background: var(--card);
      border: 1.5px solid var(--border);
      color: var(--text);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      transition: all 0.15s ease;
    }
    .btn-choose-file:hover {
      border-color: var(--blue);
      color: var(--blue);
      background: #FFFFFF;
    }
    .btn-cancel-custom-photo {
      padding: 0.35rem 0.6rem;
      border-radius: 8px;
      font-size: 0.75rem;
      font-weight: 700;
      font-family: inherit;
      background: var(--red-pale);
      border: 1px solid var(--red-border);
      color: var(--red);
      cursor: pointer;
    }

    .pass-match-msg {
      font-size: 0.78rem;
      font-weight: 700;
      margin-top: 0.25rem;
      display: none;
    }
    .pass-match-msg.match {
      color: #059669;
      display: block;
    }
    .pass-match-msg.mismatch {
      color: #DC2626;
      display: block;
    }

    .btn-submit {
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
      margin-top: 0.6rem;
    }
    .btn-submit:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(186, 84, 68, 0.38);
    }
    .btn-submit:active {
      transform: translateY(0);
    }
    .btn-submit:disabled {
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
      .form-group input,
      .form-group select {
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
      .register-card {
        padding: 1.8rem 1.3rem;
        border-radius: 20px;
      }
      .header-title {
        font-size: 1.45rem;
      }
      .form-row-2 {
        grid-template-columns: 1fr;
        gap: 0;
      }
      .form-group input,
      .form-group select {
        padding: 0.8rem 0.9rem;
        font-size: 16px;
      }
      .btn-submit {
        padding: 0.85rem;
        font-size: 0.95rem;
        min-height: 46px;
      }
    }
  </style>
  <style>
    html, body { overflow-x: clip; }
    sakuga-button { width: 100%; max-width: 100%; display: block; }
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

    /* Custom Washi & Ink Dropdown (Kelas / Rombel) */
    .sij-select {
      position: relative;
      width: 100%;
    }
    .sij-select-trigger {
      width: 100%;
      min-height: 49px;
      padding: 0.72rem 0.95rem;
      border-radius: 12px;
      border: 1.5px solid var(--border);
      background: var(--card-warm);
      color: var(--text);
      font-family: inherit;
      font-size: 0.94rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      cursor: pointer;
      text-align: left;
      transition: border-color 140ms ease, background-color 140ms ease, box-shadow 140ms ease;
    }
    .sij-select-trigger:hover {
      border-color: #C5B9AC;
      background: #FFFFFF;
    }
    .sij-select.is-open .sij-select-trigger,
    .sij-select-trigger:focus-visible {
      outline: none;
      border-color: var(--red);
      background: #FFFFFF;
      box-shadow: 0 0 0 3px rgba(179, 62, 43, 0.12);
    }
    .sij-select-chevron {
      width: 16px;
      height: 16px;
      color: var(--text-soft);
      flex-shrink: 0;
      transition: transform 160ms cubic-bezier(0.2, 0.9, 0.3, 1), color 140ms ease;
    }
    .sij-select.is-open .sij-select-chevron {
      transform: rotate(180deg);
      color: var(--red);
    }
    .sij-select-menu {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      right: 0;
      z-index: 60;
      list-style: none;
      margin: 0;
      padding: 6px;
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 12px;
      box-shadow: 0 10px 24px rgba(43, 33, 30, 0.12);
      max-height: 256px;
      overflow-y: auto;
      animation: sijSelectIn 140ms cubic-bezier(0.2, 0.9, 0.3, 1);
    }
    .sij-select-menu[hidden] {
      display: none;
    }
    @keyframes sijSelectIn {
      from { opacity: 0; transform: translateY(-4px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .sij-select-option {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 9px 11px;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--text);
      cursor: pointer;
      transition: background-color 120ms ease, color 120ms ease;
    }
    .sij-select-option:hover,
    .sij-select-option.is-focused {
      background: var(--card-warm);
      color: var(--red);
    }
    .sij-select-option[aria-selected="true"] {
      background: var(--red-pale);
      color: var(--red);
      font-weight: 700;
    }
    .sij-select-check {
      width: 15px;
      height: 15px;
      color: var(--red);
      opacity: 0;
      flex-shrink: 0;
    }
    .sij-select-option[aria-selected="true"] .sij-select-check {
      opacity: 1;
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

  <div class="register-container">
    <div class="register-card">
      <div class="header">
        <div class="logo-badge" style="overflow:hidden; padding:0;">
          <img src="{{ asset('img/logo-sijapanese.jpg') }}" alt="SIJapanese" style="width:100%; height:100%; object-fit:cover; display:block;" />
        </div>
        <h1 class="header-title">SI<span>Japanese</span></h1>
        <p class="header-sub">Pendaftaran Akun Baru Siswa Belajar</p>
      </div>

      <!-- Flash Error Box (STRICT ZERO EMOJI) -->
      @if($errors->any())
      <div class="alert-box">
        <svg viewBox="0 0 24 24" class="alert-icon-svg" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <span>{{ $errors->first() }}</span>
      </div>
      @endif

      <form action="{{ route('register.post') }}" method="POST" id="main-reg-form" enctype="multipart/form-data">
        @csrf
        <input type="hidden" name="role" value="siswa" />

        <div class="form-group">
          <label for="reg-name">Nama Lengkap Siswa</label>
          <input type="text" name="name" id="reg-name" placeholder="contoh: Anggata Ramadhan" value="{{ old('name') }}" required autocomplete="name" />
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label for="reg-nisn">NISN / Nomor Induk Siswa</label>
            <input type="text" name="reg_no" id="reg-nisn" placeholder="contoh: 0071234567" value="{{ old('reg_no') }}" autocomplete="off" />
          </div>

          <div class="form-group">
            <label id="reg-class-label" for="reg-class-trigger">Kelas</label>
            @php
              $classOptions = [
                'Kelas 10' => 'Kelas 10',
                'Kelas 11' => 'Kelas 11',
                'Kelas 12' => 'Kelas 12',
                'Kelas 13' => 'Kelas 13',
              ];
              $selectedClass = old('class_room', 'Kelas 10');
              $selectedClassLabel = $classOptions[$selectedClass] ?? 'Kelas 10';
            @endphp
            <div class="sij-select" id="reg-class-select">
              <input type="hidden" name="class_room" id="reg-class" value="{{ $selectedClass }}" />
              <button type="button" class="sij-select-trigger" id="reg-class-trigger" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="reg-class-label reg-class-value">
                <span id="reg-class-value">{{ $selectedClassLabel }}</span>
                <svg class="sij-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <ul class="sij-select-menu" id="reg-class-menu" role="listbox" tabindex="-1" hidden>
                @foreach($classOptions as $optVal => $optLabel)
                  <li class="sij-select-option" role="option" data-value="{{ $optVal }}" aria-selected="{{ $selectedClass === $optVal ? 'true' : 'false' }}">
                    <span>{{ $optLabel }}</span>
                    <svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                  </li>
                @endforeach
              </ul>
            </div>
          </div>
        </div>

        <div class="form-group">
          <label id="reg-major-label" for="reg-major-trigger">Jurusan / Konsentrasi Keahlian</label>
          @php
            $majorOptions = \App\Models\User::MAJOR_OPTIONS;
            $selectedMajor = old('major', 'RPL');
            $selectedMajorLabel = $majorOptions[$selectedMajor] ?? 'Rekayasa Perangkat Lunak (RPL)';
          @endphp
          <div class="sij-select" id="reg-major-select">
            <input type="hidden" name="major" id="reg-major" value="{{ $selectedMajor }}" />
            <button type="button" class="sij-select-trigger" id="reg-major-trigger" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="reg-major-label reg-major-value">
              <span id="reg-major-value">{{ $selectedMajorLabel }}</span>
              <svg class="sij-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <ul class="sij-select-menu" id="reg-major-menu" role="listbox" tabindex="-1" hidden>
              @foreach($majorOptions as $mCode => $mLabel)
                <li class="sij-select-option" role="option" data-value="{{ $mCode }}" aria-selected="{{ $selectedMajor === $mCode ? 'true' : 'false' }}">
                  <span>{{ $mLabel }}</span>
                  <svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                </li>
              @endforeach
            </ul>
          </div>
        </div>

        <div class="form-group">
          <label for="reg-email">Alamat Email</label>
          <input type="email" name="email" id="reg-email" placeholder="contoh: siswa@sekolah.sch.id" value="{{ old('email') }}" required autocomplete="email" />
        </div>

        <!-- Pilihan Jenis Kelamin (Gender) Siswa -->
        <div class="form-group">
          <label for="reg-gender-radio">Jenis Kelamin Siswa Belajar:</label>
          <sakuga-radio id="reg-gender-radio" name="gender" label="Jenis Kelamin Siswa Belajar" value="{{ old('gender', 'Laki-laki (MALE)') }}">
            <option value="Laki-laki (MALE)" {{ old('gender', 'Laki-laki (MALE)') === 'Laki-laki (MALE)' ? 'selected' : '' }}>Laki-laki (Siswa)</option>
            <option value="Perempuan (FEMALE)" {{ old('gender') === 'Perempuan (FEMALE)' ? 'selected' : '' }}>Perempuan (Siswi)</option>
          </sakuga-radio>
        </div>

        <!-- Foto Profil Siswa (Opsional - Default Anonim) -->
        <div class="form-group">
          <label>Foto Profil Siswa (Opsional):</label>
          <input type="hidden" name="avatar" value="img/avatar_default.svg" id="reg-avatar-val" />
          <div class="upload-avatar-box" id="upload-avatar-wrap">
            <input type="file" name="avatar_file" id="reg-avatar-file" accept="image/jpeg,image/png,image/webp,image/jpg" style="display:none;" onchange="handleRegisterPhotoUpload(this)" />
            <div class="upload-avatar-row">
              <div class="upload-avatar-preview">
                <img id="upload-avatar-preview-img" src="{{ asset('img/avatar_default.svg') }}" alt="Foto Profil Siswa" loading="lazy" decoding="async" />
              </div>
              <div class="upload-avatar-info">
                <div class="upload-avatar-title">Foto Profil Anonim (Default)</div>
                <div class="upload-avatar-desc">Format JPG, PNG, atau WebP (Maksimal 3MB)</div>
                <div class="upload-avatar-btns">
                  <button type="button" class="btn-choose-file" onclick="document.getElementById('reg-avatar-file').click()">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                    <span>Upload Foto Sendiri</span>
                  </button>
                  <button type="button" class="btn-cancel-custom-photo" id="btn-cancel-photo" style="display:none;" onclick="resetToAnonymousPhoto()">
                    Batal
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label for="reg-pass">Kata Sandi</label>
            <div class="input-pass-wrap">
              <input type="password" name="password" id="reg-pass" placeholder="Minimal 6 karakter..." required minlength="6" autocomplete="new-password" oninput="checkPassMatch()" />
              <button type="button" class="btn-toggle-pass" onclick="togglePassVisibility('reg-pass', this)" title="Lihat/Sembunyikan Sandi">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
          </div>

          <div class="form-group">
            <label for="reg-pass-confirm">Konfirmasi Kata Sandi</label>
            <div class="input-pass-wrap">
              <input type="password" name="password_confirmation" id="reg-pass-confirm" placeholder="Ulangi kata sandi..." required minlength="6" autocomplete="new-password" oninput="checkPassMatch()" />
              <button type="button" class="btn-toggle-pass" onclick="togglePassVisibility('reg-pass-confirm', this)" title="Lihat/Sembunyikan Sandi">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
          </div>
        </div>
        <div id="pass-match-indicator" class="pass-match-msg"></div>

        <div style="display:flex; justify-content:center; margin-top:8px;">
          <sakuga-button type="submit" id="btn-submit-reg">Daftar Akun Siswa Baru</sakuga-button>
        </div>
      </form>

      <!-- Informasi Hak Akses Guru Pengajar -->
      <div style="margin-top: 1.4rem; padding: 0.85rem 1rem; border-radius: 14px; background: var(--card-warm); border: 1.5px solid var(--border); font-size: 0.82rem; color: var(--text-soft); line-height: 1.45; display: flex; align-items: flex-start; gap: 0.65rem;">
        <svg viewBox="0 0 24 24" style="width:18px;height:18px;flex-shrink:0;margin-top:2px;color:var(--red);" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        <span>Pendaftaran ini khusus untuk <strong style="color:var(--text);">Siswa Belajar</strong>. Akun Guru Pengajar dikelola secara terpusat oleh administrator instansi sekolah.</span>
      </div>

      <div class="bottom-links">
        <div>Sudah memiliki akun belajar? <a href="{{ route('login') }}">Masuk di sini</a></div>
        <div><a href="{{ route('home') }}">Kembali ke Beranda</a></div>
      </div>
    </div>
  </div>

  <script>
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

    function checkPassMatch() {
      const p1 = document.getElementById('reg-pass').value;
      const p2 = document.getElementById('reg-pass-confirm').value;
      const ind = document.getElementById('pass-match-indicator');
      if (!p2) {
        ind.className = 'pass-match-msg';
        ind.textContent = '';
        return;
      }
      if (p1 === p2) {
        ind.className = 'pass-match-msg match';
        ind.textContent = 'Kata sandi cocok.';
      } else {
        ind.className = 'pass-match-msg mismatch';
        ind.textContent = 'Kata sandi belum sama.';
      }
    }

    function handleRegisterPhotoUpload(input) {
      const file = input.files && input.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        alert('Silakan pilih file foto gambar (JPG, PNG, WebP).');
        input.value = '';
        return;
      }

      if (file.size > 3 * 1024 * 1024) {
        alert('Ukuran foto terlalu besar. Maksimal 3MB.');
        input.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = function(e) {
        const previewImg = document.getElementById('upload-avatar-preview-img');
        if (previewImg) previewImg.src = e.target.result;
        
        document.getElementById('upload-avatar-wrap')?.classList.add('has-file');
        const cancelBtn = document.getElementById('btn-cancel-photo');
        if (cancelBtn) cancelBtn.style.display = 'inline-block';
      };
      reader.readAsDataURL(file);
    }

    function resetToAnonymousPhoto() {
      const fileInput = document.getElementById('reg-avatar-file');
      if (fileInput) fileInput.value = '';

      document.getElementById('upload-avatar-wrap')?.classList.remove('has-file');
      const cancelBtn = document.getElementById('btn-cancel-photo');
      if (cancelBtn) cancelBtn.style.display = 'none';

      const previewImg = document.getElementById('upload-avatar-preview-img');
      if (previewImg) previewImg.src = "{{ asset('img/avatar_default.svg') }}";
    }
  </script>
  <script src="{{ asset('js/button.js') }}?v=5"></script>
  <script src="{{ asset('js/radio.js') }}?v=1" defer></script>
  <script>
    (function() {
      const form = document.querySelector('.register-card form');
      const btn = document.getElementById('btn-submit-reg');
      let submitting = false;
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

      // Custom Washi & Ink Select helper
      const bindSijaSelect = (wrapId, triggerId, menuId, hiddenId, valueId) => {
        const selectWrap = document.getElementById(wrapId);
        const trigger = document.getElementById(triggerId);
        const menu = document.getElementById(menuId);
        const hiddenInput = document.getElementById(hiddenId);
        const valueText = document.getElementById(valueId);
        if (!selectWrap || !trigger || !menu || !hiddenInput || !valueText) return;
        const options = Array.from(menu.querySelectorAll('.sij-select-option'));
        const setOpen = (open) => {
          if (open) {
            document.querySelectorAll('.sij-select.is-open').forEach((other) => {
              if (other !== selectWrap) {
                other.classList.remove('is-open');
                const t = other.querySelector('.sij-select-trigger');
                const m = other.querySelector('.sij-select-menu');
                if (t) t.setAttribute('aria-expanded', 'false');
                if (m) m.hidden = true;
              }
            });
          }
          selectWrap.classList.toggle('is-open', open);
          trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
          menu.hidden = !open;
        };
        const chooseOption = (opt) => {
          if (!opt) return;
          const val = opt.getAttribute('data-value') || '';
          const label = opt.querySelector('span')?.textContent || val;
          hiddenInput.value = val;
          valueText.textContent = label;
          options.forEach(o => o.setAttribute('aria-selected', o === opt ? 'true' : 'false'));
          setOpen(false);
          trigger.focus();
        };
        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          setOpen(menu.hidden);
        });
        options.forEach(opt => {
          opt.addEventListener('click', (e) => {
            e.stopPropagation();
            chooseOption(opt);
          });
        });
        trigger.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(true);
            const idx = Math.max(0, options.findIndex(o => o.getAttribute('aria-selected') === 'true'));
            options.forEach((o, i) => o.classList.toggle('is-focused', i === idx));
            menu.focus();
          }
        });
        menu.addEventListener('keydown', (e) => {
          const cur = Math.max(0, options.findIndex(o => o.classList.contains('is-focused') || o.getAttribute('aria-selected') === 'true'));
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            const next = (cur + 1) % options.length;
            options.forEach((o, i) => o.classList.toggle('is-focused', i === next));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const prev = (cur - 1 + options.length) % options.length;
            options.forEach((o, i) => o.classList.toggle('is-focused', i === prev));
          } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            chooseOption(options[cur]);
          } else if (e.key === 'Escape') {
            e.preventDefault();
            setOpen(false);
            trigger.focus();
          }
        });
        document.addEventListener('click', (e) => {
          if (!selectWrap.contains(e.target)) setOpen(false);
        });
      };

      bindSijaSelect('reg-class-select', 'reg-class-trigger', 'reg-class-menu', 'reg-class', 'reg-class-value');
      bindSijaSelect('reg-major-select', 'reg-major-trigger', 'reg-major-menu', 'reg-major', 'reg-major-value');
    })();
  </script>
</body>
</html>
