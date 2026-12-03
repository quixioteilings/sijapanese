{{-- CHARACTER DETAIL MODAL --}}
<div id="char-modal" class="modal-overlay hidden" onclick="closeModal()">
  <div class="modal-card" onclick="event.stopPropagation()">
    <button class="modal-close" onclick="closeModal()" title="Tutup Modal" aria-label="Tutup Modal">
      <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>

    <div class="modal-char" id="modal-char">あ</div>
    <div class="modal-romaji" id="modal-romaji">a</div>

    <div class="modal-audio-row">
      <button class="modal-audio-btn" id="modal-audio-btn" title="Dengarkan pelafalan">
        <svg viewBox="0 0 24 24" class="svg-icon-mini"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
        <span>Dengarkan Pelafalan</span>
      </button>
    </div>

    <div class="modal-example" id="modal-example"></div>
    <div class="modal-mnemonic" id="modal-mnemonic"></div>

    <div class="modal-actions">
      <button class="modal-btn primary" id="modal-mark-btn" onclick="markLearned()">
        <svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="20 6 9 17 4 12"/></svg>
        <span>Tandai Sudah Hafal</span>
      </button>
    </div>
  </div>
</div>

{{-- CUSTOM CONFIRM MODAL --}}
<div class="custom-confirm-overlay hidden" id="custom-confirm-modal">
  <div class="custom-confirm-card">
    <h3 id="custom-confirm-title">Konfirmasi</h3>
    <p id="custom-confirm-msg">Apakah Anda yakin?</p>
    <div class="custom-confirm-actions">
      <button type="button" class="btn-confirm-ok" id="custom-confirm-ok-btn">Lanjutkan</button>
      <button type="button" class="btn-confirm-cancel" id="custom-confirm-cancel-btn">Batal</button>
    </div>
  </div>
</div>

{{-- TOAST NOTIFICATION --}}
<div class="toast-container" id="toast-container"></div>

{{-- ROUTE LOADING POPUP (Sakuga Progress) --}}
<div id="sij-nav-loading-popup" class="sij-nav-loading-popup" role="dialog" aria-modal="true" aria-labelledby="sij-nav-loading-title" hidden>
  <div class="sij-nav-loading-card">
    <div class="sij-nav-loading-title" id="sij-nav-loading-title">Memuat halaman...</div>
    <sakuga-progress id="sij-nav-progress" label="Memuat halaman pembelajaran" done-label="Siap"></sakuga-progress>
  </div>
</div>

{{-- SAVE FILE INPUT (hidden) --}}
<input type="file" id="save-file-input" accept=".json" style="display:none" onchange="handleImportSave(event)" />
