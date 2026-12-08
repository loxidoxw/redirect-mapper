<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CatalogImport extends Model
{
    /** @return BelongsTo<Project, $this> */
    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
    }

    /** @return HasMany<CatalogUrl, $this> */
    public function urls(): HasMany
    {
        return $this->hasMany(CatalogUrl::class);
    }

    /** @return HasMany<MatchRun, $this> */
    public function sourceMatchRuns(): HasMany
    {
        return $this->hasMany(MatchRun::class, 'source_import_id');
    }

    /** @return HasMany<MatchRun, $this> */
    public function targetMatchRuns(): HasMany
    {
        return $this->hasMany(MatchRun::class, 'target_import_id');
    }
}
