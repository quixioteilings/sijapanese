<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\GuruMasterController;
use App\Http\Controllers\MateriApiController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\TtsController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes - SIJapanese (Platform Edukasi Bahasa Jepang Interaktif)
|--------------------------------------------------------------------------
*/

// Halaman Utama Siswa & Aplikasi Interaktif
Route::get('/', [PageController::class, 'home'])->name('home');
Route::get('/aksara', [PageController::class, 'aksaraIndex'])->name('aksara');
Route::get('/aksara/hiragana', [PageController::class, 'hiragana'])->name('aksara.hiragana');
Route::get('/aksara/katakana', [PageController::class, 'katakana'])->name('aksara.katakana');

// 301 Redirect rute lama /hiragana dan /katakana
Route::get('/hiragana', [PageController::class, 'redirectOldHiragana'])->name('hiragana');
Route::get('/katakana', [PageController::class, 'redirectOldKatakana'])->name('katakana');

Route::get('/kosakata', [PageController::class, 'kosakata'])->name('vocabulary');
Route::get('/materi', [PageController::class, 'materi'])->name('materi');
Route::get('/games', [PageController::class, 'games'])->name('games');
Route::get('/games/sky-attack', [PageController::class, 'skyAttack'])->name('monster');
Route::get('/legacy', [PageController::class, 'legacy'])->name('legacy');
Route::get('/index.html', [PageController::class, 'redirectHome']);

// Halaman Login & Register
Route::get('/login', [AuthController::class, 'showLoginForm'])->name('login');
Route::post('/login', [AuthController::class, 'login'])->name('login.post');
Route::get('/register', [AuthController::class, 'showRegisterForm'])->name('register');
Route::post('/register', [AuthController::class, 'register'])->name('register.post');
Route::match(['get', 'post'], '/logout', [AuthController::class, 'logout'])->name('logout');

// Autentikasi Pengguna & Status API
Route::get('/api/auth/status', [AuthController::class, 'status'])->name('auth.status');
Route::post('/api/auth/login', [AuthController::class, 'login'])->name('auth.login');
Route::post('/api/auth/register', [AuthController::class, 'register'])->name('auth.register');
Route::match(['get', 'post'], '/api/auth/demo', [AuthController::class, 'quickSwitch'])->name('auth.demo');
Route::match(['get', 'post'], '/api/auth/logout', [AuthController::class, 'logout'])->name('auth.logout');
Route::post('/api/auth/profile', [AuthController::class, 'updateProfile'])->name('auth.profile');
Route::post('/api/auth/score', [AuthController::class, 'addScore'])->name('auth.score');
Route::post('/api/auth/assessment', [AuthController::class, 'submitAssessment'])->name('auth.assessment');

// API Dinamis Materi & Level dari SQLite
Route::get('/api/materi/levels', [MateriApiController::class, 'getLevels'])->name('api.materi.levels');
Route::get('/api/materi/lessons/{code}', [MateriApiController::class, 'getLessonsByLevel'])->name('api.materi.lessons');
Route::get('/api/materi/lesson/{id}', [MateriApiController::class, 'getLessonById'])->name('api.materi.lesson.single');
Route::get('/api/materi/quests/{lessonId}', [MateriApiController::class, 'getLessonQuests'])->name('api.materi.quests');

// Proxy Audio Native Japanese TTS dengan File Cache Lokal
Route::get('/api/tts', [TtsController::class, 'proxy'])->name('api.tts');

// API Minigames
Route::get('/api/minigames/questions', [GuruMasterController::class, 'getMinigameQuestions'])->name('api.minigames.questions');
Route::get('/api/minigames/config', [GuruMasterController::class, 'getMinigameConfig'])->name('api.minigames.config');
Route::post('/api/minigames/questions', [GuruMasterController::class, 'storeMinigameQuestion'])->name('api.minigames.questions.store');
Route::put('/api/minigames/questions/{id}', [GuruMasterController::class, 'updateMinigameQuestion'])->name('api.minigames.questions.update');
Route::delete('/api/minigames/questions/{id}', [GuruMasterController::class, 'destroyMinigameQuestion'])->name('api.minigames.questions.destroy');
Route::post('/api/minigames/settings', [GuruMasterController::class, 'saveMinigameConfig'])->name('api.minigames.settings.save');
Route::post('/api/minigames/submodes', [GuruMasterController::class, 'storeMinigameSubMode'])->name('api.minigames.submodes.store');
Route::post('/api/minigames/submodes/toggle', [GuruMasterController::class, 'toggleMinigameSubMode'])->name('api.minigames.submodes.toggle');
Route::delete('/api/minigames/submodes', [GuruMasterController::class, 'deleteMinigameSubMode'])->name('api.minigames.submodes.delete');
Route::post('/api/minigames/reset', [GuruMasterController::class, 'resetMinigameDefault'])->name('api.minigames.reset');

// ========================================================
// DASHBOARD MASTER GURU (Khusus Guru Bahasa Jepang)
// ========================================================
Route::prefix('guru')->middleware(['web', 'is.guru'])->group(function () {
    Route::get('/', [GuruMasterController::class, 'index'])->name('guru.dashboard');
    Route::post('/profile', [AuthController::class, 'updateProfile'])->name('guru.profile.update');

    // CRUD Kotak Level Materi
    Route::post('/levels', [GuruMasterController::class, 'storeLevel'])->name('guru.levels.store');
    Route::post('/levels/preset', [GuruMasterController::class, 'addPresetLevel'])->name('guru.levels.preset');
    Route::put('/levels/{id}', [GuruMasterController::class, 'updateLevel'])->name('guru.levels.update');
    Route::delete('/levels/{id}', [GuruMasterController::class, 'destroyLevel'])->name('guru.levels.destroy');

    // CRUD Modul Materi
    Route::post('/lessons', [GuruMasterController::class, 'storeLesson'])->name('guru.lessons.store');
    Route::put('/lessons/{id}', [GuruMasterController::class, 'updateLesson'])->name('guru.lessons.update');
    Route::delete('/lessons/{id}', [GuruMasterController::class, 'destroyLesson'])->name('guru.lessons.destroy');

    // CRUD Bank Soal Quest & Kuis
    Route::post('/quests', [GuruMasterController::class, 'storeQuest'])->name('guru.quests.store');
    Route::put('/quests/{id}', [GuruMasterController::class, 'updateQuest'])->name('guru.quests.update');
    Route::delete('/quests/{id}', [GuruMasterController::class, 'destroyQuest'])->name('guru.quests.destroy');

    Route::post('/students', [GuruMasterController::class, 'storeStudent'])->name('guru.students.store');
    Route::put('/students/{id}', [GuruMasterController::class, 'updateStudent'])->name('guru.students.update');
    Route::delete('/students/{id}', [GuruMasterController::class, 'destroyStudent'])->name('guru.students.destroy');

    // CRUD Minigames & Bank Soal Kosakata
    Route::post('/minigames/questions', [GuruMasterController::class, 'storeMinigameQuestion'])->name('guru.minigames.questions.store');
    Route::put('/minigames/questions/{id}', [GuruMasterController::class, 'updateMinigameQuestion'])->name('guru.minigames.questions.update');
    Route::delete('/minigames/questions/{id}', [GuruMasterController::class, 'destroyMinigameQuestion'])->name('guru.minigames.questions.destroy');
    Route::post('/minigames/settings', [GuruMasterController::class, 'saveMinigameConfig'])->name('guru.minigames.settings.save');
    Route::post('/minigames/submodes', [GuruMasterController::class, 'storeMinigameSubMode'])->name('guru.minigames.submodes.store');
    Route::post('/minigames/submodes/toggle', [GuruMasterController::class, 'toggleMinigameSubMode'])->name('guru.minigames.submodes.toggle');
    Route::delete('/minigames/submodes', [GuruMasterController::class, 'deleteMinigameSubMode'])->name('guru.minigames.submodes.delete');
    Route::post('/minigames/reset', [GuruMasterController::class, 'resetMinigameDefault'])->name('guru.minigames.reset');
});
