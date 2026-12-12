<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CatalogUrl extends Model
{
    protected $fillable = [
        'catalog_import_id',
        'row_number',
        'original_url',
        'normalised_url',
        'normalised_url_hash',
        'original_sku',
        'normalised_sku',
        'title',
        'error_code',
    ];

    /** @return BelongsTo<CatalogImport, $this> */
    public function catalogImport(): BelongsTo
    {
        return $this->belongsTo(CatalogImport::class);
    }

    /** @return HasMany<RedirectRow, $this> */
    public function sourceRedirectRows(): HasMany
    {
        return $this->hasMany(RedirectRow::class, 'source_url_id');
    }

    /** @return HasMany<RedirectRow, $this> */
    public function proposedRedirectRows(): HasMany
    {
        return $this->hasMany(RedirectRow::class, 'proposed_url_id');
    }

    /** @return BelongsToMany<RedirectRow, $this> */
    public function candidateForRows(): BelongsToMany
    {
        return $this->belongsToMany(RedirectRow::class, 'redirect_candidates', 'target_url_id', 'redirect_row_id')
            ->withPivot('position', 'match_score', 'evidence')
            ->withTimestamps();
    }
}
