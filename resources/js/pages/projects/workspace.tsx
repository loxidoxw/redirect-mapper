import { Head } from '@inertiajs/react';
import {
    RedirectMap,
    RedirectMapActions,
} from '@/components/workspace/redirect-map';
import type {
    RedirectMapRow,
    RedirectMapSummary,
} from '@/components/workspace/redirect-map-types';
import WorkspaceLayout from '@/layouts/workspace-layout';
import { index as projectsIndex } from '@/routes/projects';

type WorkspacePageProps = {
    title?: string;
    description?: string;
    summary?: RedirectMapSummary;
    rows?: readonly RedirectMapRow[];
};

const emptySummary: RedirectMapSummary = {
    total: 0,
    counts: {
        'auto-matched': 0,
        'needs-review': 0,
        conflict: 0,
        unmatched: 0,
        confirmed: 0,
        excluded: 0,
    },
    coverage: 0,
};

export default function WorkspacePage({
    title = 'Redirect map',
    description,
    summary = emptySummary,
    rows = [],
}: WorkspacePageProps) {
    return (
        <>
            <Head title={title} />
            <WorkspaceLayout
                title={title}
                eyebrow="Migration workspace"
                description={description}
                activeTab="map"
                tabLinks={{ map: projectsIndex() }}
                actions={<RedirectMapActions />}
            >
                <RedirectMap summary={summary} rows={rows} />
            </WorkspaceLayout>
        </>
    );
}

WorkspacePage.layout = {
    breadcrumbs: [{ title: 'Projects', href: projectsIndex() }],
};
