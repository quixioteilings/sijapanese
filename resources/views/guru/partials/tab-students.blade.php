
    <!-- ==============================================
         TAB 4: PANTAUAN SISWA & REKAP PENILAIAN LATIHAN
         ============================================== -->
    <div class="guru-tab-content" id="guru-tab-students">
      <div class="master-card">
        <div class="master-card-header">
          <div class="master-card-title">
            <h3>Pantauan Penilaian Latihan &amp; Kemajuan Siswa</h3>
          </div>
        </div>

        <!-- SUB-NAVIGASI PENILAIAN & SISWA -->
        <div class="guru-subtabs-bar" role="tablist">
          <button type="button" class="guru-subtab-btn is-active" id="btn-subnav-assessments" role="tab" onclick="switchStudentSubTab('assessments')">
            <span>Rekap Penilaian</span>
          </button>
          <button type="button" class="guru-subtab-btn" id="btn-subnav-students" role="tab" onclick="switchStudentSubTab('students')">
            <span>Daftar &amp; Biodata Siswa</span>
          </button>
        </div>

        <!-- ==============================================
             SUB-PANEL 1: REKAP PENILAIAN LATIHAN SISWA
             ============================================== -->
        <div id="subpanel-assessments">
          <!-- KPI MINI RINGKASAN PENILAIAN KELAS -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:1rem; margin-bottom:1.4rem;">
            <div style="background:#EFF4F8; border:1px solid #D5E2EC; border-radius:12px; padding:1rem 1.2rem;">
              <div style="font-size:0.78rem; font-weight:700; color:var(--guru-indigo); text-transform:uppercase;">Rata-rata Nilai Kelas</div>
              <div style="font-size:1.8rem; font-weight:700; color:var(--guru-indigo); margin:0.2rem 0;">{{ $stats['class_avg_score'] ?? 0 }} <span style="font-size:0.95rem; color:var(--guru-text-muted);">/ 100</span></div>
              <div style="font-size:0.75rem; color:var(--guru-text-soft); font-weight:600;">Skala evaluasi akademik</div>
            </div>
            <div style="background:#F0F6F2; border:1px solid #D4E5D9; border-radius:12px; padding:1rem 1.2rem;">
              <div style="font-size:0.78rem; font-weight:700; color:var(--guru-matcha); text-transform:uppercase;">Tingkat Kelulusan</div>
              <div style="font-size:1.8rem; font-weight:700; color:var(--guru-matcha); margin:0.2rem 0;">{{ $stats['pass_rate'] ?? 100 }}%</div>
              <div style="font-size:0.75rem; color:var(--guru-text-soft); font-weight:600;">Siswa mencapai KKM (&ge;60)</div>
            </div>
            <div style="background:#FDF7EF; border:1px solid #F5E0C9; border-radius:12px; padding:1rem 1.2rem;">
              <div style="font-size:0.78rem; font-weight:700; color:var(--guru-amber); text-transform:uppercase;">Total Latihan Selesai</div>
              <div style="font-size:1.8rem; font-weight:700; color:var(--guru-amber); margin:0.2rem 0;">{{ $stats['total_assessments'] ?? 0 }}</div>
              <div style="font-size:0.75rem; color:var(--guru-text-soft); font-weight:600;">Pengerjaan modul diserahkan</div>
            </div>
            <div style="background:#FAF1EE; border:1px solid #F1D6CF; border-radius:12px; padding:1rem 1.2rem;">
              <div style="font-size:0.78rem; font-weight:700; color:var(--guru-primary); text-transform:uppercase;">Perlu Bimbingan / Remedial</div>
              <div style="font-size:1.8rem; font-weight:700; color:var(--guru-primary); margin:0.2rem 0;">{{ $stats['remedial_count'] ?? 0 }}</div>
              <div style="font-size:0.75rem; color:var(--guru-text-soft); font-weight:600;">Skor di bawah 60</div>
            </div>
          </div>

          <!-- TOOLBAR FILTER PENILAIAN LATIHAN -->
          <div class="master-toolbar-row">
            <div class="toolbar-search-box">
              <input type="text" id="search-assessment-input" class="form-control" placeholder="Cari nama murid, judul materi latihan..." oninput="filterAssessmentsTable()" />
            </div>
            <div class="toolbar-filter-group">
              <label>Filter Siswa:</label>
              <select id="filter-assessment-student" class="form-control" onchange="filterAssessmentsTable()">
                <option value="all">Semua Siswa</option>
                @foreach($students as $std)
                <option value="{{ $std->id }}">{{ $std->name }}</option>
                @endforeach
              </select>
            </div>
            <div class="toolbar-filter-group">
              <label>Grade / Predikat:</label>
              <select id="filter-assessment-grade" class="form-control" onchange="filterAssessmentsTable()">
                <option value="all">Semua Grade</option>
                <option value="A">Grade A (Sangat Baik: 85 - 100)</option>
                <option value="B">Grade B (Baik: 70 - 84)</option>
                <option value="C">Grade C (Cukup: 60 - 69)</option>
                <option value="D">Grade D / Remedial (&lt; 60)</option>
              </select>
            </div>
            <div class="toolbar-filter-group">
              <label>Sortir:</label>
              <select id="sort-assessment-select" class="form-control" onchange="filterAssessmentsTable()">
                <option value="newest">Terbaru Diserahkan</option>
                <option value="score-desc">Nilai Tertinggi (100 - 0)</option>
                <option value="score-asc">Nilai Terendah</option>
                <option value="correct-desc">Jawaban Benar Terbanyak</option>
              </select>
            </div>
            <div class="toolbar-count-badge">
              Menampilkan <span id="assessment-count-display">{{ isset($assessments) ? $assessments->count() : 0 }}</span> Data Nilai
            </div>
          </div>

          <!-- TABEL HASIL PENILAIAN LATIHAN SISWA -->
          <div class="guru-table-wrap">
            <table class="guru-table" id="assessments-table">
              <thead>
                <tr>
                  <th style="width:130px;">Waktu Pengerjaan</th>
                  <th>Nama Murid</th>
                  <th>Materi / Latihan</th>
                  <th style="text-align:center;">Hasil Jawaban (Benar / Salah)</th>
                  <th style="text-align:center; width:110px;">Nilai Akhir</th>
                  <th style="text-align:center; width:90px;">Grade</th>
                  <th style="text-align:center; width:130px;">Status Evaluasi</th>
                </tr>
              </thead>
              <tbody id="assessments-table-body">
                @forelse($assessments ?? [] as $asm)
                <tr class="assessment-table-row" data-id="{{ $asm->id }}" data-student-id="{{ $asm->user_id }}" data-name="{{ strtolower($asm->user->name ?? '') }}" data-title="{{ strtolower($asm->exercise_title) }}" data-score="{{ $asm->score }}" data-correct="{{ $asm->correct_count }}" data-grade="{{ $asm->grade }}" data-status="{{ $asm->status }}">
                  <td style="color:var(--guru-text-soft); font-size:0.82rem; white-space:nowrap;">
                    <strong style="color:var(--guru-text); display:block;">{{ $asm->created_at ? $asm->created_at->format('d M Y') : 'Hari ini' }}</strong>
                    <span>{{ $asm->created_at ? $asm->created_at->format('H:i') . ' WIB' : '-' }}</span>
                  </td>
                  <td>
                    <div style="display:flex; align-items:center; gap:0.65rem;">
                      <div style="width:36px; height:36px; border-radius:50%; overflow:hidden; flex-shrink:0; border:1px solid var(--guru-border); background:#FAF8F5; display:flex; align-items:center; justify-content:center;">
                        @php
                          $sAv = $asm->user->avatar ?? 'img/avatar_default.svg';
                        @endphp
                        @if(str_contains($sAv, '/') || str_contains($sAv, '.svg') || str_contains($sAv, '.png'))
                          <img src="{{ asset($sAv) }}" alt="{{ $asm->user->name ?? 'Siswa' }}" style="width:100%; height:100%; object-fit:cover;" />
                        @else
                          <span>{{ $sAv }}</span>
                        @endif
                      </div>
                      <div>
                        <strong style="color:var(--guru-text); display:block;">{{ $asm->user->name ?? 'Murid' }}</strong>
                        <span style="font-size:0.75rem; color:var(--guru-text-soft);">{{ $asm->user->email ?? '' }}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style="font-weight:700; color:var(--guru-text);">{{ $asm->exercise_title }}</div>
                    @if($asm->lesson)
                      <span style="display:inline-block; margin-top:3px; font-size:0.72rem; padding:2px 8px; border-radius:8px; background:#EFF4F8; color:var(--guru-indigo); border:1px solid #D5E2EC; font-weight:700;">
                        {{ strtoupper($asm->lesson->level->code ?? 'N5') }} &bull; Modul {{ $asm->lesson->lesson_number }}
                      </span>
                    @endif
                  </td>
                  <td style="text-align:center;">
                    <div style="display:inline-flex; align-items:center; gap:6px;">
                      <!-- Badge Benar -->
                      <span style="background:#F0F6F2; color:#5A8F69; border:1px solid #D4E5D9; font-weight:700; font-size:0.8rem; padding:0.25rem 0.65rem; border-radius:8px;" title="{{ $asm->correct_count }} Jawaban Benar">
                        <span>{{ $asm->correct_count }} Benar</span>
                      </span>
                      <!-- Badge Salah -->
                      <span style="background:{{ $asm->wrong_count > 0 ? '#FAF1EE' : '#FAF8F5' }}; color:{{ $asm->wrong_count > 0 ? '#B33E2B' : 'var(--guru-text-muted)' }}; border:1px solid {{ $asm->wrong_count > 0 ? '#F1D6CF' : 'var(--guru-border)' }}; font-weight:700; font-size:0.8rem; padding:0.25rem 0.65rem; border-radius:8px;" title="{{ $asm->wrong_count }} Jawaban Salah">
                        <span>{{ $asm->wrong_count }} Salah</span>
                      </span>
                    </div>
                    <div style="font-size:0.72rem; color:var(--guru-text-muted); margin-top:3px;">
                      Total: {{ $asm->total_questions }} Soal
                    </div>
                  </td>
                  <td style="text-align:center;">
                    <div style="font-size:1.15rem; font-weight:700; color:{{ $asm->score >= 70 ? 'var(--guru-matcha)' : ($asm->score >= 60 ? 'var(--guru-amber)' : 'var(--guru-primary)') }};">
                      {{ $asm->score }} <span style="font-size:0.78rem; font-weight:700; color:var(--guru-text-muted);">/ 100</span>
                    </div>
                  </td>
                  <td style="text-align:center;">
                    <span style="display:inline-flex; align-items:center; justify-content:center; width:34px; height:34px; border-radius:50%; font-weight:700; font-size:1.05rem; background:{{ $asm->grade === 'A' ? '#F0F6F2' : ($asm->grade === 'B' ? '#EFF4F8' : ($asm->grade === 'C' ? '#FDF7EF' : '#FAF1EE')) }}; color:{{ $asm->grade === 'A' ? 'var(--guru-matcha)' : ($asm->grade === 'B' ? 'var(--guru-indigo)' : ($asm->grade === 'C' ? 'var(--guru-amber)' : 'var(--guru-primary)')) }}; border:1px solid {{ $asm->grade === 'A' ? '#D4E5D9' : ($asm->grade === 'B' ? '#D5E2EC' : ($asm->grade === 'C' ? '#F5E0C9' : '#F1D6CF')) }};">
                      {{ $asm->grade }}
                    </span>
                  </td>
                  <td style="text-align:center; white-space:nowrap;">
                    @if($asm->status === 'lulus')
                      <span style="display:inline-flex; align-items:center; justify-content:center; white-space:nowrap; padding:0.3rem 0.8rem; font-size:0.78rem; font-weight:700; border-radius:8px; background:#F0F6F2; color:#437856; border:1px solid #D0E4D7;">Lulus KKM</span>
                    @else
                      <span style="display:inline-flex; align-items:center; justify-content:center; white-space:nowrap; padding:0.3rem 0.8rem; font-size:0.78rem; font-weight:700; border-radius:8px; background:#FAF1EE; color:#9A3F31; border:1px solid #E5B8AE;">Remedial</span>
                    @endif
                  </td>
                </tr>
                @empty
                <tr>
                  <td colspan="7" style="text-align:center; padding:3rem 2rem; color:#94A3B8;">
                    <p style="font-size:1rem; font-weight:700; margin-bottom:0.4rem;">Belum ada riwayat pengerjaan latihan dari murid.</p>
                    <p style="font-size:0.82rem; margin:0;">Saat siswa mengerjakan kuis quest atau latihan di web siswa, seluruh nilai, rincian benar, dan salah akan otomatis tercatat di sini.</p>
                  </td>
                </tr>
                @endforelse
              </tbody>
            </table>
          </div>
        </div>

        <!-- ==============================================
             SUB-PANEL 2: DAFTAR AKUN SISWA & KELOLA BIODATA
             ============================================== -->
        <div id="subpanel-students" style="display:none;">
          <!-- TOOLBAR PENCARIAN, FILTER KELAS/JURUSAN & TAMBAH SISWA -->
          <div class="students-crud-toolbar">
            <div class="students-toolbar-grid">
              <div class="students-toolbar-field">
                <label for="search-student-input">Cari Siswa</label>
                <input type="text" id="search-student-input" class="form-control" placeholder="Nama, email, atau NIS..." oninput="filterStudentsTable()" />
              </div>
              <div class="students-toolbar-field">
                <label for="filter-student-class">Kelas</label>
                <select id="filter-student-class" class="form-control" onchange="filterStudentsTable()">
                  <option value="all">Semua Kelas</option>
                  <option value="Kelas 10">Kelas 10</option>
                  <option value="Kelas 11">Kelas 11</option>
                  <option value="Kelas 12">Kelas 12</option>
                  <option value="Kelas 13">Kelas 13</option>
                </select>
              </div>
              <div class="students-toolbar-field">
                <label for="filter-student-major">Jurusan</label>
                <select id="filter-student-major" class="form-control" onchange="filterStudentsTable()">
                  <option value="all">Semua Jurusan</option>
                  @foreach(\App\Models\User::MAJOR_OPTIONS as $mCode => $mLabel)
                  <option value="{{ $mCode }}">{{ $mCode }} - {{ preg_replace('/\s*\([^)]*\)$/', '', $mLabel) }}</option>
                  @endforeach
                </select>
              </div>
              <div class="students-toolbar-field">
                <label for="sort-student-select">Sortir</label>
                <select id="sort-student-select" class="form-control" onchange="filterStudentsTable()">
                  <option value="class-major">Kelas &amp; Jurusan</option>
                  <option value="name-asc">Nama Siswa (A - Z)</option>
                  <option value="name-desc">Nama Siswa (Z - A)</option>
                  <option value="assessments-desc">Latihan Terbanyak</option>
                  <option value="lessons-desc">Materi Selesai Terbanyak</option>
                </select>
              </div>
            </div>
            <div class="students-toolbar-actions">
              <div class="toolbar-count-badge">
                Menampilkan <span id="student-count-display">{{ $students->count() }}</span> Siswa
              </div>
              <button type="button" class="btn-guru-primary" id="btn-add-student" onclick="openAddStudentModal()" style="padding:0.55rem 1.05rem; font-size:0.84rem; border-radius:8px;">
                + Tambah Siswa
              </button>
            </div>
          </div>

          <div class="guru-table-wrap">
            <table class="guru-table" id="students-table">
              <thead>
                <tr>
                  <th style="width:52px;">No</th>
                  <th>Siswa</th>
                  <th>NIS / NISN</th>
                  <th>Kelas &amp; Jurusan</th>
                  <th>Latihan &amp; Nilai</th>
                  <th>Materi Selesai</th>
                  <th style="width:150px; text-align:right;">Aksi</th>
                </tr>
              </thead>
              <tbody id="students-table-body">
                @forelse($students as $idx => $std)
                @php
                  $stdAvg = $std->average_assessment_score;
                  $stdAssCount = $std->assessments ? $std->assessments->count() : 0;
                  $stdClass = $std->class_room ?: 'Kelas 10';
                  $stdMajor = $std->major ?: '';
                  $stdLessonsCount = is_array($std->completed_lessons) ? count($std->completed_lessons) : 0;
                @endphp
                <tr class="student-table-row"
                    data-rank="{{ $idx + 1 }}"
                    data-id="{{ $std->id }}"
                    data-name="{{ strtolower($std->name) }}"
                    data-email="{{ strtolower($std->email) }}"
                    data-reg="{{ strtolower($std->reg_no ?? '') }}"
                    data-class="{{ $stdClass }}"
                    data-major="{{ $stdMajor }}"
                    data-score="{{ $stdAvg ?? 0 }}"
                    data-assessments="{{ $stdAssCount }}"
                    data-lessons="{{ $stdLessonsCount }}">
                  <td class="student-row-num">
                    <strong>#{{ $idx + 1 }}</strong>
                  </td>
                  <td>
                    <div style="display:flex; align-items:center; gap:0.65rem;">
                      <div style="width:36px; height:36px; border-radius:50%; overflow:hidden; flex-shrink:0; border:1px solid var(--guru-border); background:#FAF8F5; display:flex; align-items:center; justify-content:center;">
                        @php
                          $stdAv = $std->avatar ?? 'img/avatar_default.svg';
                        @endphp
                        @if(str_contains($stdAv, '/') || str_contains($stdAv, '.svg') || str_contains($stdAv, '.png'))
                          <img src="{{ asset($stdAv) }}" alt="{{ $std->name }}" loading="lazy" decoding="async" style="width:100%; height:100%; object-fit:cover;" />
                        @else
                          <span>{{ $stdAv }}</span>
                        @endif
                      </div>
                      <div>
                        <strong style="color:var(--guru-text); display:block;">{{ $std->name }}</strong>
                        <span style="font-size:0.78rem; color:var(--guru-text-soft);">{{ $std->email }}</span>
                      </div>
                    </div>
                  </td>
                  <td style="color:var(--guru-text-soft); font-size:0.84rem; font-weight:600;">
                    {{ $std->reg_no ?: '-' }}
                  </td>
                  <td>
                    <div style="display:flex; flex-wrap:wrap; gap:0.35rem; align-items:center;">
                      <span style="background:#FAF4EE; color:#2B211E; border:1px solid #DFD7C8; font-size:0.76rem; font-weight:700; padding:0.2rem 0.55rem; border-radius:6px;">{{ $stdClass }}</span>
                      @if($stdMajor)
                        <span style="background:#EFF4F8; color:#2E5169; border:1px solid #D1DFE9; font-size:0.76rem; font-weight:700; padding:0.2rem 0.55rem; border-radius:6px;">{{ $stdMajor }}</span>
                      @else
                        <span style="color:var(--guru-text-muted); font-size:0.76rem;">-</span>
                      @endif
                    </div>
                  </td>
                  <td>
                    <div style="display:flex; flex-direction:column; gap:0.2rem;">
                      <span style="font-size:0.82rem; color:var(--guru-text);"><strong>{{ $stdAssCount }}</strong> Selesai</span>
                      @if($stdAvg !== null)
                        <span style="display:inline-block; width:fit-content; background:{{ $stdAvg >= 70 ? '#F0F6F2' : '#FDF7EF' }}; color:{{ $stdAvg >= 70 ? 'var(--guru-matcha)' : 'var(--guru-amber)' }}; border:1px solid {{ $stdAvg >= 70 ? '#D4E5D9' : '#F5E0C9' }}; font-weight:700; font-size:0.76rem; padding:0.12rem 0.5rem; border-radius:6px;">
                          Rata-rata {{ $stdAvg }} / 100
                        </span>
                      @else
                        <span style="color:var(--guru-text-muted); font-size:0.76rem;">Belum ada latihan</span>
                      @endif
                    </div>
                  </td>
                  <td>
                    <strong>{{ $stdLessonsCount }}</strong> Modul
                  </td>
                  <td style="text-align:right; white-space:nowrap;">
                    <div style="display:inline-flex; gap:0.4rem; justify-content:flex-end;">
                      <button type="button"
                              class="btn-preset"
                              style="padding:0.35rem 0.7rem; font-size:0.78rem; border-radius:7px;"
                              data-id="{{ $std->id }}"
                              data-name="{{ $std->name }}"
                              data-email="{{ $std->email }}"
                              data-reg="{{ $std->reg_no ?? '' }}"
                              data-class="{{ $stdClass }}"
                              data-major="{{ $stdMajor ?: 'RPL' }}"
                              data-gender="{{ $std->gender ?: 'Laki-laki (MALE)' }}"
                              onclick="openEditStudentModal(this)">
                        Edit
                      </button>
                      <button type="button"
                              class="btn-preset"
                              style="padding:0.35rem 0.7rem; font-size:0.78rem; border-radius:7px; color:#9A3F31; border-color:#E5B8AE; background:#FAF1EE;"
                              onclick="deleteStudent({{ $std->id }}, '{{ addslashes($std->name) }}')">
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
                @empty
                <tr>
                  <td colspan="7" style="text-align:center; padding:2rem; color:#94A3B8;">
                    Belum ada murid yang terdaftar.
                  </td>
                </tr>
                @endforelse
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
