<?php

use App\Models\Project;
use App\Models\User;
use Illuminate\Support\Str;
use Inertia\Testing\AssertableInertia as Assert;

test('guests are redirected to sign in before opening the workspace', function () {
    $response = $this->get(route('projects.index'));

    $response->assertRedirect(route('login'));
});

test('verified users can open the project workspace', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get(route('projects.index'));

    $response->assertOk()->assertInertia(fn (Assert $page) => $page->component('projects/workspace'));
});

test('submitting migration setup creates a project and opens catalog import', function () {
    $user = User::factory()->create();
    $attributes = [
        'name' => 'Store migration',
        'migration_type' => 'ecommerce',
        'source_origin' => 'https://old.example',
        'target_origin' => 'https://new.example',
    ];

    $response = $this->actingAs($user)
        ->from(route('projects.create'))
        ->post(route('projects.store'), $attributes, ['X-Inertia' => 'true']);

    $project = Project::sole();
    $importUrl = route('projects.show', $project->public_id);

    $response->assertRedirect($importUrl);
    expect($project->getKey())->toBeInt()->toBeGreaterThan(0);
    expect(Str::isUlid($project->public_id))->toBeTrue();
    $this->assertDatabaseHas(Project::class, $attributes + ['user_id' => $user->id]);

    $this->get($importUrl)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('projects/importCatalogs'));
});
