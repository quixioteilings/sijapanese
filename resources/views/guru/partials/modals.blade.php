
  <!-- ==============================================
       MODAL: EDIT PROFIL GURU (POPUP MODAL)
       ============================================== -->
  <div class="guru-modal-backdrop" id="modal-edit-guru-profile">
    <div class="guru-modal-box">
      <div class="guru-modal-header">
        <h3>Pengaturan Profil Guru Pengajar</h3>
        <button type="button" class="btn-close-modal" onclick="closeModal('modal-edit-guru-profile')">&times;</button>
      </div>

      <form action="{{ route('guru.profile.update') }}" method="POST" id="form-edit-guru-profile" enctype="multipart/form-data" onsubmit="handleGuruProfileSubmit(event)">
        @csrf

        <!-- Pasfoto Profil Guru Pengajar -->
        <div class="guru-pasfoto-wrapper" style="display:flex; flex-direction:column; align-items:center; gap:0.65rem; margin-bottom:1.4rem; padding:1.25rem 1rem; background:#FAF8F5; border:1px solid var(--guru-border); border-radius:12px;">
          <div class="guru-pasfoto-box" style="width:84px; height:84px; border-radius:50%; border:2.5px solid var(--guru-primary); overflow:hidden; background:#FFFFFF; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(45,37,32,0.08);">
            @php
              $curAvatar = auth()->user()->avatar ?? 'img/avatar_default.svg';
              $isCustom = !empty($curAvatar) && !str_contains($curAvatar, 'avatar_default.svg');
              $previewSrc = $curAvatar;
              if (!str_starts_with($previewSrc, 'http') && !str_starts_with($previewSrc, 'data:') && !str_starts_with($previewSrc, '/')) {
                $previewSrc = asset($previewSrc);
              }
            @endphp
            <img id="guru-profile-avatar-preview" src="{{ $previewSrc }}" alt="Avatar Preview" style="width:100%; height:100%; object-fit:cover; display:block;" />
          </div>

          <div style="display:flex; align-items:center; gap:0.45rem; font-size:0.8rem; font-weight:700; color:var(--guru-text-soft);">
            <span>Foto Profil Akun:</span>
            <span id="guru-photo-type-badge" style="background:{{ $isCustom ? '#F0F6F2' : '#FAF8F5' }}; color:{{ $isCustom ? '#5A8F69' : 'var(--guru-text-soft)' }}; border:1px solid {{ $isCustom ? '#D4E5D9' : 'var(--guru-border)' }}; font-size:0.72rem; font-weight:700; padding:0.15rem 0.55rem; border-radius:8px;">
              {{ $isCustom ? 'Foto Identitas' : 'Foto Anonim' }}
            </span>
          </div>

          <div style="display:flex; gap:0.6rem; align-items:center; justify-content:center; flex-wrap:wrap; margin-top:0.2rem;">
            <input type="file" id="guru-photo-input" name="avatar_file" accept="image/jpeg,image/png,image/webp,image/jpg" style="display:none;" onchange="handleGuruPhotoSelected(event)" />
            <button type="button" class="btn-guru-upload-photo" onclick="triggerGuruPhotoUpload()">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              <span>Upload Foto</span>
            </button>
            <button type="button" class="btn-guru-anonim-photo" onclick="setGuruAnonymousPhoto()">
              <span>Foto Anonim</span>
            </button>
          </div>
          <input type="hidden" name="avatar" id="guru-avatar-input" value="{{ $curAvatar }}" />
        </div>

        <div class="form-group">
          <label>Nama Lengkap Guru (Huruf Romawi):</label>
          <input type="text" name="name" id="guru-name-input" class="form-control" value="{{ auth()->user()->name }}" required />
        </div>

        <div class="form-group">
          <label>Alamat Email Akun Guru:</label>
          <input type="email" name="email" id="guru-email-input" class="form-control" value="{{ auth()->user()->email }}" required />
        </div>

        <div class="form-group">
          <label>Status Hak Akses Akun:</label>
          <div style="display:inline-flex; align-items:center; gap:0.45rem; padding:0.35rem 0.8rem; background:#FAF1EE; border:1px solid #F1D6CF; color:var(--guru-primary); font-weight:700; font-size:0.8rem; border-radius:8px;">
            <span>Guru &bull; Kelola Penuh Seluruh Modul, Tingkat &amp; Soal</span>
          </div>
        </div>

        <div class="form-group">
          <label>Ganti Kata Sandi (Opsional):</label>
          <input type="password" name="password" class="form-control" placeholder="Biarkan kosong jika tidak ingin mengubah sandi..." minlength="6" />
        </div>

        <div class="modal-btn-row">
          <button type="button" class="btn-cancel" onclick="closeModal('modal-edit-guru-profile')">
            Batal
          </button>
          <button type="submit" class="btn-guru-primary" id="btn-save-guru-profile">
            Simpan Perubahan
          </button>
        </div>
      </form>
    </div>
  </div>

  <!-- ==============================================
       MODAL: POPUP SUKSES UPDATE PROFIL GURU
       ============================================== -->
  <div class="guru-modal-backdrop" id="modal-profile-success">
    <div class="guru-modal-box" style="max-width: 440px; text-align: center; padding: 2.2rem 1.8rem; border-radius: 12px; box-shadow: 0 20px 45px rgba(0,0,0,0.2);">
      <div style="width: 72px; height: 72px; border-radius: 50%; background: #DCFCE7; color: #16A34A; display: inline-flex; align-items: center; justify-content: center; margin: 0 auto 1.2rem; font-size: 1.1rem; font-weight: 700; box-shadow: 0 10px 25px rgba(22, 163, 74, 0.25);">
        OK
      </div>
      <h3 style="font-size: 1.35rem; font-weight: 700; color: #0F172A; margin: 0 0 0.5rem;" id="modal-profile-success-title">Profil Berhasil Diperbarui!</h3>
      <p style="color: #64748B; font-size: 0.92rem; line-height: 1.5; margin: 0 0 1.4rem;" id="modal-profile-success-msg">
        {{ session('success') ?? 'Data profil Guru Anda telah berhasil disimpan ke database.' }}
      </p>
      <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 0.9rem 1.1rem; margin-bottom: 1.5rem; text-align: left;">
        <div style="font-size: 0.78rem; font-weight: 700; color: #94A3B8; text-transform: uppercase; margin-bottom: 0.35rem;">Informasi Akun Guru Terkini:</div>
        <div style="font-size: 0.95rem; font-weight: 700; color: #1E293B; display: flex; align-items: center; gap: 0.5rem;">
          <span>Nama:</span>
          <span id="modal-profile-success-name">{{ auth()->user()->name ?? 'Sensei Tanaka' }}</span>
        </div>
        <div style="font-size: 0.88rem; font-weight: 700; color: #475569; margin-top: 0.35rem; display: flex; align-items: center; gap: 0.5rem;">
          <span>Email:</span>
          <span id="modal-profile-success-email">{{ auth()->user()->email ?? 'guru@sijapanese.id' }}</span>
        </div>
      </div>
      <button type="button" class="btn-primary" onclick="closeModal('modal-profile-success')" style="width: 100%; justify-content: center; padding: 0.85rem 1.5rem; font-size: 0.95rem; font-weight: 700; border-radius: 12px; background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: #FFF; border: none; cursor: pointer; box-shadow: 0 4px 14px rgba(16,185,129,0.35);">
        Siap, Lanjutkan
      </button>
    </div>
  </div>

  <!-- ==============================================
       MODAL: TAMBAH LEVEL KUSTOM
       ============================================== -->
  <div class="guru-modal-backdrop" id="modal-add-level">
    <div class="guru-modal-box">
      <div class="guru-modal-header">
        <h3>Tambah Kotak Level Baru</h3>
        <button class="btn-close-modal" onclick="closeModal('modal-add-level')">&times;</button>
      </div>
      <form action="{{ route('guru.levels.store') }}" method="POST">
        @csrf
        <div class="form-group">
          <label>Kode Level (Unik, huruf kecil):</label>
          <input type="text" name="code" class="form-control" placeholder="contoh: n3, n2, khusus" required />
        </div>
        <div class="form-group">
          <label>Nama Level:</label>
          <input type="text" name="name" class="form-control" placeholder="contoh: N3 Menengah" required />
        </div>
        <div class="form-group">
          <label>Sub-judul / Deskripsi Pendek:</label>
          <input type="text" name="sub" class="form-control" placeholder="contoh: Pemahaman Konteks Kalimat" required />
        </div>
        <div class="form-group">
          <label>Warna Aksen Kotak (Hex):</label>
          <select name="accent_color" class="form-control">
            <option value="#D9383A">Merah (#D9383A)</option>
            <option value="#2563EB" selected>Biru (#2563EB)</option>
            <option value="#F59E0B">Kuning / Amber (#F59E0B)</option>
            <option value="#10B981">Hijau (#10B981)</option>
            <option value="#8B5CF6">Ungu (#8B5CF6)</option>
          </select>
        </div>
        <div class="modal-btn-row">
          <button type="button" class="btn-cancel" onclick="closeModal('modal-add-level')">Batal</button>
          <button type="submit" class="btn-guru-primary">Simpan Kotak Level</button>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL: EDIT LEVEL -->
  <div class="guru-modal-backdrop" id="modal-edit-level">
    <div class="guru-modal-box">
      <div class="guru-modal-header">
        <h3>Edit Kotak Level</h3>
        <button class="btn-close-modal" onclick="closeModal('modal-edit-level')">&times;</button>
      </div>
      <form id="form-edit-level" method="POST">
        @csrf
        @method('PUT')
        <div class="form-group">
          <label>Nama Level:</label>
          <input type="text" name="name" id="edit-level-name" class="form-control" required />
        </div>
        <div class="form-group">
          <label>Sub-judul / Deskripsi Pendek:</label>
          <input type="text" name="sub" id="edit-level-sub" class="form-control" required />
        </div>
        <div class="form-group">
          <label>Warna Aksen:</label>
          <select name="accent_color" id="edit-level-color" class="form-control">
            <option value="#D9383A">Merah (#D9383A)</option>
            <option value="#2563EB">Biru (#2563EB)</option>
            <option value="#F59E0B">Kuning / Amber (#F59E0B)</option>
            <option value="#10B981">Hijau (#10B981)</option>
            <option value="#8B5CF6">Ungu (#8B5CF6)</option>
          </select>
        </div>
        <div class="modal-btn-row">
          <button type="button" class="btn-cancel" onclick="closeModal('modal-edit-level')">Batal</button>
          <button type="submit" class="btn-guru-primary">Perbarui Level</button>
        </div>
      </form>
    </div>
  </div>

  <!-- ==============================================
       MODAL: TAMBAH MODUL PELAJARAN
       ============================================== -->
  <div class="guru-modal-backdrop" id="modal-add-lesson">
    <div class="guru-modal-box">
      <div class="guru-modal-header">
        <h3>Tambah Modul Pelajaran Baru</h3>
        <button class="btn-close-modal" onclick="closeModal('modal-add-lesson')">&times;</button>
      </div>
      <form action="{{ route('guru.lessons.store') }}" method="POST">
        @csrf
        <div class="form-group">
          <label>Pilih Kotak Level:</label>
          <select name="level_id" class="form-control" required>
            @foreach($levels as $lvl)
            <option value="{{ $lvl->id }}">{{ $lvl->name }} ({{ strtoupper($lvl->code) }})</option>
            @endforeach
          </select>
        </div>
        <div class="form-group">
          <label>Nomor Pelajaran:</label>
          <input type="number" name="lesson_number" class="form-control" value="1" min="1" required />
        </div>
        <div class="form-group">
          <label>Judul Modul Pelajaran:</label>
          <input type="text" name="title" class="form-control" placeholder="contoh: Percakapan di Stasiun & Membeli Tiket" required />
        </div>
        <div class="form-group">
          <label>Sub-judul / Rincian Materi:</label>
          <input type="text" name="subtitle" class="form-control" placeholder="contoh: Mempelajari kosakata tiket, petunjuk arah, dan percakapan" />
        </div>
        <div class="form-row-2col">
          <div class="form-group">
            <label>Badge Kategori:</label>
            <input type="text" name="badge" class="form-control" value="Modul Baru" />
          </div>
          <div class="form-group">
            <label>Estimasi Menit:</label>
            <input type="number" name="est_minutes" class="form-control" value="15" />
          </div>
        </div>
        <div class="modal-btn-row">
          <button type="button" class="btn-cancel" onclick="closeModal('modal-add-lesson')">Batal</button>
          <button type="submit" class="btn-guru-primary">Simpan Modul</button>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL: EDIT MODUL PELAJARAN (LENGKAP DENGAN KOMIK, AUDIO & CATATAN SENSEI TANAKA) -->
  <div class="guru-modal-backdrop" id="modal-edit-lesson">
    <div class="guru-modal-box" style="max-width:680px;">
      <div class="guru-modal-header">
        <h3 id="edit-lesson-modal-title">Edit Modul &amp; Pembahasan Komik</h3>
        <button class="btn-close-modal" onclick="closeModal('modal-edit-lesson')">&times;</button>
      </div>
      <form id="form-edit-lesson" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')
        
        <!-- Informasi Umum Modul -->
        <div class="form-group">
          <label>Judul Modul:</label>
          <input type="text" name="title" id="edit-lesson-title" class="form-control" required />
        </div>
        <div class="form-group">
          <label>Sub-judul / Rincian Materi:</label>
          <input type="text" name="subtitle" id="edit-lesson-subtitle" class="form-control" />
        </div>
        <div class="form-row-2col">
          <div class="form-group">
            <label>Badge Kategori:</label>
            <input type="text" name="badge" id="edit-lesson-badge" class="form-control" />
          </div>
          <div class="form-group">
            <label>Estimasi Menit:</label>
            <input type="number" name="est_minutes" id="edit-lesson-minutes" class="form-control" />
          </div>
        </div>

        <!--  Gambar Komik Pembahasan Awal -->
        <!--  Pengaturan Ilustrasi Komik Cerita Petualangan (Langkah 2) -->
        <div style="background:#FAF4EE; padding:1.25rem; border-radius:12px; border:1px solid #E8DDD3; margin-bottom:1.25rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem; flex-wrap:wrap; gap:0.5rem;">
            <label style="font-weight:700; color:#2B211E; margin:0; font-size:0.95rem;">Ilustrasi Komik Cerita Petualangan (Langkah 2):
            </label>
            <div style="display:flex; gap:0.4rem; background:#E8DDD3; padding:3px; border-radius:8px; border:1px solid #DFD5C8;">
              <button type="button" id="btn-comic-mode-multi" class="btn-preset" style="padding:0.3rem 0.75rem; font-size:0.75rem; font-weight:700; border-radius:6px; background:#B33E2B; color:#FFFFFF; border:none; box-shadow:0 1px 4px rgba(198, 83, 62, 0.25); cursor:pointer;" onclick="setComicMode('multi')">Mode 4 Panel Komik</button>
              <button type="button" id="btn-comic-mode-full" class="btn-preset" style="padding:0.3rem 0.75rem; font-size:0.75rem; font-weight:700; border-radius:6px; background:transparent; color:#6E5D57; border:none; cursor:pointer;" onclick="setComicMode('full')">Komik 1 Halaman Penuh</button>
            </div>
          </div>
          <input type="hidden" name="comic_mode" id="edit-lesson-comic-mode" value="multi" />

          <!-- MODE 4 PANEL -->
          <div id="comic-mode-multi-wrap">
            <div class="comic-panels-grid">
              
              <!-- PANEL 1 -->
              <div style="background:#FFFFFF; border:1px solid #E8DDD3; border-radius:12px; padding:0.85rem; display:flex; flex-direction:column; gap:0.55rem; box-shadow:0 1px 3px rgba(45,37,32,0.03);">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-weight:700; font-size:0.82rem; color:#2B211E;">Panel 1: Bandara / Kedatangan</span>
                  <span id="p1-badge" style="font-size:0.7rem; font-weight:700; padding:2px 7px; border-radius:6px; background:#FAF4EE; color:#6E5D57; border:1px solid #E8DDD3;">Bawaan</span>
                </div>
                <div style="height:88px; border-radius:8px; overflow:hidden; background:#FAF4EE; border:1px dashed #DBC8B8; display:flex; align-items:center; justify-content:center;">
                  <img id="p1-preview-img" src="" alt="Panel 1" style="width:100%; height:100%; object-fit:cover; display:none;" />
                  <span id="p1-preview-none" style="font-size:0.74rem; color:#6E5D57; text-align:center; font-weight:600;">Ilustrasi Bawaan (Bandara)</span>
                </div>
                <div>
                  <label style="font-size:0.74rem; color:#6E5D57; font-weight:700; display:block; margin-bottom:3px;">Upload File Baru Panel 1:</label>
                  <input type="file" name="comic_file_panel1" id="p1-file-input" class="form-control" style="font-size:0.75rem; padding:0.35rem 0.55rem; min-height:34px; background:#FFFDFB; border:1px solid #E8DDD3; border-radius:8px; color:#2B211E;" accept="image/*" onchange="previewIndividualPanelFile(this, 1)" />
                </div>
                <label style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.74rem; color:#963121; font-weight:600; cursor:pointer;">
                  <input type="checkbox" name="reset_panel1" value="1" id="p1-reset-chk" onchange="handlePanelResetChange(1)" />
                  <span>Kembalikan ke ilustrasi bawaan</span>
                </label>
              </div>

              <!-- PANEL 2 -->
              <div style="background:#FFFFFF; border:1px solid #E8DDD3; border-radius:12px; padding:0.85rem; display:flex; flex-direction:column; gap:0.55rem; box-shadow:0 1px 3px rgba(45,37,32,0.03);">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-weight:700; font-size:0.82rem; color:#2B211E;">Panel 2: Kedai Ramen (ラーメン)</span>
                  <span id="p2-badge" style="font-size:0.7rem; font-weight:700; padding:2px 7px; border-radius:6px; background:#FAF4EE; color:#6E5D57; border:1px solid #E8DDD3;">Bawaan</span>
                </div>
                <div style="height:88px; border-radius:8px; overflow:hidden; background:#FAF4EE; border:1px dashed #DBC8B8; display:flex; align-items:center; justify-content:center;">
                  <img id="p2-preview-img" src="" alt="Panel 2" style="width:100%; height:100%; object-fit:cover; display:none;" />
                  <span id="p2-preview-none" style="font-size:0.74rem; color:#6E5D57; text-align:center; font-weight:600;">Ilustrasi Bawaan (Kedai Ramen)</span>
                </div>
                <div>
                  <label style="font-size:0.74rem; color:#6E5D57; font-weight:700; display:block; margin-bottom:3px;">Upload File Baru Panel 2:</label>
                  <input type="file" name="comic_file_panel2" id="p2-file-input" class="form-control" style="font-size:0.75rem; padding:0.35rem 0.55rem; min-height:34px; background:#FFFDFB; border:1px solid #E8DDD3; border-radius:8px; color:#2B211E;" accept="image/*" onchange="previewIndividualPanelFile(this, 2)" />
                </div>
                <label style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.74rem; color:#963121; font-weight:600; cursor:pointer;">
                  <input type="checkbox" name="reset_panel2" value="1" id="p2-reset-chk" onchange="handlePanelResetChange(2)" />
                  <span>Kembalikan ke ilustrasi bawaan</span>
                </label>
              </div>

              <!-- PANEL 3 -->
              <div style="background:#FFFFFF; border:1px solid #E8DDD3; border-radius:12px; padding:0.85rem; display:flex; flex-direction:column; gap:0.55rem; box-shadow:0 1px 3px rgba(45,37,32,0.03);">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-weight:700; font-size:0.82rem; color:#2B211E;">Panel 3: Stasiun Tokyo</span>
                  <span id="p3-badge" style="font-size:0.7rem; font-weight:700; padding:2px 7px; border-radius:6px; background:#FAF4EE; color:#6E5D57; border:1px solid #E8DDD3;">Bawaan</span>
                </div>
                <div style="height:88px; border-radius:8px; overflow:hidden; background:#FAF4EE; border:1px dashed #DBC8B8; display:flex; align-items:center; justify-content:center;">
                  <img id="p3-preview-img" src="" alt="Panel 3" style="width:100%; height:100%; object-fit:cover; display:none;" />
                  <span id="p3-preview-none" style="font-size:0.74rem; color:#6E5D57; text-align:center; font-weight:600;">Ilustrasi Bawaan (Stasiun Kereta)</span>
                </div>
                <div>
                  <label style="font-size:0.74rem; color:#6E5D57; font-weight:700; display:block; margin-bottom:3px;">Upload File Baru Panel 3:</label>
                  <input type="file" name="comic_file_panel3" id="p3-file-input" class="form-control" style="font-size:0.75rem; padding:0.35rem 0.55rem; min-height:34px; background:#FFFDFB; border:1px solid #E8DDD3; border-radius:8px; color:#2B211E;" accept="image/*" onchange="previewIndividualPanelFile(this, 3)" />
                </div>
                <label style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.74rem; color:#963121; font-weight:600; cursor:pointer;">
                  <input type="checkbox" name="reset_panel3" value="1" id="p3-reset-chk" onchange="handlePanelResetChange(3)" />
                  <span>Kembalikan ke ilustrasi bawaan</span>
                </label>
              </div>

              <!-- PANEL 4 -->
              <div style="background:#FFFFFF; border:1px solid #E8DDD3; border-radius:12px; padding:0.85rem; display:flex; flex-direction:column; gap:0.55rem; box-shadow:0 1px 3px rgba(45,37,32,0.03);">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-weight:700; font-size:0.82rem; color:#2B211E;">Panel 4: Kedai Sushi (すし)</span>
                  <span id="p4-badge" style="font-size:0.7rem; font-weight:700; padding:2px 7px; border-radius:6px; background:#FAF4EE; color:#6E5D57; border:1px solid #E8DDD3;">Bawaan</span>
                </div>
                <div style="height:88px; border-radius:8px; overflow:hidden; background:#FAF4EE; border:1px dashed #DBC8B8; display:flex; align-items:center; justify-content:center;">
                  <img id="p4-preview-img" src="" alt="Panel 4" style="width:100%; height:100%; object-fit:cover; display:none;" />
                  <span id="p4-preview-none" style="font-size:0.74rem; color:#6E5D57; text-align:center; font-weight:600;">Ilustrasi Bawaan (Kedai Sushi)</span>
                </div>
                <div>
                  <label style="font-size:0.74rem; color:#6E5D57; font-weight:700; display:block; margin-bottom:3px;">Upload File Baru Panel 4:</label>
                  <input type="file" name="comic_file_panel4" id="p4-file-input" class="form-control" style="font-size:0.75rem; padding:0.35rem 0.55rem; min-height:34px; background:#FFFDFB; border:1px solid #E8DDD3; border-radius:8px; color:#2B211E;" accept="image/*" onchange="previewIndividualPanelFile(this, 4)" />
                </div>
                <label style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.74rem; color:#963121; font-weight:600; cursor:pointer;">
                  <input type="checkbox" name="reset_panel4" value="1" id="p4-reset-chk" onchange="handlePanelResetChange(4)" />
                  <span>Kembalikan ke ilustrasi bawaan</span>
                </label>
              </div>

            </div>
          </div>

          <!-- MODE 1 HALAMAN PENUH -->
          <div id="comic-mode-full-wrap" style="display:none;">
            <div class="form-group">
              <label style="font-size:0.8rem; color:#6E5D57; font-weight:700;">Pilih Template Komik Cerita:</label>
              <select name="comic_template" id="edit-lesson-comic-template" class="form-control" onchange="handleFullTemplateChange()">
                <option value="">-- Tanpa Template (Upload Sendiri di Bawah) --</option>
                <option value="img/comic_ramen.svg">Kedai Ramen Katakana Tokyo (ラーメン)</option>
                <option value="img/comic_aisatsu.svg">Suasana Kelas Salam Aisatsu (おはようございます)</option>
                <option value="img/comic_station.svg">Papan Stasiun Kereta Tokyo (Tokyo Station)</option>
                <option value="img/comic_konbini.svg">Minimarket Konbini & Uang Yen (¥150)</option>
                <option value="img/comic_hotel.svg">Check-in Hotel / Ryokan (ホテル)</option>
                <option value="img/comic_directions.svg">Petunjuk Arah Wisata & Stasiun (まっすぐ)</option>
                <option value="img/comic_souvenir.svg">Toko Suvenir Asakusa (おみやげ)</option>
                <option value="img/comic_emergency.svg">Situasi Darurat & Bantuan (Toilet / Bantuan)</option>
              </select>
            </div>

            <div class="form-group" style="margin-bottom:0.8rem;">
              <label style="font-size:0.8rem; color:#6E5D57; font-weight:700;">Upload File Komik 1 Halaman Penuh (PNG, JPG, SVG, WebP):</label>
              <input type="file" name="comic_file_full" id="edit-lesson-comic-file-full" class="form-control" accept="image/*" onchange="previewFullComicFile(this)" />
            </div>

            <!-- Full Preview -->
            <div style="display:flex; align-items:center; gap:1rem; padding:0.75rem; background:#FFFFFF; border:1px solid #E8DDD3; border-radius:12px; box-shadow:0 1px 3px rgba(45,37,32,0.03);">
              <div style="width:100px; height:65px; border-radius:8px; overflow:hidden; background:#F1F5F9; border:1px solid #E2E8F0; flex-shrink:0; display:flex; align-items:center; justify-content:center;">
                <img id="full-preview-img" src="" alt="Preview Komik" style="width:100%; height:100%; object-fit:cover; display:none;" />
                <span id="full-preview-none" style="font-size:0.74rem; color:#6E5D57; text-align:center; font-weight:600;">Komik Bawaan</span>
              </div>
              <div style="flex:1;">
                <div id="full-preview-text" style="font-size:0.84rem; font-weight:700; color:#2B211E;">Ilustrasi Komik Bawaan</div>
                <label style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.78rem; color:#963121; font-weight:600; cursor:pointer; margin-top:0.35rem;">
                  <input type="checkbox" name="remove_comic_image" value="1" id="edit-lesson-remove-comic" onchange="handleRemoveAllComicCheckbox()" />
                  <span>Reset seluruh gambar komik ke bawaan sistem</span>
                </label>
              </div>
            </div>
          </div>

        </div>

        <!-- Audio Pelafalan Percakapan Komik -->
        <div style="background:#FAF4EE; border:1px solid #E8DDD3; border-radius:12px; padding:1.25rem; margin-bottom:1.25rem;">
          <label style="font-weight:700; color:#2B211E; display:block; margin-bottom:0.6rem; font-size:0.95rem;">
            Audio Pelafalan Percakapan Komik:
          </label>
          <div class="form-group">
            <label style="font-size:0.8rem; color:#6E5D57; font-weight:700;">Label / Judul Audio:</label>
            <input type="text" name="audio_label" id="edit-lesson-audio-label" class="form-control" placeholder="Contoh: Percakapan Kenji & Sensei Tanaka di Tokyo" />
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <label style="font-size:0.8rem; color:#6E5D57; font-weight:700;">Teks Dialog Jepang (Dibacakan Audio Player):</label>
            <textarea name="audio_text" id="edit-lesson-audio-text" class="form-control" rows="3" placeholder="Tuliskan teks kalimat/percakapan bahasa Jepang aslinya..."></textarea>
          </div>
        </div>

        <!-- Catatan Pembahasan Sensei Tanaka & Kiko -->
        <div style="background:#FDF9F5; border:1px solid #EDDEC8; border-radius:12px; padding:1.25rem; margin-bottom:1.25rem;">
          <label style="font-weight:700; color:#8C4728; display:flex; align-items:center; gap:0.5rem; margin-bottom:0.6rem; font-size:0.95rem;">
            <span>Catatan Pembahasan Sensei Tanaka &amp; Kiko (Langkah 1 &amp; Langkah 2):</span>
          </label>
          <textarea style="border:1px solid #EDDEC8; background:#FFFFFF; color:#2B211E;" name="mascot_tip" id="edit-lesson-mascot-tip" class="form-control" rows="3" placeholder="Tuliskan tips belajar, penjelasan tata bahasa, atau trik mengingat dari Sensei Tanaka..."></textarea>
        </div>

        <!-- Ringkasan Selesai Modul (Edit oleh Guru) -->
        <div style="background:#FDF9F5; border:1px solid #EDDEC8; border-radius:12px; padding:1.25rem; margin-bottom:1.25rem;">
          <label for="edit-lesson-completion-summary" style="font-weight:700; color:#8C4728; display:block; margin-bottom:0.4rem; font-size:0.95rem;">
            Ringkasan Selesai Modul (Tampil di Halaman Selesai Penutup Topik):
          </label>
          <p style="font-size:0.78rem; color:#5C524C; margin:0 0 0.6rem 0;">Kosongkan untuk memakai ringkasan otomatis dari daftar pelajaran pada topik ini.</p>
          <textarea style="border:1px solid #EDDEC8; background:#FFFFFF; color:#2B211E;" name="completion_summary" id="edit-lesson-completion-summary" class="form-control" rows="3" placeholder="Contoh: Kamu telah menguasai etika membungkuk (Ojigi), 3 aksara Jepang, dan salam harian dasar (Aisatsu)..."></textarea>
        </div>

        <div class="modal-btn-row">
          <button type="button" class="btn-cancel" onclick="closeModal('modal-edit-lesson')">Batal</button>
          <button type="submit" class="btn-guru-primary">Perbarui Modul &amp; Komik</button>
        </div>
      </form>
    </div>
  </div>

    <!-- ==============================================
       MODAL: TAMBAH SOAL QUEST BARU
       ============================================== -->
  <div class="guru-modal-backdrop" id="modal-add-quest">
    <div class="guru-modal-box" style="max-width:680px;">
      <div class="guru-modal-header">
        <h3>Buat Soal Quest Baru</h3>
        <button class="btn-close-modal" onclick="closeModal('modal-add-quest')">&times;</button>
      </div>
      <form action="{{ route('guru.quests.store') }}" method="POST" enctype="multipart/form-data">
        @csrf
        
        <!-- 1. Tautan Modul Pelajaran -->
        <div class="form-group">
          <label>Tautkan ke Modul Pelajaran:</label>
          <select name="lesson_id" class="form-control" required>
            @foreach($lessons as $les)
            <option value="{{ $les->id }}">{{ $les->title }} ({{ strtoupper($les->level->code ?? 'N5') }})</option>
            @endforeach
          </select>
        </div>

        <!-- 2. Pertanyaan Soal -->
        <div class="form-group">
          <label>Teks Pertanyaan Soal:</label>
          <textarea name="question" class="form-control" rows="3" placeholder="Tuliskan pertanyaan soal latihan..." required></textarea>
        </div>

        <!-- 3. Badge & Poin -->
        <div class="form-row-2col">
          <div class="form-group">
            <label>Badge Header:</label>
            <input type="text" name="badge_text" class="form-control" value="Tantangan Quest" />
          </div>
          <div class="form-group">
            <label>Bobot Nilai Soal:</label>
            <input type="number" name="points" class="form-control" value="25" />
          </div>
        </div>

        <!-- 4. Gambar Ilustrasi Soal -->
        <div style="background:#FAF4EE; padding:1.25rem; border-radius:12px; border:1px solid #E8DDD3; margin-bottom:1.25rem;">
          <label style="font-weight:700; color:#2B211E; display:block; margin-bottom:0.3rem;">
            Gambar Ilustrasi Soal (Opsional):
          </label>
          <p style="font-size:0.8rem; color:#64748B; margin:0 0 0.8rem;">Pilih template komik visual beresolusi tajam atau upload file gambar sendiri</p>

          <div class="form-group">
            <label style="font-size:0.8rem; color:#6E5D57; font-weight:700;">Pilih Template Ilustrasi Komik:</label>
            <select name="image_url" id="add-quest-image-url" class="form-control" onchange="handleImageTemplateChange('add')">
              <option value="">-- Tanpa Ilustrasi Gambar (Hanya Teks) --</option>
              <option value="img/comic_ramen.svg">Kedai Ramen Katakana (ラーメン)</option>
              <option value="img/comic_aisatsu.svg">Suasana Kelas Aisatsu (おはようございます)</option>
              <option value="img/comic_station.svg">Papan Stasiun Kereta Tokyo (Tokyo Station)</option>
              <option value="img/comic_konbini.svg">Minimarket Konbini & Uang Yen (¥150)</option>
              <option value="img/comic_hotel.svg">Check-in Hotel / Ryokan (ホテル)</option>
              <option value="img/comic_directions.svg">Petunjuk Arah Wisata & Stasiun (まっすぐ)</option>
              <option value="img/comic_souvenir.svg">Toko Suvenir Asakusa (おみやげ)</option>
              <option value="img/comic_emergency.svg">Situasi Darurat & Bantuan (Toilet / Bantuan)</option>
              <option value="__custom__">-- Masukkan Path / URL Gambar Kustom --</option>
            </select>
          </div>

          <div class="form-group" id="add-quest-custom-url-group" style="display:none;">
            <label style="font-size:0.8rem; color:#6E5D57; font-weight:700;">Path / URL Gambar Kustom:</label>
            <input type="text" id="add-quest-custom-url" class="form-control" placeholder="Contoh: img/comic_ramen.svg atau https://..." oninput="handleCustomUrlInput('add')" />
          </div>

          <div class="form-group" style="margin-bottom:0.8rem;">
            <label style="font-size:0.8rem; color:#6E5D57; font-weight:700;">Atau Upload File Gambar Baru (PNG, JPG, SVG, WebP):</label>
            <input type="file" name="image_file" class="form-control" accept="image/*" onchange="previewUploadedImage('add', this)" />
          </div>

          <!-- Live Preview -->
          <div id="add-quest-preview-wrap" style="display:flex; align-items:center; gap:1rem; padding:0.75rem; background:#FFFFFF; border:1px solid #E8DDD3; border-radius:12px; box-shadow:0 1px 3px rgba(45,37,32,0.03);">
            <div style="width:90px; height:60px; border-radius:8px; overflow:hidden; background:#F1F5F9; border:1px solid #E2E8F0; flex-shrink:0; display:flex; align-items:center; justify-content:center;">
              <img id="add-quest-preview-img" src="" alt="Preview Gambar" style="width:100%; height:100%; object-fit:cover; display:none;" />
              <span id="add-quest-preview-none" style="font-size:0.74rem; color:#6E5D57; text-align:center; font-weight:600;">Tanpa Gambar</span>
            </div>
            <div style="flex:1;">
              <div id="add-quest-preview-text" style="font-size:0.84rem; font-weight:700; color:#2B211E;">Tidak ada gambar dipilih</div>
            </div>
          </div>
        </div>

        <!-- 5. Semua Pilihan Jawaban (A, B, C, D) & Kunci Benar -->
        <div style="background:#FAF4EE; padding:1.25rem; border-radius:12px; border:1px solid #E8DDD3; margin-bottom:1.25rem;">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.8rem; flex-wrap:wrap; gap:0.5rem;">
            <label style="font-weight:700; color:#2B211E; margin:0;">
              Pilihan Jawaban (Pilih Radio Jawaban Benar):
            </label>
            <span style="font-size:0.78rem; background:#DCFCE7; color:#166534; font-weight:700; padding:0.2rem 0.6rem; border-radius:8px;">
              Tandai 1 radio button sebagai kunci benar
            </span>
          </div>

          <div style="display:flex; flex-direction:column; gap:0.75rem;">
            <!-- OPSI A -->
            <div class="opt-row-box is-correct" id="add-opt-box-a">
              <div class="opt-lead-wrap">
                <input type="radio" name="correct_opt" value="A" id="add-radio-opt-a" checked style="width:18px; height:18px; cursor:pointer;" onchange="highlightCorrectOption('add')" required />
                <span class="opt-letter">A.</span>
                <span class="correct-badge-pill" id="add-badge-correct-a">Kunci Benar</span>
              </div>
              <input type="text" name="opt_a" class="form-control opt-input-field" placeholder="Pilihan A..." required />
            </div>

            <!-- OPSI B -->
            <div class="opt-row-box" id="add-opt-box-b">
              <div class="opt-lead-wrap">
                <input type="radio" name="correct_opt" value="B" id="add-radio-opt-b" style="width:18px; height:18px; cursor:pointer;" onchange="highlightCorrectOption('add')" />
                <span class="opt-letter">B.</span>
                <span class="correct-badge-pill" id="add-badge-correct-b" style="display:none;">Kunci Benar</span>
              </div>
              <input type="text" name="opt_b" class="form-control opt-input-field" placeholder="Pilihan B..." required />
            </div>

            <!-- OPSI C -->
            <div class="opt-row-box" id="add-opt-box-c">
              <div class="opt-lead-wrap">
                <input type="radio" name="correct_opt" value="C" id="add-radio-opt-c" style="width:18px; height:18px; cursor:pointer;" onchange="highlightCorrectOption('add')" />
                <span class="opt-letter">C.</span>
                <span class="correct-badge-pill" id="add-badge-correct-c" style="display:none;">Kunci Benar</span>
              </div>
              <input type="text" name="opt_c" class="form-control opt-input-field" placeholder="Pilihan C..." required />
            </div>

            <!-- OPSI D -->
            <div class="opt-row-box" id="add-opt-box-d">
              <div class="opt-lead-wrap">
                <input type="radio" name="correct_opt" value="D" id="add-radio-opt-d" style="width:18px; height:18px; cursor:pointer;" onchange="highlightCorrectOption('add')" />
                <span class="opt-letter">D.</span>
                <span class="correct-badge-pill" id="add-badge-correct-d" style="display:none;">Kunci Benar</span>
              </div>
              <input type="text" name="opt_d" class="form-control opt-input-field" placeholder="Pilihan D..." required />
            </div>
          </div>
        </div>

        <!-- 6. Penjelasan Kunci Jawaban -->
        <div class="form-group" style="background:#FDF9F5; padding:1.25rem; border-radius:12px; border:1px solid #EDDEC8;">
          <label style="font-weight:700; color:#8C4728; display:block; margin-bottom:0.4rem; font-size:0.92rem;">
             Penjelasan Kunci Jawaban:
          </label>
          <p style="font-size:0.8rem; color:#3B82F6; margin:0 0 0.6rem;">Penjelasan ini akan muncul di layar siswa saat mereka menjawab soal untuk membantu pemahaman materi secara mendalam.</p>
          <textarea name="explanation" class="form-control" rows="3" placeholder="Jelaskan alasan jawaban benar agar siswa memahami konsepnya..."></textarea>
        </div>

        <!-- 7. Audio Percakapan Chokai (Opsional) -->
        <details style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:0.8rem 1rem; margin-bottom:1.2rem;">
          <summary style="font-weight:700; color:#475569; cursor:pointer; font-size:0.88rem;">
            Audio  Pengaturan Audio Chokai (Listening Dialogue - Opsional)
          </summary>
          <div style="margin-top:0.8rem; display:flex; flex-direction:column; gap:0.6rem;">
            <div class="form-group" style="margin:0;">
              <label style="font-size:0.8rem;">Label Audio:</label>
              <input type="text" name="audio_label" class="form-control" placeholder="Contoh: Percakapan di Kedai Ramen" />
            </div>
            <div class="form-group" style="margin:0;">
              <label style="font-size:0.8rem;">Teks Percakapan Audio (Jepang):</label>
              <textarea name="audio_text" class="form-control" rows="2" placeholder="Teks dialog Jepang yang akan dibacakan mesin suara TTS..."></textarea>
            </div>
          </div>
        </details>

        <div class="modal-btn-row">
          <button type="button" class="btn-cancel" onclick="closeModal('modal-add-quest')">Batal</button>
          <button type="submit" class="btn-guru-primary">Simpan Soal Baru</button>
        </div>
      </form>
    </div>
  </div>

  <!-- ==============================================
       MODAL: EDIT SOAL QUEST (LENGKAP SEMUA FITUR)
       ============================================== -->
  <div class="guru-modal-backdrop" id="modal-edit-quest">
    <div class="guru-modal-box" style="max-width:680px;">
      <div class="guru-modal-header">
        <h3 id="edit-quest-modal-title">Edit Soal Quest</h3>
        <button class="btn-close-modal" onclick="closeModal('modal-edit-quest')">&times;</button>
      </div>
      <form id="form-edit-quest" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')
        
        <!-- 1. Tautan Modul Pelajaran -->
        <div class="form-group">
          <label>Tautkan ke Modul Pelajaran:</label>
          <select name="lesson_id" id="edit-quest-lesson-id" class="form-control" required>
            @foreach($lessons as $les)
            <option value="{{ $les->id }}">{{ $les->title }} ({{ strtoupper($les->level->code ?? 'N5') }})</option>
            @endforeach
          </select>
        </div>

        <!-- 2. Pertanyaan Soal -->
        <div class="form-group">
          <label>Teks Pertanyaan Soal:</label>
          <textarea name="question" id="edit-quest-question" class="form-control" rows="3" placeholder="Tuliskan pertanyaan soal latihan..." required></textarea>
        </div>

        <!-- 3. Badge & Poin -->
        <div class="form-row-2col">
          <div class="form-group">
            <label>Badge Header:</label>
            <input type="text" name="badge_text" id="edit-quest-badge" class="form-control" placeholder="Contoh: Soal 1 • Identifikasi Bentuk" />
          </div>
          <div class="form-group">
            <label>Bobot Nilai Soal:</label>
            <input type="number" name="points" id="edit-quest-points" class="form-control" value="25" />
          </div>
        </div>

        <!-- 4. Gambar Ilustrasi Soal -->
        <div style="background:#FAF4EE; padding:1.25rem; border-radius:12px; border:1px solid #E8DDD3; margin-bottom:1.25rem;">
          <label style="font-weight:700; color:#2B211E; display:block; margin-bottom:0.3rem;">
            Gambar Ilustrasi Soal:
          </label>
          <p style="font-size:0.8rem; color:#64748B; margin:0 0 0.8rem;">Ganti dengan template komik visual, upload gambar baru, atau hapus gambar</p>

          <div class="form-group">
            <label style="font-size:0.8rem; color:#6E5D57; font-weight:700;">Pilih Template Ilustrasi Komik:</label>
            <select name="image_url" id="edit-quest-image-url" class="form-control" onchange="handleImageTemplateChange('edit')">
              <option value="">-- Tanpa Ilustrasi Gambar (Hanya Teks) --</option>
              <option value="img/comic_ramen.svg">Kedai Ramen Katakana (ラーメン)</option>
              <option value="img/comic_aisatsu.svg">Suasana Kelas Aisatsu (おはようございます)</option>
              <option value="img/comic_station.svg">Papan Stasiun Kereta Tokyo (Tokyo Station)</option>
              <option value="img/comic_konbini.svg">Minimarket Konbini & Uang Yen (¥150)</option>
              <option value="img/comic_hotel.svg">Check-in Hotel / Ryokan (ホテル)</option>
              <option value="img/comic_directions.svg">Petunjuk Arah Wisata & Stasiun (まっすぐ)</option>
              <option value="img/comic_souvenir.svg">Toko Suvenir Asakusa (おみやげ)</option>
              <option value="img/comic_emergency.svg">Situasi Darurat & Bantuan (Toilet / Bantuan)</option>
              <option value="__custom__">-- Masukkan Path / URL Gambar Kustom --</option>
            </select>
          </div>

          <div class="form-group" id="edit-quest-custom-url-group" style="display:none;">
            <label style="font-size:0.8rem; color:#6E5D57; font-weight:700;">Path / URL Gambar Kustom:</label>
            <input type="text" id="edit-quest-custom-url" class="form-control" placeholder="Contoh: img/comic_ramen.svg atau https://..." oninput="handleCustomUrlInput('edit')" />
          </div>

          <div class="form-group" style="margin-bottom:0.8rem;">
            <label style="font-size:0.8rem; color:#6E5D57; font-weight:700;">Atau Upload File Gambar Baru (PNG, JPG, SVG, WebP):</label>
            <input type="file" name="image_file" id="edit-quest-image-file" class="form-control" accept="image/*" onchange="previewUploadedImage('edit', this)" />
          </div>

          <!-- Live Preview & Checkbox Hapus -->
          <div id="edit-quest-preview-wrap" style="display:flex; align-items:center; gap:1rem; padding:0.75rem; background:#FFFFFF; border:1px solid #E8DDD3; border-radius:12px; box-shadow:0 1px 3px rgba(45,37,32,0.03);">
            <div style="width:90px; height:60px; border-radius:8px; overflow:hidden; background:#F1F5F9; border:1px solid #E2E8F0; flex-shrink:0; display:flex; align-items:center; justify-content:center;">
              <img id="edit-quest-preview-img" src="" alt="Preview Gambar" style="width:100%; height:100%; object-fit:cover; display:none;" />
              <span id="edit-quest-preview-none" style="font-size:0.74rem; color:#6E5D57; text-align:center; font-weight:600;">Tanpa Gambar</span>
            </div>
            <div style="flex:1;">
              <div id="edit-quest-preview-text" style="font-size:0.84rem; font-weight:700; color:#2B211E;">Tidak ada gambar terpasang</div>
              <label style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.78rem; color:#963121; font-weight:600; cursor:pointer; margin-top:0.35rem;">
                <input type="checkbox" name="remove_image" value="1" id="edit-quest-remove-image" onchange="handleRemoveImageCheckbox('edit')" />
                <span>Hapus gambar dari soal ini (jadikan teks saja)</span>
              </label>
            </div>
          </div>
        </div>

        <!-- 5. Semua Pilihan Jawaban (A, B, C, D) & Kunci Benar -->
        <div style="background:#FAF4EE; padding:1.25rem; border-radius:12px; border:1px solid #E8DDD3; margin-bottom:1.25rem;">
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:0.8rem; flex-wrap:wrap; gap:0.5rem;">
            <label style="font-weight:700; color:#2B211E; margin:0;">
              Semua Pilihan Jawaban &amp; Kunci Benar:
            </label>
            <span style="font-size:0.78rem; background:#DCFCE7; color:#166534; font-weight:700; padding:0.2rem 0.6rem; border-radius:8px;">
              Pilih radio button pada opsi yang benar
            </span>
          </div>

          <div style="display:flex; flex-direction:column; gap:0.75rem;">
            <!-- OPSI A -->
            <div class="opt-row-box" id="edit-opt-box-a">
              <div class="opt-lead-wrap">
                <input type="radio" name="correct_opt" value="A" id="edit-radio-opt-a" style="width:18px; height:18px; cursor:pointer;" onchange="highlightCorrectOption('edit')" required />
                <span class="opt-letter">A.</span>
                <span class="correct-badge-pill" id="edit-badge-correct-a" style="display:none;">Kunci Benar</span>
              </div>
              <input type="text" name="opt_a" id="edit-quest-opt-a" class="form-control opt-input-field" placeholder="Teks pilihan A..." required />
            </div>

            <!-- OPSI B -->
            <div class="opt-row-box" id="edit-opt-box-b">
              <div class="opt-lead-wrap">
                <input type="radio" name="correct_opt" value="B" id="edit-radio-opt-b" style="width:18px; height:18px; cursor:pointer;" onchange="highlightCorrectOption('edit')" />
                <span class="opt-letter">B.</span>
                <span class="correct-badge-pill" id="edit-badge-correct-b" style="display:none;">Kunci Benar</span>
              </div>
              <input type="text" name="opt_b" id="edit-quest-opt-b" class="form-control opt-input-field" placeholder="Teks pilihan B..." required />
            </div>

            <!-- OPSI C -->
            <div class="opt-row-box" id="edit-opt-box-c">
              <div class="opt-lead-wrap">
                <input type="radio" name="correct_opt" value="C" id="edit-radio-opt-c" style="width:18px; height:18px; cursor:pointer;" onchange="highlightCorrectOption('edit')" />
                <span class="opt-letter">C.</span>
                <span class="correct-badge-pill" id="edit-badge-correct-c" style="display:none;">Kunci Benar</span>
              </div>
              <input type="text" name="opt_c" id="edit-quest-opt-c" class="form-control opt-input-field" placeholder="Teks pilihan C..." required />
            </div>

            <!-- OPSI D -->
            <div class="opt-row-box" id="edit-opt-box-d">
              <div class="opt-lead-wrap">
                <input type="radio" name="correct_opt" value="D" id="edit-radio-opt-d" style="width:18px; height:18px; cursor:pointer;" onchange="highlightCorrectOption('edit')" />
                <span class="opt-letter">D.</span>
                <span class="correct-badge-pill" id="edit-badge-correct-d" style="display:none;">Kunci Benar</span>
              </div>
              <input type="text" name="opt_d" id="edit-quest-opt-d" class="form-control opt-input-field" placeholder="Teks pilihan D..." required />
            </div>
          </div>
        </div>

        <!-- 6. Penjelasan Kunci Jawaban -->
        <div class="form-group" style="background:#FDF9F5; padding:1.25rem; border-radius:12px; border:1px solid #EDDEC8;">
          <label style="font-weight:700; color:#8C4728; display:block; margin-bottom:0.4rem; font-size:0.92rem;">
             Penjelasan / Pembahasan Kunci Jawaban:
          </label>
          <p style="font-size:0.8rem; color:#3B82F6; margin:0 0 0.6rem;">Penjelasan ini akan muncul di layar siswa saat mereka menjawab kuis untuk membantu pemahaman materi secara mendalam.</p>
          <textarea name="explanation" id="edit-quest-explanation" class="form-control" rows="3" placeholder="Tuliskan alasan mengapa jawaban tersebut benar..."></textarea>
        </div>

        <!-- 7. Audio Percakapan Chokai (Opsional) -->
        <details style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:0.8rem 1rem; margin-bottom:1.2rem;">
          <summary style="font-weight:700; color:#475569; cursor:pointer; font-size:0.88rem;">
            Audio  Pengaturan Audio Chokai (Listening Dialogue - Opsional)
          </summary>
          <div style="margin-top:0.8rem; display:flex; flex-direction:column; gap:0.6rem;">
            <div class="form-group" style="margin:0;">
              <label style="font-size:0.8rem;">Label Audio:</label>
              <input type="text" name="audio_label" id="edit-quest-audio-label" class="form-control" placeholder="Contoh: Percakapan Rin & Sensei Tanaka" />
            </div>
            <div class="form-group" style="margin:0;">
              <label style="font-size:0.8rem;">Teks Percakapan Audio (Jepang):</label>
              <textarea name="audio_text" id="edit-quest-audio-text" class="form-control" rows="2" placeholder="Teks dialog Jepang yang akan dibacakan mesin suara TTS..."></textarea>
            </div>
          </div>
        </details>

        <div class="modal-btn-row">
          <button type="button" class="btn-cancel" onclick="closeModal('modal-edit-quest')">Batal</button>
          <button type="submit" class="btn-guru-primary">Simpan Perubahan Soal</button>
        </div>
      </form>
    </div>
  </div>
  <!-- ==============================================
       MODAL: TAMBAH SUB-MODE MINIGAME BARU
       ============================================== -->
  <div class="guru-modal-backdrop" id="modal-add-submode">
    <div class="guru-modal-box">
      <div class="guru-modal-header">
        <h3>Tambah Sub-Mode Game Baru</h3>
        <button type="button" class="btn-close-modal" onclick="closeModal('modal-add-submode')">&times;</button>
      </div>
      <form onsubmit="submitAddSubMode(event)">
        <div class="form-group">
          <label>Game Tujuan:</label>
          <input type="text" id="submode-target-game" class="form-control" readonly style="background:#F1F5F9; font-weight:700;" />
        </div>
        <div class="form-group">
          <label>ID Sub-Mode (Unik, huruf kecil tanpa spasi):</label>
          <input type="text" id="submode-id" class="form-control" placeholder="contoh: kanji-n5, kanji-n4, tema-hewan" required />
        </div>
        <div class="form-group">
          <label>Nama Tampilan Sub-Mode (Muncul di layar siswa):</label>
          <input type="text" id="submode-name" class="form-control" placeholder="contoh: Kosakata N5 Dasar" required />
        </div>
        <div class="modal-btn-row">
          <button type="button" class="btn-cancel" onclick="closeModal('modal-add-submode')">Batal</button>
          <button type="submit" class="btn-guru-primary">Tambahkan Sub-Mode</button>
        </div>
      </form>
    </div>
  </div>

  <!-- ==============================================
       MODAL: TAMBAH / EDIT SOAL MINIGAME
       ============================================== -->
  <div class="guru-modal-backdrop" id="modal-add-game-question">
    <div class="guru-modal-box">
      <div class="guru-modal-header">
        <h3 id="modal-game-q-title">Tambah Soal Kosakata Game (Database)</h3>
        <button type="button" class="btn-close-modal" onclick="closeModal('modal-add-game-question')">&times;</button>
      </div>
      <form onsubmit="submitAddGameQuestion(event)">
        <input type="hidden" id="game-q-edit-id" value="" />
        <div class="form-group">
          <label>Game Tujuan:</label>
          <select id="game-q-target" class="form-control" onchange="updateSubmodeDropdownForModal()">
            <option value="kana-blast">Kana Blast</option>
            <option value="sky-defense">Sky Atk Defense (Gerbang Desa)</option>
            <option value="flash-card">Flash Card</option>
            <option value="memory-match">Pasangkan Kata</option>
            <option value="speed-quiz">Speed Quiz</option>
            <option value="word-builder">Word Builder</option>
          </select>
        </div>
        <div class="form-group">
          <label>Sub-Mode / Kategori Soal:</label>
          <select id="game-q-submode" class="form-control" required>
            <!-- Populated dynamically -->
          </select>
        </div>
        <div class="form-group">
          <label>Kata / Aksara Bahasa Jepang:</label>
          <input type="text" id="game-q-char" class="form-control" placeholder="contoh: &#12363;&#12373; atau &#12397;&#12371; atau &#12497;&#12531;" required style="font-size:1.15rem; font-family:'Klee One', 'Shippori Mincho', sans-serif;" />
        </div>
        <div class="form-group">
          <label>Romaji / Cara Baca Latin:</label>
          <input type="text" id="game-q-romaji" class="form-control" placeholder="contoh: kasa atau neko atau pan atau hi" required />
        </div>
        <div class="form-group">
          <label>Arti Bahasa Indonesia:</label>
          <input type="text" id="game-q-mean" class="form-control" placeholder="contoh: Payung atau Kucing atau Roti atau Matahari" required />
        </div>
        <div class="modal-btn-row">
          <button type="button" class="btn-cancel" onclick="closeModal('modal-add-game-question')">Batal</button>
          <button type="submit" class="btn-guru-primary">Simpan ke Database</button>
        </div>
      </form>
    </div>
  </div>

  <!-- ==============================================
       MODAL: TAMBAH / EDIT AKUN SISWA
       ============================================== -->
  <div class="guru-modal-backdrop" id="modal-student-crud">
    <div class="guru-modal-box" style="max-width:520px;">
      <div class="guru-modal-header">
        <h3 id="modal-student-crud-title">Tambah Akun Siswa</h3>
        <button type="button" class="btn-close-modal" onclick="closeModal('modal-student-crud')">&times;</button>
      </div>

      <form id="form-student-crud" method="POST" action="{{ route('guru.students.store') }}" onsubmit="submitStudentCrudForm(event)">
        @csrf
        <input type="hidden" name="_method" id="student-crud-method" value="POST" />

        <div id="student-crud-error" style="display:none; background:#FAF1EE; border:1px solid #E5B8AE; color:#9A3F31; border-radius:10px; padding:0.65rem 0.85rem; font-size:0.82rem; font-weight:600; margin-bottom:0.9rem;" role="alert"></div>

        <div class="form-group">
          <label for="student-crud-name">Nama Lengkap Siswa:</label>
          <input type="text" name="name" id="student-crud-name" class="form-control" maxlength="100" required />
        </div>

        <div class="form-group">
          <label for="student-crud-email">Alamat Email:</label>
          <input type="email" name="email" id="student-crud-email" class="form-control" maxlength="255" required />
        </div>

        <div class="student-crud-row-2">
          <div class="form-group">
            <label for="student-crud-reg">NIS / NISN:</label>
            <input type="text" name="reg_no" id="student-crud-reg" class="form-control" maxlength="50" placeholder="contoh: 2026001234" />
          </div>
          <div class="form-group">
            <label for="student-crud-class">Kelas:</label>
            <select name="class_room" id="student-crud-class" class="form-control" required>
              <option value="Kelas 10">Kelas 10</option>
              <option value="Kelas 11">Kelas 11</option>
              <option value="Kelas 12">Kelas 12</option>
              <option value="Kelas 13">Kelas 13</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label for="student-crud-major">Jurusan / Konsentrasi Keahlian:</label>
          <select name="major" id="student-crud-major" class="form-control" required>
            @foreach(\App\Models\User::MAJOR_OPTIONS as $mCode => $mLabel)
            <option value="{{ $mCode }}">{{ $mLabel }}</option>
            @endforeach
          </select>
        </div>

        <div class="student-crud-row-2">
          <div class="form-group">
            <label for="student-crud-gender">Jenis Kelamin:</label>
            <select name="gender" id="student-crud-gender" class="form-control" required>
              <option value="Laki-laki (MALE)">Laki-laki (Siswa)</option>
              <option value="Perempuan (FEMALE)">Perempuan (Siswi)</option>
            </select>
          </div>
          <div class="form-group">
            <label for="student-crud-password" id="student-crud-pass-label">Kata Sandi:</label>
            <input type="password" name="password" id="student-crud-password" class="form-control" minlength="6" placeholder="Minimal 6 karakter" />
          </div>
        </div>

        <div class="modal-btn-row">
          <button type="button" class="btn-cancel" onclick="closeModal('modal-student-crud')">Batal</button>
          <button type="submit" class="btn-guru-primary" id="student-crud-submit-btn">Simpan Akun Siswa</button>
        </div>
      </form>
    </div>
  </div>

  <form id="form-delete-student" method="POST" style="display:none;">
    @csrf
    @method('DELETE')
  </form>

