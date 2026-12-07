  <script src="{{ asset('js/data.js') }}?v=20261126_v2"></script>
  <script src="{{ asset('js/app.js') }}?v=20261126_v2"></script>
  <script>
    // Global ESC & backdrop click handler for all modals to prevent freezing
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.guru-modal-backdrop.show, .guru-modal-backdrop.active').forEach(function(m) {
          m.classList.remove('show', 'active');
        });
      }
    });
    document.addEventListener('click', function(e) {
      if (e.target.classList.contains('guru-modal-backdrop')) {
        e.target.classList.remove('show', 'active');
      }
    });
  </script>
  <script>
    // Tab Switching
    function switchGuruTab(tabKey, targetBtn = null) {
      document.querySelectorAll('.guru-tab-btn').forEach(btn => btn.classList.remove('active'));
      document.querySelectorAll('.guru-tab-content').forEach(c => c.classList.remove('active'));

      if (targetBtn && targetBtn.classList) {
        targetBtn.classList.add('active');
      } else {
        const found = document.querySelector(`.guru-tab-btn[data-tab="${tabKey}"]`) || 
                      Array.from(document.querySelectorAll('.guru-tab-btn')).find(b => b.getAttribute('onclick') && b.getAttribute('onclick').includes(tabKey));
        if (found) found.classList.add('active');
      }

      const target = document.getElementById('guru-tab-' + tabKey);
      if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      if (tabKey === 'minigames') {
        renderAdminGameView();
      }
    }

    function setGuruAvatar(avatarPath) {
      const inputHidden = document.getElementById('guru-avatar-input');
      if (inputHidden) inputHidden.value = avatarPath;
      const preview = document.getElementById('guru-profile-avatar-preview');
      if (preview) preview.src = avatarPath;
    }

    function triggerGuruPhotoUpload() {
      const input = document.getElementById('guru-photo-input');
      if (input) input.click();
    }

    function handleGuruPhotoSelected(event) {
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
        const preview = document.getElementById('guru-profile-avatar-preview');
        if (preview) preview.src = dataUrl;
        const inputHidden = document.getElementById('guru-avatar-input');
        if (inputHidden) inputHidden.value = dataUrl;
        const badge = document.getElementById('guru-photo-type-badge');
        if (badge) {
          badge.textContent = 'Foto Identitas';
          badge.style.background = '#F0F6F2';
          badge.style.color = '#5A8F69';
          badge.style.borderColor = '#D4E5D9';
        }
      };
      reader.readAsDataURL(file);
    }

    function setGuruAnonymousPhoto() {
      const defaultAvatar = 'img/avatar_default.svg';
      const preview = document.getElementById('guru-profile-avatar-preview');
      if (preview) preview.src = '{{ asset("img/avatar_default.svg") }}';
      const inputHidden = document.getElementById('guru-avatar-input');
      if (inputHidden) inputHidden.value = defaultAvatar;
      const fileInput = document.getElementById('guru-photo-input');
      if (fileInput) fileInput.value = '';
      const badge = document.getElementById('guru-photo-type-badge');
      if (badge) {
        badge.textContent = 'Foto Anonim';
        badge.style.background = '#FAF8F5';
        badge.style.color = 'var(--guru-text-soft)';
        badge.style.borderColor = 'var(--guru-border)';
      }
    }

    // Modal Helpers
    function openModal(id) {
      document.getElementById(id).classList.add('show');
    }
    function closeModal(id) {
      document.getElementById(id).classList.remove('show');
    }

    function openAddLevelModal() {
      openModal('modal-add-level');
    }

    function openEditLevelModal(id, name, sub, color, isActive, order) {
      document.getElementById('form-edit-level').action = '/guru/levels/' + id;
      document.getElementById('edit-level-name').value = name;
      document.getElementById('edit-level-sub').value = sub;
      document.getElementById('edit-level-color').value = color;
      openModal('modal-edit-level');
    }

    // One-Click Preset Add (N3 / N2 / N1)
    async function addPresetLevel(code) {
      const token = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
      try {
        const res = await fetch('/guru/levels/preset', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': token,
            'Accept': 'application/json'
          },
          body: JSON.stringify({ preset: code })
        });
        const data = await res.json();
        if (data.success) {
          alert('' + data.message);
          window.location.reload();
        } else {
          alert(data.message || 'Gagal menambahkan level preset.');
        }
      } catch (err) {
        alert('Terjadi kesalahan koneksi.');
      }
    }

    async function deleteLevel(id, name) {
      if (!confirm('Hapus kotak level "' + name + '" beserta modul di dalamnya?')) return;
      const token = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
      try {
        const res = await fetch('/guru/levels/' + id, {
          method: 'DELETE',
          headers: {
            'X-CSRF-TOKEN': token,
            'Accept': 'application/json'
          }
        });
        const data = await res.json();
        if (data.success) {
          window.location.reload();
        }
      } catch (err) {
        alert('Gagal menghapus level.');
      }
    }

    const allLessonsData = @json($lessons);

    function openAddLessonModal() {
      openModal('modal-add-lesson');
    }

    function setComicMode(mode) {
      const modeMulti = document.getElementById('comic-mode-multi-wrap');
      const modeFull = document.getElementById('comic-mode-full-wrap');
      const btnMulti = document.getElementById('btn-comic-mode-multi');
      const btnFull = document.getElementById('btn-comic-mode-full');
      const modeInp = document.getElementById('edit-lesson-comic-mode');
      if (modeInp) modeInp.value = mode;

      if (mode === 'multi') {
        if (modeMulti) modeMulti.style.display = 'block';
        if (modeFull) modeFull.style.display = 'none';
        if (btnMulti) {
          btnMulti.style.background = '#B33E2B';
          btnMulti.style.color = '#FFFFFF';
          btnMulti.style.boxShadow = '0 1px 4px rgba(198, 83, 62, 0.25)';
        }
        if (btnFull) {
          btnFull.style.background = 'transparent';
          btnFull.style.color = '#6E5D57';
          btnFull.style.boxShadow = 'none';
        }
      } else {
        if (modeMulti) modeMulti.style.display = 'none';
        if (modeFull) modeFull.style.display = 'block';
        if (btnFull) {
          btnFull.style.background = '#B33E2B';
          btnFull.style.color = '#FFFFFF';
          btnFull.style.boxShadow = '0 1px 4px rgba(198, 83, 62, 0.25)';
        }
        if (btnMulti) {
          btnMulti.style.background = 'transparent';
          btnMulti.style.color = '#6E5D57';
          btnMulti.style.boxShadow = 'none';
        }
      }
    }

    function previewIndividualPanelFile(input, panelNum) {
      if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
          const img = document.getElementById(`p${panelNum}-preview-img`);
          const noneTxt = document.getElementById(`p${panelNum}-preview-none`);
          const badge = document.getElementById(`p${panelNum}-badge`);
          const resetChk = document.getElementById(`p${panelNum}-reset-chk`);
          if (resetChk) resetChk.checked = false;
          if (img) {
            img.src = e.target.result;
            img.style.display = 'block';
          }
          if (noneTxt) noneTxt.style.display = 'none';
          if (badge) {
            badge.textContent = 'File Baru Terpilih';
            badge.style.background = '#FDF5ED';
            badge.style.color = '#D99B26';
            badge.style.border = '1px solid #F2DEC8';
          }
        };
        reader.readAsDataURL(input.files[0]);
      }
    }

    function handlePanelResetChange(panelNum) {
      const resetChk = document.getElementById(`p${panelNum}-reset-chk`);
      const fileInp = document.getElementById(`p${panelNum}-file-input`);
      const img = document.getElementById(`p${panelNum}-preview-img`);
      const noneTxt = document.getElementById(`p${panelNum}-preview-none`);
      const badge = document.getElementById(`p${panelNum}-badge`);

      if (resetChk && resetChk.checked) {
        if (fileInp) fileInp.value = '';
        if (img) { img.src = ''; img.style.display = 'none'; }
        if (noneTxt) noneTxt.style.display = 'block';
        if (badge) {
          badge.textContent = 'Akan Direset Bawaan';
          badge.style.background = '#FDF2F0';
          badge.style.color = '#B33E2B';
          badge.style.border = '1px solid #F5D3CE';
        }
      } else {
        const lesId = window.currentEditingLessonId;
        const les = allLessonsData.find(item => item.id == lesId);
        populatePanelData(les);
      }
    }

    function previewFullComicFile(input) {
      if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
          const img = document.getElementById('full-preview-img');
          const noneTxt = document.getElementById('full-preview-none');
          const prevTxt = document.getElementById('full-preview-text');
          const remChk = document.getElementById('edit-lesson-remove-comic');
          if (remChk) remChk.checked = false;
          if (img) { img.src = e.target.result; img.style.display = 'block'; }
          if (noneTxt) noneTxt.style.display = 'none';
          if (prevTxt) prevTxt.textContent = 'File baru: ' + input.files[0].name;
        };
        reader.readAsDataURL(input.files[0]);
      }
    }

    function handleFullTemplateChange() {
      const sel = document.getElementById('edit-lesson-comic-template');
      const img = document.getElementById('full-preview-img');
      const noneTxt = document.getElementById('full-preview-none');
      const prevTxt = document.getElementById('full-preview-text');
      const val = sel.value;
      if (val) {
        const src = (val.startsWith('http') || val.startsWith('/')) ? val : ('/' + val);
        if (img) { img.src = src; img.style.display = 'block'; }
        if (noneTxt) noneTxt.style.display = 'none';
        if (prevTxt) prevTxt.textContent = 'Template: ' + val;
      } else {
        if (img) { img.src = ''; img.style.display = 'none'; }
        if (noneTxt) noneTxt.style.display = 'block';
        if (prevTxt) prevTxt.textContent = 'Komik Bawaan Default';
      }
    }

    function handleRemoveAllComicCheckbox() {
      const remChk = document.getElementById('edit-lesson-remove-comic');
      const fullFile = document.getElementById('edit-lesson-comic-file-full');
      const tmplSel = document.getElementById('edit-lesson-comic-template');
      const img = document.getElementById('full-preview-img');
      const noneTxt = document.getElementById('full-preview-none');
      const prevTxt = document.getElementById('full-preview-text');
      if (remChk && remChk.checked) {
        if (fullFile) fullFile.value = '';
        if (tmplSel) tmplSel.value = '';
        if (img) { img.src = ''; img.style.display = 'none'; }
        if (noneTxt) noneTxt.style.display = 'block';
        if (prevTxt) prevTxt.textContent = 'Seluruh gambar akan direset ke bawaan';
      }
    }

    function populatePanelData(les) {
      if (!les) return;
      let pObj = {};
      let isFull = false;

      if (les.comic_image) {
        try {
          const parsed = JSON.parse(les.comic_image);
          if (parsed && typeof parsed === 'object') {
            pObj = parsed;
            if (pObj.full) isFull = true;
          }
        } catch(e) {
          if (les.id === 1) {
            pObj.panel1 = les.comic_image;
          } else {
            isFull = true;
            pObj.full = les.comic_image;
          }
        }
      }

      setComicMode(isFull ? 'full' : 'multi');

      const panelDefs = [
        { num: 1, name: 'Bandara / Kedatangan Tokyo', defSvg: '' },
        { num: 2, name: 'Kedai Ramen (ラーメン)', defSvg: '/img/comic_ramen.svg' },
        { num: 3, name: 'Stasiun Kereta Tokyo', defSvg: '/img/comic_station.svg' },
        { num: 4, name: 'Kedai Sushi (すし)', defSvg: '' }
      ];

      panelDefs.forEach(p => {
        const imgEl = document.getElementById(`p${p.num}-preview-img`);
        const noneEl = document.getElementById(`p${p.num}-preview-none`);
        const badgeEl = document.getElementById(`p${p.num}-badge`);
        const fileEl = document.getElementById(`p${p.num}-file-input`);
        const resetEl = document.getElementById(`p${p.num}-reset-chk`);

        if (fileEl) fileEl.value = '';
        if (resetEl) resetEl.checked = false;

        const currentVal = pObj[`panel${p.num}`];
        if (currentVal && typeof currentVal === 'string' && !currentVal.startsWith('{')) {
          const src = (currentVal.startsWith('http') || currentVal.startsWith('/') || currentVal.startsWith('data:')) ? currentVal : ('/' + currentVal);
          if (imgEl) { imgEl.src = src; imgEl.style.display = 'block'; }
          if (noneEl) noneEl.style.display = 'none';
          if (badgeEl) {
            badgeEl.textContent = 'Kustom';
            badgeEl.style.background = '#DCFCE7';
            badgeEl.style.color = '#15803D';
          }
        } else {
          if (p.defSvg) {
            if (imgEl) { imgEl.src = p.defSvg; imgEl.style.display = 'block'; }
            if (noneEl) noneEl.style.display = 'none';
          } else {
            if (imgEl) { imgEl.src = ''; imgEl.style.display = 'none'; }
            if (noneEl) noneEl.style.display = 'block';
          }
          if (badgeEl) {
            badgeEl.textContent = 'Bawaan';
            badgeEl.style.background = '#FAF4EE';
            badgeEl.style.color = '#6E5D57';
            badgeEl.style.border = '1px solid #E8DDD3';
          }
        }
      });

      // Full strip preview
      const fullImg = document.getElementById('full-preview-img');
      const fullNone = document.getElementById('full-preview-none');
      const fullTxt = document.getElementById('full-preview-text');
      const tmplSel = document.getElementById('edit-lesson-comic-template');
      const fullFile = document.getElementById('edit-lesson-comic-file-full');
      const fullRem = document.getElementById('edit-lesson-remove-comic');
      if (fullFile) fullFile.value = '';
      if (fullRem) fullRem.checked = false;

      if (isFull && pObj.full) {
        const src = (pObj.full.startsWith('http') || pObj.full.startsWith('/')) ? pObj.full : ('/' + pObj.full);
        if (fullImg) { fullImg.src = src; fullImg.style.display = 'block'; }
        if (fullNone) fullNone.style.display = 'none';
        if (fullTxt) fullTxt.textContent = 'Komik 1 Lembar: ' + pObj.full;
        if (tmplSel) tmplSel.value = pObj.full;
      } else {
        if (fullImg) { fullImg.src = ''; fullImg.style.display = 'none'; }
        if (fullNone) fullNone.style.display = 'block';
        if (fullTxt) fullTxt.textContent = 'Komik Bawaan Default';
        if (tmplSel) tmplSel.value = '';
      }
    }

    function openEditLessonModal(id) {
      const les = allLessonsData.find(item => item.id == id);
      if (!les) {
        alert('Data modul materi #' + id + ' tidak ditemukan.');
        return;
      }

      window.currentEditingLessonId = les.id;
      document.getElementById('form-edit-lesson').action = '/guru/lessons/' + les.id;
      document.getElementById('edit-lesson-modal-title').textContent = 'Edit Modul: ' + les.title;
      document.getElementById('edit-lesson-title').value = les.title || '';
      document.getElementById('edit-lesson-subtitle').value = les.subtitle || '';
      document.getElementById('edit-lesson-badge').value = les.badge || '';
      document.getElementById('edit-lesson-minutes').value = les.est_minutes || 15;

      populatePanelData(les);

      // Audio & Mascot Tip
      const audLabel = document.getElementById('edit-lesson-audio-label');
      const audText = document.getElementById('edit-lesson-audio-text');
      const tipText = document.getElementById('edit-lesson-mascot-tip');
      const compText = document.getElementById('edit-lesson-completion-summary');

      if (audLabel) audLabel.value = les.audio_label || '';
      if (audText) audText.value = les.audio_text || '';
      if (tipText) tipText.value = les.mascot_tip || '';
      if (compText) compText.value = les.completion_summary || '';

      openModal('modal-edit-lesson');
    }

    async function deleteLesson(id, title) {
      if (!confirm('Hapus modul materi "' + title + '"?')) return;
      const token = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
      try {
        const res = await fetch('/guru/lessons/' + id, {
          method: 'DELETE',
          headers: {
            'X-CSRF-TOKEN': token,
            'Accept': 'application/json'
          }
        });
        const data = await res.json();
        if (data.success) {
          window.location.reload();
        }
      } catch (err) {
        alert('Gagal menghapus modul.');
      }
    }

    // ==========================================
    // BANK SOAL QUEST LOGIC (EDIT, TAMBAH, PREVIEW)
    // ==========================================
    const allQuestsData = @json($quests);

    function openAddQuestModal() {
      document.getElementById('add-quest-image-url').value = '';
      handleImageTemplateChange('add');
      highlightCorrectOption('add');
      openModal('modal-add-quest');
    }

    function openEditQuestModal(id) {
      const q = allQuestsData.find(item => item.id === id);
      if (!q) {
        alert('Data soal #' + id + ' tidak ditemukan.');
        return;
      }

      document.getElementById('edit-quest-modal-title').textContent = 'Edit Soal Quest #' + q.id + ' (Pelajaran ' + q.lesson_id + ')';
      document.getElementById('form-edit-quest').action = '/guru/quests/' + q.id;

      // Fill basic fields
      document.getElementById('edit-quest-lesson-id').value = q.lesson_id;
      document.getElementById('edit-quest-question').value = q.question || '';
      document.getElementById('edit-quest-badge').value = q.badge_text || '';
      document.getElementById('edit-quest-points').value = q.points || 25;
      document.getElementById('edit-quest-explanation').value = q.explanation || '';
      document.getElementById('edit-quest-audio-text').value = q.audio_text || '';
      document.getElementById('edit-quest-audio-label').value = q.audio_label || '';

      // Uncheck remove image
      const removeImgCheckbox = document.getElementById('edit-quest-remove-image');
      if (removeImgCheckbox) removeImgCheckbox.checked = false;

      // Handle Image
      const imgSelect = document.getElementById('edit-quest-image-url');
      const customUrlGroup = document.getElementById('edit-quest-custom-url-group');
      const customUrlInput = document.getElementById('edit-quest-custom-url');
      
      const standardComics = [
        'img/comic_ramen.svg',
        'img/comic_aisatsu.svg',
        'img/comic_station.svg',
        'img/comic_konbini.svg',
        'img/comic_hotel.svg',
        'img/comic_directions.svg',
        'img/comic_souvenir.svg',
        'img/comic_emergency.svg'
      ];

      if (!q.image_url) {
        imgSelect.value = '';
        customUrlGroup.style.display = 'none';
        customUrlInput.value = '';
      } else if (standardComics.includes(q.image_url)) {
        imgSelect.value = q.image_url;
        customUrlGroup.style.display = 'none';
        customUrlInput.value = '';
      } else {
        imgSelect.value = '__custom__';
        customUrlGroup.style.display = 'block';
        customUrlInput.value = q.image_url;
      }
      updatePreviewDisplay('edit', q.image_url);

      // Handle Options & Correct Answer
      const opts = q.options || [];
      const optA = opts[0] ? opts[0].text : '';
      const optB = opts[1] ? opts[1].text : '';
      const optC = opts[2] ? opts[2].text : '';
      const optD = opts[3] ? opts[3].text : '';

      document.getElementById('edit-quest-opt-a').value = optA;
      document.getElementById('edit-quest-opt-b').value = optB;
      document.getElementById('edit-quest-opt-c').value = optC;
      document.getElementById('edit-quest-opt-d').value = optD;

      // Detect correct option
      let correctKey = 'A';
      if (opts[0] && opts[0].isCorrect) correctKey = 'A';
      else if (opts[1] && opts[1].isCorrect) correctKey = 'B';
      else if (opts[2] && opts[2].isCorrect) correctKey = 'C';
      else if (opts[3] && opts[3].isCorrect) correctKey = 'D';

      const radio = document.getElementById('edit-radio-opt-' + correctKey.toLowerCase());
      if (radio) radio.checked = true;
      highlightCorrectOption('edit');

      openModal('modal-edit-quest');
    }

    // Highlight radio button selection
    function highlightCorrectOption(type) {
      const keys = ['a', 'b', 'c', 'd'];
      keys.forEach(k => {
        const radio = document.getElementById(type + '-radio-opt-' + k);
        const box = document.getElementById(type + '-opt-box-' + k);
        const badge = document.getElementById(type + '-badge-correct-' + k);
        if (radio && radio.checked) {
          if (box) {
            box.classList.add('is-correct');
            box.style.background = '';
            box.style.borderColor = '';
          }
          if (badge) badge.style.display = 'inline-block';
        } else {
          if (box) {
            box.classList.remove('is-correct');
            box.style.background = '';
            box.style.borderColor = '';
          }
          if (badge) badge.style.display = 'none';
        }
      });
    }

    // Image Template Change Handler
    function handleImageTemplateChange(type) {
      const select = document.getElementById(type + '-quest-image-url');
      const customGroup = document.getElementById(type + '-quest-custom-url-group');
      const customInput = document.getElementById(type + '-quest-custom-url');
      const val = select.value;

      if (val === '__custom__') {
        customGroup.style.display = 'block';
        updatePreviewDisplay(type, customInput.value);
      } else {
        customGroup.style.display = 'none';
        updatePreviewDisplay(type, val);
      }
    }

    function handleCustomUrlInput(type) {
      const customInput = document.getElementById(type + '-quest-custom-url');
      const select = document.getElementById(type + '-quest-image-url');
      if (select.value === '__custom__') {
        updatePreviewDisplay(type, customInput.value);
      }
    }

    function previewUploadedImage(type, input) {
      if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
          updatePreviewDisplay(type, e.target.result, file.name);
        };
        reader.readAsDataURL(file);
      }
    }

    function handleRemoveImageCheckbox(type) {
      const cb = document.getElementById(type + '-quest-remove-image');
      if (cb && cb.checked) {
        updatePreviewDisplay(type, null);
      } else {
        handleImageTemplateChange(type);
      }
    }

    function updatePreviewDisplay(type, src, customLabel) {
      const img = document.getElementById(type + '-quest-preview-img');
      const noneSpan = document.getElementById(type + '-quest-preview-none');
      const text = document.getElementById(type + '-quest-preview-text');

      if (src && src.trim() !== '') {
        img.src = src.startsWith('data:') || src.startsWith('http') || src.startsWith('/') ? src : ('/' + src);
        img.style.display = 'block';
        noneSpan.style.display = 'none';
        text.textContent = customLabel ? ('File baru: ' + customLabel) : ('Gambar aktif: ' + src.split('/').pop());
        text.style.color = '#1D4ED8';
      } else {
        img.src = '';
        img.style.display = 'none';
        noneSpan.style.display = 'block';
        text.textContent = 'Tidak ada gambar terpasang (Hanya teks)';
        text.style.color = '#64748B';
      }
    }

    // Switch Sub-Tab di Pantauan Siswa (Assessments vs Students)
    function switchStudentSubTab(tab) {
      const btnAss = document.getElementById('btn-subnav-assessments');
      const btnStd = document.getElementById('btn-subnav-students');
      const panelAss = document.getElementById('subpanel-assessments');
      const panelStd = document.getElementById('subpanel-students');

      if (tab === 'assessments') {
        if (btnAss) btnAss.classList.add('is-active');
        if (btnStd) btnStd.classList.remove('is-active');
        if (panelAss) panelAss.style.display = 'block';
        if (panelStd) panelStd.style.display = 'none';
      } else {
        if (btnStd) btnStd.classList.add('is-active');
        if (btnAss) btnAss.classList.remove('is-active');
        if (panelAss) panelAss.style.display = 'none';
        if (panelStd) panelStd.style.display = 'block';
      }
    }

    // Filter & Sort Tabel Penilaian Latihan Siswa (Benar, Salah & Nilai)
    function filterAssessmentsTable() {
      const kw = (document.getElementById('search-assessment-input')?.value || '').trim().toLowerCase();
      const studentFilter = document.getElementById('filter-assessment-student')?.value || 'all';
      const gradeFilter = document.getElementById('filter-assessment-grade')?.value || 'all';
      const sortMode = document.getElementById('sort-assessment-select')?.value || 'newest';
      const rows = Array.from(document.querySelectorAll('.assessment-table-row'));
      const tbody = document.getElementById('assessments-table-body');
      const countEl = document.getElementById('assessment-count-display');

      let visibleCount = 0;
      rows.forEach(row => {
        const studentId = row.getAttribute('data-student-id') || '';
        const name = row.getAttribute('data-name') || '';
        const title = row.getAttribute('data-title') || '';
        const grade = row.getAttribute('data-grade') || '';

        let matchKw = !kw || name.includes(kw) || title.includes(kw);
        let matchStudent = (studentFilter === 'all') || (studentId === String(studentFilter));
        let matchGrade = (gradeFilter === 'all') || (grade === gradeFilter);

        if (matchKw && matchStudent && matchGrade) {
          row.style.display = '';
          visibleCount++;
        } else {
          row.style.display = 'none';
        }
      });

      // Sort rows
      rows.sort((a, b) => {
        const idA = parseInt(a.getAttribute('data-id') || '0', 10);
        const idB = parseInt(b.getAttribute('data-id') || '0', 10);
        const scoreA = parseInt(a.getAttribute('data-score') || '0', 10);
        const scoreB = parseInt(b.getAttribute('data-score') || '0', 10);
        const correctA = parseInt(a.getAttribute('data-correct') || '0', 10);
        const correctB = parseInt(b.getAttribute('data-correct') || '0', 10);

        if (sortMode === 'score-desc') return scoreB - scoreA;
        if (sortMode === 'score-asc') return scoreA - scoreB;
        if (sortMode === 'correct-desc') return correctB - correctA;
        return idB - idA; // newest
      });

      if (tbody) {
        rows.forEach(row => tbody.appendChild(row));
      }
      if (countEl) countEl.textContent = visibleCount;
    }

    function normalizeStudentClass(raw) {
      const val = String(raw || '').trim();
      if (/13|xiii/i.test(val)) return 'Kelas 13';
      if (/12|xii/i.test(val)) return 'Kelas 12';
      if (/11|xi/i.test(val)) return 'Kelas 11';
      return 'Kelas 10';
    }

    function normalizeStudentMajor(rawMajor, rawClass) {
      const m = String(rawMajor || '').trim().toUpperCase();
      const valid = ['RPL', 'TKJ', 'SIJA', 'DKV', 'TP', 'TFLM', 'TKR', 'TOI', 'DPIB', 'TKP'];
      if (valid.includes(m)) return m;
      const c = String(rawClass || '').toUpperCase();
      for (const code of valid) {
        if (c.includes(code)) return code;
      }
      return 'RPL';
    }

    // Filter & Sort Students Table
    function filterStudentsTable() {
      const kw = (document.getElementById('search-student-input')?.value || '').trim().toLowerCase();
      const classFilter = document.getElementById('filter-student-class')?.value || 'all';
      const majorFilter = document.getElementById('filter-student-major')?.value || 'all';
      const sortMode = document.getElementById('sort-student-select')?.value || 'class-major';
      const rows = Array.from(document.querySelectorAll('.student-table-row'));
      const tbody = document.getElementById('students-table-body');
      const countEl = document.getElementById('student-count-display');

      let visibleCount = 0;
      rows.forEach(row => {
        const name = row.getAttribute('data-name') || '';
        const email = row.getAttribute('data-email') || '';
        const reg = row.getAttribute('data-reg') || '';
        const rawCls = row.getAttribute('data-class') || '';
        const normCls = normalizeStudentClass(rawCls);
        const major = row.getAttribute('data-major') || '';

        const matchKw = !kw || name.includes(kw) || email.includes(kw) || reg.includes(kw);
        const matchClass = (classFilter === 'all') || (rawCls === classFilter) || (normCls === classFilter);
        const matchMajor = (majorFilter === 'all') || (major === majorFilter);

        if (matchKw && matchClass && matchMajor) {
          row.style.display = '';
          visibleCount++;
        } else {
          row.style.display = 'none';
        }
      });

      const classOrder = { 'Kelas 10': 10, 'Kelas 11': 11, 'Kelas 12': 12, 'Kelas 13': 13 };
      rows.sort((a, b) => {
        const nameA = a.getAttribute('data-name') || '';
        const nameB = b.getAttribute('data-name') || '';
        const clsA = normalizeStudentClass(a.getAttribute('data-class') || '');
        const clsB = normalizeStudentClass(b.getAttribute('data-class') || '');
        const majA = a.getAttribute('data-major') || '';
        const majB = b.getAttribute('data-major') || '';
        const assA = parseInt(a.getAttribute('data-assessments') || '0', 10);
        const assB = parseInt(b.getAttribute('data-assessments') || '0', 10);
        const lessonsA = parseInt(a.getAttribute('data-lessons') || '0', 10);
        const lessonsB = parseInt(b.getAttribute('data-lessons') || '0', 10);

        if (sortMode === 'class-major') {
          const cDiff = (classOrder[clsA] || 99) - (classOrder[clsB] || 99);
          if (cDiff !== 0) return cDiff;
          const mDiff = majA.localeCompare(majB);
          if (mDiff !== 0) return mDiff;
          return nameA.localeCompare(nameB);
        }
        if (sortMode === 'name-asc') return nameA.localeCompare(nameB);
        if (sortMode === 'name-desc') return nameB.localeCompare(nameA);
        if (sortMode === 'assessments-desc') return assB - assA;
        if (sortMode === 'lessons-desc') return lessonsB - lessonsA;
        return 0;
      });

      if (tbody) {
        let num = 1;
        rows.forEach(row => {
          tbody.appendChild(row);
          if (row.style.display !== 'none') {
            const numCell = row.querySelector('.student-row-num strong');
            if (numCell) numCell.textContent = '#' + (num++);
          }
        });
      }
      if (countEl) countEl.textContent = visibleCount;
    }

    function openAddStudentModal() {
      const form = document.getElementById('form-student-crud');
      const title = document.getElementById('modal-student-crud-title');
      const methodEl = document.getElementById('student-crud-method');
      const passEl = document.getElementById('student-crud-password');
      const passLabel = document.getElementById('student-crud-pass-label');
      const errEl = document.getElementById('student-crud-error');
      if (!form) return;

      if (errEl) { errEl.textContent = ''; errEl.style.display = 'none'; }
      form.action = "{{ route('guru.students.store') }}";
      if (methodEl) methodEl.value = 'POST';
      if (title) title.textContent = 'Tambah Akun Siswa';
      document.getElementById('student-crud-name').value = '';
      document.getElementById('student-crud-email').value = '';
      document.getElementById('student-crud-reg').value = '';
      document.getElementById('student-crud-class').value = 'Kelas 10';
      document.getElementById('student-crud-major').value = 'RPL';
      document.getElementById('student-crud-gender').value = 'Laki-laki (MALE)';
      if (passEl) {
        passEl.value = '';
        passEl.required = true;
        passEl.placeholder = 'Minimal 6 karakter';
      }
      if (passLabel) passLabel.textContent = 'Kata Sandi:';
      openModal('modal-student-crud');
    }

    function openEditStudentModal(btn) {
      const id = btn.getAttribute('data-id');
      const form = document.getElementById('form-student-crud');
      const title = document.getElementById('modal-student-crud-title');
      const methodEl = document.getElementById('student-crud-method');
      const passEl = document.getElementById('student-crud-password');
      const passLabel = document.getElementById('student-crud-pass-label');
      const errEl = document.getElementById('student-crud-error');
      if (!form || !id) return;

      if (errEl) { errEl.textContent = ''; errEl.style.display = 'none'; }
      const rawClass = btn.getAttribute('data-class') || '';
      const rawMajor = btn.getAttribute('data-major') || '';
      const rawGender = btn.getAttribute('data-gender') || '';

      form.action = "{{ url('/guru/students') }}/" + id;
      if (methodEl) methodEl.value = 'PUT';
      if (title) title.textContent = 'Edit Biodata Siswa';
      document.getElementById('student-crud-name').value = btn.getAttribute('data-name') || '';
      document.getElementById('student-crud-email').value = btn.getAttribute('data-email') || '';
      document.getElementById('student-crud-reg').value = btn.getAttribute('data-reg') || '';
      document.getElementById('student-crud-class').value = normalizeStudentClass(rawClass);
      document.getElementById('student-crud-major').value = normalizeStudentMajor(rawMajor, rawClass);
      document.getElementById('student-crud-gender').value = rawGender.toLowerCase().includes('female') || rawGender.toLowerCase().includes('perempuan')
        ? 'Perempuan (FEMALE)'
        : 'Laki-laki (MALE)';
      if (passEl) {
        passEl.value = '';
        passEl.required = false;
        passEl.placeholder = 'Kosongkan jika tidak diubah';
      }
      if (passLabel) passLabel.textContent = 'Kata Sandi Baru (Opsional):';
      openModal('modal-student-crud');
    }

    async function submitStudentCrudForm(e) {
      e.preventDefault();
      const form = document.getElementById('form-student-crud');
      const errEl = document.getElementById('student-crud-error');
      const submitBtn = document.getElementById('student-crud-submit-btn');
      if (!form) return;
      if (errEl) { errEl.textContent = ''; errEl.style.display = 'none'; }

      const prevText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Menyimpan...';
      }
      try {
        const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';
        const res = await fetch(form.action, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {})
          },
          body: new FormData(form)
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          const msg = data.message || (data.errors ? Object.values(data.errors).flat().join(', ') : 'Gagal menyimpan data siswa.');
          if (errEl) {
            errEl.textContent = msg;
            errEl.style.display = 'block';
          }
          return;
        }
        window.location.reload();
      } catch (err) {
        form.submit();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = prevText;
        }
      }
    }

    function deleteStudent(id, name) {
      if (!confirm('Hapus akun siswa "' + name + '"? Data latihan siswa ini juga akan dihapus.')) return;
      const form = document.getElementById('form-delete-student');
      if (!form) return;
      form.action = "{{ url('/guru/students') }}/" + id;
      form.submit();
    }

    // Filter & Sort Lessons Table
    function filterLessonsTable() {
      const kw = (document.getElementById('search-lesson-input')?.value || '').trim().toLowerCase();
      const levelFilter = document.getElementById('filter-lesson-level')?.value || 'all';
      const sortMode = document.getElementById('sort-lesson-select')?.value || 'order-asc';
      const rows = Array.from(document.querySelectorAll('.lesson-table-row'));
      const tbody = document.getElementById('lessons-table-body');
      const countEl = document.getElementById('lesson-count-display');

      let visibleCount = 0;
      rows.forEach(row => {
        const title = row.getAttribute('data-title') || '';
        const sub = row.getAttribute('data-sub') || '';
        const num = row.getAttribute('data-num') || '';
        const level = row.getAttribute('data-level') || '';

        let matchKw = !kw || title.includes(kw) || sub.includes(kw) || ('modul ' + num).includes(kw);
        let matchLevel = (levelFilter === 'all') || (level === levelFilter);

        if (matchKw && matchLevel) {
          row.style.display = '';
          visibleCount++;
        } else {
          row.style.display = 'none';
        }
      });

      // Sort rows
      rows.sort((a, b) => {
        const numA = parseInt(a.getAttribute('data-num') || '0', 10);
        const numB = parseInt(b.getAttribute('data-num') || '0', 10);
        const titleA = a.getAttribute('data-title') || '';
        const titleB = b.getAttribute('data-title') || '';
        const estA = parseInt(a.getAttribute('data-est') || '0', 10);
        const estB = parseInt(b.getAttribute('data-est') || '0', 10);
        const questsA = parseInt(a.getAttribute('data-quests') || '0', 10);
        const questsB = parseInt(b.getAttribute('data-quests') || '0', 10);

        if (sortMode === 'order-asc') return numA - numB;
        if (sortMode === 'title-asc') return titleA.localeCompare(titleB);
        if (sortMode === 'title-desc') return titleB.localeCompare(titleA);
        if (sortMode === 'est-asc') return estA - estB;
        if (sortMode === 'est-desc') return estB - estA;
        if (sortMode === 'quests-desc') return questsB - questsA;
        return 0;
      });

      if (tbody) {
        rows.forEach(row => tbody.appendChild(row));
      }
      if (countEl) countEl.textContent = visibleCount;
    }

    // ==========================================
    // QUEST CLIENT-SIDE PAGINATION & FILTER LOGIC
    // ==========================================
    let allQuestElements = [];
    let filteredQuestElements = [];
    let currentQuestPage = 1;
    const QUEST_PAGE_SIZE = 20;

    function initQuestPagination() {
      const container = document.getElementById('quest-list-container');
      if (!container) return;
      initCustomFilterSelects();
      allQuestElements = Array.from(container.querySelectorAll('.quest-admin-item'));
      filteredQuestElements = [...allQuestElements];
      filterQuests();
    }

    /* Inisialisasi Custom Dropdown Menggantikan Native OS Select */
    function initCustomFilterSelects() {
      const selectIds = ['filter-quest-lesson', 'filter-quest-type', 'sort-quest-select'];
      selectIds.forEach(id => {
        const sel = document.getElementById(id);
        if (!sel || sel.dataset.customized) return;
        sel.dataset.customized = 'true';
        sel.style.display = 'none';

        const container = document.createElement('div');
        container.className = 'custom-guru-select-container';
        container.id = 'custom-wrap-' + id;

        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'custom-guru-select-trigger';
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', 'false');

        const label = document.createElement('span');
        label.className = 'custom-guru-select-label';
        const selectedOpt = sel.options[sel.selectedIndex] || sel.options[0];
        label.textContent = selectedOpt ? selectedOpt.textContent : '';

        const arrowSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        arrowSvg.setAttribute('viewBox', '0 0 24 24');
        arrowSvg.setAttribute('width', '14');
        arrowSvg.setAttribute('height', '14');
        arrowSvg.setAttribute('fill', 'none');
        arrowSvg.setAttribute('stroke', 'currentColor');
        arrowSvg.setAttribute('stroke-width', '2.2');
        arrowSvg.setAttribute('stroke-linecap', 'round');
        arrowSvg.setAttribute('stroke-linejoin', 'round');
        arrowSvg.classList.add('custom-guru-select-arrow');
        arrowSvg.innerHTML = '<polyline points="6 9 12 15 18 9"></polyline>';

        trigger.appendChild(label);
        trigger.appendChild(arrowSvg);

        const menu = document.createElement('div');
        menu.className = 'custom-guru-select-menu';
        menu.setAttribute('role', 'listbox');

        if (id === 'sort-quest-select' || id === 'filter-quest-type') {
          menu.classList.add('align-right');
        }

        Array.from(sel.options).forEach((opt, idx) => {
          const item = document.createElement('div');
          item.className = 'custom-guru-select-item' + (idx === sel.selectedIndex ? ' is-selected' : '');
          item.setAttribute('role', 'option');
          item.setAttribute('data-value', opt.value);

          const itemText = document.createElement('span');
          itemText.style.overflow = 'hidden';
          itemText.style.textOverflow = 'ellipsis';
          itemText.textContent = opt.textContent;

          const checkSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          checkSvg.setAttribute('viewBox', '0 0 24 24');
          checkSvg.setAttribute('width', '13');
          checkSvg.setAttribute('height', '13');
          checkSvg.setAttribute('fill', 'none');
          checkSvg.setAttribute('stroke', 'currentColor');
          checkSvg.setAttribute('stroke-width', '2.8');
          checkSvg.classList.add('select-check-icon');
          checkSvg.innerHTML = '<polyline points="20 6 9 17 4 12"></polyline>';

          item.appendChild(itemText);
          item.appendChild(checkSvg);

          item.addEventListener('click', (e) => {
            e.stopPropagation();
            sel.value = opt.value;
            label.textContent = opt.textContent;
            menu.querySelectorAll('.custom-guru-select-item').forEach(it => it.classList.remove('is-selected'));
            item.classList.add('is-selected');
            container.classList.remove('is-open');
            trigger.setAttribute('aria-expanded', 'false');
            currentQuestPage = 1;
            filterQuests();
          });

          menu.appendChild(item);
        });

        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          const isOpen = container.classList.contains('is-open');
          document.querySelectorAll('.custom-guru-select-container.is-open').forEach(c => {
            if (c !== container) {
              c.classList.remove('is-open');
              c.querySelector('.custom-guru-select-trigger')?.setAttribute('aria-expanded', 'false');
            }
          });
          container.classList.toggle('is-open', !isOpen);
          trigger.setAttribute('aria-expanded', String(!isOpen));
        });

        container.appendChild(trigger);
        container.appendChild(menu);
        sel.parentNode.insertBefore(container, sel.nextSibling);
      });

      // Tutup menu bila klik di luar
      document.addEventListener('click', () => {
        document.querySelectorAll('.custom-guru-select-container.is-open').forEach(c => {
          c.classList.remove('is-open');
          c.querySelector('.custom-guru-select-trigger')?.setAttribute('aria-expanded', 'false');
        });
      });
    }

    function syncCustomSelectDisplay(selectId) {
      const sel = document.getElementById(selectId);
      const wrap = document.getElementById('custom-wrap-' + selectId);
      if (!sel || !wrap) return;
      const label = wrap.querySelector('.custom-guru-select-label');
      const selectedOpt = sel.options[sel.selectedIndex] || sel.options[0];
      if (label && selectedOpt) label.textContent = selectedOpt.textContent;
      wrap.querySelectorAll('.custom-guru-select-item').forEach(it => {
        it.classList.toggle('is-selected', it.getAttribute('data-value') === sel.value);
      });
    }

    // Filter & Sort Quests
    function filterQuests() {
      const kw = (document.getElementById('search-quest-input')?.value || '').trim().toLowerCase();
      const lessonId = document.getElementById('filter-quest-lesson')?.value || 'all';
      const typeFilter = document.getElementById('filter-quest-type')?.value || 'all';
      const sortMode = document.getElementById('sort-quest-select')?.value || 'default';
      const countEl = document.getElementById('quest-count-display');

      if (allQuestElements.length === 0) {
        const container = document.getElementById('quest-list-container');
        if (container) {
          allQuestElements = Array.from(container.querySelectorAll('.quest-admin-item'));
        }
      }

      filteredQuestElements = allQuestElements.filter(item => {
        const lId = item.getAttribute('data-lesson-id') || '';
        const hasImg = item.getAttribute('data-has-img') || 'text';
        const qText = item.getAttribute('data-question') || '';

        let matchLesson = (lessonId === 'all') || (lId === String(lessonId));
        let matchType = (typeFilter === 'all') || (hasImg === typeFilter);
        let matchKw = !kw || qText.includes(kw);
        return matchLesson && matchType && matchKw;
      });

      // Sort items
      filteredQuestElements.sort((a, b) => {
        const ptsA = parseInt(a.getAttribute('data-points') || '0', 10);
        const ptsB = parseInt(b.getAttribute('data-points') || '0', 10);
        const qA = a.getAttribute('data-question') || '';
        const qB = b.getAttribute('data-question') || '';
        const ordA = parseInt(a.getAttribute('data-order') || a.getAttribute('data-id') || '0', 10);
        const ordB = parseInt(b.getAttribute('data-order') || b.getAttribute('data-id') || '0', 10);

        if (sortMode === 'points-desc') return ptsB - ptsA;
        if (sortMode === 'points-asc') return ptsA - ptsB;
        if (sortMode === 'question-asc') return qA.localeCompare(qB);
        return ordA - ordB; // default
      });

      const totalPages = Math.ceil(filteredQuestElements.length / QUEST_PAGE_SIZE) || 1;
      if (currentQuestPage > totalPages) currentQuestPage = totalPages;
      if (currentQuestPage < 1) currentQuestPage = 1;

      renderQuestPage();

      if (countEl) countEl.textContent = filteredQuestElements.length;
    }

    function renderQuestPage() {
      const container = document.getElementById('quest-list-container');
      if (!container) return;

      const totalPages = Math.ceil(filteredQuestElements.length / QUEST_PAGE_SIZE) || 1;
      const startIdx = (currentQuestPage - 1) * QUEST_PAGE_SIZE;
      const pageItems = filteredQuestElements.slice(startIdx, startIdx + QUEST_PAGE_SIZE);

      container.innerHTML = '';

      if (filteredQuestElements.length === 0) {
        container.innerHTML = `
          <div style="text-align:center; padding:3rem 2rem; color:var(--guru-text-muted); background:#FFFFFF; border-radius:12px; border:1px dashed var(--guru-border);">
            <p style="font-size:1rem; font-weight:700; margin-bottom:0.4rem; color:var(--guru-text);">Tidak ada soal kuis yang cocok.</p>
            <p style="font-size:0.85rem; margin-bottom:1rem; color:var(--guru-text-soft);">Coba reset filter atau ubah kata kunci pencarian.</p>
            <button type="button" class="btn-quest-reset" onclick="resetQuestFilters()">Reset Filter</button>
          </div>
        `;
        updatePaginationUI(0, 1);
        return;
      }

      // Bangun DOM dengan DocumentFragment untuk efisiensi render
      const fragment = document.createDocumentFragment();
      pageItems.forEach(item => {
        item.style.display = 'block';
        item.removeAttribute('open');
        fragment.appendChild(item);
      });
      container.appendChild(fragment);

      updatePaginationUI(filteredQuestElements.length, totalPages);
    }

    function updatePaginationUI(totalItems, totalPages) {
      const prevBtn = document.getElementById('btn-quest-prev');
      const nextBtn = document.getElementById('btn-quest-next');
      const pageInfo = document.getElementById('quest-page-info');
      const pagBar = document.getElementById('quest-pagination-bar');

      if (!pagBar) return;

      if (totalItems <= QUEST_PAGE_SIZE) {
        pagBar.style.display = 'none';
      } else {
        pagBar.style.display = 'flex';
      }

      if (prevBtn) prevBtn.disabled = (currentQuestPage <= 1);
      if (nextBtn) nextBtn.disabled = (currentQuestPage >= totalPages);
      if (pageInfo) {
        pageInfo.textContent = `Halaman ${currentQuestPage} dari ${totalPages} (${totalItems} soal)`;
      }
    }

    function changeQuestPage(delta) {
      const totalPages = Math.ceil(filteredQuestElements.length / QUEST_PAGE_SIZE) || 1;
      const target = currentQuestPage + delta;
      if (target >= 1 && target <= totalPages) {
        currentQuestPage = target;
        renderQuestPage();
        const stickyBar = document.getElementById('quest-sticky-filterbar');
        if (stickyBar) {
          stickyBar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }

    function resetQuestFilters() {
      const sInput = document.getElementById('search-quest-input');
      const lSelect = document.getElementById('filter-quest-lesson');
      const tSelect = document.getElementById('filter-quest-type');
      const sSelect = document.getElementById('sort-quest-select');
      if (sInput) sInput.value = '';
      if (lSelect) lSelect.value = 'all';
      if (tSelect) tSelect.value = 'all';
      if (sSelect) sSelect.value = 'default';
      syncCustomSelectDisplay('filter-quest-lesson');
      syncCustomSelectDisplay('filter-quest-type');
      syncCustomSelectDisplay('sort-quest-select');
      currentQuestPage = 1;
      filterQuests();
    }

    function filterQuestsByLesson(lessonId) {
      const sel = document.getElementById('filter-quest-lesson');
      if (sel) sel.value = lessonId;
      syncCustomSelectDisplay('filter-quest-lesson');
      currentQuestPage = 1;
      filterQuests();
    }

    async function deleteQuest(id) {
      if (!confirm('Hapus soal quest #' + id + ' secara permanen?')) return;
      const token = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
      try {
        const res = await fetch('/guru/quests/' + id, {
          method: 'DELETE',
          headers: {
            'X-CSRF-TOKEN': token,
            'Accept': 'application/json'
          }
        });
        const data = await res.json();
        if (data.success) {
          const item = document.getElementById('quest-item-' + id);
          if (item) item.remove();
          const idx = allQuestElements.findIndex(el => el.getAttribute('data-id') === String(id));
          if (idx !== -1) allQuestElements.splice(idx, 1);
          filterQuests();
          alert('Soal berhasil dihapus.');
        } else {
          alert('Gagal menghapus soal: ' + (data.message || ''));
        }
      } catch (err) {
        alert('Gagal menghapus soal.');
      }
    }

    // Pastikan hanya 1 baris terbuka sekaligus di mobile
    document.addEventListener('toggle', (e) => {
      if (e.target.tagName === 'DETAILS' && e.target.classList.contains('quest-compact-item') && e.target.open) {
        const list = document.getElementById('quest-list-container');
        if (list) {
          list.querySelectorAll('details.quest-compact-item[open]').forEach(d => {
            if (d !== e.target) d.removeAttribute('open');
          });
        }
      }
    }, true);

    if (document.readyState !== 'loading') {
      initQuestPagination();
    } else {
      document.addEventListener('DOMContentLoaded', initQuestPagination);
    }

    // ==========================================
    // MINIGAMES MASTER ADMINISTRATION LOGIC
    // ==========================================
    let currentAdminGame = 'kana-blast';
    let adminSoalFilterMode = 'all';
    let adminSoalSearch = '';
    let adminSoalSort = 'default';
    let adminSoalPage = 1;
    const adminSoalPageSize = 15;

    function setAdminSoalSort(sort) {
      adminSoalSort = sort;
      adminSoalPage = 1;
      renderAdminGameView();
    }

    function switchAdminGameTab(gameKey) {
      currentAdminGame = gameKey;
      adminSoalFilterMode = 'all';
      adminSoalSearch = '';
      adminSoalPage = 1;
      document.querySelectorAll('.admin-game-chip').forEach(btn => btn.classList.remove('active'));
      const activeBtn = document.getElementById('chip-game-' + gameKey);
      if (activeBtn) activeBtn.classList.add('active');
      renderAdminGameView();
    }

    function setAdminSoalFilter(mode) {
      adminSoalFilterMode = mode;
      adminSoalPage = 1;
      renderAdminGameView();
    }

    function onAdminSoalSearch(kw) {
      adminSoalSearch = kw;
      adminSoalPage = 1;
      renderAdminGameView();
    }

    function setAdminSoalPage(page) {
      adminSoalPage = page;
      renderAdminGameView();
    }

    async function loadAdminPreset(presetType) {
      const added = await GameConfigManager.loadPreset(currentAdminGame, presetType);
      const label = presetType === 'hiragana' || presetType === 'vocab-hiragana' ? 'Kosakata Hiragana (kasa, neko, dll)' : (presetType === 'katakana' || presetType === 'vocab-katakana' ? 'Kosakata Katakana (pan, terebi, dll)' : 'Kanji N5');
      alert(`Paket ${label} berhasil disinkronkan ke database (${added} butir baru ditambahkan)!`);
      renderAdminGameView();
    }

    function renderAdminGameView() {
      const container = document.getElementById('admin-game-details');
      if (!container || typeof GameConfigManager === 'undefined') return;

      const g = GameConfigManager.getGame(currentAdminGame);
      if (!g) return;

      const subModes = GameConfigManager.getAllSubModes(currentAdminGame);
      const allQuestions = GameConfigManager.getQuestions(currentAdminGame);
      const duration = GameConfigManager.getDuration(currentAdminGame, 60);

      // Filtering sub-mode
      let filtered = allQuestions;
      if (adminSoalFilterMode !== 'all') {
        filtered = filtered.filter(q => {
          if (q.mode === adminSoalFilterMode) return true;
          if (adminSoalFilterMode === 'vocab-hiragana' || adminSoalFilterMode === 'hiragana') {
            return q.mode === 'vocab-hiragana' || q.mode === 'kana-hiragana' || q.mode === 'hiragana' || q.mode === 'words';
          }
          if (adminSoalFilterMode === 'vocab-katakana' || adminSoalFilterMode === 'katakana') {
            return q.mode === 'vocab-katakana' || q.mode === 'kana-katakana' || q.mode === 'katakana';
          }
          if (adminSoalFilterMode === 'kanji-n5' || adminSoalFilterMode.includes('kanji')) {
            return q.mode && q.mode.includes('kanji');
          }
          if (adminSoalFilterMode === 'word-builder') {
            return q.mode === 'word-builder';
          }
          return false;
        });
      }

      // Filtering search keyword
      if (adminSoalSearch && adminSoalSearch.trim()) {
        const kw = adminSoalSearch.trim().toLowerCase();
        filtered = filtered.filter(q => {
          const c = (q.char || (q.answer ? q.answer.join('') : '')).toLowerCase();
          const r = (q.romaji || '').toLowerCase();
          const m = (q.mean || q.meaning || '').toLowerCase();
          return c.includes(kw) || r.includes(kw) || m.includes(kw);
        });
      }

      // Hitung jumlah butir per kategori
      const countAll = allQuestions.length;
      const countHira = allQuestions.filter(q => q.mode === 'vocab-hiragana' || q.mode === 'hiragana' || q.mode === 'kana-hiragana' || q.mode === 'words').length;
      const countKata = allQuestions.filter(q => q.mode === 'vocab-katakana' || q.mode === 'katakana' || q.mode === 'kana-katakana').length;
      const countKanji = allQuestions.filter(q => q.mode && q.mode.includes('kanji')).length;
      const countWb = allQuestions.filter(q => q.mode === 'word-builder').length;

      // Sorting
      if (adminSoalSort === 'romaji-asc') {
        filtered.sort((a, b) => (a.romaji || '').localeCompare(b.romaji || ''));
      } else if (adminSoalSort === 'romaji-desc') {
        filtered.sort((a, b) => (b.romaji || '').localeCompare(a.romaji || ''));
      } else if (adminSoalSort === 'char-asc') {
        filtered.sort((a, b) => (a.char || (a.answer ? a.answer.join('') : '')).localeCompare(b.char || (b.answer ? b.answer.join('') : '')));
      } else if (adminSoalSort === 'mean-asc') {
        filtered.sort((a, b) => (a.mean || a.meaning || '').localeCompare(b.mean || b.meaning || ''));
      } else if (adminSoalSort === 'newest') {
        filtered.sort((a, b) => (b.id || 0) - (a.id || 0));
      }

      // Pagination setup
      const totalPages = Math.ceil(filtered.length / adminSoalPageSize) || 1;
      if (adminSoalPage > totalPages) adminSoalPage = totalPages;
      if (adminSoalPage < 1) adminSoalPage = 1;
      const startIdx = (adminSoalPage - 1) * adminSoalPageSize;
      const paged = filtered.slice(startIdx, startIdx + adminSoalPageSize);

      const cleanGameTitle = currentAdminGame === 'memory-match'
        ? 'Pasangkan Kata'
        : String(g.title || '').replace(/\s*\([^)]*\)\s*/g, '').trim();

      container.innerHTML = `
        <!-- CARD 1: PENGATURAN DURASI / WAKTU PERMAINAN -->
        <div class="admin-settings-card">
          <div class="admin-card-head">
            <div>
              <h4>
                <span>Pengaturan Waktu &amp; Kecepatan &middot; ${cleanGameTitle}</span>
              </h4>
            </div>
            <button type="button" class="btn-guru-primary" onclick="saveAdminGameDuration()">
              <span>Simpan Pengaturan Waktu</span>
            </button>
          </div>
          
          <div style="display:flex; align-items:center; gap:16px; flex-wrap:wrap;">
            <div style="display:flex; align-items:center; gap:8px;">
              <label style="font-weight:700; font-size:0.9rem;">Waktu Standar Permainan:</label>
              <input type="number" id="admin-game-duration-input" class="form-control" style="width:110px; font-weight:700; font-size:1.1rem; text-align:center;" value="${duration < 900 ? duration : 60}" min="10" max="300" step="5" />
              <span style="font-weight:700; color:#64748B;">Detik</span>
            </div>
            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
              <span style="font-size:0.8rem; color:#64748B; font-weight:700;">Preset Cepat:</span>
              <button type="button" class="btn-preset" onclick="document.getElementById('admin-game-duration-input').value = 30">30s (Blitz)</button>
              <button type="button" class="btn-preset" onclick="document.getElementById('admin-game-duration-input').value = 45">45s</button>
              <button type="button" class="btn-preset" onclick="document.getElementById('admin-game-duration-input').value = 60">60s (Standar)</button>
              <button type="button" class="btn-preset" onclick="document.getElementById('admin-game-duration-input').value = 90">90s (Maraton)</button>
            </div>
          </div>
        </div>

        <!-- CARD 2: KELOLA SUB-MODE PERMAINAN (KOSAKATA HIRAGANA, KATAKANA, KANJI, DLL) -->
        <div class="admin-settings-card">
          <div class="admin-card-head">
            <div>
              <h4>
                <span>Sub-Mode Permainan (${subModes.length} Mode Tersedia di Database)</span>
              </h4>
            </div>
            <button type="button" class="btn-preset" style="color:var(--guru-indigo); border-color:#D5E2EC;" onclick="openAddSubModeModal()">
              <span>+ Tambah Sub-Mode Baru</span>
            </button>
          </div>

          <div class="admin-submodes-list">
            ${subModes.map(sm => `
              <div class="admin-submode-badge ${sm.active !== false ? 'is-active' : 'is-inactive'}">
                <span>${sm.name}</span>
                <button type="button" onclick="toggleAdminSubMode('${sm.id}')" style="background:transparent; border:none; cursor:pointer; font-weight:700; font-size:0.8rem; color:${sm.active !== false ? 'var(--guru-matcha)' : 'var(--guru-text-muted)'};" title="Ubah Status">
                  ${sm.active !== false ? 'Aktif' : 'Nonaktif'}
                </button>
                ${(sm.id.startsWith('custom') || sm.id === 'kanji-n5' || sm.id === 'kanji-n4') ? `
                  <button type="button" onclick="deleteAdminSubMode('${sm.id}')" style="background:transparent; border:none; cursor:pointer; color:#991B1B; font-size:1rem; line-height:1;" title="Hapus Sub-Mode">&times;</button>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <!-- CARD 3: BANK SOAL KOSAKATA (KASA, NEKO, PAN, DLL) & KANJI DATABASE -->
        <div class="admin-settings-card">
          <div class="admin-card-head">
            <div>
              <h4>
                <span>Bank Soal Kosakata &amp; Aksara Database (${allQuestions.length} Butir Soal Terdaftar)</span>
              </h4>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
              <button type="button" class="btn-preset" onclick="loadAdminPreset('vocab-hiragana')" title="Muat 25 Kosakata Hiragana Standar (kasa, neko, dll)">+ Kosakata Hiragana</button>
              <button type="button" class="btn-preset" onclick="loadAdminPreset('vocab-katakana')" title="Muat 18 Kosakata Katakana Standar (pan, terebi, dll)">+ Kosakata Katakana</button>
              <button type="button" class="btn-preset" onclick="loadAdminPreset('kanji-n5')" title="Muat 87 Kanji N5 Dasar Lengkap">+ Paket Kanji N5</button>
            </div>
          </div>

          <!-- TOOLBAR FILTER SUB-MODE & SEARCH -->
          <div class="admin-soal-toolbar">
            <div class="admin-soal-filter-pills">
              <button type="button" class="admin-soal-filter-pill ${adminSoalFilterMode === 'all' ? 'active' : ''}" onclick="setAdminSoalFilter('all')">
                Semua Soal (${countAll})
              </button>
              ${countHira > 0 ? `
                <button type="button" class="admin-soal-filter-pill ${adminSoalFilterMode === 'vocab-hiragana' ? 'active' : ''}" onclick="setAdminSoalFilter('vocab-hiragana')">
                  Kosakata Hiragana (${countHira})
                </button>
              ` : ''}
              ${countKata > 0 ? `
                <button type="button" class="admin-soal-filter-pill ${adminSoalFilterMode === 'vocab-katakana' ? 'active' : ''}" onclick="setAdminSoalFilter('vocab-katakana')">
                  Kosakata Katakana (${countKata})
                </button>
              ` : ''}
              ${countKanji > 0 ? `
                <button type="button" class="admin-soal-filter-pill ${adminSoalFilterMode === 'kanji-n5' ? 'active' : ''}" onclick="setAdminSoalFilter('kanji-n5')">
                  Kanji N5 (${countKanji})
                </button>
              ` : ''}
              ${countWb > 0 ? `
                <button type="button" class="admin-soal-filter-pill ${adminSoalFilterMode === 'word-builder' ? 'active' : ''}" onclick="setAdminSoalFilter('word-builder')">
                  Susun Kosakata (${countWb})
                </button>
              ` : ''}
            </div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; flex:1; justify-content:flex-end;">
              <div style="min-width:220px; flex:1;">
                <input type="text" id="admin-soal-search" class="form-control" placeholder="Cari kosakata, romaji, arti..." oninput="onAdminSoalSearch(this.value)" value="${adminSoalSearch}" />
              </div>
              <select id="admin-soal-sort" class="form-control" onchange="setAdminSoalSort(this.value)" style="width:auto; min-width:180px; font-weight:700;">
                <option value="default" ${adminSoalSort === 'default' ? 'selected' : ''}>Urutan: Bawaan</option>
                <option value="romaji-asc" ${adminSoalSort === 'romaji-asc' ? 'selected' : ''}>Romaji (A - Z)</option>
                <option value="romaji-desc" ${adminSoalSort === 'romaji-desc' ? 'selected' : ''}>Romaji (Z - A)</option>
                <option value="char-asc" ${adminSoalSort === 'char-asc' ? 'selected' : ''}>Karakter / Aksara</option>
                <option value="mean-asc" ${adminSoalSort === 'mean-asc' ? 'selected' : ''}>Arti Kata (A - Z)</option>
                <option value="newest" ${adminSoalSort === 'newest' ? 'selected' : ''}>Terbaru Ditambahkan</option>
              </select>
            </div>
          </div>

          <!-- TABLE -->
          <div class="admin-table-wrap">
            <table class="admin-soal-table">
              <thead>
                <tr>
                  <th style="width:40px;">#</th>
                  <th style="width:150px;">Kata / Karakter</th>
                  <th>Romaji (Cara Baca)</th>
                  <th>Arti Bahasa Indonesia</th>
                  <th>Kategori Sub-Mode</th>
                  <th style="width:140px; text-align:center;">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${paged.length === 0 ? `
                  <tr>
                    <td colspan="6" style="text-align:center; padding:2rem; color:#94A3B8;">Tidak ada butir soal kosakata yang sesuai pencarian atau filter kategori.</td>
                  </tr>
                ` : paged.map((q, idx) => {
                  const displayChar = q.char || (q.answer ? q.answer.join('') : '-');
                  const displayMean = q.mean || q.meaning || '-';
                  return `
                    <tr>
                      <td><strong>${startIdx + idx + 1}</strong></td>
                      <td><span class="char-preview-pill" style="font-size:1.15rem; font-weight:700; letter-spacing:1px;">${displayChar}</span></td>
                      <td><strong style="color:var(--guru-text);">${q.romaji || '-'}</strong></td>
                      <td>${displayMean}</td>
                      <td><span style="font-size:0.75rem; padding:3px 10px; border-radius:12px; background:#EFF4F8; color:var(--guru-indigo); border:1px solid #D5E2EC; font-weight:700;">${q.mode || 'Semua'}</span></td>
                      <td style="text-align:center;">
                        <button type="button" class="btn-table-edit" style="padding:3px 8px; font-size:0.76rem;" onclick="editAdminGameQuestion('${q.id}')">Edit</button>
                        <button type="button" class="btn-table-delete" style="padding:3px 8px; font-size:0.76rem;" onclick="deleteAdminGameQuestion('${q.id}')">Hapus</button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <!-- PAGINATION -->
          ${filtered.length > adminSoalPageSize ? `
            <div class="admin-soal-pagination">
              <div>
                Menampilkan <strong>${startIdx + 1} - ${Math.min(startIdx + adminSoalPageSize, filtered.length)}</strong> dari <strong>${filtered.length}</strong> butir soal kosakata (Total Database: ${countAll})
              </div>
              <div class="admin-soal-pagination-btns">
                <button type="button" class="admin-page-btn" ${adminSoalPage <= 1 ? 'disabled' : ''} onclick="setAdminSoalPage(1)">&laquo;</button>
                <button type="button" class="admin-page-btn" ${adminSoalPage <= 1 ? 'disabled' : ''} onclick="setAdminSoalPage(${adminSoalPage - 1})">&lsaquo;</button>
                <span style="font-weight:700; padding:0 8px;">Hal ${adminSoalPage} dari ${totalPages}</span>
                <button type="button" class="admin-page-btn" ${adminSoalPage >= totalPages ? 'disabled' : ''} onclick="setAdminSoalPage(${adminSoalPage + 1})">&rsaquo;</button>
                <button type="button" class="admin-page-btn" ${adminSoalPage >= totalPages ? 'disabled' : ''} onclick="setAdminSoalPage(${totalPages})">&raquo;</button>
              </div>
            </div>
          ` : `
            <div style="font-size:0.8rem; color:#64748B; margin-top:12px; text-align:right;">
              Total: <strong>${filtered.length}</strong> butir soal kosakata ditampilkan
            </div>
          `}
        </div>
      `;
    }

    async function saveAdminGameDuration() {
      const input = document.getElementById('admin-game-duration-input');
      if (!input) return;
      const sec = parseInt(input.value, 10);
      if (isNaN(sec) || sec < 5) {
        alert('Masukkan durasi detik yang valid (minimal 5 detik).');
        return;
      }
      await GameConfigManager.setDuration(currentAdminGame, sec);
      alert(`Durasi waktu bermain untuk ${currentAdminGame} berhasil disimpan di database: ${sec} detik!`);
      renderAdminGameView();
    }

    function openAddSubModeModal() {
      const targetInput = document.getElementById('submode-target-game');
      const idInput = document.getElementById('submode-id');
      const nameInput = document.getElementById('submode-name');
      if (targetInput) targetInput.value = currentAdminGame;
      if (idInput) idInput.value = '';
      if (nameInput) nameInput.value = '';
      openModal('modal-add-submode');
    }

    async function submitAddSubMode(e) {
      e.preventDefault();
      const id = document.getElementById('submode-id').value.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-');
      const name = document.getElementById('submode-name').value.trim();
      if (!id || !name) return;

      await GameConfigManager.addSubMode(currentAdminGame, { id, name, active: true });
      closeModal('modal-add-submode');
      alert(`Sub-mode "${name}" berhasil ditambahkan ke database!`);
      renderAdminGameView();
    }

    async function toggleAdminSubMode(modeId) {
      await GameConfigManager.toggleSubMode(currentAdminGame, modeId);
      renderAdminGameView();
    }

    async function deleteAdminSubMode(modeId) {
      if (!confirm('Hapus sub-mode ini dari database?')) return;
      await GameConfigManager.deleteSubMode(currentAdminGame, modeId);
      renderAdminGameView();
    }

function updateSubmodeDropdownForModal() {
      const targetGame = document.getElementById('game-q-target')?.value || 'kana-blast';
      const subSelect = document.getElementById('game-q-submode');
      if (!subSelect) return;
      let subModes = [];
      if (typeof GameConfigManager !== 'undefined' && typeof GameConfigManager.getAllSubModes === 'function') {
        try {
          subModes = GameConfigManager.getAllSubModes(targetGame) || [];
        } catch (e) {
          subModes = [];
        }
      }
      if (!subModes || subModes.length === 0) {
        const fallbackModes = {
          'kana-blast': [
            { id: 'vocab-hiragana', name: 'Hiragana' },
            { id: 'vocab-katakana', name: 'Katakana' },
            { id: 'kanji-n5', name: 'Kanji N5' },
            { id: 'kana-hiragana', name: 'Hiragana 104' },
            { id: 'kana-katakana', name: 'Katakana 104' },
            { id: 'mix', name: 'Campuran' }
          ],
          'sky-defense': [
            { id: 'words', name: 'Kosakata Mini' },
            { id: 'hiragana', name: 'Hiragana' },
            { id: 'katakana', name: 'Katakana' },
            { id: 'kanji-n5', name: 'Kanji N5' },
            { id: 'mix', name: 'Campuran' }
          ],
          'flash-card': [
            { id: 'all', name: 'Semua' },
            { id: 'vocab-hiragana', name: 'Hiragana' },
            { id: 'vocab-katakana', name: 'Katakana' },
            { id: 'kanji-n5', name: 'Kanji N5' }
          ],
          'memory-match': [
            { id: 'all', name: 'Semua' },
            { id: 'vocab-hiragana', name: 'Hiragana (かさ...)' },
            { id: 'vocab-katakana', name: 'Katakana (パン...)' },
            { id: 'kanji-n5', name: 'Kanji N5' }
          ],
          'speed-quiz': [
            { id: 'all', name: 'Semua' },
            { id: 'vocab-hiragana', name: 'Hiragana (かさ...)' },
            { id: 'vocab-katakana', name: 'Katakana (パン...)' },
            { id: 'kanji-n5', name: 'Kanji N5' }
          ],
          'word-builder': [
            { id: 'word-builder', name: 'Susun Kosakata' }
          ]
        };
        subModes = fallbackModes[targetGame] || [{ id: 'all', name: 'Semua' }];
      }
      subSelect.innerHTML = subModes.map(sm => `<option value="${sm.id}">${sm.name}</option>`).join('');
    }

    function openAddGameQuestionModal() {
      document.getElementById('modal-game-q-title').textContent = 'Tambah Soal Kosakata Game (Database)';
      document.getElementById('game-q-edit-id').value = '';
      document.getElementById('game-q-target').value = currentAdminGame;
      document.getElementById('game-q-char').value = '';
      document.getElementById('game-q-romaji').value = '';
      document.getElementById('game-q-mean').value = '';
      updateSubmodeDropdownForModal();
      openModal('modal-add-game-question');
    }

    async function submitAddGameQuestion(e) {
      e.preventDefault();
      const targetGame = document.getElementById('game-q-target').value;
      const editId = document.getElementById('game-q-edit-id').value;
      const submode = document.getElementById('game-q-submode').value;
      const char = document.getElementById('game-q-char').value.trim();
      const romaji = document.getElementById('game-q-romaji').value.trim();
      const mean = document.getElementById('game-q-mean').value.trim();

      if (!char || !romaji) return;

      if (editId) {
        await GameConfigManager.updateQuestion(targetGame, editId, { char, romaji, mean, mode: submode });
        alert(`Soal kosakata "${char}" berhasil diperbarui di database!`);
      } else {
        await GameConfigManager.addQuestion(targetGame, { char, romaji, mean, mode: submode });
        alert(`Soal kosakata baru "${char}" berhasil disimpan ke database SQLite!`);
      }

      closeModal('modal-add-game-question');
      renderAdminGameView();
    }

    function editAdminGameQuestion(qId) {
      const questions = GameConfigManager.getQuestions(currentAdminGame);
      const q = questions.find(item => String(item.id) === String(qId));
      if (!q) return;

      document.getElementById('modal-game-q-title').textContent = 'Edit Soal Kosakata Game (Database)';
      document.getElementById('game-q-edit-id').value = q.id;
      document.getElementById('game-q-target').value = currentAdminGame;
      updateSubmodeDropdownForModal();
      document.getElementById('game-q-submode').value = q.mode || '';
      document.getElementById('game-q-char').value = q.char || (q.answer ? q.answer.join('') : '');
      document.getElementById('game-q-romaji').value = q.romaji || '';
      document.getElementById('game-q-mean').value = q.mean || q.meaning || '';

      openModal('modal-add-game-question');
    }

    async function deleteAdminGameQuestion(qId) {
      if (!confirm('Hapus butir soal kosakata ini dari database SQLite?')) return;
      await GameConfigManager.deleteQuestion(currentAdminGame, qId);
      renderAdminGameView();
    }

    async function resetAdminGameDefault() {
      if (!confirm('Kembalikan seluruh bank soal ke database bawaan (kosakata kasa, neko, pan, dan kanji N5)?')) return;
      await GameConfigManager.resetToDefault(currentAdminGame);
      alert('Bank soal kosakata database berhasil direset!');
      renderAdminGameView();
    }

    // Inisialisasi GameConfigManager dengan data server jika tersedia
    @if(isset($minigameConfigs) && isset($minigameQuestions))
      try {
        const sConfigs = @json($minigameConfigs);
        const sQuestions = @json($minigameQuestions);
        GameConfigManager.initFromServer(sConfigs, sQuestions);
      } catch (e) {}
    @endif

    GameConfigManager.subscribe(() => {
      renderAdminGameView();
    });

    function handleGuruProfileSubmit(e) {
      try {
        const name = document.getElementById('guru-name-input')?.value.trim();
        const email = document.getElementById('guru-email-input')?.value.trim();
        const avatar = document.getElementById('guru-avatar-input')?.value;
        const stored = localStorage.getItem('sijapanese_active_user');
        let user = stored ? JSON.parse(stored) : {};
        if (name) user.name = name;
        if (email) user.email = email;
        if (avatar) user.avatar = avatar;
        localStorage.setItem('sijapanese_active_user', JSON.stringify(user));

        const modalName = document.getElementById('modal-profile-success-name');
        if (modalName && name) modalName.textContent = name;
        const modalEmail = document.getElementById('modal-profile-success-email');
        if (modalEmail && email) modalEmail.textContent = email;
      } catch (err) {}
    }

    @if(session('profile_updated'))
      document.addEventListener('DOMContentLoaded', function() {
        openModal('modal-profile-success');
      });
    @endif

    // Profile Dropdown Toggle
    function toggleProfileDropdown(e) {
      if (e) {
        e.stopPropagation();
        e.preventDefault();
      }
      const dropdown = document.getElementById('nav-profile-dropdown');
      const btn = document.getElementById('nav-profile-bubble-btn');
      if (!dropdown) return;
      const isOpen = dropdown.classList.contains('show');
      if (isOpen) {
        closeProfileDropdown();
      } else {
        dropdown.classList.add('show');
        if (btn) {
          btn.classList.add('dropdown-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      }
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
    document.addEventListener('click', function(e) {
      const wrap = document.getElementById('nav-profile-dropdown-wrap');
      if (wrap && !wrap.contains(e.target)) {
        closeProfileDropdown();
      }
    });
  
    // Global ESC & backdrop click handler for all modals to prevent freezing
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.guru-modal-backdrop.show, .guru-modal-backdrop.active').forEach(function(m) {
          m.classList.remove('show', 'active');
        });
      }
    });
    document.addEventListener('click', function(e) {
      if (e.target.classList.contains('guru-modal-backdrop')) {
        e.target.classList.remove('show', 'active');
      }
    });
  </script>
