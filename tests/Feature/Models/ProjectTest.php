<?php

use App\Models\Project;
use App\Models\User;

test('projects can be created from their attributes with a database-generated id', function () {
    $owner = User::factory()->create();
    $attributes = [
        'public_id' => '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        'name' => 'Store migration',
        'migration_type' => 'ecommerce',
        'source_origin' => 'https://old.example',
        'target_origin' => 'https://new.example',
        'user_id' => $owner->id,
    ];
    $suppliedId = 12345;

    $project = Project::create($attributes + ['id' => $suppliedId]);

    expect($project->getKey())->not->toBe($suppliedId);
    $this->assertDatabaseHas(Project::class, $attributes + ['id' => $project->getKey()]);
});
