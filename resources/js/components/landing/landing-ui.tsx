import { GitBranch } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export type LandingLinks = {
    home?: string;
    pricing?: string;
    documentation?: string;
    signIn?: string;
    startMigration?: string;
    demo?: string;
    overview?: string;
    help?: string;
};

export const landingSectionClass =
    'mx-auto max-w-[1170px] px-6 py-14 md:px-[35px] md:py-[85px]';

export function LandingLink({
    href,
    className,
    children,
}: {
    href?: string;
    className?: string;
    children: ReactNode;
}) {
    const classes = cn(
        'inline-flex items-center gap-1 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--landing-accent)',
        className,
    );

    return href ? (
        <a href={href} className={cn(classes, 'hover:text-(--landing-ink)')}>
            {children}
        </a>
    ) : (
        <span className={classes}>{children}</span>
    );
}

export function LandingAction({
    href,
    variant = 'default',
    className,
    children,
}: {
    href?: string;
    variant?: 'default' | 'outline';
    className?: string;
    children: ReactNode;
}) {
    const classes = cn(
        'h-[41px] gap-2.5 rounded-[5px] px-[18px] text-[13px] focus-visible:ring-(--landing-accent)/40 has-[>svg]:px-[18px]',
        variant === 'default'
            ? 'bg-(--landing-accent) text-(--landing-on-accent) hover:bg-(--landing-accent-hover)'
            : 'border-(--landing-line) bg-(--landing-surface) text-(--landing-ink) hover:bg-(--landing-panel) hover:text-(--landing-ink) dark:bg-(--landing-surface)',
        className,
    );

    return href ? (
        <a href={href} className={cn(buttonVariants({ variant }), classes)}>
            {children}
        </a>
    ) : (
        <Button
            type="button"
            variant={variant}
            disabled
            className={cn(classes, 'disabled:opacity-100')}
        >
            {children}
        </Button>
    );
}

export function LandingLogo({
    href,
    compact = false,
}: {
    href?: string;
    compact?: boolean;
}) {
    return (
        <LandingLink
            href={href}
            className={cn(
                'shrink-0 gap-2 leading-none font-semibold tracking-[-0.04em]',
                compact ? 'text-lg' : 'text-lg md:text-[21px]',
            )}
        >
            <span
                className={cn(
                    'grid shrink-0 place-items-center rounded-[7px] bg-(--landing-accent) text-(--landing-on-accent)',
                    compact ? 'size-[25px]' : 'size-[26px] md:size-[29px]',
                )}
            >
                <GitBranch
                    aria-hidden="true"
                    className={compact ? 'size-4' : 'size-[18px]'}
                />
            </span>
            <span>
                redirect<span className="font-normal">mapper</span>
            </span>
        </LandingLink>
    );
}

export function LandingSectionHeading({
    eyebrow,
    children,
    description,
}: {
    eyebrow: string;
    children: ReactNode;
    description?: string;
}) {
    return (
        <div>
            <p className="mb-4 text-[10px] font-semibold tracking-[0.12em] text-(--landing-accent) uppercase">
                {eyebrow}
            </p>
            <h2 className="text-[31px] leading-[1.2] font-medium tracking-[-0.035em] md:text-[37px]">
                {children}
            </h2>
            {description && (
                <p className="mt-[18px] max-w-[400px] text-[13px] leading-relaxed text-(--landing-muted)">
                    {description}
                </p>
            )}
        </div>
    );
}
