import {
    ArrowRight,
    ArrowUpRight,
    Check,
    GitBranch,
    ShieldCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LandingAction } from './landing-ui';

const previewFilters = ['All URLs', 'Needs review'] as const;
type PreviewFilter = (typeof previewFilters)[number];

const statusColors = {
    'Auto-matched': 'bg-(--landing-green-soft) text-(--landing-green)',
    'Needs review': 'bg-(--landing-amber-soft) text-(--landing-amber)',
    Conflict: 'bg-(--landing-red-soft) text-(--landing-red)',
    Confirmed: 'bg-(--landing-green-soft) text-(--landing-green)',
};

type PreviewRow = {
    id: string;
    source: string;
    destination: string;
    method: string;
    status: keyof typeof statusColors;
};

type PreviewCounts = {
    source: number;
    matched: number;
    needsReview: number;
    confirmed: number;
};

export type LandingPreviewProps = {
    demoHref?: string;
    counts?: PreviewCounts;
    rows?: readonly PreviewRow[];
    activeFilter?: PreviewFilter;
    onFilterChange?: (filter: PreviewFilter) => void;
    onConfirm?: (row: PreviewRow) => void;
};

const exampleRows: readonly PreviewRow[] = [
    {
        id: 'chair',
        source: '/products/arc-lounge-chair',
        destination: '/products/arc-lounge-chair',
        method: 'Exact SKU',
        status: 'Auto-matched',
    },
    {
        id: 'table',
        source: '/products/oak-dining-table',
        destination: '/products/gather-dining-table',
        method: 'Exact SKU',
        status: 'Auto-matched',
    },
    {
        id: 'sofa',
        source: '/products/linen-sofa-natural',
        destination: '/products/haven-sofa',
        method: 'Title similarity',
        status: 'Needs review',
    },
    {
        id: 'vase',
        source: '/products/ceramic-vase-01',
        destination: '/products/form-vase',
        method: 'Exact SKU',
        status: 'Conflict',
    },
    {
        id: 'lamp',
        source: '/products/floor-lamp-black',
        destination: '/products/line-floor-lamp',
        method: 'Exact SKU',
        status: 'Auto-matched',
    },
    {
        id: 'throw',
        source: '/products/wool-throw-grey',
        destination: '/products/merino-throw',
        method: 'Title similarity',
        status: 'Needs review',
    },
];

export function LandingStatusBadge({
    status,
}: {
    status: PreviewRow['status'];
}) {
    return (
        <Badge
            className={cn(
                'border-transparent px-2 py-0.5 text-[10px]',
                statusColors[status],
            )}
        >
            {status}
        </Badge>
    );
}

export function LandingPreview({
    demoHref,
    rows = exampleRows,
    counts = { source: 36, matched: 27, needsReview: 5, confirmed: 0 },
    activeFilter = 'All URLs',
    onFilterChange,
    onConfirm,
}: LandingPreviewProps) {
    const summary = [
        { label: 'Source URLs', count: counts.source },
        { label: 'Auto-matched', count: counts.matched },
        {
            label: 'Needs review',
            count: counts.needsReview,
            color: 'text-(--landing-amber)',
        },
        {
            label: 'Confirmed here',
            count: counts.confirmed,
            color: 'text-(--landing-green)',
        },
    ];

    return (
        <section
            aria-label="Redirect map preview"
            className="mx-2.5 max-w-[1180px] rounded-[9px] bg-[radial-gradient(var(--landing-line)_0.6px,transparent_0.6px)] bg-size-[12px_12px] px-1.5 pt-2.5 pb-4 md:mx-auto md:px-[35px] md:pb-[35px]"
        >
            <div className="overflow-hidden rounded-lg border border-(--landing-line) bg-(--landing-surface) shadow-[0_10px_40px_#27233d0c,0_1px_4px_#27233d08]">
                <div className="flex items-center justify-between gap-2 border-b border-(--landing-line) p-3 md:px-5 md:py-[15px]">
                    <div className="flex items-center gap-2 text-[10px] md:gap-3 md:text-[11px]">
                        <span className="grid size-[26px] shrink-0 place-items-center rounded-[5px] bg-(--landing-accent-soft) text-(--landing-accent)">
                            <GitBranch aria-hidden="true" className="size-4" />
                        </span>
                        <strong className="font-semibold">
                            Form &amp; Field
                        </strong>
                        <span
                            aria-hidden="true"
                            className="text-(--landing-muted)"
                        >
                            /
                        </span>
                        <span className="text-(--landing-muted)">
                            Redirect map
                        </span>
                    </div>
                    <Badge
                        variant="outline"
                        className="rounded border-(--landing-line) text-[9px] text-(--landing-muted) md:text-[10px]"
                    >
                        Interactive preview
                    </Badge>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-(--landing-line) px-3.5 py-[18px] md:justify-start md:gap-[45px] md:px-6 md:py-[21px]">
                    <dl className="flex grow flex-wrap justify-between gap-4 md:grow-0 md:gap-[45px]">
                        {summary.map(({ label, count, color }) => (
                            <div
                                key={label}
                                className="flex flex-col gap-1 md:gap-2"
                            >
                                <dt className="text-[10px] text-(--landing-muted)">
                                    {label}
                                </dt>
                                <dd
                                    className={cn(
                                        'text-[21px] font-medium tabular-nums md:text-[23px]',
                                        color,
                                    )}
                                >
                                    {count}
                                </dd>
                            </div>
                        ))}
                    </dl>
                    <LandingAction
                        href={demoHref}
                        className="hidden h-8 gap-2 text-[10px] md:ml-auto md:inline-flex"
                    >
                        Open full workspace{' '}
                        <ArrowUpRight
                            aria-hidden="true"
                            className="size-[13px]"
                        />
                    </LandingAction>
                </div>
                <div className="flex flex-wrap items-center gap-x-[18px] border-b border-(--landing-line) px-3.5 md:px-[22px]">
                    {previewFilters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            aria-pressed={activeFilter === filter}
                            disabled={!onFilterChange}
                            onClick={() => onFilterChange?.(filter)}
                            className="border-b-2 border-transparent py-3 text-[11px] text-(--landing-muted) focus-visible:outline-2 focus-visible:outline-(--landing-accent) enabled:cursor-pointer aria-pressed:border-(--landing-accent) aria-pressed:text-(--landing-accent)"
                        >
                            {filter}
                        </button>
                    ))}
                    {onConfirm && (
                        <p className="ml-auto text-[10px] text-(--landing-muted)">
                            Click a checkmark to try approval
                        </p>
                    )}
                </div>
                <div
                    role="region"
                    aria-label="Redirect map rows"
                    tabIndex={0}
                    className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--landing-accent)"
                >
                    <table className="w-full min-w-[690px] text-left text-[11px]">
                        <thead className="border-b border-(--landing-line) bg-(--landing-panel) text-[10px] text-(--landing-muted)">
                            <tr>
                                <th
                                    scope="col"
                                    className="px-4 py-[11px] font-medium md:px-5"
                                >
                                    Old URL
                                </th>
                                <td />
                                <th
                                    scope="col"
                                    className="px-4 py-[11px] font-medium md:px-5"
                                >
                                    Suggested new URL
                                </th>
                                <th
                                    scope="col"
                                    className="px-4 py-[11px] font-medium md:px-5"
                                >
                                    Method
                                </th>
                                <th
                                    scope="col"
                                    className="px-4 py-[11px] font-medium md:px-5"
                                >
                                    Status
                                </th>
                                <th scope="col">
                                    <span className="sr-only">Approval</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-(--landing-line)">
                            {rows.map((row) => (
                                <tr key={row.id} className="h-11 md:h-[49px]">
                                    <td className="px-4 font-mono md:px-5">
                                        {row.source}
                                    </td>
                                    <td className="text-(--landing-muted)">
                                        <ArrowRight
                                            aria-hidden="true"
                                            className="size-[13px]"
                                        />
                                    </td>
                                    <td className="px-4 font-mono md:px-5">
                                        {row.destination}
                                    </td>
                                    <td className="px-4 text-(--landing-muted) md:px-5">
                                        {row.method}
                                    </td>
                                    <td className="px-4 md:px-5">
                                        <LandingStatusBadge
                                            status={row.status}
                                        />
                                    </td>
                                    <td className="pr-4 md:pr-5">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            aria-label={`Confirm ${row.source}`}
                                            aria-pressed={
                                                row.status === 'Confirmed'
                                            }
                                            disabled={
                                                !onConfirm ||
                                                row.status === 'Conflict'
                                            }
                                            onClick={() => onConfirm?.(row)}
                                            className="size-7 text-(--landing-muted) hover:bg-(--landing-accent-soft) hover:text-(--landing-accent)"
                                        >
                                            <Check
                                                aria-hidden="true"
                                                className="size-[15px]"
                                            />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {rows.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-5 py-5 text-(--landing-muted)"
                                    >
                                        No redirects to show.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-(--landing-line) px-3 py-3 text-[10px] text-(--landing-muted) md:px-5">
                    <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck
                            aria-hidden="true"
                            className="size-[13px]"
                        />{' '}
                        Human judgment, built into the workflow.
                    </span>
                    <span>Synthetic demo dataset</span>
                </div>
            </div>
        </section>
    );
}
