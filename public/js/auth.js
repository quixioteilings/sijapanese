// ====================================================
// SIJapanese - User Authentication, Session & Modal
// Dirancang Khusus untuk Kebutuhan Murid Sekolah & Guru
// ZERO ICONS / ZERO EMOJIS (Semua Berbasis Vektor SVG Bersih)
// ====================================================

const DEMO_ACCOUNTS = {
  guru: {
    id: 1,
    name: 'Sensei Tanaka',
    email: 'guru@sijapanese.sch.id',
    password: 'password',
    role: 'guru',
    avatar: '/img/avatar_default.svg',
    reg_no: 'SIJ-2026-GURU01',
    gender: 'Laki-laki (MALE)',
    birthdate: '1988/04/12',
    class_room: 'Guru',
    score: 999,
    completed_quests: 12
  },
  kenji: {
    id: 2,
    name: 'Anggata Al Haadi Ramadhan',
    email: 'kenji@sijapanese.sch.id',
    password: 'password',
    role: 'siswa',
    avatar: '/img/avatar_anggata.svg',
    reg_no: 'JFT-2026-51720',
    gender: 'Laki-laki (MALE)',
    birthdate: '2007/09/16',
    class_room: 'Kelas X-A',
    score: 1250,
    completed_quests: 4
  },
  aoi: {
    id: 3,
    name: 'Aoi Sorano',
    email: 'aoi@sijapanese.sch.id',
    password: 'password',
    role: 'siswa',
    avatar: '/img/avatar_aoi.svg',
    reg_no: 'JFT-2026-51721',
    gender: 'Perempuan (FEMALE)',
    birthdate: '2008/01/20',
    class_room: 'Kelas X-B',
    score: 480,
    completed_quests: 2
  }
};

function resolveAuthUrl(target) {
  const isLaravel = (typeof window !== 'undefined' && typeof window.LARAVEL_USER !== 'undefined') || 
                    window.location.port === '8000' || 
                    window.location.port === '8080' ||
                    window.location.pathname.startsWith('/guru') ||
                    window.location.pathname.startsWith('/login') ||
                    window.location.pathname.startsWith('/register');
  
  if (isLaravel) {
    if (target === 'login') return '/login';
    if (target === 'register') return '/register';
    if (target === 'guru') return '/guru';
    return '/';
  }

  // Static / XAMPP subfolder mode
  const path = window.location.pathname;
  const isHtml = path.endsWith('.html');
  const baseDir = path.substring(0, path.lastIndexOf('/') + 1);

  if (target === 'login') return isHtml || baseDir ? (baseDir + 'login.html') : 'login.html';
  if (target === 'register') return isHtml || baseDir ? (baseDir + 'register.html') : 'register.html';
  if (target === 'guru') return isHtml || baseDir ? (baseDir + 'guru.html') : 'guru.html';
  return isHtml || baseDir ? (baseDir + 'index.html') : 'index.html';
}

function getSavedUser() {
  // 1. Cek sesi Laravel jika disuntikkan via window.LARAVEL_USER
  if (typeof window !== 'undefined' && window.LARAVEL_USER !== undefined && window.LARAVEL_USER !== null) {
    try {
      localStorage.setItem('sijapanese_active_user', JSON.stringify(window.LARAVEL_USER));
      localStorage.setItem('sijapanese_auth_user', JSON.stringify(window.LARAVEL_USER));
    } catch (e) {}
    return window.LARAVEL_USER;
  }

  // 2. Cek local storage (mode statis/offline)
  try {
    const saved = localStorage.getItem('sijapanese_active_user') || localStorage.getItem('sijapanese_auth_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.email) {
        if (!parsed.avatar || parsed.avatar.length <= 4) {
          parsed.avatar = '/img/avatar_default.svg';
        }
        return parsed;
      }
    }
  } catch (e) {}

  return null;
}

let currentUser = getSavedUser();
let isUserLoggedIn = currentUser !== null;

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthSystem);
  } else {
    initAuthSystem();
  }
}

function initAuthSystem() {
  currentUser = getSavedUser();
  isUserLoggedIn = currentUser !== null;
  injectAuthModals();
  renderUserWidget();
}

function normalizeAvatarSrc(avatar) {
  if (!avatar || typeof avatar !== 'string') return '/img/avatar_default.svg';
  const trimmed = avatar.trim();
  if (trimmed.startsWith('/') || trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
    return trimmed;
  }
  if (trimmed.startsWith('img/') || trimmed.startsWith('uploads/')) {
    return '/' + trimmed;
  }
  return trimmed;
}

// Helper untuk render elemen avatar (Mendukung SVG / PNG / JPG / WebP gambar, Base64 maupun teks)
function renderAvatarHtml(avatar, altText = 'Avatar', extraClass = '') {
  if (!avatar) {
    return `<img src="/img/avatar_default.svg" alt="${escapeHtml(altText)}" class="${extraClass}" width="40" height="40" loading="lazy" decoding="async" style="object-fit:cover;" />`;
  }
  const resolved = normalizeAvatarSrc(avatar);
  const isImage = resolved.startsWith('/') || 
                  resolved.startsWith('http://') || 
                  resolved.startsWith('https://') || 
                  resolved.startsWith('data:image/') || 
                  /\.(svg|png|jpg|jpeg|webp|gif)(\?.*)?$/i.test(resolved);

  if (isImage) {
    return `<img src="${resolved}" alt="${escapeHtml(altText)}" class="${extraClass}" width="40" height="40" loading="lazy" decoding="async" style="object-fit:cover;" onerror="this.onerror=null;this.src='/img/avatar_default.svg';" />`;
  }
  return `<span class="${extraClass}">${escapeHtml(avatar)}</span>`;
}

// ====================================================
// RENDER BUBBLE PROFIL DI NAVBAR
// ====================================================
// Helper: Hitung Rata-rata Skor Nilai Akademik Siswa (Skala 0 - 100, KKM: 70)
function getStudentAverageScore() {
  try {
    const assessments = JSON.parse(localStorage.getItem('sijapanese_student_assessments') || '[]');
    if (Array.isArray(assessments) && assessments.length > 0) {
      const validScores = assessments.map(a => Number(a.score)).filter(s => !isNaN(s) && s >= 0);
      if (validScores.length > 0) {
        return Math.round(validScores.reduce((sum, s) => sum + s, 0) / validScores.length);
      }
    }
  } catch (e) {}

  if (currentUser && typeof currentUser.score === 'number' && currentUser.score > 0) {
    if (currentUser.score <= 100) return Math.round(currentUser.score);
    // Konversi nilai akumulasi lama menjadi nilai akademik wajar
    return 88;
  }
  return 85;
}
window.getStudentAverageScore = getStudentAverageScore;

function renderUserWidget() {
  const container = document.getElementById('nav-user-widget');
  if (!container) return;

  if (!isUserLoggedIn || !currentUser) {
    const loginUrl = resolveAuthUrl('login');
    const registerUrl = resolveAuthUrl('register');

    container.innerHTML = `
      <div class="nav-auth-wrap not-logged-in" style="display:flex; align-items:center; gap:0.5rem;">
        <a href="${loginUrl}" class="btn-nav-masuk">Masuk</a>
        <a href="${registerUrl}" class="btn-nav-daftar">Daftar</a>
      </div>
    `;
    return;
  }

  const isGuru = currentUser.role === 'guru';
  const firstName = currentUser.name ? currentUser.name.split(' ')[0] : 'User';
  const avatarPath = currentUser.avatar || '/img/avatar_default.svg';
  const guruUrl = resolveAuthUrl('guru');
  const roleLabel = isGuru ? 'Guru Pengajar' : 'Siswa';

  container.innerHTML = `
    <div class="nav-auth-wrap">
      <!-- Bubble Profil + Dropdown Menu -->
      <div class="nav-profile-dropdown-wrap" id="nav-profile-dropdown-wrap">
        <button type="button" id="nav-profile-bubble-btn" class="nav-profile-circle-btn ${isGuru ? 'is-guru' : ''}" onclick="toggleProfileDropdown(event)" aria-expanded="false" aria-haspopup="true" title="Menu Akun: ${escapeHtml(currentUser.name)}">
          <span class="nav-profile-avatar-circle">
            ${renderAvatarHtml(avatarPath, currentUser.name, 'nav-profile-circle-img')}
          </span>
          <svg viewBox="0 0 24 24" class="svg-caret-mini" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>

        <div class="nav-profile-dropdown" id="nav-profile-dropdown" role="menu">
          <div class="nav-dropdown-header">
            <div class="nav-dropdown-avatar">
              ${renderAvatarHtml(avatarPath, currentUser.name)}
            </div>
            <div class="nav-dropdown-user-info">
              <div class="nav-dropdown-name">${escapeHtml(currentUser.name || 'User')}</div>
              <div class="nav-dropdown-meta">${escapeHtml(roleLabel)}${currentUser.email ? ' &middot; ' + escapeHtml(currentUser.email) : ''}</div>
            </div>
          </div>

          <div class="nav-dropdown-divider"></div>

          <button type="button" class="nav-dropdown-item" role="menuitem" onclick="closeProfileDropdown(); openProfileModal();">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>Profil Saya</span>
          </button>

          ${isGuru ? `
            <a href="${guruUrl}" class="nav-dropdown-item" role="menuitem" onclick="closeProfileDropdown();">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
              <span>Dashboard Guru</span>
            </a>
          ` : ''}

          <div class="nav-dropdown-divider"></div>

          <button type="button" class="nav-dropdown-item is-danger" role="menuitem" onclick="closeProfileDropdown(); logoutUser();">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            <span>Keluar</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function toggleProfileDropdown(event) {
  if (event) event.stopPropagation();
  const dropdown = document.getElementById('nav-profile-dropdown');
  const btn = document.getElementById('nav-profile-bubble-btn');
  if (!dropdown || !btn) return;

  const isOpen = dropdown.classList.toggle('show');
  btn.classList.toggle('dropdown-open', isOpen);
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
}

function closeProfileDropdown() {
  const dropdown = document.getElementById('nav-profile-dropdown');
  const btn = document.getElementById('nav-profile-bubble-btn');
  if (dropdown) dropdown.classList.remove('show');
  if (btn) {
    btn.classList.remove('dropdown-open');
    btn.setAttribute('aria-expanded', 'false');
  }
}

document.addEventListener('click', function(event) {
  const wrap = document.getElementById('nav-profile-dropdown-wrap');
  if (wrap && !wrap.contains(event.target)) {
    closeProfileDropdown();
  }
});

document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeProfileDropdown();
  }
});

// ====================================================
// FUNGSI ANIMASI LOADING TRANSISI TIAP PINDAH LOGIN / AKUN
// ====================================================
function showLoadingOverlay(title, sub, avatar, duration = 650) {
  const overlay = document.getElementById('sij-loading-overlay');
  if (!overlay) return Promise.resolve();

  document.getElementById('sij-loading-title').textContent = title;
  document.getElementById('sij-loading-sub').textContent = sub;
  
  const avatarContainer = document.getElementById('sij-loading-avatar');
  if (avatarContainer) {
    if (avatar && (avatar.startsWith('img/') || avatar.startsWith('uploads/') || avatar.startsWith('/') || avatar.endsWith('.svg') || avatar.endsWith('.png'))) {
      avatarContainer.innerHTML = `<img src="${normalizeAvatarSrc(avatar)}" alt="Avatar" loading="lazy" decoding="async" style="width:38px;height:38px;border-radius:50%;object-fit:cover;display:block;" onerror="this.onerror=null;this.src='/img/avatar_default.svg';" />`;
    } else {
      avatarContainer.innerHTML = `<svg viewBox="0 0 24 24" style="width:28px;height:28px;fill:#D9383A;"><circle cx="12" cy="12" r="10"/></svg>`;
    }
  }

  const fill = overlay.querySelector('.sij-loading-progress-fill');
  if (fill) {
    fill.style.animation = 'none';
    fill.offsetHeight;
    fill.style.animation = `fillProgress ${duration / 1000}s ease forwards`;
  }

  overlay.classList.add('show');

  return new Promise(resolve => {
    setTimeout(() => {
      overlay.classList.remove('show');
      setTimeout(resolve, 150);
    }, duration);
  });
}

// ====================================================
// INJEKSI MODAL PROFIL, LOGIN & LOADING OVERLAY
// ====================================================
function injectAuthModals() {
  if (document.getElementById('modal-user-profile')) return;

  const guruUrl = resolveAuthUrl('guru');

  const modalHtml = `
    <!-- LOADING OVERLAY ANIMASI (TIAP PINDAH LOGIN / AKUN) -->
    <div class="sij-loading-overlay" id="sij-loading-overlay" style="display:none;">
      <div class="sij-loading-card">
        <div class="sij-spinner-ring">
          <div class="sij-spinner-inner">
            <span id="sij-loading-avatar">
              <svg viewBox="0 0 24 24" style="width:26px;height:26px;fill:#D9383A;"><circle cx="12" cy="12" r="10"/></svg>
            </span>
          </div>
        </div>
        <h4 class="sij-loading-title" id="sij-loading-title">Memuat Akun...</h4>
        <p class="sij-loading-sub" id="sij-loading-sub">Mohon tunggu sebentar...</p>
        <div class="sij-loading-progress-bar">
          <div class="sij-loading-progress-fill"></div>
        </div>
      </div>
    </div>

    <!-- MODAL PROFIL PESERTA & SERTIFIKAT (MUNCUL PAS MENCET PROFIL) -->
    <div class="sij-modal-backdrop" id="modal-user-profile" style="display:none;" onclick="handleBackdropClick(event, 'modal-user-profile')">
      <div class="sij-modal-card">
        <div class="sij-modal-header">
          <div class="sij-modal-titles">
            <h3>Profil Akun</h3>
          </div>
          <button class="sij-modal-close-btn" onclick="closeProfileModal()">&times;</button>
        </div>

        <div class="sij-modal-body">
          <!-- Informasi Akun Pengguna -->
          <div id="prof-role-banner" style="background:#F3ECE2; border:1px solid #E5DCD2; border-radius:14px; padding:0.75rem 1rem; margin-bottom:1.15rem; display:flex; align-items:center; justify-content:space-between; gap:0.75rem;">
            <div style="display:flex; align-items:center; gap:0.75rem;">
              <div id="prof-role-icon-wrap" style="width:38px; height:38px; border-radius:50%; overflow:hidden; border:1px solid #DFD7C8; background:#FAF4EE; display:flex; align-items:center; justify-content:center;"></div>
              <div>
                <strong id="prof-role-title" style="font-size:0.88rem; color:#2B211E; display:block;">Akun Pengguna</strong>
                <small id="prof-role-email" style="color:#6E6157; font-size:0.75rem;"></small>
              </div>
            </div>
            <div>
              <span id="prof-role-badge" style="font-size:0.75rem; font-weight:700; padding:0.25rem 0.65rem; border-radius:50px; border:1px solid #DFD7C8; background:#FAF4EE; color:#4A3E37;">
                Siswa
              </span>
            </div>
          </div>

          <form id="form-sij-profile" onsubmit="saveProfileModal(event)">
            
            <!-- Foto Profil Resmi Siswa -->
            <div class="sij-pasfoto-wrapper">
              <div class="sij-pasfoto-box" id="profile-avatar-display-box">
                ${renderAvatarHtml(currentUser ? currentUser.avatar : '', currentUser ? currentUser.name : '', 'profile-modal-avatar-img')}
              </div>
              
              <div class="sij-pasfoto-buttons">
                <input type="file" id="modal-photo-input" accept="image/jpeg,image/png,image/webp,image/jpg" style="display:none;" onchange="handleModalPhotoSelected(event)" />
                <button type="button" class="btn-pasfoto-upload" onclick="triggerProfilePhotoUpload()" style="background:#B33E2B; color:#FFFFFF; border:none;">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  <span>Upload Foto</span>
                </button>
                <button type="button" class="btn-pasfoto-anonim" onclick="setAnonymousAvatar()" style="background:#F3ECE2; color:#4A3E37; border:1px solid #DFD7C8;">
                  <span>Foto Anonim</span>
                </button>
              </div>
            </div>

            <!-- Form Data Peserta / Biodata -->
            <div id="prof-form-error" style="display:none; background:#FAF1EE; border:1px solid #E5B8AE; color:#9A3F31; border-radius:10px; padding:0.65rem 0.85rem; font-size:0.82rem; font-weight:600; margin-bottom:0.85rem;" role="alert"></div>

            <div class="sij-form-group">
              <label for="prof-nama">Nama Lengkap:</label>
              <input type="text" id="prof-nama" class="sij-form-input" maxlength="100" required />
            </div>

            <div class="sij-form-group">
              <label for="prof-email">Alamat Email:</label>
              <input type="email" id="prof-email" class="sij-form-input" maxlength="255" required />
            </div>

            <div class="sij-form-row-2" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:0.75rem;">
              <div class="sij-form-group">
                <label for="prof-reg" id="prof-reg-label">NIS / NISN:</label>
                <input type="text" id="prof-reg" class="sij-form-input" maxlength="50" placeholder="contoh: 2026001234" />
              </div>
              <div class="sij-form-group">
                <label for="prof-class-trigger" id="prof-class-label">Kelas:</label>
                <input type="hidden" id="prof-class" value="Kelas 10" />
                <div class="sij-select" id="prof-class-select">
                  <button type="button" class="sij-select-trigger" id="prof-class-trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="prof-class-menu">
                    <span id="prof-class-value">Kelas 10</span>
                    <svg class="sij-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                  <ul class="sij-select-menu" id="prof-class-menu" role="listbox" tabindex="-1" hidden>
                    <li class="sij-select-option" role="option" data-value="Kelas 10" aria-selected="true"><span>Kelas 10</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                    <li class="sij-select-option" role="option" data-value="Kelas 11" aria-selected="false"><span>Kelas 11</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                    <li class="sij-select-option" role="option" data-value="Kelas 12" aria-selected="false"><span>Kelas 12</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                    <li class="sij-select-option" role="option" data-value="Kelas 13" aria-selected="false"><span>Kelas 13</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                    <li class="sij-select-option" role="option" data-value="Siswa Umum" aria-selected="false"><span>Siswa Umum</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                    <li class="sij-select-option" role="option" data-value="Guru" aria-selected="false"><span>Guru</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="sij-form-group" id="prof-major-group">
              <label for="prof-major-trigger">Jurusan / Konsentrasi Keahlian:</label>
              <input type="hidden" id="prof-major" value="RPL" />
              <div class="sij-select" id="prof-major-select">
                <button type="button" class="sij-select-trigger" id="prof-major-trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="prof-major-menu">
                  <span id="prof-major-value">Rekayasa Perangkat Lunak (RPL)</span>
                  <svg class="sij-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
                <ul class="sij-select-menu" id="prof-major-menu" role="listbox" tabindex="-1" hidden>
                  <li class="sij-select-option" role="option" data-value="RPL" aria-selected="true"><span>Rekayasa Perangkat Lunak (RPL)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                  <li class="sij-select-option" role="option" data-value="TKJ" aria-selected="false"><span>Teknik Komputer dan Jaringan (TKJ)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                  <li class="sij-select-option" role="option" data-value="SIJA" aria-selected="false"><span>Sistem Informasi Jaringan dan Aplikasi (SIJA)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                  <li class="sij-select-option" role="option" data-value="DKV" aria-selected="false"><span>Desain Komunikasi Visual (DKV)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                  <li class="sij-select-option" role="option" data-value="TP" aria-selected="false"><span>Teknik Pemesinan (TP)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                  <li class="sij-select-option" role="option" data-value="TFLM" aria-selected="false"><span>Teknik Fabrikasi Logam dan Manufaktur (TFLM)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                  <li class="sij-select-option" role="option" data-value="TKR" aria-selected="false"><span>Teknik Kendaraan Ringan (TKR / TKRO)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                  <li class="sij-select-option" role="option" data-value="TOI" aria-selected="false"><span>Teknik Otomasi Industri (TOI)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                  <li class="sij-select-option" role="option" data-value="DPIB" aria-selected="false"><span>Desain Pemodelan dan Informasi Bangunan (DPIB)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                  <li class="sij-select-option" role="option" data-value="TKP" aria-selected="false"><span>Teknik Konstruksi dan Perumahan (TKP)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                </ul>
              </div>
            </div>

            <div class="sij-form-group">
              <label for="prof-gender-trigger">Jenis Kelamin:</label>
              <input type="hidden" id="prof-gender" value="Laki-laki (MALE)" />
              <div class="sij-select is-up" id="prof-gender-select">
                <button type="button" class="sij-select-trigger" id="prof-gender-trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="prof-gender-menu">
                  <span id="prof-gender-value">Laki-laki (Siswa)</span>
                  <svg class="sij-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
                <ul class="sij-select-menu" id="prof-gender-menu" role="listbox" tabindex="-1" hidden>
                  <li class="sij-select-option" role="option" data-value="Laki-laki (MALE)" aria-selected="true"><span>Laki-laki (Siswa)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                  <li class="sij-select-option" role="option" data-value="Perempuan (FEMALE)" aria-selected="false"><span>Perempuan (Siswi)</span><svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></li>
                </ul>
              </div>
            </div>

            <!-- Akses Guru: tombol navigasi bersih -->
            <div id="guru-shortcut-area" style="display:none; margin-bottom:14px;">
              <a href="${guruUrl}" class="btn-sij-guru-clean" style="display:flex; align-items:center; justify-content:center; gap:8px; padding:10px 16px; border-radius:12px; background:#F3ECE2; border:1px solid #DFD7C8; color:#2B211E; font-weight:700; font-size:0.86rem; text-decoration:none;">
                <span>Masuk ke Dashboard Guru</span> &rarr;
              </a>
            </div>

            <button type="submit" class="btn-sij-save-profile" style="background:#B33E2B; color:#FFFFFF; border:none; border-radius:12px; padding:12px; font-weight:700; width:100%; display:flex; align-items:center; justify-content:center; gap:8px; cursor:pointer;">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              <span>Simpan Profil</span>
            </button>
          </form>

          <div class="modal-actions-row" style="justify-content:center; padding-top:0.75rem;">
            <button type="button" class="btn-modal-logout" onclick="logoutFromModal()" style="width:100%; justify-content:center; padding:0.7rem 1rem; border-radius:12px; background:#F3ECE2; border:1px solid #DFD7C8; color:#4A3E37; cursor:pointer;">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              <span>Keluar dari Akun (Logout)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHtml);
  initCustomSelect('prof-class-select', 'prof-class');
  initCustomSelect('prof-major-select', 'prof-major');
  initCustomSelect('prof-gender-select', 'prof-gender');
}

function initCustomSelect(wrapId, hiddenId) {
  const wrap = document.getElementById(wrapId);
  const hidden = document.getElementById(hiddenId);
  if (!wrap || !hidden || wrap.dataset.bound === '1') return;
  wrap.dataset.bound = '1';

  const trigger = wrap.querySelector('.sij-select-trigger');
  const menu = wrap.querySelector('.sij-select-menu');
  const valueText = trigger ? trigger.querySelector('span') : null;
  if (!trigger || !menu || !valueText) return;

  const getOptions = () => Array.from(menu.querySelectorAll('.sij-select-option'));
  const setOpen = (open) => {
    if (open) {
      document.querySelectorAll('.sij-select.is-open').forEach((other) => {
        if (other !== wrap) {
          other.classList.remove('is-open');
          const t = other.querySelector('.sij-select-trigger');
          const m = other.querySelector('.sij-select-menu');
          if (t) t.setAttribute('aria-expanded', 'false');
          if (m) m.hidden = true;
        }
      });
    }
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
    getOptions().forEach((o) => o.setAttribute('aria-selected', o === opt ? 'true' : 'false'));
    setOpen(false);
    trigger.focus();
  };

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(menu.hidden);
  });
  menu.addEventListener('click', (e) => {
    const opt = e.target.closest('.sij-select-option');
    if (opt) {
      e.stopPropagation();
      chooseOption(opt);
    }
  });
  trigger.addEventListener('keydown', (e) => {
    const options = getOptions();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen(true);
      const idx = Math.max(0, options.findIndex((o) => o.getAttribute('aria-selected') === 'true'));
      options.forEach((o, i) => o.classList.toggle('is-focused', i === idx));
      menu.focus();
    }
  });
  menu.addEventListener('keydown', (e) => {
    const options = getOptions();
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

function setCustomSelectValue(wrapId, hiddenId, val) {
  const wrap = document.getElementById(wrapId);
  const hidden = document.getElementById(hiddenId);
  if (!wrap || !hidden) return;
  const menu = wrap.querySelector('.sij-select-menu');
  const valueText = wrap.querySelector('.sij-select-trigger span');
  if (!menu || !valueText) return;

  let options = Array.from(menu.querySelectorAll('.sij-select-option'));
  let match = options.find((o) => o.getAttribute('data-value') === val);
  if (!match && val) {
    const li = document.createElement('li');
    li.className = 'sij-select-option';
    li.setAttribute('role', 'option');
    li.setAttribute('data-value', val);
    li.setAttribute('aria-selected', 'false');
    const span = document.createElement('span');
    span.textContent = val;
    li.appendChild(span);
    li.insertAdjacentHTML('beforeend', '<svg class="sij-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>');
    menu.appendChild(li);
    options = Array.from(menu.querySelectorAll('.sij-select-option'));
    match = li;
  }
  if (!match && options.length) match = options[0];
  if (match) {
    hidden.value = match.getAttribute('data-value') || '';
    valueText.textContent = match.querySelector('span')?.textContent || hidden.value;
    options.forEach((o) => o.setAttribute('aria-selected', o === match ? 'true' : 'false'));
  }
  wrap.classList.remove('is-open');
  menu.hidden = true;
}

// ====================================================
// LOGIKA MODAL PROFIL (PAS MENCET BUBBLE)
// ====================================================
const AVATAR_PRESETS = [
  '/img/avatar_default.svg',
  '/img/avatar_anggata.svg',
  '/img/avatar_aoi.svg',
  '/img/avatar_tanaka.svg'
];
let currentAvatarIdx = 0;

function triggerProfilePhotoUpload() {
  const input = document.getElementById('modal-photo-input');
  if (input) input.click();
}

function handleModalPhotoSelected(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    alert('Silakan pilih file foto gambar (JPG, PNG, atau WebP).');
    return;
  }

  if (file.size > 3 * 1024 * 1024) {
    alert('Ukuran file foto maksimal 3MB.');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    if (currentUser) {
      currentUser.avatar = dataUrl;
    }
    const avatarBox = document.getElementById('profile-avatar-display-box');
    if (avatarBox) {
      avatarBox.innerHTML = renderAvatarHtml(dataUrl, currentUser ? currentUser.name : '', 'profile-modal-avatar-img');
    }
  };
  reader.readAsDataURL(file);
}

function openProfileModal() {
  injectAuthModals();
  if (!document.getElementById("auth-css-link")) {
    const link = document.createElement("link");
    link.id = "auth-css-link";
    link.rel = "stylesheet";
    link.href = "/css/auth.css?v=26";
    document.head.appendChild(link);
  }
  if (!currentUser) {
    goToLogin();
    return;
  }
  const modal = document.getElementById('modal-user-profile');
  if (!modal) return;

  const isGuru = currentUser.role === 'guru';

  const errEl = document.getElementById('prof-form-error');
  if (errEl) {
    errEl.textContent = '';
    errEl.style.display = 'none';
  }

  const nameEl = document.getElementById('prof-nama');
  if (nameEl) nameEl.value = currentUser.name || '';

  const emailEl = document.getElementById('prof-email');
  if (emailEl) emailEl.value = currentUser.email || '';

  const regLabel = document.getElementById('prof-reg-label');
  if (regLabel) regLabel.textContent = isGuru ? 'NIP / ID Guru:' : 'NIS / NISN:';

  const classLabel = document.getElementById('prof-class-label');
  if (classLabel) classLabel.textContent = isGuru ? 'Unit / Kelas:' : 'Kelas / Rombel:';

  const regEl = document.getElementById('prof-reg');
  if (regEl) regEl.value = currentUser.reg_no || (isGuru ? 'SIJ-2026-GURU01' : '');

  setCustomSelectValue('prof-gender-select', 'prof-gender', currentUser.gender || 'Laki-laki (MALE)');
  setCustomSelectValue('prof-class-select', 'prof-class', currentUser.class_room || (isGuru ? 'Guru' : 'Kelas 10'));
  setCustomSelectValue('prof-major-select', 'prof-major', currentUser.major || 'RPL');
  const majorGroup = document.getElementById('prof-major-group');
  if (majorGroup) majorGroup.style.display = isGuru ? 'none' : '';

  const avatarBox = document.getElementById('profile-avatar-display-box');
  if (avatarBox) {
    avatarBox.innerHTML = renderAvatarHtml(currentUser.avatar, currentUser.name, 'profile-modal-avatar-img');
  }

  const roleIconWrap = document.getElementById('prof-role-icon-wrap');
  const roleTitle = document.getElementById('prof-role-title');
  const roleEmail = document.getElementById('prof-role-email');
  const roleBadge = document.getElementById('prof-role-badge');

  if (roleIconWrap) {
    roleIconWrap.innerHTML = renderAvatarHtml(currentUser.avatar, currentUser.name, 'prof-role-avatar-thumb');
  }
  if (roleTitle) roleTitle.textContent = currentUser.name || (isGuru ? 'Guru Pengajar' : 'Siswa');
  if (roleEmail) roleEmail.textContent = currentUser.email || '';
  if (roleBadge) {
    roleBadge.textContent = isGuru ? 'Guru' : 'Siswa';
    roleBadge.style.background = isGuru ? '#FAF1EE' : '#FAF4EE';
    roleBadge.style.color = isGuru ? '#B33E2B' : '#4A3E37';
    roleBadge.style.borderColor = isGuru ? '#E5B8AE' : '#DFD7C8';
  }

  const guruBox = document.getElementById('guru-shortcut-area');
  if (guruBox) {
    guruBox.style.display = isGuru ? 'flex' : 'none';
  }

  const acadBox = document.getElementById('prof-academic-summary');
  if (acadBox) {
    acadBox.style.display = 'none';
  }

  modal.style.display = 'flex';
  modal.classList.add('show');
}

function closeProfileModal() {
  const modal = document.getElementById('modal-user-profile');
  if (modal) {
    modal.classList.remove('show');
    modal.style.display = 'none';
  }
  const oldModal = document.getElementById('profile-edit-modal');
  if (oldModal) oldModal.classList.add('hidden');
}

function pickNextAvatar() {
  currentAvatarIdx = (currentAvatarIdx + 1) % AVATAR_PRESETS.length;
  const newAvatar = AVATAR_PRESETS[currentAvatarIdx];
  if (currentUser) {
    currentUser.avatar = newAvatar;
  }
  const avatarBox = document.getElementById('profile-avatar-display-box');
  if (avatarBox) {
    avatarBox.innerHTML = renderAvatarHtml(newAvatar, currentUser ? currentUser.name : '', 'profile-modal-avatar-img');
  }
}

function setAnonymousAvatar() {
  const defaultAvatar = '/img/avatar_default.svg';
  if (currentUser) {
    currentUser.avatar = defaultAvatar;
  }
  const avatarBox = document.getElementById('profile-avatar-display-box');
  if (avatarBox) {
    avatarBox.innerHTML = renderAvatarHtml(defaultAvatar, currentUser ? currentUser.name : '', 'profile-modal-avatar-img');
  }
}

async function saveProfileModal(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (!currentUser) return;

  const errEl = document.getElementById('prof-form-error');
  if (errEl) {
    errEl.textContent = '';
    errEl.style.display = 'none';
  }

  const nameEl = document.getElementById('prof-nama');
  if (nameEl) currentUser.name = nameEl.value.trim();

  const emailEl = document.getElementById('prof-email');
  if (emailEl && emailEl.value.trim()) currentUser.email = emailEl.value.trim();

  const regEl = document.getElementById('prof-reg');
  if (regEl) currentUser.reg_no = regEl.value.trim();

  const genEl = document.getElementById('prof-gender');
  if (genEl) currentUser.gender = genEl.value;
  
  const classField = document.getElementById('prof-class');
  if (classField) currentUser.class_room = classField.value.trim();

  const majorField = document.getElementById('prof-major');
  if (majorField) currentUser.major = majorField.value.trim();

  // Sync ke backend Laravel jika sesi terautentikasi
  try {
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    const res = await fetch('/api/auth/profile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {})
      },
      body: JSON.stringify({
        name: currentUser.name,
        email: currentUser.email,
        avatar: currentUser.avatar,
        gender: currentUser.gender,
        reg_no: currentUser.reg_no,
        class_room: currentUser.class_room,
        major: currentUser.major
      })
    });
    if (res && !res.ok) {
      const data = await res.json().catch(() => ({}));
      const msg = data.message || (data.errors ? Object.values(data.errors).flat().join(', ') : 'Gagal memperbarui profil.');
      if (errEl) {
        errEl.textContent = msg;
        errEl.style.display = 'block';
      }
      return;
    }
    if (res && res.ok) {
      const data = await res.json().catch(() => ({}));
      if (data && data.user) {
        currentUser = { ...currentUser, ...data.user };
        if (typeof window !== 'undefined' && window.LARAVEL_USER) {
          window.LARAVEL_USER = { ...window.LARAVEL_USER, ...data.user };
        }
      }
    }
  } catch (err) {}

  saveUser(currentUser);

  closeProfileModal();
  await showLoadingOverlay('Menyimpan Profil...', 'Memperbarui data identitas...', currentUser.avatar, 500);
  renderUserWidget();
}

function goToLogin() {
  window.location.href = resolveAuthUrl('login');
}

function openLoginModal() {
  goToLogin();
}

function closeLoginModal() {
  // Modal fallback
}

async function logoutFromModal() {
  closeProfileModal();
  await logoutUser();
}

async function logoutUser() {
  await showLoadingOverlay('Mengeluarkan Akun...', 'Membersihkan sesi login...', 'img/avatar_anggata.svg', 500);
  isUserLoggedIn = false;
  currentUser = null;
  try {
    localStorage.removeItem('sijapanese_active_user');
    localStorage.removeItem('sijapanese_auth_user');
    sessionStorage.clear();
  } catch (e) {}

  // Panggil API logout Laravel jika online
  try {
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    await fetch('/api/auth/logout', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {})
      }
    });
  } catch (e) {}

  const laravelLogoutForm = document.getElementById('logout-form');
  if (laravelLogoutForm) {
    laravelLogoutForm.submit();
  } else {
    renderUserWidget();
    window.location.href = resolveAuthUrl('home');
  }
}

// ====================================================
// MODAL LOGIN & REGISTER DI HALAMAN UTAMA (INLINE)
// ====================================================
function openAuthModal(tab = 'login') {
  const modal = document.getElementById('auth-modal');
  if (modal) {
    switchAuthTab(tab);
    modal.classList.remove('hidden');
  } else {
    window.location.href = resolveAuthUrl(tab === 'register' ? 'register' : 'login');
  }
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

function switchAuthTab(tab) {
  const tabLogin = document.getElementById('tab-btn-login');
  const tabReg = document.getElementById('tab-btn-register');
  const formLogin = document.getElementById('auth-login-form');
  const formReg = document.getElementById('auth-register-form');

  if (tab === 'login') {
    if (tabLogin) tabLogin.classList.add('active');
    if (tabReg) tabReg.classList.remove('active');
    if (formLogin) formLogin.style.display = 'block';
    if (formReg) formReg.style.display = 'none';
  } else {
    if (tabLogin) tabLogin.classList.remove('active');
    if (tabReg) tabReg.classList.add('active');
    if (formLogin) formLogin.style.display = 'none';
    if (formReg) formReg.style.display = 'block';
  }
}

async function loginDemo(role) {
  const isGuru = role === 'guru';
  const targetEmail = isGuru ? 'guru@sijapanese.sch.id' : 'kenji@sijapanese.sch.id';

  // 1. Coba via API Laravel
  try {
    const res = await fetch('/api/auth/demo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ role: role })
    });
    const data = await res.json();
    if (data && data.success) {
      if (data.user) {
        saveUser(data.user);
        currentUser = data.user;
        isUserLoggedIn = true;
      }
      closeAuthModal();
      await showLoadingOverlay('Beralih Akun...', `Masuk sebagai ${data.user.name}...`, data.user.avatar, 600);
      window.location.href = data.redirect || resolveAuthUrl(isGuru ? 'guru' : 'home');
      return;
    }
  } catch (e) {}

  // 2. Client-side fallback
  const demoAccount = DEMO_ACCOUNTS[isGuru ? 'guru' : 'kenji'];
  saveUser(demoAccount);
  currentUser = demoAccount;
  isUserLoggedIn = true;
  closeAuthModal();
  await showLoadingOverlay('Beralih Akun...', `Masuk sebagai ${demoAccount.name}...`, demoAccount.avatar, 600);
  renderUserWidget();
  window.location.href = resolveAuthUrl(isGuru ? 'guru' : 'home');
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const email = form.email.value.trim();
  const password = form.password.value.trim();
  const errBox = document.getElementById('auth-login-error');
  if (errBox) errBox.style.display = 'none';

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (data && data.success) {
      if (data.user) {
        saveUser(data.user);
        currentUser = data.user;
        isUserLoggedIn = true;
      }
      closeAuthModal();
      await showLoadingOverlay('Berhasil Masuk!', `Selamat datang, ${data.user.name}`, data.user.avatar, 600);
      window.location.href = data.redirect || resolveAuthUrl(data.user?.role === 'guru' ? 'guru' : 'home');
      return;
    } else {
      if (errBox) {
        errBox.textContent = data.message || 'Email atau kata sandi tidak cocok.';
        errBox.style.display = 'block';
      }
      return;
    }
  } catch (err) {
    // Local fallback
  }

  // Local storage check
  let registeredUsers = {};
  try {
    registeredUsers = JSON.parse(localStorage.getItem('sij_registered_users')) || {};
  } catch (e) {}

  const all = { ...DEMO_ACCOUNTS, ...registeredUsers };
  let found = Object.values(all).find(u => (u.email && u.email.toLowerCase() === email.toLowerCase()) || (u.reg_no && u.reg_no.toLowerCase() === email.toLowerCase()));
  if (!found) {
    if (errBox) {
      errBox.textContent = 'Akun tidak ditemukan. Silakan periksa kembali email/NISN atau buat akun baru di tab Daftar.';
      errBox.style.display = 'block';
    }
    return;
  }

  const validPassword = found.password || 'password';
  if (password !== validPassword) {
    if (errBox) {
      errBox.textContent = 'Kata sandi tidak sesuai. Silakan coba lagi.';
      errBox.style.display = 'block';
    }
    return;
  }

  saveUser(found);
  currentUser = found;
  isUserLoggedIn = true;
  closeAuthModal();
  await showLoadingOverlay('Berhasil Masuk!', `Selamat datang, ${found.name}`, found.avatar, 600);
  renderUserWidget();
  window.location.href = resolveAuthUrl(found.role === 'guru' ? 'guru' : 'home');
}

async function handleRegisterSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim().toLowerCase();
  const avatar = form.avatar.value;
  const password = form.password.value;
  const errBox = document.getElementById('auth-register-error');
  if (errBox) errBox.style.display = 'none';

  if (!name || !email || !password) {
    if (errBox) {
      errBox.textContent = 'Semua kolom wajib diisi.';
      errBox.style.display = 'block';
    }
    return;
  }

  if (password.length < 6) {
    if (errBox) {
      errBox.textContent = 'Kata sandi minimal harus 6 karakter.';
      errBox.style.display = 'block';
    }
    return;
  }

  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ name, email, avatar, password, role: 'siswa' })
    });
    const data = await res.json();
    if (data && data.success) {
      if (data.user) {
        saveUser(data.user);
        currentUser = data.user;
        isUserLoggedIn = true;
      }
      closeAuthModal();
      await showLoadingOverlay('Akun Berhasil Dibuat!', `Selamat datang, ${data.user.name}`, data.user.avatar, 600);
      window.location.href = data.redirect || resolveAuthUrl('home');
      return;
    } else {
      if (errBox) {
        errBox.textContent = data.message || 'Pendaftaran tidak dapat diproses.';
        errBox.style.display = 'block';
      }
      return;
    }
  } catch (err) {}

  // Local fallback
  let registeredUsers = {};
  try {
    registeredUsers = JSON.parse(localStorage.getItem('sij_registered_users')) || {};
  } catch (err) {}

  if (Object.values(DEMO_ACCOUNTS).some(u => u.email.toLowerCase() === email) || registeredUsers[email]) {
    if (errBox) {
      errBox.textContent = 'Alamat email sudah terdaftar. Silakan masuk melalui tab Masuk.';
      errBox.style.display = 'block';
    }
    return;
  }

  const newUser = {
    name,
    email,
    password,
    role: 'siswa',
    avatar,
    score: 0,
    reg_no: 'JFT-2026-' + Math.floor(Math.random()*90000+10000),
    class_room: 'Kelas X'
  };

  registeredUsers[email] = newUser;
  localStorage.setItem('sij_registered_users', JSON.stringify(registeredUsers));
  saveUser(newUser);
  currentUser = newUser;
  isUserLoggedIn = true;
  closeAuthModal();
  await showLoadingOverlay('Akun Berhasil Dibuat!', `Selamat datang, ${newUser.name}`, newUser.avatar, 600);
  renderUserWidget();
  window.location.href = resolveAuthUrl('home');
}

function saveUser(user) {
  try {
    localStorage.setItem('sijapanese_active_user', JSON.stringify(user));
    localStorage.setItem('sijapanese_auth_user', JSON.stringify(user));
  } catch (e) {}
}

function handleBackdropClick(e, modalId) {
  if (e.target.id === modalId) {
    const el = document.getElementById(modalId);
    if (el) {
      el.classList.remove('show');
      el.style.display = 'none';
    }
  }
}

window.recordStudentEvaluation = function(score, lessonId, lessonTitle) {
  if (!currentUser) return;
  const numScore = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
  currentUser.score = numScore;
  saveUser(currentUser);
  renderUserWidget();
};

window.addPointsToUser = function(points, lessonId) {
  // Sistem skor akademik resmi (0 - 100). Memperbarui widget navbar secara otomatis.
  if (currentUser) {
    renderUserWidget();
  }
};

function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return String(text).replace(/[&<>"']/g, function(m) {
    return map[m] || m;
  });
}

// Global expose
window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.switchAuthTab = switchAuthTab;
window.loginDemo = loginDemo;
window.handleLoginSubmit = handleLoginSubmit;
window.handleRegisterSubmit = handleRegisterSubmit;
window.logoutUser = logoutUser;
window.openProfileModal = openProfileModal;
window.closeProfileModal = closeProfileModal;
window.toggleProfileDropdown = toggleProfileDropdown;
window.closeProfileDropdown = closeProfileDropdown;
