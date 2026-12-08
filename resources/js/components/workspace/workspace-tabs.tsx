import type { InertiaLinkProps } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import './workspace.css';

const workspaceTabs = [
    { id: 'map', label: 'Redirect map' },
    { id: 'validation', label: 'Validation' },
    { id: 'export', label: 'Export' },
    { id: 'details', label: 'Project details' },
    { id: 'history', label: 'History' },
] as const;

export type WorkspaceTab = (typeof workspaceTabs)[number]['id'];
export type WorkspaceHref = InertiaLinkProps['href'];

export type WorkspaceTabsProps = {
    activeTab: WorkspaceTab;
    tabLinks?: Partial<Record<WorkspaceTab, WorkspaceHref>>;
};

export function WorkspaceTabs({ activeTab, tabLinks }: WorkspaceTabsProps) {
    return (
        <nav
            aria-label="Project sections"
            className="workspace-theme min-w-0 overflow-x-auto border-b border-(--workspace-line)"
        >
            <ul className="flex w-max min-w-full gap-5 md:gap-[25px]">
                {workspaceTabs.map(({ id, label }) => {
                    const href = tabLinks?.[id];
                    const isActive = id === activeTab;
                    const className = cn(
                        'inline-flex min-h-11 items-center border-b-2 border-transparent py-3 text-xs whitespace-nowrap text-(--workspace-muted) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--workspace-accent)',
                        isActive &&
                            'border-(--workspace-accent) font-semibold text-(--workspace-accent)',
                    );

                    return (
                        <li key={id}>
                            {href ? (
                                <Link
                                    href={href}
                                    aria-current={isActive ? 'page' : undefined}
                                    className={cn(
                                        className,
                                        'hover:text-(--workspace-accent)',
                                    )}
                                >
                                    {label}
                                </Link>
                            ) : (
                                <span
                                    aria-current={isActive ? 'page' : undefined}
                                    className={className}
                                >
                                    {label}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
