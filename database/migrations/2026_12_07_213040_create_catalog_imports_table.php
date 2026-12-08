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
        Schema::create('catalog_imports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained('projects')->cascadeOnDelete();
            $table->uuid('request_id');

            $table->unique(['project_id', 'request_id']);

            $table->enum('type', ['source', 'target']);
            $table->enum('status', ['processing', 'queued', 'ready', 'failed'])->default('queued');
            $table->string('storage_key');
            $table->string('original_name');
            $table->char('file_sha256', 64);
            $table->unsignedBigInteger('file_bytes');
            $table->json('column_mapping');
            $table->string('normalisation_version');
            $table->unsignedInteger('row_count')->default(0);
            $table->unsignedInteger('invalid_count')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('catalog_imports');
    }
};
