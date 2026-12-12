import type { InertiaLinkProps } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { Check, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import '../workspace/workspace.css';

const migrationSteps = [
    { id: 'setup', label: 'Setup' },
    { id: 'import', label: 'Import' },
    { id: 'map-columns', label: 'Map columns' },
    { id: 'configure', label: 'Configure' },
    { id: 'match', label: 'Match' },
    { id: 'review', label: 'Review' },
    { id: 'validate', label: 'Validate' },
    { id: 'export', label: 'Export' },
] as const;

export type MigrationStep = (typeof migrationSteps)[number]['id'];

export type MigrationStepperProps = {
    currentStep: MigrationStep;
    stepLinks?: Partial<Record<MigrationStep, InertiaLinkProps['href']>>;
};

export function MigrationStepper({
    currentStep,
    stepLinks,
}: MigrationStepperProps) {
    const currentIndex = migrationSteps.findIndex(
        ({ id }) => id === currentStep,
    );

    return (
        <div
            role="region"
            aria-label="Migration steps"
            tabIndex={0}
            className="workspace-theme min-w-0 overflow-x-auto border-y border-(--workspace-line) py-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--workspace-accent)"
        >
            <ol className="flex w-max min-w-full items-center gap-2 sm:gap-3">
                {migrationSteps.map(({ id, label }, index) => {
                    const active = id === currentStep;
                    const complete = index < currentIndex;
                    const href = active ? undefined : stepLinks?.[id];
                    const stepContent = (
                        <>
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'grid size-5 shrink-0 place-items-center rounded-full border border-(--workspace-line) bg-(--workspace-hover) text-[10px] tabular-nums',
                                    complete &&
                                        'border-transparent bg-(--workspace-accent-soft) text-(--workspace-accent)',
                                    active &&
                                        'border-(--workspace-accent) bg-(--workspace-accent) text-(--workspace-on-accent)',
                                )}
                            >
                                {complete ? (
                                    <Check className="size-3" />
                                ) : (
                                    index + 1
                                )}
                            </span>
                            {label}
                            {complete && (
                                <span className="sr-only"> (completed)</span>
                            )}
                        </>
                    );

                    return (
                        <li
                            key={id}
                            aria-current={active ? 'step' : undefined}
                            className={cn(
                                'flex shrink-0 items-center gap-1.5 text-xs whitespace-nowrap text-(--workspace-muted)',
                                complete && 'text-(--workspace-ink)',
                                active &&
                                    'font-semibold text-(--workspace-accent)',
                            )}
                        >
                            {href ? (
                                <Link
                                    href={href}
                                    className="inline-flex items-center gap-1.5 rounded-sm underline-offset-2 hover:text-(--workspace-accent) hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--workspace-accent)"
                                >
                                    {stepContent}
                                </Link>
                            ) : (
                                <span className="inline-flex items-center gap-1.5">
                                    {stepContent}
                                </span>
                            )}
                            {index + 1 < migrationSteps.length && (
                                <ChevronRight
                                    aria-hidden="true"
                                    className="ml-1 size-3.5 text-(--workspace-muted) sm:ml-1.5"
                                />
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
