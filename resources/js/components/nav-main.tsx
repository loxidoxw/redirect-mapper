import { Link } from '@inertiajs/react';
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types';

type SidebarItem = Omit<NavItem, 'href'> & {
    href?: NavItem['href'];
    count?: number;
};

export function NavMain({
    label,
    items,
    compact,
    onNavigate,
}: {
    label: string;
    items: readonly SidebarItem[];
    compact: boolean;
    onNavigate?: () => void;
}) {
    return (
        <nav aria-label={label}>
            <SidebarMenu>
                {items.map(({ title, href, icon: Icon, isActive, count }) => {
                    const className = cn(
                        'h-9 gap-2.5 rounded-[5px] px-2.5 text-[13px] text-(--workspace-muted) ring-(--workspace-accent) hover:bg-(--workspace-hover) hover:text-(--workspace-ink) disabled:opacity-65 data-[active=true]:bg-(--workspace-accent-soft) data-[active=true]:text-(--workspace-accent) [&>svg]:size-[18px]',
                        compact && 'justify-center px-0',
                    );
                    const content = (
                        <>
                            {Icon && <Icon aria-hidden="true" />}
                            {!compact && (
                                <>
                                    <span className="min-w-0 flex-1 truncate">
                                        {title}
                                    </span>
                                    {count !== undefined && (
                                        <span className="rounded-sm bg-(--workspace-surface) px-1.5 text-[10px] text-(--workspace-muted) tabular-nums">
                                            {count}
                                        </span>
                                    )}
                                </>
                            )}
                        </>
                    );

                    return (
                        <SidebarMenuItem
                            key={title}
                            title={compact && !href ? title : undefined}
                        >
                            {href ? (
                                <SidebarMenuButton
                                    asChild
                                    isActive={isActive}
                                    className={className}
                                >
                                    <Link
                                        href={href}
                                        prefetch
                                        onClick={onNavigate}
                                        aria-current={
                                            isActive ? 'page' : undefined
                                        }
                                        aria-label={compact ? title : undefined}
                                        title={compact ? title : undefined}
                                    >
                                        {content}
                                    </Link>
                                </SidebarMenuButton>
                            ) : (
                                <SidebarMenuButton
                                    type="button"
                                    disabled
                                    aria-label={compact ? title : undefined}
                                    className={className}
                                >
                                    {content}
                                </SidebarMenuButton>
                            )}
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </nav>
    );
}
