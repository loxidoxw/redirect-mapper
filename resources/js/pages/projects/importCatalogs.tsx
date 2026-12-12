import { Head, router } from '@inertiajs/react';
import type { CatalogImportFormProps } from '@/components/migration/catalog-import-form';
import { CatalogImportForm } from '@/components/migration/catalog-import-form';
import MigrationWizardLayout from '@/layouts/migration-wizard-layout';
import { create as projectsCreate, importCatalogs as importCatalogsRoute } from '@/routes/projects';
import {useState} from "react";

type ImportCatalogsPageProps = Pick<
    CatalogImportFormProps,
    'source' | 'target' | 'error' | 'maxFileSize'
> & { projectPublicId: string };

export default function ImportCatalogsPage({projectPublicId, ...props
}: ImportCatalogsPageProps) {
    const [processing, setProcessing] = useState(false);
    const setup = projectsCreate();
    const handleContinue: CatalogImportFormProps['onContinue'] = (
        event,
    ) => {
        const data = new FormData(event.currentTarget);

        router.post(importCatalogsRoute.url(projectPublicId), data, {
            onStart: () => setProcessing(true),
            onFinish: () => setProcessing(false),
        });
    };
    return (
        <>
            <Head title="Import catalogs" />
            <MigrationWizardLayout currentStep="import" stepLinks={{ setup }}>
                <CatalogImportForm
                    {...props}
                    onBack={() => router.visit(setup)}
                    processing={processing}
                    onContinue={handleContinue}
                />
            </MigrationWizardLayout>
        </>
    );
}
