<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('project_active_runs', function (Blueprint $table) {
            $table->foreignId('project_id')
                ->primary()
                ->constrained('projects')
                ->cascadeOnDelete();

            $table->foreignId('match_run_id')
                ->constrained('match_runs')
                ->cascadeOnDelete();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('project_active_runs');
    }
};
