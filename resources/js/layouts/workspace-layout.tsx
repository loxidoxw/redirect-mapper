import type { ReactNode } from 'react';
import type { WorkspaceTabsProps } from '@/components/workspace/workspace-tabs';
import { WorkspaceTabs } from '@/components/workspace/workspace-tabs';

export type WorkspaceLayoutProps = WorkspaceTabsProps & {
    title: string;
    eyebrow?: string;
    description?: ReactNode;
    actions?: ReactNode;
    children: ReactNode;
};

export default function WorkspaceLayout({
    title,
    eyebrow,
    description,
    actions,
    children,
    activeTab,
    tabLinks,
}: WorkspaceLayoutProps) {
    return (
        <div className="workspace-theme flex min-w-0 grow flex-col bg-(--workspace-background) text-(--workspace-ink)">
            <div className="mx-auto w-full max-w-[1600px] px-4 pt-6 pb-5 sm:px-6 lg:px-8 lg:pt-8">
                <header className="mb-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-4 sm:mb-[22px]">
                    <div className="min-w-0">
                        {eyebrow && (
                            <p className="mb-2 text-[10px] font-semibold tracking-widest text-(--workspace-muted) uppercase">
                                {eyebrow}
                            </p>
                        )}
                        <h1 className="text-[25px] leading-tight font-semibold tracking-tight wrap-anywhere">
                            {title}
                        </h1>
                        {description && (
                            <p className="mt-2 text-[13px] leading-relaxed wrap-anywhere text-(--workspace-muted)">
                                {description}
                            </p>
                        )}
                    </div>
                    {actions && (
                        <div className="flex flex-wrap items-center gap-2">
                            {actions}
                        </div>
                    )}
                </header>
                <WorkspaceTabs activeTab={activeTab} tabLinks={tabLinks} />
                <div className="mt-6 min-w-0">{children}</div>
            </div>
        </div>
    );
}
