<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('materi_lessons', function (Blueprint $table) {
            if (! Schema::hasColumn('materi_lessons', 'completion_summary')) {
                $table->text('completion_summary')->nullable()->after('mascot_tip');
            }
        });
    }

    public function down(): void
    {
        Schema::table('materi_lessons', function (Blueprint $table) {
            if (Schema::hasColumn('materi_lessons', 'completion_summary')) {
                $table->dropColumn('completion_summary');
            }
        });
    }
};
