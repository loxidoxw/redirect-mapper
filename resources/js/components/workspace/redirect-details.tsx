import {
    ArrowDown,
    ArrowUpRight,
    Check,
    Info,
    Pencil,
    Settings2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import type { RedirectStatus } from './redirect-map-types';
import {
    RedirectStatusBadge,
    workspaceFocus,
    workspaceOutlineButton,
    workspacePrimaryButton,
} from './workspace-ui';
import './workspace.css';

type RedirectPageDetails = { title?: string; url: string; sku?: string | null };

export type RedirectDetailsData = {
    title: string;
    status: RedirectStatus;
    source: RedirectPageDetails;
    destination?: RedirectPageDetails | null;
    method: string;
    similarity?: number | null;
    reason?: string;
    alternatives?: readonly string[];
    issues?: readonly {
        id: string;
        title: string;
        message: string;
        critical?: boolean;
    }[];
};

type RedirectDetailsProps = {
    details: RedirectDetailsData | null;
    onClose: () => void;
    onConfirm?: () => void;
    onEdit?: () => void;
    onReject?: () => void;
    onExclude?: () => void;
    onChooseAlternative?: (url: string) => void;
};

function RedirectComparisonCard({
    page,
    destination = false,
}: {
    page?: RedirectPageDetails | null;
    destination?: boolean;
}) {
    return (
        <div
            className={cn(
                'grid gap-2.5 rounded-md border border-(--workspace-line) bg-(--workspace-hover) p-4',
                destination &&
                    'border-(--workspace-accent)/25 bg-(--workspace-accent-soft)/50',
            )}
        >
            <p className="text-[10px] font-semibold tracking-widest text-(--workspace-muted) uppercase">
                {destination ? 'Suggested destination' : 'Source page'}
            </p>
            <p className="text-sm font-semibold wrap-anywhere">
                {page?.title ??
                    (page ? 'Page title unavailable' : 'No destination')}
            </p>
            {page && (
                <code className="text-[11px] leading-relaxed wrap-anywhere text-(--workspace-muted)">
                    {page.url}
                </code>
            )}
            <p className="text-xs text-(--workspace-muted)">
                {destination ? 'Catalog SKU' : 'SKU'}:{' '}
                {page?.sku || 'Not available'}
            </p>
        </div>
    );
}

export function RedirectDetails({
    details,
    onClose,
    onConfirm,
    onEdit,
    onReject,
    onExclude,
    onChooseAlternative,
}: RedirectDetailsProps) {
    return (
        <Sheet
            open={details !== null}
            onOpenChange={(open) => {
                if (!open) {
                    onClose();
                }
            }}
        >
            {details && (
                <SheetContent className="workspace-theme w-full gap-0 border-(--workspace-line) bg-(--workspace-surface) text-(--workspace-ink) sm:max-w-[450px]">
                    <SheetHeader className="border-b border-(--workspace-line) px-5 py-5 sm:px-6">
                        <SheetTitle className="flex items-center gap-2.5 text-sm text-(--workspace-ink)">
                            <Settings2 aria-hidden="true" className="size-4" />{' '}
                            Redirect details
                        </SheetTitle>
                        <SheetDescription className="sr-only">
                            Compare the source and suggested destination, and
                            review the match evidence.
                        </SheetDescription>
                    </SheetHeader>
                    <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-6">
                        <RedirectStatusBadge status={details.status} />
                        <h2 className="mt-4 text-[22px] leading-tight font-semibold tracking-tight wrap-anywhere">
                            {details.title}
                        </h2>
                        <p className="mt-2 text-xs leading-relaxed text-(--workspace-muted)">
                            Inspect the evidence before confirming this
                            destination.
                        </p>
                        <div className="mt-6 grid gap-2.5">
                            <RedirectComparisonCard page={details.source} />
                            <ArrowDown
                                aria-hidden="true"
                                className="mx-auto size-[18px] text-(--workspace-muted)"
                            />
                            <RedirectComparisonCard
                                page={details.destination}
                                destination
                            />
                        </div>
                        <section className="mt-6 space-y-3">
                            <h3 className="text-sm font-semibold">
                                Why this match?
                            </h3>
                            {details.reason && (
                                <p className="text-xs leading-relaxed text-(--workspace-muted)">
                                    {details.reason}
                                </p>
                            )}
                            <dl className="divide-y divide-(--workspace-line) rounded-md border border-(--workspace-line) px-3 text-xs">
                                <div className="flex justify-between gap-3 py-2">
                                    <dt className="text-(--workspace-muted)">
                                        Matching method
                                    </dt>
                                    <dd className="text-right font-medium">
                                        {details.method}
                                    </dd>
                                </div>
                                {details.similarity != null && (
                                    <div className="flex justify-between gap-3 py-2">
                                        <dt className="text-(--workspace-muted)">
                                            Similarity signal
                                        </dt>
                                        <dd className="font-medium">
                                            {details.similarity}%
                                        </dd>
                                    </div>
                                )}
                            </dl>
                        </section>
                        {details.alternatives &&
                            details.alternatives.length > 0 && (
                                <section className="mt-6 space-y-3">
                                    <h3 className="text-sm font-semibold">
                                        Alternative destinations
                                    </h3>
                                    <ul className="grid gap-2">
                                        {details.alternatives.map((url) => (
                                            <li key={url}>
                                                <button
                                                    type="button"
                                                    disabled={
                                                        !onChooseAlternative
                                                    }
                                                    onClick={() =>
                                                        onChooseAlternative?.(
                                                            url,
                                                        )
                                                    }
                                                    className={cn(
                                                        'flex w-full items-center justify-between gap-2 rounded-md border border-(--workspace-line) p-2.5 text-left text-xs enabled:cursor-pointer enabled:hover:bg-(--workspace-hover)',
                                                        workspaceFocus,
                                                    )}
                                                >
                                                    <span className="wrap-anywhere">
                                                        {url}
                                                    </span>
                                                    <ArrowUpRight
                                                        aria-hidden="true"
                                                        className="size-3.5 shrink-0 text-(--workspace-muted)"
                                                    />
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}
                        {details.issues && details.issues.length > 0 && (
                            <ul
                                aria-label="Validation issues"
                                className="mt-6 space-y-2"
                            >
                                {details.issues.map(
                                    ({ id, title, message, critical }) => (
                                        <li
                                            key={id}
                                            className={cn(
                                                'flex gap-2 rounded-md border p-3 text-xs leading-relaxed',
                                                critical
                                                    ? 'border-(--workspace-red)/20 bg-(--workspace-red-soft) text-(--workspace-red)'
                                                    : 'border-(--workspace-amber)/20 bg-(--workspace-amber-soft) text-(--workspace-amber)',
                                            )}
                                        >
                                            <Info
                                                aria-hidden="true"
                                                className="mt-0.5 size-3.5 shrink-0"
                                            />
                                            <div>
                                                <p className="font-semibold">
                                                    {title}
                                                </p>
                                                <p>{message}</p>
                                            </div>
                                        </li>
                                    ),
                                )}
                            </ul>
                        )}
                    </div>
                    <SheetFooter className="shrink-0 gap-2 border-t border-(--workspace-line) px-5 sm:px-6">
                        <div className="grid gap-2 min-[380px]:grid-cols-2">
                            <Button
                                type="button"
                                disabled={!onConfirm}
                                onClick={onConfirm}
                                className={workspacePrimaryButton}
                            >
                                <Check aria-hidden="true" className="size-4" />{' '}
                                Confirm match
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                disabled={!onEdit}
                                onClick={onEdit}
                                className={workspaceOutlineButton}
                            >
                                <Pencil aria-hidden="true" className="size-4" />{' '}
                                Change destination
                            </Button>
                        </div>
                        <div className="flex flex-wrap items-center justify-end gap-1">
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                disabled={!onReject}
                                onClick={onReject}
                            >
                                Reject match
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                disabled={!onExclude}
                                onClick={onExclude}
                            >
                                Exclude URL
                            </Button>
                        </div>
                    </SheetFooter>
                </SheetContent>
            )}
        </Sheet>
    );
}
