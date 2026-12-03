
function recordLastAksaraType(type) {
  try {
    localStorage.setItem('sijapanese_last_aksara_type', type);
  } catch (e) {}
}
window.recordLastAksaraType = recordLastAksaraType;

function initAksaraNavLinks() {
  let lastType = 'hiragana';
  try {
    lastType = localStorage.getItem('sijapanese_last_aksara_type') || 'hiragana';
  } catch (e) {}
  const targetUrl = (lastType === 'katakana') ? '/aksara/katakana' : '/aksara/hiragana';

  document.querySelectorAll('a[data-page="aksara"]').forEach(a => {
    a.href = targetUrl;
  });
}

// ====================================================
// にほんごGO! - Main App Logic & Educational Engine
// ====================================================

// Strict scroll restoration override: mencegah browser melompat ke tengah halaman saat refresh
if (typeof window !== 'undefined') {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }
  window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
  });
}

// ===== STATE =====
let state = {
  score: 0,
  learnedHiragana: new Set(),
  learnedKatakana: new Set(),
  learnedVocab: new Set(),
  currentModalChar: null,
  currentModalType: null,
  currentHiraganaFilter: 'Semua',
  currentKatakanaFilter: 'Semua',
};

// ===== MASTER SAVE DATA & PERSISTENCE ENGINE =====
const MASTER_SAVE_KEY = 'sijapanese_master_save';
let lastSavedTime = null;

function getMasterSavePayload() {
  return {
    version: 2,
    appName: 'SIJapanese',
    savedAt: new Date().toISOString(),
    score: state.score || 0,
    learnedHiragana: [...state.learnedHiragana],
    learnedKatakana: [...state.learnedKatakana],
    learnedVocab: [...state.learnedVocab],
    monsterStats: {
      highScore: (typeof msState !== 'undefined' && msState.highScore) ? msState.highScore : 0,
      totalKills: (typeof msState !== 'undefined' && msState.totalKills) ? msState.totalKills : 0,
      recordMaxCombo: (typeof msState !== 'undefined' && msState.recordMaxCombo) ? msState.recordMaxCombo : 0,
    },
    blastStats: {
      highScore: (typeof blastState !== 'undefined' && blastState.highScore) ? blastState.highScore : 0,
    }
  };
}

function loadState() {
  try {
    // 1. Try master save key
    const rawMaster = localStorage.getItem(MASTER_SAVE_KEY);
    let loaded = null;
    if (rawMaster) {
      loaded = JSON.parse(rawMaster);
    } else {
      // 2. Legacy fallback
      const rawLegacy = localStorage.getItem('sijapanese_data') || localStorage.getItem('nihongoGO');
      if (rawLegacy) {
        loaded = JSON.parse(rawLegacy);
      }
    }

    if (loaded) {
      state.score = typeof loaded.score === 'number' ? loaded.score : 0;
      state.learnedHiragana = new Set(Array.isArray(loaded.learnedHiragana) ? loaded.learnedHiragana : []);
      state.learnedKatakana = new Set(Array.isArray(loaded.learnedKatakana) ? loaded.learnedKatakana : []);
      state.learnedVocab = new Set(Array.isArray(loaded.learnedVocab) ? loaded.learnedVocab : []);

      if (loaded.monsterStats && typeof msState !== 'undefined') {
        msState.highScore = loaded.monsterStats.highScore || 0;
        msState.totalKills = loaded.monsterStats.totalKills || 0;
        msState.recordMaxCombo = loaded.monsterStats.recordMaxCombo || 0;
      }
      if (loaded.blastStats && typeof blastState !== 'undefined') {
        blastState.highScore = loaded.blastStats.highScore || 0;
      }

      lastSavedTime = loaded.savedAt ? new Date(loaded.savedAt) : new Date();
    } else {
      lastSavedTime = new Date();
    }
  } catch (e) {
    console.warn('Gagal memuat save data:', e);
    lastSavedTime = new Date();
  }
  updateSaveStatusUI();
}

function saveState() {
  try {
    const payload = getMasterSavePayload();
    localStorage.setItem(MASTER_SAVE_KEY, JSON.stringify(payload));
    
    // Mirror to legacy keys for maximum compatibility
    localStorage.setItem('sijapanese_data', JSON.stringify({
      score: payload.score,
      learnedHiragana: payload.learnedHiragana,
      learnedKatakana: payload.learnedKatakana,
      learnedVocab: payload.learnedVocab,
    }));
    if (payload.monsterStats) {
      localStorage.setItem('msStats', JSON.stringify(payload.monsterStats));
    }
    if (payload.blastStats) {
      localStorage.setItem('blastStats', JSON.stringify(payload.blastStats));
    }

    lastSavedTime = new Date();
    updateSaveStatusUI();
  } catch (e) {
    console.warn('Gagal menyimpan save data:', e);
  }
}

function updateSaveStatusUI() {
  const el = document.getElementById('save-timestamp-display');
  if (!el) return;
  if (!lastSavedTime) {
    el.textContent = 'Terakhir disimpan: Otomatis tersimpan';
    return;
  }
  const timeStr = lastSavedTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  el.textContent = `Terakhir disimpan: Hari ini pukul ${timeStr}`;
}

// ===== EXPORT (BACKUP) SAVE DATA =====
function exportSaveData() {
  try {
    const payload = getMasterSavePayload();
    const jsonStr = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10);
    const timeStr = now.toTimeString().slice(0, 8).replace(/:/g, '');
    a.href = url;
    a.download = `SIJapanese_Backup_${dateStr}_${timeStr}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 200);
    showToast('File kemajuan berhasil dicadangkan ke komputer!', 'success');
  } catch (err) {
    showToast('Gagal mencadangkan file.', 'error');
  }
}

// ===== IMPORT (RESTORE) SAVE DATA =====
function triggerImportSave() {
  const input = document.getElementById('save-file-input');
  if (input) input.click();
}

function handleImportSave(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!data || typeof data.score !== 'number') {
        throw new Error('Format file tidak dikenali.');
      }

      state.score = data.score || 0;
      state.learnedHiragana = new Set(Array.isArray(data.learnedHiragana) ? data.learnedHiragana : []);
      state.learnedKatakana = new Set(Array.isArray(data.learnedKatakana) ? data.learnedKatakana : []);
      state.learnedVocab = new Set(Array.isArray(data.learnedVocab) ? data.learnedVocab : []);

      if (data.monsterStats && typeof msState !== 'undefined') {
        msState.highScore = data.monsterStats.highScore || 0;
        msState.totalKills = data.monsterStats.totalKills || 0;
        msState.recordMaxCombo = data.monsterStats.recordMaxCombo || 0;
      }
      if (data.blastStats && typeof blastState !== 'undefined') {
        blastState.highScore = data.blastStats.highScore || 0;
      }

      saveState();
      updateScoreDisplay();
      updateProgressBars();
      renderCharGrid('hiragana', state.currentHiraganaFilter || 'Semua');
      renderCharGrid('katakana', state.currentKatakanaFilter || 'Semua');
      showToast(`Data berhasil dipulihkan! Total: ${state.score} Poin (${state.learnedHiragana.size} Hiragana, ${state.learnedKatakana.size} Katakana)`, 'success');
    } catch (err) {
      showToast('Gagal memulihkan file: Format data cadangan tidak valid.', 'error');
    }
    event.target.value = '';
  };
  reader.readAsText(file);
}

// ===== IN-APP CUSTOM CONFIRM MODAL (TIDAK MEMUNCULKAN ALERT/POPUP BROWSER 127.0.0.1) =====
function showCustomConfirm(options) {
  return new Promise((resolve) => {
    const modal = document.getElementById('custom-confirm-modal');
    if (!modal) {
      resolve(true);
      return;
    }
    const titleEl = document.getElementById('custom-confirm-title');
    const msgEl = document.getElementById('custom-confirm-msg');
    const okBtn = document.getElementById('custom-confirm-ok-btn');
    const cancelBtn = document.getElementById('custom-confirm-cancel-btn');
    const opts = typeof options === 'string' ? { message: options } : (options || {});

    if (titleEl) titleEl.textContent = opts.title || 'Konfirmasi';
    if (msgEl) {
      msgEl.innerHTML = (opts.message || 'Apakah Anda yakin ingin melanjutkan tindakan ini?').replace(/\n/g, '<br>');
    }
    if (okBtn) {
      okBtn.textContent = opts.confirmText || 'Lanjutkan';
      okBtn.style.background = opts.isDanger ? '#DC2626' : '#BA5444';
    }
    if (cancelBtn) {
      cancelBtn.textContent = opts.cancelText || 'Batal';
    }

    modal.classList.remove('hidden');

    function cleanup(result) {
      modal.classList.add('hidden');
      okBtn.removeEventListener('click', onOk);
      cancelBtn.removeEventListener('click', onCancel);
      resolve(result);
    }

    function onOk(e) {
      if (e) e.preventDefault();
      cleanup(true);
    }
    function onCancel(e) {
      if (e) e.preventDefault();
      cleanup(false);
    }

    okBtn.addEventListener('click', onOk);
    cancelBtn.addEventListener('click', onCancel);
  });
}
window.showCustomConfirm = showCustomConfirm;

// ===== RESET ALL PROGRESS =====
async function resetAllProgress() {
  const confirmed = await showCustomConfirm({
    title: 'Reset Seluruh Kemajuan',
    message: 'Apakah Anda yakin ingin mereset seluruh kemajuan belajar, hafalan huruf, dan rekor skor ke 0?\n\nJika belum yakin, silakan klik tombol "Cadangkan Data (.json)" terlebih dahulu.',
    confirmText: 'Ya, Reset Semua',
    cancelText: 'Batal',
    isDanger: true
  });
  if (!confirmed) return;

  state.score = 0;
  state.learnedHiragana.clear();
  state.learnedKatakana.clear();
  state.learnedVocab.clear();
  if (typeof msState !== 'undefined') {
    msState.highScore = 0;
    msState.totalKills = 0;
    msState.recordMaxCombo = 0;
  }
  if (typeof blastState !== 'undefined') {
    blastState.highScore = 0;
  }

  saveState();
  updateScoreDisplay();
  updateProgressBars();
  renderCharGrid('hiragana', state.currentHiraganaFilter || 'Semua');
  renderCharGrid('katakana', state.currentKatakanaFilter || 'Semua');
  showToast('Seluruh progres belajar telah direset ke 0.', 'info');
}

// ===== AUDIO ENGINE (SPEECH & SYNTHESIS) =====
let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}


// ====================================================
// BULLETPROOF JAPANESE AUDIO ENGINE (NATIVE SPEAKER + SYNTHESIS)
// ====================================================
let activeJapaneseAudio = null;
let isAudioUnlocked = false;

// Audio Unlocker for Mobile Safari / Android Chrome Autoplay Restrictions
function unlockAudioEngine() {
  if (isAudioUnlocked) return;
  isAudioUnlocked = true;
  try {
    const silent = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');
    silent.play().catch(() => {});
  } catch (e) {}

  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.resume();
    } catch (e) {}
  }

  try {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
  } catch (e) {}
}

document.addEventListener('touchstart', unlockAudioEngine, { once: true, passive: true });
document.addEventListener('click', unlockAudioEngine, { once: true });

function speakJapanese(text) {
  if (!text) return;
  const cleanText = String(text)
    .replace(/<rt>[^<]*<\/rt>/gi, '')
    .replace(/<rp>[^<]*<\/rp>/gi, '')
    .replace(/<[^>]*>/g, '')
    .trim();
  if (!cleanText) return;

  unlockAudioEngine();

  // Stop previous stream if playing
  if (activeJapaneseAudio) {
    try {
      activeJapaneseAudio.pause();
      activeJapaneseAudio.currentTime = 0;
    } catch (e) {}
    activeJapaneseAudio = null;
  }
  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }

  // Tier 1: Local / Same-Origin Cached TTS Proxy (No CORS, Zero Blocking, Instant)
  try {
    const encoded = encodeURIComponent(cleanText);
    const audioUrl = '/api/tts?q=' + encoded;
    const audio = new Audio(audioUrl);
    audio.preload = 'auto';
    activeJapaneseAudio = audio;

    let fallbackTriggered = false;
    const triggerFallback = () => {
      if (fallbackTriggered) return;
      fallbackTriggered = true;
      speakJapaneseSpeechSynthesis(cleanText);
    };

    audio.onerror = triggerFallback;
    audio.onplaying = () => clearTimeout(timeoutTimer);
    audio.oncanplaythrough = () => clearTimeout(timeoutTimer);

    // Timeout if audio stream is blocked or slow
    const timeoutTimer = setTimeout(() => {
      if (audio.readyState === 0 && !audio.ended) {
        triggerFallback();
      }
    }, 3500);

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          clearTimeout(timeoutTimer);
        })
        .catch((err) => {
          clearTimeout(timeoutTimer);
          triggerFallback();
        });
    }
  } catch (err) {
    speakJapaneseSpeechSynthesis(cleanText);
  }
}

function speakJapaneseSpeechSynthesis(text) {
  if (!('speechSynthesis' in window)) {
    playChimeTone(440);
    return;
  }
  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    window.speechSynthesis.cancel();

    setTimeout(() => {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ja-JP';
        utterance.rate = 0.88;
        utterance.pitch = 1.0;

        const voices = window.speechSynthesis.getVoices();
        if (voices && voices.length > 0) {
          const jaVoice = voices.find(v => 
            v.lang === 'ja-JP' || 
            (v.lang && v.lang.toLowerCase().startsWith('ja'))
          );
          if (jaVoice) {
            utterance.voice = jaVoice;
          }
        }

        utterance.onerror = () => {
          playChimeTone(523.25); // C5 note fallback
        };

        window.speechSynthesis.speak(utterance);
      } catch (e) {
        playChimeTone(523.25);
      }
    }, 20);
  } catch (e) {
    playChimeTone(523.25);
  }
}

// Tier 3: Tonal Audio Synthesizer Fallback (Web Audio API)
function playChimeTone(freq = 440) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (e) {}
}

// Chime positif untuk jawaban kuis benar (E5 -> G5)
function playPositiveChime() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(659.25, now);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(783.99, now + 0.08);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc1.stop(now + 0.2);
    osc2.start(now + 0.08);
    osc2.stop(now + 0.35);
  } catch (e) {}
}
window.playPositiveChime = playPositiveChime;

// Nada lembut untuk jawaban kuis yang salah
function playNegativeTone() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(175, now + 0.25);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.25);
  } catch (e) {}
}
window.playNegativeTone = playNegativeTone;

window.speakJapanese = speakJapanese;
window.unlockAudioEngine = unlockAudioEngine;

// Warm up voices on browser load
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    // Voices list ready
  };
}

// ===== NAVIGATION & SEAMLESS INSTANT ROUTER =====
let currentSpaPage = 'home';
const spaPageHistory = [];

const APP_ROUTES = {
  home: { url: '/', id: 'page-home', title: 'SIJapanese - Platform Pembelajaran Bahasa Jepang Interaktif' },
  aksara: { url: '/aksara', id: 'page-hiragana', title: 'Aksara - SIJapanese' },
  hiragana: { url: '/aksara/hiragana', id: 'page-hiragana', title: 'Hiragana - SIJapanese' },
  katakana: { url: '/aksara/katakana', id: 'page-katakana', title: 'Katakana - SIJapanese' },
  vocabulary: { url: '/kosakata', id: 'page-vocabulary', title: 'Bank Kosakata - SIJapanese' },
  materi: { url: '/materi', id: 'page-materi', title: 'Modul Pembelajaran - SIJapanese' },
  games: { url: '/games', id: 'page-games', title: 'Mini Games - SIJapanese' },
  monster: { url: '/games/sky-attack', id: 'page-monster', title: 'Sky Atk Defense - SIJapanese' }
};

const URL_TO_PAGE_MAP = {
  '/': 'home',
  '/index.html': 'home',
  '/aksara': 'aksara',
  '/aksara/hiragana': 'hiragana',
  '/aksara/katakana': 'katakana',
  '/hiragana': 'hiragana',
  '/katakana': 'katakana',
  '/kosakata': 'vocabulary',
  '/materi': 'materi',
  '/games': 'games',
  '/games/sky-attack': 'monster'
};

function getPageNameFromUrl(urlString) {
  if (!urlString) return null;
  try {
    const url = new URL(urlString, window.location.origin);
    let pathname = url.pathname;
    if (pathname.length > 1 && pathname.endsWith('/')) {
      pathname = pathname.slice(0, -1);
    }
    return URL_TO_PAGE_MAP[pathname] || null;
  } catch (e) {
    return null;
  }
}

let currentNavRequestId = 0;
let isPageLoaderRunning = false;

function startPageLoader() {
  let loader = document.getElementById('spa-page-loader');
  if (!loader) {
    loader = document.createElement('div');
    loader.id = 'spa-page-loader';
    document.body.appendChild(loader);
  }
  isPageLoaderRunning = true;
  loader.classList.add('active');
  loader.style.width = '35%';
  setTimeout(() => {
    if (isPageLoaderRunning && loader) {
      loader.style.width = '75%';
    }
  }, 120);
}

function finishPageLoader() {
  isPageLoaderRunning = false;
  const loader = document.getElementById('spa-page-loader');
  if (!loader) return;
  loader.style.width = '100%';
  setTimeout(() => {
    loader.classList.remove('active');
    setTimeout(() => {
      loader.style.width = '0%';
    }, 200);
  }, 160);
}

function mountPageElement(newPageEl) {
  if (newPageEl && newPageEl.id) {
    const existing = document.getElementById(newPageEl.id);
    if (existing && existing !== newPageEl) existing.remove();
  }
  const appContainer = document.getElementById('app');
  if (!appContainer) {
    document.body.appendChild(newPageEl);
    return;
  }
  const modals = document.getElementById('modals-root') || document.querySelector('.modal');
  const bottomNav = document.getElementById('bottom-nav');
  const refNode = modals || bottomNav;
  if (refNode && refNode.parentNode === appContainer) {
    appContainer.insertBefore(newPageEl, refNode);
  } else {
    appContainer.appendChild(newPageEl);
  }
}

async function fetchAndMountPage(pageName, targetUrl) {
  const route = APP_ROUTES[pageName];
  if (!route) return null;

  startPageLoader();
  try {
    const res = await fetch(targetUrl, {
      headers: { 'X-Requested-With': 'XMLHttpRequest' }
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const htmlText = await res.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlText, 'text/html');
    const incomingPageEl = doc.getElementById(route.id);
    if (!incomingPageEl) {
      window.location.href = targetUrl;
      return null;
    }
    const newTitle = doc.title || route.title;
    route.title = newTitle;
    mountPageElement(incomingPageEl);
    return { el: incomingPageEl, title: newTitle };
  } catch (err) {
    console.warn('Seamless navigation fetch error, falling back to full navigation:', err);
    window.location.href = targetUrl;
    return null;
  } finally {
    finishPageLoader();
  }
}

function runPageInit(page) {
  if (page === 'aksara' || page === 'hiragana') {
    let type = 'hiragana';
    try {
      type = localStorage.getItem('sijapanese_last_aksara_type') || 'hiragana';
    } catch(e) {}
    if (typeof window !== 'undefined' && window.location && window.location.pathname.includes('katakana')) type = 'katakana';
    if (typeof renderCharGrid === 'function') renderCharGrid(type);
  }
  if (page === 'katakana') {
    if (typeof renderCharGrid === 'function') renderCharGrid('katakana');
  }
  if (page === 'vocabulary') {
    if (typeof initVocabularySystem === 'function') initVocabularySystem();
  }
  if (page === 'game') {
    if (typeof GameConfigManager !== 'undefined' && typeof GameConfigManager.syncFromDatabase === 'function') {
      GameConfigManager.syncFromDatabase();
    }
  }
  if (page === 'home') {
    if (typeof updateProgressBars === 'function') updateProgressBars();
    const sc = document.getElementById('sakura-container');
    if (sc && sc.children.length === 0 && typeof createSakura === 'function') createSakura();
    if (typeof initDailyWordCard === 'function') initDailyWordCard();
  }
  if (page === 'games') {
    if (typeof showGameMenu === 'function') showGameMenu();
  }
  if (page === 'monster') {
    if (typeof initMonsterLobby === 'function') initMonsterLobby();
  }
  if (page === 'materi') {
    if (typeof initMateriPage === 'function') {
      initMateriPage();
    } else {
      const s = document.createElement('script');
      s.src = '/js/materi.js?v=19';
      s.onload = () => { if (typeof initMateriPage === 'function') initMateriPage(); };
      document.body.appendChild(s);
    }
  }
}

async function navigateToPage(page, targetUrl = null, fromPopState = false, options = null) {
  const currentPath = (typeof window !== 'undefined' && window.location) ? window.location.pathname : '';
  if (currentPath.includes('/guru') || currentPath.endsWith('guru.html') || currentPath.includes('/login') || currentPath.includes('/register')) {
    return;
  }

  if (!page || !APP_ROUTES[page]) {
    page = 'home';
  }

  const route = APP_ROUTES[page];
  const isMultiPageMode = !!(document.body && document.body.dataset && document.body.dataset.page);
  const urlToUse = targetUrl || (isMultiPageMode ? route.url : window.location.href);

  // If already on this page and element is active:
  const currentEl = document.getElementById(route.id);
  if (currentSpaPage === page && currentEl && currentEl.classList.contains('active')) {
    if (page === 'materi' && typeof closeLessonToCatalog === 'function') {
      const lessonView = document.getElementById('materi-lesson-view');
      if (lessonView && (lessonView.classList.contains('active') || lessonView.style.display === 'block')) {
        closeLessonToCatalog();
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return;
  }

  // Immediate UI feedback on navigation tabs (0ms latency visual cue)
  const activeNavPage = (page === 'monster')
    ? 'games'
    : (page === 'hiragana' || page === 'katakana' ? 'aksara' : page);
  document.querySelectorAll('.nav-btn').forEach(b => {
    const isTarget = (b.dataset.page === activeNavPage);
    b.classList.toggle('active', isTarget);
    if (isTarget) {
      b.setAttribute('aria-current', 'page');
    } else {
      b.removeAttribute('aria-current');
    }
  });
  document.querySelectorAll('.mob-nav-btn').forEach(b => {
    const isTarget = (b.dataset.page === activeNavPage);
    b.classList.toggle('active', isTarget);
    if (isTarget) {
      b.setAttribute('aria-current', 'page');
    } else {
      b.removeAttribute('aria-current');
    }
  });

  const thisRequestId = ++currentNavRequestId;

  const navPopup = document.getElementById('sij-nav-loading-popup');
  const navProg = document.getElementById('sij-nav-progress');
  const navTitle = document.getElementById('sij-nav-loading-title');
  const pageLabels = {
    home: 'Beranda',
    materi: 'Materi Pembelajaran',
    aksara: 'Aksara Jepang',
    hiragana: 'Hiragana',
    katakana: 'Katakana',
    vocabulary: 'Kosakata',
    games: 'Mini Games',
    monster: 'Sky Atk Defense',
  };
  const skipNavLoading = !!(options && options.skipLoading);
  const canUseSakugaNavPopup = !!(!skipNavLoading && navPopup && navProg && typeof navProg.set === 'function' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (canUseSakugaNavPopup) {
    const targetLabel = pageLabels[page] || 'Halaman';
    if (navTitle) navTitle.textContent = 'Membuka ' + targetLabel;
    navProg.setAttribute('label', 'Memuat ' + targetLabel);
    if (typeof navProg.reset === 'function') navProg.reset();
    navPopup.hidden = false;
    navProg.set(0.32);
  }

  let pageEl = document.getElementById(route.id);
  let pageTitle = route.title;

  if (!pageEl) {
    if (isMultiPageMode) {
      if (canUseSakugaNavPopup) navProg.set(0.62);
      const result = await fetchAndMountPage(page, urlToUse);
      if (!result || thisRequestId !== currentNavRequestId) {
        if (navPopup) navPopup.hidden = true;
        return;
      }
      pageEl = result.el;
      pageTitle = result.title;
    } else {
      pageEl = document.getElementById('page-home');
      page = 'home';
    }
  }

  if (thisRequestId !== currentNavRequestId) {
    if (navPopup) navPopup.hidden = true;
    return;
  }

  if (canUseSakugaNavPopup) {
    await new Promise(resolve => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(fallbackTimer);
        navProg.removeEventListener('sakuga:done', onDone);
        resolve();
      };
      const onDone = () => setTimeout(finish, 300);
      const fallbackTimer = setTimeout(() => {
        navProg.set(1, true);
        setTimeout(finish, 180);
      }, 2500);
      if (navProg.done) {
        onDone();
      } else {
        navProg.addEventListener('sakuga:done', onDone);
        navProg.set(1);
      }
    });
    if (typeof navProg.reset === 'function') navProg.reset();
    navPopup.hidden = true;
    if (thisRequestId !== currentNavRequestId) {
      return;
    }
  }

  // Manage history stack
  if (currentSpaPage && currentSpaPage !== page && !fromPopState) {
    if (spaPageHistory.length === 0 || spaPageHistory[spaPageHistory.length - 1] !== currentSpaPage) {
      spaPageHistory.push(currentSpaPage);
      if (spaPageHistory.length > 25) spaPageHistory.shift();
    }
  }

  try {
    sessionStorage.setItem('sijapanese_active_page', page);
  } catch (e) {}

  // Pause monster game if leaving
  if (typeof msState !== 'undefined' && msState && msState.running && page !== 'monster') {
    if (typeof toggleMonsterPause === 'function') toggleMonsterPause(true);
  }
  if (page !== 'monster' && page !== 'games') {
    if (typeof unlockGameViewport === 'function') unlockGameViewport();
  }
  if (page !== 'games' && typeof gameTimer !== 'undefined') {
    clearInterval(gameTimer);
  }

  // Deactivate all pages and activate target with brief settled entrance
  const prevPageEl = document.querySelector('.page.active');
  const shouldAnimateSwitch = !!(prevPageEl && pageEl && prevPageEl !== pageEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (shouldAnimateSwitch) {
    prevPageEl.classList.add('is-leaving');
    await new Promise(resolve => setTimeout(resolve, 110));
    if (thisRequestId !== currentNavRequestId) {
      prevPageEl.classList.remove('is-leaving');
      return;
    }
    prevPageEl.classList.remove('is-leaving');
  }

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active', 'is-leaving'));
  if (pageEl) {
    void pageEl.offsetWidth;
    pageEl.classList.add('active');
  }

  // Update body dataset and document title
  if (document.body && isMultiPageMode) {
    document.body.dataset.page = page;
  }
  if (pageTitle) {
    document.title = pageTitle;
  }

  // Scroll to top
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  const appContainer = document.getElementById('app');
  if (appContainer) appContainer.scrollTop = 0;
  if (pageEl) pageEl.scrollTop = 0;

  // Footer only on home
  const siteFooter = document.querySelector('.site-footer');
  if (siteFooter) {
    siteFooter.style.display = (page === 'home') ? '' : 'none';
  }

  // Sync subpage breadcrumb navigation bar (never show on landing page)
  if (typeof syncPageNav === 'function') {
    syncPageNav(page);
  }
  const routeProg = document.getElementById('sij-route-progress');
  if (routeProg) {
    routeProg.classList.remove('is-active');
  }

  // History pushState
  if (!fromPopState && window.history && window.history.pushState) {
    const currentPath = window.location.pathname;
    if (isMultiPageMode) {
      if (currentPath !== urlToUse) {
        window.history.pushState({ page: page, url: urlToUse }, pageTitle, urlToUse);
      }
    } else {
      if (!window.history.state || window.history.state.page !== page) {
        window.history.pushState({ page: page }, '', window.location.href);
      }
    }
  }

  currentSpaPage = page;

  // Run page-specific initialization
  runPageInit(page);

  // Ensure kana grid renders if container is empty
  const hContainer = document.getElementById('hiragana-learn-mode');
  if (hContainer && hContainer.children.length === 0 && typeof renderCharGrid === 'function') {
    renderCharGrid('hiragana');
  }
  const kContainer = document.getElementById('katakana-learn-mode');
  if (kContainer && kContainer.children.length === 0 && typeof renderCharGrid === 'function') {
    renderCharGrid('katakana');
  }
}

function syncPageNav(page, customTrailHtml = null) {
  const nav = document.getElementById('sij-page-nav');
  if (!nav) return;

  if (!page || page === 'home') {
    nav.hidden = true;
    return;
  }

  nav.hidden = false;
  const trail = document.getElementById('sij-crumb-trail');
  if (!trail) return;

  if (customTrailHtml) {
    trail.innerHTML = customTrailHtml;
    return;
  }

  if (page === 'hiragana' || page === 'katakana') {
    const label = page === 'katakana' ? 'Katakana' : 'Hiragana';
    trail.innerHTML = `<a href="/aksara" class="sij-crumb-link" onclick="if(typeof showPage==='function'){event.preventDefault();showPage('aksara');}">Aksara</a> <span class="sij-crumb-sep" aria-hidden="true">/</span> <span class="sij-crumb-current" aria-current="page">${label}</span>`;
    return;
  }

  const labelMap = {
    materi: 'Materi',
    aksara: 'Aksara',
    vocabulary: 'Kosakata',
    games: 'Game',
    monster: 'Game'
  };
  const label = labelMap[page] || 'Halaman';
  trail.innerHTML = `<span class="sij-crumb-current" aria-current="page">${label}</span>`;
}
window.syncPageNav = syncPageNav;

function showPage(page, fromPopState = false, options = null) {
  return navigateToPage(page, null, fromPopState, options);
}
window.showPage = showPage;
window.navigateToPage = navigateToPage;

const prefetchedPages = new Set();

function prefetchPage(pageName) {
  const route = APP_ROUTES[pageName];
  if (!route || prefetchedPages.has(pageName) || document.getElementById(route.id)) return;
  prefetchedPages.add(pageName);

  fetch(route.url, { headers: { 'X-Requested-With': 'XMLHttpRequest' } })
    .then(r => r.ok ? r.text() : null)
    .then(html => {
      if (!html) return;
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      const pageEl = doc.getElementById(route.id);
      if (pageEl && !document.getElementById(route.id)) {
        pageEl.classList.remove('active');
        if (doc.title) route.title = doc.title;
        mountPageElement(pageEl);
      }
    })
    .catch(() => {
      prefetchedPages.delete(pageName);
    });
}

function prefetchAllStudentPages() {
  if (typeof window === 'undefined' || !window.fetch) return;
  const isMultiPage = !!(document.body && document.body.dataset && document.body.dataset.page);
  if (!isMultiPage) return;

  const currentPath = window.location.pathname;
  if (currentPath.includes('/guru') || currentPath.includes('/login') || currentPath.includes('/register')) return;

  const routesToPrefetch = Object.keys(APP_ROUTES).filter(p => p !== currentSpaPage && !document.getElementById(APP_ROUTES[p].id));
  let idx = 0;
  function next() {
    if (idx >= routesToPrefetch.length) return;
    prefetchPage(routesToPrefetch[idx++]);
    setTimeout(next, 120);
  }

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(() => setTimeout(next, 500));
  } else {
    setTimeout(next, 800);
  }
}

function initSeamlessNavigation() {
  const isMultiPage = !!(document.body && document.body.dataset && document.body.dataset.page);
  if (document.body && document.body.dataset && document.body.dataset.page) {
    currentSpaPage = document.body.dataset.page;
  }

  // Delegated click interceptor on internal navigation links
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }

    const anchor = e.target.closest('a');
    if (!anchor) return;

    if (anchor.target && anchor.target !== '_self') return;
    if (anchor.hasAttribute('download')) return;

    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;

    let targetUrl;
    try {
      targetUrl = new URL(anchor.href, window.location.origin);
    } catch (err) {
      return;
    }

    if (targetUrl.origin !== window.location.origin) return;

    const path = targetUrl.pathname;
    if (path.startsWith('/guru') || path.startsWith('/api') || path.startsWith('/login') || path.startsWith('/register') || path.startsWith('/logout')) {
      return;
    }

    const targetPage = anchor.dataset.page || getPageNameFromUrl(targetUrl.href);
    const isFromShellNav = !!anchor.closest('.navbar, .nav-links, .sij-bottom-nav, .mobile-bottom-nav');
    if (targetPage && APP_ROUTES[targetPage]) {
      e.preventDefault();
      navigateToPage(targetPage, targetUrl.pathname + targetUrl.search, false, { skipLoading: !isFromShellNav });
    }
  });

  // Predictive hover & touch prefetch
  if (isMultiPage) {
    document.addEventListener('mouseover', (e) => {
      const anchor = e.target.closest('a');
      if (!anchor) return;
      const targetPage = anchor.dataset.page || getPageNameFromUrl(anchor.href);
      if (targetPage && APP_ROUTES[targetPage] && !document.getElementById(APP_ROUTES[targetPage].id)) {
        prefetchPage(targetPage);
      }
    }, { passive: true });

    document.addEventListener('touchstart', (e) => {
      const anchor = e.target.closest('a');
      if (!anchor) return;
      const targetPage = anchor.dataset.page || getPageNameFromUrl(anchor.href);
      if (targetPage && APP_ROUTES[targetPage] && !document.getElementById(APP_ROUTES[targetPage].id)) {
        prefetchPage(targetPage);
      }
    }, { passive: true });
  }

  // Seamless browser history navigation (back & forward)
  window.addEventListener('popstate', (e) => {
    const pageFromState = (e.state && e.state.page) ? e.state.page : getPageNameFromUrl(window.location.href);
    if (pageFromState && APP_ROUTES[pageFromState]) {
      navigateToPage(pageFromState, window.location.pathname + window.location.search, true);
    }
  });

  // Start background prefetch of student pages during idle time
  // prefetchAllStudentPages(); // Disabled for mobile performance & network relief
}

// ===== ELEGANT SAKURA ANIMATION (NO-FREEZE, 3D FLUTTER & NATURAL WIND) =====
function createSakura() {
  const container = document.getElementById('sakura-container');
  if (!container) return;
  container.innerHTML = '';
  return; // Disabled: Emil Kowalski restraint (cognitive calm, no continuous loop background distractions)

  const isMobile = window.innerWidth <= 768;
  const count = isMobile ? 18 : 28;
  const animNames = ['sakuraSway1', 'sakuraSway2', 'sakuraSway3'];

  for (let i = 0; i < count; i++) {
    const s = document.createElement('div');
    const anim = animNames[i % animNames.length];

    // Distribusi ukuran 3 lapis kedalaman (latar belakang halus, tengah, latar depan tajam)
    const rand = Math.random();
    let size, layerClass, baseOpacity;
    if (rand < 0.35) {
      size = Math.floor(Math.random() * 4) + 8; // 8 - 11px
      layerClass = 'petal-sm';
      baseOpacity = (Math.random() * 0.15 + 0.4).toFixed(2);
    } else if (rand < 0.8) {
      size = Math.floor(Math.random() * 5) + 12; // 12 - 16px
      layerClass = 'petal-md';
      baseOpacity = (Math.random() * 0.15 + 0.68).toFixed(2);
    } else {
      size = Math.floor(Math.random() * 6) + 17; // 17 - 22px
      layerClass = 'petal-lg';
      baseOpacity = (Math.random() * 0.12 + 0.84).toFixed(2);
    }

    s.className = `sakura-petal ${layerClass}`;
    s.style.width = size + 'px';
    s.style.height = Math.round(size * 1.35) + 'px';
    s.style.left = (Math.random() * 104 - 2).toFixed(1) + '%';
    s.style.setProperty('--p-opacity', baseOpacity);

    // Durasi jatuh alami dan bervariasi (7 detik - 13 detik)
    const duration = (Math.random() * 6 + 7).toFixed(2);

    // PENTING: Gunakan delay negatif (-Math.random() * duration)!
    // Dengan delay negatif dan timing linear, kelopak langsung meluncur bebas di tengah lintasan,
    // TIDAK AKAN PERNAH freeze atau menggantung di bagian atas!
    const delay = (-Math.random() * duration).toFixed(2);

    s.style.animation = `${anim} ${duration}s linear ${delay}s infinite`;

    container.appendChild(s);
  }
}

// ===== SCORE =====
function addScore(points) {
  state.score += points;
  saveState();
  updateScoreDisplay();
}

function updateScoreDisplay() {
  const ts = document.getElementById('total-score');
  if (ts) ts.textContent = state.score;
  const gsd = document.getElementById('game-score-display');
  if (gsd) gsd.textContent = state.score;
}

// ===== PROGRESS BARS =====
function updateProgressBars() {
  const hi = state.learnedHiragana.size;
  const ka = state.learnedKatakana.size;
  const vo = state.learnedVocab.size;
  const totalHi = (typeof HIRAGANA !== 'undefined') ? HIRAGANA.length : 104;
  const totalKa = (typeof KATAKANA !== 'undefined') ? KATAKANA.length : 104;
  const totalVo = (typeof getAllVocabList === 'function') ? Math.max(getAllVocabList().length, 1) : 200;

  const hit = document.getElementById('hiragana-progress-text');
  const kat = document.getElementById('katakana-progress-text');
  const vot = document.getElementById('vocab-progress-text');

  if (hit) hit.textContent = hi + ' / ' + totalHi;
  if (kat) kat.textContent = ka + ' / ' + totalKa;
  if (vot) vot.textContent = vo + ' / ' + totalVo;

  const hib = document.getElementById('hiragana-progress-bar');
  const kab = document.getElementById('katakana-progress-bar');
  const vob = document.getElementById('vocab-progress-bar');

  setTimeout(() => {
    if (hib) hib.style.width = Math.min(hi / totalHi * 100, 100) + '%';
    if (kab) kab.style.width = Math.min(ka / totalKa * 100, 100) + '%';
    if (vob) vob.style.width = Math.min(vo / totalVo * 100, 100) + '%';
  }, 50);

  updateSaveStatusUI();
}

// ===== CHAR GRID & FILTERS (GOJŪON A-KA-SA-TA-NA-HA-MA-YA-RA-WA) =====
let romajiVisibility = { hiragana: true, katakana: true };
let kanaFilterState = {
  hiragana: { category: 'Semua', group: 'Semua' },
  katakana: { category: 'Semua', group: 'Semua' }
};

const KANA_ROW_DEFS = {
  Dasar: [
    { key: 'A', id: 'Vokal', label: 'Baris A (Vokal)', vowels: ['a', 'i', 'u', 'e', 'o'] },
    { key: 'Ka', id: 'Baris K', label: 'Baris Ka', vowels: ['ka', 'ki', 'ku', 'ke', 'ko'] },
    { key: 'Sa', id: 'Baris S', label: 'Baris Sa', vowels: ['sa', 'shi', 'su', 'se', 'so'] },
    { key: 'Ta', id: 'Baris T', label: 'Baris Ta', vowels: ['ta', 'chi', 'tsu', 'te', 'to'] },
    { key: 'Na', id: 'Baris N', label: 'Baris Na', vowels: ['na', 'ni', 'nu', 'ne', 'no'] },
    { key: 'Ha', id: 'Baris H', label: 'Baris Ha', vowels: ['ha', 'hi', 'fu', 'he', 'ho'] },
    { key: 'Ma', id: 'Baris M', label: 'Baris Ma', vowels: ['ma', 'mi', 'mu', 'me', 'mo'] },
    { key: 'Ya', id: 'Baris Y', label: 'Baris Ya', vowels: ['ya', null, 'yu', null, 'yo'] },
    { key: 'Ra', id: 'Baris R', label: 'Baris Ra', vowels: ['ra', 'ri', 'ru', 're', 'ro'] },
    { key: 'Wa', id: 'Baris W', label: 'Baris Wa', vowels: ['wa', null, null, null, 'wo'] },
    { key: 'N', id: 'Huruf N', label: 'Huruf N', vowels: ['n', null, null, null, null] },
  ],
  Tenten: [
    { key: 'Ga', idH: 'Baris G (が)', idK: 'Baris G (ガ)', label: 'Baris Ga', vowels: ['ga', 'gi', 'gu', 'ge', 'go'] },
    { key: 'Za', idH: 'Baris Z (ざ)', idK: 'Baris Z (ザ)', label: 'Baris Za', vowels: ['za', 'ji', 'zu', 'ze', 'zo'] },
    { key: 'Da', idH: 'Baris D (だ)', idK: 'Baris D (ダ)', label: 'Baris Da', vowels: ['da', 'ji', 'zu', 'de', 'do'] },
    { key: 'Ba', idH: 'Baris B (ば)', idK: 'Baris B (バ)', label: 'Baris Ba', vowels: ['ba', 'bi', 'bu', 'be', 'bo'] },
  ],
  Maru: [
    { key: 'Pa', idH: 'Baris P (ぱ)', idK: 'Baris P (パ)', label: 'Baris Pa', vowels: ['pa', 'pi', 'pu', 'pe', 'po'] },
  ],
  Gabungan: [
    { key: 'Kya', idH: 'Baris Kya (きゃ)', idK: 'Baris Kya (キャ)', label: 'Baris Kya', vowels: ['kya', 'kyu', 'kyo'] },
    { key: 'Sha', idH: 'Baris Sha (しゃ)', idK: 'Baris Sha (シャ)', label: 'Baris Sha', vowels: ['sha', 'shu', 'sho'] },
    { key: 'Cha', idH: 'Baris Cha (ちゃ)', idK: 'Baris Cha (チャ)', label: 'Baris Cha', vowels: ['cha', 'chu', 'cho'] },
    { key: 'Nya', idH: 'Baris Nya (にゃ)', idK: 'Baris Nya (ニャ)', label: 'Baris Nya', vowels: ['nya', 'nyu', 'nyo'] },
    { key: 'Hya', idH: 'Baris Hya (ひゃ)', idK: 'Baris Hya (ヒャ)', label: 'Baris Hya', vowels: ['hya', 'hyu', 'hyo'] },
    { key: 'Mya', idH: 'Baris Mya (みゃ)', idK: 'Baris Mya (ミャ)', label: 'Baris Mya', vowels: ['mya', 'myu', 'myo'] },
    { key: 'Rya', idH: 'Baris Rya (りゃ)', idK: 'Baris Rya (リャ)', label: 'Baris Rya', vowels: ['rya', 'ryu', 'ryo'] },
    { key: 'Gya', idH: 'Baris Gya (ぎゃ)', idK: 'Baris Gya (ギャ)', label: 'Baris Gya', vowels: ['gya', 'gyu', 'gyo'] },
    { key: 'Ja', idH: 'Baris Ja (じゃ)', idK: 'Baris Ja (ジャ)', label: 'Baris Ja', vowels: ['ja', 'ju', 'jo'] },
    { key: 'Bya', idH: 'Baris Bya (びゃ)', idK: 'Baris Bya (ビャ)', label: 'Baris Bya', vowels: ['bya', 'byu', 'byo'] },
    { key: 'Pya', idH: 'Baris Pya (ぴゃ)', idK: 'Baris Pya (ピャ)', label: 'Baris Pya', vowels: ['pya', 'pyu', 'pyo'] },
  ]
};

function toggleRomajiVisibility(type) {
  romajiVisibility[type] = !romajiVisibility[type];
  const container = document.getElementById(type + '-learn-mode');
  if (container) {
    container.classList.toggle('hide-romaji', !romajiVisibility[type]);
    if (container.children.length > 0 && container.querySelector('.kana-section-panel')) {
      initKanaScrollSpy(type);
      syncKanaActionBar(type, 'Dasar');
    }
  }
  const toggleBtn = document.getElementById(type + '-romaji-toggle');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-checked', romajiVisibility[type] ? 'true' : 'false');
  }
  const label = document.getElementById(type + '-romaji-label');
  if (label && label.textContent.includes(':')) {
    label.textContent = romajiVisibility[type] ? 'Romaji: ON' : 'Romaji: OFF';
  }
  showToast(romajiVisibility[type] ? 'Romaji Ditampilkan' : 'Romaji Disembunyikan (Mode Hafalan Murni)', 'info');
}

function handleKanaCellClick(btn, char, type) {
  if (typeof openModal === 'function') {
    openModal(char, type);
  }
}
window.handleKanaCellClick = handleKanaCellClick;





function renderKanaCardHtml(c, type, learned) {
  if (!c) {
    return `<span class="char-card char-card-empty" aria-hidden="true"><span class="empty-dash">—</span></span>`;
  }
  const isLearned = learned.has(c.char);
  const isCombo = (c.char.length > 1);
  return `
    <button type="button"
            class="char-card ${isLearned ? 'learned' : ''} ${isCombo ? 'card-combo' : ''}"
            aria-label="${c.char}, ${c.romaji}"
            onclick="handleKanaCellClick(this, '${c.char}', '${type}')">
      <span class="char-main ${isCombo ? 'char-combo' : ''}">${c.char}</span>
      <span class="char-romaji">${c.romaji}</span>
    </button>
  `;
}

// Section 1: renderCharGrid & Navigation
function renderCharGrid(type) {
  const data = type === 'hiragana' ? HIRAGANA : KATAKANA;
  const container = document.getElementById(type + '-learn-mode');
  if (!container) return;

  container.classList.toggle('hide-romaji', !romajiVisibility[type]);

  const learned = type === 'hiragana' ? state.learnedHiragana : state.learnedKatakana;
  const isH = (type === 'hiragana');

  const secMeta = [
    { id: 'dasar', title: 'Huruf Dasar', count: 46, rows: KANA_ROW_DEFS.Dasar, hue: 0, badge: isH ? 'あ' : 'ア' },
    { id: 'tenten', title: 'Huruf Tenten', count: 20, rows: KANA_ROW_DEFS.Tenten, hue: 1, badge: isH ? 'が' : 'ガ' },
    { id: 'maru', title: 'Huruf Maru', count: 5, rows: KANA_ROW_DEFS.Maru, hue: 2, badge: isH ? 'ぱ' : 'パ' },
    { id: 'gabungan', title: 'Huruf Gabungan', count: 33, rows: KANA_ROW_DEFS.Gabungan, hue: 3, badge: isH ? 'きゃ' : 'キャ' }
  ];

  let html = '';

  secMeta.forEach(sec => {
    const isYoon = (sec.id === 'gabungan');
    html += `
      <section class="kana-section-panel topic-hue-${sec.hue}" id="sec-${type}-${sec.id}" data-category="${sec.id}">
        <div class="shell-section-heading">
          <span class="shell-section-badge" lang="ja" aria-hidden="true">${sec.badge}</span>
          <h2 class="shell-section-title">${sec.title}</h2>
          <span class="shell-section-count">${sec.count} huruf</span>
        </div>

        <div class="gojuon-table-wrap">
          <div class="gojuon-header-row ${isYoon ? 'header-combo' : ''}">
            <div class="gojuon-head-col label-head">Baris</div>
            ${isYoon ? `
              <div class="gojuon-head-col">-ya (${isH ? 'ゃ' : 'ャ'})</div>
              <div class="gojuon-head-col">-yu (${isH ? 'ゅ' : 'ュ'})</div>
              <div class="gojuon-head-col">-yo (${isH ? 'ょ' : 'ョ'})</div>
            ` : `
              <div class="gojuon-head-col">A (${isH ? 'あ' : 'ア'})</div>
              <div class="gojuon-head-col">I (${isH ? 'い' : 'イ'})</div>
              <div class="gojuon-head-col">U (${isH ? 'う' : 'ウ'})</div>
              <div class="gojuon-head-col">E (${isH ? 'え' : 'エ'})</div>
              <div class="gojuon-head-col">O (${isH ? 'お' : 'オ'})</div>
            `}
          </div>

          <div class="gojuon-rows-list">
            ${sec.rows.map(rowDef => `
              <div class="gojuon-row ${isYoon ? 'row-combo' : ''}">
                <div class="gojuon-row-badge" title="${rowDef.label}">
                  <span class="row-badge-key">${rowDef.key}</span>
                </div>
                <div class="gojuon-cells-grid ${isYoon ? 'cells-combo' : 'cells-standard'}">
                  ${rowDef.vowels.map(v => {
                    if (!v) return renderKanaCardHtml(null, type, learned);
                    const c = data.find(x => x.romaji === v && (
                      x.group === rowDef.id || x.group === rowDef.idH || x.group === rowDef.idK
                    ));
                    return renderKanaCardHtml(c, type, learned);
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  });

  container.innerHTML = html;
  initKanaScrollSpy(type);
  syncKanaActionBar(type, 'Dasar');
}

function scrollToKanaSection(type, secKey) {
  const target = document.getElementById(`sec-${type}-${secKey}`);
  if (!target) return;
  const navbar = document.getElementById('navbar');
  const tabsBar = document.getElementById(`${type}-cat-tabs`);
  const navH = (navbar && window.getComputedStyle(navbar).display !== 'none') ? navbar.offsetHeight : 0;
  const tabH = tabsBar ? tabsBar.offsetHeight : 44;
  const totalOffset = navH + tabH + 8;
  const elemRect = target.getBoundingClientRect();
  const targetY = window.pageYOffset + elemRect.top - totalOffset;

  window.scrollTo({
    top: Math.max(0, targetY),
    behavior: 'smooth'
  });

  const tabsWrap = document.getElementById(`${type}-cat-tabs`);
  if (tabsWrap) {
    tabsWrap.querySelectorAll('.kana-cat-tab').forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-target') === `sec-${type}-${secKey}`);
    });
  }
}
window.scrollToKanaSection = scrollToKanaSection;

let kanaScrollSpyObservers = {};
function initKanaScrollSpy(type) {
  if (typeof IntersectionObserver === 'undefined') return;
  if (kanaScrollSpyObservers[type]) {
    kanaScrollSpyObservers[type].disconnect();
  }

  const sections = ['dasar', 'tenten', 'maru', 'gabungan'].map(k => document.getElementById(`sec-${type}-${k}`)).filter(Boolean);
  if (sections.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const catKey = entry.target.getAttribute('data-category');
        const tabsWrap = document.getElementById(`${type}-cat-tabs`);
        if (tabsWrap) {
          tabsWrap.querySelectorAll('.kana-cat-tab').forEach(t => {
            const isTarget = t.getAttribute('data-target') === entry.target.id;
            t.classList.toggle('active', isTarget);
          });
        }
        syncKanaActionBar(type, catKey);
      }
    });
  }, {
    rootMargin: '-100px 0px -60% 0px',
    threshold: 0.1
  });

  sections.forEach(sec => observer.observe(sec));
  kanaScrollSpyObservers[type] = observer;
}

function syncKanaActionBar(type, catKey) {
  const metaEl = document.getElementById(`${type}-action-meta`);
  if (!metaEl) return;
  const labels = {
    dasar: 'Dasar · 46 huruf',
    tenten: 'Tenten · 20 huruf',
    maru: 'Maru · 5 huruf',
    gabungan: 'Gabungan · 33 huruf'
  };
  const key = (catKey || 'dasar').toLowerCase();
  metaEl.textContent = labels[key] || 'Dasar · 46 huruf';
}

// Practice Sheet controller
let kanaSheetConfig = {
  hiragana: { scopes: ['Dasar'], count: 10 },
  katakana: { scopes: ['Dasar'], count: 10 }
};

function loadKanaSheetConfig(type) {
  try {
    const raw = localStorage.getItem(`sijapanese_kana_quiz_config_${type}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.scopes) && parsed.scopes.length > 0) {
        kanaSheetConfig[type].scopes = parsed.scopes;
      }
      if (parsed.count !== undefined) {
        kanaSheetConfig[type].count = parsed.count;
      }
    }
  } catch (e) {}
}

function saveKanaSheetConfig(type) {
  try {
    localStorage.setItem(`sijapanese_kana_quiz_config_${type}`, JSON.stringify(kanaSheetConfig[type]));
  } catch (e) {}
}

function openKanaPracticeSheet(type) {
  loadKanaSheetConfig(type);
  const dialog = document.getElementById(`${type}-practice-sheet`);
  if (!dialog) return;
  syncKanaSheetUI(type);
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}
window.openKanaPracticeSheet = openKanaPracticeSheet;

function closeKanaPracticeSheet(type) {
  const dialog = document.getElementById(`${type}-practice-sheet`);
  if (!dialog) return;
  if (typeof dialog.close === 'function') {
    dialog.close();
  } else {
    dialog.removeAttribute('open');
  }
}
window.closeKanaPracticeSheet = closeKanaPracticeSheet;

function toggleKanaSheetScope(type, scope) {
  const cfg = kanaSheetConfig[type];
  const idx = cfg.scopes.indexOf(scope);
  if (idx > -1) {
    if (cfg.scopes.length <= 1) {
      const errEl = document.getElementById(`${type}-scope-error`);
      if (errEl) errEl.classList.remove('hidden');
      return;
    }
    cfg.scopes.splice(idx, 1);
  } else {
    cfg.scopes.push(scope);
  }
  const errEl = document.getElementById(`${type}-scope-error`);
  if (errEl) errEl.classList.add('hidden');
  saveKanaSheetConfig(type);
  syncKanaSheetUI(type);
}
window.toggleKanaSheetScope = toggleKanaSheetScope;

function setKanaSheetCount(type, count) {
  kanaSheetConfig[type].count = count;
  saveKanaSheetConfig(type);
  syncKanaSheetUI(type);
}
window.setKanaSheetCount = setKanaSheetCount;

function syncKanaSheetUI(type) {
  const cfg = kanaSheetConfig[type];
  const dialog = document.getElementById(`${type}-practice-sheet`);
  if (!dialog) return;

  dialog.querySelectorAll('.kana-scope-chip').forEach(chip => {
    const s = chip.getAttribute('data-scope');
    const isAct = cfg.scopes.includes(s);
    chip.classList.toggle('active', isAct);
    chip.setAttribute('aria-pressed', isAct ? 'true' : 'false');
  });

  dialog.querySelectorAll('.kana-count-seg').forEach(seg => {
    const cntVal = seg.getAttribute('data-count');
    const match = (String(cfg.count) === cntVal);
    seg.classList.toggle('active', match);
    seg.setAttribute('aria-checked', match ? 'true' : 'false');
  });

  const submitBtn = document.getElementById(`${type}-btn-sheet-submit`);
  if (submitBtn) {
    const cntLabel = cfg.count === 'all' ? 'semua' : `${cfg.count} soal`;
    submitBtn.textContent = `Mulai · ${cntLabel}`;
  }
}

function submitKanaPracticeSheet(type) {
  const cfg = kanaSheetConfig[type];
  if (!cfg.scopes || cfg.scopes.length === 0) {
    const errEl = document.getElementById(`${type}-scope-error`);
    if (errEl) errEl.classList.remove('hidden');
    return;
  }
  closeKanaPracticeSheet(type);
  startKanaFullscreenQuiz(type, cfg);
}
window.submitKanaPracticeSheet = submitKanaPracticeSheet;


// ===== CHARACTER DETAIL MODAL =====
function openModal(charOrObj, type) {
  let charObj;
  if (typeof charOrObj === 'string') {
    const data = type === 'hiragana' ? HIRAGANA : KATAKANA;
    charObj = data.find(c => c.char === charOrObj);
  } else {
    charObj = charOrObj;
  }
  if (!charObj) return;

  state.currentModalChar = charObj;
  state.currentModalType = type;

  document.getElementById('modal-char').textContent = charObj.char;
  document.getElementById('modal-romaji').textContent = charObj.romaji;
  document.getElementById('modal-example').innerHTML = '<strong>Contoh Kata:</strong> ' + (charObj.example || '-');
  document.getElementById('modal-mnemonic').innerHTML = charObj.mnemonic ? '<strong>Tips Menghafal:</strong> ' + charObj.mnemonic : '';

  const audioBtn = document.getElementById('modal-audio-btn');
  if (audioBtn) {
    audioBtn.onclick = () => speakJapanese(charObj.char);
  }

  const isLearned = (type === 'hiragana' ? state.learnedHiragana : state.learnedKatakana).has(charObj.char);
  const markBtn = document.getElementById('modal-mark-btn');
  if (markBtn) {
    markBtn.innerHTML = isLearned
      ? '<svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="20 6 9 17 4 12"/></svg> <span>Sudah Dikuasai</span>'
      : '<svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="20 6 9 17 4 12"/></svg> <span>Tandai Sudah Hafal</span>';
    markBtn.className = 'modal-btn ' + (isLearned ? 'secondary' : 'primary');
  }

  document.getElementById('char-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('char-modal').classList.add('hidden');
  state.currentModalChar = null;
}

function markLearned() {
  if (!state.currentModalChar) return;
  const char = state.currentModalChar.char;
  const type = state.currentModalType;
  let isNew = false;

  if (type === 'hiragana' && !state.learnedHiragana.has(char)) {
    state.learnedHiragana.add(char);
    isNew = true;
    addScore(5);
  } else if (type === 'katakana' && !state.learnedKatakana.has(char)) {
    state.learnedKatakana.add(char);
    isNew = true;
    addScore(5);
  }

  saveState();
  renderCharGrid(type, type === 'hiragana' ? state.currentHiraganaFilter : state.currentKatakanaFilter);

  if (isNew) {
    showToast('Tersimpan! Aksara ' + char + ' (' + state.currentModalChar.romaji + ') berhasil ditandai hafal', 'success');
  } else {
    showToast('Aksara ' + char + ' sudah tercatat sebelumnya.', 'info');
  }

  closeModal();
  updateProgressBars();
}

// ===== MODE TOGGLE (LEARN / QUIZ) =====
let quizState = {};


// Tombol kembali di header huruf: Jika sedang di kuis, tetap di halaman aksara dan kembali ke mode belajar
function handleKanaBack(type) {
  const quizMode = document.getElementById(type + '-quiz-mode');
  if (quizMode && !quizMode.classList.contains('hidden')) {
    setMode(type, 'learn');
    return;
  }
  // Kembali ke halaman sebelumnya di riwayat navigasi jika ada
  if (spaPageHistory.length > 0) {
    let prev = spaPageHistory.pop();
    while (prev === type && spaPageHistory.length > 0) {
      prev = spaPageHistory.pop();
    }
    if (prev && prev !== type) {
      showPage(prev, true);
      return;
    }
  }
  // Default terarah: kembali ke materi
  showPage('materi');
}
window.handleKanaBack = handleKanaBack;

// Tombol kembali di header kosakata: jika di mode flashcard/kuis, kembali ke kamus; jika di kamus, kembali ke beranda / halaman sebelumnya
function handleVocabBack() {
  if (typeof activeVocabMode !== 'undefined' && activeVocabMode !== 'explore') {
    switchVocabMode('explore');
    return;
  }
  if (spaPageHistory.length > 0) {
    let prev = spaPageHistory.pop();
    while (prev === 'vocabulary' && spaPageHistory.length > 0) {
      prev = spaPageHistory.pop();
    }
    if (prev && prev !== 'vocabulary') {
      showPage(prev, true);
      return;
    }
  }
  showPage('home');
}
window.handleVocabBack = handleVocabBack;

// Tombol kembali di header materi: jika sedang membaca modul pelajaran, tutup dan kembali ke katalog; jika di katalog, kembali ke halaman sebelumnya (atau beranda)
function handleMateriBack() {
  const lessonView = document.getElementById('materi-lesson-view');
  if (lessonView && (lessonView.classList.contains('active') || lessonView.style.display === 'block')) {
    if (typeof closeLessonToCatalog === 'function') {
      closeLessonToCatalog();
      return;
    }
  }
  if (spaPageHistory.length > 0) {
    let prev = spaPageHistory.pop();
    while (prev === 'materi' && spaPageHistory.length > 0) {
      prev = spaPageHistory.pop();
    }
    if (prev && prev !== 'materi') {
      showPage(prev, true);
      return;
    }
  }
  showPage('home');
}
window.handleMateriBack = handleMateriBack;

// Tombol kembali di header mini games: jika sedang bermain game, konfirmasi dulu sebelum kembali ke menu game; jika di menu game, kembali ke beranda
async function handleGamesBack() {
  const screen = document.getElementById('game-screen');
  if (screen && !screen.classList.contains('hidden') && screen.style.display !== 'none') {
    if (typeof blastState !== 'undefined' && blastState && blastState.running) {
      await exitBlastGame(false);
      return;
    }
    if (typeof sushiState !== 'undefined' && sushiState && sushiState.running) {
      await exitSushiGame();
      return;
    }
    if (typeof msState !== 'undefined' && msState && msState.running) {
      await exitMonsterGame();
      return;
    }
    if (typeof speedState !== 'undefined' && speedState && speedState.questions && speedState.questions.length > 0 && speedState.current < speedState.questions.length && gameTimer) {
      await exitSpeedQuizGame();
      return;
    }
    if (typeof flashState !== 'undefined' && flashState && flashState.cards && flashState.cards.length > 0 && flashState.current < flashState.cards.length) {
      await exitFlashCardGame();
      return;
    }
    if (typeof wbState !== 'undefined' && wbState && wbState.words && wbState.words.length > 0 && wbState.current < wbState.words.length) {
      await exitWordBuilderGame();
      return;
    }
    showGameMenu();
    return;
  }
  showPage('home');
}
window.handleGamesBack = handleGamesBack;

function setMode(type, mode) {
  const learnBtn = document.getElementById(type + '-mode-learn');
  const quizBtn = document.getElementById(type + '-mode-quiz');
  const learnMode = document.getElementById(type + '-learn-mode');
  const quizMode = document.getElementById(type + '-quiz-mode');

  if (learnBtn) {
    learnBtn.classList.toggle('active', mode === 'learn');
    learnBtn.setAttribute('aria-selected', mode === 'learn' ? 'true' : 'false');
  }
  if (quizBtn) {
    quizBtn.classList.toggle('active', mode === 'quiz');
    quizBtn.setAttribute('aria-selected', mode === 'quiz' ? 'true' : 'false');
  }
  if (learnMode) learnMode.classList.toggle('hidden', mode !== 'learn');
  if (quizMode) quizMode.classList.toggle('hidden', mode !== 'quiz');

  if (mode === 'quiz') startQuiz(type);
}

// Section 2: Fullscreen Quiz Engine
function startKanaFullscreenQuiz(type, cfg = null) {
  const data = type === 'hiragana' ? HIRAGANA : KATAKANA;
  const config = cfg || kanaSheetConfig[type] || { scopes: ['Dasar'], count: 10 };

  const pool = data.filter(c => {
    if (!config.scopes || config.scopes.length === 0) return true;
    return config.scopes.includes(c.category);
  });

  const dataset = pool.length > 0 ? pool : data;
  const shuffled = shuffle([...dataset]);
  let questionCount = config.count === 'all' ? shuffled.length : parseInt(config.count, 10);
  if (isNaN(questionCount) || questionCount <= 0) questionCount = 10;
  questionCount = Math.min(questionCount, shuffled.length);

  const questions = shuffled.slice(0, questionCount);

  quizState[type] = {
    questions,
    current: 0,
    correct: 0,
    answered: false,
    missed: [],
    config
  };

  const quizOverlay = document.getElementById(`${type}-quiz-mode`);
  if (quizOverlay) {
    quizOverlay.classList.remove('hidden');
    quizOverlay.classList.add('active');
  }
  document.body.classList.add('in-quiz-mode');

  renderKanaFullscreenQuestion(type);
}
window.startKanaFullscreenQuiz = startKanaFullscreenQuiz;

function renderKanaFullscreenQuestion(type) {
  const qs = quizState[type];
  const wrap = document.getElementById(`${type}-quiz-wrap`);
  if (!wrap) return;

  if (qs.current >= qs.questions.length) {
    renderKanaFullscreenResult(type);
    return;
  }

  const q = qs.questions[qs.current];
  const data = type === 'hiragana' ? HIRAGANA : KATAKANA;
  const wrongPool = data.filter(c => c.romaji !== q.romaji);
  const wrong = shuffle(wrongPool).slice(0, 3).map(c => c.romaji);
  const options = shuffle([q.romaji, ...wrong]);

  const progressPct = Math.round(((qs.current + 1) / qs.questions.length) * 100);

  wrap.innerHTML = `
    <div class="quiz-fullscreen-layout">
      <!-- Top Bar: Exit button & Progress -->
      <div class="quiz-top-bar">
        <button type="button" class="btn-quiz-exit" onclick="confirmExitKanaQuiz('${type}')" aria-label="Keluar dari kuis">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <div class="quiz-progress-wrap">
          <div class="quiz-progress-track">
            <div class="quiz-progress-fill" style="width: ${progressPct}%;"></div>
          </div>
          <span class="quiz-progress-text">${qs.current + 1} / ${qs.questions.length}</span>
        </div>
      </div>

      <!-- Prompt Zone -->
      <div class="quiz-prompt-zone">
        <div class="quiz-prompt-char" lang="ja">${q.char}</div>
        <button type="button" class="btn-quiz-sound" onclick="speakJapanese('${q.char}')" aria-label="Dengar audio pelafalan huruf ${q.char}">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
          </svg>
        </button>
        <p class="quiz-prompt-instruction">Pilih bacaan romaji yang tepat</p>
      </div>

      <!-- Answers Zone (Thumb Zone) -->
      <div class="quiz-answers-zone">
        <div class="quiz-options-grid" id="quiz-options-grid">
          ${options.map((opt, idx) => `
            <button type="button"
                    class="btn-quiz-answer"
                    id="kq-opt-${idx}"
                    data-val="${opt}"
                    onclick="answerKanaFullscreenQuiz('${type}', '${opt}', '${q.romaji}', 'kq-opt-${idx}')">
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>

        <div class="quiz-feedback-bar hidden" id="quiz-feedback-bar">
          <div class="feedback-msg" id="quiz-feedback-msg"></div>
          <button type="button" class="btn-quiz-next" id="btn-quiz-next" onclick="nextKanaFullscreenQuestion('${type}')">
            Lanjut
          </button>
        </div>
      </div>
    </div>
  `;
}

function answerKanaFullscreenQuiz(type, chosen, correct, btnId) {
  const qs = quizState[type];
  if (qs.answered) return;
  qs.answered = true;

  const currentQ = qs.questions[qs.current];
  const isCorrect = (chosen === correct);

  if (isCorrect) {
    qs.correct++;
    if (typeof playPositiveChime === 'function') playPositiveChime();
  } else {
    qs.missed.push(currentQ);
    if (typeof playNegativeTone === 'function') playNegativeTone();
  }

  document.querySelectorAll('.btn-quiz-answer').forEach(btn => {
    btn.disabled = true;
    const val = btn.getAttribute('data-val');
    if (val === correct) {
      btn.classList.add('is-correct');
      btn.innerHTML = `<span>${val}</span> <span class="answer-status-label">(Benar)</span>`;
    } else if (btn.id === btnId) {
      btn.classList.add('is-wrong');
      btn.innerHTML = `<span>${val}</span> <span class="answer-status-label">(Salah)</span>`;
    }
  });

  const feedbackBar = document.getElementById('quiz-feedback-bar');
  const feedbackMsg = document.getElementById('quiz-feedback-msg');
  if (feedbackBar && feedbackMsg) {
    feedbackBar.classList.remove('hidden');
    if (isCorrect) {
      feedbackMsg.className = 'feedback-msg msg-correct';
      feedbackMsg.textContent = 'Jawaban tepat!';
    } else {
      feedbackMsg.className = 'feedback-msg msg-wrong';
      feedbackMsg.innerHTML = `Jawaban tepat: <strong>${correct}</strong>`;
    }
  }

  const nextBtn = document.getElementById('btn-quiz-next');
  if (nextBtn) nextBtn.focus();
}
window.answerKanaFullscreenQuiz = answerKanaFullscreenQuiz;

function nextKanaFullscreenQuestion(type) {
  const qs = quizState[type];
  if (!qs) return;
  qs.current++;
  qs.answered = false;
  renderKanaFullscreenQuestion(type);
}
window.nextKanaFullscreenQuestion = nextKanaFullscreenQuestion;

function renderKanaFullscreenResult(type) {
  const qs = quizState[type];
  const wrap = document.getElementById(`${type}-quiz-wrap`);
  if (!wrap) return;

  const total = qs.questions.length || 1;
  const pct = Math.round((qs.correct / total) * 100);
  const isPassed = pct >= 70;
  const grade = pct >= 85 ? 'Grade A' : (pct >= 70 ? 'Grade B' : (pct >= 60 ? 'Grade C' : 'Grade D'));
  const titleText = isPassed ? `Kuis ${type.toUpperCase()} Lulus` : `Perlu Remedial Kuis ${type.toUpperCase()}`;

  if (typeof window.recordStudentEvaluation === 'function') {
    window.recordStudentEvaluation(pct, 900, `Kuis ${type.toUpperCase()}`);
  }

  try {
    const localAssessments = JSON.parse(localStorage.getItem('sijapanese_student_assessments') || '[]');
    const activeUser = JSON.parse(localStorage.getItem('sijapanese_active_user') || '{}');
    localAssessments.unshift({
      id: Date.now(),
      user_name: activeUser.name || 'Siswa',
      user_avatar: activeUser.avatar || 'img/avatar_anggata.svg',
      lesson_id: 900,
      exercise_title: `Kuis ${type.toUpperCase()}`,
      exercise_type: 'kuis_kana',
      total_questions: total,
      correct_count: qs.correct,
      wrong_count: total - qs.correct,
      score: pct,
      grade: pct >= 85 ? 'A' : (pct >= 70 ? 'B' : (pct >= 60 ? 'C' : 'D')),
      status: isPassed ? 'lulus' : 'remedial',
      created_at: new Date().toISOString()
    });
    localStorage.setItem('sijapanese_student_assessments', JSON.stringify(localAssessments.slice(0, 50)));
  } catch (e) {}

  wrap.innerHTML = `
    <div class="quiz-fullscreen-layout result-layout">
      <div class="quiz-result-card-v2">
        <span class="quiz-result-badge-status ${isPassed ? 'status-pass' : 'status-remedial'}">
          ${isPassed ? 'LULUS EVALUASI' : 'REMEDIAL'}
        </span>
        <h2 class="quiz-result-heading">${titleText}</h2>

        <div class="quiz-result-score-circle">
          <span class="score-number">${pct}</span>
          <span class="score-total">/ 100</span>
        </div>

        <div class="quiz-result-meta-row">
          <span>${grade}</span>
          <span>·</span>
          <span>${qs.correct} dari ${total} benar</span>
        </div>

        ${qs.missed && qs.missed.length > 0 ? `
          <div class="quiz-missed-box">
            <h3 class="quiz-missed-title">Aksara yang perlu diulang:</h3>
            <div class="quiz-missed-grid">
              ${qs.missed.map(m => `
                <button type="button" class="quiz-missed-chip" onclick="speakJapanese('${m.char}')" aria-label="${m.char}, ${m.romaji}">
                  <span class="m-char" lang="ja">${m.char}</span>
                  <span class="m-romaji">${m.romaji}</span>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="quiz-result-actions-v2">
          <button type="button" class="btn-quiz-retry" onclick="startKanaFullscreenQuiz('${type}')">
            Ulangi Kuis
          </button>
          <button type="button" class="btn-quiz-back-table" onclick="exitKanaFullscreenQuiz('${type}')">
            Kembali ke Tabel
          </button>
        </div>
      </div>
    </div>
  `;
}

function confirmExitKanaQuiz(type) {
  const qs = quizState[type];
  if (qs && qs.current > 0 && qs.current < qs.questions.length) {
    if (confirm('Progres latihan akan hilang. Yakin ingin keluar?')) {
      exitKanaFullscreenQuiz(type);
    }
  } else {
    exitKanaFullscreenQuiz(type);
  }
}
window.confirmExitKanaQuiz = confirmExitKanaQuiz;

function exitKanaFullscreenQuiz(type) {
  const quizOverlay = document.getElementById(`${type}-quiz-mode`);
  if (quizOverlay) {
    quizOverlay.classList.remove('active');
    quizOverlay.classList.add('hidden');
  }
  document.body.classList.remove('in-quiz-mode');
  window.scrollTo({ top: 0, behavior: 'instant' });
}
window.exitKanaFullscreenQuiz = exitKanaFullscreenQuiz;

function startQuiz(type) {
  startKanaFullscreenQuiz(type);
}
window.startQuiz = startQuiz;


// ====================================================
// ====================================================
// VOCABULARY ENGINE REDESIGN (FASE 1, 2, 3)
// ====================================================

let activeVocabMode = 'explore';
let currentVocabCategory = 'all';
let currentVocabSearchQuery = '';
let isVocabHideMastered = false;
let isVocabRomajiVisible = true;

// State untuk Detail Sheet Navigasi
let currentFilteredVocabList = [];
let currentDetailVocabIndex = 0;

// State untuk Atur Latihan
let vocabPracticeConfig = {
  mode: 'flashcard',      // 'flashcard' | 'quiz'
  scope: 'current',       // 'current' | 'all' | 'unmastered'
  batch: '15'             // '10' | '15' | '30' | 'all'
};

const VOCAB_CATEGORIES_CONFIG = [
  { key: 'all', label: 'Semua' },
  { key: 'greetings', label: 'Salam & Sapaan' },
  { key: 'questions', label: 'Kata Tanya' },
  { key: 'food', label: 'Makanan & Minuman' },
  { key: 'verbs', label: 'Kata Kerja Harian' },
  { key: 'adjectives', label: 'Kata Sifat' },
  { key: 'school', label: 'Sekolah & Benda Kelas' },
  { key: 'numbers_time', label: 'Angka & Waktu' },
  { key: 'family', label: 'Keluarga' },
  { key: 'places', label: 'Tempat & Transportasi' }
];

const VOCAB_CATEGORIES_MAP = {
  all: 'Semua Kosakata',
  greetings: 'Salam & Sapaan',
  questions: 'Kata Tanya',
  food: 'Makanan & Minuman',
  verbs: 'Kata Kerja Harian',
  adjectives: 'Kata Sifat',
  school: 'Sekolah & Benda Kelas',
  numbers_time: 'Angka & Waktu',
  family: 'Keluarga',
  places: 'Tempat & Transportasi'
};

function getAllVocabList() {
  let list = [];
  if (typeof VOCABULARY === 'undefined') return list;
  for (const catKey in VOCABULARY) {
    if (Array.isArray(VOCABULARY[catKey])) {
      VOCABULARY[catKey].forEach(item => {
        if (!list.some(x => x.jp === item.jp)) {
          list.push({ ...item, categoryKey: catKey });
        }
      });
    }
  }
  return list;
}

function getVocabListByCategory(catKey) {
  if (!catKey || catKey === 'all') {
    return getAllVocabList();
  }
  if (typeof VOCABULARY !== 'undefined' && Array.isArray(VOCABULARY[catKey])) {
    return VOCABULARY[catKey].map(item => ({ ...item, categoryKey: catKey }));
  }
  return [];
}

function initVocabularySystem() {
  if (typeof VOCABULARY === 'undefined' || !Object.keys(VOCABULARY).length) {
    setTimeout(initVocabularySystem, 50);
    return;
  }
  // 1. Baca parameter dari URL (?kategori=...&q=...)
  if (typeof window !== 'undefined' && window.location) {
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get('q');
    const catParam = params.get('kategori');

    if (catParam && VOCAB_CATEGORIES_CONFIG.some(c => c.key === catParam)) {
      currentVocabCategory = catParam;
    } else {
      currentVocabCategory = 'all';
    }

    if (qParam) {
      currentVocabSearchQuery = qParam.trim().toLowerCase();
      const input = document.getElementById('vocab-search-input');
      if (input) input.value = qParam;
    }
  }

  // 2. Baca Romaji visibility dari localStorage
  try {
    const savedRomaji = localStorage.getItem('sijapanese_vocab_romaji_visibility');
    if (savedRomaji !== null) {
      isVocabRomajiVisible = (savedRomaji === 'true');
    }
  } catch (e) {}

  const romajiToggle = document.getElementById('vocab-romaji-toggle');
  if (romajiToggle) {
    romajiToggle.setAttribute('aria-checked', isVocabRomajiVisible ? 'true' : 'false');
  }
  const pageWrap = document.getElementById('page-vocabulary');
  if (pageWrap) {
    pageWrap.classList.toggle('hide-romaji', !isVocabRomajiVisible);
  }

  // 3. Render Tabs & Konten
  renderVocabCategoriesBar();
  renderVocabExplore();
  syncVocabPracticeActionBar();
}
window.initVocabularySystem = initVocabularySystem;

function syncVocabUrlState() {
  if (typeof window === 'undefined' || !window.history || !window.history.replaceState) return;
  const url = new URL(window.location.href);
  if (currentVocabCategory && currentVocabCategory !== 'all') {
    url.searchParams.set('kategori', currentVocabCategory);
  } else {
    url.searchParams.delete('kategori');
  }
  if (currentVocabSearchQuery) {
    url.searchParams.set('q', currentVocabSearchQuery);
  } else {
    url.searchParams.delete('q');
  }
  window.history.replaceState({}, '', url.pathname + url.search);
}

function toggleVocabRomajiVisibility() {
  isVocabRomajiVisible = !isVocabRomajiVisible;
  try {
    localStorage.setItem('sijapanese_vocab_romaji_visibility', String(isVocabRomajiVisible));
  } catch (e) {}
  const pageWrap = document.getElementById('page-vocabulary');
  if (pageWrap) {
    pageWrap.classList.toggle('hide-romaji', !isVocabRomajiVisible);
  }
  const romajiToggle = document.getElementById('vocab-romaji-toggle');
  if (romajiToggle) {
    romajiToggle.setAttribute('aria-checked', isVocabRomajiVisible ? 'true' : 'false');
  }
}
window.toggleVocabRomajiVisibility = toggleVocabRomajiVisibility;

function toggleVocabHideMastered() {
  isVocabHideMastered = !isVocabHideMastered;
  const toggle = document.getElementById('vocab-hide-mastered-toggle');
  if (toggle) {
    toggle.setAttribute('aria-checked', isVocabHideMastered ? 'true' : 'false');
  }
  renderVocabExplore();
}
window.toggleVocabHideMastered = toggleVocabHideMastered;

function renderVocabCategoriesBar() {
  const container = document.getElementById('vocab-cat-tabs-bar');
  if (!container) return;

  const frag = document.createDocumentFragment();
  VOCAB_CATEGORIES_CONFIG.forEach(cat => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `vocab-cat-tab ${currentVocabCategory === cat.key ? 'active' : ''}`;
    btn.setAttribute('data-category', cat.key);
    btn.textContent = cat.label;
    btn.onclick = () => selectVocabCategory(cat.key);
    frag.appendChild(btn);
  });

  container.innerHTML = '';
  container.appendChild(frag);

  // Scroll active tab into view smoothly
  const activeBtn = container.querySelector('.vocab-cat-tab.active');
  if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
    activeBtn.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' });
  }
}

function selectVocabCategory(catKey) {
  currentVocabCategory = catKey || 'all';
  renderVocabCategoriesBar();
  syncVocabUrlState();
  renderVocabExplore();
  syncVocabPracticeActionBar();
}
window.selectVocabCategory = selectVocabCategory;

function handleVocabSearch(query) {
  currentVocabSearchQuery = (query || '').trim().toLowerCase();
  const clearBtn = document.getElementById('vocab-search-clear-btn');
  if (clearBtn) {
    clearBtn.classList.toggle('hidden', !currentVocabSearchQuery);
  }
  syncVocabUrlState();
  renderVocabExplore();
  syncVocabPracticeActionBar();
}
window.handleVocabSearch = handleVocabSearch;

function clearVocabSearch() {
  const input = document.getElementById('vocab-search-input');
  if (input) input.value = '';
  const clearBtn = document.getElementById('vocab-search-clear-btn');
  if (clearBtn) clearBtn.classList.add('hidden');
  currentVocabSearchQuery = '';
  syncVocabUrlState();
  renderVocabExplore();
  syncVocabPracticeActionBar();
}
window.clearVocabSearch = clearVocabSearch;

// Filter item berdasarkan query dan isVocabHideMastered
function filterVocabItems(items) {
  let res = items;
  if (isVocabHideMastered) {
    res = res.filter(item => {
      const mainWord = item.kana || item.jp;
      return !state.learnedVocab.has(item.jp) && !state.learnedVocab.has(mainWord);
    });
  }
  if (currentVocabSearchQuery) {
    const q = currentVocabSearchQuery;
    res = res.filter(item =>
      (item.jp && item.jp.toLowerCase().includes(q)) ||
      (item.kana && item.kana.toLowerCase().includes(q)) ||
      (item.reading && item.reading.toLowerCase().includes(q)) ||
      (item.id && item.id.toLowerCase().includes(q))
    );
  }
  return res;
}

// Render Kompak Baris Kosakata
function renderVocabRowElement(item, index, listRef) {
  const row = document.createElement('div');
  const mainWord = item.kana || item.jp;
  const isMastered = state.learnedVocab.has(item.jp) || state.learnedVocab.has(mainWord);

  row.className = `vocab-compact-row vocab-item ${isMastered ? 'is-learned' : ''}`;
  row.setAttribute('data-word', mainWord);
  row.setAttribute('data-index', String(index));

  // Kolom 1: Kata Jepang & Romaji
  const colJp = document.createElement('div');
  colJp.className = 'vocab-col-jp';
  colJp.innerHTML = `
    <span class="vocab-row-jp" lang="ja">${mainWord}</span>
    <span class="vocab-row-romaji">${item.reading || ''}</span>
  `;

  // Kolom 2: Arti & Checkmark
  const colMeaning = document.createElement('div');
  colMeaning.className = 'vocab-col-meaning';
  colMeaning.innerHTML = `
    <span class="vocab-row-meaning">${item.id || ''}</span>
    ${isMastered ? '<span class="vocab-check-mastered" aria-label="Dikuasai" title="Dikuasai">✓</span>' : ''}
  `;

  // Kolom 3: Tombol Suara (44px)
  const colSound = document.createElement('div');
  colSound.className = 'vocab-col-sound';
  const soundBtn = document.createElement('button');
  soundBtn.type = 'button';
  soundBtn.className = 'btn-vocab-row-sound';
  soundBtn.setAttribute('aria-label', `Putar suara ${mainWord}`);
  soundBtn.innerHTML = `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
    </svg>
  `;
  soundBtn.onclick = (e) => {
    e.stopPropagation();
    if (typeof speakJapanese === 'function') {
      speakJapanese(mainWord);
    }
  };
  colSound.appendChild(soundBtn);

  row.appendChild(colJp);
  row.appendChild(colMeaning);
  row.appendChild(colSound);

  // Mengetuk baris membuka Bottom Sheet Detail Kata
  row.onclick = () => {
    openVocabDetailSheet(item, index, listRef, row);
  };

  return row;
}

// Render Tab "Semua" (Ringkasan Akordion) atau Kategori Tunggal (Baris Ringkas)
let activeAccordionCategoryKey = null;

function renderVocabExplore() {
  const container = document.getElementById('vocab-list-container');
  if (!container) return;
  if (typeof VOCABULARY === 'undefined' || !Object.keys(VOCABULARY).length) {
    setTimeout(renderVocabExplore, 50);
    return;
  }
  const emptyState = document.getElementById('vocab-empty-state');
  const infoMeta = document.getElementById('vocab-info-meta');
  if (!container) return;

  container.innerHTML = '';

  const isSearchActive = !!currentVocabSearchQuery;

  // KASUS A: Tab "Semua" TANPA PENCARIAN -> Tampilan Ringkasan Akordion (1 baris per kategori)
  if (currentVocabCategory === 'all' && !isSearchActive) {
    let totalAllWords = 0;
    let totalMasteredWords = 0;

    const frag = document.createDocumentFragment();

    VOCAB_CATEGORIES_CONFIG.filter(c => c.key !== 'all').forEach(cat => {
      const rawItems = getVocabListByCategory(cat.key);
      const items = isVocabHideMastered ? rawItems.filter(it => {
        const mw = it.kana || it.jp;
        return !state.learnedVocab.has(it.jp) && !state.learnedVocab.has(mw);
      }) : rawItems;

      const catMastered = rawItems.filter(it => {
        const mw = it.kana || it.jp;
        return state.learnedVocab.has(it.jp) || state.learnedVocab.has(mw);
      }).length;

      totalAllWords += rawItems.length;
      totalMasteredWords += catMastered;

      const accItem = document.createElement('div');
      accItem.className = `vocab-accordion-item vocab-item ${activeAccordionCategoryKey === cat.key ? 'is-open' : ''}`;
      accItem.id = `vocab-acc-${cat.key}`;

      const headerBtn = document.createElement('button');
      headerBtn.type = 'button';
      headerBtn.className = 'vocab-accordion-header';
      headerBtn.setAttribute('aria-expanded', activeAccordionCategoryKey === cat.key ? 'true' : 'false');
      headerBtn.innerHTML = `
        <div class="vocab-acc-info">
          <span class="vocab-acc-title">${cat.label}</span>
          <span class="vocab-acc-meta">${rawItems.length} kata · ${catMastered} dikuasai</span>
        </div>
        <svg viewBox="0 0 24 24" class="vocab-acc-chevron" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      `;

      const bodyDiv = document.createElement('div');
      bodyDiv.className = 'vocab-accordion-body';
      bodyDiv.style.display = (activeAccordionCategoryKey === cat.key) ? 'block' : 'none';

      if (activeAccordionCategoryKey === cat.key) {
        const rowFrag = document.createDocumentFragment();
        items.forEach((item, idx) => {
          rowFrag.appendChild(renderVocabRowElement(item, idx, items));
        });
        bodyDiv.appendChild(rowFrag);
      }

      headerBtn.onclick = () => {
        if (activeAccordionCategoryKey === cat.key) {
          activeAccordionCategoryKey = null;
        } else {
          activeAccordionCategoryKey = cat.key;
        }
        renderVocabExplore();
      };

      accItem.appendChild(headerBtn);
      accItem.appendChild(bodyDiv);
      frag.appendChild(accItem);
    });

    container.appendChild(frag);

    if (infoMeta) {
      infoMeta.textContent = `Semua Kosakata · ${totalAllWords} kata (${totalMasteredWords} dikuasai)`;
    }
    if (emptyState) emptyState.classList.add('hidden');
    return;
  }

  // KASUS B: Kategori Tunggal ATAU Ada Pencarian Aktif
  let itemsToRender = [];
  if (currentVocabCategory === 'all') {
    itemsToRender = filterVocabItems(getAllVocabList());
  } else {
    itemsToRender = filterVocabItems(getVocabListByCategory(currentVocabCategory));
  }

  currentFilteredVocabList = itemsToRender;

  if (itemsToRender.length === 0) {
    if (emptyState) emptyState.classList.remove('hidden');
    if (infoMeta) infoMeta.textContent = '0 kata ditemukan';
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  const catObj = VOCAB_CATEGORIES_CONFIG.find(c => c.key === currentVocabCategory);
  const catLabel = catObj ? catObj.label : 'Semua Kosakata';
  if (infoMeta) {
    infoMeta.textContent = `${catLabel} · ${itemsToRender.length} kata${isSearchActive ? ` untuk "${currentVocabSearchQuery}"` : ''}`;
  }

  const frag = document.createDocumentFragment();
  itemsToRender.forEach((item, index) => {
    frag.appendChild(renderVocabRowElement(item, index, itemsToRender));
  });
  container.appendChild(frag);
}

// ====================================================
// FASE 2: DETAIL KATA BOTTOM SHEET DIALOG
// ====================================================

let lastActiveRowTrigger = null;
let currentSheetItem = null;

function openVocabDetailSheet(item, index, listRef, triggerElement = null) {
  currentSheetItem = item;
  currentDetailVocabIndex = index;
  currentFilteredVocabList = listRef || [item];
  lastActiveRowTrigger = triggerElement;

  syncVocabDetailSheetUI();

  const dialog = document.getElementById('vocab-detail-sheet');
  if (!dialog) return;

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}
window.openVocabDetailSheet = openVocabDetailSheet;

function closeVocabDetailSheet() {
  const dialog = document.getElementById('vocab-detail-sheet');
  if (dialog) {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }
  if (lastActiveRowTrigger && typeof lastActiveRowTrigger.focus === 'function') {
    lastActiveRowTrigger.focus();
  }
}
window.closeVocabDetailSheet = closeVocabDetailSheet;

function syncVocabDetailSheetUI() {
  if (!currentSheetItem) return;
  const item = currentSheetItem;
  const mainWord = item.kana || item.jp;
  const isMastered = state.learnedVocab.has(item.jp) || state.learnedVocab.has(mainWord);

  const catName = VOCAB_CATEGORIES_MAP[item.categoryKey] || 'Kosakata';
  const metaTag = document.getElementById('vocab-sheet-meta-tag');
  if (metaTag) metaTag.textContent = `${catName} · ${item.level || 'N5'}`;

  const jpEl = document.getElementById('vocab-sheet-word-title');
  if (jpEl) jpEl.textContent = mainWord;

  const romajiEl = document.getElementById('vocab-sheet-romaji');
  if (romajiEl) romajiEl.textContent = item.reading || '';

  const idEl = document.getElementById('vocab-sheet-id');
  if (idEl) idEl.textContent = item.id || '';

  // Contoh kalimat (split Jepang dan terjemahan jika dalam tanda kurung)
  const exampleJpEl = document.getElementById('vocab-sheet-example-jp');
  const exampleIdEl = document.getElementById('vocab-sheet-example-id');
  if (item.example) {
    const match = item.example.match(/^(.*?)\((.*?)\)$/);
    if (match) {
      if (exampleJpEl) exampleJpEl.textContent = match[1].trim();
      if (exampleIdEl) exampleIdEl.textContent = match[2].trim();
    } else {
      if (exampleJpEl) exampleJpEl.textContent = item.example;
      if (exampleIdEl) exampleIdEl.textContent = '';
    }
  } else {
    if (exampleJpEl) exampleJpEl.textContent = '-';
    if (exampleIdEl) exampleIdEl.textContent = '';
  }

  // Mastered button toggle state
  const masterBtn = document.getElementById('vocab-sheet-master-btn');
  const masterText = document.getElementById('vocab-sheet-master-text');
  if (masterBtn && masterText) {
    masterBtn.classList.toggle('is-mastered', isMastered);
    masterText.textContent = isMastered ? 'Sudah Dikuasai ✓' : 'Tandai Sudah Dikuasai';
  }

  // Navigation counter ("3 dari 18")
  const counterEl = document.getElementById('vocab-sheet-nav-counter');
  if (counterEl) {
    counterEl.textContent = `${currentDetailVocabIndex + 1} dari ${currentFilteredVocabList.length}`;
  }

  const prevBtn = document.getElementById('vocab-sheet-prev-btn');
  const nextBtn = document.getElementById('vocab-sheet-next-btn');
  if (prevBtn) prevBtn.disabled = (currentDetailVocabIndex <= 0);
  if (nextBtn) nextBtn.disabled = (currentDetailVocabIndex >= currentFilteredVocabList.length - 1);
}

function playCurrentSheetAudio() {
  if (!currentSheetItem) return;
  const word = currentSheetItem.kana || currentSheetItem.jp;
  if (typeof speakJapanese === 'function') {
    speakJapanese(word);
  }
}
window.playCurrentSheetAudio = playCurrentSheetAudio;

function toggleCurrentSheetMastered() {
  if (!currentSheetItem) return;
  const word = currentSheetItem.kana || currentSheetItem.jp;

  if (state.learnedVocab.has(currentSheetItem.jp) || state.learnedVocab.has(word)) {
    state.learnedVocab.delete(currentSheetItem.jp);
    state.learnedVocab.delete(word);
    showToast(`Kosakata "${word}" dihapus dari daftar hafal`, 'info');
  } else {
    state.learnedVocab.add(currentSheetItem.jp);
    state.learnedVocab.add(word);
    showToast(`Kosakata "${word}" berhasil dikuasai!`, 'success');
  }

  saveState();
  updateProgressBars();
  syncVocabDetailSheetUI();
  renderVocabExplore();
}
window.toggleCurrentSheetMastered = toggleCurrentSheetMastered;

function navVocabDetail(delta) {
  const nextIdx = currentDetailVocabIndex + delta;
  if (nextIdx >= 0 && nextIdx < currentFilteredVocabList.length) {
    currentDetailVocabIndex = nextIdx;
    currentSheetItem = currentFilteredVocabList[nextIdx];
    syncVocabDetailSheetUI();
  }
}
window.navVocabDetail = navVocabDetail;

// ====================================================
// FASE 3: BAR AKSI STICKY & SHEET ATUR LATIHAN
// ====================================================

function syncVocabPracticeActionBar() {
  const metaEl = document.getElementById('vocab-action-meta');
  if (!metaEl) return;
  const catName = VOCAB_CATEGORIES_MAP[currentVocabCategory] || 'Semua Kosakata';
  const items = (currentVocabCategory === 'all') ? getAllVocabList() : getVocabListByCategory(currentVocabCategory);
  metaEl.textContent = `${catName} · ${items.length} kata`;
}

function openVocabPracticeSheet() {
  // Muat opsi tersimpan
  try {
    const raw = localStorage.getItem('sijapanese_vocab_practice_config');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.mode) vocabPracticeConfig.mode = parsed.mode;
      if (parsed.scope) vocabPracticeConfig.scope = parsed.scope;
      if (parsed.batch) vocabPracticeConfig.batch = parsed.batch;
    }
  } catch (e) {}

  syncVocabPracticeSheetUI();

  const dialog = document.getElementById('vocab-practice-sheet');
  if (!dialog) return;

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}
window.openVocabPracticeSheet = openVocabPracticeSheet;

function closeVocabPracticeSheet() {
  const dialog = document.getElementById('vocab-practice-sheet');
  if (dialog) {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }
}
window.closeVocabPracticeSheet = closeVocabPracticeSheet;

function setPracticeMode(mode) {
  vocabPracticeConfig.mode = mode;
  savePracticeConfig();
  syncVocabPracticeSheetUI();
}
window.setPracticeMode = setPracticeMode;

function setPracticeScope(scope) {
  vocabPracticeConfig.scope = scope;
  savePracticeConfig();
  syncVocabPracticeSheetUI();
}
window.setPracticeScope = setPracticeScope;

function setPracticeBatch(batch) {
  vocabPracticeConfig.batch = batch;
  savePracticeConfig();
  syncVocabPracticeSheetUI();
}
window.setPracticeBatch = setPracticeBatch;

function savePracticeConfig() {
  try {
    localStorage.setItem('sijapanese_vocab_practice_config', JSON.stringify(vocabPracticeConfig));
  } catch (e) {}
}

function syncVocabPracticeSheetUI() {
  const dialog = document.getElementById('vocab-practice-sheet');
  if (!dialog) return;

  // 1. Mode Card
  dialog.querySelectorAll('.vocab-mode-card').forEach(card => {
    const input = card.querySelector('input[name="practice_mode"]');
    const isAct = (input && input.value === vocabPracticeConfig.mode);
    card.classList.toggle('active', isAct);
    if (input) input.checked = isAct;
  });

  // 2. Scope Button
  const catLabel = VOCAB_CATEGORIES_MAP[currentVocabCategory] || 'Kategori Ini';
  const scopeCurrentLabel = document.getElementById('scope-current-label');
  if (scopeCurrentLabel) {
    scopeCurrentLabel.textContent = (currentVocabCategory === 'all') ? 'Semua Kata' : catLabel;
  }

  dialog.querySelectorAll('.vocab-scope-seg').forEach(btn => {
    const id = btn.id;
    const isAct = (id === `btn-scope-${vocabPracticeConfig.scope}`);
    btn.classList.toggle('active', isAct);
  });

  // 3. Batch Segment
  dialog.querySelectorAll('.vocab-count-seg').forEach(btn => {
    const cnt = btn.getAttribute('data-count');
    const isAct = (cnt === String(vocabPracticeConfig.batch));
    btn.classList.toggle('active', isAct);
  });

  // Submit button label
  const submitBtn = document.getElementById('vocab-btn-practice-submit');
  if (submitBtn) {
    const cntLabel = vocabPracticeConfig.batch === 'all' ? 'Semua' : `${vocabPracticeConfig.batch} kata`;
    submitBtn.textContent = `Mulai · ${cntLabel}`;
  }
}

function submitVocabPracticeSheet() {
  closeVocabPracticeSheet();

  let pool = [];
  if (vocabPracticeConfig.scope === 'all') {
    pool = getAllVocabList();
  } else if (vocabPracticeConfig.scope === 'unmastered') {
    const source = (currentVocabCategory === 'all') ? getAllVocabList() : getVocabListByCategory(currentVocabCategory);
    pool = source.filter(it => {
      const mw = it.kana || it.jp;
      return !state.learnedVocab.has(it.jp) && !state.learnedVocab.has(mw);
    });
    if (pool.length === 0) {
      showToast('Seluruh kata pada pilihan ini telah dikuasai! Memulai dengan semua kata.', 'info');
      pool = source;
    }
  } else {
    pool = getVocabListByCategory(currentVocabCategory);
  }

  if (vocabPracticeConfig.mode === 'flashcard') {
    startVocabFullscreenFlashcard(pool, vocabPracticeConfig.batch);
  } else {
    startVocabFullscreenQuiz(pool, vocabPracticeConfig.batch);
  }
}
window.submitVocabPracticeSheet = submitVocabPracticeSheet;

// ====================================================
// FASE 3: FULLSCREEN EXERCISE ENGINE (FLASHCARD & QUIZ)
// ====================================================

let activeExerciseMode = null;

function confirmExitVocabExercise(mode) {
  if (confirm('Latihan sedang berjalan. Yakin ingin keluar?')) {
    exitVocabFullscreenExercise(mode);
  }
}
window.confirmExitVocabExercise = confirmExitVocabExercise;

function exitVocabFullscreenExercise(mode) {
  activeExerciseMode = null;
  document.body.classList.remove('in-vocab-exercise');

  const fcView = document.getElementById('vocab-view-flashcard');
  const qzView = document.getElementById('vocab-view-quiz');
  if (fcView) fcView.classList.add('hidden');
  if (qzView) qzView.classList.add('hidden');

  renderVocabExplore();
  syncVocabPracticeActionBar();
}
window.exitVocabFullscreenExercise = exitVocabFullscreenExercise;

// --- FLASHCARD ENGINE ---
let fcDeck = [];
let fcCurrentIdx = 0;
let fcRoundUnmastered = [];
let fcMasteredCount = 0;
let fcRoundNum = 1;

function startVocabFullscreenFlashcard(pool, batchSize) {
  activeExerciseMode = 'flashcard';
  document.body.classList.add('in-vocab-exercise');

  const fcView = document.getElementById('vocab-view-flashcard');
  if (fcView) fcView.classList.remove('hidden');

  const checkpoint = document.getElementById('flash-checkpoint-modal');
  if (checkpoint) checkpoint.classList.add('hidden');

  const shuffled = shuffle([...pool]);
  let targetCount = shuffled.length;
  if (batchSize !== 'all') {
    const num = parseInt(batchSize, 10);
    if (!isNaN(num) && num > 0) targetCount = Math.min(num, shuffled.length);
  }

  fcDeck = shuffled.slice(0, targetCount);
  fcCurrentIdx = 0;
  fcRoundUnmastered = [];
  fcMasteredCount = 0;
  fcRoundNum = 1;

  renderCurrentFlashcard();
}

function renderCurrentFlashcard() {
  if (fcCurrentIdx >= fcDeck.length) {
    showFlashcardCheckpoint();
    return;
  }

  const card = fcDeck[fcCurrentIdx];
  const mainWord = card.kana || card.jp;

  const cardEl = document.getElementById('flashcard-card');
  if (cardEl) cardEl.classList.remove('flipped');

  const fillEl = document.getElementById('flashcard-progress-fill');
  if (fillEl) {
    fillEl.style.width = `${Math.round(((fcCurrentIdx + 1) / fcDeck.length) * 100)}%`;
  }

  const counterEl = document.getElementById('flashcard-counter-text');
  if (counterEl) {
    counterEl.textContent = `${fcCurrentIdx + 1} / ${fcDeck.length}`;
  }

  const roundBadge = document.getElementById('flashcard-round-badge');
  if (roundBadge) roundBadge.textContent = `Putaran ${fcRoundNum}`;

  const frontJp = document.getElementById('flashcard-front-jp');
  if (frontJp) frontJp.textContent = mainWord;

  const backReading = document.getElementById('flashcard-back-reading');
  if (backReading) backReading.textContent = card.reading || '';

  const backMeaning = document.getElementById('flashcard-back-meaning');
  if (backMeaning) backMeaning.textContent = card.id || '';

  const backExample = document.getElementById('flashcard-back-example');
  if (backExample) backExample.textContent = card.example || '';
}

function flipFlashcard() {
  const cardEl = document.getElementById('flashcard-card');
  if (cardEl) cardEl.classList.toggle('flipped');
}
window.flipFlashcard = flipFlashcard;

function playCurrentFlashcardAudio(e) {
  if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
  if (fcDeck[fcCurrentIdx]) {
    const mw = fcDeck[fcCurrentIdx].kana || fcDeck[fcCurrentIdx].jp;
    if (typeof speakJapanese === 'function') speakJapanese(mw);
  }
}
window.playCurrentFlashcardAudio = playCurrentFlashcardAudio;

function markFlashcardReview(e) {
  if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
  const currentCard = fcDeck[fcCurrentIdx];
  fcRoundUnmastered.push(currentCard);
  if (typeof playNegativeTone === 'function') playNegativeTone();
  fcCurrentIdx++;
  renderCurrentFlashcard();
}
window.markFlashcardReview = markFlashcardReview;

function markFlashcardMastered(e) {
  if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
  const currentCard = fcDeck[fcCurrentIdx];
  const mw = currentCard.kana || currentCard.jp;

  state.learnedVocab.add(currentCard.jp);
  state.learnedVocab.add(mw);
  saveState();
  updateProgressBars();

  fcMasteredCount++;
  if (typeof playPositiveChime === 'function') playPositiveChime();

  fcCurrentIdx++;
  renderCurrentFlashcard();
}
window.markFlashcardMastered = markFlashcardMastered;

function showFlashcardCheckpoint() {
  const checkpoint = document.getElementById('flash-checkpoint-modal');
  if (!checkpoint) return;

  const masteredEl = document.getElementById('flash-checkpoint-mastered-count');
  if (masteredEl) masteredEl.textContent = `${fcMasteredCount}`;

  const unmasteredEl = document.getElementById('flash-checkpoint-unmastered-count');
  if (unmasteredEl) unmasteredEl.textContent = `${fcRoundUnmastered.length} kartu perlu diulang`;

  const nextBtn = document.getElementById('btn-flash-next-round');
  if (nextBtn) {
    if (fcRoundUnmastered.length > 0) {
      nextBtn.style.display = 'flex';
      nextBtn.textContent = `Lanjut Putaran ${fcRoundNum + 1} (${fcRoundUnmastered.length} Kartu)`;
    } else {
      nextBtn.style.display = 'none';
    }
  }

  checkpoint.classList.remove('hidden');
}

function continueToNextFlashcardRound() {
  if (fcRoundUnmastered.length === 0) {
    exitVocabFullscreenExercise('flashcard');
    return;
  }
  fcDeck = shuffle([...fcRoundUnmastered]);
  fcCurrentIdx = 0;
  fcRoundUnmastered = [];
  fcRoundNum++;

  const checkpoint = document.getElementById('flash-checkpoint-modal');
  if (checkpoint) checkpoint.classList.add('hidden');

  renderCurrentFlashcard();
}
window.continueToNextFlashcardRound = continueToNextFlashcardRound;

// --- QUIZ ENGINE ---
let vqQuestions = [];
let vqCurrentIdx = 0;
let vqCorrect = 0;
let vqMissed = [];
let vqAnswerLocked = false;

function startVocabFullscreenQuiz(pool, batchSize) {
  activeExerciseMode = 'quiz';
  document.body.classList.add('in-vocab-exercise');

  const qzView = document.getElementById('vocab-view-quiz');
  if (qzView) qzView.classList.remove('hidden');

  const playScreen = document.getElementById('vocab-quiz-play');
  if (playScreen) playScreen.classList.remove('hidden');

  const resultScreen = document.getElementById('vocab-quiz-result');
  if (resultScreen) resultScreen.classList.add('hidden');

  const shuffledPool = shuffle([...pool]);
  let targetCount = shuffledPool.length;
  if (batchSize !== 'all') {
    const num = parseInt(batchSize, 10);
    if (!isNaN(num) && num > 0) targetCount = Math.min(num, shuffledPool.length);
  }

  const quizWords = shuffledPool.slice(0, targetCount);

  // Generate Questions
  vqQuestions = quizWords.map((targetWord, qIndex) => {
    const mainWord = targetWord.kana || targetWord.jp;
    const distractors = shuffle(shuffledPool.filter(w => (w.kana || w.jp) !== mainWord)).slice(0, 3);
    const formatType = (qIndex % 3 === 0) ? 'meaning' : ((qIndex % 3 === 1) ? 'reading' : 'audio');

    let prompt = '';
    let typeBadge = '';
    let correctText = '';
    let options = [];

    if (formatType === 'meaning') {
      typeBadge = 'Tebak Arti Kata';
      prompt = 'Pilih arti yang tepat untuk kosakata berikut:';
      correctText = targetWord.id;
      options = shuffle([targetWord.id, ...distractors.map(d => d.id)]);
    } else if (formatType === 'reading') {
      typeBadge = 'Tebak Cara Baca';
      prompt = `Pilih cara baca (Romaji) yang tepat untuk: "${mainWord}"`;
      correctText = targetWord.reading;
      options = shuffle([targetWord.reading, ...distractors.map(d => d.reading)]);
    } else {
      typeBadge = 'Pendengaran (Audio)';
      prompt = 'Dengarkan audio, lalu pilih arti yang sesuai:';
      correctText = targetWord.id;
      options = shuffle([targetWord.id, ...distractors.map(d => d.id)]);
    }

    return {
      word: targetWord,
      mainWord,
      formatType,
      typeBadge,
      prompt,
      correctText,
      options
    };
  });

  vqCurrentIdx = 0;
  vqCorrect = 0;
  vqMissed = [];
  vqAnswerLocked = false;

  renderVocabQuizFullscreenQuestion();
}

function renderVocabQuizFullscreenQuestion() {
  if (vqCurrentIdx >= vqQuestions.length) {
    renderVocabQuizFullscreenResult();
    return;
  }

  vqAnswerLocked = false;
  const q = vqQuestions[vqCurrentIdx];

  const fillEl = document.getElementById('vocab-quiz-progress-fill');
  if (fillEl) {
    fillEl.style.width = `${Math.round(((vqCurrentIdx + 1) / vqQuestions.length) * 100)}%`;
  }

  const stepText = document.getElementById('vocab-quiz-step-text');
  if (stepText) {
    stepText.textContent = `${vqCurrentIdx + 1} / ${vqQuestions.length}`;
  }

  const typeBadge = document.getElementById('vocab-q-type-badge');
  if (typeBadge) typeBadge.textContent = q.typeBadge;

  const promptEl = document.getElementById('vocab-q-prompt');
  if (promptEl) promptEl.textContent = q.prompt;

  const jpEl = document.getElementById('vocab-q-main-jp');
  if (jpEl) {
    jpEl.textContent = (q.formatType === 'audio') ? '???' : q.mainWord;
  }

  const readingEl = document.getElementById('vocab-q-sub-reading');
  if (readingEl) {
    readingEl.textContent = (q.formatType === 'audio' || q.formatType === 'reading') ? '' : (q.word.reading || '');
  }

  const feedbackBox = document.getElementById('vocab-quiz-feedback-box');
  if (feedbackBox) {
    feedbackBox.className = 'quiz-feedback-bar hidden';
    feedbackBox.innerHTML = '';
  }

  const optionsContainer = document.getElementById('vocab-quiz-options-container');
  if (optionsContainer) {
    optionsContainer.innerHTML = q.options.map((opt, idx) => `
      <button type="button" class="btn-quiz-answer" id="vqz-opt-${idx}" data-val="${escapeHtml(opt)}" onclick="answerVocabFullscreenQuiz('${escapeHtml(opt)}', 'vqz-opt-${idx}')">
        <span>${escapeHtml(opt)}</span>
      </button>
    `).join('');
  }

  if (q.formatType === 'audio') {
    if (typeof speakJapanese === 'function') speakJapanese(q.mainWord);
  }
}

function playQuizTargetAudio() {
  if (vqQuestions[vqCurrentIdx]) {
    const mw = vqQuestions[vqCurrentIdx].mainWord;
    if (typeof speakJapanese === 'function') speakJapanese(mw);
  }
}
window.playQuizTargetAudio = playQuizTargetAudio;

function answerVocabFullscreenQuiz(chosen, btnId) {
  if (vqAnswerLocked) return;
  vqAnswerLocked = true;

  const q = vqQuestions[vqCurrentIdx];
  const isCorrect = (chosen === q.correctText);

  if (isCorrect) {
    vqCorrect++;
    if (typeof playPositiveChime === 'function') playPositiveChime();
  } else {
    vqMissed.push(q.word);
    if (typeof playNegativeTone === 'function') playNegativeTone();
  }

  document.querySelectorAll('#vocab-quiz-options-container .btn-quiz-answer').forEach(btn => {
    btn.disabled = true;
    const val = btn.getAttribute('data-val');
    if (val === q.correctText) {
      btn.classList.add('is-correct');
      btn.innerHTML = `<span>${val}</span> <span class="answer-status-label">(Benar)</span>`;
    } else if (btn.id === btnId) {
      btn.classList.add('is-wrong');
      btn.innerHTML = `<span>${val}</span> <span class="answer-status-label">(Salah)</span>`;
    }
  });

  const feedbackBox = document.getElementById('vocab-quiz-feedback-box');
  if (feedbackBox) {
    feedbackBox.classList.remove('hidden');
    feedbackBox.innerHTML = `
      <div class="feedback-msg ${isCorrect ? 'msg-correct' : 'msg-wrong'}">
        ${isCorrect ? 'Jawaban tepat!' : `Jawaban tepat: <strong>${escapeHtml(q.correctText)}</strong>`}
      </div>
      <button type="button" class="btn-quiz-next" id="btn-vocab-quiz-next" onclick="nextVocabQuizQuestion()">
        Lanjut
      </button>
    `;
    const nextBtn = document.getElementById('btn-vocab-quiz-next');
    if (nextBtn) nextBtn.focus();
  }
}
window.answerVocabFullscreenQuiz = answerVocabFullscreenQuiz;

function nextVocabQuizQuestion() {
  vqCurrentIdx++;
  renderVocabQuizFullscreenQuestion();
}
window.nextVocabQuizQuestion = nextVocabQuizQuestion;

function renderVocabQuizFullscreenResult() {
  const playScreen = document.getElementById('vocab-quiz-play');
  if (playScreen) playScreen.classList.add('hidden');

  const resultScreen = document.getElementById('vocab-quiz-result');
  if (!resultScreen) return;
  resultScreen.classList.remove('hidden');

  const total = vqQuestions.length || 1;
  const score = Math.round((vqCorrect / total) * 100);
  const isPassed = score >= 70;
  const grade = score >= 85 ? 'Grade A' : (score >= 70 ? 'Grade B' : (score >= 60 ? 'Grade C' : 'Grade D'));

  // Sinkronkan rapor guru
  if (typeof window.recordStudentEvaluation === 'function') {
    window.recordStudentEvaluation(score, 901, 'Kuis Kosakata');
  }

  const scoreEl = document.getElementById('vocab-result-score-val');
  if (scoreEl) scoreEl.textContent = String(score);

  const statusEl = document.getElementById('vocab-result-status-text');
  if (statusEl) {
    statusEl.className = `quiz-result-badge-status ${isPassed ? 'status-pass' : 'status-remedial'}`;
    statusEl.textContent = isPassed ? 'LULUS EVALUASI' : 'REMEDIAL';
  }

  const pointsEl = document.getElementById('vocab-result-points-val');
  if (pointsEl) pointsEl.textContent = grade;

  const correctEl = document.getElementById('vocab-result-correct-count');
  if (correctEl) correctEl.textContent = `${vqCorrect} dari ${total} benar`;

  const missedBox = document.getElementById('vocab-quiz-missed-box');
  const missedGrid = document.getElementById('vocab-quiz-missed-grid');
  if (missedBox && missedGrid) {
    if (vqMissed.length > 0) {
      missedBox.classList.remove('hidden');
      missedGrid.innerHTML = vqMissed.map(m => {
        const mw = m.kana || m.jp;
        return `
          <button type="button" class="quiz-missed-chip" onclick="speakJapanese('${mw}')" aria-label="${mw}, ${m.reading}">
            <span class="m-char" lang="ja">${mw}</span>
            <span class="m-romaji">${m.id}</span>
          </button>
        `;
      }).join('');
    } else {
      missedBox.classList.add('hidden');
    }
  }
}

function retryCurrentVocabQuiz() {
  startVocabFullscreenQuiz(vqQuestions.map(q => q.word), String(vqQuestions.length));
}
window.retryCurrentVocabQuiz = retryCurrentVocabQuiz;


// ====================================================
// MASTER GAME CONFIGURATION & QUESTION BANK MANAGER
// ====================================================
const GAME_CONFIG_STORAGE_KEY = 'sijapanese_minigames_config';

const PRESET_HIRAGANA_46 = [
  { char: 'あ', romaji: 'a', mean: 'Vokal A' },
  { char: 'い', romaji: 'i', mean: 'Vokal I' },
  { char: 'う', romaji: 'u', mean: 'Vokal U' },
  { char: 'え', romaji: 'e', mean: 'Vokal E' },
  { char: 'お', romaji: 'o', mean: 'Vokal O' },
  { char: 'か', romaji: 'ka', mean: 'Baris K - Ka' },
  { char: 'き', romaji: 'ki', mean: 'Baris K - Ki' },
  { char: 'く', romaji: 'ku', mean: 'Baris K - Ku' },
  { char: 'け', romaji: 'ke', mean: 'Baris K - Ke' },
  { char: 'こ', romaji: 'ko', mean: 'Baris K - Ko' },
  { char: 'さ', romaji: 'sa', mean: 'Baris S - Sa' },
  { char: 'し', romaji: 'shi', mean: 'Baris S - Shi' },
  { char: 'す', romaji: 'su', mean: 'Baris S - Su' },
  { char: 'せ', romaji: 'se', mean: 'Baris S - Se' },
  { char: 'そ', romaji: 'so', mean: 'Baris S - So' },
  { char: 'た', romaji: 'ta', mean: 'Baris T - Ta' },
  { char: 'ち', romaji: 'chi', mean: 'Baris T - Chi' },
  { char: 'つ', romaji: 'tsu', mean: 'Baris T - Tsu' },
  { char: 'て', romaji: 'te', mean: 'Baris T - Te' },
  { char: 'と', romaji: 'to', mean: 'Baris T - To' },
  { char: 'な', romaji: 'na', mean: 'Baris N - Na' },
  { char: 'に', romaji: 'ni', mean: 'Baris N - Ni' },
  { char: 'ぬ', romaji: 'nu', mean: 'Baris N - Nu' },
  { char: 'ね', romaji: 'ne', mean: 'Baris N - Ne' },
  { char: 'の', romaji: 'no', mean: 'Baris N - No' },
  { char: 'は', romaji: 'ha', mean: 'Baris H - Ha' },
  { char: 'ひ', romaji: 'hi', mean: 'Baris H - Hi' },
  { char: 'ふ', romaji: 'fu', mean: 'Baris H - Fu' },
  { char: 'へ', romaji: 'he', mean: 'Baris H - He' },
  { char: 'ほ', romaji: 'ho', mean: 'Baris H - Ho' },
  { char: 'ま', romaji: 'ma', mean: 'Baris M - Ma' },
  { char: 'み', romaji: 'mi', mean: 'Baris M - Mi' },
  { char: 'む', romaji: 'mu', mean: 'Baris M - Mu' },
  { char: 'め', romaji: 'me', mean: 'Baris M - Me' },
  { char: 'も', romaji: 'mo', mean: 'Baris M - Mo' },
  { char: 'や', romaji: 'ya', mean: 'Baris Y - Ya' },
  { char: 'ゆ', romaji: 'yu', mean: 'Baris Y - Yu' },
  { char: 'よ', romaji: 'yo', mean: 'Baris Y - Yo' },
  { char: 'ら', romaji: 'ra', mean: 'Baris R - Ra' },
  { char: 'り', romaji: 'ri', mean: 'Baris R - Ri' },
  { char: 'る', romaji: 'ru', mean: 'Baris R - Ru' },
  { char: 'れ', romaji: 're', mean: 'Baris R - Re' },
  { char: 'ろ', romaji: 'ro', mean: 'Baris R - Ro' },
  { char: 'わ', romaji: 'wa', mean: 'Baris W - Wa' },
  { char: 'を', romaji: 'wo', mean: 'Baris W - Wo (Partikel)' },
  { char: 'ん', romaji: 'n', mean: 'Konsonan Sengau N' }
];

const PRESET_KATAKANA_46 = [
  { char: 'ア', romaji: 'a', mean: 'Vokal A' },
  { char: 'イ', romaji: 'i', mean: 'Vokal I' },
  { char: 'ウ', romaji: 'u', mean: 'Vokal U' },
  { char: 'エ', romaji: 'e', mean: 'Vokal E' },
  { char: 'オ', romaji: 'o', mean: 'Vokal O' },
  { char: 'カ', romaji: 'ka', mean: 'Baris K - Ka' },
  { char: 'キ', romaji: 'ki', mean: 'Baris K - Ki' },
  { char: 'ク', romaji: 'ku', mean: 'Baris K - Ku' },
  { char: 'ケ', romaji: 'ke', mean: 'Baris K - Ke' },
  { char: 'コ', romaji: 'ko', mean: 'Baris K - Ko' },
  { char: 'サ', romaji: 'sa', mean: 'Baris S - Sa' },
  { char: 'シ', romaji: 'shi', mean: 'Baris S - Shi' },
  { char: 'ス', romaji: 'su', mean: 'Baris S - Su' },
  { char: 'セ', romaji: 'se', mean: 'Baris S - Se' },
  { char: 'ソ', romaji: 'so', mean: 'Baris S - So' },
  { char: 'タ', romaji: 'ta', mean: 'Baris T - Ta' },
  { char: 'チ', romaji: 'chi', mean: 'Baris T - Chi' },
  { char: 'ツ', romaji: 'tsu', mean: 'Baris T - Tsu' },
  { char: 'テ', romaji: 'te', mean: 'Baris T - Te' },
  { char: 'ト', romaji: 'to', mean: 'Baris T - To' },
  { char: 'ナ', romaji: 'na', mean: 'Baris N - Na' },
  { char: 'ニ', romaji: 'ni', mean: 'Baris N - Ni' },
  { char: 'ヌ', romaji: 'nu', mean: 'Baris N - Nu' },
  { char: 'ネ', romaji: 'ne', mean: 'Baris N - Ne' },
  { char: 'ノ', romaji: 'no', mean: 'Baris N - No' },
  { char: 'ハ', romaji: 'ha', mean: 'Baris H - Ha' },
  { char: 'ヒ', romaji: 'hi', mean: 'Baris H - Hi' },
  { char: 'フ', romaji: 'fu', mean: 'Baris H - Fu' },
  { char: 'ヘ', romaji: 'he', mean: 'Baris H - He' },
  { char: 'ホ', romaji: 'ho', mean: 'Baris H - Ho' },
  { char: 'マ', romaji: 'ma', mean: 'Baris M - Ma' },
  { char: 'ミ', romaji: 'mi', mean: 'Baris M - Mi' },
  { char: 'ム', romaji: 'mu', mean: 'Baris M - Mu' },
  { char: 'メ', romaji: 'me', mean: 'Baris M - Me' },
  { char: 'モ', romaji: 'mo', mean: 'Baris M - Mo' },
  { char: 'ヤ', romaji: 'ya', mean: 'Baris Y - Ya' },
  { char: 'ユ', romaji: 'yu', mean: 'Baris Y - Yu' },
  { char: 'ヨ', romaji: 'yo', mean: 'Baris Y - Yo' },
  { char: 'ラ', romaji: 'ra', mean: 'Baris R - Ra' },
  { char: 'リ', romaji: 'ri', mean: 'Baris R - Ri' },
  { char: 'ル', romaji: 'ru', mean: 'Baris R - Ru' },
  { char: 'レ', romaji: 're', mean: 'Baris R - Re' },
  { char: 'ロ', romaji: 'ro', mean: 'Baris R - Ro' },
  { char: 'ワ', romaji: 'wa', mean: 'Baris W - Wa' },
  { char: 'ヲ', romaji: 'wo', mean: 'Baris W - Wo (Partikel)' },
  { char: 'ン', romaji: 'n', mean: 'Konsonan Sengau N' }
];

const PRESET_KANJI_N5 = [
  // 1. Alam & Elemen Dasar
  { char: '日', romaji: 'hi / nichi', mean: 'Matahari / Hari' },
  { char: '月', romaji: 'tsuki / getsu', mean: 'Bulan' },
  { char: '木', romaji: 'ki / moku', mean: 'Pohon / Kayu' },
  { char: '山', romaji: 'yama / san', mean: 'Gunung' },
  { char: '川', romaji: 'kawa / gawa', mean: 'Sungai' },
  { char: '田', romaji: 'ta / da', mean: 'Sawah' },
  { char: '人', romaji: 'hito / jin', mean: 'Orang / Manusia' },
  { char: '口', romaji: 'kuchi / guchi', mean: 'Mulut' },
  { char: '車', romaji: 'kuruma / sha', mean: 'Mobil / Kendaraan' },
  { char: '門', romaji: 'mon', mean: 'Gerbang' },
  { char: '火', romaji: 'hi / ka', mean: 'Api' },
  { char: '水', romaji: 'mizu / sui', mean: 'Air' },
  { char: '金', romaji: 'kane / kin', mean: 'Emas / Uang' },
  { char: '土', romaji: 'tsuchi / do', mean: 'Tanah' },
  { char: '本', romaji: 'hon', mean: 'Buku / Asal' },

  // 2. Angka & Satuan (Dasar & Gampang)
  { char: '一', romaji: 'ichi / hito', mean: 'Satu' },
  { char: '二', romaji: 'ni / futa', mean: 'Dua' },
  { char: '三', romaji: 'san / mi', mean: 'Tiga' },
  { char: '四', romaji: 'yon / shi', mean: 'Empat' },
  { char: '五', romaji: 'go / itsu', mean: 'Lima' },
  { char: '六', romaji: 'roku / mu', mean: 'Enam' },
  { char: '七', romaji: 'nana / shichi', mean: 'Tujuh' },
  { char: '八', romaji: 'hachi / ya', mean: 'Delapan' },
  { char: '九', romaji: 'kyuu / ku', mean: 'Sembilan' },
  { char: '十', romaji: 'juu / too', mean: 'Sepuluh' },
  { char: '百', romaji: 'hyaku', mean: 'Seratus' },
  { char: '千', romaji: 'sen', mean: 'Seribu' },
  { char: '万', romaji: 'man', mean: 'Sepuluh Ribu' },
  { char: '円', romaji: 'en', mean: 'Yen (Mata Uang Jepang)' },

  // 3. Arah, Posisi & Ukuran
  { char: '上', romaji: 'ue / jou', mean: 'Atas' },
  { char: '下', romaji: 'shita / ka', mean: 'Bawah' },
  { char: '中', romaji: 'naka / chuu', mean: 'Tengah / Dalam' },
  { char: '左', romaji: 'hidari / sa', mean: 'Kiri' },
  { char: '右', romaji: 'migi / u', mean: 'Kanan' },
  { char: '前', romaji: 'mae / zen', mean: 'Depan / Sebelum' },
  { char: '後', romaji: 'ushiro / ato', mean: 'Belakang / Setelah' },
  { char: '大', romaji: 'oo / dai', mean: 'Besar' },
  { char: '小', romaji: 'chii / shou', mean: 'Kecil' },
  { char: '長', romaji: 'naga / chou', mean: 'Panjang' },
  { char: '白', romaji: 'shiro / haku', mean: 'Putih' },
  { char: '赤', romaji: 'aka / seki', mean: 'Merah' },
  { char: '青', romaji: 'ao / sei', mean: 'Biru' },

  // 4. Waktu, Cuaca & Langit
  { char: '年', romaji: 'toshi / nen', mean: 'Tahun' },
  { char: '今', romaji: 'ima / kon', mean: 'Sekarang' },
  { char: '時', romaji: 'toki / ji', mean: 'Waktu / Jam' },
  { char: '分', romaji: 'fun / bun', mean: 'Menit / Bagian' },
  { char: '半', romaji: 'han', mean: 'Setengah / Separuh' },
  { char: '天', romaji: 'ten', mean: 'Langit / Surga' },
  { char: '気', romaji: 'ki', mean: 'Hawa / Semangat / Cuaca' },
  { char: '雨', romaji: 'ame / u', mean: 'Hujan' },

  // 5. Manusia, Keluarga & Bagian Tubuh
  { char: '男', romaji: 'otoko / dan', mean: 'Laki-laki / Pria' },
  { char: '女', romaji: 'onna / jo', mean: 'Perempuan / Wanita' },
  { char: '子', romaji: 'ko / shi', mean: 'Anak' },
  { char: '目', romaji: 'me / moku', mean: 'Mata' },
  { char: '耳', romaji: 'mimi / ji', mean: 'Telinga' },
  { char: '手', romaji: 'te / shu', mean: 'Tangan' },
  { char: '足', romaji: 'ashi / soku', mean: 'Kaki' },
  { char: '父', romaji: 'chichi / fu', mean: 'Ayah' },
  { char: '母', romaji: 'haha / bo', mean: 'Ibu' },
  { char: '友', romaji: 'tomo / yuu', mean: 'Teman' },

  // 6. Tempat, Sekolah & Makhluk Hidup
  { char: '先', romaji: 'sen / saki', mean: 'Dahulu / Guru' },
  { char: '生', romaji: 'sei / nama', mean: 'Hidup / Murid' },
  { char: '学', romaji: 'gaku / manabu', mean: 'Belajar / Sekolah' },
  { char: '校', romaji: 'kou', mean: 'Gedung Sekolah' },
  { char: '名', romaji: 'na / mei', mean: 'Nama' },
  { char: '国', romaji: 'kuni / koku', mean: 'Negara' },
  { char: '店', romaji: 'mise / ten', mean: 'Toko / Kedai' },
  { char: '駅', romaji: 'eki', mean: 'Stasiun' },
  { char: '道', romaji: 'michi / dou', mean: 'Jalan' },
  { char: '花', romaji: 'hana / ka', mean: 'Bunga' },
  { char: '魚', romaji: 'sakana / gyo', mean: 'Ikan' },
  { char: '犬', romaji: 'inu / ken', mean: 'Anjing' },
  { char: '鳥', romaji: 'tori / chou', mean: 'Burung' },

  // 7. Kata Kerja Tindakan Dasar
  { char: '行', romaji: 'i / kou', mean: 'Pergi' },
  { char: '来', romaji: 'ku / rai', mean: 'Datang' },
  { char: '食', romaji: 'ta / shoku', mean: 'Makan' },
  { char: '飲', romaji: 'no / in', mean: 'Minum' },
  { char: '見', romaji: 'mi / ken', mean: 'Melihat' },
  { char: '聞', romaji: 'ki / bun', mean: 'Mendengar' },
  { char: '読', romaji: 'yo / doku', mean: 'Membaca' },
  { char: '書', romaji: 'ka / sho', mean: 'Menulis' },
  { char: '話', romaji: 'hana / wa', mean: 'Berbicara' },
  { char: '買', romaji: 'ka / bai', mean: 'Membeli' },
  { char: '休', romaji: 'yasu / kyuu', mean: 'Istirahat / Libur' },
  { char: '入', romaji: 'hai / nyuu', mean: 'Masuk' },
  { char: '出', romaji: 'de / shutsu', mean: 'Keluar' },
  { char: '立', romaji: 'ta / ritsu', mean: 'Berdiri' }
];

const PRESET_VOCAB_HIRAGANA = [
  { char: 'かさ', romaji: 'kasa', mean: 'Payung' },
  { char: 'ねこ', romaji: 'neko', mean: 'Kucing' },
  { char: 'いぬ', romaji: 'inu', mean: 'Anjing' },
  { char: 'ほん', romaji: 'hon', mean: 'Buku' },
  { char: 'みず', romaji: 'mizu', mean: 'Air' },
  { char: 'さくら', romaji: 'sakura', mean: 'Bunga Sakura' },
  { char: 'はな', romaji: 'hana', mean: 'Bunga / Hidung' },
  { char: 'えき', romaji: 'eki', mean: 'Stasiun' },
  { char: 'あめ', romaji: 'ame', mean: 'Hujan' },
  { char: 'すし', romaji: 'sushi', mean: 'Sushi' },
  { char: 'やま', romaji: 'yama', mean: 'Gunung' },
  { char: 'かわ', romaji: 'kawa', mean: 'Sungai' },
  { char: 'つき', romaji: 'tsuki', mean: 'Bulan' },
  { char: 'くるま', romaji: 'kuruma', mean: 'Mobil' },
  { char: 'せんせい', romaji: 'sensei', mean: 'Guru' },
  { char: 'ともだち', romaji: 'tomodachi', mean: 'Teman' },
  { char: 'がくせい', romaji: 'gakusei', mean: 'Murid / Siswa' },
  { char: 'りんご', romaji: 'ringo', mean: 'Apel' },
  { char: 'とり', romaji: 'tori', mean: 'Burung' },
  { char: 'さかな', romaji: 'sakana', mean: 'Ikan' },
  { char: 'みかん', romaji: 'mikan', mean: 'Jeruk' },
  { char: 'たまご', romaji: 'tamago', mean: 'Telur' },
  { char: 'てがみ', romaji: 'tegami', mean: 'Surat' },
  { char: 'あさ', romaji: 'asa', mean: 'Pagi Hari' },
  { char: 'よる', romaji: 'yoru', mean: 'Malam Hari' }
];

const PRESET_VOCAB_KATAKANA = [
  { char: 'パン', romaji: 'pan', mean: 'Roti' },
  { char: 'テレビ', romaji: 'terebi', mean: 'Televisi' },
  { char: 'カメラ', romaji: 'kamera', mean: 'Kamera' },
  { char: 'バス', romaji: 'basu', mean: 'Bus' },
  { char: 'トイレ', romaji: 'toire', mean: 'Toilet' },
  { char: 'ドア', romaji: 'doa', mean: 'Pintu' },
  { char: 'ノート', romaji: 'nooto', mean: 'Buku Catatan' },
  { char: 'ペン', romaji: 'pen', mean: 'Pulpen' },
  { char: 'ホテル', romaji: 'hoteru', mean: 'Hotel' },
  { char: 'コーヒー', romaji: 'koohii', mean: 'Kopi' },
  { char: 'タクシー', romaji: 'takushii', mean: 'Taksi' },
  { char: 'ラジオ', romaji: 'rajio', mean: 'Radio' },
  { char: 'アイス', romaji: 'aisu', mean: 'Es Krim' },
  { char: 'ケーキ', romaji: 'keeki', mean: 'Kue' },
  { char: 'ミルク', romaji: 'miruku', mean: 'Susu' },
  { char: 'シャツ', romaji: 'shatsu', mean: 'Kemeja / Kaos' },
  { char: 'ベッド', romaji: 'beddo', mean: 'Tempat Tidur' },
  { char: 'ビル', romaji: 'biru', mean: 'Gedung' }
];

function buildDefaultQuestions(gameId) {
  const list = [];
  const hMode = (gameId === 'kana-blast' || gameId === 'flash-card' || gameId === 'memory-match' || gameId === 'speed-quiz') ? 'vocab-hiragana' : 'words';
  const kMode = (gameId === 'kana-blast' || gameId === 'flash-card' || gameId === 'memory-match' || gameId === 'speed-quiz') ? 'vocab-katakana' : 'words';

  // 1. Kosakata Hiragana Utuh (kasa, neko, inu, dll)
  PRESET_VOCAB_HIRAGANA.forEach((item, idx) => {
    list.push({
      id: `${gameId}_vh_${idx + 1}`,
      char: item.char,
      romaji: item.romaji,
      mean: item.mean,
      mode: hMode
    });
  });

  // 2. Kosakata Katakana Utuh (pan, terebi, kamera, dll)
  PRESET_VOCAB_KATAKANA.forEach((item, idx) => {
    list.push({
      id: `${gameId}_vk_${idx + 1}`,
      char: item.char,
      romaji: item.romaji,
      mean: item.mean,
      mode: kMode
    });
  });

  // 3. Kanji N5 Dasar Lengkap
  PRESET_KANJI_N5.forEach((item, idx) => {
    list.push({
      id: `${gameId}_kanji_${idx + 1}`,
      char: item.char,
      romaji: item.romaji,
      mean: item.mean,
      mode: 'kanji-n5'
    });
  });

  return list;
}

function formatShortSubModeName(name) {
  if (!name) return '';
  const str = String(name).trim();

  // "Semua" variants
  if (/^semua\b/i.test(str)) {
    return 'Semua';
  }

  // Hiragana variants
  if (/hiragana/i.test(str)) {
    if (str.includes('かさ') || str.includes('ねこ')) return 'Hiragana';
    if (str.includes('104')) return 'Hiragana 104';
    return 'Hiragana';
  }

  // Katakana variants
  if (/katakana/i.test(str)) {
    if (str.includes('パン') || str.includes('テレビ')) return 'Katakana';
    if (str.includes('104')) return 'Katakana 104';
    return 'Katakana';
  }

  // Kanji variants
  if (/kanji/i.test(str)) {
    return 'Kanji N5';
  }

  // Mix / other
  if (/campuran/i.test(str)) {
    return 'Campuran';
  }
  if (/kata pendek/i.test(str)) {
    return 'Kata Pendek';
  }
  if (/kosakata mini/i.test(str)) {
    return 'Kosakata Mini';
  }
  if (/susun kosakata/i.test(str)) {
    return 'Susun Kata';
  }

  // If still long and has parentheses, strip them
  if (str.length > 18 && str.includes('(')) {
    return str.replace(/\([^)]+\)/g, '').trim();
  }
  return str;
}

const DEFAULT_GAME_CONFIG = {
  'kana-blast': {
    title: 'Kana Blast',
    durations: [30, 45, 60, 90, 999],
    defaultDuration: 60,
    subModes: [
      { id: 'vocab-hiragana', name: 'Hiragana', active: true },
      { id: 'vocab-katakana', name: 'Katakana', active: true },
      { id: 'kanji-n5', name: 'Kanji N5', active: true },
      { id: 'kana-hiragana', name: 'Hiragana 104', active: true },
      { id: 'kana-katakana', name: 'Katakana 104', active: true },
      { id: 'mix', name: 'Campuran', active: true }
    ],
    customQuestions: buildDefaultQuestions('kana-blast')
  },
  'sky-defense': {
    title: 'Sky Atk Defense (Gerbang Desa)',
    speeds: ['slow', 'normal', 'fast'],
    defaultSpeed: 'normal',
    subModes: [
      { id: 'words', name: 'Kosakata Mini', active: true },
      { id: 'hiragana', name: 'Hiragana', active: true },
      { id: 'katakana', name: 'Katakana', active: true },
      { id: 'kanji-n5', name: 'Kanji N5', active: true },
      { id: 'mix', name: 'Campuran', active: true }
    ],
    customQuestions: buildDefaultQuestions('sky-defense')
  },
  'flash-card': {
    title: 'Flash Card Kosakata & Kanji',
    subModes: [
      { id: 'all', name: 'Semua', active: true },
      { id: 'vocab-hiragana', name: 'Hiragana', active: true },
      { id: 'vocab-katakana', name: 'Katakana', active: true },
      { id: 'kanji-n5', name: 'Kanji N5', active: true }
    ],
    customQuestions: buildDefaultQuestions('flash-card')
  },
  'memory-match': {
    title: 'Pasangkan Kata',
    duration: 60,
    subModes: [
      { id: 'all', name: 'Semua', active: true },
      { id: 'vocab-hiragana', name: 'Hiragana (かさ...)', active: true },
      { id: 'vocab-katakana', name: 'Katakana (パン...)', active: true },
      { id: 'kanji-n5', name: 'Kanji N5', active: true }
    ],
    customQuestions: buildDefaultQuestions('memory-match')
  },
  'sushi-conveyor': {
    title: 'Pasangkan Kata',
    duration: 60,
    subModes: [
      { id: 'all', name: 'Semua', active: true },
      { id: 'vocab-hiragana', name: 'Hiragana (かさ...)', active: true },
      { id: 'vocab-katakana', name: 'Katakana (パン...)', active: true },
      { id: 'kanji-n5', name: 'Kanji N5', active: true }
    ],
    customQuestions: buildDefaultQuestions('memory-match')
  },
  'speed-quiz': {
    title: 'Speed Quiz Mode',
    duration: 30,
    subModes: [
      { id: 'all', name: 'Semua', active: true },
      { id: 'vocab-hiragana', name: 'Hiragana (かさ...)', active: true },
      { id: 'vocab-katakana', name: 'Katakana (パン...)', active: true },
      { id: 'kanji-n5', name: 'Kanji N5', active: true }
    ],
    customQuestions: buildDefaultQuestions('speed-quiz')
  },
  'word-builder': {
    title: 'Word Builder',
    duration: 90,
    subModes: [
      { id: 'word-builder', name: 'Susun Kosakata', active: true }
    ],
    customQuestions: [
      { id: 'wb_c1', char: 'とうきょう', mean: 'Tokyo (Ibu kota Jepang)', romaji: 't-o-u-k-y-o-u', answer: ['と','う','き','ょ','う'], chars: ['と','う','き','ょ','う','か','さ','ね'], mode: 'word-builder' },
      { id: 'wb_c2', char: 'ふじさん', mean: 'Gunung Fuji', romaji: 'f-u-j-i-s-a-n', answer: ['ふ','じ','さ','ん'], chars: ['ふ','じ','さ','ん','や','ま','て','ら'], mode: 'word-builder' },
      { id: 'wb_c3', char: 'ありがとう', mean: 'Terima Kasih', romaji: 'a-r-i-g-a-t-o-u', answer: ['あ','り','が','と','う'], chars: ['あ','り','が','と','う','こ','そ','ね'], mode: 'word-builder' },
      { id: 'wb_c4', char: 'おはよう', mean: 'Selamat Pagi', romaji: 'o-h-a-y-o-u', answer: ['お','は','よ','う'], chars: ['お','は','よ','う','み','ず','ね','こ'], mode: 'word-builder' },
      { id: 'wb_c5', char: 'ねこ', mean: 'Kucing Lucu', romaji: 'n-e-k-o', answer: ['ね','こ'], chars: ['ね','こ','い','ぬ','と','り','さ','る'], mode: 'word-builder' },
      { id: 'wb_c6', char: 'さくら', mean: 'Bunga Sakura Musim Semi', romaji: 's-a-k-u-r-a', answer: ['さ','く','ら'], chars: ['さ','く','ら','は','な','き','く','さ'], mode: 'word-builder' },
      { id: 'wb_c7', char: 'せんせい', mean: 'Guru Pengajar', romaji: 's-e-n-s-e-i', answer: ['せ','ん','せ','い'], chars: ['せ','ん','せ','い','が','く','こ','う'], mode: 'word-builder' }
    ]
  }
};

const GameConfigManager = {
  _dbCache: null,
  _listeners: [],

  subscribe(fn) {
    if (typeof fn === 'function') this._listeners.push(fn);
  },

  notify() {
    this._listeners.forEach(fn => {
      try { fn(this.get()); } catch (e) {}
    });
  },

  initFromServer(serverConfigs, serverQuestions) {
    if (!serverConfigs || !Array.isArray(serverConfigs) || serverConfigs.length === 0) return;
    const cache = JSON.parse(JSON.stringify(DEFAULT_GAME_CONFIG));
    serverConfigs.forEach(cfg => {
      const gId = cfg.game_id;
      const qList = (serverQuestions || []).filter(q => q.game_id === gId).map(q => ({
        id: String(q.id),
        char: q.char,
        romaji: q.romaji,
        mean: q.meaning,
        mode: q.sub_mode,
        extra_data: q.extra_data
      }));
      cache[gId] = {
        title: cfg.title,
        duration: cfg.duration,
        defaultDuration: cfg.duration,
        durations: [30, 45, 60, 90, 999],
        subModes: Array.isArray(cfg.sub_modes) ? cfg.sub_modes : (DEFAULT_GAME_CONFIG[gId] ? DEFAULT_GAME_CONFIG[gId].subModes : []),
        customQuestions: qList.length > 0 ? qList : (DEFAULT_GAME_CONFIG[gId] ? DEFAULT_GAME_CONFIG[gId].customQuestions : [])
      };
    });
    this._dbCache = cache;
    this.save(cache);
    this.notify();
  },

  async syncFromDatabase() {
    try {
      const res = await fetch('/api/minigames/config');
      if (!res.ok) return;
      const json = await res.json();
      if (json && json.success && json.data) {
        const cache = JSON.parse(JSON.stringify(DEFAULT_GAME_CONFIG));
        for (const gId in json.data) {
          const item = json.data[gId];
          cache[gId] = {
            title: item.title,
            duration: item.duration,
            defaultDuration: item.duration,
            durations: [30, 45, 60, 90, 999],
            subModes: item.subModes || (DEFAULT_GAME_CONFIG[gId] ? DEFAULT_GAME_CONFIG[gId].subModes : []),
            customQuestions: item.customQuestions || []
          };
        }
        this._dbCache = cache;
        this.save(cache);
        this.notify();
      }
    } catch (e) {
      console.warn('GameConfigManager: Gagal sync dari database, menggunakan fallback.', e);
    }
  },

  get() {
    if (this._dbCache) return this._dbCache;
    try {
      const raw = localStorage.getItem(GAME_CONFIG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this._dbCache = parsed;
        return parsed;
      }
    } catch (e) {}
    this._dbCache = JSON.parse(JSON.stringify(DEFAULT_GAME_CONFIG));
    return this._dbCache;
  },

  save(config) {
    this._dbCache = config;
    try {
      localStorage.setItem(GAME_CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch (e) {}
  },

  getGame(gameId) {
    const all = this.get();
    return all[gameId] || DEFAULT_GAME_CONFIG[gameId] || null;
  },

  getSubModes(gameId) {
    const g = this.getGame(gameId);
    return (g && g.subModes) ? g.subModes.filter(m => m.active !== false) : [];
  },

  getAllSubModes(gameId) {
    const g = this.getGame(gameId);
    return (g && g.subModes) ? g.subModes : [];
  },

  getDurations(gameId) {
    const g = this.getGame(gameId);
    return (g && g.durations) ? g.durations : [30, 45, 60, 90, 999];
  },

  getDuration(gameId, fallback = 30) {
    const g = this.getGame(gameId);
    return (g && g.duration) ? g.duration : (g && g.defaultDuration ? g.defaultDuration : fallback);
  },

  getQuestions(gameId, mode = null) {
    const g = this.getGame(gameId);
    if (!g || !g.customQuestions) return [];
    if (!mode || mode === 'all' || mode === 'mix') return g.customQuestions;
    return g.customQuestions.filter(q => {
      if (q.mode === mode) return true;
      if (mode === 'vocab-hiragana' && (q.mode === 'vocab-hiragana' || q.mode === 'kana-hiragana' || q.mode === 'hiragana' || q.mode === 'words')) return true;
      if (mode === 'vocab-katakana' && (q.mode === 'vocab-katakana' || q.mode === 'kana-katakana' || q.mode === 'katakana')) return true;
      if (mode === 'hiragana' && (q.mode === 'hiragana' || q.mode === 'kana-hiragana' || q.mode === 'vocab-hiragana' || q.mode === 'words')) return true;
      if (mode === 'katakana' && (q.mode === 'katakana' || q.mode === 'kana-katakana' || q.mode === 'vocab-katakana')) return true;
      if (mode.includes('kanji') && (q.mode && q.mode.includes('kanji'))) return true;
      return false;
    });
  },

  async setDuration(gameId, duration) {
    const dur = parseInt(duration, 10);
    const all = this.get();
    if (all[gameId]) {
      all[gameId].duration = dur;
      all[gameId].defaultDuration = dur;
      this.save(all);
    }
    try {
      await fetch('/api/minigames/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ game_id: gameId, duration: dur })
      });
    } catch (e) {}
    this.notify();
  },

  async addSubMode(gameId, modeObj) {
    const all = this.get();
    if (all[gameId]) {
      if (!all[gameId].subModes) all[gameId].subModes = [];
      all[gameId].subModes.push(modeObj);
      this.save(all);
    }
    try {
      await fetch('/api/minigames/submodes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ game_id: gameId, id: modeObj.id, name: modeObj.name })
      });
    } catch (e) {}
    this.notify();
  },

  async toggleSubMode(gameId, modeId) {
    const all = this.get();
    if (all[gameId] && all[gameId].subModes) {
      const target = all[gameId].subModes.find(m => m.id === modeId);
      if (target) {
        target.active = !target.active;
        this.save(all);
      }
    }
    try {
      await fetch('/api/minigames/submodes/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ game_id: gameId, submode_id: modeId })
      });
    } catch (e) {}
    this.notify();
  },

  async deleteSubMode(gameId, modeId) {
    const all = this.get();
    if (all[gameId] && all[gameId].subModes) {
      all[gameId].subModes = all[gameId].subModes.filter(m => m.id !== modeId);
      this.save(all);
    }
    try {
      await fetch('/api/minigames/submodes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ game_id: gameId, submode_id: modeId })
      });
    } catch (e) {}
    this.notify();
  },

  async addQuestion(gameId, questionObj) {
    let savedQuestion = null;
    try {
      const res = await fetch('/api/minigames/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          game_id: gameId,
          sub_mode: questionObj.mode || 'vocab-hiragana',
          char: questionObj.char,
          romaji: questionObj.romaji,
          meaning: questionObj.mean || questionObj.meaning || ''
        })
      });
      const data = await res.json();
      if (data && data.success && data.question) {
        savedQuestion = data.question;
      }
    } catch (e) {}

    const itemToAdd = savedQuestion || {
      id: questionObj.id || ('q_' + Date.now()),
      char: questionObj.char,
      romaji: questionObj.romaji,
      mean: questionObj.mean || questionObj.meaning || '',
      mode: questionObj.mode || 'vocab-hiragana'
    };

    const all = this.get();
    if (all[gameId]) {
      if (!all[gameId].customQuestions) all[gameId].customQuestions = [];
      all[gameId].customQuestions.push(itemToAdd);
      this.save(all);
    }
    this.notify();
    return itemToAdd;
  },

  async updateQuestion(gameId, questionId, updatedObj) {
    try {
      if (!String(questionId).startsWith('cfg_') && !String(questionId).startsWith('q_')) {
        await fetch(`/api/minigames/questions/${questionId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            sub_mode: updatedObj.mode,
            char: updatedObj.char,
            romaji: updatedObj.romaji,
            meaning: updatedObj.mean || updatedObj.meaning || ''
          })
        });
      }
    } catch (e) {}

    const all = this.get();
    if (all[gameId] && all[gameId].customQuestions) {
      const idx = all[gameId].customQuestions.findIndex(q => String(q.id) === String(questionId));
      if (idx !== -1) {
        all[gameId].customQuestions[idx] = Object.assign(all[gameId].customQuestions[idx], updatedObj);
        this.save(all);
      }
    }
    this.notify();
  },

  async deleteQuestion(gameId, questionId) {
    try {
      if (!String(questionId).startsWith('cfg_') && !String(questionId).startsWith('q_')) {
        await fetch(`/api/minigames/questions/${questionId}`, {
          method: 'DELETE',
          headers: { 'Accept': 'application/json' }
        });
      }
    } catch (e) {}

    const all = this.get();
    if (all[gameId] && all[gameId].customQuestions) {
      all[gameId].customQuestions = all[gameId].customQuestions.filter(q => String(q.id) !== String(questionId));
      this.save(all);
    }
    this.notify();
  },

  async loadPreset(gameId, presetType) {
    let toAdd = [];
    if (presetType === 'hiragana' || presetType === 'vocab-hiragana') {
      toAdd = PRESET_VOCAB_HIRAGANA.map(item => ({
        char: item.char,
        romaji: item.romaji,
        mean: item.mean,
        mode: 'vocab-hiragana'
      }));
    } else if (presetType === 'katakana' || presetType === 'vocab-katakana') {
      toAdd = PRESET_VOCAB_KATAKANA.map(item => ({
        char: item.char,
        romaji: item.romaji,
        mean: item.mean,
        mode: 'vocab-katakana'
      }));
    } else if (presetType === 'kanji-n5') {
      toAdd = PRESET_KANJI_N5.map(item => ({
        char: item.char,
        romaji: item.romaji,
        mean: item.mean,
        mode: 'kanji-n5'
      }));
    }

    let addedCount = 0;
    const all = this.get();
    const existing = (all[gameId] && all[gameId].customQuestions) || [];
    const existingKeys = new Set(existing.map(q => q.char + '_' + (q.mode || '')));

    for (const item of toAdd) {
      if (!existingKeys.has(item.char + '_' + item.mode)) {
        await this.addQuestion(gameId, item);
        addedCount++;
      }
    }
    return addedCount;
  },

  async resetToDefault(gameId = null) {
    try {
      await fetch('/api/minigames/reset', { method: 'POST', headers: { 'Accept': 'application/json' } });
      await this.syncFromDatabase();
    } catch (e) {
      if (!gameId) {
        this.save(DEFAULT_GAME_CONFIG);
      } else {
        const all = this.get();
        all[gameId] = JSON.parse(JSON.stringify(DEFAULT_GAME_CONFIG[gameId]));
        this.save(all);
      }
      this.notify();
    }
  }
};

window.GameConfigManager = GameConfigManager;

// Otomatis sinkronisasi kosakata minigames dari database SQLite
if (typeof window !== 'undefined') {
  if (document.body && document.body.dataset.page === 'game') {
    setTimeout(() => { try { GameConfigManager.syncFromDatabase(); } catch (e) {} }, 100);
  }
}

// ===== MINI GAMES =====
let currentGame = null;
let gameTimer = null;

// ====================================================
// MOBILE GAME VIEWPORT LOCK & KEYBOARD SYNCHRONIZER
// Mengunci viewport mobile di game arcade agar layar tidak scroll
// sendiri dan mengaitkan posisi tepat di atas keyboard virtual HP.
// ====================================================
let activeGameViewportType = null;
let activeVpResizeHandler = null;

function lockGameViewport(gameType) {
  activeGameViewportType = gameType;
  document.documentElement.classList.add('game-locked');
  document.body.classList.add('game-locked', 'active-game-' + gameType);
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

  // Sinkronkan ketinggian arena dengan VisualViewport saat keyboard HP aktif
  if (window.visualViewport) {
    if (activeVpResizeHandler) {
      window.visualViewport.removeEventListener('resize', activeVpResizeHandler);
      window.visualViewport.removeEventListener('scroll', activeVpResizeHandler);
    }

    activeVpResizeHandler = () => {
      if (!document.body.classList.contains('game-locked')) return;
      const vpHeight = window.visualViewport.height;
      const vpOffsetTop = window.visualViewport.offsetTop || 0;

      if (activeGameViewportType === 'samurai') {
        const battleEl = document.getElementById('ms-battle');
        if (battleEl && !battleEl.classList.contains('hidden')) {
          battleEl.style.height = vpHeight + 'px';
          battleEl.style.top = '0px';
        }
      } else if (activeGameViewportType === 'kana-blast') {
        const blastEl = document.querySelector('.blast-game-container');
        if (blastEl) {
          blastEl.style.height = vpHeight + 'px';
          blastEl.style.top = '0px';
        }
      }
      window.scrollTo(0, 0);
      document.body.scrollTop = 0;
      document.documentElement.scrollTop = 0;
    };

    window.visualViewport.addEventListener('resize', activeVpResizeHandler);
    window.visualViewport.addEventListener('scroll', activeVpResizeHandler);
  }
}

function unlockGameViewport() {
  activeGameViewportType = null;
  document.documentElement.classList.remove('game-locked');
  document.body.classList.remove('game-locked', 'active-game-samurai', 'active-game-kana-blast');
  
  if (window.visualViewport && activeVpResizeHandler) {
    window.visualViewport.removeEventListener('resize', activeVpResizeHandler);
    window.visualViewport.removeEventListener('scroll', activeVpResizeHandler);
    activeVpResizeHandler = null;
  }

  const battleEl = document.getElementById('ms-battle');
  if (battleEl) {
    battleEl.style.height = '';
    battleEl.style.top = '';
  }
  const blastEl = document.querySelector('.blast-game-container');
  if (blastEl) {
    blastEl.style.height = '';
    blastEl.style.top = '';
  }
}
window.lockGameViewport = lockGameViewport;
window.unlockGameViewport = unlockGameViewport;

async function exitBlastGame(toLobby = false) {
  if (typeof blastState !== 'undefined' && blastState && blastState.running) {
    const wasPaused = blastState.paused;
    if (!wasPaused && typeof toggleBlastPause === 'function') toggleBlastPause();
    const confirmed = await showCustomConfirm({
      title: 'Keluar Permainan',
      message: 'Permainan Kana Blast sedang berlangsung. Yakin ingin keluar?',
      confirmText: 'Keluar',
      cancelText: 'Lanjut Main',
      isDanger: false
    });
    if (!confirmed) {
      if (!wasPaused && blastState.paused && typeof toggleBlastPause === 'function') toggleBlastPause();
      return;
    }
  }
  if (toLobby && typeof renderBlastLobby === 'function') {
    renderBlastLobby();
  } else {
    stopBlastGame();
    showGameMenu();
  }
}
window.exitBlastGame = exitBlastGame;

async function exitKarakuriGame() {
  return exitSushiGameImpl();
}
async function exitSushiGame() {
  return exitKarakuriGame();
}
async function exitSushiGameImpl() {
  if (typeof sushiState !== 'undefined' && sushiState && sushiState.running) {
    const confirmed = await showCustomConfirm({
      title: 'Keluar Permainan',
      message: 'Sesi latihan Pasangkan Kata sedang berlangsung. Yakin ingin keluar ke menu mini games?',
      confirmText: 'Keluar',
      cancelText: 'Lanjut Main',
      isDanger: false
    });
    if (!confirmed) return;
  }
  if (typeof stopSushiConveyor === 'function') stopSushiConveyor();
  showGameMenu();
}
window.exitSushiGame = exitSushiGame;

async function exitFlashCardGame() {
  const fs = typeof flashState !== 'undefined' ? flashState : null;
  const isOngoing = fs && fs.cards && fs.cards.length > 0 && fs.current < fs.cards.length;
  if (isOngoing) {
    const confirmed = await showCustomConfirm({
      title: 'Keluar Flash Card',
      message: 'Sesi latihan flash card sedang berlangsung. Yakin ingin kembali ke menu?',
      confirmText: 'Keluar',
      cancelText: 'Lanjut Belajar',
      isDanger: false
    });
    if (!confirmed) return;
  }
  showGameMenu();
}
window.exitFlashCardGame = exitFlashCardGame;

async function exitSpeedQuizGame() {
  const ss = typeof speedState !== 'undefined' ? speedState : null;
  const isOngoing = ss && ss.questions && ss.questions.length > 0 && ss.current < ss.questions.length;
  if (isOngoing && gameTimer) {
    clearInterval(gameTimer);
    const confirmed = await showCustomConfirm({
      title: 'Keluar Speed Quiz',
      message: 'Kuis berwaktu sedang berjalan. Yakin ingin keluar ke menu mini games?',
      confirmText: 'Keluar',
      cancelText: 'Lanjut Kuis',
      isDanger: false
    });
    if (!confirmed) {
      gameTimer = setInterval(() => {
        ss.timer--;
        const timerEl = document.getElementById('speed-timer-val');
        if (timerEl) timerEl.textContent = ss.timer;
        if (ss.timer <= 0) {
          clearInterval(gameTimer);
          showSpeedQuizResult();
        }
      }, 1000);
      return;
    }
  }
  clearInterval(gameTimer);
  showGameMenu();
}
window.exitSpeedQuizGame = exitSpeedQuizGame;

async function exitWordBuilderGame() {
  const ws = typeof wbState !== 'undefined' ? wbState : null;
  const isOngoing = ws && ws.words && ws.words.length > 0 && ws.current < ws.words.length;
  if (isOngoing) {
    const confirmed = await showCustomConfirm({
      title: 'Keluar Word Builder',
      message: 'Tantangan susun kata sedang berlangsung. Yakin ingin kembali ke menu?',
      confirmText: 'Keluar',
      cancelText: 'Lanjut Main',
      isDanger: false
    });
    if (!confirmed) return;
  }
  showGameMenu();
}
window.exitWordBuilderGame = exitWordBuilderGame;

function setGameShellHeader(titleText, glyphChar, subtitleText) {
  const title = document.getElementById('game-page-title');
  const sub = document.getElementById('game-page-subtitle');
  const glyph = document.querySelector('#page-games .shell-page-glyph');
  if (title) title.textContent = titleText;
  if (glyph) glyph.textContent = glyphChar;
  if (sub && subtitleText) sub.textContent = subtitleText;
}

function showGameMenu() {
  unlockGameViewport();
  clearInterval(gameTimer);
  stopBlastGame();
  if (typeof syncPageNav === 'function') syncPageNav('games');
  if (typeof stopSushiConveyor === 'function') stopSushiConveyor();
  const pageGames = document.getElementById('page-games');
  if (pageGames) pageGames.classList.remove('is-in-game');
  document.body.classList.remove('game-active');

  const menu = document.getElementById('game-menu');
  const screen = document.getElementById('game-screen');
  const pageHeader = document.querySelector('#page-games .shell-page-header');
  const filterBar = document.getElementById('games-filter-bar');
  if (pageHeader) pageHeader.classList.remove('game-active-header');
  if (filterBar) filterBar.classList.remove('game-active-header');

  if (menu) {
    menu.classList.remove('hidden');
    menu.style.display = '';
  }
  if (screen) {
    screen.classList.add('hidden');
    screen.style.display = 'none';
    screen.innerHTML = '';
  }
  setGameShellHeader('Mini Games', '遊', 'Latihan interaktif kecepatan membaca dan mengingat aksara Jepang.');

  const backBtn = document.getElementById('games-back-btn');
  if (backBtn) {
    backBtn.setAttribute('hidden', '');
    backBtn.onclick = () => handleGamesBack();
  }

  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function filterGameCards(category) {
  const cards = document.querySelectorAll('#game-menu .game-card');
  cards.forEach(card => {
    card.style.display = '';
  });
}
window.filterGameCards = filterGameCards;

function startGame(type) {
  clearInterval(gameTimer);
  stopBlastGame();
  if (typeof syncPageNav === 'function') syncPageNav('games');
  if (typeof stopSushiConveyor === 'function') stopSushiConveyor();
  const pageGames = document.getElementById('page-games');
  if (pageGames) pageGames.classList.add('is-in-game');
  document.body.classList.add('game-active');

  const menu = document.getElementById('game-menu');
  const screen = document.getElementById('game-screen');
  const pageHeader = document.querySelector('#page-games .shell-page-header');
  const filterBar = document.getElementById('games-filter-bar');
  if (pageHeader) pageHeader.classList.remove('game-active-header');
  if (filterBar) filterBar.classList.add('game-active-header');

  if (menu) {
    menu.classList.add('hidden');
    menu.style.display = 'none';
  }
  if (screen) {
    screen.classList.remove('hidden');
    screen.style.display = 'block';
  }

  const backBtn = document.getElementById('games-back-btn');
  if (backBtn) {
    backBtn.removeAttribute('hidden');
    backBtn.onclick = () => handleGamesBack();
  }

  currentGame = type;

  // Pastikan posisi scroll langsung mentok ke atas
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  if (type === 'flash-card') startFlashCard();
  else if (type === 'memory-match' || type === 'sushi-conveyor' || type === 'karakuri-kotodama' || type === 'kotodama-stream') startKarakuriKotodama();
  else if (type === 'speed-quiz') startSpeedQuiz();
  else if (type === 'word-builder') startWordBuilder();
  else if (type === 'kana-blast') startKanaBlast();
}

// ==== 1. FLASH CARD GAME (HIRAGANA, KATAKANA, & HURUF BERBINTANG) ====
const FLASH_STARRED_KEY = 'sijapanese_flashcard_starred';

function getFlashStoredIds(key = FLASH_STARRED_KEY) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveFlashStoredIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch (e) {}
}

function isFlashCardStarred(cardId) {
  return getFlashStoredIds(FLASH_STARRED_KEY).includes(cardId);
}

function toggleFlashCardStar(cardId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  let starred = getFlashStoredIds(FLASH_STARRED_KEY);
  const idx = starred.indexOf(cardId);
  const isNowStarred = idx === -1;
  if (isNowStarred) {
    starred.push(cardId);
    showToast('Huruf ditandai untuk dihafalkan.', 'success');
  } else {
    starred.splice(idx, 1);
    showToast('Tanda bintang dihapus dari huruf.', 'info');
  }
  saveFlashStoredIds(FLASH_STARRED_KEY, starred);
  renderFlashCard();
}

function getFlashMasterList() {
  const list = [];
  
  // 1. Ambil Bank Soal dari GameConfigManager (Hiragana, Katakana, Kanji, dll.)
  if (typeof GameConfigManager !== 'undefined') {
    const customList = GameConfigManager.getQuestions('flash-card');
    if (customList && customList.length > 0) {
      customList.forEach(q => {
        const modeKey = (q.mode || q.subMode || 'vocab-hiragana').toLowerCase();
        const isKanji = modeKey.includes('kanji');
        const isKata = modeKey.includes('kata');
        const isHira = !isKanji && !isKata;
        list.push({
          id: 'cfg_' + (q.id || Math.random().toString(36).substr(2, 9)),
          char: q.char,
          romaji: q.romaji,
          type: modeKey,
          subMode: modeKey,
          isHira: isHira,
          isKata: isKata,
          isKanji: isKanji,
          typeLabel: isHira ? 'Hiragana' : (isKata ? 'Katakana' : (isKanji ? 'Kanji' : modeKey.toUpperCase())),
          badgeClass: isHira ? 'hiragana' : (isKata ? 'katakana' : (isKanji ? 'kanji' : 'hiragana')),
          category: 'Bank Soal Guru',
          group: q.mean || q.meaning || '',
          example: q.example || (q.mean ? `${q.char} = ${q.mean}` : ''),
          meaning: q.mean || q.meaning || '',
          speech: q.char
        });
      });
    }
  }

  // 2. Tambahkan Alfabet Aksara Dasar (Hiragana 104 & Katakana 104) agar tidak kosong dan opsi selalu kaya
  if (typeof HIRAGANA !== 'undefined' && Array.isArray(HIRAGANA)) {
    HIRAGANA.forEach((h, idx) => {
      list.push({
        id: 'h_' + (h.char || idx),
        char: h.char,
        romaji: h.romaji,
        type: 'hiragana',
        subMode: 'vocab-hiragana',
        isHira: true,
        isKata: false,
        isKanji: false,
        typeLabel: 'Hiragana',
        badgeClass: 'hiragana',
        category: h.category || 'Aksara Dasar',
        group: h.group || '',
        example: h.example || '',
        meaning: h.mnemonic || '',
        speech: h.char
      });
    });
  }

  if (typeof KATAKANA !== 'undefined' && Array.isArray(KATAKANA)) {
    KATAKANA.forEach((k, idx) => {
      list.push({
        id: 'k_' + (k.char || idx),
        char: k.char,
        romaji: k.romaji,
        type: 'katakana',
        subMode: 'vocab-katakana',
        isHira: false,
        isKata: true,
        isKanji: false,
        typeLabel: 'Katakana',
        badgeClass: 'katakana',
        category: k.category || 'Aksara Dasar',
        group: k.group || '',
        example: k.example || '',
        meaning: k.mnemonic || '',
        speech: k.char
      });
    });
  }

  // 3. Tambahkan Kanji N5 Dasar Lengkap agar selalu tersedia dan kaya pilihan
  if (typeof PRESET_KANJI_N5 !== 'undefined' && Array.isArray(PRESET_KANJI_N5)) {
    const existingChars = new Set(list.map(item => item.char));
    PRESET_KANJI_N5.forEach((item, idx) => {
      if (!existingChars.has(item.char)) {
        list.push({
          id: 'kanji_' + (item.char || idx),
          char: item.char,
          romaji: item.romaji,
          type: 'kanji-n5',
          subMode: 'kanji-n5',
          isHira: false,
          isKata: false,
          isKanji: true,
          typeLabel: 'Kanji N5',
          badgeClass: 'kanji',
          category: 'Kanji N5 Dasar',
          group: item.mean || '',
          example: `${item.char} (${item.romaji}): ${item.mean}`,
          meaning: item.mean || '',
          speech: item.char
        });
      }
    });
  }

  return list;
}

function matchesFlashCardMode(card, mode) {
  if (!card) return false;
  if (!mode || mode === 'all') return true;
  if (mode === 'starred') {
    const starredIds = new Set(getFlashStoredIds(FLASH_STARRED_KEY));
    return starredIds.has(card.id);
  }

  const cType = (card.type || '').toLowerCase();
  const cSubMode = (card.subMode || card.mode || '').toLowerCase();
  const target = (mode || '').toLowerCase();

  if (cType === target || cSubMode === target) return true;

  if (target.includes('hira')) {
    return card.isHira || cType.includes('hira') || cSubMode.includes('hira');
  }
  if (target.includes('kata')) {
    return card.isKata || cType.includes('kata') || cSubMode.includes('kata');
  }
  if (target.includes('kanji')) {
    return card.isKanji || cType.includes('kanji') || cSubMode.includes('kanji');
  }

  return false;
}

let flashState = {
  mode: 'all',
  batchSize: '30',
  cards: [],
  current: 0,
  know: 0,
  dontknow: 0,
  knowCards: [],
  unlearnedCards: [],
  round: 1,
  revealed: false,
};

function getFlashModeLabel(mode) {
  if (mode === 'hiragana' || mode === 'vocab-hiragana') return 'Hiragana (かさ...)';
  if (mode === 'katakana' || mode === 'vocab-katakana') return 'Katakana (パン...)';
  if (mode === 'starred') return 'Huruf Berbintang';
  if (mode === 'kanji-n5' || mode === 'kanji') return 'Kanji N5 Dasar';
  return 'Semua Huruf';
}

function startFlashCard(mode = null, batchSize = null) {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  setGameShellHeader('Flash Card', '札', 'Latihan hafalan visual aksara bolak-balik interaktif dengan pelafalan audio.');

  if (mode) {
    flashState.mode = mode;
  } else if (!flashState.mode) {
    flashState.mode = 'all';
  }

  if (batchSize !== null && batchSize !== undefined) {
    flashState.batchSize = batchSize;
  } else if (!flashState.batchSize) {
    flashState.batchSize = '30';
  }

  const master = getFlashMasterList();
  const currentMode = flashState.mode;

  // Filter dengan pencocokan pintar (mendukung submode vocab-hiragana, vocab-katakana, dll.)
  const filtered = master.filter(c => matchesFlashCardMode(c, currentMode));

  // Acak susunan kartu
  let deck = shuffle([...filtered]);

  // Batasi jumlah kartu sesuai batch (10, 15, 30, atau all)
  if (flashState.batchSize !== 'all') {
    const num = parseInt(flashState.batchSize, 10);
    if (!isNaN(num) && num > 0) {
      deck = deck.slice(0, Math.min(num, deck.length));
    }
  }

  flashState.cards = deck;
  flashState.current = 0;
  flashState.know = 0;
  flashState.dontknow = 0;
  flashState.knowCards = [];
  flashState.unlearnedCards = [];
  flashState.round = 1;
  flashState.revealed = false;

  renderFlashCard();
}
window.startFlashCard = startFlashCard;

function setFlashMode(newMode) {
  startFlashCard(newMode, flashState.batchSize);
}
window.setFlashMode = setFlashMode;

function setFlashBatch(newBatch) {
  flashState.batchSize = newBatch;
  startFlashCard(flashState.mode, newBatch);
  showToast(`Jumlah kartu diatur ke ${newBatch === 'all' ? 'Semua' : newBatch} kartu`, 'info');
}
window.setFlashBatch = setFlashBatch;

function continueUnlearnedFlashCards() {
  if (!flashState.unlearnedCards || flashState.unlearnedCards.length === 0) return;

  flashState.cards = shuffle([...flashState.unlearnedCards]);
  flashState.current = 0;
  flashState.know = 0;
  flashState.dontknow = 0;
  flashState.knowCards = [];
  flashState.unlearnedCards = [];
  flashState.round++;
  flashState.revealed = false;

  showToast(`Melanjutkan ${flashState.cards.length} huruf yang belum hafal`, 'info');
  renderFlashCard();
}
window.continueUnlearnedFlashCards = continueUnlearnedFlashCards;

function resetFlashCardSession() {
  startFlashCard(flashState.mode, flashState.batchSize);
  showToast('Sesi flash card direset ke awal.', 'info');
}
window.resetFlashCardSession = resetFlashCardSession;

function renderFlashCard() {
  const screen = document.getElementById('game-screen');
  if (!screen) return;
  const fs = flashState;

  const starredIds = getFlashStoredIds(FLASH_STARRED_KEY);
  const starredCount = starredIds.length;

  const topBarHtml = '';

  const activeSubModes = (typeof GameConfigManager !== 'undefined')
    ? GameConfigManager.getSubModes('flash-card')
    : [
        { id: 'all', name: 'Semua' },
        { id: 'vocab-hiragana', name: 'Hiragana (かさ...)' },
        { id: 'vocab-katakana', name: 'Katakana (パン...)' },
        { id: 'kanji-n5', name: 'Kanji N5' }
      ];

  const subChipsHtml = activeSubModes.map(sm => {
    const isActive = (fs.mode === sm.id) ||
      (sm.id === 'vocab-hiragana' && fs.mode === 'hiragana') ||
      (sm.id === 'vocab-katakana' && fs.mode === 'katakana');
    return `
      <button type="button" class="flash-filter-chip ${isActive ? 'active' : ''}" onclick="setFlashMode('${sm.id}')" title="${sm.name}">
        <span>${formatShortSubModeName(sm.name)}</span>
      </button>
    `;
  }).join('');

  const filterTabsHtml = `
    <div class="flash-filter-container">
      <div class="flash-filter-scroll">
        ${subChipsHtml}
        <button type="button" class="flash-filter-chip star-chip ${fs.mode === 'starred' ? 'active' : ''}" onclick="setFlashMode('starred')" title="Huruf Berbintang (${starredCount})">
          <span>★ Berbintang (${starredCount})</span>
        </button>
      </div>

      <div class="flash-batch-row">
        <span class="flash-batch-label">Jumlah Kartu:</span>
        <div class="flash-batch-options">
          <button type="button" class="flash-batch-pill ${fs.batchSize === '10' ? 'active' : ''}" onclick="setFlashBatch('10')">10 Kartu</button>
          <button type="button" class="flash-batch-pill ${fs.batchSize === '15' ? 'active' : ''}" onclick="setFlashBatch('15')">15 Kartu</button>
          <button type="button" class="flash-batch-pill ${fs.batchSize === '30' ? 'active' : ''}" onclick="setFlashBatch('30')">30 Kartu</button>
          <button type="button" class="flash-batch-pill ${fs.batchSize === 'all' ? 'active' : ''}" onclick="setFlashBatch('all')">Semua</button>
        </div>
      </div>
    </div>
  `;

  // Case 1: Empty deck in filtered mode
  if (!fs.cards || fs.cards.length === 0) {
    const isStarredMode = fs.mode === 'starred';
    
    screen.innerHTML = `
      <div class="flash-game-container">
        ${topBarHtml}
        ${filterTabsHtml}
        <div class="flash-empty-card">
          <div class="flash-empty-crest">
            <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </div>
          <h3>${isStarredMode ? 'Belum Ada Huruf Berbintang' : 'Kartu Kosong'}</h3>
          <p>
            ${isStarredMode 
              ? 'Tandai huruf yang paling susah dihafal dengan tombol bintang saat latihan. Huruf pilihanmu akan tersimpan rapi di sini.'
              : 'Pilih kategori huruf lain di atas untuk mulai berlatih.'}
          </p>
          <div class="flash-empty-actions">
            <button class="flash-empty-btn primary" onclick="setFlashMode('all')">Mulai Semua Huruf</button>
            <button class="flash-empty-btn secondary" onclick="setFlashMode('vocab-hiragana')">Latihan Hiragana</button>
            <button class="flash-empty-btn secondary" onclick="setFlashMode('vocab-katakana')">Latihan Katakana</button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // Case 2: Session finished
  if (fs.current >= fs.cards.length) {
    const hasUnlearned = fs.unlearnedCards && fs.unlearnedCards.length > 0;

    screen.innerHTML = `
      <div class="flash-game-container">
        ${topBarHtml}
        ${filterTabsHtml}
        <div class="quiz-result-card flash-result-card">
          <div class="quiz-result-crest">
            <svg viewBox="0 0 64 64" class="svg-crest-large">
              <circle cx="32" cy="32" r="28" fill="#FAF1EE"/>
              <polyline points="20 32 28 40 44 24" stroke="#BA5444" stroke-width="4" stroke-linecap="round" fill="none"/>
            </svg>
          </div>
          <div class="quiz-result-title">
            ${hasUnlearned ? 'Putaran Flash Card Selesai' : 'Semua Huruf Berhasil Dihafal!'}
          </div>
          <p style="margin:8px 0; color:var(--text-soft);">
            Mode: <strong>${getFlashModeLabel(fs.mode)}</strong>${fs.round > 1 ? ` • Putaran ${fs.round}` : ''} • ${fs.cards.length} huruf telah dipelajari.
          </p>
          
          <div class="flash-result-stats">
            <div class="flash-stat-pill green">
              <span>Sudah Hafal: <strong>${fs.know}</strong></span>
            </div>
            <div class="flash-stat-pill red">
              <span>Belum Hafal: <strong>${fs.dontknow}</strong></span>
            </div>
          </div>

          <div class="flash-result-buttons">
            ${hasUnlearned ? `
              <button class="flash-result-btn primary" onclick="continueUnlearnedFlashCards()">
                <span>Lanjut Huruf yang Belum Hafal (${fs.unlearnedCards.length})</span>
              </button>
            ` : `
              <button class="flash-result-btn primary" onclick="resetFlashCardSession()">
                <span>Mulai Ulang dari Awal</span>
              </button>
            `}

            <button class="flash-result-btn secondary" onclick="resetFlashCardSession()">
              <span>Reset Sesi ke Awal</span>
            </button>

            ${starredCount > 0 && fs.mode !== 'starred' ? `
              <button class="flash-result-btn star" onclick="setFlashMode('starred')">
                <span>Latih Huruf Berbintang (${starredCount})</span>
              </button>
            ` : ''}

            <button class="flash-result-btn secondary" onclick="setFlashMode('all')">
              <span>Kembali ke Semua Huruf</span>
            </button>
            <button class="flash-result-btn secondary" onclick="showGameMenu()">
              <span>Kembali ke Menu Game</span>
            </button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // Case 3: Active Card
  const card = fs.cards[fs.current];
  const isStarred = isFlashCardStarred(card.id);

  screen.innerHTML = `
    <div class="flash-game-container">
      ${topBarHtml}
      ${filterTabsHtml}

      <div class="flash-progress-info">
        <div class="flash-progress-left">
          <span class="flash-count">Kartu ${fs.current + 1} / ${fs.cards.length}${fs.round > 1 ? ` (Putaran ${fs.round})` : ''}</span>
          <button class="flash-reset-inline-btn" title="Reset sesi ini ke awal" onclick="resetFlashCardSession()">Reset Sesi</button>
        </div>
        <div class="flash-counters">
          <span class="count-know" title="Sudah Hafal">Hafal: ${fs.know}</span>
          <span class="count-dont" title="Belum Hafal">Belum: ${fs.dontknow}</span>
        </div>
      </div>

      <div class="flash-card" id="flash-card-el" onclick="revealFlash()">
        <div class="flash-card-topbar">
          <div class="flash-card-badges">
            <span class="flash-type-badge ${card.badgeClass}">${card.typeLabel}</span>
            ${card.category ? `<span class="flash-sub-badge">${card.category}</span>` : ''}
          </div>
          <div class="flash-card-actions">
            <button class="flash-action-btn audio-btn" title="Dengarkan pelafalan" onclick="event.stopPropagation(); speakJapanese('${card.speech}')">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            </button>
            <button class="flash-action-btn star-btn ${isStarred ? 'active' : ''}" title="${isStarred ? 'Hapus dari huruf berbintang' : 'Tandai sebagai huruf yang susah dihafal'}" onclick="toggleFlashCardStar('${card.id}', event)">
              <svg viewBox="0 0 24 24" class="svg-star-icon"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </button>
          </div>
        </div>

        <div class="flash-card-body">
          <span class="flash-char">${card.char}</span>
          <div class="flash-answer" id="flash-answer" style="display:none;">
            <span class="flash-romaji">${card.romaji}</span>
            ${card.example ? `<span class="flash-example">${card.example}</span>` : ''}
          </div>
          <p class="flash-hint" id="flash-hint">
            <span>Klik kartu untuk membuka bacaan</span>
          </p>
        </div>
      </div>

      <div class="flash-btn-row" id="flash-btns">
        <button class="flash-btn audio-listen" onclick="speakJapanese('${card.speech}')">
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          <span>Dengarkan Suara</span>
        </button>
        <button class="flash-btn reveal" onclick="revealFlash()">
          <span>Buka Jawaban</span>
        </button>
      </div>
    </div>
  `;
}


function revealFlash() {
  if (flashState.revealed) return;
  flashState.revealed = true;
  const ans = document.getElementById('flash-answer');
  const hint = document.getElementById('flash-hint');
  const btns = document.getElementById('flash-btns');

  if (ans) ans.style.display = 'flex';
  if (hint) hint.style.display = 'none';

  if (btns) {
    btns.innerHTML = `
      <button class="flash-btn know" onclick="flashAnswer(true)">
        <svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="20 6 9 17 4 12"/></svg>
        <span>Sudah Hafal</span>
      </button>
      <button class="flash-btn dontknow" onclick="flashAnswer(false)">
        <span>Belum Hafal</span>
      </button>
    `;
  }
}

function flashAnswer(know) {
  const card = flashState.cards[flashState.current];
  if (!card) return;

  if (know) {
    flashState.know++;
    flashState.knowCards.push(card);
  } else {
    flashState.dontknow++;
    flashState.unlearnedCards.push(card);
  }

  flashState.current++;
  flashState.revealed = false;
  renderFlashCard();
}

// ==== 2. SUSHI CONVEYOR RUSH (KAITENZUSHI GAME) ====
let sushiState = {
  running: false,
  timer: 60,
  intervalId: null,
  animId: null,
  mode: 'all',
  score: 0,
  served: 0,
  streak: 0,
  maxStreak: 0,
  targetItem: null,
  customerIndex: 0,
  plates: [],
  pool: [],
  speed: 0.17
};

function escapeSushiHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

const SUSHI_CUSTOMERS = [
  { name: 'Rin', role: 'Siswa Peneliti', avatarImg: '/img/avatar_default.svg', initial: 'R', phrase: 'Temukan tablet aksara:' },
  { name: 'Kiko', role: 'Pemandu Arsip', avatarImg: '/img/avatar_aoi.svg', initial: 'K', phrase: 'Aktifkan sandi aksara:' },
  { name: 'Sensei Tanaka', role: 'Sensei Pengajar', avatarImg: '/img/avatar_tanaka.svg', initial: 'T', phrase: 'Cocokkan aksara:' }
];

const SUSHI_TYPES = [
  {
    name: 'salmon',
    svg: `<svg viewBox="0 0 70 38" width="70" height="38">
      <ellipse cx="35" cy="24" rx="28" ry="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
      <path d="M10 20 Q35 6 60 20 Q55 28 35 28 Q15 28 10 20 Z" fill="#FB923C"/>
      <path d="M22 14 Q32 23 42 16" stroke="#FFFFFF" stroke-width="2" fill="none" opacity="0.8"/>
      <path d="M30 11 Q40 21 52 14" stroke="#FFFFFF" stroke-width="2" fill="none" opacity="0.8"/>
    </svg>`
  },
  {
    name: 'tamago',
    svg: `<svg viewBox="0 0 70 38" width="70" height="38">
      <ellipse cx="35" cy="24" rx="28" ry="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
      <rect x="12" y="10" width="46" height="15" rx="7" fill="#FBBF24"/>
      <rect x="31" y="8" width="8" height="21" rx="2" fill="#1E293B"/>
    </svg>`
  },
  {
    name: 'maguro',
    svg: `<svg viewBox="0 0 70 38" width="70" height="38">
      <ellipse cx="35" cy="24" rx="28" ry="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
      <path d="M10 20 Q35 6 60 20 Q55 28 35 28 Q15 28 10 20 Z" fill="#E11D48"/>
      <path d="M25 15 Q35 23 48 16" stroke="#FDA4AF" stroke-width="1.5" fill="none" opacity="0.7"/>
    </svg>`
  },
  {
    name: 'ebi',
    svg: `<svg viewBox="0 0 70 38" width="70" height="38">
      <ellipse cx="35" cy="24" rx="28" ry="12" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
      <path d="M8 22 Q16 12 36 12 Q56 12 64 22" fill="#FDA4AF" stroke="#F43F5E" stroke-width="2"/>
      <polygon points="62,20 68,14 66,24" fill="#F43F5E"/>
      <line x1="24" y1="12" x2="24" y2="24" stroke="#F43F5E" stroke-width="2"/>
      <line x1="36" y1="12" x2="36" y2="25" stroke="#F43F5E" stroke-width="2"/>
      <line x1="48" y1="12" x2="48" y2="24" stroke="#F43F5E" stroke-width="2"/>
    </svg>`
  },
  {
    name: 'onigiri',
    svg: `<svg viewBox="0 0 70 42" width="70" height="42">
      <path d="M35 6 Q48 6 56 30 Q54 36 35 36 Q16 36 14 30 Q22 6 35 6 Z" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
      <path d="M26 24 H44 V36 H26 Z" fill="#0F172A"/>
    </svg>`
  }
];

function stopSushiConveyor() {
  sushiState.running = false;
  if (sushiState.intervalId) {
    clearInterval(sushiState.intervalId);
    sushiState.intervalId = null;
  }
  if (sushiState.animId) {
    cancelAnimationFrame(sushiState.animId);
    sushiState.animId = null;
  }
}

// Backward compatible alias
let memState = { mode: 'all' };
function startMemoryMatch(mode = null) {
  startSushiConveyor(mode);
}

function startKarakuriKotodama(mode = null) {
  startPairMatchGame(mode);
}
function startSushiConveyor(mode = null) {
  startPairMatchGame(mode);
}

let pairMatchState = {
  cards: [],
  selectedIdx: null,
  locked: false,
  matchedPairsInRound: 0,
  totalPairsInRound: 6,
  round: 1,
  poolOffset: 0
};

function startPairMatchGame(mode = null) {
  stopSushiConveyor();

  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  setGameShellHeader('Pasangkan Kata', '対', 'Pasangkan aksara atau kosakata Jepang dengan arti dan bacaannya secara tepat.');

  if (mode) sushiState.mode = mode;
  else if (!sushiState.mode) sushiState.mode = 'all';

  const m = sushiState.mode;
  let pool = [];

  if (typeof GameConfigManager !== 'undefined') {
    const q = GameConfigManager.getQuestions('memory-match', m);
    if (q && q.length > 0) {
      pool = q.map(item => ({
        char: item.char,
        romaji: item.romaji,
        mean: item.mean || item.meaning || item.romaji
      }));
    }
  }

  if (!pool || pool.length === 0) {
    if (m === 'vocab-hiragana' || m === 'hiragana') {
      pool = PRESET_VOCAB_HIRAGANA.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean }));
    } else if (m === 'vocab-katakana' || m === 'katakana') {
      pool = PRESET_VOCAB_KATAKANA.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean }));
    } else if (m === 'kanji-n5' || m.includes('kanji')) {
      pool = PRESET_KANJI_N5.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean }));
    } else {
      pool = [
        ...PRESET_VOCAB_HIRAGANA.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean })),
        ...PRESET_VOCAB_KATAKANA.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean })),
        ...PRESET_KANJI_N5.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean }))
      ];
    }
  }

  pool = shuffle(pool);
  while (pool.length < 6) {
    pool = [...pool, ...PRESET_VOCAB_HIRAGANA.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean }))];
  }

  const duration = (typeof GameConfigManager !== 'undefined')
    ? GameConfigManager.getDuration('memory-match', 60)
    : 60;

  sushiState = {
    running: true,
    timer: duration,
    intervalId: null,
    animId: null,
    mode: m,
    score: 0,
    served: 0,
    wrongCount: 0,
    streak: 0,
    maxStreak: 0,
    pool: pool
  };

  pairMatchState = {
    cards: [],
    selectedIdx: null,
    locked: false,
    matchedPairsInRound: 0,
    totalPairsInRound: 6,
    round: 1,
    poolOffset: 0
  };

  dealPairMatchRound();
  renderPairMatchScreen();

  sushiState.intervalId = setInterval(() => {
    if (!sushiState.running) return;
    sushiState.timer--;
    updatePairMatchHud();
    if (sushiState.timer <= 0) {
      endPairMatchGame();
    }
  }, 1000);
}

function dealPairMatchRound() {
  const pool = sushiState.pool || [];
  const picked = [];
  const usedChars = new Set();
  const usedMeans = new Set();
  const maxTry = pool.length;

  for (let i = 0; i < maxTry && picked.length < 5; i++) {
    const idx = (pairMatchState.poolOffset + i) % pool.length;
    const item = pool[idx];
    if (!item || !item.char || !item.mean) continue;
    const cKey = String(item.char).trim();
    const mKey = String(item.mean).trim().toLowerCase();
    if (usedChars.has(cKey) || usedMeans.has(mKey)) continue;
    usedChars.add(cKey);
    usedMeans.add(mKey);
    picked.push(item);
  }

  pairMatchState.poolOffset = (pairMatchState.poolOffset + picked.length) % Math.max(pool.length, 1);
  if (pairMatchState.poolOffset === 0 && pool.length > 5) {
    sushiState.pool = shuffle(pool);
  }

  const count = picked.length;

  const leftCards = shuffle(picked.map((item, idx) => ({
    pairId: idx,
    side: 'jp',
    char: item.char,
    romaji: item.romaji,
    mean: item.mean,
    matched: false
  })));

  const rightCards = shuffle(picked.map((item, idx) => ({
    pairId: idx,
    side: 'id',
    char: item.char,
    romaji: item.romaji,
    mean: item.mean,
    matched: false
  })));

  pairMatchState.leftCards = leftCards;
  pairMatchState.rightCards = rightCards;
  pairMatchState.cards = [...leftCards, ...rightCards];
  pairMatchState.selectedSide = null;
  pairMatchState.selectedIdx = null;
  pairMatchState.locked = false;
  pairMatchState.matchedPairsInRound = 0;
  pairMatchState.totalPairsInRound = count;
}

function renderPairMatchScreen() {
  const screen = document.getElementById('game-screen');
  if (!screen) return;

  const activeSubModes = (typeof GameConfigManager !== 'undefined')
    ? GameConfigManager.getSubModes('memory-match')
    : [
        { id: 'all', name: 'Semua' },
        { id: 'vocab-hiragana', name: 'Hiragana' },
        { id: 'vocab-katakana', name: 'Katakana' },
        { id: 'kanji-n5', name: 'Kanji N5' }
      ];

  const totalDuration = (typeof GameConfigManager !== 'undefined')
    ? GameConfigManager.getDuration('memory-match', 60)
    : 60;
  const pct = Math.max(0, Math.min(100, Math.round((sushiState.timer / Math.max(totalDuration, 1)) * 100)));

  const topBarHtml = '';

  const subChipsHtml = `
    <div class="flash-filter-container" style="margin-bottom:14px;">
      <div class="flash-filter-scroll">
        ${activeSubModes.map(sm => `
          <button class="flash-filter-chip ${sushiState.mode === sm.id ? 'active' : ''}" onclick="startPairMatchGame('${sm.id}')" title="${sm.name}">
            <span>${formatShortSubModeName(sm.name)}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  const renderTile = (c, idx, side) => {
    const isJp = side === 'jp';
    return `
      <button type="button"
              class="pm-tile ${isJp ? 'is-jp' : 'is-meaning'} ${c.matched ? 'is-matched' : ''}"
              id="pm-${side}-${idx}"
              onclick="onPairMatchTileClick('${side}', ${idx})"
              ${c.matched ? 'disabled' : ''}>
        ${isJp
          ? `<span class="pm-tile-jp" lang="ja">${escapeSushiHtml(c.char)}</span>`
          : `<span class="pm-tile-mean">${escapeSushiHtml(c.mean)}</span>`
        }
      </button>
    `;
  };

  screen.innerHTML = `
    ${topBarHtml}
    ${subChipsHtml}
    <div class="pm-stage">
      <div class="pm-top-hud">
        <div class="pm-timer-pill" id="pm-timer-pill">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>
          <span id="pm-timer-val">${sushiState.timer}d</span>
        </div>
        <div class="pm-progress-track" aria-hidden="true">
          <div class="pm-progress-fill" id="pm-progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="pm-streak-pill" id="pm-streak-pill">
          <span id="pm-streak-val">${sushiState.streak}x</span>
        </div>
        <div class="pm-score-pill">
          <span id="pm-score-val">${sushiState.score}</span>
          <span class="pm-score-unit">pts</span>
        </div>
      </div>

      <div class="pm-round-meta">
        <span>Ronde ${pairMatchState.round}</span>
        <span>&middot;</span>
        <span id="pm-round-progress">Cocokkan ${pairMatchState.matchedPairsInRound} / ${pairMatchState.totalPairsInRound} pasangan</span>
      </div>

      <div class="pm-status-banner" id="pm-status-banner" aria-live="polite">
        Pilih 1 kata Jepang lalu pasangkan dengan artinya
      </div>

      <div class="pm-col-headers" aria-hidden="true">
        <span>Bahasa Jepang</span>
        <span>Arti</span>
      </div>

      <div class="pm-columns">
        <div class="pm-col" aria-label="Kata Bahasa Jepang">
          ${(pairMatchState.leftCards || []).map((c, idx) => renderTile(c, idx, 'jp')).join('')}
        </div>
        <div class="pm-col" aria-label="Arti Bahasa Indonesia">
          ${(pairMatchState.rightCards || []).map((c, idx) => renderTile(c, idx, 'id')).join('')}
        </div>
      </div>
    </div>
  `;
}

function updatePairMatchHud() {
  const totalDuration = (typeof GameConfigManager !== 'undefined')
    ? GameConfigManager.getDuration('memory-match', 60)
    : 60;
  const pct = Math.max(0, Math.min(100, Math.round((sushiState.timer / Math.max(totalDuration, 1)) * 100)));

  const timerEl = document.getElementById('pm-timer-val');
  const timerPill = document.getElementById('pm-timer-pill');
  const fillEl = document.getElementById('pm-progress-fill');
  const streakEl = document.getElementById('pm-streak-val');
  const scoreEl = document.getElementById('pm-score-val');
  const progEl = document.getElementById('pm-round-progress');

  if (timerEl) timerEl.textContent = `${sushiState.timer}d`;
  if (timerPill) timerPill.classList.toggle('is-urgent', sushiState.timer <= 10);
  if (fillEl) fillEl.style.width = `${pct}%`;
  if (streakEl) streakEl.textContent = `${sushiState.streak}x`;
  if (scoreEl) scoreEl.textContent = sushiState.score;
  if (progEl) progEl.textContent = `Cocokkan ${pairMatchState.matchedPairsInRound} / ${pairMatchState.totalPairsInRound} pasangan`;
}

function onPairMatchTileClick(side, idx) {
  if (!sushiState.running || pairMatchState.locked) return;
  const list = side === 'jp' ? pairMatchState.leftCards : pairMatchState.rightCards;
  const card = list && list[idx];
  if (!card || card.matched) return;

  const el = document.getElementById(`pm-${side}-${idx}`);
  if (el) el.classList.remove('is-wrong');
  if (side === 'jp' && typeof speakJapanese === 'function') {
    try { speakJapanese(card.char); } catch (e) {}
  }

  if (pairMatchState.selectedSide === side && pairMatchState.selectedIdx === idx) {
    pairMatchState.selectedSide = null;
    pairMatchState.selectedIdx = null;
    if (el) el.classList.remove('is-selected');
    return;
  }

  if (pairMatchState.selectedSide === null || pairMatchState.selectedSide === side) {
    if (pairMatchState.selectedSide !== null) {
      const prevEl = document.getElementById(`pm-${pairMatchState.selectedSide}-${pairMatchState.selectedIdx}`);
      if (prevEl) prevEl.classList.remove('is-selected');
    }
    pairMatchState.selectedSide = side;
    pairMatchState.selectedIdx = idx;
    if (el) el.classList.add('is-selected');
    return;
  }

  const firstSide = pairMatchState.selectedSide;
  const firstIdx = pairMatchState.selectedIdx;
  const firstList = firstSide === 'jp' ? pairMatchState.leftCards : pairMatchState.rightCards;
  const firstCard = firstList[firstIdx];
  const firstEl = document.getElementById(`pm-${firstSide}-${firstIdx}`);

  pairMatchState.selectedSide = null;
  pairMatchState.selectedIdx = null;

  if (firstCard.pairId === card.pairId) {
    firstCard.matched = true;
    card.matched = true;
    pairMatchState.matchedPairsInRound++;
    sushiState.served++;
    sushiState.streak++;
    if (sushiState.streak > sushiState.maxStreak) sushiState.maxStreak = sushiState.streak;
    const gained = 15 + Math.min(sushiState.streak * 3, 15);
    sushiState.score += gained;
    if (typeof state !== 'undefined') state.score = (state.score || 0) + 15;
    if (typeof updateScoreDisplay === 'function') updateScoreDisplay();
    if (typeof saveState === 'function') saveState();
    if (typeof playSound === 'function') playSound('correct');

    if (firstEl) {
      firstEl.classList.remove('is-selected');
      firstEl.classList.add('is-matched');
      firstEl.disabled = true;
    }
    if (el) {
      el.classList.remove('is-selected');
      el.classList.add('is-matched');
      el.disabled = true;
    }
    const statusEl = document.getElementById('pm-status-banner');
    if (statusEl) {
      statusEl.className = 'pm-status-banner is-ok';
      statusEl.textContent = `Cocok! ${card.char} = ${card.mean} (+${gained} poin)`;
    }
    updatePairMatchHud();

    if (pairMatchState.matchedPairsInRound >= pairMatchState.totalPairsInRound) {
      pairMatchState.locked = true;
      sushiState.score += 20;
      if (statusEl) {
        statusEl.className = 'pm-status-banner is-ok';
        statusEl.textContent = `Ronde ${pairMatchState.round} tuntas! Bonus +20 poin`;
      }
      updatePairMatchHud();
      setTimeout(() => {
        if (!sushiState.running) return;
        pairMatchState.round++;
        dealPairMatchRound();
        renderPairMatchScreen();
      }, 450);
    }
  } else {
    sushiState.wrongCount++;
    sushiState.streak = 0;
    if (typeof playSound === 'function') playSound('wrong');
    if (firstEl) {
      firstEl.classList.remove('is-selected');
      firstEl.classList.add('is-wrong');
    }
    if (el) el.classList.add('is-wrong');
    const statusEl = document.getElementById('pm-status-banner');
    if (statusEl) {
      statusEl.className = 'pm-status-banner is-err';
      statusEl.textContent = 'Belum cocok, coba pasangan lain';
    }
    updatePairMatchHud();

    setTimeout(() => {
      if (firstEl) firstEl.classList.remove('is-wrong');
      if (el) el.classList.remove('is-wrong');
    }, 280);
  }
}

function endPairMatchGame() {
  stopSushiConveyor();

  const screen = document.getElementById('game-screen');
  if (!screen) return;

  const served = sushiState.served;
  const totalAttempts = served + (sushiState.wrongCount || 0);
  const accuracyPct = totalAttempts > 0 ? Math.round((served / totalAttempts) * 100) : (served > 0 ? 100 : 0);
  const earnedScore = sushiState.score;
  const modeLabel = sushiState.mode === 'all' ? 'Semua Aksara' : sushiState.mode;

  try {
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    fetch('/api/auth/assessment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {})
      },
      body: JSON.stringify({
        lesson_id: 996,
        exercise_title: 'Mini Game: Pasangkan Kata (' + modeLabel + ')',
        exercise_type: 'minigame',
        total_questions: Math.max(totalAttempts, served, 1),
        correct_count: served,
        wrong_count: sushiState.wrongCount || 0,
        score: accuracyPct,
        points: earnedScore
      })
    }).catch(e => console.warn('Gagal sync assessment minigame ke server:', e));
  } catch (e) {}

  try {
    const localAssessments = JSON.parse(localStorage.getItem('sijapanese_student_assessments') || '[]');
    const activeUser = JSON.parse(localStorage.getItem('sijapanese_active_user') || '{}');
    localAssessments.unshift({
      id: Date.now(),
      user_name: activeUser.name || 'Siswa',
      user_avatar: activeUser.avatar || 'img/avatar_anggata.svg',
      lesson_id: 996,
      exercise_title: 'Mini Game: Pasangkan Kata (' + modeLabel + ')',
      exercise_type: 'minigame',
      total_questions: Math.max(totalAttempts, served, 1),
      correct_count: served,
      wrong_count: sushiState.wrongCount || 0,
      score: accuracyPct,
      grade: accuracyPct >= 85 ? 'A' : (accuracyPct >= 70 ? 'B' : (accuracyPct >= 60 ? 'C' : 'D')),
      status: accuracyPct >= 60 ? 'lulus' : 'remedial',
      created_at: new Date().toISOString()
    });
    localStorage.setItem('sijapanese_student_assessments', JSON.stringify(localAssessments.slice(0, 50)));
  } catch (e) {}

  if (typeof window.recordStudentEvaluation === 'function') {
    window.recordStudentEvaluation(accuracyPct, 996, 'Mini Game: Pasangkan Kata (' + modeLabel + ')');
  }

  screen.innerHTML = `
    <div class="game-top-bar">
      <button class="btn-game-back" onclick="showGameMenu()">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
        <span>Kembali ke Menu Game</span>
      </button>
      <span class="game-top-title">Sesi Selesai</span>
    </div>

    <div class="pair-match-result-card">
      <h2>Sesi Pasangkan Kata Selesai</h2>
      <p>Latihan mencocokkan aksara dan kosakata telah tuntas.</p>

      <div class="pair-match-hud" style="margin:20px 0;">
        <div class="pair-hud-item">
          <span class="pair-hud-label">Pasangan Cocok</span>
          <strong class="pair-hud-val">${served}</strong>
        </div>
        <div class="pair-hud-item">
          <span class="pair-hud-label">Akurasi</span>
          <strong class="pair-hud-val">${accuracyPct}%</strong>
        </div>
        <div class="pair-hud-item">
          <span class="pair-hud-label">Beruntun Terbaik</span>
          <strong class="pair-hud-val">${sushiState.maxStreak}x</strong>
        </div>
        <div class="pair-hud-item">
          <span class="pair-hud-label">Total Skor</span>
          <strong class="pair-hud-val">${earnedScore}</strong>
        </div>
      </div>

      <div class="pair-result-actions">
        <button type="button" class="btn-pair-primary" onclick="startPairMatchGame('${sushiState.mode}')">Main Lagi</button>
        <button type="button" class="btn-pair-secondary" onclick="showGameMenu()">Kembali ke Menu</button>
      </div>
    </div>
  `;
}

function startSushiConveyorImpl(mode = null) {
  startPairMatchGame(mode);
  return;
  stopSushiConveyor();

  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  setGameShellHeader('Pasangkan Kata', '対', 'Pasangkan aksara atau kosakata Jepang dengan arti dan bacaannya secara tepat.');

  if (mode) sushiState.mode = mode;
  else if (!sushiState.mode) sushiState.mode = 'all';

  const m = sushiState.mode;
  let pool = [];

  if (typeof GameConfigManager !== 'undefined') {
    const q = GameConfigManager.getQuestions('memory-match', m);
    if (q && q.length > 0) {
      pool = q.map(item => ({
        char: item.char,
        romaji: item.romaji,
        mean: item.mean || item.meaning || item.romaji
      }));
    }
  }

  if (!pool || pool.length === 0) {
    if (m === 'vocab-hiragana' || m === 'hiragana') {
      pool = PRESET_VOCAB_HIRAGANA.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean }));
    } else if (m === 'vocab-katakana' || m === 'katakana') {
      pool = PRESET_VOCAB_KATAKANA.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean }));
    } else if (m === 'kanji-n5' || m.includes('kanji')) {
      pool = PRESET_KANJI_N5.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean }));
    } else {
      pool = [
        ...PRESET_VOCAB_HIRAGANA.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean })),
        ...PRESET_VOCAB_KATAKANA.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean })),
        ...PRESET_KANJI_N5.map(item => ({ char: item.char, romaji: item.romaji, mean: item.mean }))
      ];
    }
  }

  pool = shuffle(pool);
  if (pool.length < 5) {
    pool = [...pool, ...PRESET_VOCAB_HIRAGANA];
  }

  const duration = (typeof GameConfigManager !== 'undefined')
    ? GameConfigManager.getDuration('memory-match', 60)
    : 60;

  sushiState = {
    running: true,
    timer: duration,
    intervalId: null,
    animId: null,
    mode: m,
    score: 0,
    served: 0,
    wrongCount: 0,
    streak: 0,
    maxStreak: 0,
    targetItem: null,
    customerIndex: Math.floor(Math.random() * SUSHI_CUSTOMERS.length),
    plates: [],
    pool: pool,
    speed: 0.16
  };

  sushiNextTarget();

  sushiState.plates = [];
  const initialPositions = [12, 40, 68, 96];
  initialPositions.forEach((posX, idx) => {
    const isTargetPlate = (idx === 2);
    let item;
    if (isTargetPlate) {
      item = sushiState.targetItem;
    } else {
      const targetChar = sushiState.targetItem ? sushiState.targetItem.char : '';
      const distractors = sushiState.pool.filter(p => p.char !== targetChar);
      item = (distractors.length > 0)
        ? distractors[Math.floor(Math.random() * distractors.length)]
        : sushiState.pool[0];
    }
    const sushiVisual = SUSHI_TYPES[Math.floor(Math.random() * SUSHI_TYPES.length)];
    sushiState.plates.push({
      id: 'plate_' + Math.random().toString(36).substr(2, 8),
      x: posX,
      item: item,
      isTarget: isTargetPlate,
      visual: sushiVisual,
      served: false,
      wobbling: false
    });
  });

  renderSushiScreen();

  sushiState.intervalId = setInterval(() => {
    if (!sushiState.running) return;
    sushiState.timer--;
    updateSushiHud();

    if (sushiState.timer <= 0) {
      endSushiConveyor();
    }
  }, 1000);

  let lastTimestamp = performance.now();
  function loop(now) {
    if (!sushiState.running) return;
    const delta = Math.min((now - lastTimestamp) / 16.66, 2.0);
    lastTimestamp = now;

    updateSushiPlates(delta);
    sushiState.animId = requestAnimationFrame(loop);
  }
  sushiState.animId = requestAnimationFrame(loop);
}

function createSushiPlate(posX, forceTarget = false) {
  let item;
  let isTarget = false;

  const hasActiveTarget = sushiState.plates.some(p => p.isTarget && !p.served);

  if (forceTarget || (!hasActiveTarget && sushiState.targetItem)) {
    item = sushiState.targetItem;
    isTarget = true;
  } else {
    const targetChar = sushiState.targetItem ? sushiState.targetItem.char : '';
    const distractors = sushiState.pool.filter(p => p.char !== targetChar);
    item = (distractors.length > 0)
      ? distractors[Math.floor(Math.random() * distractors.length)]
      : sushiState.pool[0];
    isTarget = false;
  }

  const sushiVisual = SUSHI_TYPES[Math.floor(Math.random() * SUSHI_TYPES.length)];

  return {
    id: 'plate_' + Math.random().toString(36).substr(2, 8),
    x: posX,
    item: item,
    isTarget: isTarget,
    visual: sushiVisual,
    served: false,
    wobbling: false
  };
}

function sushiNextTarget() {
  if (!sushiState.pool || sushiState.pool.length === 0) return;
  const currentTargetChar = sushiState.targetItem ? sushiState.targetItem.char : null;
  const candidates = sushiState.pool.filter(p => p.char !== currentTargetChar);
  sushiState.targetItem = candidates[Math.floor(Math.random() * candidates.length)] || sushiState.pool[0];
  sushiState.customerIndex = (sushiState.customerIndex + 1) % SUSHI_CUSTOMERS.length;
}

function updateSushiPlates(delta) {
  const plates = sushiState.plates;
  const speed = (sushiState.speed || 0.17) * delta;
  let hasActiveTarget = false;

  plates.forEach(p => {
    if (p.served) return;
    p.x -= speed;
    if (p.isTarget && p.x > -10 && p.x < 110) {
      hasActiveTarget = true;
    }
  });

  plates.forEach(p => {
    if (p.x < -15 || p.served) {
      let maxX = 85;
      plates.forEach(other => {
        if (!other.served && other.x > maxX) maxX = other.x;
      });
      p.x = Math.max(105, maxX + 30);
      p.served = false;
      p.wobbling = false;

      if (!hasActiveTarget) {
        p.item = sushiState.targetItem;
        p.isTarget = true;
        hasActiveTarget = true;
      } else {
        const distractors = sushiState.pool.filter(item => item.char !== sushiState.targetItem.char);
        p.item = distractors[Math.floor(Math.random() * distractors.length)] || sushiState.pool[0];
        p.isTarget = false;
      }
      p.visual = SUSHI_TYPES[Math.floor(Math.random() * SUSHI_TYPES.length)];
    }
  });

  renderPlateElements();
}

function renderPlateElements() {
  const container = document.getElementById('sushi-plates-container');
  if (!container) return;

  const plates = sushiState.plates;
  plates.forEach((p, idx) => {
    let el = document.getElementById(p.id);
    if (!el) {
      el = document.createElement('div');
      el.id = p.id;
      el.className = 'sushi-plate-node';
      el.onclick = () => onSushiPlateClick(idx);
      container.appendChild(el);
    }

    el.style.left = `${p.x}%`;
    if (p.served) {
      el.classList.add('served');
    } else {
      el.classList.remove('served');
    }

    if (p.wobbling) {
      el.classList.add('wobble');
    } else {
      el.classList.remove('wobble');
    }

    if (el.dataset.char !== p.item.char) {
      el.dataset.char = p.item.char;
      el.innerHTML = `
        <div class="sushi-dish-base"></div>
        <div class="sushi-tag-placard">
          <span class="sushi-tag-char">${escapeSushiHtml(p.item.char)}</span>
          <span class="sushi-tag-romaji">${escapeSushiHtml(p.item.romaji)}</span>
        </div>
      `;
    }
  });
}

function onSushiPlateClick(plateIndex) {
  if (!sushiState.running) return;
  const plate = sushiState.plates[plateIndex];
  if (!plate || plate.served) return;

  if (plate.isTarget) {
    plate.served = true;
    sushiState.served++;
    sushiState.streak++;
    if (sushiState.streak > sushiState.maxStreak) {
      sushiState.maxStreak = sushiState.streak;
    }

    const bonusPoints = Math.min(sushiState.streak * 5, 30);
    const totalGained = 15 + bonusPoints;
    sushiState.score += totalGained;
    addScore(totalGained);

    try {
      speakJapanese(plate.item.char);
    } catch (e) {}

    const chefEl = document.getElementById('sushi-customer-avatar');
    if (chefEl) {
      chefEl.classList.remove('happy');
      void chefEl.offsetWidth;
      chefEl.classList.add('happy');
    }

    showToast(`Tepat! +${totalGained} Poin (${plate.item.char})`, 'success');

    sushiNextTarget();
    updateSushiOrderBox();
    updateSushiHud();

    setTimeout(() => {
      if (!sushiState.running) return;
      const unserved = sushiState.plates.filter(p => !p.served && p.x > 30);
      if (unserved.length > 0) {
        const candidate = unserved[unserved.length - 1];
        candidate.item = sushiState.targetItem;
        candidate.isTarget = true;
      }
    }, 100);

  } else {
    plate.wobbling = true;
    sushiState.wrongCount = (sushiState.wrongCount || 0) + 1;
    sushiState.streak = 0;
    updateSushiHud();

    showToast(`Sandi belum cocok! Target: ${sushiState.targetItem.mean}`, 'error');
    setTimeout(() => {
      plate.wobbling = false;
    }, 450);
  }
}

function updateSushiHud() {
  const timerEl = document.getElementById('sushi-timer-val');
  const scoreEl = document.getElementById('sushi-score-val');
  const servedEl = document.getElementById('sushi-served-val');
  const streakEl = document.getElementById('sushi-streak-val');

  if (timerEl) timerEl.textContent = `${sushiState.timer}s`;
  if (scoreEl) scoreEl.textContent = sushiState.score;
  if (servedEl) servedEl.textContent = sushiState.served;
  if (streakEl) {
    streakEl.textContent = `${sushiState.streak}x`;
    if (sushiState.streak >= 4) {
      streakEl.classList.add('fever');
    } else {
      streakEl.classList.remove('fever');
    }
  }
}

function updateSushiOrderBox() {
  const cust = SUSHI_CUSTOMERS[sushiState.customerIndex] || SUSHI_CUSTOMERS[0];
  const target = sushiState.targetItem;
  if (!target) return;

  const leadEl = document.getElementById('sushi-order-lead');
  const targetEl = document.getElementById('sushi-order-target');
  const avatarEl = document.getElementById('sushi-customer-avatar');

  if (avatarEl) {
    avatarEl.innerHTML = `<img src="${cust.avatarImg}" alt="${cust.name}" class="sushi-customer-img" onerror="this.outerHTML='<span class=\\'sushi-customer-initial\\'>${cust.initial}</span>'" />`;
  }
  if (leadEl) leadEl.textContent = `${cust.name} (${cust.role}): "${cust.phrase}"`;
  if (targetEl) {
    targetEl.innerHTML = `<span class="target-highlight">${escapeSushiHtml(target.mean)}</span> <span style="font-size:0.85rem; color:var(--text-soft); font-weight:600;">(${escapeSushiHtml(target.romaji)})</span>`;
  }
}

function renderSushiScreen() {
  const screen = document.getElementById('game-screen');
  if (!screen) return;

  const activeSubModes = (typeof GameConfigManager !== 'undefined')
    ? GameConfigManager.getSubModes('memory-match')
    : [
        { id: 'all', name: 'Semua' },
        { id: 'vocab-hiragana', name: 'Hiragana (かさ...)' },
        { id: 'vocab-katakana', name: 'Katakana (パン...)' },
        { id: 'kanji-n5', name: 'Kanji N5' }
      ];

  const topBarHtml = '';

  const subChipsHtml = `
    <div class="flash-filter-container" style="margin-bottom:14px;">
      <div class="flash-filter-scroll">
        ${activeSubModes.map(sm => `
          <button class="flash-filter-chip ${sushiState.mode === sm.id ? 'active' : ''}" onclick="startSushiConveyor('${sm.id}')" title="${sm.name}">
            <span>${formatShortSubModeName(sm.name)}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  const cust = SUSHI_CUSTOMERS[sushiState.customerIndex] || SUSHI_CUSTOMERS[0];
  const target = sushiState.targetItem || { mean: 'Air', romaji: 'mizu', char: 'みず' };

  screen.innerHTML = `
    ${topBarHtml}
    ${subChipsHtml}

    <div class="sushi-game-wrap">
      <!-- HUD Stats -->
      <div class="sushi-hud">
        <div class="sushi-hud-stat">
          <span class="sushi-hud-label">Sisa Waktu</span>
          <span class="sushi-hud-val sushi-hud-timer" id="sushi-timer-val">${sushiState.timer}s</span>
        </div>
        <div class="sushi-hud-stat">
          <span class="sushi-hud-label">Tablet Terjawab</span>
          <span class="sushi-hud-val" id="sushi-served-val">${sushiState.served}</span>
        </div>
        <div class="sushi-hud-stat">
          <span class="sushi-hud-label">Combo Streak</span>
          <span class="sushi-hud-val sushi-hud-streak" id="sushi-streak-val">${sushiState.streak}x</span>
        </div>
        <div class="sushi-hud-stat">
          <span class="sushi-hud-label">Skor Refleks</span>
          <span class="sushi-hud-val" id="sushi-score-val">${sushiState.score}</span>
        </div>
      </div>

      <!-- Restaurant Kitchen Counter -->
      <div class="sushi-restaurant-stage">
        <div class="sushi-noren-banner"></div>

        <div class="sushi-customer-row">
          <div class="sushi-chef-customer" id="sushi-customer-avatar"><img src="${cust.avatarImg}" alt="${cust.name}" class="sushi-customer-img" onerror="this.outerHTML='<span class=\'sushi-customer-initial\'>${cust.initial}</span>'" /></div>
          <div class="sushi-order-bubble">
            <div class="sushi-order-info">
              <span class="sushi-order-lead" id="sushi-order-lead">${cust.name} (${cust.role}): "${cust.phrase}"</span>
              <div class="sushi-order-target" id="sushi-order-target">
                <span class="target-highlight">${escapeSushiHtml(target.mean)}</span>
                <span style="font-size:0.85rem; color:var(--text-soft); font-weight:600;">(${escapeSushiHtml(target.romaji)})</span>
              </div>
            </div>
            <button type="button" class="sushi-order-audio-btn" onclick="speakJapanese(sushiState.targetItem ? sushiState.targetItem.char : '')" title="Dengarkan Pelafalan">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
              </svg>
            </button>
          </div>
        </div>

                <!-- Conveyor Belt Track -->
        <div class="sushi-conveyor-outer">
          <div class="sushi-belt-rail-top"></div>
          <div class="sushi-conveyor-belt">
            <div id="sushi-plates-container" style="position:relative; width:100%; height:100%;"></div>
          </div>
          <div class="sushi-belt-rail-bottom"></div>
        </div>
        <div class="sushi-conveyor-instruction">
          <span class="instruction-dot"></span>
          <span>Ketuk tablet aksara yang tepat pada lintasan kinetik sebelum meluncur lewat</span>
        </div>
      </div>
    </div>
  `;
}

function endSushiConveyor() {
  stopSushiConveyor();

  const screen = document.getElementById('game-screen');
  if (!screen) return;

  const served = sushiState.served;
  const totalAttempts = served + (sushiState.wrongCount || 0);
  const accuracyPct = totalAttempts > 0 ? Math.round((served / totalAttempts) * 100) : (served > 0 ? 100 : 0);
  const earnedScore = sushiState.score;
  const modeLabel = sushiState.mode === 'all' ? 'Semua Aksara' : sushiState.mode;

  // 1. Submit ke Backend API (Laravel SQLite -> Guru Dashboard)
  try {
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    fetch('/api/auth/assessment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {})
      },
      body: JSON.stringify({
        lesson_id: 996,
        exercise_title: 'Mini Game: Pasangkan Kata (' + modeLabel + ')',
        exercise_type: 'minigame',
        total_questions: Math.max(totalAttempts, served, 1),
        correct_count: served,
        wrong_count: sushiState.wrongCount || 0,
        score: accuracyPct,
        points: earnedScore
      })
    }).catch(e => console.warn('Gagal sync assessment minigame ke server:', e));
  } catch (e) {}

  // 2. Synchronize ke LocalStorage untuk Instant Live Display Dashboard Guru
  try {
    const localAssessments = JSON.parse(localStorage.getItem('sijapanese_student_assessments') || '[]');
    const activeUser = JSON.parse(localStorage.getItem('sijapanese_active_user') || '{}');
    localAssessments.unshift({
      id: Date.now(),
      user_name: activeUser.name || 'Siswa',
      user_avatar: activeUser.avatar || 'img/avatar_anggata.svg',
      lesson_id: 996,
      exercise_title: 'Mini Game: Pasangkan Kata (' + modeLabel + ')',
      exercise_type: 'minigame',
      total_questions: Math.max(totalAttempts, served, 1),
      correct_count: served,
      wrong_count: sushiState.wrongCount || 0,
      score: accuracyPct,
      grade: accuracyPct >= 85 ? 'A' : (accuracyPct >= 70 ? 'B' : (accuracyPct >= 60 ? 'C' : 'D')),
      status: accuracyPct >= 60 ? 'lulus' : 'remedial',
      created_at: new Date().toISOString()
    });
    localStorage.setItem('sijapanese_student_assessments', JSON.stringify(localAssessments.slice(0, 50)));
  } catch (e) {}

  // 3. Update evaluasi siswa global jika ada
  if (typeof window.recordStudentEvaluation === 'function') {
    window.recordStudentEvaluation(accuracyPct, 996, 'Mini Game: Pasangkan Kata (' + modeLabel + ')');
  }
  let stars = 1;
  let titleMsg = 'Tantangan Selesai';
  if (served >= 10) {
    stars = 3;
    titleMsg = 'Selesai: Akurasi Refleks Maksimal';
  } else if (served >= 6) {
    stars = 2;
    titleMsg = 'Selesai: Refleks Cepat dan Akurat';
  }

  const stackHtml = Array.from({ length: Math.min(served, 12) }).map(() => `
    <div class="sushi-mini-plate"></div>
  `).join('');

  screen.innerHTML = `
    <div class="game-top-bar">
      <button class="btn-game-back" onclick="showGameMenu()">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
        <span>Kembali ke Menu Game</span>
      </button>
      <span class="game-top-title">Sesi Selesai</span>
    </div>

    <div class="sushi-receipt-card">
      <div class="sushi-receipt-emblem">
        <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="#BA5444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
          <path d="M4 22h16"/>
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
        </svg>
      </div>
      <h2 style="font-size:1.4rem; font-weight:900; margin-bottom:4px; color:var(--text);">${titleMsg}</h2>
      <p style="color:var(--text-soft); font-size:0.9rem; margin-bottom:14px;">Sesi latihan Pasangkan Kata tuntas. Kerja bagus!</p>

      <div class="sushi-stars-row" style="display:flex; justify-content:center; gap:6px; margin-bottom:14px;">
        ${Array.from({ length: 3 }).map((_, i) => `
          <svg viewBox="0 0 24 24" width="22" height="22" fill="${i < stars ? '#F59E0B' : 'none'}" stroke="${i < stars ? '#F59E0B' : '#CBD5E1'}" stroke-width="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        `).join('')}
      </div>

      <div class="sushi-plates-stack">
        ${stackHtml || '<span style="font-size:0.8rem; color:var(--text-soft);">Belum ada tablet terjawab</span>'}
      </div>

      <div class="sushi-hud" style="max-width:500px; margin:0 auto 16px;">
        <div class="sushi-hud-stat">
          <span class="sushi-hud-label">Tablet Terjawab</span>
          <span class="sushi-hud-val">${served}</span>
        </div>
        <div class="sushi-hud-stat">
          <span class="sushi-hud-label">Akurasi Refleks</span>
          <span class="sushi-hud-val sushi-hud-streak">${accuracyPct}%</span>
        </div>
        <div class="sushi-hud-stat">
          <span class="sushi-hud-label">Total Skor</span>
          <span class="sushi-hud-val" style="color:var(--green);">${sushiState.score}</span>
        </div>
      </div>

      <div style="margin-bottom:18px; display:inline-flex; align-items:center; gap:6px; background:#ECFDF5; border:1px solid #A7F3D0; color:#047857; font-size:0.8rem; font-weight:700; padding:6px 14px; border-radius:9999px;">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        <span>Tersimpan di Buku Nilai Evaluasi Guru</span>
      </div>

      <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
        <button class="quiz-result-restart" onclick="startSushiConveyor('${sushiState.mode}')">
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
          <span>Mulai Sesi Baru</span>
        </button>
        <button class="quiz-result-restart" style="background:#FAF7F2; color:#2B211E; border:1px solid #E5DCD2;" onclick="showGameMenu()">
          <span>Kembali ke Menu Game</span>
        </button>
      </div>
    </div>
  `;
}

// ==== 3. SPEED QUIZ GAME ====
let speedState = {};

function startSpeedQuiz(mode = null) {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  setGameShellHeader('Speed Quiz', '速', 'Kuis kilat berbatas waktu untuk menguji refleks dan kecepatan membaca.');

  clearInterval(gameTimer);

  if (mode) speedState.mode = mode;
  else if (!speedState.mode) speedState.mode = 'all';

  const m = speedState.mode;
  let combined = [];

  if (typeof GameConfigManager !== 'undefined') {
    const q = GameConfigManager.getQuestions('speed-quiz', m);
    if (q && q.length > 0) {
      combined = q.map(item => ({ char: item.char, romaji: item.romaji }));
    }
  }

  if (!combined || combined.length === 0) {
    if (m === 'hiragana') {
      combined = HIRAGANA.map(h => ({ char: h.char, romaji: h.romaji }));
    } else if (m === 'katakana') {
      combined = KATAKANA.map(k => ({ char: k.char, romaji: k.romaji }));
    } else if (m === 'kanji-n5' || m.includes('kanji')) {
      combined = PRESET_KANJI_N5.map(k => ({ char: k.char, romaji: k.romaji }));
    } else {
      combined = [
        ...HIRAGANA.map(h => ({ char: h.char, romaji: h.romaji })),
        ...KATAKANA.map(k => ({ char: k.char, romaji: k.romaji }))
      ];
    }
  }

  const configuredDuration = (typeof GameConfigManager !== 'undefined')
    ? GameConfigManager.getDuration('speed-quiz', 30)
    : 30;

  speedState = {
    mode: m,
    questions: shuffle(combined),
    current: 0,
    correct: 0,
    wrong: 0,
    maxTime: configuredDuration,
    timeLeft: configuredDuration,
    running: true,
  };

  renderSpeedQuiz();

  gameTimer = setInterval(() => {
    if (!speedState.running) return;
    speedState.timeLeft--;
    updateTimerDisplay();

    if (speedState.timeLeft <= 0) {
      speedState.running = false;
      clearInterval(gameTimer);
      renderSpeedResult();
    }
  }, 1000);
}

function renderSpeedQuiz() {
  const ss = speedState;
  const q = ss.questions[ss.current % ss.questions.length];
  const allChars = ss.questions;
  const wrong = shuffle(allChars.filter(c => c.romaji !== q.romaji)).slice(0, 3).map(c => c.romaji);
  const options = shuffle([q.romaji, ...wrong]);

  const topBarHtml = '';

  const activeSubModes = (typeof GameConfigManager !== 'undefined')
    ? GameConfigManager.getSubModes('speed-quiz')
    : [
        { id: 'all', name: 'Semua' },
        { id: 'vocab-hiragana', name: 'Hiragana (かさ...)' },
        { id: 'vocab-katakana', name: 'Katakana (パン...)' },
        { id: 'kanji-n5', name: 'Kanji N5' }
      ];

  const subChipsHtml = `
    <div class="flash-filter-container" style="margin-bottom:14px;">
      <div class="flash-filter-scroll">
        ${activeSubModes.map(sm => `
          <button class="flash-filter-chip ${ss.mode === sm.id ? 'active' : ''}" onclick="startSpeedQuiz('${sm.id}')" title="${sm.name}">
            <span>${formatShortSubModeName(sm.name)}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  const screen = document.getElementById('game-screen');
  if (!screen) return;

  screen.innerHTML = `
    ${topBarHtml}
    ${subChipsHtml}
    <div class="speed-header">
      <div class="speed-timer-block">
        <div class="speed-timer" id="speed-timer">${ss.timeLeft}s</div>
        <div class="speed-timer-sub">Sisa Waktu</div>
      </div>
      <div class="speed-score">
        <span class="speed-correct">Benar: ${ss.correct}</span>
        <span class="speed-wrong">Salah: ${ss.wrong}</span>
      </div>
    </div>
    <div class="timer-bar-wrap">
      <div class="timer-bar" id="timer-bar" style="width:${(ss.timeLeft / ss.maxTime) * 100}%"></div>
    </div>
    <div class="quiz-question-card">
      <div class="quiz-char-row">
        <span class="quiz-char">${q.char}</span>
        <button class="quiz-sound-btn" onclick="speakJapanese('${q.char}')" title="Dengarkan Suara">
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
        </button>
      </div>
      <p class="quiz-instruction">Pilih romaji yang sesuai:</p>
    </div>
    <div class="quiz-options">
      ${options.map(opt => `
        <button class="quiz-option-btn" onclick="answerSpeed('${opt}','${q.romaji}')">
          ${opt}
        </button>
      `).join('')}
    </div>
  `;
}

function updateTimerDisplay() {
  const el = document.getElementById('speed-timer');
  const bar = document.getElementById('timer-bar');
  if (el) el.textContent = speedState.timeLeft + 's';
  if (bar) bar.style.width = ((speedState.timeLeft / speedState.maxTime) * 100) + '%';
  if (speedState.timeLeft <= 8 && el) {
    el.style.color = '#EF4444';
  } else if (el) {
    el.style.color = '';
  }
}

function answerSpeed(chosen, correct) {
  if (speedState.locked || !speedState.running) return;
  speedState.locked = true;
  const isCorrect = chosen === correct;

  const btns = document.querySelectorAll('#game-screen .quiz-option-btn');
  btns.forEach(btn => {
    btn.disabled = true;
    const val = btn.textContent.trim();
    if (val === correct) btn.classList.add('is-correct');
    if (val === chosen && !isCorrect) btn.classList.add('is-wrong');
  });

  if (isCorrect) {
    speedState.correct++;
    speedState.timeLeft = Math.min(speedState.timeLeft + 2, speedState.maxTime);
    addScore(5);
    showToast('Tepat! +5 Poin & Tambah 2 Detik', 'success');
  } else {
    speedState.wrong++;
    speedState.timeLeft = Math.max(speedState.timeLeft - 3, 1);
    showToast('Salah! Romaji yang benar: ' + correct + ' (-3s)', 'error');
  }

  speedState.current++;
  setTimeout(() => {
    speedState.locked = false;
    if (speedState.running) renderSpeedQuiz();
  }, 360);
}

function renderSpeedResult() {
  const ss = speedState;
  const screen = document.getElementById('game-screen');
  if (!screen) return;
  const total = ss.correct + ss.wrong;
  const pct = total > 0 ? Math.round(ss.correct / total * 100) : 0;

  const topBarHtml = `
    <div class="game-top-bar">
      <button class="btn-game-back" onclick="showGameMenu()">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
        <span>Kembali ke Menu Game</span>
      </button>
      <span class="game-top-title">Speed Quiz Selesai</span>
    </div>
  `;

  screen.innerHTML = `
    ${topBarHtml}
    <div class="quiz-result-card">
      <div class="quiz-result-crest">
        <svg viewBox="0 0 64 64" class="svg-crest-large">
          <circle cx="32" cy="32" r="28" fill="#2B211E" stroke="#C98A2C" stroke-width="3"/>
          <circle cx="32" cy="32" r="16" fill="none" stroke="#FAF6F0" stroke-width="3"/>
          <polyline points="32 22 32 32 38 38" stroke="#C98A2C" stroke-width="3" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="quiz-result-title">Waktu Habis!</div>
      <div style="display:flex; gap:16px; justify-content:center; margin:16px 0; flex-wrap:wrap;">
        <div class="stat-pill green-pill">Benar: ${ss.correct}</div>
        <div class="stat-pill red-pill">Salah: ${ss.wrong}</div>
      </div>
      <p style="color:var(--text-soft);">Akurasi Jawaban: ${pct}%</p>
      <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:16px;">
        <button class="quiz-result-restart" onclick="startSpeedQuiz(speedState.mode)">
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
          <span>Main Lagi</span>
        </button>
        <button class="quiz-result-restart" style="background:#FAF7F2; color:#2B211E; border:1px solid #E5DCD2;" onclick="showGameMenu()">
          <span>Kembali ke Menu Game</span>
        </button>
      </div>
    </div>
  `;
}

// ==== 4. WORD BUILDER GAME ====
let wbState = {};

function startWordBuilder() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  setGameShellHeader('Word Builder', '組', 'Susun potongan suku kata menjadi kosakata yang utuh dan tepat.');

  let words = [...WORD_BUILDER_WORDS];
  if (typeof GameConfigManager !== 'undefined') {
    const extra = GameConfigManager.getQuestions('word-builder');
    if (extra && extra.length > 0) {
      extra.forEach(item => {
        if (item.answer && item.chars) {
          words.push(item);
        } else if (item.char) {
          // auto build word builder structure from single char/word
          const charsArr = item.char.split('');
          const dummyDistractors = ['あ','い','う','え','お','か','さ','た','な','は'];
          const dist = shuffle(dummyDistractors.filter(d => !charsArr.includes(d))).slice(0, 3);
          words.push({
            meaning: item.mean || item.meaning || item.romaji,
            hint: item.romaji,
            answer: charsArr,
            chars: shuffle([...charsArr, ...dist])
          });
        }
      });
    }
  }

  wbState = {
    words: shuffle(words),
    current: 0,
    score: 0,
    streak: 0,
    points: 0,
    checked: false,
    currentAnswer: [],
    usedChoices: {},
  };
  renderWordBuilder();
}

function renderWordBuilder() {
  const ws = wbState;
  const screen = document.getElementById('game-screen');
  if (!screen) return;

  const topBarHtml = '';

  if (ws.current >= ws.words.length) {
    const pct = ws.words.length > 0 ? Math.round((ws.score / ws.words.length) * 100) : 0;
    screen.innerHTML = `
      ${topBarHtml}
      <div class="quiz-result-card">
        <div class="quiz-result-crest">
          <svg viewBox="0 0 64 64" class="svg-crest-large">
            <circle cx="32" cy="32" r="28" fill="#2B211E" stroke="#437856" stroke-width="3"/>
            <polyline points="20 32 28 40 44 24" stroke="#FAF6F0" stroke-width="4" stroke-linecap="round" fill="none"/>
          </svg>
        </div>
        <div class="quiz-result-title">Latihan Word Builder Selesai!</div>
        <div style="display:flex; gap:12px; justify-content:center; margin:14px 0; flex-wrap:wrap;">
          <div class="stat-pill green-pill">Benar: ${ws.score} / ${ws.words.length}</div>
          <div class="stat-pill">Akurasi: ${pct}%</div>
          <div class="stat-pill">Total Poin: +${ws.points || 0}</div>
        </div>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:16px;">
          <button class="quiz-result-restart" onclick="startWordBuilder()">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
            <span>Ulangi Tantangan</span>
          </button>
          <button class="quiz-result-restart" style="background:#FAF7F2; color:#2B211E; border:1px solid #E5DCD2;" onclick="showGameMenu()">
            <span>Kembali ke Menu Game</span>
          </button>
        </div>
      </div>
    `;
    return;
  }

  ws.checked = false;
  const word = ws.words[ws.current];
  const baseChars = [...word.chars];
  const fillerPool = ['あ','い','う','え','お','か','き','く','さ','し','す','た','ち','な','に','は','ま','み','ら','り'];
  const targetChars = baseChars.length >= 5
    ? baseChars
    : [...baseChars, ...shuffle(fillerPool.filter(ch => !baseChars.includes(ch))).slice(0, 5 - baseChars.length)];
  const shuffledChars = shuffle(targetChars);
  const progressPct = Math.round(((ws.current) / Math.max(ws.words.length, 1)) * 100);

  screen.innerHTML = `
    ${topBarHtml}
    <div class="wb-stage">
      <div class="wb-hud">
        <div class="wb-hud-item">
          <span class="wb-hud-label">Progres</span>
          <span class="wb-hud-val">${ws.current + 1} / ${ws.words.length}</span>
        </div>
        <div class="wb-hud-item">
          <span class="wb-hud-label">Benar</span>
          <span class="wb-hud-val">${ws.score}</span>
        </div>
        <div class="wb-hud-item">
          <span class="wb-hud-label">Streak</span>
          <span class="wb-hud-val">${ws.streak}x</span>
        </div>
        <div class="wb-hud-item">
          <span class="wb-hud-label">Poin</span>
          <span class="wb-hud-val is-accent">+${ws.points}</span>
        </div>
      </div>
      <div class="wb-progress-track">
        <div class="wb-progress-fill" style="width:${progressPct}%"></div>
      </div>

      <div class="wb-target">
        <div class="wb-meaning-row">
          <span class="wb-meaning">${word.meaning || word.mean || ''}</span>
          <button type="button" class="wb-audio-btn" onclick="speakJapanese('${word.answer.join('')}')" title="Dengarkan kata" aria-label="Dengarkan pelafalan">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          </button>
        </div>
        <div class="wb-hint">${word.hint || word.romaji || ''}</div>
        <div class="wb-answer-slots" id="wb-slots">
          ${word.answer.map((_, i) => `
            <button type="button" class="wb-slot" id="wb-slot-${i}" onclick="removeFromSlot(${i})" aria-label="Kotak huruf ${i + 1}">_</button>
          `).join('')}
        </div>
      </div>

      <div id="wb-feedback" class="wb-feedback hidden" role="status" aria-live="polite"></div>

      <p class="wb-choices-caption" id="wb-choices-caption">Pilih huruf di bawah ini untuk mengisi kotak:</p>
      <div class="wb-choices" id="wb-choices">
        ${shuffledChars.map((c, i) => `
          <button type="button" class="wb-choice" id="wb-choice-${i}" onclick="addToSlot(${i}, '${c}')">
            ${c}
          </button>
        `).join('')}
      </div>

      <div class="wb-actions" id="wb-actions">
        <button type="button" class="wb-btn clear" onclick="clearWbSlots()">
          <span>Reset Kotak</span>
        </button>
        <button type="button" class="wb-btn submit" onclick="submitWb()">
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="20 6 9 17 4 12"/></svg>
          <span>Periksa Kata</span>
        </button>
      </div>
    </div>
  `;

  wbState.currentAnswer = new Array(word.answer.length).fill(null);
  wbState.usedChoices = {};
  wbState.shuffledChars = shuffledChars;
}

function addToSlot(choiceIdx, char) {
  const ws = wbState;
  if (ws.checked || ws.usedChoices[choiceIdx]) return;

  const emptySlot = ws.currentAnswer.indexOf(null);
  if (emptySlot === -1) return;

  ws.currentAnswer[emptySlot] = { char, choiceIdx };
  ws.usedChoices[choiceIdx] = true;

  const slotEl = document.getElementById('wb-slot-' + emptySlot);
  if (slotEl) {
    slotEl.textContent = char;
    slotEl.classList.add('filled');
  }
  const choiceEl = document.getElementById('wb-choice-' + choiceIdx);
  if (choiceEl) choiceEl.classList.add('used');
}

function removeFromSlot(slotIdx) {
  const ws = wbState;
  if (ws.checked) return;
  const entry = ws.currentAnswer[slotIdx];
  if (!entry) return;

  const choiceIdx = entry.choiceIdx;
  ws.currentAnswer[slotIdx] = null;
  delete ws.usedChoices[choiceIdx];

  const slotEl = document.getElementById('wb-slot-' + slotIdx);
  if (slotEl) {
    slotEl.textContent = '_';
    slotEl.classList.remove('filled');
  }
  const choiceEl = document.getElementById('wb-choice-' + choiceIdx);
  if (choiceEl) choiceEl.classList.remove('used');
}

function clearWbSlots() {
  if (wbState.checked) return;
  const word = wbState.words[wbState.current];
  wbState.currentAnswer = new Array(word.answer.length).fill(null);
  wbState.usedChoices = {};
  document.querySelectorAll('.wb-slot').forEach(s => {
    s.textContent = '_';
    s.classList.remove('filled');
  });
  document.querySelectorAll('.wb-choice').forEach(c => c.classList.remove('used'));
}

function submitWb() {
  const ws = wbState;
  if (ws.checked) return;
  const word = ws.words[ws.current];
  const answer = ws.currentAnswer.map(a => a ? a.char : null);

  if (answer.includes(null)) {
    showToast('Lengkapi semua kotak huruf terlebih dahulu.', 'info');
    return;
  }

  ws.checked = true;
  const isCorrect = answer.join('') === word.answer.join('');
  const correctWord = word.answer.join('');
  const reading = (word.hint || word.romaji || '').replace(/^\(|\)$/g, '').trim();
  const meaning = word.meaning || word.mean || '';

  document.querySelectorAll('.wb-slot').forEach((slotEl, idx) => {
    slotEl.disabled = true;
    const slotMatch = answer[idx] === word.answer[idx];
    slotEl.classList.add(slotMatch ? 'is-correct' : 'is-wrong');
  });
  document.querySelectorAll('.wb-choice').forEach(c => { c.disabled = true; });

  let gained = 0;
  if (isCorrect) {
    ws.score++;
    ws.streak++;
    gained = 15 + Math.min((ws.streak - 1) * 5, 15);
    ws.points += gained;
    addScore(gained);
    speakJapanese(correctWord);
  } else {
    ws.streak = 0;
  }

  const fb = document.getElementById('wb-feedback');
  if (fb) {
    fb.classList.remove('hidden', 'is-correct', 'is-wrong');
    fb.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    fb.innerHTML = isCorrect
      ? `<div class="wb-fb-title">Susunan Tepat · +${gained} Poin</div><div class="wb-fb-detail"><span lang="ja">${correctWord}</span> (${reading})${meaning ? ' — ' + meaning : ''}</div>`
      : `<div class="wb-fb-title">Susunan Belum Tepat</div><div class="wb-fb-detail">Jawaban benar: <strong lang="ja">${correctWord}</strong> (${reading})${meaning ? ' — ' + meaning : ''}</div>`;
  }

  const actions = document.getElementById('wb-actions');
  if (actions) {
    const isLast = ws.current + 1 >= ws.words.length;
    actions.innerHTML = `
      <button type="button" class="wb-btn submit wb-btn-next" id="wb-next-btn" onclick="nextWbWord()">
        <span>${isLast ? 'Lihat Hasil Akhir' : 'Kata Berikutnya'}</span>
        <svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    `;
  }
}

function nextWbWord() {
  wbState.current++;
  renderWordBuilder();
}
window.nextWbWord = nextWbWord;

// ==== 5. KANA BLAST (QUIZLET-STYLE TURRET BLASTER) ====
const BLAST_VOCAB_HIRAGANA = [
  { char: 'かさ', romaji: 'kasa', mean: 'Payung' },
  { char: 'ねこ', romaji: 'neko', mean: 'Kucing' },
  { char: 'いぬ', romaji: 'inu', mean: 'Anjing' },
  { char: 'さくら', romaji: 'sakura', mean: 'Bunga Sakura' },
  { char: 'みず', romaji: 'mizu', mean: 'Air' },
  { char: 'やま', romaji: 'yama', mean: 'Gunung' },
  { char: 'すし', romaji: 'sushi', mean: 'Sushi' },
  { char: 'はな', romaji: 'hana', mean: 'Bunga' },
  { char: 'とり', romaji: 'tori', mean: 'Burung' },
  { char: 'あめ', romaji: 'ame', mean: 'Hujan' },
  { char: 'つき', romaji: 'tsuki', mean: 'Bulan' },
  { char: 'ほん', romaji: 'hon', mean: 'Buku' },
  { char: 'くるま', romaji: 'kuruma', mean: 'Mobil' },
  { char: 'そら', romaji: 'sora', mean: 'Langit' },
  { char: 'ゆき', romaji: 'yuki', mean: 'Salju' },
  { char: 'かわ', romaji: 'kawa', mean: 'Sungai' },
  { char: 'てんき', romaji: 'tenki', mean: 'Cuaca' },
  { char: 'がっこう', romaji: 'gakkou', mean: 'Sekolah' },
  { char: 'でんしゃ', romaji: 'densha', mean: 'Kereta' },
  { char: 'さかな', romaji: 'sakana', mean: 'Ikan' },
  { char: 'ごはん', romaji: 'gohan', mean: 'Nasi' },
  { char: 'おちゃ', romaji: 'ocha', mean: 'Teh Hijau' },
  { char: 'あさ', romaji: 'asa', mean: 'Pagi' },
  { char: 'よる', romaji: 'yoru', mean: 'Malam' },
  { char: 'えき', romaji: 'eki', mean: 'Stasiun' },
  { char: 'うみ', romaji: 'umi', mean: 'Laut' },
  { char: 'いえ', romaji: 'ie', mean: 'Rumah' },
  { char: 'まち', romaji: 'machi', mean: 'Kota' },
  { char: 'ともだち', romaji: 'tomodachi', mean: 'Teman' },
  { char: 'て', romaji: 'te', mean: 'Tangan' },
  { char: 'め', romaji: 'me', mean: 'Mata' },
  { char: 'みち', romaji: 'michi', mean: 'Jalan' },
  { char: 'ふね', romaji: 'fune', mean: 'Kapal' },
  { char: 'き', romaji: 'ki', mean: 'Pohon' },
];

const BLAST_VOCAB_KATAKANA = [
  { char: 'パン', romaji: 'pan', mean: 'Roti' },
  { char: 'テレビ', romaji: 'terebi', mean: 'TV' },
  { char: 'コーヒー', romaji: 'koohii', mean: 'Kopi' },
  { char: 'カメラ', romaji: 'kamera', mean: 'Kamera' },
  { char: 'バス', romaji: 'basu', mean: 'Bus' },
  { char: 'アイス', romaji: 'aisu', mean: 'Es Krim' },
  { char: 'シャツ', romaji: 'shatsu', mean: 'Kemeja' },
  { char: 'ドア', romaji: 'doa', mean: 'Pintu' },
  { char: 'ラジオ', romaji: 'rajio', mean: 'Radio' },
  { char: 'ポスト', romaji: 'posuto', mean: 'Kotak Pos' },
  { char: 'ケーキ', romaji: 'keeki', mean: 'Kue' },
  { char: 'ジュース', romaji: 'juusu', mean: 'Jus' },
  { char: 'ホテル', romaji: 'hoteru', mean: 'Hotel' },
  { char: 'タクシー', romaji: 'takushii', mean: 'Taksi' },
  { char: 'ノート', romaji: 'nooto', mean: 'Buku Catatan' },
  { char: 'ピアノ', romaji: 'piano', mean: 'Piano' },
  { char: 'トマト', romaji: 'tomato', mean: 'Tomat' },
  { char: 'ベッド', romaji: 'beddo', mean: 'Tempat Tidur' },
  { char: 'プール', romaji: 'puuru', mean: 'Kolam' },
  { char: 'ボール', romaji: 'booru', mean: 'Bola' },
  { char: 'ミルク', romaji: 'miruku', mean: 'Susu' },
  { char: 'フォーク', romaji: 'fooku', mean: 'Garpu' },
  { char: 'スプーン', romaji: 'supuun', mean: 'Sendok' },
  { char: 'ナイフ', romaji: 'naifu', mean: 'Pisau' },
];

let blastState = {
  mode: 'vocab-hiragana',
  duration: 60,
  timeLeft: 60,
  score: 0,
  combo: 0,
  maxCombo: 0,
  blastedCount: 0,
  totalShots: 0,
  running: false,
  paused: false,
  targetItem: null,
  bubbles: [],
  animId: null,
  timerInterval: null,
  highScore: 0,
  soundEnabled: true,
  autoVoice: false, // Default: Hening tanpa suara TTS otomatis di game Kana Blast
  barrelAngle: 0,
};

function loadBlastStats() {
  try {
    const saved = JSON.parse(localStorage.getItem('blastStats') || '{}');
    blastState.highScore = saved.highScore || 0;
  } catch (e) {}
}

function saveBlastStats() {
  try {
    localStorage.setItem('blastStats', JSON.stringify({
      highScore: blastState.highScore,
    }));
  } catch (e) {}
}

function playBlastSfx(type) {
  if (!blastState.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (type === 'laser') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1350, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.12);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === 'pop') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.03);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.13);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (type === 'wrong') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(170, now);
      osc.frequency.setValueAtTime(115, now + 0.08);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === 'combo') {
      const step = Math.min(blastState.combo, 12);
      const freq = 480 * Math.pow(1.05946, step);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.16);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    } else if (type === 'gameover') {
      [440, 554.37, 659.25, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.1);
        gain.gain.setValueAtTime(0.25, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.35);
      });
    }
  } catch (e) {}
}

function startKanaBlast() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  loadBlastStats();
  const title = document.getElementById('game-page-title');
  const sub = document.getElementById('game-page-subtitle');
  const glyph = document.querySelector('#page-games .shell-page-glyph');
  if (title) title.textContent = 'Kana Blast';
  if (glyph) glyph.textContent = '撃';
  if (sub) sub.textContent = 'Tembak gelembung huruf Jepang sesuai bacaan romaji pada turret meriam sebelum waktu habis.';

  renderBlastLobby();
}

function renderBlastLobby() {
  unlockGameViewport();
  stopBlastGame();
  const screen = document.getElementById('game-screen');
  if (!screen) return;

  const topBarHtml = '';

  const activeBlastSubModes = (typeof GameConfigManager !== 'undefined')
    ? GameConfigManager.getSubModes('kana-blast')
    : [
        { id: 'vocab-hiragana', name: 'Hiragana (かさ...)' },
        { id: 'vocab-katakana', name: 'Katakana (パン...)' },
        { id: 'kanji-n5', name: 'Kanji N5' },
        { id: 'kana-hiragana', name: 'Hiragana 104' },
        { id: 'kana-katakana', name: 'Katakana 104' },
        { id: 'mix', name: 'Campuran' }
      ];

  const subModePillsHtml = activeBlastSubModes.map(sm => {
    const label = /\b104\b/.test(sm.name) ? sm.name : formatShortSubModeName(sm.name);
    return `
      <button class="blast-pill ${blastState.mode === sm.id ? 'active' : ''}" onclick="setBlastMode('${sm.id}')" title="${sm.name}">
        <span>${label}</span>
      </button>
    `;
  }).join('');

  const defaultSec = (typeof GameConfigManager !== 'undefined')
    ? GameConfigManager.getDuration('kana-blast', 60)
    : 60;

  screen.innerHTML = `
    ${topBarHtml}
    <div class="blast-lobby-card">
      <div class="blast-lobby-hero">
        <div class="blast-hero-art">
          <svg class="blast-hero-svg" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="50" fill="#B33E2B" opacity="0.1"/>
            <!-- Floating Bubbles -->
            <circle cx="35" cy="35" r="18" fill="#3E6B89"/>
            <circle cx="85" cy="40" r="16" fill="#B33E2B"/>
            <circle cx="60" cy="22" r="12" fill="#C98A2C"/>
            <text x="35" y="41" text-anchor="middle" fill="#FAF6F0" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="14">傘</text>
            <text x="85" y="46" text-anchor="middle" fill="#FAF6F0" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="13">猫</text>
            <!-- Turret Canon -->
            <line x1="60" y1="92" x2="60" y2="58" stroke="#B33E2B" stroke-width="6" stroke-linecap="round"/>
            <polygon points="56,58 64,58 60,50" fill="#B33E2B"/>
            <circle cx="60" cy="95" r="22" fill="#2B211E" stroke="#B33E2B" stroke-width="4"/>
            <circle cx="60" cy="95" r="12" fill="#B33E2B" opacity="0.85"/>
          </svg>
        </div>
        <h2>KANA BLAST</h2>
        <p>Gaya arcade Quizlet Blast! Di bawah terdapat <strong>turret meriam</strong> bertuliskan romaji target (contoh: <code>kasa</code>). Bidik dan tembak <strong>bubble aksara Jepang</strong> (contoh: <code>かさ</code>) yang beterbangan acak sebelum waktu habis!</p>
      </div>

      <div class="blast-settings-box">
        <div class="blast-setting-group">
          <label class="blast-setting-label">Pilihan Materi:</label>
          <div class="blast-pill-grid">
            ${subModePillsHtml}
          </div>
        </div>

        <div class="blast-setting-group">
          <label class="blast-setting-label">Durasi Waktu:</label>
          <div class="blast-pill-grid blast-duration-grid">
            <button class="blast-pill ${blastState.duration === 30 ? 'active' : ''}" onclick="setBlastDuration(30)">30 Detik (Blitz)</button>
            <button class="blast-pill ${blastState.duration === 45 ? 'active' : ''}" onclick="setBlastDuration(45)">45 Detik</button>
            <button class="blast-pill ${blastState.duration === 60 ? 'active' : ''}" onclick="setBlastDuration(60)">60 Detik (Standar)</button>
            <button class="blast-pill ${blastState.duration === 90 ? 'active' : ''}" onclick="setBlastDuration(90)">90 Detik (Maraton)</button>
            <button class="blast-pill ${blastState.duration === 999 ? 'active' : ''}" onclick="setBlastDuration(999)">Santai (Tanpa Batas)</button>
          </div>
        </div>

        <div class="blast-setting-group">
          <label class="blast-setting-label" for="blast-voice-radio">Suara Soal (TTS Pelafalan):</label>
          <sakuga-radio id="blast-voice-radio" class="blast-voice-sakuga" label="Suara Soal (TTS Pelafalan)" value="${blastState.autoVoice ? 'true' : 'false'}">
            <option value="false" ${!blastState.autoVoice ? 'selected' : ''}>Hening / Tanpa Suara TTS</option>
            <option value="true" ${blastState.autoVoice ? 'selected' : ''}>Ucapkan Saat Target Muncul</option>
          </sakuga-radio>
        </div>
      </div>

      <div class="blast-lobby-stats-row">
        <div class="blast-stat-card">
          <div class="stat-card-title">Skor Tertinggi</div>
          <div class="stat-card-val gold-val" id="blast-lobby-highscore">${blastState.highScore}</div>
        </div>
        <div class="blast-stat-card">
          <div class="stat-card-title">Mekanik Permainan</div>
          <div class="stat-card-val cyan-val">Auto-Aim &amp; Bidik Cepat</div>
        </div>
      </div>

      <div class="blast-lobby-actions">
        <sakuga-button id="blast-start-btn" onclick="initBlastBattle()">Mulai Tembak! (Start Blast)</sakuga-button>
      </div>
    </div>
  `;

  const voiceRadio = document.getElementById('blast-voice-radio');
  if (voiceRadio) {
    voiceRadio.addEventListener('change', (e) => {
      setBlastAutoVoice(e.target.value === 'true');
    });
  }
}

function setBlastMode(mode) {
  blastState.mode = mode;
  document.querySelectorAll('.blast-setting-group .blast-pill-grid:first-of-type .blast-pill').forEach(btn => {
    btn.classList.remove('active');
  });
  renderBlastLobby();
}

function setBlastDuration(sec) {
  blastState.duration = sec;
  document.querySelectorAll('.blast-duration-grid .blast-pill').forEach(btn => {
    btn.classList.remove('active');
  });
  renderBlastLobby();
}

function setBlastAutoVoice(val) {
  blastState.autoVoice = !!val;
}

function getBlastPool() {
  if (typeof GameConfigManager !== 'undefined') {
    const q = GameConfigManager.getQuestions('kana-blast', blastState.mode);
    if (q && q.length > 0) return q;
  }
  if (blastState.mode === 'vocab-hiragana') return BLAST_VOCAB_HIRAGANA;
  if (blastState.mode === 'vocab-katakana') return BLAST_VOCAB_KATAKANA;
  if (blastState.mode === 'kanji-n5' || blastState.mode.includes('kanji')) {
    return PRESET_KANJI_N5;
  }
  if (blastState.mode === 'kana-hiragana' || blastState.mode === 'hiragana') {
    return PRESET_HIRAGANA_46;
  }
  if (blastState.mode === 'kana-katakana' || blastState.mode === 'katakana') {
    return PRESET_KATAKANA_46;
  }
  return [...PRESET_VOCAB_HIRAGANA, ...PRESET_VOCAB_KATAKANA];
}

function initBlastBattle() {
  lockGameViewport('kana-blast');
  blastState.score = 0;
  blastState.combo = 0;
  blastState.maxCombo = 0;
  blastState.blastedCount = 0;
  blastState.totalShots = 0;
  blastState.timeLeft = blastState.duration;
  blastState.running = true;
  blastState.paused = false;
  blastState.bubbles = [];
  blastState.barrelAngle = 0;

  const screen = document.getElementById('game-screen');
  if (!screen) return;

  const modeLabel = blastState.mode === 'vocab-hiragana' ? 'Kosakata Hiragana' :
                    blastState.mode === 'vocab-katakana' ? 'Kosakata Katakana' :
                    blastState.mode === 'kanji-n5' ? 'Kanji N5 Dasar' :
                    blastState.mode === 'kana-hiragana' ? 'Aksara Hiragana' :
                    blastState.mode === 'kana-katakana' ? 'Aksara Katakana' : 'Campuran';

  screen.innerHTML = `
    <div class="blast-game-container">
      <!-- HUD BAR (2-ROW CLEAN LAYOUT) -->
      <div class="blast-hud">
        <div class="blast-hud-row-top">
          <div class="blast-hud-left">
            <button class="blast-hud-btn" onclick="exitBlastGame(false)" title="Kembali ke Menu Game">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><polyline points="15 18 9 12 15 6"/></svg>
              <span>Menu Game</span>
            </button>
            <button class="blast-hud-btn" onclick="exitBlastGame(true)" title="Kembali ke Pengaturan">
              <svg viewBox="0 0 24 24" class="svg-icon-mini"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
              <span>Lobi</span>
            </button>
            <div class="blast-hud-mode-pill">${modeLabel}</div>
          </div>

          <div class="blast-hud-right">
            <div class="blast-combo-pill" id="blast-combo-pill">
              <span id="blast-combo-text">1x Streak</span>
            </div>
            <div class="blast-score-pill">
              <svg viewBox="0 0 24 24" class="svg-icon-mini filled-gold"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span id="blast-score-text">0</span>
            </div>
            <button class="blast-hud-btn icon-only" id="blast-sound-btn" onclick="toggleBlastSound()" title="Efek Suara">
              <svg viewBox="0 0 24 24" class="svg-icon-mini" id="blast-sound-icon">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
              </svg>
            </button>
            <button class="blast-hud-btn icon-only" id="blast-pause-btn" onclick="toggleBlastPause()" title="Jeda">
              <svg viewBox="0 0 24 24" class="svg-icon-mini" id="blast-pause-icon">
                <rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="blast-hud-row-target">
          <button type="button" class="blast-hud-back-pill" onclick="exitBlastGame(false)" title="Kembali ke Menu Game">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
            <span class="blast-hud-back-text">Kembali</span>
          </button>

          <div class="blast-timer-pill" id="blast-timer-pill">
            <svg viewBox="0 0 24 24" class="svg-icon-mini"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 14 14"/></svg>
            <span id="blast-timer-text">${blastState.timeLeft < 900 ? blastState.timeLeft + 's' : '∞'}</span>
          </div>

          <!-- Prominent Holographic Target Banner in HUD -->
          <div class="blast-holo-target-box">
            <div class="holo-target-group">
              <span class="holo-target-label">TARGET:</span>
              <span class="holo-target-romaji" id="blast-target-romaji">---</span>
              <button type="button" class="blast-target-speaker-btn" id="blast-target-speaker" onclick="speakCurrentBlastTarget()" title="Dengarkan pelafalan target">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              </button>
            </div>
            <span class="holo-target-sub" id="blast-target-sub">Memuat target...</span>
          </div>

          <div class="blast-hud-hint">KLIK BUBBLE SESUAI BACAAN</div>
        </div>
      </div>

      <!-- ARENA -->
      <div class="blast-arena" id="blast-arena">
        <!-- Crosshair Reticle -->
        <div class="blast-crosshair" id="blast-crosshair"></div>

        <!-- Cosmic Grid & Stars -->
        <div class="blast-arena-bg"></div>

        <!-- Laser and Particle FX Layer -->
        <div class="blast-fx-layer" id="blast-fx-layer"></div>

        <!-- Bubble Sky Area -->
        <div class="blast-sky" id="blast-sky"></div>

        <!-- High-Tech Arcade Turret Blaster at Bottom -->
        <div class="blast-turret-wrap" id="blast-turret-wrap">
          <!-- Aiming Cannon Barrel with Muzzle Flash -->
          <div class="blast-turret-barrel" id="blast-turret-barrel">
            <div class="blast-muzzle-flash" id="blast-muzzle-flash"></div>
            <div class="blast-muzzle-glow"></div>
            <div class="blast-barrel-pipe">
              <div class="blast-barrel-rail left"></div>
              <div class="blast-barrel-core"></div>
              <div class="blast-barrel-rail right"></div>
            </div>
          </div>

          <!-- Base Pedestal Mount with Kanji Symbol -->
          <div class="blast-cannon-mount">
            <div class="blast-mount-ring"></div>
            <div class="blast-mount-core">
              <span class="blast-mount-symbol">砲</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Dynamic Pointer Aiming Tracker
  const arenaEl = document.getElementById('blast-arena');
  if (arenaEl) {
    arenaEl.style.touchAction = 'none';
    arenaEl.addEventListener('touchmove', (e) => {
      e.preventDefault();
    }, { passive: false });
    arenaEl.onpointermove = (e) => {
      if (!blastState.running || blastState.paused) return;
      updateBlastAimAngle(e.clientX, e.clientY);
    };
    arenaEl.onpointerleave = () => {
      const crosshair = document.getElementById('blast-crosshair');
      if (crosshair) crosshair.classList.remove('visible');
    };
  }

  // Spawn initial bubbles
  populateInitialBlastBubbles();

  // Start timers and animation loop
  startBlastTimers();
  blastState.animId = requestAnimationFrame(blastGameLoop);
}

function updateBlastAimAngle(clientX, clientY) {
  const arena = document.getElementById('blast-arena');
  const turret = document.getElementById('blast-turret-wrap');
  const barrel = document.getElementById('blast-turret-barrel');
  const crosshair = document.getElementById('blast-crosshair');
  if (!arena || !turret || !barrel) return;

  const arenaRect = arena.getBoundingClientRect();
  const turretRect = turret.getBoundingClientRect();

  const px = clientX - arenaRect.left;
  const py = clientY - arenaRect.top;

  if (crosshair) {
    crosshair.style.left = px + 'px';
    crosshair.style.top = py + 'px';
    crosshair.classList.add('visible');
  }

  const turretOriginX = (turretRect.left + turretRect.width / 2) - arenaRect.left;
  const turretOriginY = turretRect.top - arenaRect.top + 45;

  const dx = px - turretOriginX;
  const dy = py - turretOriginY;
  const angleRad = Math.atan2(dy, dx);
  const angleDeg = angleRad * (180 / Math.PI) + 90;

  // Clamp aiming angle between -80deg and +80deg so it aims upwards nicely
  const clampedDeg = Math.max(-80, Math.min(80, angleDeg));
  blastState.barrelAngle = clampedDeg;
  barrel.style.setProperty('--current-rot', clampedDeg + 'deg');
  barrel.style.transform = `translateX(-50%) rotate(${clampedDeg}deg)`;
}

const BUBBLE_THEMES = ['cyan', 'indigo', 'violet', 'emerald', 'amber', 'rose'];

function populateInitialBlastBubbles() {
  const pool = getBlastPool();
  const shuffled = shuffle(pool);
  const sky = document.getElementById('blast-sky');
  if (!sky) return;
  sky.innerHTML = '';
  blastState.bubbles = [];

  // Pick 7 distinct items from pool
  const chosenItems = shuffled.slice(0, Math.min(7, shuffled.length));

  chosenItems.forEach((item, idx) => {
    createBlastBubble(item, idx, chosenItems.length);
  });

  // Pick target from the spawned bubbles
  pickNextBlastTarget();
}

function createBlastBubble(item, idx = 0, total = 7) {
  const sky = document.getElementById('blast-sky');
  if (!sky) return;

  const bubbleId = 'bubble-' + Date.now() + '-' + Math.floor(Math.random() * 10000);
  const theme = BUBBLE_THEMES[Math.floor(Math.random() * BUBBLE_THEMES.length)];

  // Distribute initial slots evenly so they don't spawn stacked
  const col = idx % 4;
  const row = Math.floor(idx / 4);
  const baseX = 12 + col * 22 + (Math.random() * 8 - 4);
  const baseY = 10 + row * 22 + (Math.random() * 8 - 4);

  const bubbleObj = {
    id: bubbleId,
    char: item.char,
    romaji: item.romaji,
    mean: item.mean || '',
    x: Math.max(8, Math.min(82, baseX)),
    y: Math.max(8, Math.min(54, baseY)),
    vx: (Math.random() - 0.5) * 0.24,
    vy: (Math.random() - 0.5) * 0.20,
    theme: theme,
    popping: false,
  };

  // Ensure minimum drift velocity so bubbles don't stand still
  if (Math.abs(bubbleObj.vx) < 0.08) bubbleObj.vx = bubbleObj.vx < 0 ? -0.12 : 0.12;
  if (Math.abs(bubbleObj.vy) < 0.08) bubbleObj.vy = bubbleObj.vy < 0 ? -0.10 : 0.10;

  blastState.bubbles.push(bubbleObj);

  const el = document.createElement('div');
  el.id = bubbleId;
  el.className = `blast-bubble theme-${theme}`;
  el.style.left = bubbleObj.x + '%';
  el.style.top = bubbleObj.y + '%';
  el.innerHTML = `
    <div class="bubble-gloss"></div>
    <div class="bubble-inner">
      <span class="bubble-char ${item.char.length > 2 ? 'small-text' : ''}">${item.char}</span>
    </div>
  `;

  // Attach shoot event (supports both pointerdown, click, and touch)
  el.onpointerdown = (e) => {
    e.preventDefault();
    shootBlastBubble(bubbleId, e);
  };

  sky.appendChild(el);
}

function spawnReplacementBubble() {
  const pool = getBlastPool();
  // Find words not currently in active bubbles
  const currentChars = new Set(blastState.bubbles.map(b => b.char));
  const available = pool.filter(p => !currentChars.has(p.char));
  const nextItem = available.length > 0
    ? available[Math.floor(Math.random() * available.length)]
    : pool[Math.floor(Math.random() * pool.length)];

  createBlastBubble(nextItem, blastState.bubbles.length, 7);
}

function pickNextBlastTarget() {
  if (blastState.bubbles.length === 0) return;
  // Pick one of the active non-popping bubbles
  const eligible = blastState.bubbles.filter(b => !b.popping);
  if (eligible.length === 0) return;

  const target = eligible[Math.floor(Math.random() * eligible.length)];
  blastState.targetItem = target;

  const romajiEl = document.getElementById('blast-target-romaji');
  const subEl = document.getElementById('blast-target-sub');
  if (romajiEl) {
    romajiEl.textContent = target.romaji;
    romajiEl.classList.remove('pulse-reload');
    void romajiEl.offsetWidth; // trigger reflow
    romajiEl.classList.add('pulse-reload');
  }
  if (subEl) {
    subEl.textContent = target.mean ? target.mean : (blastState.mode.includes('hiragana') ? 'Hiragana' : 'Katakana');
  }

  // Jika opsi autoVoice diaktifkan, baru berbicara saat target soal muncul (bukan saat nembak)
  if (blastState.autoVoice && target && target.char) {
    try {
      speakJapanese(target.char);
    } catch (e) {}
  }
}

function speakCurrentBlastTarget() {
  if (blastState.targetItem && blastState.targetItem.char) {
    speakJapanese(blastState.targetItem.char);
  }
}

function blastGameLoop() {
  if (!blastState.running) return;

  if (!blastState.paused) {
    const bubbles = blastState.bubbles;
    const len = bubbles.length;

    for (let i = 0; i < len; i++) {
      const b = bubbles[i];
      if (b.popping) continue;

      b.x += b.vx;
      b.y += b.vy;

      // Arena wall bounce limits
      if (b.x <= 6) { b.x = 6; b.vx = Math.abs(b.vx); }
      else if (b.x >= 84) { b.x = 84; b.vx = -Math.abs(b.vx); }

      if (b.y <= 6) { b.y = 6; b.vy = Math.abs(b.vy); }
      else if (b.y >= 54) { b.y = 54; b.vy = -Math.abs(b.vy); }

      // Soft repulsion with other bubbles so they stay spaced nicely
      for (let j = i + 1; j < len; j++) {
        const b2 = bubbles[j];
        if (b2.popping) continue;
        const dx = b2.x - b.x;
        const dy = b2.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 12 && dist > 0.01) {
          const push = (12 - dist) * 0.015;
          b.x -= (dx / dist) * push;
          b.y -= (dy / dist) * push;
          b2.x += (dx / dist) * push;
          b2.y += (dy / dist) * push;
        }
      }

      // Update element position
      const el = document.getElementById(b.id);
      if (el) {
        el.style.left = b.x + '%';
        el.style.top = b.y + '%';
      }
    }
  }

  blastState.animId = requestAnimationFrame(blastGameLoop);
}

function shootBlastBubble(bubbleId, event) {
  if (!blastState.running || blastState.paused) return;

  const bubble = blastState.bubbles.find(b => b.id === bubbleId);
  if (!bubble || bubble.popping) return;

  blastState.totalShots++;
  const arena = document.getElementById('blast-arena');
  const turret = document.getElementById('blast-turret-wrap');
  const barrel = document.getElementById('blast-turret-barrel');
  const bubbleEl = document.getElementById(bubble.id);
  if (!arena || !turret || !bubbleEl) return;

  const arenaRect = arena.getBoundingClientRect();
  const turretRect = turret.getBoundingClientRect();
  const bubbleRect = bubbleEl.getBoundingClientRect();

  // Turret barrel muzzle point
  const turretOriginX = (turretRect.left + turretRect.width / 2) - arenaRect.left;
  const turretOriginY = turretRect.top - arenaRect.top + 45;

  // Bubble center coordinates
  const bubbleCenterX = (bubbleRect.left + bubbleRect.width / 2) - arenaRect.left;
  const bubbleCenterY = (bubbleRect.top + bubbleRect.height / 2) - arenaRect.top;

  // Calculate aiming angle
  const dx = bubbleCenterX - turretOriginX;
  const dy = bubbleCenterY - turretOriginY;
  const angleRad = Math.atan2(dy, dx);
  const angleDeg = angleRad * (180 / Math.PI) + 90; // +90 because barrel points up vertically
  const clampedDeg = Math.max(-80, Math.min(80, angleDeg));

  if (barrel) {
    barrel.style.setProperty('--current-rot', clampedDeg + 'deg');
    barrel.style.transform = `translateX(-50%) rotate(${clampedDeg}deg)`;
    barrel.classList.remove('cannon-kick');
    void barrel.offsetWidth;
    barrel.classList.add('cannon-kick');
  }

  // Muzzle flash burst
  const muzzleFlash = document.getElementById('blast-muzzle-flash');
  if (muzzleFlash) {
    muzzleFlash.classList.remove('flash-active');
    void muzzleFlash.offsetWidth;
    muzzleFlash.classList.add('flash-active');
  }

  turret.classList.add('turret-fire');
  setTimeout(() => turret.classList.remove('turret-fire'), 220);

  // Calculate muzzle tip position along the barrel direction for laser origin
  const tipAngleRad = (clampedDeg - 90) * (Math.PI / 180);
  const muzzleTipX = turretOriginX + Math.cos(tipAngleRad) * 62;
  const muzzleTipY = turretOriginY + Math.sin(tipAngleRad) * 62;

  // Play laser sound and draw beam
  playBlastSfx('laser');
  drawBlastLaserBeam(muzzleTipX, muzzleTipY, bubbleCenterX, bubbleCenterY);

  // Hit Evaluation
  const isMatch = blastState.targetItem && (bubble.romaji.toLowerCase() === blastState.targetItem.romaji.toLowerCase());

  if (isMatch) {
    // CORRECT POP
    bubble.popping = true;
    blastState.blastedCount++;
    blastState.combo++;
    if (blastState.combo > blastState.maxCombo) blastState.maxCombo = blastState.combo;

    const multiplier = 1 + (blastState.combo - 1) * 0.25;
    const gained = Math.round(100 * multiplier);
    blastState.score += gained;
    addScore(Math.floor(gained / 10)); // Persistent overall score

    playBlastSfx('pop');
    if (blastState.combo > 1) {
      setTimeout(() => playBlastSfx('combo'), 70);
    }
    // Suara bicara ditiadakan saat menembak (jangan pas nembak baru ngomong)

    spawnBlastPopParticles(bubbleCenterX, bubbleCenterY, bubble.theme);
    spawnBlastShockwave(bubbleCenterX, bubbleCenterY, bubble.theme);
    showBlastFloatingText(`+${gained}${blastState.combo > 1 ? ' (' + blastState.combo + 'x STREAK)' : ''}`, bubble.x, bubble.y, '#38BDF8');

    bubbleEl.classList.add('bubble-exploding');
    setTimeout(() => {
      bubbleEl.remove();
      blastState.bubbles = blastState.bubbles.filter(b => b.id !== bubble.id);
      spawnReplacementBubble();
      pickNextBlastTarget();
    }, 280);

    updateBlastHUD();
  } else {
    // WRONG BUBBLE DEFLECT
    playBlastSfx('wrong');
    blastState.combo = 0;
    if (blastState.timeLeft < 900) {
      blastState.timeLeft = Math.max(0, blastState.timeLeft - 2);
    }

    bubbleEl.classList.add('bubble-deflect');
    setTimeout(() => bubbleEl.classList.remove('bubble-deflect'), 400);

    showBlastFloatingText('Salah! -2s', bubble.x, bubble.y, '#EF4444');

    const timerPill = document.getElementById('blast-timer-pill');
    if (timerPill) {
      timerPill.classList.add('timer-penalty');
      setTimeout(() => timerPill.classList.remove('timer-penalty'), 400);
    }
    updateBlastHUD();
  }
}

function drawBlastLaserBeam(x1, y1, x2, y2) {
  const fxLayer = document.getElementById('blast-fx-layer');
  if (!fxLayer) return;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  const beam = document.createElement('div');
  beam.className = 'blast-laser-beam';
  beam.style.left = x1 + 'px';
  beam.style.top = y1 + 'px';
  beam.style.width = length + 'px';
  beam.style.transform = `rotate(${angle}deg)`;

  fxLayer.appendChild(beam);
  setTimeout(() => beam.remove(), 160);
}

function spawnBlastPopParticles(cx, cy, theme) {
  const fxLayer = document.getElementById('blast-fx-layer');
  if (!fxLayer) return;

  const colorMap = {
    cyan: '#3E6B89',
    indigo: '#4F5D75',
    violet: '#6D4C7D',
    emerald: '#437856',
    amber: '#C98A2C',
    rose: '#B33E2B',
  };
  const baseColor = colorMap[theme] || '#B33E2B';

  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'blast-pop-particle';
    const angle = (i / 14) * 2 * Math.PI + (Math.random() * 0.4);
    const dist = Math.random() * 48 + 32;
    const px = Math.cos(angle) * dist;
    const py = Math.sin(angle) * dist;

    p.style.left = cx + 'px';
    p.style.top = cy + 'px';
    p.style.setProperty('--dx', px + 'px');
    p.style.setProperty('--dy', py + 'px');
    p.style.background = baseColor;
    p.style.boxShadow = `0 2px 6px rgba(43, 33, 30, 0.25)`;

    fxLayer.appendChild(p);
    setTimeout(() => p.remove(), 420);
  }
}

function spawnBlastShockwave(cx, cy, theme) {
  const fxLayer = document.getElementById('blast-fx-layer');
  if (!fxLayer) return;

  const sw = document.createElement('div');
  sw.className = `blast-shockwave theme-${theme}`;
  sw.style.left = cx + 'px';
  sw.style.top = cy + 'px';

  fxLayer.appendChild(sw);
  setTimeout(() => sw.remove(), 420);
}

function showBlastFloatingText(text, xPercent, yPercent, color = '#FFFFFF') {
  const fxLayer = document.getElementById('blast-fx-layer');
  if (!fxLayer) return;

  const fl = document.createElement('div');
  fl.className = 'blast-floating-text';
  fl.textContent = text;
  fl.style.left = Math.max(10, Math.min(84, xPercent)) + '%';
  fl.style.top = Math.max(8, Math.min(60, yPercent)) + '%';
  fl.style.color = color;

  fxLayer.appendChild(fl);
  setTimeout(() => fl.remove(), 750);
}

function updateBlastHUD() {
  const timerText = document.getElementById('blast-timer-text');
  const scoreText = document.getElementById('blast-score-text');
  const comboPill = document.getElementById('blast-combo-pill');
  const comboText = document.getElementById('blast-combo-text');

  if (timerText) {
    timerText.textContent = blastState.timeLeft < 900 ? blastState.timeLeft + 's' : '∞';
  }
  if (scoreText) {
    scoreText.textContent = blastState.score;
  }
  if (comboText && comboPill) {
    if (blastState.combo > 1) {
      comboText.textContent = `${blastState.combo}x STREAK`;
      comboPill.classList.add('active');
    } else {
      comboText.textContent = `1x Streak`;
      comboPill.classList.remove('active');
    }
  }
}

function startBlastTimers() {
  clearInterval(blastState.timerInterval);
  if (blastState.duration >= 900) return; // endless mode

  blastState.timerInterval = setInterval(() => {
    if (!blastState.running || blastState.paused) return;

    blastState.timeLeft--;
    updateBlastHUD();

    const timerPill = document.getElementById('blast-timer-pill');
    if (timerPill) {
      timerPill.classList.toggle('timer-urgent', blastState.timeLeft <= 10);
    }

    if (blastState.timeLeft <= 0) {
      triggerBlastGameOver();
    }
  }, 1000);
}

function toggleBlastPause() {
  if (!blastState.running) return;
  blastState.paused = !blastState.paused;

  const pauseBtn = document.getElementById('blast-pause-btn');
  if (pauseBtn) {
    pauseBtn.innerHTML = blastState.paused
      ? '<svg viewBox="0 0 24 24" class="svg-icon-mini" id="blast-pause-icon"><polygon points="5 3 19 12 5 21 5 3"/></svg>'
      : '<svg viewBox="0 0 24 24" class="svg-icon-mini" id="blast-pause-icon"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
  }

  let pauseOverlay = document.getElementById('blast-pause-overlay');
  const arena = document.getElementById('blast-arena');
  if (blastState.paused && arena) {
    if (!pauseOverlay) {
      pauseOverlay = document.createElement('div');
      pauseOverlay.id = 'blast-pause-overlay';
      pauseOverlay.className = 'blast-pause-overlay';
      pauseOverlay.innerHTML = `
        <div class="blast-pause-card">
          <div class="blast-pause-title">Permainan Dijeda</div>
          <p class="blast-pause-sub">Klik lanjutkan untuk meneruskan tembakan aksara.</p>
          <button type="button" class="blast-pause-resume-btn" onclick="toggleBlastPause()">Lanjutkan Main</button>
        </div>
      `;
      arena.appendChild(pauseOverlay);
    }
    pauseOverlay.hidden = false;
  } else if (pauseOverlay) {
    pauseOverlay.hidden = true;
  }

  showToast(blastState.paused ? 'Game Dijeda' : 'Game Dilanjutkan', 'info');
}

function toggleBlastSound() {
  blastState.soundEnabled = !blastState.soundEnabled;
  const icon = document.getElementById('blast-sound-icon');
  if (icon) {
    icon.innerHTML = blastState.soundEnabled
      ? '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>'
      : '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" x2="17" y1="9" y2="15"/><line x1="17" x2="23" y1="9" y2="15"/>';
  }
  showToast(blastState.soundEnabled ? 'Suara Aktif' : 'Suara Dimatikan', 'info');
}

function triggerBlastGameOver() {
  stopBlastGame();
  playBlastSfx('gameover');

  const isNewRecord = blastState.score > blastState.highScore;
  if (isNewRecord) {
    blastState.highScore = blastState.score;
    saveBlastStats();
  }

  const accuracy = blastState.totalShots > 0
    ? Math.round((blastState.blastedCount / blastState.totalShots) * 100)
    : 100;

  const screen = document.getElementById('game-screen');
  if (!screen) return;

  screen.innerHTML = `
    <div class="blast-result-card">
      <div class="blast-result-crest ${isNewRecord ? 'gold-glow' : ''}">
        <svg viewBox="0 0 64 64" class="svg-crest-large">
          <circle cx="32" cy="32" r="28" fill="#2B211E" stroke="${isNewRecord ? '#C98A2C' : '#B33E2B'}" stroke-width="3"/>
          <polygon points="32 14 36.5 24.5 48 25.5 39.5 33 42 44.5 32 38.5 22 44.5 24.5 33 16 25.5 27.5 24.5 32 14" fill="${isNewRecord ? '#C98A2C' : '#FAF6F0'}"/>
        </svg>
      </div>

      <div class="blast-result-header">
        ${isNewRecord ? '<div class="new-record-pill">REKOR TERTINGGI BARU</div>' : ''}
        <h2>Sesi Kana Blast Selesai</h2>
        <p>Akurasi dan kecepatan membaca aksara teruji dengan baik.</p>
      </div>

      <div class="blast-score-banner">
        <span class="score-banner-label">SKOR TOTAL AKHIR</span>
        <span class="score-banner-num">${blastState.score}</span>
        <span class="score-banner-sub">Skor Refleks Arcade</span>
      </div>

      <div class="blast-stats-grid">
        <div class="blast-stat-item">
          <span class="stat-num">${blastState.blastedCount}</span>
          <span class="stat-lbl">Bubble Hancur</span>
        </div>
        <div class="blast-stat-item">
          <span class="stat-num">${accuracy}%</span>
          <span class="stat-lbl">Akurasi Tembak</span>
        </div>
        <div class="blast-stat-item">
          <span class="stat-num">${blastState.maxCombo}x</span>
          <span class="stat-lbl">Max Combo</span>
        </div>
        <div class="blast-stat-item">
          <span class="stat-num">${blastState.highScore}</span>
          <span class="stat-lbl">Skor Tertinggi</span>
        </div>
      </div>

      <div class="blast-result-actions">
        <button class="blast-result-btn primary-btn" onclick="initBlastBattle()">
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
          <span>Main Lagi</span>
        </button>
        <button class="blast-result-btn secondary-btn" onclick="renderBlastLobby()">
          <svg viewBox="0 0 24 24" class="svg-icon-mini"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          <span>Ganti Mode / Waktu</span>
        </button>
        <button class="blast-result-btn outline-btn" onclick="showGameMenu()">
          <span>Menu Mini Games</span>
        </button>
      </div>
    </div>
  `;
}

function stopBlastGame() {
  blastState.running = false;
  if (blastState.animId) cancelAnimationFrame(blastState.animId);
  if (blastState.timerInterval) clearInterval(blastState.timerInterval);
  unlockGameViewport();
}

// ===== UTILITIES =====
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let toastTimer = null;
function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = 'toast ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2400);
}

// ====================================================
// MONSTER ATTACK / KANA DEFENSE ENGINE
// ====================================================

// Synthesizer Web Audio API (uses global getAudioContext)
function playSfx(type) {
  if (!msState.soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === 'slash') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.15);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'hit') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(60, now + 0.12);
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } else if (type === 'explosion') {
      const bufferSize = Math.floor(ctx.sampleRate * 0.18);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(700, now);
      filter.frequency.exponentialRampToValueAtTime(50, now + 0.18);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.35, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    } else if (type === 'combo') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const step = Math.min(msState.combo, 12);
      const freq = 440 * Math.pow(1.05946, step);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.35, now + 0.15);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'hurt') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(45, now + 0.3);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'wave') {
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.2, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.08 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.2);
      });
    }
  } catch (e) {}
}

// Monster Slayer State
let msState = {
  running: false,
  paused: false,
  mode: 'hiragana', // 'hiragana' | 'katakana' | 'mix' | 'words'
  speedMode: 'normal',
  soundEnabled: true,
  hintEnabled: true,
  lives: 3,
  score: 0,
  combo: 0,
  maxCombo: 0,
  kills: 0,
  wave: 1,
  monstersSpawnedInWave: 0,
  monstersTargetInWave: 8,
  monsters: [],
  activeTarget: null,
  lastFrameTime: 0,
  animId: null,
  spawnTimeout: null,
  highScore: 0,
  totalKills: 0,
  recordMaxCombo: 0,
};

function loadMonsterStats() {
  try {
    const saved = JSON.parse(localStorage.getItem('msStats') || '{}');
    msState.highScore = saved.highScore || 0;
    msState.totalKills = saved.totalKills || 0;
    msState.recordMaxCombo = saved.recordMaxCombo || 0;
  } catch (e) {}
}

function saveMonsterStats() {
  try {
    localStorage.setItem('msStats', JSON.stringify({
      highScore: msState.highScore,
      totalKills: msState.totalKills,
      recordMaxCombo: msState.recordMaxCombo,
    }));
  } catch (e) {}
}

function initMonsterLobby() {
  loadMonsterStats();
  updateMonsterLobbyStats();
  document.getElementById('ms-lobby').classList.remove('hidden');
  document.getElementById('ms-battle').classList.add('hidden');
  document.getElementById('ms-gameover-modal').classList.add('hidden');
}

function updateMonsterLobbyStats() {
  const hs = document.getElementById('ms-high-score');
  const tk = document.getElementById('ms-total-kills');
  const mc = document.getElementById('ms-max-combo');
  if (hs) hs.textContent = msState.highScore;
  if (tk) tk.textContent = msState.totalKills;
  if (mc) mc.textContent = msState.recordMaxCombo + 'x';
}

function toggleMonsterSound() {
  msState.soundEnabled = !msState.soundEnabled;
  const txt = document.getElementById('ms-sound-text');
  const icon = document.getElementById('ms-sound-icon');
  if (txt) txt.textContent = msState.soundEnabled ? 'Suara: ON' : 'Suara: OFF';
  if (icon) {
    icon.innerHTML = msState.soundEnabled
      ? '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>'
      : '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" x2="17" y1="9" y2="15"/><line x1="17" x2="23" y1="9" y2="15"/>';
  }
  showToast(msState.soundEnabled ? 'Efek Suara Aktif' : 'Efek Suara Dimatikan', 'info');
}

function toggleMonsterHint() {
  msState.hintEnabled = !msState.hintEnabled;
  const txt = document.getElementById('ms-hint-text');
  if (txt) txt.textContent = msState.hintEnabled ? 'Hint: ON' : 'Hint: OFF';
  document.querySelectorAll('.monster-hint').forEach(el => {
    el.style.display = msState.hintEnabled ? 'block' : 'none';
  });
  showToast(msState.hintEnabled ? 'Petunjuk Romaji Aktif' : 'Petunjuk Romaji Dinonaktifkan', 'info');
}

function setMonsterMode(mode) {
  msState.mode = mode;
  document.querySelectorAll('#ms-lobby [data-mode]').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-mode') === mode);
  });
}

function setMonsterSpeed(speed) {
  msState.speedMode = speed;
  document.querySelectorAll('#ms-lobby [data-speed]').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-speed') === speed);
  });
  const speedRadio = document.getElementById('ms-speed-radio');
  if (speedRadio && speedRadio.value !== speed) {
    speedRadio.value = speed;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const speedRadio = document.getElementById('ms-speed-radio');
  if (speedRadio) {
    speedRadio.addEventListener('change', (e) => {
      setMonsterSpeed(e.target.value);
    });
  }
});

// SVGs for Monsters
const MONSTER_SVGS = {
  slime: `
    <svg class="monster-svg slime-svg" viewBox="0 0 64 64" width="52" height="52">
      <path d="M12 44C10 32 18 20 32 18C46 20 54 32 52 44C50 54 44 58 32 58C20 58 14 54 12 44Z" fill="#10B981"/>
      <ellipse cx="24" cy="36" rx="4" ry="5" fill="#064E3B"/>
      <ellipse cx="40" cy="36" rx="4" ry="5" fill="#064E3B"/>
      <circle cx="23" cy="34" r="1.5" fill="#FFF"/>
      <circle cx="39" cy="34" r="1.5" fill="#FFF"/>
      <path d="M28 44Q32 48 36 44" stroke="#064E3B" stroke-width="2" stroke-linecap="round" fill="none"/>
    </svg>
  `,
  ghost: `
    <svg class="monster-svg ghost-svg" viewBox="0 0 64 64" width="52" height="52">
      <path d="M32 12C20 12 16 24 16 38C16 50 20 56 24 50C28 44 30 52 34 50C38 48 40 54 44 50C48 46 48 40 48 38C48 24 44 12 32 12Z" fill="#8B5CF6"/>
      <circle cx="26" cy="30" r="4" fill="#1E1B4B"/>
      <circle cx="38" cy="30" r="4" fill="#1E1B4B"/>
      <circle cx="25" cy="29" r="1.5" fill="#A78BFA"/>
      <circle cx="37" cy="29" r="1.5" fill="#A78BFA"/>
      <ellipse cx="32" cy="40" rx="3" ry="4" fill="#1E1B4B"/>
    </svg>
  `,
  oni: `
    <svg class="monster-svg oni-svg" viewBox="0 0 64 64" width="54" height="54">
      <path d="M18 16L12 8C14 16 18 20 22 22" fill="#EAB308"/>
      <path d="M46 16L52 8C50 16 46 20 42 22" fill="#EAB308"/>
      <rect x="14" y="20" width="36" height="34" rx="14" fill="#EF4444"/>
      <circle cx="24" cy="34" r="5" fill="#FEF08A"/>
      <circle cx="40" cy="34" r="5" fill="#FEF08A"/>
      <circle cx="24" cy="34" r="2.5" fill="#7F1D1D"/>
      <circle cx="40" cy="34" r="2.5" fill="#7F1D1D"/>
      <path d="M22 46H42" stroke="#450A0A" stroke-width="2.5" stroke-linecap="round"/>
      <polygon points="26,46 28,42 30,46" fill="#FFF"/>
      <polygon points="34,46 36,42 38,46" fill="#FFF"/>
    </svg>
  `,
  kitsune: `
    <svg class="monster-svg kitsune-svg" viewBox="0 0 64 64" width="54" height="54">
      <path d="M12 26L18 8L30 22" fill="#F97316"/>
      <path d="M52 26L46 8L34 22" fill="#F97316"/>
      <path d="M16 26C16 38 24 54 32 58C40 54 48 38 48 26C48 22 44 20 32 20C20 20 16 22 16 26Z" fill="#FFF"/>
      <path d="M20 34Q26 38 28 34" stroke="#DC2626" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M44 34Q38 38 36 34" stroke="#DC2626" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="32" cy="46" r="3" fill="#1F2937"/>
    </svg>
  `,
  dragon: `
    <svg class="monster-svg dragon-svg" viewBox="0 0 64 64" width="60" height="60">
      <path d="M14 18L6 10M50 18L58 10" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <path d="M20 20C12 28 14 44 32 54C50 44 52 28 44 20C38 14 26 14 20 20Z" fill="#2563EB"/>
      <circle cx="25" cy="31" r="3" fill="#FEF08A"/>
      <circle cx="39" cy="31" r="3" fill="#FEF08A"/>
      <circle cx="25" cy="31" r="1.5" fill="#1E3A8A"/>
      <circle cx="39" cy="31" r="1.5" fill="#1E3A8A"/>
      <path d="M26 42Q32 46 38 42" stroke="#FFF" stroke-width="2" stroke-linecap="round" fill="none"/>
    </svg>
  `,
};

const MONSTER_PROFILES = [
  { type: 'slime', name: 'Slime', pts: 50 },
  { type: 'ghost', name: 'Obake', pts: 75 },
  { type: 'oni', name: 'Oni', pts: 100 },
  { type: 'kitsune', name: 'Kitsune', pts: 80 },
  { type: 'dragon', name: 'Ryu Boss', pts: 250 },
];

function getRandomKanaItem() {
  if (typeof GameConfigManager !== 'undefined') {
    const qList = GameConfigManager.getQuestions('sky-defense', msState.mode);
    if (qList && qList.length > 0) {
      const item = qList[Math.floor(Math.random() * qList.length)];
      return { char: item.char, romaji: item.romaji, type: item.mode || msState.mode };
    }
  }
  if (msState.mode === 'hiragana') return HIRAGANA[Math.floor(Math.random() * HIRAGANA.length)];
  if (msState.mode === 'katakana') return KATAKANA[Math.floor(Math.random() * KATAKANA.length)];
  if (msState.mode === 'kanji-n5' || msState.mode.includes('kanji')) {
    if (typeof GameConfigManager !== 'undefined') {
      const q = GameConfigManager.getQuestions('sky-defense', msState.mode);
      if (q && q.length > 0) return q[Math.floor(Math.random() * q.length)];
    }
    const kanjiList = (typeof PRESET_KANJI_N5 !== 'undefined' && PRESET_KANJI_N5.length > 0)
      ? PRESET_KANJI_N5
      : [
          { char: '日', romaji: 'hi' },
          { char: '月', romaji: 'tsuki' },
          { char: '木', romaji: 'ki' },
          { char: '山', romaji: 'yama' },
          { char: '川', romaji: 'kawa' },
          { char: '火', romaji: 'hi' },
          { char: '水', romaji: 'mizu' },
          { char: '人', romaji: 'hito' },
          { char: '本', romaji: 'hon' },
          { char: '車', romaji: 'kuruma' }
        ];
    return kanjiList[Math.floor(Math.random() * kanjiList.length)];
  }
  if (msState.mode === 'mix') {
    const pool = [...HIRAGANA, ...KATAKANA];
    return pool[Math.floor(Math.random() * pool.length)];
  }
  if (msState.mode === 'words') {
    const wordList = [
      { char: 'ねこ', romaji: 'neko' },
      { char: 'いぬ', romaji: 'inu' },
      { char: 'あめ', romaji: 'ame' },
      { char: 'みず', romaji: 'mizu' },
      { char: 'やま', romaji: 'yama' },
      { char: 'すし', romaji: 'sushi' },
      { char: 'ほん', romaji: 'hon' },
      { char: 'はな', romaji: 'hana' },
      { char: 'そら', romaji: 'sora' },
      { char: 'ゆき', romaji: 'yuki' },
      { char: 'つき', romaji: 'tsuki' },
      { char: 'とり', romaji: 'tori' },
    ];
    return wordList[Math.floor(Math.random() * wordList.length)];
  }
  return HIRAGANA[0];
}

function startMonsterGame() {
  getAudioContext();
  lockGameViewport('samurai');
  stopMonsterLoop(); // Clear any existing animation frames and timeouts to prevent stacking
  msState.running = true;
  msState.paused = false;
  msState.barrierInvulnerable = false;
  msState.lives = 3;
  msState.score = 0;
  msState.combo = 0;
  msState.maxCombo = 0;
  msState.kills = 0;
  msState.wave = 1;
  msState.monstersSpawnedInWave = 0;
  msState.monstersTargetInWave = 8;
  msState.monsters = [];
  msState.activeTarget = null;

  document.getElementById('ms-lobby').classList.add('hidden');
  document.getElementById('ms-battle').classList.remove('hidden');
  document.getElementById('ms-gameover-modal').classList.add('hidden');
  document.getElementById('ms-monsters-track').innerHTML = '';
  document.getElementById('ms-fx-layer').innerHTML = '';

  updateMonsterHUD();
  clearMonsterInput();

  const inp = document.getElementById('ms-input');
  if (inp) {
    try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); }
    inp.addEventListener('focus', () => {
      window.scrollTo(0, 0);
      document.body.scrollTop = 0;
      document.documentElement.scrollTop = 0;
    });
    inp.oninput = (e) => handleMonsterInput(e.target.value);
    inp.onkeydown = (e) => {
      if (e.key === 'Backspace') {
        handleMonsterBackspace();
      }
    };
  }

  // Klik atau sentuh arena untuk selalu fokus ke input tanpa scroll layar
  const arena = document.getElementById('ms-arena');
  if (arena) {
    arena.style.touchAction = 'none';
    arena.addEventListener('touchmove', (e) => {
      e.preventDefault();
    }, { passive: false });
    arena.onclick = () => {
      const inputEl = document.getElementById('ms-input');
      if (inputEl) {
        try { inputEl.focus({ preventScroll: true }); } catch (e) { inputEl.focus(); }
      }
    };
  }

  showWaveBanner(1);
  msState.lastFrameTime = performance.now();
  msState.animId = requestAnimationFrame(monsterGameLoop);

  setTimeout(scheduleNextMonsterSpawn, 1800);
}

// Global listener agar ketikan keyboard fisik langsung masuk ke game
document.addEventListener('keydown', (e) => {
  const battle = document.getElementById('ms-battle');
  if (battle && !battle.classList.contains('hidden') && typeof msState !== 'undefined' && msState.running && !msState.paused) {
    const inp = document.getElementById('ms-input');

    // Cegah tombol Backspace menavigasi riwayat browser (penyebab utama game tertutup!)
    if (e.key === 'Backspace') {
      e.preventDefault();
      if (inp) {
        if (document.activeElement !== inp) inp.focus();
        inp.value = inp.value.slice(0, -1);
        handleMonsterBackspace();
      }
      return;
    }

    // Cegah tombol Spasi atau Enter memicu tombol lain di background
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      return;
    }

    if (inp && document.activeElement !== inp) {
      if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
        inp.focus();
      }
    }
  }
});

function stopMonsterLoop() {
  msState.running = false;
  if (msState.animId) cancelAnimationFrame(msState.animId);
  if (msState.spawnTimeout) clearTimeout(msState.spawnTimeout);
}

function toggleMonsterPause(forcePause) {
  if (!msState.running) return;
  msState.paused = forcePause !== undefined ? forcePause : !msState.paused;
  const icon = document.getElementById('ms-pause-icon');
  if (icon) {
    icon.innerHTML = msState.paused
      ? '<polygon points="5 3 19 12 5 21 5 3"/>'
      : '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>';
  }

  if (!msState.paused) {
    msState.lastFrameTime = performance.now();
    msState.animId = requestAnimationFrame(monsterGameLoop);
    scheduleNextMonsterSpawn();
  }
}

function updateMonsterHUD() {
  const livesWrap = document.getElementById('ms-lives');
  if (livesWrap) {
    let heartsHtml = '';
    for (let i = 0; i < 3; i++) {
      const active = i < msState.lives;
      heartsHtml += `
        <svg viewBox="0 0 24 24" class="svg-heart ${active ? 'active' : 'broken'}">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
                fill="${active ? '#EF4444' : '#334155'}"
                stroke="${active ? '#DC2626' : '#1E293B'}" stroke-width="1.5"/>
        </svg>
      `;
    }
    livesWrap.innerHTML = heartsHtml;
  }

  const waveEl = document.getElementById('ms-wave-display');
  const scoreEl = document.getElementById('ms-score-display');
  const comboEl = document.getElementById('ms-combo-display');

  if (waveEl) waveEl.textContent = msState.wave;
  if (scoreEl) scoreEl.textContent = msState.score;
  if (comboEl) {
    comboEl.textContent = msState.combo + 'x';
    comboEl.classList.toggle('combo-high', msState.combo >= 5);
  }
}

function showWaveBanner(w) {
  const banner = document.getElementById('ms-wave-banner');
  const txt = document.getElementById('ms-wave-text');
  if (!banner || !txt) return;
  txt.textContent = 'WAVE ' + w;
  banner.classList.remove('hidden');
  playSfx('wave');
  setTimeout(() => {
    banner.classList.add('hidden');
  }, 1600);
}

function spawnMonster() {
  if (!msState.running || msState.paused) return;

  // 5 vertical lanes across the sky (X positions in %)
  const lanes = [15, 32, 50, 68, 85];

  // Prevent monsters from spawning on top of each other in the same lane or adjacent lanes:
  // Cek jalur mana saja yang sedang ada monster di area atas (progress < 28%)
  const busyLanes = new Set();
  msState.monsters.filter(m => !m.dead).forEach(m => {
    if (m.progress < 28) {
      busyLanes.add(m.xPercent);
    }
    // Jika ada monster di area sangat atas (progress < 22%), hindari spawn di jalur bersebelahan
    if (m.progress < 22) {
      lanes.forEach(l => {
        if (Math.abs(l - m.xPercent) < 22) {
          busyLanes.add(l);
        }
      });
    }
  });

  const availableLanes = lanes.filter(l => !busyLanes.has(l));
  if (availableLanes.length === 0) {
    // Jika semua jalur terdekat sedang penuh di area atas, tunda spawn sedikit agar tidak bertumpukan
    setTimeout(spawnMonster, 500);
    return;
  }

  const xPercent = availableLanes[Math.floor(Math.random() * availableLanes.length)];

  // Try to pick a kana character that is not already currently on screen
  const activeChars = new Set(msState.monsters.filter(m => !m.dead).map(m => m.char));
  let item = getRandomKanaItem();
  let tries = 0;
  while (activeChars.has(item.char) && tries < 10) {
    item = getRandomKanaItem();
    tries++;
  }

  const isBoss = (msState.monstersSpawnedInWave === msState.monstersTargetInWave - 1);
  const profile = isBoss
    ? MONSTER_PROFILES.find(p => p.type === 'dragon')
    : MONSTER_PROFILES[Math.floor(Math.random() * (MONSTER_PROFILES.length - 1))];

  // Base falling speed factor
  let speedFactor = 0.048 + (msState.wave * 0.0075);
  if (msState.speedMode === 'slow') speedFactor *= 0.7;
  if (msState.speedMode === 'fast') speedFactor *= 1.35;
  if (profile.type === 'ghost') speedFactor *= 1.15;
  if (profile.type === 'oni') speedFactor *= 0.85;

  const monsterId = 'mob-' + Date.now() + '-' + Math.floor(Math.random() * 1000);

  const monster = {
    id: monsterId,
    char: item.char,
    romaji: item.romaji.toLowerCase(),
    matchedLen: 0,
    progress: 0, // 0 = sky at top, 78+ = defense gate at bottom
    xPercent: xPercent,
    speed: speedFactor,
    type: profile.type,
    pts: profile.pts,
    isBoss: isBoss,
    dead: false,
  };

  msState.monsters.push(monster);
  msState.monstersSpawnedInWave++;
  renderMonsterElement(monster);
}

function renderMonsterElement(m) {
  const trackContainer = document.getElementById('ms-monsters-track');
  if (!trackContainer) return;

  const el = document.createElement('div');
  el.className = `ms-monster ms-monster-${m.type} ${m.isBoss ? 'ms-boss' : ''}`;
  el.id = m.id;
  el.style.left = m.xPercent + '%';
  el.style.top = '0%';

  // Pure Kana Badge: NO ROMAJI SHOWN. Pure memorization test!
  el.innerHTML = `
    <div class="monster-badge">
      <span class="monster-kana">${m.char}</span>
    </div>
    <div class="monster-avatar">
      ${MONSTER_SVGS[m.type] || MONSTER_SVGS.slime}
    </div>
    <div class="monster-shadow"></div>
  `;

  el.onclick = () => {
    msState.activeTarget = m;
    highlightTargetMonster();
    const inp = document.getElementById('ms-input');
    if (inp) inp.focus();
  };

  trackContainer.appendChild(el);
}

function scheduleNextMonsterSpawn() {
  if (!msState.running || msState.paused) return;

  if (msState.monstersSpawnedInWave < msState.monstersTargetInWave) {
    let delay = Math.max(1600 - msState.wave * 110, 800);
    if (msState.speedMode === 'slow') delay *= 1.3;
    if (msState.speedMode === 'fast') delay *= 0.75;

    msState.spawnTimeout = setTimeout(() => {
      spawnMonster();
      scheduleNextMonsterSpawn();
    }, delay);
  }
}

function monsterGameLoop(now) {
  if (!msState.running) return;

  if (!msState.paused) {
    // Clamp delta-time agar saat tab browser tidak aktif/lag, monster tidak loncat langsung ke gerbang
    const rawDt = (now - msState.lastFrameTime) / 1000;
    const dt = Math.min(Math.max(rawDt, 0), 0.045);
    msState.lastFrameTime = now;

    const breachedList = [];

    for (let i = 0; i < msState.monsters.length; i++) {
      const m = msState.monsters[i];
      if (!m || m.dead) continue;

      // Drop down vertically from top (0%) towards the gate (78%)
      m.progress += m.speed * dt * 100;

      // Algoritma anti-tabrakan 2D (mencegah monster & badge teks bertumpuk atau menutupi satu sama lain)
      for (let j = i + 1; j < msState.monsters.length; j++) {
        const m2 = msState.monsters[j];
        if (!m2 || m2.dead) continue;

        const dx = Math.abs(m.xPercent - m2.xPercent);
        const dy = Math.abs(m.progress - m2.progress);

        // Jalur sama (dx < 6): jaga jarak vertikal minimal 18%
        if (dx < 6 && dy < 18) {
          if (m.progress < m2.progress) {
            m.progress = Math.max(0, m2.progress - 18);
          } else {
            m2.progress = Math.max(0, m.progress - 18);
          }
        }
        // Jalur bersebelahan (dx < 22): jaga stagger vertikal minimal 14% agar badge teks tidak saling menimpa
        else if (dx < 22 && dy < 14) {
          if (m.progress < m2.progress) {
            m.progress = Math.max(0, m2.progress - 14);
          } else {
            m2.progress = Math.max(0, m.progress - 14);
          }
        }
      }

      const el = document.getElementById(m.id);
      if (el) {
        el.style.top = m.progress + '%';
        el.style.zIndex = Math.floor(m.progress) + 15;
        if (m.progress > 58) {
          el.classList.add('danger-zone');
        }
      }

      // Reached bottom defense gate
      if (m.progress >= 78) {
        breachedList.push(m);
      }
    }

    // Proses monster yang mencapai gerbang secara aman tanpa merusak indeks loop
    for (const b of breachedList) {
      if (msState.running) {
        monsterBreachedDefense(b);
      }
    }

    if (!msState.running) return; // Jika game over dipicu, hentikan loop sekarang

    if (msState.monsters.length === 0 && msState.monstersSpawnedInWave >= msState.monstersTargetInWave) {
      waveCompleted();
    }
  } else {
    msState.lastFrameTime = now;
  }

  if (msState.running) {
    msState.animId = requestAnimationFrame(monsterGameLoop);
  }
}

function monsterBreachedDefense(m) {
  if (m.dead) return;
  m.dead = true;
  msState.monsters = msState.monsters.filter(mob => mob.id !== m.id);

  const el = document.getElementById(m.id);
  if (el) el.remove();

  if (msState.activeTarget && msState.activeTarget.id === m.id) {
    msState.activeTarget = null;
    clearMonsterInput();
  }

  // Grace period perisai (1.2 detik): Jika 2 monster tiba bersamaan, tidak langsung membuang 2 nyawa sekaligus
  if (!msState.barrierInvulnerable) {
    msState.lives--;
    msState.combo = 0;
    updateMonsterHUD();
    playSfx('hurt');

    msState.barrierInvulnerable = true;
    const barrier = document.querySelector('.ms-defense-barrier-bottom');
    if (barrier) barrier.classList.add('barrier-damage-flash');
    setTimeout(() => {
      msState.barrierInvulnerable = false;
      if (barrier) barrier.classList.remove('barrier-damage-flash');
    }, 1200);

    const arena = document.getElementById('ms-arena');
    if (arena) {
      arena.classList.add('arena-shake');
      setTimeout(() => arena.classList.remove('arena-shake'), 400);
    }

    showFloatingText('Gerbang Ditembus! -1 Nyawa', m.xPercent, 76, '#EF4444');
  } else {
    showFloatingText('Perisai Bertahan!', m.xPercent, 76, '#F59E0B');
  }

  if (msState.lives <= 0) {
    triggerGameOver();
  }
}

function waveCompleted() {
  msState.wave++;
  msState.monstersSpawnedInWave = 0;
  msState.monstersTargetInWave = 8 + msState.wave * 2;
  const waveBonus = msState.wave * 100;
  msState.score += waveBonus;
  addScore(Math.floor(waveBonus / 10));
  updateMonsterHUD();

  showWaveBanner(msState.wave);
  showFloatingText('Wave Cleared! +' + waveBonus, 50, 40, '#F59E0B');

  setTimeout(scheduleNextMonsterSpawn, 2000);
}

function handleMonsterInput(typed) {
  typed = typed.toLowerCase().trim();
  if (!typed) {
    resetMonsterInputHighlight();
    return;
  }

  // Find candidate closest to the bottom defense gate
  if (!msState.activeTarget || msState.activeTarget.dead) {
    const sorted = [...msState.monsters].filter(m => !m.dead).sort((a, b) => b.progress - a.progress);
    const candidate = sorted.find(m => m.romaji.startsWith(typed));
    if (candidate) {
      msState.activeTarget = candidate;
    }
  }

  if (msState.activeTarget) {
    const target = msState.activeTarget;
    if (target.romaji.startsWith(typed)) {
      target.matchedLen = typed.length;
      updateMonsterBadgeHighlight(target);

      if (typed === target.romaji) {
        killMonster(target);
      } else {
        playSfx('hit');
      }
    } else {
      msState.combo = 0;
      updateMonsterHUD();
      const inp = document.getElementById('ms-input');
      if (inp) {
        inp.classList.add('input-wrong');
        setTimeout(() => inp.classList.remove('input-wrong'), 300);
      }
    }
  }
}

function handleMonsterBackspace() {
  const inp = document.getElementById('ms-input');
  if (!inp) return;
  const val = inp.value.toLowerCase().trim();
  if (msState.activeTarget) {
    msState.activeTarget.matchedLen = val.length;
    updateMonsterBadgeHighlight(msState.activeTarget);
    if (val.length === 0) {
      msState.activeTarget = null;
      highlightTargetMonster();
    }
  }
}

function pressVirtualKey(key) {
  const inp = document.getElementById('ms-input');
  if (!inp) return;
  if (key === 'BACK') {
    inp.value = inp.value.slice(0, -1);
    handleMonsterBackspace();
  } else {
    inp.value += key.toLowerCase();
    handleMonsterInput(inp.value);
  }
  inp.focus();
}

function clearMonsterInput() {
  const inp = document.getElementById('ms-input');
  if (inp) inp.value = '';
  if (msState.activeTarget) {
    msState.activeTarget.matchedLen = 0;
    updateMonsterBadgeHighlight(msState.activeTarget);
    msState.activeTarget = null;
  }
  highlightTargetMonster();
}

function resetMonsterInputHighlight() {
  if (msState.activeTarget) {
    msState.activeTarget.matchedLen = 0;
    updateMonsterBadgeHighlight(msState.activeTarget);
    msState.activeTarget = null;
    highlightTargetMonster();
  }
}

function updateMonsterBadgeHighlight(target) {
  highlightTargetMonster();
}

function highlightTargetMonster() {
  document.querySelectorAll('.ms-monster').forEach(el => {
    el.classList.remove('target-locked');
  });
  if (msState.activeTarget) {
    const activeEl = document.getElementById(msState.activeTarget.id);
    if (activeEl) activeEl.classList.add('target-locked');
  }
}

function killMonster(target) {
  target.dead = true;
  playSfx('slash');
  setTimeout(() => playSfx('explosion'), 50);

  msState.combo++;
  if (msState.combo > msState.maxCombo) msState.maxCombo = msState.combo;
  if (msState.combo > msState.recordMaxCombo) msState.recordMaxCombo = msState.combo;
  msState.kills++;
  msState.totalKills++;

  const comboMultiplier = 1 + (msState.combo - 1) * 0.25;
  const gainedScore = Math.round(target.pts * comboMultiplier);
  msState.score += gainedScore;
  addScore(Math.floor(gainedScore / 5));
  saveMonsterStats();

  updateMonsterHUD();
  playSfx('combo');

  // Hero dashes to target's lane at the bottom and strikes upward!
  const player = document.getElementById('ms-player');
  if (player) {
    player.style.left = target.xPercent + '%';
    player.classList.add('hero-attack');
    setTimeout(() => player.classList.remove('hero-attack'), 280);
  }

  triggerSlashFx(target);
  showFloatingText(`+${gainedScore}${msState.combo > 1 ? ' x' + msState.combo : ''}`, target.xPercent, target.progress, '#F59E0B');

  const el = document.getElementById(target.id);
  if (el) {
    el.classList.add('monster-destroyed');
    setTimeout(() => el.remove(), 350);
  }

  msState.monsters = msState.monsters.filter(m => m.id !== target.id);
  msState.activeTarget = null;
  clearMonsterInput();
}

function triggerSlashFx(target) {
  const fxLayer = document.getElementById('ms-fx-layer');
  if (!fxLayer) return;

  const slash = document.createElement('div');
  slash.className = 'slash-beam';
  slash.style.left = target.xPercent + '%';
  slash.style.top = target.progress + '%';
  const deg = (Math.random() * 80 - 40);
  slash.style.transform = `translate(-50%, -50%) rotate(${deg}deg)`;

  fxLayer.appendChild(slash);
  setTimeout(() => slash.remove(), 400);
}

function showFloatingText(text, xPercent, yPercent, color = '#FFF') {
  const fxLayer = document.getElementById('ms-fx-layer');
  if (!fxLayer) return;

  const fl = document.createElement('div');
  fl.className = 'ms-floating-text';
  fl.textContent = text;
  fl.style.left = Math.max(10, Math.min(88, xPercent)) + '%';
  fl.style.top = Math.max(10, Math.min(80, yPercent)) + '%';
  fl.style.color = color;

  fxLayer.appendChild(fl);
  setTimeout(() => fl.remove(), 800);
}

function triggerGameOver() {
  stopMonsterLoop();
  if (msState.score > msState.highScore) {
    msState.highScore = msState.score;
  }
  saveMonsterStats();

  const fs = document.getElementById('ms-final-score');
  const fw = document.getElementById('ms-final-wave');
  const fk = document.getElementById('ms-final-kills');
  const fc = document.getElementById('ms-final-combo');

  if (fs) fs.textContent = msState.score;
  if (fw) fw.textContent = msState.wave;
  if (fk) fk.textContent = msState.kills;
  if (fc) fc.textContent = msState.maxCombo + 'x';

  const modal = document.getElementById('ms-gameover-modal');
  if (modal) modal.classList.remove('hidden');
}

function restartMonsterGame() {
  document.getElementById('ms-gameover-modal').classList.add('hidden');
  startMonsterGame();
}

async function exitMonsterGame() {
  if (msState.running && !msState.paused) {
    toggleMonsterPause(true);
    const confirmed = await showCustomConfirm({
      title: 'Keluar Permainan',
      message: 'Pertarungan sedang berlangsung. Yakin ingin keluar ke menu mini games?',
      confirmText: 'Keluar',
      cancelText: 'Lanjut Main',
      isDanger: false
    });
    if (!confirmed) {
      toggleMonsterPause(false);
      return;
    }
  }
  stopMonsterLoop();
  unlockGameViewport();
  msState.monsters = [];
  const track = document.getElementById('ms-monsters-track');
  if (track) track.innerHTML = '';
  document.getElementById('ms-gameover-modal').classList.add('hidden');
  initMonsterLobby();
  showPage('games', false, { skipLoading: true });
}

// ===== HERO KANA CARDS (STATIC & AUDIO ON CLICK, NO DRAG / NO FLOAT) =====
function initFloatingCards() {
  const container = document.getElementById('hero-floating-cards');
  if (!container) return;

  const cards = container.querySelectorAll('.float-card');
  cards.forEach(card => {
    // Reset dan pastikan posisi selalu statis sesuai CSS grid/layout
    card.style.left = '';
    card.style.top = '';
    card.style.bottom = '';
    card.style.right = '';
    card.style.transform = '';
    card.style.transition = '';
    card.style.touchAction = 'auto';

    card.setAttribute('draggable', 'false');
    card.addEventListener('dragstart', (e) => e.preventDefault());

    // Cukup klik untuk audio pelafalan huruf Jepang tanpa drag
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      card.classList.remove('card-bounce');
      void card.offsetWidth;
      card.classList.add('card-bounce');
      setTimeout(() => {
        card.classList.remove('card-bounce');
      }, 500);

      const kana = card.getAttribute('data-kana') || card.querySelector('.card-jp')?.textContent?.trim();
      if (kana) {
        try {
          speakJapanese(kana);
        } catch (_) {}
      }
    });
  });
}

// ===== 3D FLIP DAILY WORD ENGINE (KATA & HURUF HARI INI) =====
const DAILY_WORDS_DATA = [
  {
    kanji: '乾杯',
    kana: 'かんぱい',
    romaji: 'kanpai',
    speech: 'かんぱい',
    category: 'Percakapan Sehari-hari',
    meaning: 'Bersulang! (Cheers!)',
    exampleJp: 'みんなで 乾杯しましょう！',
    exampleRomaji: 'Minna de kanpai shimashou!',
    exampleId: '"Mari kita bersulang bersama-sama!"'
  },
  {
    kanji: '桜',
    kana: 'さくら',
    romaji: 'sakura',
    speech: 'さくら',
    category: 'Alam & Budaya Jepang',
    meaning: 'Bunga Sakura (Cherry Blossom)',
    exampleJp: '春に 桜が 綺麗に 咲きます。',
    exampleRomaji: 'Haru ni sakura ga kirei ni sakimasu.',
    exampleId: '"Di musim semi, bunga sakura mekar dengan indah."'
  },
  {
    kanji: '猫',
    kana: 'ねこ',
    romaji: 'neko',
    speech: 'ねこ',
    category: 'Hewan & Peliharaan',
    meaning: 'Kucing',
    exampleJp: 'この猫は とても かわいいですね。',
    exampleRomaji: 'Kono neko wa totemo kawaii desu ne.',
    exampleId: '"Kucing ini sangat lucu dan menggemaskan ya."'
  },
  {
    kanji: 'ありがとう',
    kana: 'ありがとう',
    romaji: 'arigatou',
    speech: 'ありがとう',
    category: 'Ungkapan Penting',
    meaning: 'Terima kasih',
    exampleJp: 'いつも 手伝ってくれて ありがとう！',
    exampleRomaji: 'Itsumo tetsudatte kurete arigatou!',
    exampleId: '"Terima kasih sudah selalu membantuku!"'
  },
  {
    kanji: '富士山',
    kana: 'ふじさん',
    romaji: 'fujisan',
    speech: 'ふじさん',
    category: 'Landmark Jepang',
    meaning: 'Gunung Fuji',
    exampleJp: '富士山は 日本で 一番 高い山です。',
    exampleRomaji: 'Fujisan wa Nihon de ichiban takai yama desu.',
    exampleId: '"Gunung Fuji adalah gunung tertinggi di Jepang."'
  },
  {
    kanji: '美味しい',
    kana: 'おいしい',
    romaji: 'oishii',
    speech: 'おいしい',
    category: 'Kuliner & Makanan',
    meaning: 'Enak / Lezat',
    exampleJp: 'この ラーメンは 本当に 美味しいです！',
    exampleRomaji: 'Kono raamen wa hontou ni oishii desu!',
    exampleId: '"Ramen ini benar-benar sangat lezat!"'
  },
  {
    kanji: '大丈夫',
    kana: 'だいじょうぶ',
    romaji: 'daijoubu',
    speech: 'だいじょうぶ',
    category: 'Percakapan Penting',
    meaning: 'Tidak apa-apa / Baik-baik saja',
    exampleJp: '心配しないで、大丈夫ですよ。',
    exampleRomaji: 'Shinpai shinaide, daijoubu desu yo.',
    exampleId: '"Jangan khawatir, semuanya baik-baik saja."'
  },
  {
    kanji: '頑張って',
    kana: 'がんばって',
    romaji: 'ganbatte',
    speech: 'がんばって',
    category: 'Dukungan & Semangat',
    meaning: 'Semangat! / Lakukan yang terbaik!',
    exampleJp: '明日の 試験、頑張ってください！',
    exampleRomaji: 'Ashita no shiken, ganbatte kudasai!',
    exampleId: '"Untuk ujian besok, semangat dan berjuanglah!"'
  },
  {
    kanji: '友達',
    kana: 'ともだち',
    romaji: 'tomodachi',
    speech: 'ともだち',
    category: 'Sosial & Hubungan',
    meaning: 'Teman / Sahabat',
    exampleJp: '週末に 友達と 映画を 見に行きます。',
    exampleRomaji: 'Shuumatsu ni tomodachi to eiga o mini ikimasu.',
    exampleId: '"Akhir pekan saya akan nonton bioskop bersama teman."'
  },
  {
    kanji: '電車',
    kana: 'でんしゃ',
    romaji: 'densha',
    speech: 'でんしゃ',
    category: 'Transportasi Wisata',
    meaning: 'Kereta Listrik',
    exampleJp: '東京で 山手線の 電車に 乗ります。',
    exampleRomaji: 'Toukyou de Yamanote-sen no densha ni norimasu.',
    exampleId: '"Di Tokyo saya naik kereta jalur Yamanote Line."'
  },
  {
    kanji: '可愛い',
    kana: 'かわいい',
    romaji: 'kawaii',
    speech: 'かわいい',
    category: 'Sifat & Karakter',
    meaning: 'Imut / Lucu (Cute)',
    exampleJp: 'その 着物、すごく かわいいね！',
    exampleRomaji: 'Sono kimono, sugoku kawaii ne!',
    exampleId: '"Baju kimono itu terlihat sangat lucu ya!"'
  },
  {
    kanji: 'お疲れ様',
    kana: 'おつかれさま',
    romaji: 'otsukaresama',
    speech: 'おつかれさま',
    category: 'Budaya Kerja & Sekolah',
    meaning: 'Terima kasih atas kerja kerasnya!',
    exampleJp: '今日も 一日、お疲れ様でした！',
    exampleRomaji: 'Kyou mo ichinichi, otsukaresama deshita!',
    exampleId: '"Terima kasih atas kerja keras dan usahanya hari ini!"'
  },
  {
    kanji: '本',
    kana: 'ほん',
    romaji: 'hon',
    speech: 'ほん',
    category: 'Benda Sehari-hari',
    meaning: 'Buku',
    exampleJp: '毎晩、日本語の 本を 読みます。',
    exampleRomaji: 'Maiban, Nihongo no hon o yomimasu.',
    exampleId: '"Setiap malam saya membaca buku bahasa Jepang."'
  },
  {
    kanji: '水',
    kana: 'みず',
    romaji: 'mizu',
    speech: 'みず',
    category: 'Makanan & Minuman',
    meaning: 'Air Minum',
    exampleJp: '冷たい お水を 一杯 ください。',
    exampleRomaji: 'Tsumetai omizu o ippai kudasai.',
    exampleId: '"Tolong berikan saya segelas air dingin."'
  },
  {
    kanji: '約束',
    kana: 'やくそく',
    romaji: 'yakusoku',
    speech: 'やくそく',
    category: 'Percakapan Praktis',
    meaning: 'Janji (Promise / Appointment)',
    exampleJp: '先生と 会う 約束が あります。',
    exampleRomaji: 'Sensei to au yakusoku ga arimasu.',
    exampleId: '"Saya memiliki janji untuk bertemu dengan guru."'
  },
  {
    kanji: '写真',
    kana: 'しゃしん',
    romaji: 'しゃしん',
    speech: 'しゃしん',
    category: 'Aktivitas Wisata',
    meaning: 'Foto',
    exampleJp: 'ここで 写真を 撮っても いいですか？',
    exampleRomaji: 'Koko de shashin o tottemo ii desu ka?',
    exampleId: '"Bolehkah saya mengambil foto di tempat ini?"'
  },
  {
    kanji: '時間',
    kana: 'じかん',
    romaji: 'jikan',
    speech: 'じかん',
    category: 'Waktu & Jadwal',
    meaning: 'Waktu / Jam',
    exampleJp: '楽しい 時間は あっという間ですね。',
    exampleRomaji: 'Tanoshii jikan wa atto iu ma desu ne.',
    exampleId: '"Waktu yang menyenangkan berlalu begitu cepat ya."'
  },
  {
    kanji: '先生',
    kana: 'せんせい',
    romaji: 'sensei',
    speech: 'せんせい',
    category: 'Pendidikan & Profesi',
    meaning: 'Guru / Pengajar',
    exampleJp: '田中先生は とても 親切な 先生です。',
    exampleRomaji: 'Tanaka-sensei wa totemo shinsetsu na sensei desu.',
    exampleId: '"Sensei Tanaka adalah seorang guru yang sangat ramah."'
  },
  {
    kanji: '音楽',
    kana: 'おんがく',
    romaji: 'ongaku',
    speech: 'おんがく',
    category: 'Hobi & Hiburan',
    meaning: 'Musik',
    exampleJp: '日本の 音楽を 聴くのが 好きです。',
    exampleRomaji: 'Nihon no ongaku o kiku no ga suki desu.',
    exampleId: '"Saya suka mendengarkan musik Jepang."'
  },
  {
    kanji: '手紙',
    kana: 'てがみ',
    romaji: 'tegami',
    speech: 'てがみ',
    category: 'Komunikasi',
    meaning: 'Surat',
    exampleJp: '日本の 友達へ 手紙を 書きました。',
    exampleRomaji: 'Nihon no tomodachi e tegami o kakimashita.',
    exampleId: '"Saya menulis surat untuk teman saya di Jepang."'
  }
];

let currentDailyWordIndex = 0;

function initDailyWordCard() {
  const container = document.getElementById('daily-word-container');
  if (!container) return;

  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const diff = now - startOfYear;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  currentDailyWordIndex = Math.abs(dayOfYear) % DAILY_WORDS_DATA.length;
  renderDailyWordCard();
}
window.initDailyWordCard = initDailyWordCard;

function renderDailyWordCard() {
  const item = DAILY_WORDS_DATA[currentDailyWordIndex] || DAILY_WORDS_DATA[0];
  
  const kanjiEl = document.getElementById('daily-word-kanji');
  const readingEl = document.getElementById('daily-word-reading');
  const catEl = document.getElementById('daily-word-category');
  const meaningEl = document.getElementById('daily-word-meaning');
  const exJpEl = document.getElementById('daily-example-jp');
  const exRoEl = document.getElementById('daily-example-romaji');
  const exIdEl = document.getElementById('daily-example-id');

  if (kanjiEl) kanjiEl.textContent = item.kanji;
  if (readingEl) readingEl.textContent = `${item.kana} • ${item.romaji}`;
  if (catEl) catEl.textContent = item.category;
  if (meaningEl) meaningEl.textContent = item.meaning;
  if (exJpEl) exJpEl.textContent = item.exampleJp;
  if (exRoEl) exRoEl.textContent = item.exampleRomaji;
  if (exIdEl) exIdEl.textContent = item.exampleId;
}
window.renderDailyWordCard = renderDailyWordCard;

function flipDailyWordCard(event) {
  if (event) {
    if (event.target.closest('.btn-daily-action') || event.target.closest('.btn-example-speak') || event.target.closest('.btn-daily-shuffle')) {
      return;
    }
    event.stopPropagation();
  }
  const card = document.getElementById('daily-word-card');
  if (card) {
    card.classList.toggle('is-flipped');
  }
}
window.flipDailyWordCard = flipDailyWordCard;

function shuffleDailyWord(event) {
  if (event) event.stopPropagation();
  const card = document.getElementById('daily-word-card');
  
  let nextIdx = Math.floor(Math.random() * DAILY_WORDS_DATA.length);
  if (nextIdx === currentDailyWordIndex) {
    nextIdx = (nextIdx + 1) % DAILY_WORDS_DATA.length;
  }
  currentDailyWordIndex = nextIdx;

  if (card) {
    card.classList.remove('is-flipped');
    card.style.transform = 'scale(0.95)';
    setTimeout(() => {
      renderDailyWordCard();
      card.style.transform = '';
      if (typeof showToast === 'function') {
        showToast('Kata baru dimuat!', 'info');
      }
    }, 200);
  } else {
    renderDailyWordCard();
  }
}
window.shuffleDailyWord = shuffleDailyWord;

function speakCurrentDailyWord(event) {
  if (event) event.stopPropagation();
  const item = DAILY_WORDS_DATA[currentDailyWordIndex];
  if (!item) return;
  if (typeof speakJapanese === 'function') {
    speakJapanese(item.speech || item.kana || item.kanji);
  }
}
window.speakCurrentDailyWord = speakCurrentDailyWord;

function speakCurrentDailyExample(event) {
  if (event) event.stopPropagation();
  const item = DAILY_WORDS_DATA[currentDailyWordIndex];
  if (!item || !item.exampleJp) return;
  if (typeof speakJapanese === 'function') {
    speakJapanese(item.exampleJp);
  }
}
window.speakCurrentDailyExample = speakCurrentDailyExample;

// ===== DOM INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  const currentPath = (typeof window !== 'undefined' && window.location) ? window.location.pathname : '';
  const isGuruPage = currentPath.includes('/guru') || currentPath.endsWith('guru.html');
  const isAuthPage = currentPath.includes('/login') || currentPath.includes('/register');

  // Halaman Guru dan Auth memiliki logika mandiri, jangan jalankan inisialisasi SPA siswa
  if (isGuruPage || isAuthPage) {
    return;
  }

  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  // Jika di mode multi-page (Laravel Blade dengan data-page), inisialisasi rute diatur oleh URL dan server
  const isMultiPage = !!(document.body && document.body.dataset && document.body.dataset.page);

  if (!isMultiPage) {
    let initialPage = 'home';
    try {
      const savedPage = sessionStorage.getItem('sijapanese_active_page');
      const validPages = ['home', 'materi', 'hiragana', 'katakana', 'vocabulary', 'games', 'monster'];
      if (savedPage && savedPage !== 'home' && validPages.includes(savedPage) && document.getElementById('page-' + savedPage)) {
        initialPage = savedPage;
        showPage(savedPage, true);
        if (savedPage === 'materi') {
          const savedLesson = sessionStorage.getItem('sijapanese_active_lesson_id');
          const savedStep = sessionStorage.getItem('sijapanese_active_step');
          if (savedLesson && typeof openLesson === 'function') {
            openLesson(parseInt(savedLesson, 10), savedStep || 'mulai');
          }
        }
      } else {
        showPage('home', true);
      }
    } catch (e) {
      try { showPage('home', true); } catch (err) {}
    }

    // Inisialisasi riwayat SPA & cegah tombol kembali langsung keluar ke dashboard admin (/guru)
    if (window.history && window.history.replaceState) {
      const cameFromGuru = /\/guru(\/|$|\?)|guru\.html/i.test(document.referrer || '');
      window.history.replaceState({ page: initialPage, guardHome: cameFromGuru }, '', window.location.href);
      if (cameFromGuru) {
        window.history.pushState({ page: initialPage }, '', window.location.href);
      }
    }

    window.addEventListener('popstate', (event) => {
      const targetPage = (event.state && event.state.page) ? event.state.page : 'home';
      showPage(targetPage, true);
      if (event.state && event.state.guardHome && window.history && window.history.pushState) {
        window.history.pushState({ page: 'home' }, '', window.location.href);
      }
    });
  } else {
    // Mode multi-page: sinkronkan riwayat dan sesi
    const activePage = document.body.dataset.page;
    try {
      sessionStorage.setItem('sijapanese_active_page', activePage);
    } catch (e) {}

    // Inisialisasi navigasi instan tanpa reload dan background prefetching
    initSeamlessNavigation();
  }

  // Bersihkan pre-active style setelah showPage aktif
  const pre = document.getElementById('pre-active-style');
  if (pre) pre.remove();
  loadState();
  updateScoreDisplay();

  // Jalankan inisialisasi visual & data sesuai konteks halaman (di multi-page hanya inisialisasi yang dibutuhkan)
  if (!isMultiPage || document.body.dataset.page === 'home') {
    createSakura();
    updateProgressBars();
    initDailyWordCard();
    initFloatingCards();
  }
  initAksaraNavLinks();
  const isKatakanaPage = (document.body && document.body.dataset && (document.body.dataset.kanaType === 'katakana' || document.body.dataset.page === 'katakana')) || !!document.getElementById('katakana-learn-mode') || (typeof window !== 'undefined' && window.location && window.location.pathname.includes('/katakana'));
  const isHiraganaPage = (document.body && document.body.dataset && (document.body.dataset.kanaType === 'hiragana' || document.body.dataset.page === 'hiragana')) || (!isKatakanaPage && (document.body && document.body.dataset && document.body.dataset.page === 'aksara')) || !!document.getElementById('hiragana-learn-mode');
  if (!isMultiPage || isHiraganaPage) {
    renderCharGrid('hiragana', 'Semua');
  }
  if (!isMultiPage || isKatakanaPage) {
    renderCharGrid('katakana', 'Semua');
  }
  if (!isMultiPage || document.body.dataset.page === 'vocabulary') {
    initVocabularySystem();
  }
  if (!isMultiPage || document.body.dataset.page === 'materi') {
    if (typeof initMateriPage === 'function') initMateriPage();
  }
});