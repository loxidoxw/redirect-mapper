<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class RedirectRow extends Model
{
    /** @return BelongsTo<MatchRun, $this> */
    public function matchRun(): BelongsTo
    {
        return $this->belongsTo(MatchRun::class);
    }

    /** @return BelongsTo<CatalogUrl, $this> */
    public function sourceUrl(): BelongsTo
    {
        return $this->belongsTo(CatalogUrl::class);
    }

    /** @return BelongsTo<CatalogUrl, $this> */
    public function proposedUrl(): BelongsTo
    {
        return $this->belongsTo(CatalogUrl::class);
    }

    /** @return BelongsToMany<CatalogUrl, $this> */
    public function candidates(): BelongsToMany
    {
        return $this->belongsToMany(CatalogUrl::class, 'redirect_candidates', 'redirect_row_id', 'target_url_id')
            ->withPivot('position', 'match_score', 'evidence')
            ->withTimestamps()
            ->orderByPivot('position');
    }

    /** @return HasMany<ReviewEvent, $this> */
    public function reviewEvents(): HasMany
    {
        return $this->hasMany(ReviewEvent::class);
    }

    /** @return BelongsToMany<ValidationIssue, $this> */
    public function validationIssues(): BelongsToMany
    {
        return $this->belongsToMany(ValidationIssue::class, 'validation_issue_rows');
    }
}
