<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ReviewEvent extends Model
{
    protected $fillable = [
        'redirect_row_id',
        'actor_id',
        'map_revision',
        'action',
        'before',
        'after',
    ];

    /** @return BelongsTo<RedirectRow, $this> */
    public function redirectRow(): BelongsTo
    {
        return $this->belongsTo(RedirectRow::class);
    }

    /** @return BelongsTo<User, $this> */
    public function actor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'actor_id');
    }
}
