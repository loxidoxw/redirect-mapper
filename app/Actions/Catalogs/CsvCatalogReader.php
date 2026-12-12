<?php

namespace App\Actions\Catalogs;

class CsvCatalogReader
{
  public function readCsv($file, int $rows): \Generator{
    $batch = [];

    for ($i = 0; $i < $rows; $i++) {
        $batch[] = fgetcsv($file, escape: '');
        if (count($batch) >= $rows) {
            yield $batch;

            $batch = [];
        }
    }

      if (!empty($batch)) {
          yield $batch;
      }
  }
}
