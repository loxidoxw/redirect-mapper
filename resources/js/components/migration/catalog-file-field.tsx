import {
    AlertCircle,
    Check,
    CloudUpload,
    FileSpreadsheet,
    LoaderCircle,
} from 'lucide-react';
import type { DragEvent } from 'react';
import { useId, useRef, useState } from 'react';
import { Alert } from '@/components/ui/alert';
import { cn } from '@/lib/utils';

type CatalogPreview = {
    columns: readonly string[];
    rows: readonly (readonly string[])[];
    totalRows: number;
};

export type CatalogFile = {
    name: string;
    sizeBytes?: number;
} & (
    | { status: 'selected' | 'reading' }
    | { status: 'ready'; preview: CatalogPreview }
    | { status: 'error'; message: string }
);

function CatalogPreviewTable({
    preview,
    caption,
}: {
    preview: CatalogPreview;
    caption: string;
}) {
    const columns = preview.columns.slice(0, 3);
    const rows = preview.rows.slice(0, 3);

    return (
        <div className="overflow-hidden rounded-md border border-(--workspace-line)">
            <table className="w-full table-fixed text-left text-[11px]">
                <caption className="sr-only">{caption}</caption>
                <thead className="border-b border-(--workspace-line) bg-(--workspace-hover) text-(--workspace-muted)">
                    <tr>
                        {columns.map((column, index) => (
                            <th
                                key={index}
                                scope="col"
                                title={column}
                                className="truncate px-2.5 py-2 font-medium"
                            >
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-(--workspace-line)">
                    {rows.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            {columns.map((_, columnIndex) => (
                                <td
                                    key={columnIndex}
                                    title={row[columnIndex]}
                                    className="truncate px-2.5 py-2"
                                >
                                    {row[columnIndex]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <p className="border-t border-(--workspace-line) px-2.5 py-2 text-[10px] text-(--workspace-muted)">
                Showing {rows.length} of {preview.totalRows} rows
            </p>
        </div>
    );
}

export function CatalogFileField({
    label,
    name,
    catalog,
    disabled,
    onFileSelect,
}: {
    label: string;
    name: string;
    catalog?: CatalogFile | null;
    disabled: boolean;
    onFileSelect?: (file: File) => void;
}) {
    const input = useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = useState<File>();
    const fieldId = useId();
    const labelId = `${fieldId}-label`;
    const descriptionId = `${fieldId}-description`;
    const errorId = `${fieldId}-error`;
    const display =
        catalog === undefined && selectedFile
            ? {
                  name: selectedFile.name,
                  sizeBytes: selectedFile.size,
                  status: 'selected' as const,
              }
            : catalog;
    const preview = display?.status === 'ready' ? display.preview : undefined;
    const error = display?.status === 'error' ? display.message : undefined;
    const reading = display?.status === 'reading';
    const size =
        display?.sizeBytes == null
            ? undefined
            : `${(display.sizeBytes / 1024).toFixed(1)} KB`;

    function selectFile(file: File | undefined) {
        setSelectedFile(file);
        if (file) {
            onFileSelect?.(file);
        }
    }

    function handleDrop(event: DragEvent<HTMLLabelElement>) {
        event.preventDefault();
        const file = event.dataTransfer.files[0];
        if (disabled || reading || !file || !input.current) {
            return;
        }

        const selection = new DataTransfer();
        selection.items.add(file);
        input.current.files = selection.files;
        selectFile(file);
    }

    return (
        <section
            aria-labelledby={labelId}
            className="grid min-w-0 content-start gap-3"
        >
            <h3 id={labelId} className="text-[13px] font-semibold">
                {label}
            </h3>
            <label
                htmlFor={fieldId}
                onDragOver={(event) => event.preventDefault()}
                onDrop={handleDrop}
                className={cn(
                    'relative flex min-h-44 min-w-0 flex-col items-center justify-center gap-2 rounded-md border border-dashed border-(--workspace-line) bg-(--workspace-sidebar) px-3 py-6 text-center focus-within:ring-2 focus-within:ring-(--workspace-accent)/40 @min-[520px]:min-h-[190px]',
                    disabled || reading
                        ? 'cursor-wait'
                        : 'cursor-pointer hover:border-(--workspace-accent)',
                    display && 'border-solid',
                    preview && 'border-(--workspace-green)/35',
                    error && 'border-(--workspace-red)/50',
                )}
            >
                <input
                    ref={input}
                    id={fieldId}
                    name={name}
                    type="file"
                    accept=".csv,text/csv"
                    aria-labelledby={labelId}
                    aria-describedby={
                        error ? `${descriptionId} ${errorId}` : descriptionId
                    }
                    aria-invalid={Boolean(error)}
                    disabled={disabled || reading}
                    onChange={(event) =>
                        selectFile(event.currentTarget.files?.[0])
                    }
                    className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-wait"
                />
                {reading ? (
                    <LoaderCircle
                        aria-hidden="true"
                        className="mb-1 size-7 text-(--workspace-accent) motion-safe:animate-spin"
                    />
                ) : display ? (
                    <FileSpreadsheet
                        aria-hidden="true"
                        className="mb-1 size-7 text-(--workspace-accent)"
                    />
                ) : (
                    <CloudUpload
                        aria-hidden="true"
                        className="mb-1 size-7 text-(--workspace-accent)"
                    />
                )}
                <span className="max-w-full text-xs font-semibold wrap-anywhere">
                    {display?.name ?? 'Drop your CSV here'}
                </span>
                <span
                    id={descriptionId}
                    className="flex flex-wrap justify-center gap-x-1.5 text-[11px] text-(--workspace-muted)"
                >
                    {size && <span>{size}</span>}
                    {size && preview && <span aria-hidden="true">·</span>}
                    {preview && <span>{preview.totalRows} rows</span>}
                    {!display && 'or click to browse files'}
                </span>
                {reading && (
                    <span
                        role="status"
                        className="text-[11px] text-(--workspace-muted)"
                    >
                        Reading CSV…
                    </span>
                )}
                {preview && (
                    <span
                        role="status"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-(--workspace-green)"
                    >
                        <Check aria-hidden="true" className="size-3" /> Imported
                        successfully
                    </span>
                )}
                {error && (
                    <span className="text-[11px] font-medium text-(--workspace-red)">
                        Review this file
                    </span>
                )}
            </label>
            {error && (
                <Alert
                    id={errorId}
                    className="border-(--workspace-red)/20 bg-(--workspace-red-soft) px-3 py-2 text-xs text-(--workspace-red)"
                >
                    <AlertCircle aria-hidden="true" />
                    <p>{error}</p>
                </Alert>
            )}
            {preview && preview.columns.length > 0 && (
                <CatalogPreviewTable
                    caption={`${label} preview`}
                    preview={preview}
                />
            )}
        </section>
    );
}
