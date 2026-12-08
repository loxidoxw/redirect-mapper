import {
    ArrowDown,
    ArrowRight,
    ArrowUp,
    CheckCheck,
    ChevronLeft,
    ChevronRight,
    Ellipsis,
    Filter,
    Info,
    Pencil,
    X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import type {
    RedirectAddress,
    RedirectMapColumn,
    RedirectMapPagination,
    RedirectMapRow,
    RedirectMapSelection,
    RedirectMapSort,
} from './redirect-map-types';
import { redirectMapColumns } from './redirect-map-types';
import {
    RedirectStatusBadge,
    workspaceFocus,
    workspaceOutlineButton,
} from './workspace-ui';

export type RedirectMapTableProps = {
    rows: readonly RedirectMapRow[];
    visibleColumns?: readonly RedirectMapColumn[];
    sort?: RedirectMapSort;
    selection?: RedirectMapSelection;
    focusedRowId?: string;
    onSort?: (column: RedirectMapColumn) => void;
    onShowDetails?: (row: RedirectMapRow) => void;
    onEdit?: (row: RedirectMapRow) => void;
    onClearFilters?: () => void;
    renderRowMenu?: (row: RedirectMapRow) => ReactNode;
};

const checkboxClass =
    'size-3.5 border-(--workspace-muted) bg-(--workspace-surface) data-[state=checked]:border-(--workspace-accent) data-[state=checked]:bg-(--workspace-accent) data-[state=checked]:text-(--workspace-on-accent) data-[state=indeterminate]:border-(--workspace-accent) data-[state=indeterminate]:bg-(--workspace-accent-soft) data-[state=indeterminate]:text-(--workspace-accent)';

function RedirectUrl({
    address,
    onOpen,
}: {
    address: RedirectAddress;
    onOpen?: () => void;
}) {
    const url = (
        <code className="block truncate font-mono text-xs" title={address.path}>
            {address.path}
        </code>
    );

    return (
        <div className="min-w-0">
            {onOpen ? (
                <button
                    type="button"
                    className={cn(
                        'block max-w-full cursor-pointer rounded-sm text-left hover:underline',
                        workspaceFocus,
                    )}
                    onClick={onOpen}
                >
                    {url}
                </button>
            ) : (
                url
            )}
            {address.host && (
                <span
                    className="mt-1 block truncate text-[10px] text-(--workspace-muted)"
                    title={address.host}
                >
                    {address.host}
                </span>
            )}
        </div>
    );
}

function RedirectCell({
    column,
    row,
    onShowDetails,
}: {
    column: RedirectMapColumn;
    row: RedirectMapRow;
    onShowDetails?: RedirectMapTableProps['onShowDetails'];
}) {
    switch (column) {
        case 'source':
            return (
                <RedirectUrl
                    address={row.source}
                    onOpen={
                        onShowDetails ? () => onShowDetails(row) : undefined
                    }
                />
            );
        case 'destination':
            return (
                <div className="flex min-w-0 items-center gap-2.5">
                    <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 shrink-0 text-(--workspace-muted)"
                    />
                    {row.destination ? (
                        <RedirectUrl address={row.destination} />
                    ) : (
                        <span className="text-[11px] text-(--workspace-muted)">
                            No destination
                        </span>
                    )}
                </div>
            );
        case 'sku':
            return (
                <code
                    className="font-mono text-[11px]"
                    title={row.sku ?? undefined}
                >
                    {row.sku || '—'}
                </code>
            );
        case 'method':
            return (
                <span
                    className="text-[11px] text-(--workspace-muted)"
                    title={row.method}
                >
                    {row.method}
                </span>
            );
        case 'similarity':
            return (
                <span
                    className={cn(
                        'text-xs text-(--workspace-muted) tabular-nums',
                        row.similarityTone === 'high' &&
                            'text-(--workspace-green)',
                        row.similarityTone === 'review' &&
                            'text-(--workspace-amber)',
                    )}
                >
                    {row.similarity == null ? '—' : `${row.similarity}%`}
                </span>
            );
        case 'status':
            return <RedirectStatusBadge status={row.status} />;
    }
}

export function RedirectMapTable({
    rows,
    visibleColumns,
    sort,
    selection,
    focusedRowId,
    onSort,
    onShowDetails,
    onEdit,
    onClearFilters,
    renderRowMenu,
}: RedirectMapTableProps) {
    const columns = redirectMapColumns.filter(
        ({ id }) => !visibleColumns || visibleColumns.includes(id),
    );
    const selectedIds = new Set(selection?.ids);
    const pageSelectedCount = rows.filter(({ id }) =>
        selectedIds.has(id),
    ).length;
    const pageChecked =
        pageSelectedCount > 0 &&
        (pageSelectedCount === rows.length || 'indeterminate');

    return (
        <div
            role="region"
            aria-label="Redirect URLs"
            tabIndex={0}
            className={cn('max-h-[690px] overflow-auto', workspaceFocus)}
        >
            <table
                className="w-full table-fixed text-left text-xs"
                style={{
                    minWidth: columns.reduce(
                        (width, column) => width + column.width,
                        113,
                    ),
                }}
            >
                <colgroup>
                    <col className="w-11" />
                    {columns.map(({ id, width }) => (
                        <col key={id} style={{ width }} />
                    ))}
                    <col className="w-[69px]" />
                </colgroup>
                <thead className="sticky top-0 z-10 bg-(--workspace-hover) text-[11px] text-(--workspace-muted)">
                    <tr className="border-b border-(--workspace-line)">
                        <th scope="col" className="h-[37px] pl-4">
                            <Checkbox
                                aria-label="Select all rows on this page"
                                checked={pageChecked}
                                disabled={
                                    !selection?.onPageChange ||
                                    rows.length === 0
                                }
                                onCheckedChange={(checked) =>
                                    selection?.onPageChange?.(checked === true)
                                }
                                className={checkboxClass}
                            />
                        </th>
                        {columns.map(({ id, label }) => {
                            const direction =
                                sort?.column === id
                                    ? sort.direction
                                    : undefined;
                            const DirectionIcon =
                                direction === 'ascending' ? ArrowUp : ArrowDown;
                            const heading = (
                                <>
                                    {label}
                                    {id === 'similarity' && (
                                        <Info
                                            aria-hidden="true"
                                            className="size-3"
                                        />
                                    )}
                                    {direction && (
                                        <DirectionIcon
                                            aria-hidden="true"
                                            className="size-3"
                                        />
                                    )}
                                </>
                            );

                            return (
                                <th
                                    key={id}
                                    scope="col"
                                    aria-sort={direction}
                                    className="px-3 font-medium"
                                >
                                    {onSort ? (
                                        <button
                                            type="button"
                                            onClick={() => onSort(id)}
                                            className={cn(
                                                'inline-flex cursor-pointer items-center gap-1 rounded-sm text-left hover:text-(--workspace-accent)',
                                                workspaceFocus,
                                            )}
                                        >
                                            {heading}
                                        </button>
                                    ) : (
                                        <span className="inline-flex items-center gap-1">
                                            {heading}
                                        </span>
                                    )}
                                </th>
                            );
                        })}
                        <th scope="col">
                            <span className="sr-only">Row actions</span>
                        </th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-(--workspace-line)">
                    {rows.map((row) => {
                        const menu = renderRowMenu?.(row);

                        return (
                            <tr
                                key={row.id}
                                className={cn(
                                    'h-[61px] hover:bg-(--workspace-hover)',
                                    selectedIds.has(row.id) &&
                                        'bg-(--workspace-accent-soft)',
                                    focusedRowId === row.id &&
                                        'bg-(--workspace-hover) shadow-[inset_3px_0_var(--workspace-accent)]',
                                )}
                            >
                                <td className="pl-4">
                                    <Checkbox
                                        aria-label={`Select ${row.source.path}`}
                                        checked={selectedIds.has(row.id)}
                                        disabled={!selection?.onRowChange}
                                        onCheckedChange={(checked) =>
                                            selection?.onRowChange?.(
                                                row,
                                                checked === true,
                                            )
                                        }
                                        className={checkboxClass}
                                    />
                                </td>
                                {columns.map(({ id }) => (
                                    <td key={id} className="truncate px-3 py-2">
                                        <RedirectCell
                                            column={id}
                                            row={row}
                                            onShowDetails={onShowDetails}
                                        />
                                    </td>
                                ))}
                                <td className="pr-2">
                                    <div className="flex items-center justify-end gap-0.5">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            aria-label={`Change destination for ${row.source.path}`}
                                            disabled={!onEdit}
                                            onClick={() => onEdit?.(row)}
                                            className="size-7 text-(--workspace-muted) hover:bg-(--workspace-accent-soft) hover:text-(--workspace-accent)"
                                        >
                                            <Pencil
                                                aria-hidden="true"
                                                className="size-3.5"
                                            />
                                        </Button>
                                        {menu ? (
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        aria-label={`More actions for ${row.source.path}`}
                                                        className="size-7 text-(--workspace-muted) hover:bg-(--workspace-accent-soft) hover:text-(--workspace-accent)"
                                                    >
                                                        <Ellipsis
                                                            aria-hidden="true"
                                                            className="size-4"
                                                        />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent
                                                    align="end"
                                                    className="workspace-theme border-(--workspace-line) bg-(--workspace-surface) text-(--workspace-ink)"
                                                >
                                                    {menu}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        ) : (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                aria-label={`More actions for ${row.source.path}`}
                                                disabled
                                                className="size-7 text-(--workspace-muted)"
                                            >
                                                <Ellipsis
                                                    aria-hidden="true"
                                                    className="size-4"
                                                />
                                            </Button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            {rows.length === 0 && (
                <div className="grid justify-items-center gap-2 px-4 py-10 text-center">
                    <Filter
                        aria-hidden="true"
                        className="size-5 text-(--workspace-muted)"
                    />
                    <h2 className="text-sm font-semibold">No matching URLs</h2>
                    <p className="text-xs text-(--workspace-muted)">
                        Try a different search or status filter.
                    </p>
                    {onClearFilters && (
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={onClearFilters}
                            className={cn('mt-2', workspaceOutlineButton)}
                        >
                            Clear filters
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
}

export function RedirectMapBulkActions({
    selection,
}: {
    selection: RedirectMapSelection;
}) {
    return (
        <div className="flex flex-wrap items-center gap-2 border-b border-(--workspace-line) bg-(--workspace-accent-soft) px-4 py-2 text-xs text-(--workspace-accent)">
            <strong className="mr-2 font-semibold" aria-live="polite">
                {selection.ids.length} selected
            </strong>
            <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!selection.onConfirm}
                onClick={selection.onConfirm}
                className={workspaceOutlineButton}
            >
                <CheckCheck aria-hidden="true" className="size-3.5" /> Confirm
                selected
            </Button>
            <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={!selection.onExclude}
                onClick={selection.onExclude}
                className={workspaceOutlineButton}
            >
                Exclude selected
            </Button>
            <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Clear selection"
                disabled={!selection.onClear}
                onClick={selection.onClear}
                className="ml-auto size-7 hover:bg-(--workspace-hover)"
            >
                <X aria-hidden="true" className="size-4" />
            </Button>
        </div>
    );
}

export function RedirectMapPager({
    pagination,
}: {
    pagination: RedirectMapPagination;
}) {
    const {
        first,
        last,
        total,
        page,
        pageCount,
        pageSize,
        pageSizes = [10, 20, 50],
        onPageChange,
        onPageSizeChange,
    } = pagination;
    const sizeOptions = pageSizes.includes(pageSize)
        ? pageSizes
        : [pageSize, ...pageSizes];

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--workspace-line) px-4 py-3 text-[11px] text-(--workspace-muted)">
            <p>
                {first}–{last} of {total} URLs
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
                <label className="flex items-center gap-1.5">
                    Rows per page
                    <select
                        value={pageSize}
                        disabled={!onPageSizeChange}
                        onChange={(event) =>
                            onPageSizeChange?.(
                                Number(event.currentTarget.value),
                            )
                        }
                        className={cn(
                            'h-7 rounded-sm border border-(--workspace-line) bg-(--workspace-surface) px-1.5 text-(--workspace-ink)',
                            workspaceFocus,
                        )}
                    >
                        {sizeOptions.map((size) => (
                            <option key={size} value={size}>
                                {size}
                            </option>
                        ))}
                    </select>
                </label>
                <span>
                    Page {page} of {pageCount}
                </span>
                <div className="flex items-center gap-1">
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Previous page"
                        disabled={!onPageChange || page <= 1}
                        onClick={() => onPageChange?.(page - 1)}
                        className={cn('size-7', workspaceOutlineButton)}
                    >
                        <ChevronLeft
                            aria-hidden="true"
                            className="size-[15px]"
                        />
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Next page"
                        disabled={!onPageChange || page >= pageCount}
                        onClick={() => onPageChange?.(page + 1)}
                        className={cn('size-7', workspaceOutlineButton)}
                    >
                        <ChevronRight
                            aria-hidden="true"
                            className="size-[15px]"
                        />
                    </Button>
                </div>
            </div>
        </div>
    );
}
