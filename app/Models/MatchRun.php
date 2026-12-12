<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class MatchRun extends Model
{
    protected $fillable = [
        'project_id',
        'request_id',
        'source_import_id',
        'target_import_id',
        'status',
        'phase',
        'engine_version',
        'normalisation_version',
        'settings',
        'map_revision',
        'rows_total',
    ];

    /** @return BelongsTo<Project, $this> */
    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    /** @return BelongsTo<CatalogImport, $this> */
    public function sourceImport(): BelongsTo
    {
        return $this->belongsTo(CatalogImport::class);
    }

    /** @return BelongsTo<CatalogImport, $this> */
    public function targetImport(): BelongsTo
    {
        return $this->belongsTo(CatalogImport::class);
    }

    /** @return HasMany<RedirectRow, $this> */
    public function redirectRows(): HasMany
    {
        return $this->hasMany(RedirectRow::class);
    }

    /** @return HasMany<ValidationRun, $this> */
    public function validationRuns(): HasMany
    {
        return $this->hasMany(ValidationRun::class);
    }

    /** @return HasOne<ProjectActiveRun, $this> */
    public function activeProjectLink(): HasOne
    {
        return $this->hasOne(ProjectActiveRun::class);
    }
}
