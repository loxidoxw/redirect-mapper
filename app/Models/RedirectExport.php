<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RedirectExport extends Model
{
    /** @return BelongsTo<ValidationRun, $this> */
    public function validationRun(): BelongsTo
    {
        return $this->belongsTo(ValidationRun::class);
    }
}
