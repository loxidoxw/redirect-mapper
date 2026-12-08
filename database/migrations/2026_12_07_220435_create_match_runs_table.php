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
        Schema::create('match_runs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained('projects')->cascadeOnDelete();
            $table->uuid('request_id');
            $table->foreignId('source_import_id')->constrained('catalog_imports')->restrictOnDelete();
            $table->foreignId('target_import_id')->constrained('catalog_imports')->restrictOnDelete();
            $table->unique(['project_id', 'request_id']);

            $table->enum('status', ['processing', 'queued', 'ready', 'failed'])->default('queued');
            $table->enum('phase', ['building_index', 'matching', 'saving'])->nullable();
            $table->string('engine_version');
            $table->string('normalisation_version');
            $table->json('settings');
            $table->unsignedInteger('map_revision')->default(0);
            $table->unsignedBigInteger('rows_total')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('match_runs');
    }
};
