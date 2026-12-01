  <!-- TOP NAVBAR GURU -->
  <header class="guru-navbar">
    <div class="guru-nav-left">
      <a href="{{ route('home') }}" class="nav-logo" title="Kembali ke Beranda Siswa" aria-label="Beranda SIJapanese">
        <span class="logo-crest" aria-hidden="true">
          <img src="{{ asset('img/logo-sijapanese.jpg') }}" alt="SIJapanese" class="logo-crest-img" />
        </span>
        <span class="logo-text">SI<span class="logo-accent">Japanese</span></span>
      </a>
      <span class="badge-master-guru">PANEL GURU</span>
    </div>

    <div class="nav-user-widget" id="nav-user-widget">
      <div class="nav-auth-wrap">
        <div class="nav-profile-dropdown-wrap" id="nav-profile-dropdown-wrap">
          <button type="button" id="nav-profile-bubble-btn" class="nav-profile-circle-btn is-guru" onclick="toggleProfileDropdown(event)" aria-expanded="false" aria-haspopup="true" title="Menu Akun: {{ auth()->user()->name ?? 'Sensei' }}">
            <span class="nav-profile-avatar-circle">
              @php
                $gAvatarRaw = auth()->user()->avatar ?? 'img/avatar_tanaka.svg';
                $gAvatar = (str_starts_with($gAvatarRaw, 'http://') || str_starts_with($gAvatarRaw, 'https://') || str_starts_with($gAvatarRaw, 'data:'))
                  ? $gAvatarRaw
                  : asset($gAvatarRaw);
              @endphp
              <img id="nav-guru-avatar-img" src="{{ $gAvatar }}" alt="{{ auth()->user()->name ?? 'Guru' }}" class="nav-profile-circle-img" onerror="this.onerror=null;this.src='{{ asset('img/avatar_default.svg') }}';" />
            </span>
            <svg viewBox="0 0 24 24" class="svg-caret-mini" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
          </button>

          <div class="nav-profile-dropdown" id="nav-profile-dropdown" role="menu">
            <div class="nav-dropdown-header">
              <div class="nav-dropdown-avatar">
                <img id="nav-guru-dropdown-avatar-img" src="{{ $gAvatar }}" alt="{{ auth()->user()->name ?? 'Guru' }}" onerror="this.onerror=null;this.src='{{ asset('img/avatar_default.svg') }}';" />
              </div>
              <div class="nav-dropdown-user-info">
                <div class="nav-dropdown-name">{{ auth()->user()->name ?? 'Sensei' }}</div>
                <div class="nav-dropdown-meta">Guru Pengajar{{ auth()->user()->email ? ' &middot; ' . auth()->user()->email : '' }}</div>
              </div>
            </div>

            <div class="nav-dropdown-divider"></div>

            <button type="button" class="nav-dropdown-item" role="menuitem" onclick="closeProfileDropdown(); openModal('modal-edit-guru-profile');">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span>Profil Sensei</span>
            </button>

            <a href="{{ route('home') }}" class="nav-dropdown-item" role="menuitem" onclick="closeProfileDropdown();">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              <span>Buka Layar Siswa</span>
            </a>

            <div class="nav-dropdown-divider"></div>

            <form action="{{ route('logout') }}" method="POST" style="margin:0;">
              @csrf
              <button type="submit" class="nav-dropdown-item is-danger" role="menuitem" onclick="try { localStorage.removeItem('sijapanese_active_user'); localStorage.removeItem('sijapanese_auth_user'); sessionStorage.clear(); } catch(e){}">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                <span>Keluar</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </header>
