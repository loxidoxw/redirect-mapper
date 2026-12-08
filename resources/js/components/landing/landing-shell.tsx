import { ArrowRight, ArrowUpRight, GitBranch, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { LandingLinks } from './landing-ui';
import { LandingAction, LandingLink, LandingLogo } from './landing-ui';

type LandingHeaderProps = {
    links: LandingLinks;
    onToggleTheme?: () => void;
};

export function LandingHeader({ links, onToggleTheme }: LandingHeaderProps) {
    return (
        <header className="border-b border-(--landing-line)">
            <div className="mx-auto flex max-w-[1420px] flex-wrap items-center justify-between gap-x-4 px-5 py-3 md:min-h-[82px] md:flex-nowrap md:px-[5%] md:py-0 xl:px-[70px]">
                <LandingLogo href={links.home} />
                <nav
                    aria-label="Main navigation"
                    className="order-3 mt-2.5 flex w-full flex-wrap justify-center gap-x-4 gap-y-2 border-t border-(--landing-line) pt-2.5 text-xs text-(--landing-muted) md:order-0 md:mt-0 md:w-auto md:gap-x-[27px] md:border-0 md:pt-0"
                >
                    <LandingLink href="#workflow">How it works</LandingLink>
                    <LandingLink href="#features">Features</LandingLink>
                    <LandingLink href={links.pricing ?? '#pricing'}>
                        Pricing
                    </LandingLink>
                    <LandingLink href={links.documentation}>
                        Documentation{' '}
                        <ArrowUpRight aria-hidden="true" className="size-3" />
                    </LandingLink>
                    <LandingLink href={links.signIn} className="sm:hidden">
                        Sign in
                    </LandingLink>
                </nav>
                <div className="flex shrink-0 items-center gap-2 md:gap-4">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="Toggle color theme"
                        disabled={!onToggleTheme}
                        onClick={onToggleTheme}
                        className="size-8 text-(--landing-muted) hover:bg-(--landing-panel) hover:text-(--landing-ink) disabled:opacity-100"
                    >
                        <Moon
                            aria-hidden="true"
                            className="size-4 dark:hidden"
                        />
                        <Sun
                            aria-hidden="true"
                            className="hidden size-4 dark:block"
                        />
                    </Button>
                    <LandingLink
                        href={links.signIn}
                        className="hidden text-xs sm:inline-flex"
                    >
                        Sign in
                    </LandingLink>
                    <LandingAction
                        href={links.startMigration}
                        className="h-8 gap-2 px-2.5 text-[11px] has-[>svg]:px-2.5 md:px-3 md:text-xs md:has-[>svg]:px-3"
                    >
                        Start a migration{' '}
                        <ArrowRight aria-hidden="true" className="size-3.5" />
                    </LandingAction>
                </div>
            </div>
        </header>
    );
}

export function LandingHero({ links }: { links: LandingLinks }) {
    return (
        <section className="relative isolate overflow-hidden px-5 pt-14 pb-9 text-center md:pt-[79px] md:pb-[54px]">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[35px] bottom-0 -z-10 hidden opacity-50 lg:block"
            >
                <div className="absolute top-[90px] left-[8%] size-[125px] -rotate-25 rounded-[15px] border border-(--landing-line)" />
                <div className="absolute top-[200px] right-[11%] size-[75px] rotate-18 rounded-[15px] border border-(--landing-line)" />
                <div className="absolute top-[60px] right-[17%] size-5 rotate-20 rounded-[5px] bg-(--landing-accent-soft)" />
            </div>
            <p className="mb-[25px] inline-flex items-center gap-[7px] rounded-sm border border-(--landing-line) bg-(--landing-panel) px-2.5 py-[7px] text-[9px] leading-3 font-semibold tracking-[0.12em] uppercase">
                <span
                    aria-hidden="true"
                    className="size-[5px] rounded-full bg-(--landing-accent)"
                />
                A better way to move forward
            </p>
            <h1 className="text-[clamp(2.4rem,9vw,3.0625rem)] leading-[1.08] font-[550] tracking-[-0.05em] md:text-[66px]">
                New website.
                <br />
                Same way{' '}
                <span className="text-(--landing-accent)">to be found.</span>
            </h1>
            <p className="mx-auto mt-[23px] mb-[9px] max-w-[340px] text-[15px] leading-relaxed tracking-[-0.3px] md:max-w-none md:text-lg">
                Turn thousands of URLs into a verified redirect map.
            </p>
            <p className="text-[13px] leading-[1.7] text-(--landing-muted) md:text-[15px]">
                Match, review and validate website redirects
                <br className="hidden sm:block" /> before your next migration.
            </p>
            <div className="mt-[25px] mb-[17px] flex flex-wrap justify-center gap-2.5">
                <LandingAction href={links.startMigration}>
                    Start a migration{' '}
                    <ArrowRight aria-hidden="true" className="size-4" />
                </LandingAction>
                <LandingAction variant="outline" href={links.demo}>
                    Try demo{' '}
                    <ArrowUpRight aria-hidden="true" className="size-[15px]" />
                </LandingAction>
            </div>
            <p className="mx-auto max-w-[280px] text-[10px] leading-[1.7] text-(--landing-muted) md:max-w-none">
                A clear path from old URLs to new destinations. No guesswork
                required.
            </p>
        </section>
    );
}

export function LandingFinalCall({ href }: { href?: string }) {
    return (
        <section className="border-y border-(--landing-line) bg-(--landing-panel) px-5 py-16 text-center md:pt-[75px] md:pb-[85px]">
            <GitBranch
                aria-hidden="true"
                className="mx-auto mb-6 size-7 text-(--landing-accent)"
            />
            <h2 className="text-[32px] leading-[1.17] font-medium tracking-[-0.035em] md:text-[38px]">
                Make your next move
                <br /> a considered one.
            </h2>
            <p className="mt-[18px] mb-[25px] text-[13px] text-(--landing-muted)">
                Start with a clear map of what comes next.
            </p>
            <LandingAction href={href}>
                Start a migration{' '}
                <ArrowRight aria-hidden="true" className="size-4" />
            </LandingAction>
        </section>
    );
}

export function LandingFooter({ links }: { links: LandingLinks }) {
    return (
        <footer className="mx-auto grid max-w-[1170px] grid-cols-2 gap-8 px-6 py-[50px] sm:grid-cols-[2fr_1fr_1fr] md:px-[35px]">
            <div className="col-span-2 sm:col-span-1">
                <LandingLogo href={links.home} compact />
                <p className="mt-3.5 text-xs text-(--landing-muted)">
                    A considered approach to website migrations.
                </p>
            </div>
            <nav
                aria-label="Product"
                className="flex flex-col items-start gap-3 text-xs text-(--landing-muted)"
            >
                <p className="text-[10px] font-semibold tracking-widest uppercase">
                    Product
                </p>
                <LandingLink href={links.pricing ?? '#pricing'}>
                    Pricing
                </LandingLink>
                <LandingLink href={links.demo}>Try demo</LandingLink>
                <LandingLink href={links.documentation}>
                    Documentation
                </LandingLink>
            </nav>
            <nav
                aria-label="Workspace"
                className="flex flex-col items-start gap-3 text-xs text-(--landing-muted)"
            >
                <p className="text-[10px] font-semibold tracking-widest uppercase">
                    Workspace
                </p>
                <LandingLink href={links.overview}>Overview</LandingLink>
                <LandingLink href={links.help}>Help center</LandingLink>
                <LandingLink href={links.startMigration}>
                    New migration
                </LandingLink>
            </nav>
        </footer>
    );
}
