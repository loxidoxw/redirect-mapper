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
        Schema::create('catalog_urls', function (Blueprint $table) {
            $table->id();
            $table->foreignId('catalog_import_id')->constrained('catalog_imports')->cascadeOnDelete();
            $table->unsignedBigInteger('row_number');

            $table->unique(['catalog_import_id', 'row_number']);

            $table->text('original_url')->nullable();
            $table->text('normalised_url')->nullable();
            $table->char('normalised_url_hash', 64)->nullable();

            $table->string('original_sku')->nullable();
            $table->string('normalised_sku')->nullable();
            $table->text('title')->nullable();
            $table->string('error_code', 64)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('catalog_urls');
    }
};
