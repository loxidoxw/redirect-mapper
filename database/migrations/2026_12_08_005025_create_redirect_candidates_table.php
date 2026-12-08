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
        Schema::create('redirect_candidates', function (Blueprint $table) {
            $table->foreignId('redirect_row_id')->constrained('redirect_rows')->cascadeOnDelete();
            $table->foreignId('target_url_id')->constrained('catalog_urls')->cascadeOnDelete();
            $table->unsignedBigInteger('position');
            $table->unsignedBigInteger('match_score')->nullable();
            $table->json('evidence')->nullable();
            $table->timestamps();

            $table->primary(['redirect_row_id', 'position']);
            $table->unique(['redirect_row_id', 'target_url_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('redirect_candidates');
    }
};
