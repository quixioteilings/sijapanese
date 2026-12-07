@php
  $user = auth()->user();
  $userName = $user->name ?? 'Sensei Tanaka';
  $userEmail = $user->email ?? 'guru@sijapanese.sch.id';
  $userRegNo = $user->reg_no ?? 'SIJ-2026-GURU01';
  $userClassRoom = $user->class_room ?? 'Guru';
  $userGender = $user->gender ?? 'Laki-laki (MALE)';
  $curAvatar = $user->avatar ?? 'img/avatar_tanaka.svg';
  $previewSrc = $curAvatar;
  if (!str_starts_with($previewSrc, 'http') && !str_starts_with($previewSrc, 'data:') && !str_starts_with($previewSrc, '/')) {
    $previewSrc = asset($previewSrc);
  }
  $defaultAvatarAsset = asset('img/avatar_default.svg');
@endphp

<style>
  /* Strictly ensure zero backdrop blur on profile dialog per Web Interface & performance guidelines */
  #modal-edit-guru-profile.profile-dialog-backdrop {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    background: rgba(28, 25, 23, 0.55) !important;
  }
  #modal-edit-guru-profile .sij-select {
    position: relative;
    width: 100%;
  }
  #modal-edit-guru-profile .sij-select-trigger {
    width: 100%;
    min-height: 44px;
    padding: 0.65rem 0.9rem;
    border-radius: 10px;
    border: 1px solid #DFD7C8;
    background: #FFFFFF;
    color: #2B211E;
    font-family: inherit;
    font-size: 0.92rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.65rem;
    cursor: pointer;
    text-align: left;
    outline: none;
    transition: border-color 140ms ease, box-shadow 140ms ease;
  }
  #modal-edit-guru-profile .sij-select.is-open .sij-select-trigger,
  #modal-edit-guru-profile .sij-select-trigger:focus-visible {
    border-color: #B33E2B;
    box-shadow: 0 0 0 3px rgba(179, 62, 43, 0.12);
  }
  #modal-edit-guru-profile .sij-select-chevron {
    width: 16px;
    height: 16px;
    color: #6E6157;
    flex-shrink: 0;
    transition: transform 160ms cubic-bezier(0.2, 0.9, 0.3, 1), color 140ms ease;
  }
  #modal-edit-guru-profile .sij-select.is-open .sij-select-chevron {
    transform: rotate(180deg);
    color: #B33E2B;
  }
  #modal-edit-guru-profile .sij-select-menu {
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    right: 0;
    z-index: 80;
    list-style: none;
    margin: 0;
    padding: 6px;
    background: #FFFFFF;
    border: 1px solid #DFD7C8;
    border-radius: 12px;
    box-shadow: 0 12px 28px rgba(43, 33, 30, 0.14);
  }
  #modal-edit-guru-profile .sij-select-menu[hidden] {
    display: none;
  }
  #modal-edit-guru-profile .sij-select-option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 9px 11px;
    border-radius: 8px;
    font-size: 0.88rem;
    font-weight: 600;
    color: #2B211E;
    cursor: pointer;
    transition: background-color 120ms ease, color 120ms ease;
  }
  #modal-edit-guru-profile .sij-select-option:hover,
  #modal-edit-guru-profile .sij-select-option.is-focused {
    background: #FAF4EE;
    color: #B33E2B;
  }
  #modal-edit-guru-profile .sij-select-option[aria-selected="true"] {
    background: #FAF1EE;
    color: #B33E2B;
    font-weight: 700;
  }
  #modal-edit-guru-profile .sij-select-check {
    width: 15px;
    height: 15px;
    color: #B33E2B;
    opacity: 0;
    flex-shrink: 0;
  }
  #modal-edit-guru-profile .sij-select-option[aria-selected="true"] .sij-select-check {
    opacity: 1;
  }
</style>

<!-- PROFILE DIALOG MODAL (REFACTORED CLEAN COMPONENT) -->
<div class="guru-modal-backdrop profile-dialog-backdrop" id="modal-edit-guru-profile" role="dialog" aria-modal="true" aria-labelledby="guru-profile-dialog-title" style="display:none;" onclick="handleProfileBackdropClick(event)">
  <div class="profile-dialog-box" onclick="event.stopPropagation()">
    <!-- Mobile Drag Handle -->
    <div class="profile-sheet-handle" aria-hidden="true"></div>

    <!-- Close Button -->
    <button type="button" class="profile-dialog-close-btn" onclick="closeGuruProfileDialog()" aria-label="Tutup dialog">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>

    <form action="{{ route('guru.profile.update') }}" method="POST" id="form-edit-guru-profile" enctype="multipart/form-data" onsubmit="handleGuruProfileSubmit(event)">
      @csrf

      <!-- Dialog Header: Avatar 88px, Serif Name, Neutral Badge & Muted Email -->
      <div class="profile-dialog-head">
        <div class="profile-avatar-container">
          <div class="profile-avatar-circle-88" onclick="triggerGuruPhotoUpload()" role="button" tabindex="0" title="Klik untuk mengganti foto profil" aria-label="Ganti foto profil" onkeydown="if(event.key==='Enter'||event.key===' ') triggerGuruPhotoUpload()">
            <img id="guru-profile-avatar-preview" src="{{ $previewSrc }}" alt="{{ $userName }}" loading="lazy" decoding="async" />
            <button type="button" class="profile-avatar-badge-btn" onclick="event.stopPropagation(); triggerGuruPhotoUpload();" aria-label="Upload foto baru" title="Upload foto">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            </button>
          </div>
          <div class="profile-avatar-actions">
            <button type="button" class="profile-avatar-ghost-link" onclick="setGuruAnonymousPhoto()">Gunakan avatar default</button>
          </div>
          <div id="guru-photo-error" class="profile-inline-error" style="display:none;" role="alert"></div>
          <input type="file" id="guru-photo-input" name="avatar_file" accept="image/jpeg,image/png,image/webp,image/jpg,image/svg+xml" style="display:none;" onchange="handleGuruPhotoSelected(event)" />
          <input type="hidden" name="avatar" id="guru-avatar-input" value="{{ $curAvatar }}" />
        </div>

        <h2 class="profile-dialog-name" id="guru-profile-dialog-title">{{ $userName }}</h2>
        <div class="profile-dialog-submeta">
          <span class="badge-role-guru">Guru</span>
          <span class="profile-dialog-email-text" id="guru-profile-email-meta">{{ $userEmail }}</span>
        </div>
      </div>

      <!-- Dialog Scrollable Body -->
      <div class="profile-dialog-body">
        <div id="guru-profile-form-error" class="profile-banner-error" style="display:none;" role="alert"></div>

        <div class="profile-form-group">
          <label for="guru-name-input" class="profile-field-label">Nama lengkap</label>
          <input type="text" name="name" id="guru-name-input" class="profile-input" value="{{ $userName }}" required minlength="1" maxlength="100" autocomplete="name" aria-describedby="guru-name-error" oninput="handleProfileFieldInput()" />
          <div id="guru-name-error" class="profile-inline-error" style="display:none;" role="alert"></div>
        </div>

        <div class="profile-form-group">
          <label for="guru-email-input" class="profile-field-label">Email</label>
          <input type="email" name="email" id="guru-email-input" class="profile-input" value="{{ $userEmail }}" required maxlength="255" autocomplete="email" aria-describedby="guru-email-error" oninput="handleProfileFieldInput()" />
          <div id="guru-email-error" class="profile-inline-error" style="display:none;" role="alert"></div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:0.75rem;">
          <div class="profile-form-group">
            <label for="guru-reg-input" class="profile-field-label">NIP / ID Guru</label>
            <input type="text" name="reg_no" id="guru-reg-input" class="profile-input" value="{{ $userRegNo }}" maxlength="50" placeholder="contoh: SIJ-2026-GURU01" oninput="handleProfileFieldInput()" />
          </div>
          <div class="profile-form-group">
            <label for="guru-class-input" class="profile-field-label">Unit / Kelas Ampu</label>
            <input type="text" name="class_room" id="guru-class-input" class="profile-input" value="{{ $userClassRoom }}" maxlength="50" placeholder="contoh: Guru Bahasa Jepang" oninput="handleProfileFieldInput()" />
          </div>
        </div>

        <div class="profile-form-group">
          <label for="guru-gender-trigger" class="profile-field-label">Jenis Kelamin</label>
          <input type="hidden" name="gender" id="guru-gender-input" value="{{ $userGender }}" />
          <div class="sij-select" id="guru-gender-select">
            <button type="button" class="sij-select-trigger" id="guru-gender-trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="guru-gender-menu">
              <span id="guru-gender-value">{{ $userGender === 'Perempuan (FEMALE)' ? 'Perempuan (Guru)' : 'Laki-laki (Guru)' }}</span>
              <svg class="sij-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <ul class="sij-select-menu" id="guru-gender-menu" role="listbox" tabindex="-1" hidden>
              <li class="sij-select-option" role="option" data-value="Laki-laki (MALE)" aria-selected="{{ $userGender === 'Laki-laki (MALE)' ? 'true' : 'false' }}"><span>Laki-laki (Guru)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
              <li class="sij-select-option" role="option" data-value="Perempuan (FEMALE)" aria-selected="{{ $userGender === 'Perempuan (FEMALE)' ? 'true' : 'false' }}"><span>Perempuan (Guru)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
            </ul>
          </div>
        </div>

        <div class="profile-form-group">
          <div class="profile-readonly-card" aria-readonly="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="profile-readonly-icon" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <div class="profile-readonly-text">
              <span class="profile-readonly-label">Hak akses</span>
              <span class="profile-readonly-desc">Kelola semua modul, tingkat, dan soal</span>
            </div>
          </div>
        </div>

        <div class="profile-form-group">
          <label for="guru-password-input" class="profile-field-label">Kata sandi baru</label>
          <div class="profile-password-wrap">
            <input type="password" name="password" id="guru-password-input" class="profile-input" placeholder="Masukkan sandi baru jika ingin diubah" minlength="6" autocomplete="new-password" aria-describedby="guru-password-help guru-password-error" oninput="handleProfileFieldInput()" />
            <button type="button" class="profile-pass-toggle-btn" id="btn-toggle-guru-pass" onclick="toggleGuruPassVisibility()" aria-label="Tampilkan atau sembunyikan kata sandi" aria-pressed="false">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-eye-icon" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
          <div class="profile-field-help" id="guru-password-help">Kosongkan jika tidak ingin mengubah</div>
          <div id="guru-password-error" class="profile-inline-error" style="display:none;" role="alert"></div>
        </div>
      </div>

      <!-- Dialog Sticky Footer -->
      <div class="profile-dialog-footer">
        <div id="guru-profile-dirty-indicator" class="profile-dirty-indicator" style="display:none;">
          <span class="profile-dirty-dot" aria-hidden="true"></span>
          <span>Ada perubahan belum disimpan</span>
        </div>
        <div class="profile-footer-actions">
          <button type="button" class="profile-btn-ghost" onclick="closeGuruProfileDialog()">Batal</button>
          <button type="submit" class="profile-btn-primary" id="btn-save-guru-profile" disabled>
            <span class="btn-text">Simpan perubahan</span>
          </button>
        </div>
      </div>
    </form>
  </div>
</div>

<!-- PROFILE SUCCESS TOAST -->
<div id="profile-success-toast" class="profile-toast" role="status" aria-live="polite">
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#10B981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
  <span id="profile-toast-message">Profil diperbarui</span>
</div>

<script>
  let initialProfileState = {
    name: '{{ addslashes($userName) }}',
    email: '{{ addslashes($userEmail) }}',
    reg_no: '{{ addslashes($userRegNo) }}',
    class_room: '{{ addslashes($userClassRoom) }}',
    gender: '{{ addslashes($userGender) }}',
    avatar: '{{ addslashes($curAvatar) }}',
    password: ''
  };
  let profileTriggerElement = null;

  function openGuruProfileDialog(triggerEl) {
    profileTriggerElement = triggerEl || document.activeElement;
    const backdrop = document.getElementById('modal-edit-guru-profile');
    if (!backdrop) return;

    // Cache current state
    const nameInput = document.getElementById('guru-name-input');
    const emailInput = document.getElementById('guru-email-input');
    const regInput = document.getElementById('guru-reg-input');
    const classInput = document.getElementById('guru-class-input');
    const genderInput = document.getElementById('guru-gender-input');
    const avatarInput = document.getElementById('guru-avatar-input');
    const passwordInput = document.getElementById('guru-password-input');

    if (nameInput) initialProfileState.name = nameInput.value;
    if (emailInput) initialProfileState.email = emailInput.value;
    if (regInput) initialProfileState.reg_no = regInput.value;
    if (classInput) initialProfileState.class_room = classInput.value;
    if (genderInput) initialProfileState.gender = genderInput.value;
    if (avatarInput) initialProfileState.avatar = avatarInput.value;
    if (passwordInput) {
      passwordInput.value = '';
      initialProfileState.password = '';
    }

    // Clear inline errors
    clearProfileErrors();

    // Reset dirty state
    updateProfileDirtyState(false);

    backdrop.style.display = 'flex';
    void backdrop.offsetWidth; // Force reflow
    backdrop.classList.add('show');
    document.body.classList.add('dialog-open');

    // Focus first input
    setTimeout(() => {
      if (nameInput) nameInput.focus();
    }, 120);

    // Setup focus trap
    setupProfileFocusTrap();
    initGuruGenderSelect();
  }
  window.openGuruProfileDialog = openGuruProfileDialog;

  function initGuruGenderSelect() {
    const wrap = document.getElementById('guru-gender-select');
    const hidden = document.getElementById('guru-gender-input');
    const trigger = document.getElementById('guru-gender-trigger');
    const menu = document.getElementById('guru-gender-menu');
    const valueText = document.getElementById('guru-gender-value');
    if (!wrap || !hidden || !trigger || !menu || !valueText || wrap.dataset.bound === '1') return;
    wrap.dataset.bound = '1';

    const options = Array.from(menu.querySelectorAll('.sij-select-option'));
    const setOpen = (open) => {
      wrap.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.hidden = !open;
    };
    const chooseOption = (opt) => {
      if (!opt) return;
      const val = opt.getAttribute('data-value') || '';
      const label = opt.querySelector('span')?.textContent || val;
      hidden.value = val;
      valueText.textContent = label;
      options.forEach((o) => o.setAttribute('aria-selected', o === opt ? 'true' : 'false'));
      setOpen(false);
      handleProfileFieldInput();
      trigger.focus();
    };
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(menu.hidden);
    });
    options.forEach((opt) => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        chooseOption(opt);
      });
    });
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setOpen(true);
        const idx = Math.max(0, options.findIndex((o) => o.getAttribute('aria-selected') === 'true'));
        options.forEach((o, i) => o.classList.toggle('is-focused', i === idx));
        menu.focus();
      }
    });
    menu.addEventListener('keydown', (e) => {
      const cur = Math.max(0, options.findIndex((o) => o.classList.contains('is-focused') || o.getAttribute('aria-selected') === 'true'));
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
      if (!wrap.contains(e.target)) setOpen(false);
    });
  }

  function closeGuruProfileDialog(force = false) {
    if (!force && isProfileDirty()) {
      if (!confirm('Ada perubahan yang belum disimpan. Yakin ingin menutup dialog?')) {
        return;
      }
    }

    const backdrop = document.getElementById('modal-edit-guru-profile');
    if (!backdrop) return;

    backdrop.classList.remove('show');
    document.body.classList.remove('dialog-open');

    setTimeout(() => {
      backdrop.style.display = 'none';
      clearProfileErrors();
      if (profileTriggerElement && typeof profileTriggerElement.focus === 'function') {
        profileTriggerElement.focus();
      }
    }, 200);
  }
  window.closeGuruProfileDialog = closeGuruProfileDialog;

  function handleProfileBackdropClick(e) {
    const backdrop = document.getElementById('modal-edit-guru-profile');
    if (e.target === backdrop) {
      closeGuruProfileDialog();
    }
  }
  window.handleProfileBackdropClick = handleProfileBackdropClick;

  function clearProfileErrors() {
    const errorIds = ['guru-photo-error', 'guru-name-error', 'guru-email-error', 'guru-password-error', 'guru-profile-form-error'];
    errorIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = '';
        el.style.display = 'none';
      }
    });
    const inputs = document.querySelectorAll('.profile-input');
    inputs.forEach(input => input.classList.remove('has-error'));
  }

  function isProfileDirty() {
    const nameInput = document.getElementById('guru-name-input');
    const emailInput = document.getElementById('guru-email-input');
    const regInput = document.getElementById('guru-reg-input');
    const classInput = document.getElementById('guru-class-input');
    const genderInput = document.getElementById('guru-gender-input');
    const avatarInput = document.getElementById('guru-avatar-input');
    const passwordInput = document.getElementById('guru-password-input');
    const photoFileInput = document.getElementById('guru-photo-input');

    const nameChanged = nameInput ? nameInput.value.trim() !== initialProfileState.name.trim() : false;
    const emailChanged = emailInput ? emailInput.value.trim().toLowerCase() !== initialProfileState.email.trim().toLowerCase() : false;
    const regChanged = regInput ? regInput.value.trim() !== initialProfileState.reg_no.trim() : false;
    const classChanged = classInput ? classInput.value.trim() !== initialProfileState.class_room.trim() : false;
    const genderChanged = genderInput ? genderInput.value !== initialProfileState.gender : false;
    const avatarChanged = avatarInput ? avatarInput.value !== initialProfileState.avatar : false;
    const passwordChanged = passwordInput ? passwordInput.value.length > 0 : false;
    const fileSelected = photoFileInput && photoFileInput.files && photoFileInput.files.length > 0;

    return nameChanged || emailChanged || regChanged || classChanged || genderChanged || avatarChanged || passwordChanged || fileSelected;
  }

  function updateProfileDirtyState(isDirty) {
    const indicator = document.getElementById('guru-profile-dirty-indicator');
    const saveBtn = document.getElementById('btn-save-guru-profile');
    if (indicator) indicator.style.display = isDirty ? 'inline-flex' : 'none';
    if (saveBtn) saveBtn.disabled = !isDirty || !validateProfileForm(false);
  }

  function handleProfileFieldInput() {
    const isValid = validateProfileForm(false);
    const isDirty = isProfileDirty();
    const saveBtn = document.getElementById('btn-save-guru-profile');
    const indicator = document.getElementById('guru-profile-dirty-indicator');

    if (indicator) indicator.style.display = isDirty ? 'inline-flex' : 'none';
    if (saveBtn) saveBtn.disabled = !isDirty || !isValid;
  }
  window.handleProfileFieldInput = handleProfileFieldInput;

  function validateProfileForm(showErrors = false) {
    const nameInput = document.getElementById('guru-name-input');
    const emailInput = document.getElementById('guru-email-input');
    const passwordInput = document.getElementById('guru-password-input');

    let isValid = true;

    // Validate Name
    if (nameInput) {
      const nameVal = nameInput.value.trim();
      const nameError = document.getElementById('guru-name-error');
      if (nameVal.length === 0) {
        isValid = false;
        if (showErrors && nameError) {
          nameError.textContent = 'Nama lengkap tidak boleh kosong';
          nameError.style.display = 'block';
          nameInput.classList.add('has-error');
        }
      } else {
        if (nameError) {
          nameError.textContent = '';
          nameError.style.display = 'none';
        }
        nameInput.classList.remove('has-error');
      }
    }

    // Validate Email
    if (emailInput) {
      const emailVal = emailInput.value.trim();
      const emailError = document.getElementById('guru-email-error');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailVal.length > 0 && !emailRegex.test(emailVal)) {
        isValid = false;
        if (showErrors && emailError) {
          emailError.textContent = 'Format alamat email tidak valid';
          emailError.style.display = 'block';
          emailInput.classList.add('has-error');
        }
      } else {
        if (emailError) {
          emailError.textContent = '';
          emailError.style.display = 'none';
        }
        emailInput.classList.remove('has-error');
      }
    }

    // Validate Password
    if (passwordInput && passwordInput.value.length > 0) {
      const passError = document.getElementById('guru-password-error');
      if (passwordInput.value.length < 6) {
        isValid = false;
        if (showErrors && passError) {
          passError.textContent = 'Kata sandi baru minimal 6 karakter';
          passError.style.display = 'block';
          passwordInput.classList.add('has-error');
        }
      } else {
        if (passError) {
          passError.textContent = '';
          passError.style.display = 'none';
        }
        passwordInput.classList.remove('has-error');
      }
    }

    return isValid;
  }

  function triggerGuruPhotoUpload() {
    const fileInput = document.getElementById('guru-photo-input');
    if (fileInput) fileInput.click();
  }
  window.triggerGuruPhotoUpload = triggerGuruPhotoUpload;

  function handleGuruPhotoSelected(e) {
    const file = e.target.files && e.target.files[0];
    const errorEl = document.getElementById('guru-photo-error');
    if (!file) return;

    if (file.size > 3 * 1024 * 1024) {
      if (errorEl) {
        errorEl.textContent = 'Ukuran foto maksimal 3MB';
        errorEl.style.display = 'block';
      }
      e.target.value = '';
      return;
    }

    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'image/svg+xml'];
    if (!validTypes.includes(file.type)) {
      if (errorEl) {
        errorEl.textContent = 'Format foto harus berupa JPG, PNG, WEBP, atau SVG';
        errorEl.style.display = 'block';
      }
      e.target.value = '';
      return;
    }

    if (errorEl) {
      errorEl.textContent = '';
      errorEl.style.display = 'none';
    }

    const reader = new FileReader();
    reader.onload = function(evt) {
      const dataUrl = evt.target.result;
      const preview = document.getElementById('guru-profile-avatar-preview');
      if (preview) preview.src = dataUrl;
      const avatarHidden = document.getElementById('guru-avatar-input');
      if (avatarHidden) avatarHidden.value = dataUrl;
      handleProfileFieldInput();
    };
    reader.readAsDataURL(file);
  }
  window.handleGuruPhotoSelected = handleGuruPhotoSelected;

  function setGuruAnonymousPhoto() {
    const defaultAvatar = 'img/avatar_default.svg';
    const preview = document.getElementById('guru-profile-avatar-preview');
    if (preview) preview.src = '{{ $defaultAvatarAsset }}';
    const avatarHidden = document.getElementById('guru-avatar-input');
    if (avatarHidden) avatarHidden.value = defaultAvatar;
    const fileInput = document.getElementById('guru-photo-input');
    if (fileInput) fileInput.value = '';
    const errorEl = document.getElementById('guru-photo-error');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.style.display = 'none';
    }
    handleProfileFieldInput();
  }
  window.setGuruAnonymousPhoto = setGuruAnonymousPhoto;

  function toggleGuruPassVisibility() {
    const passInput = document.getElementById('guru-password-input');
    const toggleBtn = document.getElementById('btn-toggle-guru-pass');
    if (!passInput || !toggleBtn) return;

    const isPass = passInput.type === 'password';
    passInput.type = isPass ? 'text' : 'password';
    toggleBtn.setAttribute('aria-pressed', isPass ? 'true' : 'false');

    if (isPass) {
      toggleBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-eye-icon" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
    } else {
      toggleBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svg-eye-icon" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
    }
  }
  window.toggleGuruPassVisibility = toggleGuruPassVisibility;

  async function handleGuruProfileSubmit(e) {
    e.preventDefault();
    const form = document.getElementById('form-edit-guru-profile');
    const saveBtn = document.getElementById('btn-save-guru-profile');
    if (!form || !saveBtn) return;

    if (!validateProfileForm(true)) {
      const firstError = form.querySelector('.profile-input.has-error');
      if (firstError) firstError.focus();
      return;
    }

    const btnTextSpan = saveBtn.querySelector('.btn-text') || saveBtn;
    const prevText = btnTextSpan.textContent;
    btnTextSpan.textContent = 'Menyimpan...';
    saveBtn.disabled = true;

    const bannerError = document.getElementById('guru-profile-form-error');
    if (bannerError) {
      bannerError.textContent = '';
      bannerError.style.display = 'none';
    }

    const formData = new FormData(form);
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || formData.get('_token');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
          'X-CSRF-TOKEN': csrfToken
        },
        body: formData
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const nameInput = document.getElementById('guru-name-input');
        const emailInput = document.getElementById('guru-email-input');
        const regInput = document.getElementById('guru-reg-input');
        const classInput = document.getElementById('guru-class-input');
        const genderInput = document.getElementById('guru-gender-input');
        const avatarInput = document.getElementById('guru-avatar-input');
        const passwordInput = document.getElementById('guru-password-input');

        const newName = data.user?.name || (nameInput ? nameInput.value : '');
        const newEmail = data.user?.email || (emailInput ? emailInput.value : '');
        const newRegNo = data.user?.reg_no ?? (regInput ? regInput.value : '');
        const newClassRoom = data.user?.class_room ?? (classInput ? classInput.value : '');
        const newGender = data.user?.gender || (genderInput ? genderInput.value : '');
        const newAvatar = data.user?.avatar || (avatarInput ? avatarInput.value : '');

        // Update local state
        initialProfileState.name = newName;
        initialProfileState.email = newEmail;
        initialProfileState.reg_no = newRegNo;
        initialProfileState.class_room = newClassRoom;
        initialProfileState.gender = newGender;
        initialProfileState.avatar = newAvatar;
        initialProfileState.password = '';
        if (passwordInput) passwordInput.value = '';

        // Synchronize UI headers
        const headerAvatar = document.getElementById('nav-guru-avatar-img');
        const dropdownAvatar = document.getElementById('nav-guru-dropdown-avatar-img');
        const dropdownName = document.querySelector('.nav-dropdown-name');
        const dialogName = document.getElementById('guru-profile-dialog-title');
        const dialogEmailMeta = document.getElementById('guru-profile-email-meta');
        const heroName = document.getElementById('hero-guru-name');

        if (headerAvatar && newAvatar) headerAvatar.src = newAvatar;
        if (dropdownAvatar && newAvatar) dropdownAvatar.src = newAvatar;
        if (dropdownName && newName) dropdownName.textContent = newName;
        if (dialogName && newName) dialogName.textContent = newName;
        if (dialogEmailMeta && newEmail) dialogEmailMeta.textContent = newEmail;
        if (heroName && newName) heroName.textContent = /sensei/i.test(newName) ? newName : (newName + ' Sensei');

        try {
          const stored = localStorage.getItem('sijapanese_active_user');
          let u = stored ? JSON.parse(stored) : {};
          if (newName) u.name = newName;
          if (newEmail) u.email = newEmail;
          if (newRegNo !== undefined) u.reg_no = newRegNo;
          if (newClassRoom !== undefined) u.class_room = newClassRoom;
          if (newGender) u.gender = newGender;
          if (newAvatar) u.avatar = newAvatar;
          localStorage.setItem('sijapanese_active_user', JSON.stringify(u));
        } catch (err) {}

        closeGuruProfileDialog(true);
        showProfileToast('Profil diperbarui');
      } else {
        const errorMsg = data.message || (data.errors ? Object.values(data.errors).flat().join(', ') : 'Gagal memperbarui profil.');
        if (bannerError) {
          bannerError.textContent = errorMsg;
          bannerError.style.display = 'block';
        }
      }
    } catch (err) {
      // Fallback submit if AJAX fails
      form.submit();
      return;
    } finally {
      btnTextSpan.textContent = prevText;
      handleProfileFieldInput();
    }
  }
  window.handleGuruProfileSubmit = handleGuruProfileSubmit;

  function showProfileToast(msg) {
    const toast = document.getElementById('profile-success-toast');
    const msgEl = document.getElementById('profile-toast-message');
    if (!toast) return;
    if (msgEl) msgEl.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }
  window.showProfileToast = showProfileToast;

  function setupProfileFocusTrap() {
    const dialog = document.getElementById('modal-edit-guru-profile');
    if (!dialog) return;

    dialog.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeGuruProfileDialog();
        return;
      }

      if (e.key !== 'Tab') return;

      const focusables = dialog.querySelectorAll('button:not([disabled]), input:not([disabled]):not([type="hidden"]), [tabindex="0"]');
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  // Intercept openModal and closeModal calls for modal-edit-guru-profile
  const origOpenModal = window.openModal;
  window.openModal = function(id) {
    if (id === 'modal-edit-guru-profile') {
      openGuruProfileDialog();
    } else if (typeof origOpenModal === 'function') {
      origOpenModal(id);
    }
  };

  const origCloseModal = window.closeModal;
  window.closeModal = function(id) {
    if (id === 'modal-edit-guru-profile') {
      closeGuruProfileDialog();
    } else if (typeof origCloseModal === 'function') {
      origCloseModal(id);
    }
  };
</script>
