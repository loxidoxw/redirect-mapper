import {
    ArrowRight,
    Check,
    ChevronDown,
    FileCode2,
    GitBranch,
    ListChecks,
    ShieldCheck,
    Upload,
} from 'lucide-react';
import { useId } from 'react';
import { cn } from '@/lib/utils';
import { LandingStatusBadge } from './landing-preview';
import {
    LandingAction,
    LandingSectionHeading,
    landingSectionClass,
} from './landing-ui';

const migrationTypes = [
    'Shopify migrations',
    'CMS changes',
    'New domains',
    'Cleaner URL structures',
];

const workflow = [
    {
        Icon: Upload,
        title: 'Bring your URLs',
        description:
            'Import your old and new catalogs. Map URL, SKU, and title columns.',
    },
    {
        Icon: GitBranch,
        title: 'Find the connections',
        description:
            'Compare stable identifiers, URL slugs, and page titles. Review uncertain suggestions.',
    },
    {
        Icon: ListChecks,
        title: 'Review with context',
        description:
            'See the evidence, compare alternatives, and make the final call.',
    },
    {
        Icon: ShieldCheck,
        title: 'Validate. Then export.',
        description:
            'Catch loops, chains, and conflicts. Export only the redirects you approve.',
    },
];

const features = [
    {
        Icon: GitBranch,
        title: 'Multiple signals. Clear explanations.',
        description:
            'Connect products even when their slugs change. See why each destination was suggested.',
    },
    {
        Icon: ListChecks,
        title: 'Your judgment has the final say.',
        description:
            'Filter, compare, edit, and approve in a compact workspace built for focused review.',
    },
    {
        Icon: ShieldCheck,
        title: 'Catch the circular routes.',
        description:
            'Inspect redirect chains and loops before they become someone else’s dead end.',
    },
];

export function LandingMigrationTypes() {
    return (
        <div className="flex flex-wrap items-center justify-center gap-x-[28px] gap-y-3 border-b border-(--landing-line) px-5 pt-5 pb-7 text-[11px] text-(--landing-muted) md:pt-[29px] md:pb-[50px]">
            <p className="w-full text-center text-[9px] font-semibold tracking-widest uppercase md:w-auto">
                Built for your next move
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:gap-x-[25px]">
                {migrationTypes.map((type) => (
                    <li
                        key={type}
                        className="inline-flex items-center gap-[25px] md:not-first:before:size-[3px] md:not-first:before:rounded-full md:not-first:before:bg-(--landing-muted)"
                    >
                        {type}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export function LandingWorkflow() {
    return (
        <section id="workflow" className={landingSectionClass}>
            <LandingSectionHeading
                eyebrow="A considered workflow"
                description="Move through the complexity without losing sight of a single URL."
            >
                From two catalogs
                <br /> to one clear plan.
            </LandingSectionHeading>
            <ol className="mt-8 grid grid-cols-2 gap-x-[22px] gap-y-7 md:mt-[45px] md:grid-cols-4 md:gap-[30px]">
                {workflow.map(({ Icon, title, description }, index) => (
                    <li
                        key={title}
                        className="border-t border-(--landing-line) pt-[23px]"
                    >
                        <div className="mb-[18px] flex items-center justify-between md:mb-6">
                            <Icon
                                aria-hidden="true"
                                className="size-[21px] text-(--landing-accent)"
                            />
                            <span
                                aria-hidden="true"
                                className="font-mono text-[10px] text-(--landing-muted)"
                            >
                                0{index + 1}
                            </span>
                        </div>
                        <h3 className="mb-3 text-sm font-semibold tracking-tight">
                            {title}
                        </h3>
                        <p className="text-xs leading-[1.8] text-(--landing-muted)">
                            {description}
                        </p>
                    </li>
                ))}
            </ol>
        </section>
    );
}

export function LandingFeatures() {
    return (
        <section
            id="features"
            className={cn(
                landingSectionClass,
                'border-t border-(--landing-line)',
            )}
        >
            <LandingSectionHeading
                eyebrow="Designed for the edge cases"
                description="A redirect map deserves more than a spreadsheet and a leap of faith."
            >
                The details make
                <br /> the difference.
            </LandingSectionHeading>
            <div className="mt-8 grid gap-[35px] md:mt-[45px] md:grid-cols-2 lg:gap-[90px]">
                <div className="flex flex-col gap-[29px]">
                    {features.map(({ Icon, title, description }) => (
                        <article key={title} className="flex gap-[17px]">
                            <Icon
                                aria-hidden="true"
                                className="mt-0.5 size-5 shrink-0 text-(--landing-accent)"
                            />
                            <div>
                                <h3 className="mb-2 text-sm font-semibold">
                                    {title}
                                </h3>
                                <p className="text-xs leading-[1.9] text-(--landing-muted)">
                                    {description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
                <div className="min-w-0 rounded-[7px] border border-(--landing-line) bg-(--landing-panel) p-[23px] md:p-[26px]">
                    <p className="mb-6 text-[9px] tracking-widest text-(--landing-muted) uppercase">
                        Example migration · Synthetic data
                    </p>
                    <div className="flex flex-col gap-2.5 rounded-sm border border-(--landing-line) bg-(--landing-surface) p-[15px]">
                        <span className="text-[9px] tracking-widest text-(--landing-muted) uppercase">
                            Old URL
                        </span>
                        <code className="text-[11px] wrap-anywhere">
                            /products/oak-dining-table
                        </code>
                    </div>
                    <div className="my-[17px] flex items-center gap-3 before:h-px before:flex-1 before:bg-(--landing-line) after:h-px after:flex-1 after:bg-(--landing-line)">
                        <LandingStatusBadge status="Auto-matched" />
                    </div>
                    <div className="flex flex-col gap-2.5 rounded-sm border border-(--landing-accent)/30 bg-(--landing-surface) p-[15px]">
                        <span className="text-[9px] tracking-widest text-(--landing-muted) uppercase">
                            New URL
                        </span>
                        <code className="text-[11px] wrap-anywhere">
                            /products/gather-dining-table
                        </code>
                    </div>
                    <div className="mt-[19px] flex flex-wrap items-center gap-2 text-[10px] text-(--landing-green)">
                        <Check
                            aria-hidden="true"
                            className="size-[15px] shrink-0"
                        />
                        <span>
                            Same SKU <code className="ml-1">GTH-024</code>
                        </span>
                        <strong className="ml-auto font-semibold">
                            Exact identifier match
                        </strong>
                    </div>
                    <p className="mt-[15px] text-[11px] leading-relaxed text-(--landing-muted)">
                        A changed name. A new URL. A stable connection.
                        <br /> Review the destination before approving.
                    </p>
                </div>
            </div>
        </section>
    );
}

export type LandingCalculatorProps = {
    urlCount?: number;
    manualEstimate?: string;
    reviewEstimate?: string;
    onUrlCountChange?: (urlCount: number) => void;
};

export function LandingCalculator({
    urlCount = 1000,
    manualEstimate = '25.0 hours',
    reviewEstimate = '5.0 hours',
    onUrlCountChange,
}: LandingCalculatorProps) {
    const sliderId = useId();

    return (
        <section className="border-y border-(--landing-line) bg-(--landing-panel)">
            <div className="mx-auto grid max-w-[1170px] items-center gap-[25px] px-6 py-10 md:grid-cols-2 md:gap-10 md:px-[35px] md:py-[60px] lg:gap-20">
                <div>
                    <p className="text-[10px] font-semibold tracking-widest text-(--landing-accent) uppercase">
                        Put your time in perspective
                    </p>
                    <h2 className="my-[17px] text-[26px] leading-[1.3] font-medium tracking-tight md:text-[29px]">
                        How much spreadsheet work
                        <br className="hidden lg:block" /> is on your horizon?
                    </h2>
                    <p className="text-xs text-(--landing-muted)">
                        An illustrative comparison, based on your assumptions.
                    </p>
                </div>
                <div className="rounded-md border border-(--landing-line) bg-(--landing-surface) p-[21px] md:p-6">
                    <label
                        htmlFor={sliderId}
                        className="flex items-center justify-between gap-3 text-xs"
                    >
                        URLs to migrate{' '}
                        <strong className="text-xl font-medium tabular-nums">
                            {urlCount.toLocaleString('en-US')}
                        </strong>
                    </label>
                    <input
                        id={sliderId}
                        type="range"
                        min={100}
                        max={10000}
                        step={100}
                        value={urlCount}
                        disabled={!onUrlCountChange}
                        onChange={(event) =>
                            onUrlCountChange?.(
                                event.currentTarget.valueAsNumber,
                            )
                        }
                        className="my-[23px] block h-2 w-full accent-(--landing-accent) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--landing-accent) enabled:cursor-pointer"
                    />
                    <dl className="mb-[18px] grid grid-cols-2 gap-3 text-[11px] text-(--landing-muted) sm:gap-[25px]">
                        <div className="flex flex-col gap-2">
                            <dt>Manual mapping</dt>
                            <dd className="text-[21px] leading-tight font-medium text-(--landing-ink) md:text-[23px]">
                                {manualEstimate}
                            </dd>
                            <dd className="text-[10px]">
                                Assume 90 seconds per URL
                            </dd>
                        </div>
                        <div className="flex flex-col gap-2">
                            <dt>Assumed review</dt>
                            <dd className="text-[21px] leading-tight font-medium text-(--landing-accent) md:text-[23px]">
                                {reviewEstimate}
                            </dd>
                            <dd className="text-[10px]">
                                Assume 80% less manual work
                            </dd>
                        </div>
                    </dl>
                    <p className="border-t border-(--landing-line) pt-3 text-[10px] leading-relaxed text-(--landing-muted)">
                        Illustrative estimate. Actual review effort varies.
                    </p>
                </div>
            </div>
        </section>
    );
}

export function LandingExportFormats() {
    return (
        <section className={cn(landingSectionClass, 'text-center')}>
            <p className="mb-4 text-[10px] font-semibold tracking-widest text-(--landing-accent) uppercase">
                Your platform. Your format.
            </p>
            <h2 className="text-[27px] leading-tight font-medium tracking-tight md:text-[30px]">
                Ready to go where you’re going.
            </h2>
            <p className="mt-[15px] text-[13px] text-(--landing-muted)">
                Take your reviewed map into the next stage of your migration.
            </p>
            <ul className="mt-8 flex flex-wrap justify-center gap-[15px]">
                {[
                    'Generic CSV',
                    'Shopify CSV',
                    'Apache .htaccess',
                    'Nginx',
                    'JSON',
                ].map((format) => (
                    <li
                        key={format}
                        className="inline-flex items-center gap-[11px] rounded-[5px] border border-(--landing-line) px-5 py-4 text-xs"
                    >
                        <FileCode2
                            aria-hidden="true"
                            className="size-5 text-(--landing-muted)"
                        />
                        {format}
                    </li>
                ))}
            </ul>
        </section>
    );
}

const plans = [
    {
        name: 'Free',
        price: '€0',
        limit: '100',
        features: ['Basic matching', 'Manual review workspace', 'CSV export'],
    },
    {
        name: 'Small',
        price: '€19',
        limit: '1,000',
        features: ['Basic matching', 'Manual review workspace', 'CSV export'],
    },
    {
        name: 'Professional',
        price: '€39',
        limit: '10,000',
        featured: true,
        features: [
            'Advanced matching',
            'Conflict report',
            'All export formats',
        ],
    },
    {
        name: 'Large',
        price: '€79',
        limit: '50,000',
        features: [
            'Advanced matching',
            'All export formats',
            'Advanced reporting',
        ],
    },
];

export function LandingPricing({ href }: { href?: string }) {
    return (
        <section
            id="pricing"
            className={cn(
                landingSectionClass,
                'border-t border-(--landing-line)',
            )}
        >
            <LandingSectionHeading
                eyebrow="One migration. One payment."
                description="Explore proposed plans. No subscription required."
            >
                A plan for your next move.
            </LandingSectionHeading>
            <div className="mt-[47px] grid gap-x-3.5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
                {plans.map(
                    ({
                        name,
                        price,
                        limit,
                        features: planFeatures,
                        featured,
                    }) => (
                        <article
                            key={name}
                            className={cn(
                                'relative rounded-md border border-(--landing-line) px-[21px] py-[26px]',
                                featured &&
                                    'rounded-t-none border-(--landing-accent) bg-(--landing-accent-soft)/20',
                            )}
                        >
                            {featured && (
                                <p className="absolute -inset-x-px -top-6 rounded-t-[5px] bg-(--landing-accent) py-1.5 text-center text-[9px] leading-3 font-semibold tracking-wider text-(--landing-on-accent) uppercase">
                                    For growing catalogs
                                </p>
                            )}
                            <h3 className="text-[13px] font-semibold">
                                {name}
                            </h3>
                            <p className="mt-[18px] flex flex-col gap-1 text-[37px] leading-tight font-medium tracking-tight">
                                {price}{' '}
                                <span className="text-[11px] font-normal tracking-normal text-(--landing-muted)">
                                    {name === 'Free'
                                        ? 'to get started'
                                        : 'per migration'}
                                </span>
                            </p>
                            <p className="mt-[23px] mb-[18px] text-xs">
                                Up to{' '}
                                <strong className="font-semibold">
                                    {limit} URLs
                                </strong>
                            </p>
                            <LandingAction
                                href={href}
                                variant={featured ? 'default' : 'outline'}
                                className="h-9 w-full gap-2 px-2 text-[11px] has-[>svg]:px-2"
                            >
                                {name === 'Free'
                                    ? 'Start for free'
                                    : `Explore ${name}`}{' '}
                                <ArrowRight
                                    aria-hidden="true"
                                    className="size-3.5"
                                />
                            </LandingAction>
                            <ul className="mt-5 flex flex-col gap-3 border-t border-(--landing-line) pt-5 text-[11px] text-(--landing-muted)">
                                {planFeatures.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-center gap-2"
                                    >
                                        <Check
                                            aria-hidden="true"
                                            className="size-3.5 shrink-0 text-(--landing-accent)"
                                        />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ),
                )}
            </div>
            <p className="mt-[22px] text-center text-[11px] text-(--landing-muted)">
                Proposed pricing and URL limits.
            </p>
        </section>
    );
}

const questions = [
    {
        question: 'How are redirect destinations suggested?',
        answer: 'Suggested destinations can use signals such as stable identifiers, URL slugs, and page titles.',
    },
    {
        question: 'Can I upload my own URL catalogs?',
        answer: 'Import two CSV files with a URL column and optional SKU and page title columns.',
    },
    {
        question: 'Which redirects are included in my export?',
        answer: 'Export includes manually confirmed rules without critical structural issues.',
    },
    {
        question: 'What does redirect validation check?',
        answer: 'Validation checks the structure of the redirect map for issues such as chains, loops, and conflicting rules.',
    },
    {
        question: 'How does pricing work?',
        answer: 'The proposed plans use a one-time payment per migration.',
    },
];

export function LandingFaq() {
    return (
        <section
            className={cn(
                landingSectionClass,
                'grid gap-8 border-t border-(--landing-line) md:grid-cols-[0.8fr_1.2fr] md:gap-12 lg:gap-20',
            )}
        >
            <LandingSectionHeading eyebrow="A few things to know">
                Good questions.
                <br /> Clear answers.
            </LandingSectionHeading>
            <div>
                {questions.map(({ question, answer }) => (
                    <details
                        key={question}
                        className="group border-b border-(--landing-line) py-[18px] first:pt-0"
                    >
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--landing-accent) [&::-webkit-details-marker]:hidden">
                            {question}
                            <ChevronDown
                                aria-hidden="true"
                                className="size-4 shrink-0 text-(--landing-muted) group-open:rotate-180"
                            />
                        </summary>
                        <p className="mt-3.5 text-xs leading-relaxed text-(--landing-muted)">
                            {answer}
                        </p>
                    </details>
                ))}
            </div>
        </section>
    );
}
