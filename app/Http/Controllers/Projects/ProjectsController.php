<?php

namespace App\Http\Controllers\Projects;

use App\Actions\Projects\CreateProject;
use App\Http\Controllers\Controller;
use App\Http\Requests\Project\ImportCatalogueRequest;
use App\Http\Requests\Project\StoreProjectRequest;
use Illuminate\Http\Request;

class ProjectsController extends Controller
{
    public function __construct(
        private readonly CreateProject $createProject,
    ){}
    public function store(StoreProjectRequest $request){
        $project = $this->createProject->createProject($request->user(), $request->validated());

        return to_route('projects.show', $project->public_id);
    }
}
