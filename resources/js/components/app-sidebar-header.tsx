import { Breadcrumbs } from '@/components/breadcrumbs';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    return (
        <header className="flex h-[61px] shrink-0 items-center border-b border-sidebar-border/50 px-4 sm:px-6 lg:px-8">
            <Breadcrumbs breadcrumbs={breadcrumbs} />
        </header>
    );
}
