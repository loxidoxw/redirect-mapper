<?php

namespace App\Actions\Projects;

use App\Models\Project;
use App\Models\User;
use Illuminate\Support\Str;

class CreateProject
{
    public function createProject(User $user, array $data): Project
    {
        $project = $user->projects()->make([
            'name' => $data['name'],
            'migration_type' => $data['migration_type'],
            'source_origin' => $data['source_origin'],
            'target_origin' => $data['target_origin'],
        ]);

        $project->public_id = (string) Str::ulid();
        $project->save();

        return $project;
    }
}
