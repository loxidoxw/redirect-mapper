<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class ValidationIssue extends Model
{
    protected $fillable = [
        'validation_id',
        'severity',
        'type',
        'fingerprint',
        'details',
    ];

    /** @return BelongsTo<ValidationRun, $this> */
    public function validationRun(): BelongsTo
    {
        return $this->belongsTo(ValidationRun::class, 'validation_id');
    }

    /** @return BelongsToMany<RedirectRow, $this> */
    public function redirectRows(): BelongsToMany
    {
        return $this->belongsToMany(RedirectRow::class, 'validation_issue_rows');
    }
}
