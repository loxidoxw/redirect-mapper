<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\HasOneThrough;

class Project extends Model
{
    protected $fillable = [
        'public_id',
        'name',
        'migration_type',
        'source_origin',
        'target_origin',
        'user_id',
        'archived_at',
    ];

    /** @return BelongsTo<User, $this> */
    public function owner(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /** @return HasMany<CatalogImport, $this> */
    public function catalogImports(): HasMany
    {
        return $this->hasMany(CatalogImport::class);
    }

    /** @return HasMany<MatchRun, $this> */
    public function matchRuns(): HasMany
    {
        return $this->hasMany(MatchRun::class);
    }

    /** @return HasOne<ProjectActiveRun, $this> */
    public function activeRunLink(): HasOne
    {
        return $this->hasOne(ProjectActiveRun::class);
    }

    /** @return HasOneThrough<MatchRun, ProjectActiveRun, $this> */
    public function activeRun(): HasOneThrough
    {
        return $this->hasOneThrough(
            MatchRun::class,
            ProjectActiveRun::class,
            'project_id',
            'id',
            'id',
            'match_run_id',
        )->whereColumn('match_runs.project_id', 'project_active_runs.project_id');
    }
}
