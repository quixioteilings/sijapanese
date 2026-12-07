<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-grid">
      <div class="footer-col footer-col-brand">
        <div class="footer-brand-header">
          <span class="footer-crest-svg" aria-hidden="true">
            <img src="{{ asset('img/logo-sijapanese.jpg') }}" alt="SIJapanese" class="logo-crest-img" width="32" height="32" loading="lazy" decoding="async" />
          </span>
          <span class="footer-brand-name">SIJapanese</span>
        </div>
        <p class="footer-brand-desc">
          Platform pembelajaran interaktif aksara, tata bahasa, dan kosakata bahasa Jepang terstruktur untuk pembelajar pemula dan menengah.
        </p>
        <div class="footer-plain-note">Kurikulum Acuan JLPT N5</div>
      </div>

      <div class="footer-col">
        <h4 class="footer-col-title">Navigasi Utama</h4>
        <ul class="footer-nav-list">
          @foreach(config('navigation') as $navItem)
            <li><a href="{{ route($navItem['route']) }}">{{ $navItem['label'] }}</a></li>
          @endforeach
        </ul>
      </div>

      <div class="footer-col">
        <h4 class="footer-col-title">Latihan &amp; Permainan</h4>
        <ul class="footer-nav-list">
          <li><a href="{{ route('games') }}">Kana Blast</a></li>
          <li><a href="{{ route('monster') }}">Sky Atk Defense</a></li>
          <li><a href="{{ route('games') }}">Flash Card Interaktif</a></li>
          <li><a href="{{ route('games') }}">Semua Mini Games</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4 class="footer-col-title">Fasilitas Belajar</h4>
        <ul class="footer-nav-list">
          <li><span>Audio Penutur Asli</span></li>
          <li><span>Rapor Nilai Siswa</span></li>
          <li><span>Papan Evaluasi Guru</span></li>
          <li><span>Latihan Interaktif Terstruktur</span></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom-bar">
      <p class="footer-copy">&copy; 2026 SIJapanese. Hak Cipta Dilindungi Undang-Undang.</p>
      <div class="footer-sub-note">Sistem Edukasi Bahasa Jepang Berkelanjutan</div>
    </div>
  </div>
</footer>
