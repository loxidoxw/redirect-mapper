<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RedirectExport extends Model
{
    protected $fillable = [
        'public_id',
        'validation_run_id',
        'request_id',
        'format',
        'status',
        'storage_key',
        'file_sha256',
        'file_bytes',
        'row_count',
    ];

    /** @return BelongsTo<ValidationRun, $this> */
    public function validationRun(): BelongsTo
    {
        return $this->belongsTo(ValidationRun::class);
    }
}
