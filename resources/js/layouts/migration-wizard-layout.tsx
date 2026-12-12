import { CircleCheck, Files } from 'lucide-react';
import type { ReactNode } from 'react';
import type { MigrationStepperProps } from '@/components/migration/migration-stepper';
import { MigrationStepper } from '@/components/migration/migration-stepper';
import '@/components/workspace/workspace.css';

export default function MigrationWizardLayout({
    currentStep,
    stepLinks,
    children,
}: MigrationStepperProps & {
    children: ReactNode;
}) {
    return (
        <div className="workspace-theme @container flex min-w-0 grow flex-col bg-(--workspace-background) text-(--workspace-ink)">
            <div className="mx-auto w-full max-w-[1314px] px-4 pt-6 pb-8 sm:px-6 lg:px-8 lg:pt-8">
                <header className="mb-6">
                    <p className="mb-2 text-[10px] font-semibold tracking-widest text-(--workspace-muted) uppercase">
                        New migration
                    </p>
                    <h1 className="text-[25px] leading-tight font-semibold tracking-tight">
                        A new beginning for your URLs
                    </h1>
                    <p className="mt-2 text-[13px] leading-relaxed text-(--workspace-muted)">
                        Build a redirect map in a few thoughtful steps.
                    </p>
                </header>

                <MigrationStepper
                    currentStep={currentStep}
                    stepLinks={stepLinks}
                />

                <div className="mt-6 grid min-w-0 gap-6 @min-[780px]:grid-cols-[minmax(0,1fr)_190px] @min-[960px]:grid-cols-[minmax(0,1fr)_240px] @min-[960px]:gap-[35px]">
                    {children}

                    <aside
                        aria-labelledby="migration-guide-heading"
                        className="border-t border-(--workspace-line) pt-6 @min-[780px]:border-0"
                    >
                        <h2
                            id="migration-guide-heading"
                            className="text-[22px] leading-snug font-medium tracking-tight"
                        >
                            Good inputs.
                            <br /> Better decisions.
                        </h2>
                        <p className="mt-4 text-[13px] leading-relaxed text-(--workspace-muted)">
                            Include a URL for every page you want to migrate.
                            Stable identifiers like SKUs help connect pages even
                            when their URLs change.
                        </p>
                        <ul className="mt-5 grid gap-5 text-xs">
                            <li className="flex items-start gap-2.5">
                                <Files
                                    aria-hidden="true"
                                    className="mt-0.5 size-4 shrink-0 text-(--workspace-muted)"
                                />
                                <div>
                                    <p className="font-semibold">
                                        Prepare two catalogs
                                    </p>
                                    <p className="mt-1 leading-relaxed text-(--workspace-muted)">
                                        Have a URL list ready for each website.
                                    </p>
                                </div>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CircleCheck
                                    aria-hidden="true"
                                    className="mt-0.5 size-4 shrink-0 text-(--workspace-muted)"
                                />
                                <div>
                                    <p className="font-semibold">
                                        Review before exporting
                                    </p>
                                    <p className="mt-1 leading-relaxed text-(--workspace-muted)">
                                        Approve suggested matches before they
                                        enter your export.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </aside>
                </div>
            </div>
        </div>
    );
}
