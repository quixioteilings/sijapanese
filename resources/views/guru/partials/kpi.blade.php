    <!-- BANNER PANDUAN UTAMA GURU -->
    <div class="guru-welcome-card">
      <div class="welcome-left">
        <div class="welcome-badge">
          <span>Pusat Kendali Kurikulum &amp; Pantauan Belajar Siswa</span>
        </div>
        @php
          $teacherRawName = auth()->user()->name ?? 'Guru';
          $teacherGreeting = preg_match('/sensei/i', $teacherRawName) ? $teacherRawName : ($teacherRawName . ' Sensei');
        @endphp
        <h2 class="welcome-title">Selamat datang di Panel Guru, {{ $teacherGreeting }}</h2>
      </div>
      <div class="welcome-right">
        <a href="{{ route('home') }}" class="btn-guru-primary" style="text-decoration:none;">
          <span>Buka Layar Siswa</span>
        </a>
      </div>
    </div>

    <!-- KPI STAT CARDS -->
    <section class="guru-kpi-grid">
      <div class="kpi-card kpi-red">
        <div class="kpi-label">Siswa Terdaftar</div>
        <div class="kpi-value">{{ $stats['total_students'] }}</div>
        <div class="kpi-sub">Murid yang sedang belajar</div>
      </div>
      <div class="kpi-card kpi-blue">
        <div class="kpi-label">Kotak Level Aktif</div>
        <div class="kpi-value">{{ $stats['active_levels'] }} <span style="font-size:1.1rem; color:#94A3B8;">/ {{ $stats['total_levels'] }}</span></div>
        <div class="kpi-sub">N5, N4, dan tingkatan kustom</div>
      </div>
      <div class="kpi-card kpi-yellow">
        <div class="kpi-label">Modul Materi</div>
        <div class="kpi-value">{{ $stats['total_lessons'] }}</div>
        <div class="kpi-sub">Total materi kurikulum</div>
      </div>
      <div class="kpi-card kpi-green">
        <div class="kpi-label">Bank Soal Quest</div>
        <div class="kpi-value">{{ $stats['total_quests'] }}</div>
        <div class="kpi-sub">Tantangan kuis terpasang</div>
      </div>
      <div class="kpi-card kpi-purple">
        <div class="kpi-label">Rata-rata Nilai Latihan</div>
        <div class="kpi-value">{{ $stats['class_avg_score'] > 0 ? $stats['class_avg_score'] : '-' }}</div>
        <div class="kpi-sub">Dari {{ $stats['total_assessments'] ?? 0 }} latihan diserahkan</div>
      </div>
    </section>

