export const redirectStatusLabels = {
    'auto-matched': 'Auto-matched',
    'needs-review': 'Needs review',
    conflict: 'Conflict',
    unmatched: 'Unmatched',
    confirmed: 'Manually confirmed',
    excluded: 'Excluded',
} as const;

export type RedirectStatus = keyof typeof redirectStatusLabels;
export type RedirectFilter = 'all' | RedirectStatus;

export type RedirectAddress = {
    path: string;
    host?: string;
};

export type RedirectMapRow = {
    id: string;
    source: RedirectAddress;
    destination?: RedirectAddress | null;
    sku?: string | null;
    method: string;
    similarity?: number | null;
    similarityTone?: 'high' | 'review';
    status: RedirectStatus;
};

export type RedirectMapSummary = {
    total: number;
    counts: Record<RedirectStatus, number>;
    coverage: number;
};

export const redirectMapColumns = [
    { id: 'source', label: 'Old URL', width: 215 },
    { id: 'destination', label: 'Suggested new URL', width: 235 },
    { id: 'sku', label: 'SKU', width: 88 },
    { id: 'method', label: 'Method', width: 112 },
    { id: 'similarity', label: 'Similarity', width: 90 },
    { id: 'status', label: 'Status', width: 135 },
] as const;

export type RedirectMapColumn = (typeof redirectMapColumns)[number]['id'];

export type RedirectMapSort = {
    column: RedirectMapColumn;
    direction: 'ascending' | 'descending';
};

export type RedirectMapSelection = {
    ids: readonly string[];
    onRowChange?: (row: RedirectMapRow, checked: boolean) => void;
    onPageChange?: (checked: boolean) => void;
    onConfirm?: () => void;
    onExclude?: () => void;
    onClear?: () => void;
};

export type RedirectMapPagination = {
    first: number;
    last: number;
    total: number;
    page: number;
    pageCount: number;
    pageSize: number;
    pageSizes?: readonly number[];
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
};
