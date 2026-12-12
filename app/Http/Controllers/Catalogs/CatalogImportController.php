<?php

namespace App\Http\Controllers\Catalogs;

use App\Actions\Catalogs\CsvCatalogReader;
use App\Http\Controllers\Controller;
use App\Http\Requests\Project\ImportCatalogueRequest;
use App\Models\Project;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class CatalogImportController extends Controller
{
    public function __construct(
       private readonly CsvCatalogReader $csvReader,
    ){}

    public function uploadCatalogs(ImportCatalogueRequest $request, Project $project) : array
    {
        $request->validated();

        $previewSource = $this->getPreview($request->source_csv);
        $previewTarget = $this->getPreview($request->target_csv);

        $disk = Storage::disk('b2');
        $directory = "imports/{$project->public_id}";
        $sourceKey = $disk->putFileAs(
            "{$directory}/source",
            $request->file('source_csv'),
            Str::uuid() . '.csv',
        );

        $targetKey = $disk->putFileAs(
            "{$directory}/target",
            $request->file('target_csv'),
            Str::uuid() . '.csv',
        );

        $sourceFile = $request->file('source_csv');
        $sourceRequestId = (string) Str::uuid();

        Cache::put(
            "catalog-upload:{$project->id}:{$sourceRequestId}",
            [
                'type' => 'source',
                'storage_key' => $sourceKey,
                'original_name' => $sourceFile->getClientOriginalName(),
                'file_bytes' => $sourceFile->getSize(),
                'file_sha256' => hash_file('sha256', $sourceFile->getPathname()),
            ],
            now()->addHour(),
        );

        $targetFile = $request->file('target_csv');
        $targetRequestId = (string) Str::uuid();

        Cache::put(
            "catalog-upload:{$project->id}:{$targetRequestId}",
            [
                'type' => 'target',
                'storage_key' => $targetKey,
                'original_name' => $targetFile->getClientOriginalName(),
                'file_bytes' => $targetFile->getSize(),
                'file_sha256' => hash_file('sha256', $targetFile->getPathname()),
            ],
            now()->addHour(),
        );

        return [
            'source' => [
                'key' => $sourceKey,
                'preview' => $previewSource,
                'request' => $sourceRequestId,
            ],
            'target' => [
                'key' => $targetKey,
                'preview' => $previewTarget,
                'request' => $targetRequestId,
            ],
        ];
    }

    private function getPreview(UploadedFile $file, int $rows = 5): array
    {
        $stream = fopen($file->getPathname(), 'rb');

        if ($stream === false) {
            throw new \RuntimeException('Unable to open CSV file');
        }

        try {
            return $this->csvReader
                ->readCsv($stream, $rows)
                ->current() ?? [];
        } finally {
            fclose($stream);
        }
    }
}
