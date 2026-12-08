import { Link } from '@inertiajs/react';
import { ArrowRight, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { RedirectFilter, RedirectMapSummary } from './redirect-map-types';
import type { WorkspaceHref } from './workspace-tabs';
import { redirectStatusDots, workspaceFocus } from './workspace-ui';

const summaryItems = [
    { filter: 'all', label: 'Total URLs' },
    { filter: 'auto-matched', label: 'Auto-matched' },
    { filter: 'needs-review', label: 'Needs review' },
    { filter: 'conflict', label: 'Conflicts' },
    { filter: 'unmatched', label: 'Unmatched' },
] as const;

export function RedirectMapSummaryPanel({
    summary,
    onFilterChange,
}: {
    summary: RedirectMapSummary;
    onFilterChange?: (filter: RedirectFilter) => void;
}) {
    return (
        <section
            aria-label="Redirect map summary"
            className="grid grid-cols-3 overflow-hidden rounded-md border border-(--workspace-line) bg-(--workspace-surface) @min-[850px]:grid-cols-[repeat(5,minmax(0,1fr))_minmax(0,1.15fr)] @min-[850px]:py-[17px]"
        >
            {summaryItems.map(({ filter, label }) => {
                const count =
                    filter === 'all' ? summary.total : summary.counts[filter];

                return (
                    <button
                        key={filter}
                        type="button"
                        disabled={!onFilterChange}
                        onClick={() => onFilterChange?.(filter)}
                        className={cn(
                            'flex min-w-0 flex-col items-start border-r border-b border-(--workspace-line) px-2.5 py-3.5 text-left enabled:cursor-pointer enabled:hover:bg-(--workspace-hover) nth-3:border-r-0 nth-[n+4]:border-b-0 sm:px-4 @min-[850px]:border-b-0 @min-[850px]:py-0 @min-[850px]:nth-3:border-r',
                            workspaceFocus,
                        )}
                    >
                        <span className="flex min-h-8 items-center gap-1.5 text-[11px] leading-tight text-(--workspace-muted) @min-[850px]:min-h-5">
                            {filter !== 'all' && (
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        'size-1.5 shrink-0 rounded-full',
                                        redirectStatusDots[filter],
                                    )}
                                />
                            )}
                            {label}
                        </span>
                        <strong className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums">
                            {count}
                        </strong>
                    </button>
                );
            })}
            <div className="min-w-0 px-2.5 py-3.5 sm:px-4 @min-[850px]:py-0">
                <p className="flex min-h-8 items-center justify-between gap-1 text-[11px] leading-tight text-(--workspace-muted) @min-[850px]:min-h-5">
                    Matching coverage
                    <Info
                        aria-hidden="true"
                        className="hidden size-3.5 shrink-0 sm:block"
                    />
                </p>
                <strong className="mt-1.5 block text-xl font-semibold tracking-tight tabular-nums">
                    {summary.coverage}%
                </strong>
                <progress
                    aria-label="Matching coverage"
                    className="block h-[3px] w-full appearance-none overflow-hidden rounded-full bg-(--workspace-hover) [&::-moz-progress-bar]:bg-(--workspace-accent) [&::-webkit-progress-bar]:bg-(--workspace-hover) [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-(--workspace-accent)"
                    value={summary.coverage}
                    max={100}
                />
            </div>
        </section>
    );
}

export function RedirectReviewNotice({
    needsReview,
    criticalRows,
    href,
}: {
    needsReview: number;
    criticalRows: number;
    href?: WorkspaceHref;
}) {
    return (
        <aside
            aria-label="Review summary"
            className="flex items-start gap-2.5 rounded-md border border-(--workspace-amber)/20 bg-(--workspace-amber-soft) px-3.5 py-3 text-xs leading-relaxed text-(--workspace-amber)"
        >
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <p>
                <strong className="font-semibold">Review pending.</strong>{' '}
                {needsReview}{' '}
                {needsReview === 1 ? 'match needs' : 'matches need'} review.{' '}
                {criticalRows} {criticalRows === 1 ? 'row has' : 'rows have'}{' '}
                critical issues.
                {href && (
                    <Link
                        href={href}
                        className={cn(
                            'inline-flex items-center gap-1.5 rounded-sm font-semibold underline underline-offset-2 max-sm:mt-1 max-sm:flex max-sm:w-fit sm:ml-3',
                            workspaceFocus,
                        )}
                    >
                        Review issues{' '}
                        <ArrowRight
                            aria-hidden="true"
                            className="size-[13px]"
                        />
                    </Link>
                )}
            </p>
        </aside>
    );
}
