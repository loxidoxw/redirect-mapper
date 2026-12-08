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
        Schema::create('validation_issue_rows', function (Blueprint $table) {
            $table->foreignId('validation_issue_id')
                ->constrained('validation_issues')
                ->cascadeOnDelete();

            $table->foreignId('redirect_row_id')
                ->constrained('redirect_rows')
                ->cascadeOnDelete();

            $table->primary(['validation_issue_id', 'redirect_row_id']);
            $table->index(['redirect_row_id', 'validation_issue_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('validation_issue_rows');
    }
};
