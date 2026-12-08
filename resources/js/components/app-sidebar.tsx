import { Link, usePage } from '@inertiajs/react';
import {
    ChevronsLeft,
    ChevronsRight,
    CircleHelp,
    CreditCard,
    FolderKanban,
    GitBranch,
    LayoutDashboard,
    Moon,
    Plus,
    Settings,
    Sun,
    Wrench,
} from 'lucide-react';
import { type ReactNode, useRef } from 'react';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { useSidebar } from '@/components/ui/sidebar';
import { useAppearance } from '@/hooks/use-appearance';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';
import { dashboard } from '@/routes';
import { edit as editProfile } from '@/routes/profile';
import { create as projectsCreate, index as projectsIndex } from '@/routes/projects';
import type { NavItem } from '@/types';
import './workspace/workspace.css';

type RecentProject = { id: string; name: string; href: NavItem['href'] };

type SidebarPageProps = {
    projectCount?: number;
    recentProjects?: readonly RecentProject[];
};

const themeModes = [
    {
        mode: 'light',
        label: 'Light',
        Icon: Sun,
        activeClass:
            'bg-(--workspace-surface) text-(--workspace-ink) shadow-xs dark:bg-transparent dark:text-(--workspace-muted) dark:shadow-none',
    },
    {
        mode: 'dark',
        label: 'Dark',
        Icon: Moon,
        activeClass:
            'dark:bg-(--workspace-surface) dark:text-(--workspace-ink) dark:shadow-xs',
    },
] as const;

function SidebarAppearance({ compact }: { compact: boolean }) {
    const { appearance, updateAppearance } = useAppearance();

    return (
        <div
            role="group"
            aria-label="Color theme"
            className={cn(
                'flex gap-0.5 rounded-md bg-(--workspace-line) p-0.5',
                compact ? 'flex-col' : 'mx-1',
            )}
        >
            {themeModes.map(({ mode, label, Icon, activeClass }) => (
                <button
                    key={mode}
                    type="button"
                    aria-label={`${label} mode`}
                    aria-pressed={appearance === mode}
                    title={compact ? `${label} mode` : undefined}
                    onClick={() => updateAppearance(mode)}
                    className={cn(
                        'flex min-h-7 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-sm px-1 text-[11px] text-(--workspace-muted) outline-none hover:text-(--workspace-ink) focus-visible:ring-2 focus-visible:ring-(--workspace-accent)',
                        activeClass,
                    )}
                >
                    <Icon aria-hidden="true" className="size-[15px] shrink-0" />
                    {!compact && label}
                </button>
            ))}
        </div>
    );
}

function WorkspaceSidebarPanel({
    compact,
    control,
    onNavigate,
}: {
    compact: boolean;
    control?: ReactNode;
    onNavigate?: () => void;
}) {
    const {
        component,
        props: { auth, projectCount, recentProjects = [] },
    } = usePage<SidebarPageProps>();
    const getInitials = useInitials();
    const workspaceInitial =
        getInitials(auth.user?.name ?? '').slice(0, 1) || 'P';
    const workspaceNavigation = [
        {
            title: 'Overview',
            href: dashboard(),
            icon: LayoutDashboard,
            isActive: component === 'dashboard',
        },
        {
            title: 'Projects',
            href: projectsIndex(),
            icon: FolderKanban,
            isActive: component === 'projects/workspace',
            count: projectCount,
        },
        {   title: 'New migration',
            href: projectsCreate(),
            icon: Plus,
            isActive: component === 'projects/createProject'
        },
        { title: 'Tools', icon: Wrench },
        { title: 'Billing', icon: CreditCard },
    ];
    const accountNavigation = [
        {
            title: 'Settings',
            href: editProfile(),
            icon: Settings,
            isActive: component.startsWith('settings/'),
        },
        { title: 'Help & documentation', icon: CircleHelp },
    ];

    return (
        <div
            className={cn(
                'flex min-h-full flex-col text-(--workspace-ink)',
                compact ? 'px-2 pt-4 pb-2.5' : 'px-3 pt-5 pb-2.5',
            )}
        >
            <div
                className={cn(
                    'flex shrink-0 items-center',
                    compact
                        ? 'mb-4 flex-col gap-1'
                        : 'mb-5 justify-between gap-1 px-1',
                )}
            >
                <Link
                    href={dashboard()}
                    aria-label="Redirect Mapper overview"
                    onClick={onNavigate}
                    className="flex min-w-0 items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--workspace-accent)"
                >
                    <span className="grid size-6 shrink-0 place-items-center rounded-md bg-(--workspace-accent) text-(--workspace-on-accent)">
                        <GitBranch aria-hidden="true" className="size-4" />
                    </span>
                    {!compact && (
                        <span className="text-[16px] leading-none font-bold tracking-tight whitespace-nowrap">
                            redirect<span className="font-normal">mapper</span>
                        </span>
                    )}
                </Link>
                {control}
            </div>

            <div
                title={compact ? 'Personal workspace' : undefined}
                className={cn(
                    'flex min-h-13 shrink-0 items-center rounded-md border border-(--workspace-line) bg-(--workspace-surface)',
                    compact ? 'mb-5 justify-center' : 'mb-6 gap-2 px-2',
                )}
            >
                <span
                    aria-hidden="true"
                    className="grid size-7 shrink-0 place-items-center rounded-md border border-(--workspace-accent)/15 bg-(--workspace-accent-soft) text-xs font-semibold text-(--workspace-accent)"
                >
                    {workspaceInitial}
                </span>
                <span className={compact ? 'sr-only' : 'text-xs font-semibold'}>
                    Personal workspace
                </span>
            </div>

            {!compact && (
                <p className="px-2.5 pb-2 text-[10px] font-semibold tracking-widest text-(--workspace-muted) uppercase">
                    Workspace
                </p>
            )}
            <NavMain
                label="Workspace"
                items={workspaceNavigation}
                compact={compact}
                onNavigate={onNavigate}
            />

            {!compact && (
                <section aria-label="Recent projects" className="mt-7">
                    <p className="px-2.5 pb-2 text-[10px] font-semibold tracking-widest text-(--workspace-muted) uppercase">
                        Recent projects
                    </p>
                    {recentProjects.length > 0 ? (
                        <ul className="flex flex-col gap-1">
                            {recentProjects
                                .slice(0, 3)
                                .map(({ id, name, href }) => (
                                    <li key={id}>
                                        <Link
                                            href={href}
                                            onClick={onNavigate}
                                            className="flex min-h-8 min-w-0 items-center gap-2.5 rounded-md px-2.5 text-xs text-(--workspace-muted) hover:bg-(--workspace-hover) hover:text-(--workspace-ink) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--workspace-accent)"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="size-1.5 shrink-0 rounded-full bg-(--workspace-accent)/55"
                                            />
                                            <span className="truncate">
                                                {name}
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                        </ul>
                    ) : (
                        <p className="px-2.5 py-1.5 text-[11px] text-(--workspace-muted)">
                            No recent projects
                        </p>
                    )}
                </section>
            )}

            <div className="mt-auto flex flex-col gap-3 pt-6">
                <NavMain
                    label="Settings and help"
                    items={accountNavigation}
                    compact={compact}
                    onNavigate={onNavigate}
                />
                <SidebarAppearance compact={compact} />
                <div className="border-t border-(--workspace-line) pt-2">
                    <NavUser compact={compact} onNavigate={onNavigate} />
                </div>
            </div>
        </div>
    );
}

export function AppSidebar() {
    const { isMobile, state, openMobile, setOpenMobile, toggleSidebar } =
        useSidebar();
    const sidebarToggle = useRef<HTMLButtonElement>(null);
    const compact = isMobile || state === 'collapsed';
    const ToggleIcon = compact ? ChevronsRight : ChevronsLeft;
    const toggleLabel = compact ? 'Expand sidebar' : 'Collapse sidebar';

    return (
        <>
            <aside
                aria-label="Application sidebar"
                className={cn(
                    'workspace-theme sticky top-0 z-20 h-svh w-[68px] shrink-0 overflow-y-auto border-r border-(--workspace-line) bg-(--workspace-sidebar) motion-safe:transition-[width]',
                    !compact && 'md:w-[222px]',
                )}
            >
                <WorkspaceSidebarPanel
                    compact={compact}
                    control={
                        <Button
                            ref={sidebarToggle}
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label={toggleLabel}
                            aria-expanded={isMobile ? openMobile : !compact}
                            title={toggleLabel}
                            onClick={toggleSidebar}
                            className="size-7 shrink-0 text-(--workspace-muted) hover:bg-(--workspace-hover) hover:text-(--workspace-ink)"
                        >
                            <ToggleIcon aria-hidden="true" className="size-4" />
                        </Button>
                    }
                />
            </aside>
            {isMobile && (
                <Sheet open={openMobile} onOpenChange={setOpenMobile}>
                    <SheetContent
                        side="left"
                        onCloseAutoFocus={(event) => {
                            event.preventDefault();
                            sidebarToggle.current?.focus();
                        }}
                        className="workspace-theme w-[222px] gap-0 overflow-y-auto border-(--workspace-line) bg-(--workspace-sidebar) p-0"
                    >
                        <SheetHeader className="sr-only">
                            <SheetTitle>Workspace navigation</SheetTitle>
                            <SheetDescription>
                                Open a section of your workspace.
                            </SheetDescription>
                        </SheetHeader>
                        <WorkspaceSidebarPanel
                            compact={false}
                            onNavigate={() => setOpenMobile(false)}
                        />
                    </SheetContent>
                </Sheet>
            )}
        </>
    );
}
