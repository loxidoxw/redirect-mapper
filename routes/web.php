<?php

use App\Http\Controllers\Catalogs\CatalogImportController;
use App\Http\Controllers\Projects\ProjectsController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

Route::inertia('/', 'landingPage')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::inertia('app/projects', 'projects/workspace')->name('projects.index');
    Route::inertia('app/projects/create', 'projects/createProject')->name('projects.create');
    Route::post('app/projects', [ProjectsController::class, 'store'])->name('projects.store');
    Route::get('app/projects/{project}', function (string $project): Response {
        return Inertia::render('projects/importCatalogs', [
            'projectPublicId' => $project,
        ]);
    })->whereUlid('project')->name('projects.show');
    Route::post('app/projects/{project}', [CatalogImportController::class, 'uploadCatalogs'])
        ->name('projects.importCatalogs');
});

require __DIR__.'/settings.php';
