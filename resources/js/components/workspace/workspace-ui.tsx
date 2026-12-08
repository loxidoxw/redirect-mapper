import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { RedirectStatus } from './redirect-map-types';
import { redirectStatusLabels } from './redirect-map-types';
import type { WorkspaceHref } from './workspace-tabs';

export const workspaceFocus =
    'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--workspace-accent)';
export const workspacePrimaryButton =
    'bg-(--workspace-accent) text-(--workspace-on-accent) hover:bg-(--workspace-accent-hover)';
export const workspaceOutlineButton =
    'border-(--workspace-line) bg-(--workspace-surface) text-(--workspace-ink) hover:bg-(--workspace-hover) hover:text-(--workspace-ink) dark:bg-(--workspace-surface)';

export const redirectStatusDots = {
    'auto-matched': 'bg-(--workspace-green)',
    'needs-review': 'bg-(--workspace-amber)',
    conflict: 'bg-(--workspace-red)',
    unmatched: 'bg-(--workspace-muted)',
    confirmed: 'bg-(--workspace-blue)',
    excluded: 'bg-(--workspace-muted)',
} satisfies Record<RedirectStatus, string>;

const redirectStatusColors = {
    'auto-matched': 'bg-(--workspace-green-soft) text-(--workspace-green)',
    'needs-review': 'bg-(--workspace-amber-soft) text-(--workspace-amber)',
    conflict: 'bg-(--workspace-red-soft) text-(--workspace-red)',
    unmatched: 'bg-(--workspace-hover) text-(--workspace-muted)',
    confirmed: 'bg-(--workspace-blue-soft) text-(--workspace-blue)',
    excluded: 'bg-(--workspace-hover) text-(--workspace-muted)',
} satisfies Record<RedirectStatus, string>;

export function RedirectStatusBadge({ status }: { status: RedirectStatus }) {
    return (
        <Badge
            className={cn(
                'gap-1.5 rounded-sm border-transparent px-1.5 text-[11px] leading-4',
                redirectStatusColors[status],
            )}
        >
            <span
                aria-hidden="true"
                className={cn(
                    'size-1.5 shrink-0 rounded-full',
                    redirectStatusDots[status],
                )}
            />
            {status === 'confirmed'
                ? 'Confirmed'
                : redirectStatusLabels[status]}
        </Badge>
    );
}

export function WorkspaceActionLink({
    href,
    children,
    primary = false,
}: {
    href?: WorkspaceHref;
    children: ReactNode;
    primary?: boolean;
}) {
    const className = cn(
        'gap-2 text-xs font-semibold',
        primary ? workspacePrimaryButton : workspaceOutlineButton,
    );

    if (!href) {
        return (
            <Button
                type="button"
                variant={primary ? 'default' : 'outline'}
                disabled
                className={cn(className, 'disabled:opacity-100')}
            >
                {children}
            </Button>
        );
    }

    return (
        <Button
            asChild
            variant={primary ? 'default' : 'outline'}
            className={className}
        >
            <Link href={href}>{children}</Link>
        </Button>
    );
}
