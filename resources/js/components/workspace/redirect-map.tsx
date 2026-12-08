import {
    ChevronDown,
    Download,
    Search,
    Settings2,
    ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import {
    RedirectMapSummaryPanel,
    RedirectReviewNotice,
} from './redirect-map-summary';
import type { RedirectMapTableProps } from './redirect-map-table';
import {
    RedirectMapBulkActions,
    RedirectMapPager,
    RedirectMapTable,
} from './redirect-map-table';
import type {
    RedirectFilter,
    RedirectMapColumn,
    RedirectMapPagination,
    RedirectMapRow,
    RedirectMapSummary,
    RedirectStatus,
} from './redirect-map-types';
import { redirectMapColumns, redirectStatusLabels } from './redirect-map-types';
import type { WorkspaceHref } from './workspace-tabs';
import {
    WorkspaceActionLink,
    workspaceFocus,
    workspaceOutlineButton,
} from './workspace-ui';
import './workspace.css';

const statusFilters: RedirectFilter[] = [
    'all',
    ...(Object.keys(redirectStatusLabels) as RedirectStatus[]),
];

export type RedirectMapProps = {
    summary: RedirectMapSummary;
    rows: readonly RedirectMapRow[];
    activeFilter?: RedirectFilter;
    search?: string;
    resultCount?: number;
    review?: { criticalRows: number; href?: WorkspaceHref };
    pagination?: RedirectMapPagination;
    table?: Omit<RedirectMapTableProps, 'rows'>;
    onFilterChange?: (filter: RedirectFilter) => void;
    onSearchChange?: (query: string) => void;
    onColumnVisibilityChange?: (
        column: RedirectMapColumn,
        isVisible: boolean,
    ) => void;
};

export function RedirectMapActions({
    validationHref,
    exportHref,
}: {
    validationHref?: WorkspaceHref;
    exportHref?: WorkspaceHref;
}) {
    return (
        <div className="workspace-theme flex flex-wrap items-center gap-2">
            <WorkspaceActionLink href={validationHref}>
                <ShieldCheck aria-hidden="true" className="size-4" /> Validate
                map
            </WorkspaceActionLink>
            <WorkspaceActionLink href={exportHref} primary>
                <Download aria-hidden="true" className="size-4" /> Export
                redirects
            </WorkspaceActionLink>
        </div>
    );
}

export function RedirectMap({
    summary,
    rows,
    activeFilter = 'all',
    search = '',
    resultCount,
    review,
    pagination,
    table,
    onFilterChange,
    onSearchChange,
    onColumnVisibilityChange,
}: RedirectMapProps) {
    const displayedResults = resultCount ?? pagination?.total ?? rows.length;

    return (
        <div className="workspace-theme @container flex min-w-0 flex-col gap-[22px] text-(--workspace-ink)">
            <RedirectMapSummaryPanel
                summary={summary}
                onFilterChange={onFilterChange}
            />
            {review && (
                <RedirectReviewNotice
                    needsReview={summary.counts['needs-review']}
                    criticalRows={review.criticalRows}
                    href={review.href}
                />
            )}
            <section
                aria-label="Redirect map"
                className="min-w-0 overflow-hidden rounded-md border border-(--workspace-line) bg-(--workspace-surface)"
            >
                <div
                    role="group"
                    aria-label="Filter by redirect status"
                    className="flex gap-1 overflow-x-auto border-b border-(--workspace-line) px-3.5"
                >
                    {statusFilters.map((filter) => {
                        const count =
                            filter === 'all'
                                ? summary.total
                                : summary.counts[filter];

                        return (
                            <button
                                key={filter}
                                type="button"
                                aria-pressed={filter === activeFilter}
                                disabled={!onFilterChange}
                                onClick={() => onFilterChange?.(filter)}
                                className={cn(
                                    'group inline-flex min-h-[46px] shrink-0 items-center gap-1.5 border-b-2 border-transparent px-2.5 text-[11px] whitespace-nowrap text-(--workspace-muted) enabled:cursor-pointer aria-pressed:border-(--workspace-accent) aria-pressed:font-semibold aria-pressed:text-(--workspace-accent)',
                                    workspaceFocus,
                                )}
                            >
                                {filter === 'all'
                                    ? 'All'
                                    : redirectStatusLabels[filter]}
                                <span className="rounded-xs bg-(--workspace-hover) px-1 text-[10px] text-(--workspace-muted) tabular-nums group-aria-pressed:bg-(--workspace-accent-soft) group-aria-pressed:text-(--workspace-accent)">
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-(--workspace-line) px-4 py-3">
                    <div className="relative w-full @min-[560px]:max-w-[310px]">
                        <Search
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-(--workspace-muted)"
                        />
                        <Input
                            type="search"
                            aria-label="Search URLs, titles or SKU"
                            placeholder="Search URLs, titles or SKU…"
                            value={search}
                            disabled={!onSearchChange}
                            onChange={(event) =>
                                onSearchChange?.(event.currentTarget.value)
                            }
                            className="h-8 border-(--workspace-line) bg-(--workspace-surface) pl-8 text-base shadow-none placeholder:text-(--workspace-muted) focus-visible:border-(--workspace-accent) focus-visible:ring-(--workspace-accent)/20 disabled:opacity-100 sm:text-xs dark:bg-(--workspace-surface)"
                        />
                    </div>
                    <div className="ml-auto flex items-center gap-2.5">
                        <p
                            aria-live="polite"
                            className="text-[11px] whitespace-nowrap text-(--workspace-muted)"
                        >
                            {displayedResults}{' '}
                            {displayedResults === 1 ? 'result' : 'results'}
                        </p>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={!onColumnVisibilityChange}
                                    className={cn(
                                        'gap-2 text-xs disabled:opacity-100',
                                        workspaceOutlineButton,
                                    )}
                                >
                                    <Settings2
                                        aria-hidden="true"
                                        className="size-3.5"
                                    />{' '}
                                    Columns{' '}
                                    <ChevronDown
                                        aria-hidden="true"
                                        className="size-3"
                                    />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                align="end"
                                className="workspace-theme min-w-44 border-(--workspace-line) bg-(--workspace-surface) text-(--workspace-ink)"
                            >
                                <DropdownMenuLabel>
                                    Visible columns
                                </DropdownMenuLabel>
                                {redirectMapColumns.map(({ id, label }) => (
                                    <DropdownMenuCheckboxItem
                                        key={id}
                                        checked={
                                            table?.visibleColumns?.includes(
                                                id,
                                            ) ?? true
                                        }
                                        onCheckedChange={(checked) =>
                                            onColumnVisibilityChange?.(
                                                id,
                                                checked,
                                            )
                                        }
                                        onSelect={(event) =>
                                            event.preventDefault()
                                        }
                                    >
                                        {label}
                                    </DropdownMenuCheckboxItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                {table?.selection && table.selection.ids.length > 0 && (
                    <RedirectMapBulkActions selection={table.selection} />
                )}
                <RedirectMapTable {...table} rows={rows} />
                {pagination && <RedirectMapPager pagination={pagination} />}
            </section>
            <div className="-mt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-(--workspace-muted)">
                <p className="flex items-start gap-1.5">
                    <ShieldCheck
                        aria-hidden="true"
                        className="size-3.5 shrink-0"
                    />{' '}
                    Only manually confirmed, conflict-free redirects are
                    included in export.
                </p>
                <p className="sm:ml-auto">
                    Similarity indicates how closely the pages match.
                </p>
            </div>
        </div>
    );
}
