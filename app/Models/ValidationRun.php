<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ValidationRun extends Model
{
    protected $fillable = [
        'match_run_id',
        'map_revision',
        'validation_version',
        'status',
        'critical_count',
        'warning_count',
    ];

    /** @return BelongsTo<MatchRun, $this> */
    public function matchRun(): BelongsTo
    {
        return $this->belongsTo(MatchRun::class);
    }

    /** @return HasMany<ValidationIssue, $this> */
    public function issues(): HasMany
    {
        return $this->hasMany(ValidationIssue::class, 'validation_id');
    }

    /** @return HasMany<RedirectExport, $this> */
    public function exports(): HasMany
    {
        return $this->hasMany(RedirectExport::class);
    }
}
