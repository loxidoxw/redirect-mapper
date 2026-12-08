import type { LandingPreviewProps } from './landing-preview';
import { LandingPreview } from './landing-preview';
import type { LandingCalculatorProps } from './landing-sections';
import {
    LandingCalculator,
    LandingExportFormats,
    LandingFaq,
    LandingFeatures,
    LandingMigrationTypes,
    LandingPricing,
    LandingWorkflow,
} from './landing-sections';
import {
    LandingFinalCall,
    LandingFooter,
    LandingHeader,
    LandingHero,
} from './landing-shell';
import type { LandingLinks } from './landing-ui';
import './landing.css';

type LandingPageProps = {
    links?: LandingLinks;
    preview?: Omit<LandingPreviewProps, 'demoHref'>;
    calculator?: LandingCalculatorProps;
    onToggleTheme?: () => void;
};

export function LandingPage({
    links = {},
    preview,
    calculator,
    onToggleTheme,
}: LandingPageProps) {
    return (
        <div className="landing-page min-h-screen bg-(--landing-surface) text-(--landing-ink)">
            <LandingHeader links={links} onToggleTheme={onToggleTheme} />
            <main>
                <LandingHero links={links} />
                <LandingPreview {...preview} demoHref={links.demo} />
                <LandingMigrationTypes />
                <LandingWorkflow />
                <LandingFeatures />
                <LandingCalculator {...calculator} />
                <LandingExportFormats />
                <LandingPricing href={links.startMigration} />
                <LandingFaq />
                <LandingFinalCall href={links.startMigration} />
            </main>
            <LandingFooter links={links} />
        </div>
    );
}
