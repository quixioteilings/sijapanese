
    <!-- ==============================================
         TAB 5: KELOLA MINI GAMES & BANK SOAL GAME
         ============================================== -->
    <div class="guru-tab-content" id="guru-tab-minigames">
      <div class="master-card">
        <div class="master-card-header">
          <div class="master-card-title">
            <h3>Pusat Pengaturan Mini Games &amp; Bank Soal Kosakata</h3>
          </div>
          <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
            <button type="button" class="btn-preset" onclick="resetAdminGameDefault()" style="color:#DC2626; border-color:#FECACA;" title="Reset seluruh bank soal kosakata ke bawaan database">Reset Database Soal</button>
            <button type="button" class="btn-guru-primary" onclick="openAddGameQuestionModal()">
              <span>+ Tambah Soal Kosakata</span>
            </button>
          </div>
        </div>

        <div class="admin-minigames-wrap">
          <!-- Game Selection Chips -->
          <div class="admin-games-selector" id="admin-games-selector">
            <button type="button" class="admin-game-chip active" id="chip-game-kana-blast" onclick="switchAdminGameTab('kana-blast')">
              <span>Kana Blast</span>
            </button>
            <button type="button" class="admin-game-chip" id="chip-game-sky-defense" onclick="switchAdminGameTab('sky-defense')">
              <span>Sky Atk Defense</span>
            </button>
            <button type="button" class="admin-game-chip" id="chip-game-flash-card" onclick="switchAdminGameTab('flash-card')">
              <span>Flash Card</span>
            </button>
            <button type="button" class="admin-game-chip" id="chip-game-memory-match" onclick="switchAdminGameTab('memory-match')">
              <span>Pasangkan Kata</span>
            </button>
            <button type="button" class="admin-game-chip" id="chip-game-speed-quiz" onclick="switchAdminGameTab('speed-quiz')">
              <span>Speed Quiz</span>
            </button>
            <button type="button" class="admin-game-chip" id="chip-game-word-builder" onclick="switchAdminGameTab('word-builder')">
              <span>Word Builder</span>
            </button>
          </div>

          <!-- Game Dynamic Details Panel -->
          <div class="admin-game-details" id="admin-game-details">
            <!-- Dynamically populated by JS renderAdminGameView() -->
          </div>
        </div>
      </div>
    </div>

