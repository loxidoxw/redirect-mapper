import { Head, router } from '@inertiajs/react';
import type { MigrationSetupFormProps } from '@/components/migration/migration-setup-form';
import { MigrationSetupForm } from '@/components/migration/migration-setup-form';
import MigrationWizardLayout from '@/layouts/migration-wizard-layout';
import { store } from '@/routes/projects';
import { useState } from 'react';

type CreateProjectPageProps = Pick<
    MigrationSetupFormProps,
    'defaultValues' | 'errors'
>;

export default function CreateProjectPage({
    defaultValues,
    errors,
}: CreateProjectPageProps) {
    const [processing, setProcessing] = useState(false);

    const handleContinue: NonNullable<MigrationSetupFormProps['onContinue']> = (
        event,
    ) => {
        const data = new FormData(event.currentTarget);

        router.post(store.url(), data, {
            onStart: () => setProcessing(true),
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <>
            <Head title="New migration" />
            <MigrationWizardLayout currentStep="setup">
                <MigrationSetupForm
                    defaultValues={defaultValues}
                    errors={errors}
                    processing={processing}
                    onContinue={handleContinue}
                />
            </MigrationWizardLayout>
        </>
    );
}
