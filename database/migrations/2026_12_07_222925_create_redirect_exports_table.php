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
        Schema::create('redirect_exports', function (Blueprint $table) {
            $table->id();
            $table->ulid('public_id')->unique();
            $table->foreignId('validation_run_id')->constrained('validation_runs')->restrictOnDelete();
            $table->uuid('request_id');

            $table->unique(['validation_run_id', 'request_id']);

            $table->string('format');
            $table->enum('status', ['processing', 'queued', 'ready', 'failed'])->default('queued');
            $table->string('storage_key')->nullable();
            $table->char('file_sha256', 64)->nullable();
            $table->unsignedBigInteger('file_bytes')->nullable();
            $table->unsignedInteger('row_count')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('redirect_exports');
    }
};
