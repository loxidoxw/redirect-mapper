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
        Schema::create('validation_issues', function (Blueprint $table) {
            $table->id();
            $table->foreignId('validation_id')->constrained('validation_runs');
            $table->string('severity');
            $table->string('type');
            $table->char('fingerprint', 64);
            $table->json('details');

            $table->unique(['validation_id', 'fingerprint']);

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('validation_issues');
    }
};
