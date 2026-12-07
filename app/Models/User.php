<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Schema;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    public const CLASS_OPTIONS = [
        'Kelas 10',
        'Kelas 11',
        'Kelas 12',
        'Kelas 13',
    ];

    public const MAJOR_OPTIONS = [
        'RPL' => 'Rekayasa Perangkat Lunak (RPL)',
        'TKJ' => 'Teknik Komputer dan Jaringan (TKJ)',
        'SIJA' => 'Sistem Informasi Jaringan dan Aplikasi (SIJA)',
        'DKV' => 'Desain Komunikasi Visual (DKV)',
        'TP' => 'Teknik Pemesinan (TP)',
        'TFLM' => 'Teknik Fabrikasi Logam dan Manufaktur (TFLM)',
        'TKR' => 'Teknik Kendaraan Ringan (TKR / TKRO)',
        'TOI' => 'Teknik Otomasi Industri (TOI)',
        'DPIB' => 'Desain Pemodelan dan Informasi Bangunan (DPIB)',
        'TKP' => 'Teknik Konstruksi dan Perumahan (TKP)',
    ];

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'avatar',
        'reg_no',
        'class_room',
        'major',
        'gender',
        'score',
        'completed_lessons',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'password' => 'hashed',
        'score' => 'integer',
        'completed_lessons' => 'array',
    ];

    public function isGuru(): bool
    {
        return $this->role === 'guru';
    }

    public function isSiswa(): bool
    {
        return $this->role === 'siswa';
    }

    public function getRoleBadgeAttribute(): string
    {
        return $this->isGuru() ? 'Guru Jepang' : 'Siswa';
    }

    public function getRoleBadgeClassAttribute(): string
    {
        return $this->isGuru() ? 'badge-guru' : 'badge-siswa';
    }

    public function getAvatarAttribute($value): string
    {
        return ! empty($value) ? $value : 'img/avatar_default.svg';
    }

    public function assessments()
    {
        return $this->hasMany(StudentAssessment::class, 'user_id')->orderBy('created_at', 'desc');
    }

    public function getAverageAssessmentScoreAttribute(): ?int
    {
        StudentAssessment::ensureTableExists();
        $avg = $this->assessments()->avg('score');

        return $avg !== null ? (int) round($avg) : null;
    }

    /**
     * Memastikan kolom reg_no dan class_room tersedia di tabel users
     */
    public static function ensureSchemaReady(): void
    {
        try {
            if (Schema::hasTable('users')) {
                Schema::table('users', function (Blueprint $table) {
                    if (! Schema::hasColumn('users', 'reg_no')) {
                        $table->string('reg_no')->nullable();
                    }
                    if (! Schema::hasColumn('users', 'class_room')) {
                        $table->string('class_room')->nullable();
                    }
                    if (! Schema::hasColumn('users', 'major')) {
                        $table->string('major', 60)->nullable();
                    }
                    if (! Schema::hasColumn('users', 'gender')) {
                        $table->string('gender', 30)->nullable();
                    }
                });
            }
        } catch (\Throwable $e) {
            // Fail-safe jika schema sudah siap
        }
    }
}
