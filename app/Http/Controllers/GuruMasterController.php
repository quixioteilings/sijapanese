<?php

namespace App\Http\Controllers;

use App\Models\LessonQuest;
use App\Models\MateriLesson;
use App\Models\MateriLevel;
use App\Models\MinigameConfig;
use App\Models\MinigameQuestion;
use App\Models\StudentAssessment;
use App\Models\User;
use Database\Seeders\MinigameSeeder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class GuruMasterController extends Controller
{
    // Pastikan hanya Guru yang bisa mengakses
    public function __construct()
    {
        // Auth check disematkan di route middleware
    }

    // Dashboard Utama Master Guru
    public function index()
    {
        User::ensureSchemaReady();
        StudentAssessment::ensureTableExists();

        $levels = MateriLevel::with(['lessons' => function ($q) {
            $q->withCount('quests');
        }])->orderBy('order', 'asc')->get();

        $lessons = MateriLesson::with(['level', 'quests'])->orderBy('order', 'asc')->get();
        $quests = LessonQuest::with('lesson.level')->orderBy('id', 'desc')->get();

        $students = User::where('role', 'siswa')
            ->with(['assessments' => function ($q) {
                $q->orderBy('created_at', 'desc');
            }])
            ->orderBy('score', 'desc')
            ->get();

        $assessments = StudentAssessment::with(['user', 'lesson'])
            ->orderBy('id', 'desc')
            ->get();

        // Seeder awal jika riwayat penilaian masih kosong agar guru langsung melihat contoh penilaian
        if ($assessments->isEmpty() && $students->isNotEmpty()) {
            $firstStudent = $students->first();
            $secondStudent = $students->count() > 1 ? $students->skip(1)->first() : $firstStudent;

            StudentAssessment::create([
                'user_id' => $firstStudent->id,
                'lesson_id' => 1,
                'exercise_title' => 'Modul 1: Gerbang Jepang & 3 Aksara',
                'exercise_type' => 'quest',
                'total_questions' => 5,
                'correct_count' => 4,
                'wrong_count' => 1,
                'score' => 80,
                'grade' => 'B',
                'status' => 'lulus',
                'created_at' => now()->subHours(2),
            ]);

            if ($secondStudent && $secondStudent->id !== $firstStudent->id) {
                StudentAssessment::create([
                    'user_id' => $secondStudent->id,
                    'lesson_id' => 1,
                    'exercise_title' => 'Modul 1: Gerbang Jepang & 3 Aksara',
                    'exercise_type' => 'quest',
                    'total_questions' => 5,
                    'correct_count' => 5,
                    'wrong_count' => 0,
                    'score' => 100,
                    'grade' => 'A',
                    'status' => 'lulus',
                    'created_at' => now()->subDay(),
                ]);
            }

            $assessments = StudentAssessment::with(['user', 'lesson'])->orderBy('id', 'desc')->get();
        }

        $minigameConfigs = MinigameConfig::all();
        $minigameQuestions = MinigameQuestion::where('is_active', true)->orderBy('order', 'asc')->get();

        $avgScore = $assessments->isNotEmpty()
            ? (int) round($assessments->avg('score'))
            : 0;
        $passedCount = $assessments->where('status', 'lulus')->count();
        $remedialCount = $assessments->where('status', 'remedial')->count();
        $passRate = $assessments->isNotEmpty() ? round(($passedCount / $assessments->count()) * 100) : 100;

        $stats = [
            'total_students' => $students->count(),
            'total_levels' => $levels->count(),
            'active_levels' => $levels->where('is_active', true)->count(),
            'total_lessons' => $lessons->count(),
            'total_quests' => $quests->count(),
            'total_minigame_questions' => $minigameQuestions->count(),
            'highest_score' => $students->max('score') ?? 0,
            'total_assessments' => $assessments->count(),
            'class_avg_score' => $avgScore,
            'remedial_count' => $remedialCount,
            'pass_rate' => $passRate,
        ];

        return view('guru.dashboard', compact('levels', 'lessons', 'quests', 'students', 'stats', 'minigameConfigs', 'minigameQuestions', 'assessments'));
    }

    // ==========================================
    // 1. MANAJEMEN KOTAK LEVEL (N5, N4, N3, N2, N1, Kustom)
    // ==========================================
    public function storeLevel(Request $request)
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:15', 'unique:materi_levels,code'],
            'name' => ['required', 'string', 'max:50'],
            'sub' => ['required', 'string', 'max:100'],
            'accent_color' => ['nullable', 'string', 'max:20'],
            'order' => ['nullable', 'integer'],
        ]);

        $maxOrder = MateriLevel::max('order') ?? 0;

        $level = MateriLevel::create([
            'code' => strtolower(trim($validated['code'])),
            'name' => $validated['name'],
            'sub' => $validated['sub'],
            'accent_color' => $validated['accent_color'] ?? '#2563EB',
            'order' => $validated['order'] ?? ($maxOrder + 1),
            'is_active' => true,
        ]);

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'message' => "Kotak level {$level->name} berhasil ditambahkan!",
                'level' => $level,
            ]);
        }

        return back()->with('success', "Kotak level {$level->name} berhasil ditambahkan!");
    }

    // Preset One-Click Add (N3 / N2 / N1)
    public function addPresetLevel(Request $request)
    {
        $preset = strtolower($request->input('preset', 'n3'));
        $presets = [
            'n3' => [
                'name' => 'N3 Menengah',
                'sub' => 'Pemahaman Konteks & Kalimat Majemuk',
                'accent_color' => '#F59E0B',
            ],
            'n2' => [
                'name' => 'N2 Lanjutan',
                'sub' => 'Artikel, Berita & Bahasa Formal',
                'accent_color' => '#10B981',
            ],
            'n1' => [
                'name' => 'N1 Mahir',
                'sub' => 'Kelancaran Total & Nuansa Tinggi',
                'accent_color' => '#8B5CF6',
            ],
        ];

        if (! isset($presets[$preset])) {
            return response()->json(['success' => false, 'message' => 'Preset tidak valid'], 400);
        }

        $existing = MateriLevel::where('code', $preset)->first();
        if ($existing) {
            $existing->is_active = true;
            $existing->save();

            return response()->json([
                'success' => true,
                'message' => "Kotak level {$existing->name} sudah ada dan diaktifkan kembali!",
                'level' => $existing,
            ]);
        }

        $maxOrder = MateriLevel::max('order') ?? 0;
        $level = MateriLevel::create([
            'code' => $preset,
            'name' => $presets[$preset]['name'],
            'sub' => $presets[$preset]['sub'],
            'accent_color' => $presets[$preset]['accent_color'],
            'order' => $maxOrder + 1,
            'is_active' => true,
        ]);

        // Buat 1 materi pembuka otomatis agar level tidak kosong
        MateriLesson::create([
            'level_id' => $level->id,
            'lesson_number' => 1,
            'title' => "Pengantar {$level->name}",
            'subtitle' => "Pondasi dan sasaran kurikulum tingkat {$level->name}",
            'badge' => 'Modul Baru',
            'badge_class' => 'badge-blue',
            'est_minutes' => 20,
            'accent_color' => $level->accent_color,
            'num_bg' => '#EFF6FF',
            'order' => 1,
            'is_published' => true,
        ]);

        return response()->json([
            'success' => true,
            'message' => "Kotak level {$level->name} berhasil ditambahkan dan langsung aktif di materi siswa!",
            'level' => $level,
        ]);
    }

    public function updateLevel(Request $request, $id)
    {
        $level = MateriLevel::findOrFail($id);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:50'],
            'sub' => ['required', 'string', 'max:100'],
            'accent_color' => ['nullable', 'string', 'max:20'],
            'is_active' => ['nullable', 'boolean'],
            'order' => ['nullable', 'integer'],
        ]);

        $level->update([
            'name' => $validated['name'],
            'sub' => $validated['sub'],
            'accent_color' => $validated['accent_color'] ?? $level->accent_color,
            'is_active' => $request->has('is_active') ? (bool) $request->input('is_active') : $level->is_active,
            'order' => $validated['order'] ?? $level->order,
        ]);

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'message' => "Level {$level->name} berhasil diperbarui!",
                'level' => $level,
            ]);
        }

        return back()->with('success', "Level {$level->name} berhasil diperbarui!");
    }

    public function destroyLevel($id)
    {
        $level = MateriLevel::findOrFail($id);
        $name = $level->name;
        $level->delete();

        return response()->json([
            'success' => true,
            'message' => "Kotak level {$name} beserta materinya berhasil dihapus.",
        ]);
    }

    // ==========================================
    // 2. MANAJEMEN MODUL MATERI
    // ==========================================
    public function storeLesson(Request $request)
    {
        $validated = $request->validate([
            'level_id' => ['required', 'exists:materi_levels,id'],
            'lesson_number' => ['required', 'integer'],
            'title' => ['required', 'string', 'max:150'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'badge' => ['nullable', 'string', 'max:50'],
            'badge_class' => ['nullable', 'string', 'max:30'],
            'est_minutes' => ['nullable', 'integer'],
            'accent_color' => ['nullable', 'string', 'max:20'],
            'comic_image' => ['nullable', 'string', 'max:255'],
            'comic_file' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,svg,webp', 'max:3072'],
            'audio_text' => ['nullable', 'string'],
            'audio_label' => ['nullable', 'string', 'max:100'],
            'mascot_tip' => ['nullable', 'string'],
            'completion_summary' => ['nullable', 'string', 'max:2000'],
        ]);

        $level = MateriLevel::findOrFail($validated['level_id']);

        $comicPath = ! empty($validated['comic_image']) ? trim($validated['comic_image']) : null;
        if ($request->hasFile('comic_file')) {
            $file = $request->file('comic_file');
            $filename = 'lesson_new_'.time().'.'.$file->getClientOriginalExtension();
            $file->move(public_path('uploads/lessons'), $filename);
            $comicPath = 'uploads/lessons/'.$filename;
        }

        $lesson = MateriLesson::create([
            'level_id' => $level->id,
            'lesson_number' => $validated['lesson_number'],
            'title' => $validated['title'],
            'subtitle' => $validated['subtitle'] ?? '',
            'badge' => $validated['badge'] ?? 'Materi Baru',
            'badge_class' => $validated['badge_class'] ?? 'badge-blue',
            'est_minutes' => $validated['est_minutes'] ?? 15,
            'accent_color' => $validated['accent_color'] ?? $level->accent_color,
            'comic_image' => $comicPath,
            'audio_text' => ! empty($validated['audio_text']) ? trim($validated['audio_text']) : null,
            'audio_label' => ! empty($validated['audio_label']) ? trim($validated['audio_label']) : null,
            'mascot_tip' => $validated['mascot_tip'] ?? '',
            'completion_summary' => ! empty($validated['completion_summary']) ? trim($validated['completion_summary']) : null,
            'num_bg' => '#EFF6FF',
            'order' => $validated['lesson_number'],
            'is_published' => true,
        ]);

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'message' => "Materi '{$lesson->title}' berhasil ditambahkan ke {$level->name}!",
                'lesson' => $lesson,
            ]);
        }

        return back()->with('success', "Materi '{$lesson->title}' berhasil ditambahkan!");
    }

    public function updateLesson(Request $request, $id)
    {
        $lesson = MateriLesson::findOrFail($id);

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'badge' => ['nullable', 'string', 'max:50'],
            'est_minutes' => ['nullable', 'integer'],
            'accent_color' => ['nullable', 'string', 'max:20'],
            'comic_image' => ['nullable', 'string', 'max:255'],
            'comic_file' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,svg,webp', 'max:3072'],
            'comic_file_panel1' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,svg,webp', 'max:3072'],
            'comic_file_panel2' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,svg,webp', 'max:3072'],
            'comic_file_panel3' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,svg,webp', 'max:3072'],
            'comic_file_panel4' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,svg,webp', 'max:3072'],
            'comic_file_full' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,svg,webp', 'max:5120'],
            'comic_mode' => ['nullable', 'string'],
            'comic_template' => ['nullable', 'string'],
            'remove_comic_image' => ['nullable', 'string'],
            'reset_panel1' => ['nullable', 'string'],
            'reset_panel2' => ['nullable', 'string'],
            'reset_panel3' => ['nullable', 'string'],
            'reset_panel4' => ['nullable', 'string'],
            'audio_text' => ['nullable', 'string'],
            'audio_label' => ['nullable', 'string', 'max:100'],
            'mascot_tip' => ['nullable', 'string'],
            'completion_summary' => ['nullable', 'string', 'max:2000'],
            'is_published' => ['nullable', 'boolean'],
        ]);

        $updateData = [
            'title' => $validated['title'],
            'subtitle' => $validated['subtitle'] ?? '',
            'badge' => $validated['badge'] ?? $lesson->badge,
            'est_minutes' => $validated['est_minutes'] ?? $lesson->est_minutes,
            'audio_text' => ! empty($validated['audio_text']) ? trim($validated['audio_text']) : null,
            'audio_label' => ! empty($validated['audio_label']) ? trim($validated['audio_label']) : null,
            'mascot_tip' => $validated['mascot_tip'] ?? '',
            'completion_summary' => ! empty($validated['completion_summary']) ? trim($validated['completion_summary']) : null,
        ];

        if (isset($validated['accent_color'])) {
            $updateData['accent_color'] = $validated['accent_color'];
        }

        $targetPanel = $request->input('target_panel', 'panel1');

        // Decode existing comic panels if JSON, or map string to panel1
        $comicData = [];
        $isSingleFull = false;
        if (! empty($lesson->comic_image)) {
            $parsed = json_decode($lesson->comic_image, true);
            if (is_array($parsed)) {
                $comicData = $parsed;
                if (! empty($comicData['full'])) {
                    $isSingleFull = true;
                }
            } else {
                $comicData['panel1'] = $lesson->comic_image;
            }
        }

        // 1. Cek reset total komik
        if ($request->input('remove_comic_image') === '1' || $request->input('remove_comic_image') === 'true') {
            $updateData['comic_image'] = null;
        } else {
            // 2. Cek upload per panel (Panel 1, 2, 3, 4)
            for ($p = 1; $p <= 4; $p++) {
                $inputName = 'comic_file_panel'.$p;
                if ($request->hasFile($inputName)) {
                    $file = $request->file($inputName);
                    $filename = 'lesson_'.$lesson->id.'_panel'.$p.'_'.time().'.'.$file->getClientOriginalExtension();
                    $file->move(public_path('uploads/lessons'), $filename);
                    $comicData['panel'.$p] = 'uploads/lessons/'.$filename;
                }

                // Cek reset per panel
                if ($request->input('reset_panel'.$p) === '1' || $request->input('reset_panel'.$p) === 'true') {
                    unset($comicData['panel'.$p]);
                }
            }

            // 3. Cek upload 1 lembar komik penuh (Full Manga Strip)
            if ($request->hasFile('comic_file_full')) {
                $file = $request->file('comic_file_full');
                $filename = 'lesson_'.$lesson->id.'_full_'.time().'.'.$file->getClientOriginalExtension();
                $file->move(public_path('uploads/lessons'), $filename);
                $comicData = ['full' => 'uploads/lessons/'.$filename];
                $isSingleFull = true;
            } elseif ($request->hasFile('comic_file')) {
                // Kompatibilitas dengan input single sebelumnya
                $file = $request->file('comic_file');
                $filename = 'lesson_'.$lesson->id.'_'.$targetPanel.'_'.time().'.'.$file->getClientOriginalExtension();
                $file->move(public_path('uploads/lessons'), $filename);

                if ($targetPanel === 'full') {
                    $comicData = ['full' => 'uploads/lessons/'.$filename];
                    $isSingleFull = true;
                } else {
                    $comicData[$targetPanel] = 'uploads/lessons/'.$filename;
                }
            } elseif ($request->filled('comic_template') && $request->input('comic_template') !== '__custom__') {
                $tmpl = trim($request->input('comic_template'));
                if (! empty($tmpl)) {
                    $comicData = ['full' => $tmpl];
                    $isSingleFull = true;
                }
            } elseif (array_key_exists('comic_image', $validated)) {
                $val = ! empty($validated['comic_image']) ? trim($validated['comic_image']) : null;
                if ($val && ! str_starts_with($val, '{')) {
                    if ($targetPanel !== 'full') {
                        $comicData[$targetPanel] = $val;
                    } else {
                        $comicData = ['full' => $val];
                        $isSingleFull = true;
                    }
                } elseif ($val && str_starts_with($val, '{')) {
                    $parsed = json_decode($val, true);
                    if (is_array($parsed)) {
                        $comicData = $parsed;
                    }
                }
            }

            // Simpan format yang tepat
            if ($isSingleFull && isset($comicData['full'])) {
                $updateData['comic_image'] = $comicData['full'];
            } elseif (! empty($comicData)) {
                $updateData['comic_image'] = json_encode($comicData);
            } else {
                $updateData['comic_image'] = null;
            }
        }

        $lesson->update($updateData);

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'message' => "Materi '{$lesson->title}' berhasil diperbarui!",
                'lesson' => $lesson,
            ]);
        }

        return back()->with('success', "Materi & pembahasan komik '{$lesson->title}' berhasil diperbarui!");
    }

    public function destroyLesson($id)
    {
        $lesson = MateriLesson::findOrFail($id);
        $title = $lesson->title;
        $lesson->delete();

        return response()->json([
            'success' => true,
            'message' => "Materi '{$title}' berhasil dihapus.",
        ]);
    }

    // ==========================================
    // 3. MANAJEMEN SOAL QUEST / KUIS
    // ==========================================
    public function storeQuest(Request $request)
    {
        $validated = $request->validate([
            'lesson_id' => ['required', 'exists:materi_lessons,id'],
            'question' => ['required', 'string'],
            'badge_text' => ['nullable', 'string', 'max:100'],
            'image_url' => ['nullable', 'string', 'max:255'],
            'image_file' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,svg,webp', 'max:3072'],
            'points' => ['nullable', 'integer'],
            'explanation' => ['nullable', 'string'],
            'audio_text' => ['nullable', 'string'],
            'audio_label' => ['nullable', 'string', 'max:100'],
            'opt_a' => ['required', 'string'],
            'opt_b' => ['required', 'string'],
            'opt_c' => ['required', 'string'],
            'opt_d' => ['required', 'string'],
            'correct_opt' => ['required', 'in:A,B,C,D'],
        ]);

        $options = [
            ['label' => 'A', 'text' => trim($validated['opt_a']), 'isCorrect' => $validated['correct_opt'] === 'A'],
            ['label' => 'B', 'text' => trim($validated['opt_b']), 'isCorrect' => $validated['correct_opt'] === 'B'],
            ['label' => 'C', 'text' => trim($validated['opt_c']), 'isCorrect' => $validated['correct_opt'] === 'C'],
            ['label' => 'D', 'text' => trim($validated['opt_d']), 'isCorrect' => $validated['correct_opt'] === 'D'],
        ];

        $nextNum = (LessonQuest::where('lesson_id', $validated['lesson_id'])->max('question_number') ?? 0) + 1;

        $imageUrl = ! empty($validated['image_url']) ? trim($validated['image_url']) : null;
        if ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = 'quest_'.time().'_'.uniqid().'.'.$file->getClientOriginalExtension();
            $file->move(public_path('uploads/quests'), $filename);
            $imageUrl = 'uploads/quests/'.$filename;
        }

        $quest = LessonQuest::create([
            'lesson_id' => $validated['lesson_id'],
            'question_number' => $nextNum,
            'question' => $validated['question'],
            'badge_text' => $validated['badge_text'] ?: "Soal {$nextNum} • Quest Latihan",
            'image_url' => $imageUrl,
            'audio_text' => ! empty($validated['audio_text']) ? trim($validated['audio_text']) : null,
            'audio_label' => ! empty($validated['audio_label']) ? trim($validated['audio_label']) : null,
            'options' => $options,
            'explanation' => $validated['explanation'] ?? '',
            'points' => $validated['points'] ?? 25,
        ]);

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'message' => 'Soal quest baru berhasil ditambahkan!',
                'quest' => $quest,
            ]);
        }

        return back()->with('success', 'Soal quest baru berhasil ditambahkan!');
    }

    public function updateQuest(Request $request, $id)
    {
        $quest = LessonQuest::findOrFail($id);

        $validated = $request->validate([
            'lesson_id' => ['nullable', 'exists:materi_lessons,id'],
            'question' => ['required', 'string'],
            'badge_text' => ['nullable', 'string', 'max:100'],
            'image_url' => ['nullable', 'string', 'max:255'],
            'image_file' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,svg,webp', 'max:3072'],
            'remove_image' => ['nullable', 'string'],
            'points' => ['nullable', 'integer'],
            'explanation' => ['nullable', 'string'],
            'audio_text' => ['nullable', 'string'],
            'audio_label' => ['nullable', 'string', 'max:100'],
            'opt_a' => ['required', 'string'],
            'opt_b' => ['required', 'string'],
            'opt_c' => ['required', 'string'],
            'opt_d' => ['required', 'string'],
            'correct_opt' => ['required', 'in:A,B,C,D'],
        ]);

        $options = [
            ['label' => 'A', 'text' => trim($validated['opt_a']), 'isCorrect' => $validated['correct_opt'] === 'A'],
            ['label' => 'B', 'text' => trim($validated['opt_b']), 'isCorrect' => $validated['correct_opt'] === 'B'],
            ['label' => 'C', 'text' => trim($validated['opt_c']), 'isCorrect' => $validated['correct_opt'] === 'C'],
            ['label' => 'D', 'text' => trim($validated['opt_d']), 'isCorrect' => $validated['correct_opt'] === 'D'],
        ];

        $updateData = [
            'question' => $validated['question'],
            'badge_text' => $validated['badge_text'] ?: $quest->badge_text,
            'options' => $options,
            'explanation' => $validated['explanation'] ?? '',
            'points' => $validated['points'] ?? $quest->points,
            'audio_text' => ! empty($validated['audio_text']) ? trim($validated['audio_text']) : null,
            'audio_label' => ! empty($validated['audio_label']) ? trim($validated['audio_label']) : null,
        ];

        if (! empty($validated['lesson_id'])) {
            $updateData['lesson_id'] = $validated['lesson_id'];
        }

        if ($request->input('remove_image') === '1' || $request->input('remove_image') === 'true') {
            $updateData['image_url'] = null;
        } elseif ($request->hasFile('image_file')) {
            $file = $request->file('image_file');
            $filename = 'quest_'.time().'_'.uniqid().'.'.$file->getClientOriginalExtension();
            $file->move(public_path('uploads/quests'), $filename);
            $updateData['image_url'] = 'uploads/quests/'.$filename;
        } elseif (array_key_exists('image_url', $validated)) {
            $updateData['image_url'] = ! empty($validated['image_url']) ? trim($validated['image_url']) : null;
        }

        $quest->update($updateData);

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'message' => "Soal quest #{$quest->id} berhasil diperbarui!",
                'quest' => $quest,
            ]);
        }

        return back()->with('success', "Soal quest #{$quest->id} berhasil diperbarui!");
    }

    public function destroyQuest($id)
    {
        $quest = LessonQuest::findOrFail($id);
        $quest->delete();

        return response()->json([
            'success' => true,
            'message' => 'Soal quest berhasil dihapus.',
        ]);
    }

    // ==========================================
    // 4. MANAJEMEN MINIGAMES & BANK SOAL KOSAKATA (DATABASE)
    // ==========================================
    public function getMinigameQuestions(Request $request): JsonResponse
    {
        $query = MinigameQuestion::query()
            ->where('is_active', true)
            ->orderBy('order', 'asc');

        if ($request->filled('game_id')) {
            $query->where('game_id', $request->string('game_id')->toString());
        }

        if ($request->filled('sub_mode')) {
            $query->where('sub_mode', $request->string('sub_mode')->toString());
        }

        $questions = $query->get()->map(function (MinigameQuestion $q): array {
            return [
                'id' => (string) $q->id,
                'game_id' => $q->game_id,
                'char' => $q->char,
                'romaji' => $q->romaji,
                'mean' => $q->meaning,
                'mode' => $q->sub_mode,
                'extra_data' => $q->extra_data,
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $questions,
        ]);
    }

    public function getMinigameConfig()
    {
        $configs = MinigameConfig::all();
        $questions = MinigameQuestion::where('is_active', true)->orderBy('order', 'asc')->get();

        $result = [];
        foreach ($configs as $cfg) {
            $gameQuestions = $questions->where('game_id', $cfg->game_id)->values()->map(function ($q) {
                return [
                    'id' => (string) $q->id,
                    'char' => $q->char,
                    'romaji' => $q->romaji,
                    'mean' => $q->meaning,
                    'mode' => $q->sub_mode,
                    'extra_data' => $q->extra_data,
                ];
            });

            $result[$cfg->game_id] = [
                'title' => $cfg->title,
                'duration' => $cfg->duration,
                'subModes' => $cfg->sub_modes ?? [],
                'customQuestions' => $gameQuestions,
            ];
        }

        return response()->json([
            'success' => true,
            'data' => $result,
        ]);
    }

    public function storeMinigameQuestion(Request $request)
    {
        $validated = $request->validate([
            'game_id' => 'required|string',
            'sub_mode' => 'required|string',
            'char' => 'required|string',
            'romaji' => 'required|string',
            'meaning' => 'required|string',
            'extra_data' => 'nullable|string',
        ]);

        $maxOrder = MinigameQuestion::where('game_id', $validated['game_id'])->max('order') ?? 0;

        $q = MinigameQuestion::create([
            'game_id' => $validated['game_id'],
            'sub_mode' => $validated['sub_mode'],
            'char' => trim($validated['char']),
            'romaji' => trim($validated['romaji']),
            'meaning' => trim($validated['meaning']),
            'extra_data' => $validated['extra_data'] ?? null,
            'order' => $maxOrder + 1,
            'is_active' => true,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Soal kosakata "'.$q->char.'" berhasil ditambahkan ke database!',
            'question' => [
                'id' => (string) $q->id,
                'char' => $q->char,
                'romaji' => $q->romaji,
                'mean' => $q->meaning,
                'mode' => $q->sub_mode,
            ],
        ]);
    }

    public function updateMinigameQuestion(Request $request, $id)
    {
        $validated = $request->validate([
            'sub_mode' => 'nullable|string',
            'char' => 'required|string',
            'romaji' => 'required|string',
            'meaning' => 'required|string',
        ]);

        $q = MinigameQuestion::findOrFail($id);
        $q->update([
            'sub_mode' => $validated['sub_mode'] ?? $q->sub_mode,
            'char' => trim($validated['char']),
            'romaji' => trim($validated['romaji']),
            'meaning' => trim($validated['meaning']),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Soal kosakata "'.$q->char.'" berhasil diperbarui di database!',
            'question' => [
                'id' => (string) $q->id,
                'char' => $q->char,
                'romaji' => $q->romaji,
                'mean' => $q->meaning,
                'mode' => $q->sub_mode,
            ],
        ]);
    }

    public function destroyMinigameQuestion($id)
    {
        $q = MinigameQuestion::findOrFail($id);
        $char = $q->char;
        $q->delete();

        return response()->json([
            'success' => true,
            'message' => 'Soal kosakata "'.$char.'" berhasil dihapus dari database!',
        ]);
    }

    public function saveMinigameConfig(Request $request)
    {
        $validated = $request->validate([
            'game_id' => 'required|string',
            'duration' => 'required|integer|min:5|max:600',
        ]);

        $cfg = MinigameConfig::where('game_id', $validated['game_id'])->first();
        if ($cfg) {
            $cfg->update(['duration' => $validated['duration']]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Pengaturan waktu permainan berhasil disimpan di database!',
        ]);
    }

    public function storeMinigameSubMode(Request $request)
    {
        $validated = $request->validate([
            'game_id' => 'required|string',
            'id' => 'required|string',
            'name' => 'required|string',
        ]);

        $cfg = MinigameConfig::where('game_id', $validated['game_id'])->first();
        if ($cfg) {
            $subModes = $cfg->sub_modes ?? [];
            $subModes[] = [
                'id' => $validated['id'],
                'name' => $validated['name'],
                'active' => true,
            ];
            $cfg->update(['sub_modes' => $subModes]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Sub-mode baru berhasil disimpan di database!',
        ]);
    }

    public function toggleMinigameSubMode(Request $request)
    {
        $validated = $request->validate([
            'game_id' => 'required|string',
            'submode_id' => 'required|string',
        ]);

        $cfg = MinigameConfig::where('game_id', $validated['game_id'])->first();
        if ($cfg) {
            $subModes = $cfg->sub_modes ?? [];
            foreach ($subModes as &$sm) {
                if ($sm['id'] === $validated['submode_id']) {
                    $sm['active'] = ! ($sm['active'] ?? true);
                }
            }
            $cfg->update(['sub_modes' => $subModes]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Status sub-mode berhasil diubah di database!',
        ]);
    }

    public function deleteMinigameSubMode(Request $request)
    {
        $validated = $request->validate([
            'game_id' => 'required|string',
            'submode_id' => 'required|string',
        ]);

        $cfg = MinigameConfig::where('game_id', $validated['game_id'])->first();
        if ($cfg) {
            $subModes = array_values(array_filter($cfg->sub_modes ?? [], function ($sm) use ($validated) {
                return $sm['id'] !== $validated['submode_id'];
            }));
            $cfg->update(['sub_modes' => $subModes]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Sub-mode berhasil dihapus dari database!',
        ]);
    }

    public function resetMinigameDefault(Request $request)
    {
        $seeder = new MinigameSeeder;
        $seeder->run();

        return response()->json([
            'success' => true,
            'message' => 'Bank soal kosakata (kasa, neko, dll.) dan kanji berhasil direset ke database!',
        ]);
    }

    public function storeStudent(Request $request): JsonResponse|RedirectResponse
    {
        User::ensureSchemaReady();

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'reg_no' => ['nullable', 'string', 'max:50'],
            'class_room' => ['required', 'string', 'max:50'],
            'major' => ['required', 'string', 'max:60'],
            'gender' => ['required', 'string', 'max:30'],
            'password' => ['required', 'string', 'min:6'],
        ]);

        $student = User::query()->create([
            'name' => trim($validated['name']),
            'email' => strtolower(trim($validated['email'])),
            'password' => Hash::make($validated['password']),
            'role' => 'siswa',
            'avatar' => 'img/avatar_default.svg',
            'reg_no' => ! empty($validated['reg_no']) ? trim($validated['reg_no']) : ('NIS-'.date('Y').'-'.rand(1000, 9999)),
            'class_room' => trim($validated['class_room']),
            'major' => trim($validated['major']),
            'gender' => trim($validated['gender']),
            'score' => 0,
            'completed_lessons' => [],
        ]);

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'message' => 'Akun siswa '.$student->name.' berhasil ditambahkan!',
                'student' => $student,
            ]);
        }

        return back()->with('success', 'Akun siswa '.$student->name.' berhasil ditambahkan!');
    }

    public function updateStudent(Request $request, int $id): JsonResponse|RedirectResponse
    {
        User::ensureSchemaReady();

        $student = User::query()->where('role', 'siswa')->findOrFail($id);

        $rules = [
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($student->id)],
            'reg_no' => ['nullable', 'string', 'max:50'],
            'class_room' => ['required', 'string', 'max:50'],
            'major' => ['required', 'string', 'max:60'],
            'gender' => ['required', 'string', 'max:30'],
        ];

        if ($request->filled('password')) {
            $rules['password'] = ['string', 'min:6'];
        }

        $validated = $request->validate($rules);

        $student->name = trim($validated['name']);
        $student->email = strtolower(trim($validated['email']));
        $student->reg_no = trim((string) ($validated['reg_no'] ?? ''));
        $student->class_room = trim($validated['class_room']);
        $student->major = trim($validated['major']);
        $student->gender = trim($validated['gender']);

        if (! empty($validated['password'])) {
            $student->password = Hash::make($validated['password']);
        }

        $student->save();

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'message' => 'Data siswa '.$student->name.' berhasil diperbarui!',
                'student' => $student,
            ]);
        }

        return back()->with('success', 'Data siswa '.$student->name.' berhasil diperbarui!');
    }

    public function destroyStudent(Request $request, int $id): JsonResponse|RedirectResponse
    {
        $student = User::query()->where('role', 'siswa')->findOrFail($id);
        $name = $student->name;

        StudentAssessment::query()->where('user_id', $student->id)->delete();
        $student->delete();

        if ($request->wantsJson()) {
            return response()->json([
                'success' => true,
                'message' => 'Akun siswa '.$name.' berhasil dihapus.',
            ]);
        }

        return back()->with('success', 'Akun siswa '.$name.' berhasil dihapus.');
    }
}
