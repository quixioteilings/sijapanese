@extends('layouts.app')

@section('title', 'Materi Pembelajaran - SIJapanese')

@push('head')
  <link rel="stylesheet" href="{{ asset('css/lesson-vocab.css') }}?v=1" />
@endpush

@push('scripts')
  <script src="{{ asset('js/lesson-vocab.js') }}?v=1" defer></script>
@endpush

@section('content')
<script>
  window.LARAVEL_LEVELS = @json($levels->values());
  window.LARAVEL_LESSONS = @json($lessons->values());
</script>
<div id="page-materi" class="page active">

      <!-- 1. CATALOG / CURRICULUM VIEW -->
      <div id="materi-catalog-view" class="materi-catalog-view">
        <div class="shell-container">
          <x-page-header
            title="Modul Pembelajaran"
            glyph="文法"
            subtitle="Kurikulum bertahap tata bahasa & budaya Jepang."
          />

          @php
            $kanjiNums = [1 => '一', 2 => '二', 3 => '三', 4 => '四', 5 => '五', 6 => '六'];
            $topicMilestones = [
              1 => ['title' => 'Fondasi Bahasa & Budaya Jepang', 'sub' => 'Pelajaran 1 – 3', 'lessons' => [1, 2, 3]],
              2 => ['title' => 'Perkenalan Diri & Lingkungan Belajar', 'sub' => 'Pelajaran 4 – 6', 'lessons' => [4, 5, 6]],
              3 => ['title' => 'Karakter, Minat & Satuan Waktu', 'sub' => 'Pelajaran 7 – 9', 'lessons' => [7, 8, 9]],
              4 => ['title' => 'Aktivitas Harian & Navigasi Praktis', 'sub' => 'Pelajaran 10 – 12', 'lessons' => [10, 11, 12]],
              5 => ['title' => 'Eksplorasi Kehidupan & Budaya Jepang', 'sub' => 'Pelajaran 13 – 16', 'lessons' => [13, 14, 15, 16]],
              6 => ['title' => 'Tingkat Lanjutan: Geografi & Etika Budaya', 'sub' => 'Pelajaran 17 – 19', 'lessons' => [17, 18, 19]],
            ];

            $firstMilestoneLessons = reset($topicMilestones)['lessons'] ?? [1];
            $firstLessonId = $firstMilestoneLessons[0] ?? 1;
            $firstLesson = $lessons->get($firstLessonId) ?? $lessons->first();
          @endphp

          <!-- PROGRESS OVERVIEW HERO PANEL (Jalur Belajar Segmen Topik) -->
          <div class="materi-progress-hero-panel" id="materi-progress-hero" role="group" aria-label="0 dari {{ $lessons->count() }} pelajaran selesai">
            <div class="materi-progress-info">
              <span class="materi-progress-scope" id="materi-progress-scope">{{ count($topicMilestones) }} topik · {{ $lessons->count() }} pelajaran</span>
              <h3 class="materi-progress-headline" id="materi-progress-headline">0 dari {{ $lessons->count() }} pelajaran selesai</h3>
              <p class="materi-progress-subline" id="materi-progress-subline">
                @if($firstLesson)
                  Berikutnya: Pelajaran {{ $firstLesson->lesson_number ?? $firstLesson->id }} · {{ $firstLesson->title }}
                @endif
              </p>
            </div>

            <!-- JALUR BELAJAR (Segmen satu per pelajaran, dikelompokkan per topik) -->
            <div class="materi-track-container" id="materi-learning-track" aria-hidden="true">
              @foreach($topicMilestones as $tNum => $tData)
                @php
                  $hueIdx = ($tNum - 1) % 4;
                  $tLessons = $lessons->filter(function($l) use ($tData) {
                    return in_array($l->id, $tData['lessons']);
                  });
                @endphp
                @if($tLessons->count() > 0)
                  <div class="materi-track-topic-group topic-hue-{{ $hueIdx }}">
                    @foreach($tLessons as $les)
                      <div class="materi-track-segment status-is-pending" id="track-segment-{{ $les->id }}"></div>
                    @endforeach
                  </div>
                @endif
              @endforeach
            </div>

            <div class="materi-progress-action-row" id="materi-progress-action-wrap">
              <button type="button" class="materi-hero-action-btn" id="materi-hero-action-btn" onclick="openLesson({{ $firstLesson->id ?? 17 }})">
                <span>Mulai Pelajaran {{ $firstLesson->lesson_number ?? $firstLesson->id ?? 1 }}</span>
              </button>
            </div>
          </div>

          <!-- Lessons List Berurutan dengan Accordion SSR -->
          <div class="materi-lesson-list" id="materi-lesson-items">

            @foreach($topicMilestones as $tNum => $tData)
              @php
                $hueIdx = ($tNum - 1) % 4;
                $kanji = $kanjiNums[$tNum] ?? $tNum;
                $topicLessons = $lessons->filter(function($l) use ($tData) {
                  return in_array($l->id, $tData['lessons']);
                });
                $isDefaultOpen = ($loop->first);
              @endphp

              @if($topicLessons->count() > 0)
                <div class="materi-topic-group topic-hue-{{ $hueIdx }} {{ $isDefaultOpen ? '' : 'is-collapsed' }}" id="topic-group-{{ $tNum }}" data-topic-num="{{ $tNum }}">
                  <button type="button" class="materi-topic-accordion-btn" id="topic-btn-{{ $tNum }}" aria-expanded="{{ $isDefaultOpen ? 'true' : 'false' }}" aria-controls="topic-content-{{ $tNum }}" onclick="toggleTopicAccordion({{ $tNum }})">
                    <div class="topic-kanji-badge" aria-hidden="true">{{ $kanji }}</div>
                    <div class="topic-info-block">
                      <h3 class="topic-serif-title">{{ $tData['title'] }}</h3>
                      <div class="topic-sub-row">
                        <span class="topic-stat-text" id="topic-stat-{{ $tNum }}">0 dari {{ $topicLessons->count() }} selesai</span>
                        <div class="topic-mini-progress">
                          <div class="topic-mini-fill" id="topic-mini-fill-{{ $tNum }}" style="width: 0%;"></div>
                        </div>
                      </div>
                    </div>
                    <div class="topic-accordion-arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                    </div>
                  </button>

                  <div class="materi-topic-drawer" id="topic-content-{{ $tNum }}" role="region" aria-labelledby="topic-btn-{{ $tNum }}">
                    <div class="materi-topic-grid">
                      @foreach($topicLessons as $les)
                        @php
                          $lesId = $les->id;
                          $lesNum = $les->lesson_number ?? $les->id;
                        @endphp

                        <a href="javascript:void(0)" class="materi-lesson-card status-is-pending" id="lesson-card-{{ $lesId }}" onclick="openLesson({{ $lesId }})" role="button" aria-label="Pelajaran {{ $lesNum }}, {{ $les->title }}">
                          <div class="materi-card-badge-col">
                            <div class="materi-num-badge" id="lesson-node-{{ $lesId }}">{{ sprintf('%02d', $lesNum) }}</div>
                          </div>

                          <div class="materi-card-body-col">
                            <div class="materi-card-meta-line" id="lesson-meta-{{ $lesId }}">
                              <span class="materi-kicker">Pelajaran {{ $lesNum }}</span>
                              <span class="meta-dot">·</span>
                              <span class="materi-time-chip">
                                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                <span>{{ $les->est_minutes ?? 15 }} menit</span>
                              </span>
                              <span class="materi-meta-status" id="lesson-meta-status-{{ $lesId }}"></span>
                            </div>

                            <h4 class="materi-lesson-title">{{ $les->title }}</h4>

                            <div class="materi-cando-row">
                              <span class="materi-cando-tag">Can-do</span>
                              <p class="materi-cando-desc">{{ $les->subtitle }}</p>
                            </div>
                          </div>

                          <div class="materi-card-action-col" id="lesson-action-col-{{ $lesId }}">
                            <span class="card-chevron-btn" aria-hidden="true">
                              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                            </span>
                          </div>
                        </a>
                      @endforeach
                    </div>
                  </div>
                </div>
              @endif
            @endforeach
          </div>
        </div>
      </div>

      <!-- 2. DETAIL LESSON VIEW (9-STEP STEPPER NIHONGOTOJAPAN) -->
      <div id="materi-lesson-view" class="materi-lesson-view" hidden>
        <div class="materi-page-container">
          <!-- Top Navigation Header -->
          <div class="lesson-nav-top">
            <button type="button" class="btn-back-catalog" onclick="closeLessonToCatalog()" aria-label="Kembali ke Daftar Modul" title="Kembali ke Daftar Modul">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              <span>Daftar Modul</span>
            </button>

            <div class="lesson-top-meta" id="lesson-top-title-text">
              <span class="lesson-chapter-label">Pelajaran 1</span>
            </div>
          </div>

          <!-- HORIZONTAL STEPPER NAVIGATION TABS (GAYA NIHONGOTOJAPAN) -->
          <div class="nihongo-stepper-container">
            <div class="nihongo-stepper-scroll" id="nihongo-stepper-tabs">
              <!-- Rendered dynamically by js/materi.js -->
            </div>
          </div>

          <!-- DYNAMIC STEP BODY -->
          <div id="lesson-active-step-container" class="lesson-active-step-container">
            <!-- Rendered dynamically by js/materi.js -->
          </div>

          <!-- HIDDEN ASSET TEMPLATES (COMIC 4-PANELS & BEDAH KALIMAT) -->
          <div id="comic-panels-source" style="display:none !important">
          <!-- STEP 2: KOMIK CERITA (SEDERHANA & BERSIH) -->
          <div class="lesson-step-content" id="step-content-komik">
            <div class="manga-book-container">
              <!-- Manga Header Sederhana -->
              <div class="manga-book-header" style="margin-bottom:1.2rem; padding-bottom:0.8rem;">
                <div class="manga-title-wrap">
                  <span class="manga-badge-brand">Langkah 2 • Komik</span>
                  <h2>Pengalaman pertama Rin di Jepang</h2>
                  <p style="color:#64748B; font-size:0.92rem; margin:0.3rem 0 0 0;">Rin si shiba akhirnya tiba di Jepang, dengan surat tua kakeknya dan sebuah foto lama di dalam ranselnya!</p>
                </div>
              </div>

              <!-- 4-Panel Manga Strip List (Bersih & Fokus pada Gambar) -->
              <div class="manga-panel-list">

                <!-- PANEL 1: KEDATANGAN DI TOKYO -->
                <div class="manga-panel-item">
                  <div class="manga-panel-topbar bar-station">
                    <span class="manga-panel-tag">Panel 1</span>
                    <span>Pertama kali Rin ke Jepang...</span>
                  </div>
                  <div class="manga-panel-art-wrap">
                    <svg viewBox="0 0 700 360" class="manga-panel-svg" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="p1Sky" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#38BDF8"/>
                          <stop offset="60%" stop-color="#BAE6FD"/>
                          <stop offset="100%" stop-color="#F0F9FF"/>
                        </linearGradient>
                        <linearGradient id="p1Building" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#FEF3C7"/>
                          <stop offset="100%" stop-color="#FDE68A"/>
                        </linearGradient>
                        <linearGradient id="p1Jihanki" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stop-color="#3B82F6"/>
                          <stop offset="100%" stop-color="#1D4ED8"/>
                        </linearGradient>
                        <linearGradient id="p1Blossom" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stop-color="#F472B6"/>
                          <stop offset="100%" stop-color="#FDA4AF"/>
                        </linearGradient>
                        <linearGradient id="p1Suitcase" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#94A3B8"/>
                          <stop offset="100%" stop-color="#475569"/>
                        </linearGradient>
                      </defs>

                      <!-- Sky Background -->
                      <rect width="700" height="240" fill="url(#p1Sky)"/>

                      <!-- Tokyo Tower & Distant Skyline -->
                      <path d="M520 220 L532 110 L534 110 L546 220 Z" fill="#FDA4AF" opacity="0.6"/>
                      <line x1="533" y1="110" x2="533" y2="85" stroke="#F43F5E" stroke-width="2" opacity="0.7"/>
                      <rect x="470" y="150" width="35" height="70" fill="#CBD5E1" opacity="0.5"/>
                      <rect x="560" y="160" width="45" height="60" fill="#CBD5E1" opacity="0.5"/>

                      <!-- Clouds -->
                      <ellipse cx="160" cy="65" rx="55" ry="20" fill="#FFFFFF" opacity="0.9"/>
                      <ellipse cx="190" cy="55" rx="40" ry="22" fill="#FFFFFF" opacity="0.9"/>
                      <ellipse cx="420" cy="80" rx="65" ry="22" fill="#FFFFFF" opacity="0.85"/>
                      <ellipse cx="460" cy="70" rx="45" ry="24" fill="#FFFFFF" opacity="0.85"/>

                      <!-- Japanese Houses & Stores Background -->
                      <rect x="0" y="110" width="180" height="110" fill="#F1F5F9"/>
                      <polygon points="-10,110 90,70 190,110" fill="#334155"/>
                      <rect x="25" y="130" width="55" height="50" fill="#FEF08A" stroke="#78350F" stroke-width="2"/>
                      <line x1="52" y1="130" x2="52" y2="180" stroke="#78350F" stroke-width="2"/>
                      <line x1="25" y1="155" x2="80" y2="155" stroke="#78350F" stroke-width="2"/>

                      <rect x="180" y="125" width="220" height="95" fill="url(#p1Building)"/>
                      <polygon points="170,125 290,92 410,125" fill="#1E293B"/>
                      <rect x="200" y="145" width="80" height="75" fill="#FFFFFF" stroke="#9A3412" stroke-width="2"/>
                      <line x1="240" y1="145" x2="240" y2="220" stroke="#9A3412" stroke-width="2"/>
                      <rect x="300" y="145" width="75" height="55" fill="#FEF08A" stroke="#9A3412" stroke-width="2"/>

                      <rect x="400" y="115" width="300" height="105" fill="#E2E8F0"/>
                      <polygon points="390,115 550,80 710,115" fill="#475569"/>

                      <!-- Telephone Pole (Denchu) with Wires -->
                      <rect x="155" y="40" width="8" height="180" fill="#64748B"/>
                      <rect x="140" y="60" width="38" height="5" fill="#475569"/>
                      <rect x="145" y="80" width="28" height="4" fill="#475569"/>
                      <path d="M-20 62 Q155 75 350 64 T720 70" fill="none" stroke="#334155" stroke-width="1.8"/>
                      <path d="M-20 82 Q155 95 400 85 T720 90" fill="none" stroke="#334155" stroke-width="1.4"/>

                      <!-- Street & Sidewalk Ground -->
                      <rect x="0" y="220" width="700" height="140" fill="#94A3B8"/>
                      <rect x="0" y="220" width="700" height="25" fill="#CBD5E1"/>
                      <line x1="0" y1="245" x2="700" y2="245" stroke="#64748B" stroke-width="3"/>
                      <rect x="0" y="238" width="700" height="5" fill="#F59E0B"/>

                      <!-- Vending Machine (Jihanki) on Right -->
                      <rect x="580" y="130" width="65" height="105" rx="5" fill="url(#p1Jihanki)" stroke="#1E3A8A" stroke-width="2"/>
                      <rect x="588" y="140" width="49" height="35" rx="3" fill="#FFFFFF"/>
                      <circle cx="595" cy="150" r="4" fill="#EF4444"/>
                      <circle cx="605" cy="150" r="4" fill="#10B981"/>
                      <circle cx="615" cy="150" r="4" fill="#F59E0B"/>
                      <circle cx="625" cy="150" r="4" fill="#3B82F6"/>
                      <circle cx="595" cy="165" r="4" fill="#8B5CF6"/>
                      <circle cx="605" cy="165" r="4" fill="#06B6D4"/>
                      <circle cx="615" cy="165" r="4" fill="#EC4899"/>
                      <circle cx="625" cy="165" r="4" fill="#10B981"/>
                      <rect x="592" y="205" width="41" height="20" rx="3" fill="#1E293B"/>

                      <!-- Parked City Bicycle -->
                      <circle cx="510" cy="235" r="18" fill="none" stroke="#334155" stroke-width="2.5"/>
                      <circle cx="550" cy="235" r="18" fill="none" stroke="#334155" stroke-width="2.5"/>
                      <path d="M510 235 L530 235 L545 215 L525 215 Z" fill="none" stroke="#0284C7" stroke-width="3"/>
                      <line x1="545" y1="215" x2="550" y2="235" stroke="#0284C7" stroke-width="3"/>
                      <line x1="525" y1="215" x2="520" y2="205" stroke="#334155" stroke-width="3"/>
                      <line x1="515" y1="205" x2="525" y2="205" stroke="#1E293B" stroke-width="4"/>
                      <rect x="546" y="205" width="12" height="10" fill="#E2E8F0" stroke="#475569" stroke-width="1.5"/>

                      <!-- Cherry Blossom Tree on Left -->
                      <path d="M-20 235 Q30 180 50 100 Q60 50 90 20" fill="none" stroke="#78350F" stroke-width="16" stroke-linecap="round"/>
                      <path d="M45 130 Q80 110 110 80" fill="none" stroke="#78350F" stroke-width="8" stroke-linecap="round"/>
                      <circle cx="70" cy="35" r="28" fill="url(#p1Blossom)"/>
                      <circle cx="105" cy="45" r="32" fill="url(#p1Blossom)"/>
                      <circle cx="50" cy="70" r="26" fill="url(#p1Blossom)"/>
                      <circle cx="120" cy="85" r="24" fill="url(#p1Blossom)"/>
                      <circle cx="85" cy="65" r="30" fill="#FBCFE8"/>
                      <!-- Drifting Sakura Petals -->
                      <path d="M140 100 Q150 95 155 105 Q145 115 140 100 Z" fill="#F472B6"/>
                      <path d="M220 120 Q230 115 235 125 Q225 135 220 120 Z" fill="#F472B6"/>
                      <path d="M320 90 Q330 85 335 95 Q325 105 320 90 Z" fill="#FDA4AF"/>

                      <!-- Kenji Character -->
                      <ellipse cx="330" cy="335" rx="42" ry="10" fill="#475569" opacity="0.4"/>
                      <ellipse cx="400" cy="338" rx="22" ry="7" fill="#475569" opacity="0.4"/>

                      <!-- Trolley Suitcase -->
                      <rect x="385" y="270" width="34" height="58" rx="6" fill="url(#p1Suitcase)" stroke="#1E293B" stroke-width="2"/>
                      <line x1="392" y1="270" x2="392" y2="320" stroke="#CBD5E1" stroke-width="2"/>
                      <line x1="412" y1="270" x2="412" y2="320" stroke="#CBD5E1" stroke-width="2"/>
                      <path d="M397 270 L397 235 L407 235 L407 270" fill="none" stroke="#1E293B" stroke-width="3"/>
                      <rect x="394" y="232" width="16" height="5" rx="2" fill="#D9383A"/>
                      <circle cx="392" cy="330" r="5" fill="#1E293B"/>
                      <circle cx="412" cy="330" r="5" fill="#1E293B"/>

                      <!-- Kenji Body -->
                      <rect x="296" y="222" width="22" height="38" rx="8" fill="#B45309" stroke="#78350F" stroke-width="2"/>
                      <path d="M318 275 L310 325 L325 330" fill="none" stroke="#1E3A8A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M336 275 L346 322 L360 326" fill="none" stroke="#1E3A8A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                      <ellipse cx="320" cy="330" rx="12" ry="6" fill="#EF4444"/>
                      <ellipse cx="355" cy="326" rx="12" ry="6" fill="#EF4444"/>

                      <rect x="312" y="215" width="34" height="65" rx="8" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2"/>
                      <polygon points="324,215 334,215 331,250 327,250" fill="#FFFFFF"/>
                      <path d="M320 215 Q318 240 322 265" fill="none" stroke="#B45309" stroke-width="4"/>

                      <path d="M340 225 Q375 235 397 235" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>
                      <path d="M315 225 Q295 240 305 260" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>

                      <circle cx="332" cy="185" r="24" fill="#FFEDD5"/>
                      <ellipse cx="318" cy="192" rx="4" ry="2" fill="#FDA4AF"/>
                      <ellipse cx="344" cy="192" rx="4" ry="2" fill="#FDA4AF"/>
                      <ellipse cx="322" cy="182" rx="3.5" ry="5.5" fill="#1E293B"/>
                      <circle cx="323" cy="180" r="1.5" fill="#FFFFFF"/>
                      <ellipse cx="342" cy="182" rx="3.5" ry="5.5" fill="#1E293B"/>
                      <circle cx="343" cy="180" r="1.5" fill="#FFFFFF"/>
                      <path d="M328 193 Q332 201 336 193 Z" fill="#EF4444"/>

                      <path d="M310 180 Q305 160 328 158 Q355 158 355 180 Q350 166 332 168 Q315 168 310 180 Z" fill="#78350F"/>
                      <path d="M312 170 Q332 150 352 170 Z" fill="#DC2626"/>
                      <path d="M348 168 Q368 165 372 173 Q355 174 348 168 Z" fill="#991B1B"/>

                      <!-- COMIC SPEECH BUBBLE (SINGKAT & JELAS) -->
                      <g transform="translate(190, 20)">
                        <rect x="0" y="0" width="220" height="52" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="120,52 130,64 138,52" fill="#FFFFFF"/>
                        <polyline points="120,52 130,64 138,52" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
                        <line x1="121" y1="52" x2="137" y2="52" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="14" y="20" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#EA580C"> Rin</text>
                        <text x="14" y="38" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="13.5" fill="#0F172A">Wah~ akhirnya di Jepang!</text>
                      </g>
                    </svg>
                    <div class="manga-panel-num-tag">1</div>
                  </div>
                </div>

                <!-- PANEL 2: KEDAI RAMEN (KATAKANA) -->
                <div class="manga-panel-item">
                  <div class="manga-panel-topbar bar-ramen">
                    <span class="manga-panel-tag">Panel 2</span>
                    <span>Kedai Ramen</span>
                  </div>
                  <div class="manga-panel-art-wrap">
                    <svg viewBox="0 0 700 360" class="manga-panel-svg" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="p2Roof" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#334155"/>
                          <stop offset="100%" stop-color="#1E293B"/>
                        </linearGradient>
                        <linearGradient id="p2SignWood" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stop-color="#FDE68A"/>
                          <stop offset="50%" stop-color="#FEF3C7"/>
                          <stop offset="100%" stop-color="#FCD34D"/>
                        </linearGradient>
                        <linearGradient id="p2Lantern" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stop-color="#EF4444"/>
                          <stop offset="60%" stop-color="#DC2626"/>
                          <stop offset="100%" stop-color="#991B1B"/>
                        </linearGradient>
                      </defs>

                      <rect width="700" height="240" fill="#FEF9C3" opacity="0.5"/>

                      <!-- Ramen Storefront -->
                      <rect x="140" y="70" width="420" height="170" fill="#78350F"/>
                      <polygon points="100,70 350,25 600,70" fill="url(#p2Roof)"/>
                      <polygon points="80,80 350,35 620,80" fill="#0F172A"/>

                      <!-- Plang: ラーメン -->
                      <rect x="230" y="80" width="240" height="65" rx="8" fill="url(#p2SignWood)" stroke="#92400E" stroke-width="4"/>
                      <text x="350" y="125" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="36" fill="#78350F" text-anchor="middle" letter-spacing="4">ラーメン</text>

                      <!-- Noren Curtains -->
                      <rect x="220" y="150" width="80" height="65" fill="#1E3A8A"/>
                      <rect x="310" y="150" width="80" height="65" fill="#1E3A8A"/>
                      <rect x="400" y="150" width="80" height="65" fill="#1E3A8A"/>
                      <circle cx="260" cy="180" r="12" fill="none" stroke="#FFFFFF" stroke-width="3"/>
                      <circle cx="350" cy="180" r="12" fill="none" stroke="#FFFFFF" stroke-width="3"/>
                      <circle cx="440" cy="180" r="12" fill="none" stroke="#FFFFFF" stroke-width="3"/>

                      <!-- Lanterns -->
                      <ellipse cx="177" cy="140" rx="22" ry="32" fill="url(#p2Lantern)"/>
                      <text x="177" y="146" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="16" fill="#FEF2F2" text-anchor="middle">拉麺</text>
                      <ellipse cx="527" cy="140" rx="22" ry="32" fill="url(#p2Lantern)"/>
                      <text x="527" y="146" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="16" fill="#FEF2F2" text-anchor="middle">拉麺</text>

                      <!-- Ground -->
                      <rect x="0" y="240" width="700" height="120" fill="#CBD5E1"/>

                      <!-- Stool with Steaming Ramen Bowl -->
                      <rect x="330" y="240" width="40" height="45" rx="3" fill="#B45309"/>
                      <ellipse cx="350" cy="240" rx="25" ry="12" fill="#1E293B"/>
                      <ellipse cx="350" cy="238" rx="21" ry="8" fill="#F59E0B"/>
                      <circle cx="344" cy="237" r="5" fill="#FFFFFF"/>
                      <circle cx="344" cy="237" r="3" fill="none" stroke="#EC4899" stroke-width="1.5"/>
                      <ellipse cx="356" cy="236" rx="4" ry="3" fill="#FFFFFF"/>
                      <circle cx="356" cy="236" r="2" fill="#F97316"/>
                      <path d="M345 228 Q340 215 348 205 Q355 195 348 185" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.8" stroke-linecap="round"/>
                      <path d="M355 228 Q362 215 355 205 Q348 195 356 185" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity="0.8" stroke-linecap="round"/>

                      <!-- Kenji (Bingung) -->
                      <ellipse cx="220" cy="335" rx="32" ry="8" fill="#475569" opacity="0.35"/>
                      <line x1="212" y1="275" x2="208" y2="330" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <line x1="228" y1="275" x2="232" y2="330" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <ellipse cx="206" cy="332" rx="10" ry="5" fill="#EF4444"/>
                      <ellipse cx="234" cy="332" rx="10" ry="5" fill="#EF4444"/>
                      <rect x="204" y="215" width="32" height="62" rx="8" fill="#3B82F6"/>
                      <path d="M206 225 Q188 205 204 180" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>
                      <path d="M234 225 Q245 240 240 260" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>
                      <circle cx="220" cy="182" r="23" fill="#FFEDD5"/>
                      <ellipse cx="210" cy="190" rx="3" ry="2" fill="#FDA4AF"/>
                      <ellipse cx="230" cy="190" rx="3" ry="2" fill="#FDA4AF"/>
                      <circle cx="212" cy="180" r="3.5" fill="#1E293B"/>
                      <circle cx="228" cy="180" r="3.5" fill="#1E293B"/>
                      <path d="M214 195 Q220 192 226 195" fill="none" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
                      <path d="M202 176 Q198 156 220 155 Q242 155 242 176 Z" fill="#78350F"/>
                      <g transform="translate(165, 140)">
                        <circle cx="16" cy="16" r="16" fill="#FEF08A" stroke="#EAB308" stroke-width="2"/>
                        <text x="16" y="23" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="20" fill="#B45309" text-anchor="middle">?</text>
                      </g>

                      <!-- Sensei Tanaka (Menunjuk Plang) -->
                      <ellipse cx="480" cy="335" rx="34" ry="8" fill="#475569" opacity="0.35"/>
                      <line x1="472" y1="270" x2="470" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <line x1="488" y1="270" x2="490" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <ellipse cx="468" cy="332" rx="10" ry="5" fill="#1E293B"/>
                      <ellipse cx="492" cy="332" rx="10" ry="5" fill="#1E293B"/>
                      <rect x="464" y="210" width="34" height="65" rx="8" fill="#15803D" stroke="#14532D" stroke-width="2"/>
                      <polygon points="475,210 487,210 484,240 478,240" fill="#FFFFFF"/>
                      <polygon points="480,215 483,215 482,245 480,245" fill="#DC2626"/>
                      <path d="M466 220 L420 170" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <line x1="422" y1="172" x2="380" y2="135" stroke="#B45309" stroke-width="3.5" stroke-linecap="round"/>
                      <circle cx="379" cy="134" r="4" fill="#DC2626"/>
                      <circle cx="482" cy="178" r="23" fill="#FFEDD5"/>
                      <circle cx="475" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <circle cx="489" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <path d="M478 190 Q482 196 486 190" fill="none" stroke="#B91C1C" stroke-width="2.5" stroke-linecap="round"/>
                      <path d="M464 172 Q460 152 482 152 Q504 152 502 172 Z" fill="#1E293B"/>

                      <!-- BUBBLE RIN -->
                      <g transform="translate(30, 20)">
                        <rect x="0" y="0" width="230" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="170,48 180,60 188,48" fill="#FFFFFF"/>
                        <polyline points="170,48 180,60 188,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="171" y1="48" x2="187" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#EA580C"> Rin</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="12.5" fill="#0F172A">Huruf kotak itu... nggak kebaca!</text>
                      </g>

                      <!-- BUBBLE SENSEI TANAKA -->
                      <g transform="translate(425, 20)">
                        <rect x="0" y="0" width="245" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="70,48 60,60 52,48" fill="#FFFFFF"/>
                        <polyline points="70,48 60,60 52,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="53" y1="48" x2="69" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#D9383A"> Sensei Tanaka</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="12.5" fill="#0F172A">Itu aksara Katakana: ラーメン dibaca ramen.</text>
                      </g>
                    </svg>
                    <div class="manga-panel-num-tag">2</div>
                  </div>
                </div>

                <!-- PANEL 3: STASIUN KERETA (KANJI) -->
                <div class="manga-panel-item">
                  <div class="manga-panel-topbar bar-kanji">
                    <span class="manga-panel-tag">Panel 3</span>
                    <span>Stasiun Kereta</span>
                  </div>
                  <div class="manga-panel-art-wrap">
                    <svg viewBox="0 0 700 360" class="manga-panel-svg" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="p3Train" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#F8FAFC"/>
                          <stop offset="100%" stop-color="#E2E8F0"/>
                        </linearGradient>
                      </defs>

                      <rect width="700" height="150" fill="#E0F2FE"/>
                      <rect x="0" y="0" width="700" height="28" fill="#334155"/>

                      <!-- Plang: 東京 -->
                      <g transform="translate(200, 35)">
                        <line x1="50" y1="-10" x2="50" y2="10" stroke="#0F172A" stroke-width="3"/>
                        <line x1="250" y1="-10" x2="250" y2="10" stroke="#0F172A" stroke-width="3"/>
                        <rect x="0" y="10" width="300" height="78" rx="8" fill="#FFFFFF" stroke="#1E293B" stroke-width="3"/>
                        <rect x="10" y="18" width="280" height="7" fill="#10B981" rx="2"/>
                        <text x="150" y="56" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="34" fill="#0F172A" text-anchor="middle" letter-spacing="8">東京</text>
                        <text x="150" y="74" font-family="'Noto Sans JP', sans-serif" font-weight="700" font-size="12" fill="#475569" text-anchor="middle">とうきょう • TOKYO</text>
                      </g>

                      <!-- Train -->
                      <rect x="420" y="125" width="300" height="145" rx="12" fill="url(#p3Train)" stroke="#334155" stroke-width="3"/>
                      <rect x="420" y="185" width="300" height="18" fill="#10B981"/>
                      <rect x="440" y="140" width="70" height="38" rx="5" fill="#38BDF8" stroke="#0369A1" stroke-width="2"/>
                      <rect x="530" y="140" width="70" height="38" rx="5" fill="#38BDF8" stroke="#0369A1" stroke-width="2"/>

                      <!-- Platform -->
                      <rect x="0" y="240" width="700" height="120" fill="#94A3B8"/>
                      <rect x="0" y="255" width="700" height="14" fill="#F59E0B"/>

                      <!-- Kenji Lompat Senang -->
                      <ellipse cx="210" cy="340" rx="28" ry="7" fill="#475569" opacity="0.3"/>
                      <path d="M202 265 L190 295 L180 290" fill="none" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <path d="M218 265 L230 295 L242 290" fill="none" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <rect x="195" y="200" width="30" height="65" rx="8" fill="#3B82F6"/>
                      <path d="M198 215 L170 175" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>
                      <path d="M222 215 L250 175" fill="none" stroke="#FFEDD5" stroke-width="8" stroke-linecap="round"/>
                      <circle cx="210" cy="165" r="23" fill="#FFEDD5"/>
                      <polygon points="202,160 204,164 208,164 205,167 206,171 202,168 198,171 199,167 196,164 200,164" fill="#EAB308"/>
                      <polygon points="218,160 220,164 224,164 221,167 222,171 218,168 214,171 215,167 212,164 216,164" fill="#EAB308"/>
                      <path d="M205 174 Q210 183 215 174 Z" fill="#DC2626"/>
                      <path d="M192 160 Q188 140 210 138 Q232 138 230 160 Z" fill="#78350F"/>

                      <!-- Sensei Jempol Ganda -->
                      <ellipse cx="360" cy="335" rx="32" ry="8" fill="#475569" opacity="0.35"/>
                      <line x1="352" y1="270" x2="350" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <line x1="368" y1="270" x2="370" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <rect x="344" y="210" width="34" height="65" rx="8" fill="#15803D" stroke="#14532D" stroke-width="2"/>
                      <path d="M346 220 Q330 230 332 215" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <circle cx="332" cy="212" r="5" fill="#FFEDD5"/>
                      <path d="M376 220 Q392 230 390 215" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <circle cx="390" cy="212" r="5" fill="#FFEDD5"/>
                      <circle cx="362" cy="178" r="23" fill="#FFEDD5"/>
                      <circle cx="355" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <circle cx="369" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <path d="M358 190 Q362 196 366 190" fill="none" stroke="#B91C1C" stroke-width="2.5" stroke-linecap="round"/>
                      <path d="M344 172 Q340 152 362 152 Q384 152 382 172 Z" fill="#1E293B"/>

                      <!-- BUBBLE RIN -->
                      <g transform="translate(20, 18)">
                        <rect x="0" y="0" width="225" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="150,48 160,60 170,48" fill="#FFFFFF"/>
                        <polyline points="150,48 160,60 170,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="151" y1="48" x2="169" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#EA580C"> Rin</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="12.5" fill="#0F172A">Yang ini aku bisa baca! Tokyo!</text>
                      </g>

                      <!-- BUBBLE SENSEI TANAKA -->
                      <g transform="translate(425, 18)">
                        <rect x="0" y="0" width="245" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="40,48 30,60 24,48" fill="#FFFFFF"/>
                        <polyline points="40,48 30,60 24,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="25" y1="48" x2="39" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#D9383A"> Sensei Tanaka</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="12.5" fill="#0F172A">Itu aksara Kanji, tiap lambang memiliki makna.</text>
                      </g>
                    </svg>
                    <div class="manga-panel-num-tag">3</div>
                  </div>
                </div>

                <!-- PANEL 4: RESTORAN SUSHI (HIRAGANA) -->
                <div class="manga-panel-item">
                  <div class="manga-panel-topbar bar-sushi">
                    <span class="manga-panel-tag">Panel 4</span>
                    <span>Kedai Sushi</span>
                  </div>
                  <div class="manga-panel-art-wrap">
                    <svg viewBox="0 0 700 360" class="manga-panel-svg" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="p4Noren" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stop-color="#166534"/>
                          <stop offset="100%" stop-color="#14532D"/>
                        </linearGradient>
                        <linearGradient id="p4Wood" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stop-color="#D97706"/>
                          <stop offset="50%" stop-color="#FBBF24"/>
                          <stop offset="100%" stop-color="#B45309"/>
                        </linearGradient>
                      </defs>

                      <rect width="700" height="230" fill="#FEF3C7" opacity="0.4"/>
                      <rect x="150" y="80" width="400" height="160" fill="#78350F"/>
                      <polygon points="110,80 350,38 590,80" fill="#1E293B"/>

                      <!-- Plang: すし -->
                      <rect x="250" y="85" width="200" height="60" rx="6" fill="url(#p4Wood)" stroke="#78350F" stroke-width="3"/>
                      <text x="350" y="128" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="36" fill="#78350F" text-anchor="middle" letter-spacing="8">すし</text>

                      <!-- Noren & Lantern -->
                      <rect x="230" y="150" width="75" height="60" fill="url(#p4Noren)"/>
                      <rect x="315" y="150" width="75" height="60" fill="url(#p4Noren)"/>
                      <rect x="400" y="150" width="75" height="60" fill="url(#p4Noren)"/>
                      <ellipse cx="195" cy="140" rx="18" ry="26" fill="#DC2626"/>
                      <text x="195" y="146" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="14" fill="#FFFFFF" text-anchor="middle">寿し</text>

                      <!-- Ground & Counter -->
                      <rect x="0" y="240" width="700" height="120" fill="#E2E8F0"/>
                      <rect x="420" y="225" width="90" height="35" rx="4" fill="#B45309"/>
                      <rect x="430" y="220" width="70" height="10" rx="2" fill="#FDE68A" stroke="#78350F" stroke-width="1.5"/>
                      <rect x="435" y="213" width="18" height="9" rx="3" fill="#EA580C"/>
                      <rect x="458" y="213" width="18" height="9" rx="3" fill="#B91C1C"/>
                      <rect x="479" y="213" width="18" height="9" rx="3" fill="#EAB308"/>

                      <!-- Kenji Pusing (Mata Spiral) -->
                      <ellipse cx="230" cy="335" rx="34" ry="8" fill="#475569" opacity="0.35"/>
                      <line x1="222" y1="275" x2="216" y2="330" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <line x1="238" y1="275" x2="244" y2="330" stroke="#1E3A8A" stroke-width="11" stroke-linecap="round"/>
                      <rect x="214" y="215" width="32" height="62" rx="8" fill="#3B82F6"/>
                      <path d="M216 230 L205 200 L212 192" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <path d="M244 230 L255 200 L248 192" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <circle cx="230" cy="182" r="23" fill="#FFEDD5"/>
                      <!-- Spiral eyes -->
                      <path d="M220 180 A3 3 0 0 1 223 183 A5 5 0 0 1 217 184 A7 7 0 0 1 224 176" fill="none" stroke="#1E293B" stroke-width="2"/>
                      <path d="M236 180 A3 3 0 0 1 239 183 A5 5 0 0 1 233 184 A7 7 0 0 1 240 176" fill="none" stroke="#1E293B" stroke-width="2"/>
                      <path d="M224 196 Q228 193 232 196 Q236 199 240 196" fill="none" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
                      <ellipse cx="230" cy="150" rx="16" ry="6" fill="none" stroke="#EAB308" stroke-width="2"/>
                      <path d="M212 176 Q208 156 230 155 Q252 155 252 176 Z" fill="#78350F"/>

                      <!-- Sensei Senyum Ramah -->
                      <ellipse cx="360" cy="335" rx="32" ry="8" fill="#475569" opacity="0.35"/>
                      <line x1="352" y1="270" x2="350" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <line x1="368" y1="270" x2="370" y2="330" stroke="#334155" stroke-width="11" stroke-linecap="round"/>
                      <rect x="344" y="210" width="34" height="65" rx="8" fill="#15803D" stroke="#14532D" stroke-width="2"/>
                      <path d="M346 220 Q290 220 252 222" fill="none" stroke="#FFEDD5" stroke-width="7" stroke-linecap="round"/>
                      <circle cx="362" cy="178" r="23" fill="#FFEDD5"/>
                      <circle cx="355" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <circle cx="369" cy="177" r="7" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <path d="M352 176 Q355 172 358 176" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <path d="M366 176 Q369 172 372 176" fill="none" stroke="#0F172A" stroke-width="2.5"/>
                      <path d="M358 190 Q362 196 366 190" fill="none" stroke="#B91C1C" stroke-width="2.5" stroke-linecap="round"/>
                      <path d="M344 172 Q340 152 362 152 Q384 152 382 172 Z" fill="#1E293B"/>

                      <!-- BUBBLE RIN -->
                      <g transform="translate(25, 20)">
                        <rect x="0" y="0" width="230" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="160,48 170,60 178,48" fill="#FFFFFF"/>
                        <polyline points="160,48 170,60 178,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="161" y1="48" x2="177" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#EA580C"> Rin</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="12.5" fill="#0F172A">Bentuk melengkung ini aksara apa?</text>
                      </g>

                      <!-- BUBBLE SENSEI TANAKA -->
                      <g transform="translate(425, 20)">
                        <rect x="0" y="0" width="245" height="48" rx="12" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.5"/>
                        <polygon points="50,48 40,60 32,48" fill="#FFFFFF"/>
                        <polyline points="50,48 40,60 32,48" stroke="#1E293B" stroke-width="2.5"/>
                        <line x1="33" y1="48" x2="49" y2="48" stroke="#FFFFFF" stroke-width="3"/>
                        <text x="12" y="19" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11" fill="#D9383A"> Sensei Tanaka</text>
                        <text x="12" y="36" font-family="'Plus Jakarta Sans', sans-serif" font-weight="700" font-size="12.5" fill="#0F172A">Itu Hiragana, aksara fonetik dasar Jepang.</text>
                      </g>
                    </svg>
                    <div class="manga-panel-num-tag">4</div>
                  </div>
                </div>

              </div>

                            <!-- Catatan Penjelasan Sensei Tanaka (Matching Screenshot 2) -->
              <div class="manga-teacher-note">
                <div class="manga-teacher-avatar">
                  <img src="/img/avatar_tanaka.svg" alt="Sensei Tanaka" />
                </div>
                <div class="manga-teacher-body">
                  <div class="manga-teacher-title">Catatan Sensei Tanaka</div>
                  <div class="manga-teacher-text">
                    <strong>びよういん</strong> = salon kecantikan<br>
                    <strong>びょういん</strong> = rumah sakit<br><br>
                    Vokal panjang (<strong>ょ</strong> vs <strong>よ</strong>) mengubah arti kata.<br>
                    Satu kalimat Jepang memadukan tiga aksara: <strong>Kanji</strong>, <strong>Hiragana</strong>, dan <strong>Katakana</strong>.
                  </div>
                </div>
              </div>
            </div>
          </div>

                    <!-- STEP 3: 3 JENIS HURUF (AESTHETIC ACCORDING TO SCREENSHOT 1) -->
          <div class="lesson-step-content" id="step-content-huruf">
            <div class="huruf-header-section">
              <div class="huruf-header-text">
                <h2>3 jenis huruf</h2>
                <div class="huruf-subtitle">
                  Tulisan Jepang = <span class="hl-kanji">kanji</span> + <span class="hl-hira">hiragana</span> + <span class="hl-kata">katakana</span>
                </div>
              </div>

              <!-- Mascot Cat Sensei with Speech Bubble -->
              <div class="huruf-mascot-wrap">
                <div class="mascot-speech-bubble">
                  Ketiganya muncul dalam satu kalimat!
                </div>
                <svg class="mascot-cat-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" onclick="speakJapanese('日本語の文字は、漢字とひらがなとカタカナです')" title="Ketuk Sensei Cat untuk dengar suara!">
                  <!-- Ears -->
                  <polygon points="28,25 45,5 54,32" fill="#EA580C" stroke="#9A3412" stroke-width="2.5" stroke-linejoin="round"/>
                  <polygon points="34,22 44,11 50,28" fill="#FDBA74"/>
                  <polygon points="92,25 75,5 66,32" fill="#EA580C" stroke="#9A3412" stroke-width="2.5" stroke-linejoin="round"/>
                  <polygon points="86,22 76,11 70,28" fill="#FDBA74"/>
                  <!-- Head -->
                  <ellipse cx="60" cy="52" rx="42" ry="34" fill="#FB923C" stroke="#9A3412" stroke-width="2.5"/>
                  <!-- Forehead Stripes -->
                  <path d="M60 22 L60 33" stroke="#9A3412" stroke-width="2.5" stroke-linecap="round"/>
                  <path d="M52 25 L55 34" stroke="#9A3412" stroke-width="2" stroke-linecap="round"/>
                  <path d="M68 25 L65 34" stroke="#9A3412" stroke-width="2" stroke-linecap="round"/>
                  <!-- Cheeks / Muzzle -->
                  <ellipse cx="53" cy="62" rx="10" ry="7" fill="#FFF7ED"/>
                  <ellipse cx="67" cy="62" rx="10" ry="7" fill="#FFF7ED"/>
                  <polygon points="60,57 56,53 64,53" fill="#BE123C"/>
                  <path d="M57 60 Q60 64 63 60" stroke="#7C2D12" stroke-width="1.8" fill="none" stroke-linecap="round"/>
                  <!-- Eyeglasses -->
                  <circle cx="45" cy="48" r="11" fill="none" stroke="#1E293B" stroke-width="2.8"/>
                  <circle cx="75" cy="48" r="11" fill="none" stroke="#1E293B" stroke-width="2.8"/>
                  <line x1="56" y1="48" x2="64" y2="48" stroke="#1E293B" stroke-width="2.8"/>
                  <line x1="34" y1="46" x2="26" y2="44" stroke="#1E293B" stroke-width="2.5"/>
                  <line x1="86" y1="46" x2="94" y2="44" stroke="#1E293B" stroke-width="2.5"/>
                  <!-- Eyes inside glasses -->
                  <circle cx="45" cy="48" r="4.5" fill="#1E293B"/>
                  <circle cx="43" cy="46" r="1.5" fill="#FFFFFF"/>
                  <circle cx="75" cy="48" r="4.5" fill="#1E293B"/>
                  <circle cx="73" cy="46" r="1.5" fill="#FFFFFF"/>
                  <!-- Whiskers -->
                  <line x1="28" y1="58" x2="14" y2="55" stroke="#7C2D12" stroke-width="1.8" stroke-linecap="round"/>
                  <line x1="28" y1="63" x2="14" y2="65" stroke="#7C2D12" stroke-width="1.8" stroke-linecap="round"/>
                  <line x1="92" y1="58" x2="106" y2="55" stroke="#7C2D12" stroke-width="1.8" stroke-linecap="round"/>
                  <line x1="92" y1="63" x2="106" y2="65" stroke="#7C2D12" stroke-width="1.8" stroke-linecap="round"/>
                  <!-- Body & Vest -->
                  <path d="M38 82 Q60 76 82 82 L88 116 Q60 120 32 116 Z" fill="#92400E" stroke="#78350F" stroke-width="2"/>
                  <!-- Shirt collar & Tie -->
                  <polygon points="60,82 54,76 66,76" fill="#FFFFFF"/>
                  <polygon points="60,82 57,98 60,102 63,98" fill="#DC2626"/>
                  <!-- Book in Right Arm -->
                  <rect x="22" y="88" width="28" height="26" rx="3" fill="#3B82F6" stroke="#1E3A8A" stroke-width="1.8" transform="rotate(-15 22 88)"/>
                  <line x1="26" y1="94" x2="44" y2="89" stroke="#DBEAFE" stroke-width="2" transform="rotate(-15 22 88)"/>
                  <line x1="26" y1="100" x2="44" y2="95" stroke="#DBEAFE" stroke-width="2" transform="rotate(-15 22 88)"/>
                  <circle cx="38" cy="98" r="6" fill="#FB923C"/>
                  <!-- Pointer Stick in Left Arm -->
                  <line x1="84" y1="92" x2="114" y2="28" stroke="#78350F" stroke-width="3.5" stroke-linecap="round"/>
                  <circle cx="114" cy="28" r="3.5" fill="#F59E0B"/>
                  <circle cx="84" cy="92" r="6" fill="#FB923C"/>
                </svg>
              </div>
            </div>

            <!-- Frame Showcase: 3 Cards + Sentence Circles -->
            <div class="huruf-showcase-box">
              <div class="huruf-3cards-grid">
                <!-- Kanji Card -->
                <div class="huruf-main-card card-kanji" onclick="speakJapanese('かんじ')">
                  <div class="huruf-big-char">字</div>
                  <div class="huruf-card-title">Kanji</div>
                  <div class="huruf-role-pill">Menunjukkan arti</div>
                </div>

                <!-- Hiragana Card -->
                <div class="huruf-main-card card-hiragana" onclick="speakJapanese('ひらがな')">
                  <div class="huruf-big-char">あ</div>
                  <div class="huruf-card-title">Hiragana</div>
                  <div class="huruf-role-pill">Menulis tata bahasa &amp; kata asli Jepang</div>
                </div>

                <!-- Katakana Card -->
                <div class="huruf-main-card card-katakana" onclick="speakJapanese('カタカナ')">
                  <div class="huruf-big-char">ア</div>
                  <div class="huruf-card-title">Katakana</div>
                  <div class="huruf-role-pill">Menulis kata serapan asing</div>
                </div>
              </div>

              <!-- Combined Sentence Showcase in Frame -->
              <div class="huruf-combined-box">
                <div class="huruf-combined-label">Ketiga jenis huruf dipakai bersama: Makan ramen di Tokyo.</div>
                <div class="huruf-chars-flex">
                  <span class="char-circle-item c-kanji" title="Kanji: Tou" onclick="speakJapanese('とう')">東</span>
                  <span class="char-circle-item c-kanji" title="Kanji: Kyou" onclick="speakJapanese('きょう')">京</span>
                  <span class="char-circle-item c-hira" title="Hiragana: de" onclick="speakJapanese('で')">で</span>
                  <span class="char-circle-item c-kata" title="Katakana: ra" onclick="speakJapanese('ラ')">ラ</span>
                  <span class="char-circle-item c-kata" title="Katakana: tanda panjang ー" onclick="speakJapanese('ー')">ー</span>
                  <span class="char-circle-item c-kata" title="Katakana: me" onclick="speakJapanese('メ')">メ</span>
                  <span class="char-circle-item c-kata" title="Katakana: n" onclick="speakJapanese('ン')">ン</span>
                  <span class="char-circle-item c-hira" title="Hiragana: o" onclick="speakJapanese('を')">を</span>
                  <span class="char-circle-item c-kanji" title="Kanji: ta" onclick="speakJapanese('た')">食</span>
                  <span class="char-circle-item c-hira" title="Hiragana: be" onclick="speakJapanese('べ')">べ</span>
                  <span class="char-circle-item c-hira" title="Hiragana: ma" onclick="speakJapanese('ま')">ま</span>
                  <span class="char-circle-item c-hira" title="Hiragana: su" onclick="speakJapanese('す')">す</span>
                  <span class="char-circle-item c-punct">。</span>
                </div>
              </div>
            </div>

            <!-- 3 Informational Chips Row -->
            <div class="huruf-chips-row">
              <div class="huruf-info-chip">
                <span></span>
                <span>Romaji ≠ huruf Jepang</span>
              </div>
              <div class="huruf-info-chip">
                <span></span>
                <span>46 hiragana, 46 katakana</span>
              </div>
              <div class="huruf-info-chip">
                <span>#1</span>
                <span>Mulai dari hiragana</span>
              </div>
            </div>

            <!-- 3 Expandable Rows with "Lihat contoh" -->
            <div class="huruf-rows-list">
              <!-- Row 1: Kanji -->
              <div class="huruf-row-card row-kanji">
                <div class="huruf-row-header" onclick="toggleHurufExamples('kanji')">
                  <div class="huruf-row-left">
                    <div class="huruf-circle-badge">字</div>
                    <div class="huruf-row-info">
                      <h4>Kanji</h4>
                      <p>Menunjukkan arti • Rumit, mirip huruf Mandarin</p>
                    </div>
                  </div>
                  <button class="btn-toggle-examples" id="btn-toggle-kanji">
                    <span>Lihat contoh</span>
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
                <div class="huruf-examples-panel" id="panel-examples-kanji">
                  <div class="huruf-examples-grid">
                    <div class="huruf-example-chip" onclick="speakJapanese('にほん')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">日本</span>
                        <span class="ex-meaning">Nihon • Jepang</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('やま')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">山</span>
                        <span class="ex-meaning">Yama • Gunung</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('かわ')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">川</span>
                        <span class="ex-meaning">Kawa • Sungai</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('みず')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">水</span>
                        <span class="ex-meaning">Mizu • Air</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Row 2: Hiragana -->
              <div class="huruf-row-card row-hiragana">
                <div class="huruf-row-header" onclick="toggleHurufExamples('hiragana')">
                  <div class="huruf-row-left">
                    <div class="huruf-circle-badge">あ</div>
                    <div class="huruf-row-info">
                      <h4>Hiragana</h4>
                      <p>Menulis tata bahasa &amp; kata asli Jepang • Bulat dan melengkung</p>
                    </div>
                  </div>
                  <button class="btn-toggle-examples" id="btn-toggle-hiragana">
                    <span>Lihat contoh</span>
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
                <div class="huruf-examples-panel" id="panel-examples-hiragana">
                  <div class="huruf-examples-grid">
                    <div class="huruf-example-chip" onclick="speakJapanese('ありがとう')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">ありがとう</span>
                        <span class="ex-meaning">Arigatou • Terima kasih</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('こんにちは')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">こんにちは</span>
                        <span class="ex-meaning">Konnichiwa • Halo</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('さようなら')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">さようなら</span>
                        <span class="ex-meaning">Sayounara • Selamat tinggal</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('ねこ')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">ねこ</span>
                        <span class="ex-meaning">Neko • Kucing</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Row 3: Katakana -->
              <div class="huruf-row-card row-katakana">
                <div class="huruf-row-header" onclick="toggleHurufExamples('katakana')">
                  <div class="huruf-row-left">
                    <div class="huruf-circle-badge">ア</div>
                    <div class="huruf-row-info">
                      <h4>Katakana</h4>
                      <p>Menulis kata serapan asing • Kotak, runcing, garisnya lurus</p>
                    </div>
                  </div>
                  <button class="btn-toggle-examples" id="btn-toggle-katakana">
                    <span>Lihat contoh</span>
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
                <div class="huruf-examples-panel" id="panel-examples-katakana">
                  <div class="huruf-examples-grid">
                    <div class="huruf-example-chip" onclick="speakJapanese('ラーメン')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">ラーメン</span>
                        <span class="ex-meaning">Raamen • Ramen</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('コーヒー')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">コーヒー</span>
                        <span class="ex-meaning">Koohii • Kopi</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('アニメ')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">アニメ</span>
                        <span class="ex-meaning">Anime • Animasi</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                    <div class="huruf-example-chip" onclick="speakJapanese('テレビ')">
                      <div class="ex-text-wrap">
                        <span class="ex-japanese">テレビ</span>
                        <span class="ex-meaning">Terebi • Televisi</span>
                      </div>
                      <button class="ex-speaker-btn">Audio: </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- STEP 4: BEDAH KALIMAT (AESTHETIC ACCORDING TO SCREENSHOT 2 + INTERACTIVE FEATURES) -->
          <div class="lesson-step-content" id="step-content-kalimat">
            <div class="kalimat-step-header">
              <span class="kalimat-step-tag">Langkah 4 • Kalimat</span>
              <h2 class="kalimat-step-title">Tiga jenis huruf dalam satu kalimat</h2>
              <p class="kalimat-step-desc">Tekan tombol di bawah untuk menyorot satu jenis huruf saja, lalu lihat tugas masing-masing.</p>
            </div>

            <!-- Big Interactive Sentence Card -->
            <div class="kalimat-hero-box">
              <div class="kalimat-toolbar">
                <button class="btn-tool-pill" id="furigana-toggle-btn" onclick="toggleFurigana()" title="Sembunyikan atau tampilkan cara baca kanji">
                  <span>読</span>
                  <span id="furigana-toggle-label">Furigana: ON</span>
                </button>
                <button class="btn-tool-pill" onclick="speakJapanese('とうきょうで ラーメンを たべます')" title="Dengarkan pelafalan penuh kalimat ini">
                  <span>Audio: </span>
                  <span>Dengar Pelafalan Kalimat</span>
                </button>
              </div>

              <!-- Sentence Bubbles Row -->
              <div class="kalimat-chars-container">
                <!-- Group 1: 東京 (Kanji) -->
                <div class="kalimat-word-group" data-word="tokyo" onclick="highlightWordInSentence('tokyo'); speakJapanese('とうきょう');">
                  <div class="kalimat-char-bubble k-kanji" data-type="kanji" title="Kanji: Tou">
                    <span class="furigana-ruby">とう</span>
                    <span>東</span>
                  </div>
                  <div class="kalimat-char-bubble k-kanji" data-type="kanji" title="Kanji: Kyou">
                    <span class="furigana-ruby">きょう</span>
                    <span>京</span>
                  </div>
                </div>

                <!-- Group 2: で (Hiragana) -->
                <div class="kalimat-word-group" data-word="de" onclick="highlightWordInSentence('de'); speakJapanese('で');">
                  <div class="kalimat-char-bubble k-hira" data-type="hiragana" title="Hiragana: de">
                    <span>で</span>
                  </div>
                </div>

                <!-- Group 3: ラーメン (Katakana) -->
                <div class="kalimat-word-group" data-word="ramen" onclick="highlightWordInSentence('ramen'); speakJapanese('ラーメン');">
                  <div class="kalimat-char-bubble k-kata" data-type="katakana" title="Katakana: ra">
                    <span>ラ</span>
                  </div>
                  <div class="kalimat-char-bubble k-kata" data-type="katakana" title="Katakana: ー">
                    <span>ー</span>
                  </div>
                  <div class="kalimat-char-bubble k-kata" data-type="katakana" title="Katakana: me">
                    <span>メ</span>
                  </div>
                  <div class="kalimat-char-bubble k-kata" data-type="katakana" title="Katakana: n">
                    <span>ン</span>
                  </div>
                </div>

                <!-- Group 4: を (Hiragana) -->
                <div class="kalimat-word-group" data-word="o" onclick="highlightWordInSentence('o'); speakJapanese('を');">
                  <div class="kalimat-char-bubble k-hira" data-type="hiragana" title="Hiragana: o">
                    <span>を</span>
                  </div>
                </div>

                <!-- Group 5: 食 (Kanji) -->
                <div class="kalimat-word-group" data-word="tabe" onclick="highlightWordInSentence('tabe'); speakJapanese('た');">
                  <div class="kalimat-char-bubble k-kanji" data-type="kanji" title="Kanji: ta">
                    <span class="furigana-ruby">た</span>
                    <span>食</span>
                  </div>
                </div>

                <!-- Group 6: べます (Hiragana) -->
                <div class="kalimat-word-group" data-word="masu" onclick="highlightWordInSentence('masu'); speakJapanese('べます');">
                  <div class="kalimat-char-bubble k-hira" data-type="hiragana" title="Hiragana: be">
                    <span>べ</span>
                  </div>
                  <div class="kalimat-char-bubble k-hira" data-type="hiragana" title="Hiragana: ma">
                    <span>ま</span>
                  </div>
                  <div class="kalimat-char-bubble k-hira" data-type="hiragana" title="Hiragana: su">
                    <span>す</span>
                  </div>
                </div>

                <div class="kalimat-char-bubble k-punct">。</div>
              </div>

              <!-- Sentence Romaji and Meaning -->
              <div class="kalimat-meta-wrap">
                <div class="kalimat-romaji-text">Tokyo de ramen o tabemasu.</div>
                <h3 class="kalimat-arti-text">Makan ramen di Tokyo.</h3>
              </div>
            </div>

            <!-- Filter Buttons Bar (Matching Screenshot 2) -->
            <div class="kalimat-filter-pills">
              <button class="btn-filter-tag active" data-filter="all" onclick="filterSentenceScript('all')">
                Semua
              </button>
              <button class="btn-filter-tag" data-filter="kanji" onclick="filterSentenceScript('kanji')">
                Hanya kanji
              </button>
              <button class="btn-filter-tag" data-filter="hiragana" onclick="filterSentenceScript('hiragana')">
                Hanya hiragana
              </button>
              <button class="btn-filter-tag" data-filter="katakana" onclick="filterSentenceScript('katakana')">
                Hanya katakana
              </button>
            </div>

            <!-- 6 Detailed Breakdown Cards (Matching Screenshot 2) -->
            <div class="kalimat-breakdown-list">
              <!-- Item 1: 東京 -->
              <div class="kalimat-breakdown-card" data-type="kanji" data-word="tokyo" onclick="highlightWordInSentence('tokyo'); speakJapanese('とうきょう');">
                <div class="breakdown-badge-pill pill-kanji"><ruby>東京<rt>とうきょう</rt></ruby></div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-kanji">kanji</span> • Nama tempat, ditulis dengan kanji. Setiap kanji punya arti: 東 = timur, 京 = ibu kota.
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('とうきょう');" title="Dengar pelafalan">Audio: </button>
              </div>

              <!-- Item 2: で -->
              <div class="kalimat-breakdown-card" data-type="hiragana" data-word="de" onclick="highlightWordInSentence('de'); speakJapanese('で');">
                <div class="breakdown-badge-pill pill-hiragana">で</div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-hiragana">hiragana</span> • Kata kecil yang berarti "di", tapi letaknya sesudah nama tempat (Tokyo de = di Tokyo). Unsur tata bahasa ditulis dengan hiragana.
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('で');" title="Dengar pelafalan">Audio: </button>
              </div>

              <!-- Item 3: ラーメン -->
              <div class="kalimat-breakdown-card" data-type="katakana" data-word="ramen" onclick="highlightWordInSentence('ramen'); speakJapanese('ラーメン');">
                <div class="breakdown-badge-pill pill-katakana">ラーメン</div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-katakana">katakana</span> • Ramen adalah kata dari luar negeri yang masuk ke Jepang, jadi ditulis dengan katakana. ー adalah tanda bunyi panjang (ra → raa).
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('ラーメン');" title="Dengar pelafalan">Audio: </button>
              </div>

              <!-- Item 4: を -->
              <div class="kalimat-breakdown-card" data-type="hiragana" data-word="o" onclick="highlightWordInSentence('o'); speakJapanese('を');">
                <div class="breakdown-badge-pill pill-hiragana">を</div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-hiragana">hiragana</span> • Kata kecil penanda "apa yang dimakan", ditulis dengan hiragana.
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('を');" title="Dengar pelafalan">Audio: </button>
              </div>

              <!-- Item 5: 食 -->
              <div class="kalimat-breakdown-card" data-type="kanji" data-word="tabe" onclick="highlightWordInSentence('tabe'); speakJapanese('た');">
                <div class="breakdown-badge-pill pill-kanji"><ruby>食<rt>た</rt></ruby></div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-kanji">kanji</span> • Artinya "makan", ditulis dengan kanji.
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('たべる');" title="Dengar pelafalan">Audio: </button>
              </div>

              <!-- Item 6: べます -->
              <div class="kalimat-breakdown-card" data-type="hiragana" data-word="masu" onclick="highlightWordInSentence('masu'); speakJapanese('べます');">
                <div class="breakdown-badge-pill pill-hiragana">べます</div>
                <div class="breakdown-text-body">
                  <span class="breakdown-script-tag tag-hiragana">hiragana</span> • Bagian akhir kata kerja (menunjukkan bentuk sopan dan waktu), ditulis dengan hiragana.
                </div>
                <button class="btn-breakdown-speaker" onclick="event.stopPropagation(); speakJapanese('べます');" title="Dengar pelafalan">Audio: </button>
              </div>
            </div>

            <!-- Gamified Interactive Mini Challenge -->
            <div class="kalimat-challenge-card">
              <div class="challenge-header">
                
                <span>Tantangan Cepat: Uji Pemahaman Aksara</span>
              </div>
              <div class="challenge-question">
                Mengapa kata <strong>「ラーメン」 (Ramen)</strong> harus ditulis menggunakan huruf Katakana dan bukan Hiragana?
              </div>
              <div class="challenge-options-grid">
                <button class="btn-challenge-opt" onclick="checkMiniChallenge(this, false, 'Kurang tepat. Ramen bukan makanan tradisional kuno, melainkan adaptasi mie gandum dari luar negeri.')">
                  A. Karena ramen adalah makanan tradisional kuno para kaisar Jepang.
                </button>
                <button class="btn-challenge-opt" onclick="checkMiniChallenge(this, true, 'Tepat sekali! Katakana difungsikan khusus untuk menyerap kosakata luar negeri atau internasional.')">
                  B. Karena ramen adalah kata serapan dari luar negeri yang masuk dan populer di Jepang.
                </button>
                <button class="btn-challenge-opt" onclick="checkMiniChallenge(this, false, 'Bukan itu alasannya. Makanan asli Jepang seperti udon (うどん) tetap ditulis dengan Hiragana.')">
                  C. Karena semua menu mie wajib ditulis dengan huruf Katakana.
                </button>
              </div>
              <div class="challenge-feedback-box" id="mini-challenge-feedback"></div>
            </div>
          </div>


          <!-- STEP 5: ROMAJI -->
          <div class="lesson-step-content" id="step-content-romaji">
            <div style="margin-bottom:1.5rem;">
              <span class="badge-pill-sub">Langkah 5 • Alfabet Latin</span>
              <h2 style="font-size:1.6rem; font-weight:700; color:var(--text); margin:0.4rem 0 0.2rem;">Kedudukan Romaji dalam Bahasa Jepang</h2>
              <p style="color:var(--text-soft); font-size:0.92rem;">Romaji (ローマ字) adalah transkripsi bunyi aksara Jepang ke huruf latin (a, b, c...)</p>
            </div>

            <div style="background:var(--surface-subtle, #FAF7F2); border:1px solid var(--surface-border, #E8DEC8); border-radius:14px; padding:1.4rem 1.6rem; margin-bottom:1.5rem;">
              <h3 style="font-family:'Shippori Mincho', serif; font-size:1.15rem; font-weight:700; color:var(--ink, #1F2421); margin:0 0 0.8rem 0;">Catatan Penting untuk Siswa di Kelas:</h3>
              <p style="color:var(--ink-soft, #5C554E); line-height:1.6; margin-bottom:1rem;">
                Meskipun Romaji mudah dibaca, masyarakat Jepang <strong>tidak pernah menggunakan Romaji</strong> untuk komunikasi resmi atau buku bacaan. Romaji hanya berfungsi sebagai:
              </p>
              <ul style="margin-left:1.5rem; color:var(--ink-soft, #5C554E); line-height:1.7; margin-bottom:1.2rem;">
                <li>Alat bantu input keyboard saat mengetik di smartphone dan laptop.</li>
                <li>Rambu petunjuk jalur kereta cepat bagi turis mancanegara.</li>
                <li>Jembatan fonetik di pertemuan awal sebelum siswa menghafal aksara sejati.</li>
              </ul>
              <div style="background:#FFFFFF; border:1px solid var(--surface-border, #E8DEC8); border-radius:10px; padding:0.9rem 1.1rem; color:var(--ink, #1F2421); font-size:0.88rem; line-height:1.5;">
                <strong style="color:var(--hue-0-solid, #B33E2B);">Kunci Sukses:</strong> Untuk fasih membaca teks bahasa Jepang asli, jangan terlalu lama bergantung pada Romaji. Di Pelajaran 2, kita akan langsung menaklukkan <strong>Hiragana</strong> bersama-sama!
              </div>
            </div>
          </div>

          <!-- STEP 6: SOAL QUEST ORISINAL -->
          <div class="lesson-step-content" id="step-content-kuis">
            <div style="margin-bottom:1.5rem;">
              <span class="badge-pill-brand">Langkah 6 • Tantangan Quest Kelas</span>
              <h2 style="font-size:1.6rem; font-weight:700; color:var(--text); margin:0.4rem 0 0.2rem;">Quest Evaluasi: Uji Pemahamanmu!</h2>
              <p style="color:var(--text-soft); font-size:0.92rem;">Jawab 3 soal tantangan orisinal berikut untuk mengklaim reward poin pembelajaran.</p>
            </div>

                        <!-- Wadah Soal Dinamis dari Database Guru / SQLite -->
            <div id="dynamic-quests-container">
              <!-- Soal Quest Bersih Terpadu Scroll ke Bawah -->
              <div class="quest-card quest-box" data-quest-id="1" data-explanation="Dalam percakapan, Sensei Tanaka menjelaskan bahwa kata 東京 ditulis dengan Kanji, sedangkan ラーメン ditulis dengan Katakana." data-points="25">
                <div class="quest-illustration-card">
                  <img src="/img/comic_station.svg" class="quest-illustration-img" alt="Papan Stasiun Tokyo" draggable="false" />
                </div>
                <div class="quest-card-header">
                  <span class="quest-q-num">Soal 1</span>
                  <span class="quest-q-content" style="font-size:1.22rem; font-weight:700; line-height:1.5;">
                    Dengarkan percakapan antara Rin dan Sensei Tanaka di depan stasiun. Berdasarkan penjelasan sensei, aksara apakah yang digunakan untuk menulis kata 「東京」(Tōkyō)?
                  </span>
                </div>
                <div class="chokai-audio-player">
                  <button type="button" class="btn-chokai-play" onclick="playChokaiAudio(this, '先生、駅前の看板に「東京ラーメン」と書いてありますが、ぜんぶ同じ種類の文字ですか？……いいえ、違いますよ。「東京」は漢字で、「ラーメン」はカタカナで書かれていますよ。……なるほど、外国から来た言葉だからカタカナなんですね！')">
                    <span class="chokai-play-label">Putar Audio Percakapan</span>
                  </button>
                  <div class="chokai-audio-hint">Dengarkan percakapan audio untuk menjawab pertanyaan di bawah.</div>
                </div>
                <div class="quest-pill-options">
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="1" onclick="handleQuestOptionClick(this, event)">
                    <span>Kanji (漢字): Aksara lambang makna asal Tiongkok</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Katakana (カタカナ): Aksara serapan luar negeri</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Hiragana (ひらがな): Aksara tata bahasa asli Jepang</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Romaji: Aksara alfabet latin</span>
                  </button>
                </div>
                <div class="quest-feedback-box"></div>
              </div>

              <div class="quest-card quest-box" data-quest-id="2" data-explanation="Rin dan gurunya membahas penulisan すし dengan aksara Hiragana yang berkarakter melengkung lentur khas Jepang." data-points="25">
                <div class="quest-card-header">
                  <span class="quest-q-num">Soal 2</span>
                  <span class="quest-q-content" style="font-size:1.22rem; font-weight:700; line-height:1.5;">
                    Dengarkan percakapan belajar menulis berikut. Ciri aksara apa yang sedang dibahas saat Rin menulis kata 「すし」 (Sushi)?
                  </span>
                </div>
                <div class="chokai-audio-player">
                  <button type="button" class="btn-chokai-play" onclick="playChokaiAudio(this, 'りんは今、ひらがなを練習しているの？……はい！「すし」の「す」と「し」を書いています。曲がり角が多くて柔らかい形ですね！……そうですね、それが日本のひらがなの特徴ですよ。')">
                    <span class="chokai-play-label">Putar Audio Percakapan</span>
                  </button>
                  <div class="chokai-audio-hint">Dengarkan percakapan audio untuk menjawab pertanyaan di bawah.</div>
                </div>
                <div class="quest-pill-options">
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="1" onclick="handleQuestOptionClick(this, event)">
                    <span>Hiragana: Berbentuk garis melengkung lentur asli Jepang</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Kanji: Berasal dari guratan simbol makna</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Katakana: Bergaris kaku dan lurus tegas</span>
                  </button>
                  <button type="button" class="quest-pill-btn quest-opt-btn" data-correct="0" onclick="handleQuestOptionClick(this, event)">
                    <span>Romaji: Ditulis dengan alfabet latin</span>
                  </button>
                </div>
                <div class="quest-feedback-box"></div>
              </div>
            </div>

            <div class="step-bottom-nav">
              <button class="btn-step-prev" onclick="setLessonStep('romaji')">
                <svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="15 18 9 12 15 6"/></svg>
                <span>Huruf Romaji</span>
              </button>
              <button class="btn-step-next" style="background:var(--green);" onclick="finishCurrentLesson()">
                <span>Tuntaskan Quest Pelajaran </span>
                <svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            </div>
          </div>

                    <!-- STEP 7: SELESAI -->
          <div class="lesson-step-content" id="step-content-selesai">
            <div class="celebrate-card">
              <div class="celebrate-badge-tag">Pencapaian Modul</div>
              <h2 class="celebrate-title">Modul Selesai Dikuasai</h2>
              <div class="celebrate-module-name">Pelajaran 1: Misteri 3 Aksara (Kanji, Hiragana, &amp; Katakana)</div>
              <p class="celebrate-desc">
                Anda telah menuntaskan seluruh materi, komik, dan latihan pada modul ini dengan baik.
              </p>

              <div class="celebrate-reward-pill">
                <div class="celebrate-reward-item">
                  <span class="celebrate-reward-label">Status</span>
                  <span class="celebrate-reward-val">Tuntas</span>
                </div>
                <div class="celebrate-reward-item">
                  <span class="celebrate-reward-label">Evaluasi</span>
                  <span class="celebrate-reward-val highlight">KKM 70</span>
                </div>
                <div class="celebrate-reward-item">
                  <span class="celebrate-reward-label">Tingkat</span>
                  <span class="celebrate-reward-val">Modul Dasar</span>
                </div>
              </div>

              <div class="celebrate-actions">
                <button type="button" class="btn-celebrate-primary" onclick="openLesson(2)">
                  <span>Lanjut Pelajaran 2: Salam Ramah &amp; Sumimasen</span>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                </button>

                <div class="celebrate-sub-actions">
                  <button type="button" class="btn-celebrate-secondary" onclick="setLessonStep('kuis')">
                    <span>Review Pembahasan Kuis</span>
                  </button>
                  <button type="button" class="btn-celebrate-secondary" onclick="closeLessonToCatalog()">
                    <span>Daftar Modul Kurikulum</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          </div>
          </div>
        </div>
      </div>
@endsection
