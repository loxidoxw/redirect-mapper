<?php

use App\Http\Controllers\Projects\ProjectsController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'landingPage')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::inertia('app/projects', 'projects/workspace')->name('projects.index');
    Route::inertia('app/projects/create', 'projects/createProject')->name('projects.create');
    Route::post('app/projects', [ProjectsController::class, 'store'])->name('projects.store');
});

require __DIR__.'/settings.php';
