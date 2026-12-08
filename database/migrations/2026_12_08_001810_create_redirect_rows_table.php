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
        Schema::create('redirect_rows', function (Blueprint $table) {
            $table->id();
            $table->foreignId('match_run_id')->constrained('match_runs');
            $table->foreignId('source_url_id')->constrained('catalog_urls')->restrictOnDelete();
            $table->foreignId('proposed_url_id')->nullable()->constrained('catalog_urls')->restrictOnDelete();

            $table->unique(['match_run_id', 'source_url_id']);

            $table->enum('match_status', ['auto_matched', 'needs_review', 'conflict', 'unmatched']);
            $table->string('match_type')->nullable();
            $table->string('reason_code')->nullable();
            $table->unsignedSmallInteger('match_score')->nullable();
            $table->enum('review_state', ['pending', 'approved', 'rejected', 'excluded'])->default('pending');
            $table->text('decision_target_url')->nullable();
            $table->unsignedInteger('last_review_revision')->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('redirect_rows');
    }
};
