import { usePage } from '@inertiajs/react';
import { Ellipsis } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { UserInfo } from '@/components/user-info';
import { UserMenuContent } from '@/components/user-menu-content';
import { cn } from '@/lib/utils';

export function NavUser({
    compact = false,
    onNavigate,
}: {
    compact?: boolean;
    onNavigate?: () => void;
}) {
    const { auth } = usePage().props;

    if (!auth.user) {
        return null;
    }

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton
                            size="lg"
                            aria-label={`Account menu for ${auth.user.name}`}
                            className={cn(
                                'h-11 gap-2 rounded-md px-1.5 text-(--workspace-ink) ring-(--workspace-accent) hover:bg-(--workspace-hover) hover:text-(--workspace-ink) data-[state=open]:bg-(--workspace-hover) [&_[data-slot=avatar-fallback]]:rounded-full [&_[data-slot=avatar-fallback]]:border-2 [&_[data-slot=avatar-fallback]]:border-(--workspace-surface) [&_[data-slot=avatar-fallback]]:bg-(--workspace-accent-soft) [&_[data-slot=avatar-fallback]]:text-[10px] [&_[data-slot=avatar-fallback]]:font-semibold [&_[data-slot=avatar-fallback]]:text-(--workspace-accent) [&>[data-slot=avatar]]:size-7 [&>div]:min-w-0 [&>div]:text-xs [&>div>span:last-child]:text-[10px]',
                                compact && 'justify-center px-0 [&>div]:hidden',
                            )}
                            data-test="sidebar-menu-button"
                        >
                            <UserInfo user={auth.user} showEmail />
                            {!compact && (
                                <Ellipsis
                                    aria-hidden="true"
                                    className="ml-auto size-4"
                                />
                            )}
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="workspace-theme min-w-56 rounded-lg border-(--workspace-line) bg-(--workspace-surface) text-(--workspace-ink)"
                        align="end"
                        side={compact ? 'right' : 'top'}
                    >
                        <UserMenuContent
                            user={auth.user}
                            onNavigate={onNavigate}
                        />
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}
