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
        Schema::create('validation_runs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('match_run_id')->constrained('match_runs')->cascadeOnDelete();
            $table->unsignedInteger('map_revision');

            $table->unique(['match_run_id', 'map_revision']);

            $table->string('validation_version');
            $table->enum('status', ['processing', 'queued', 'ready', 'failed'])->default('queued');
            $table->unsignedBigInteger('critical_count')->nullable();
            $table->unsignedBigInteger('warning_count')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('validation_runs');
    }
};
