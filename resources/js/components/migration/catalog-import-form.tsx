import {
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    FlaskConical,
    Info,
} from 'lucide-react';
import type { FormEventHandler } from 'react';
import { useId } from 'react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
    workspaceOutlineButton,
    workspacePrimaryButton,
} from '@/components/workspace/workspace-ui';
import type { CatalogFile } from './catalog-file-field';
import { CatalogFileField } from './catalog-file-field';
import '../workspace/workspace.css';

export type CatalogImportFormProps = {
    source?: CatalogFile | null;
    target?: CatalogFile | null;
    error?: string;
    maxFileSize?: string;
    processing?: boolean;
    continueDisabled?: boolean;
    onFileSelect?: (side: 'source' | 'target', file: File) => void;
    onLoadDemo?: () => void;
    onBack?: () => void;
    onContinue?: FormEventHandler<HTMLFormElement>;
};

export function CatalogImportForm({
    source,
    target,
    error,
    maxFileSize,
    processing = false,
    continueDisabled = false,
    onFileSelect,
    onLoadDemo,
    onBack,
    onContinue,
}: CatalogImportFormProps) {
    const titleId = useId();
    const cannotContinue = !onContinue || processing || continueDisabled;

    return (
        <form
            aria-labelledby={titleId}
            aria-busy={processing || undefined}
            encType="multipart/form-data"
            onSubmit={(event) => {
                event.preventDefault();
                if (!cannotContinue) {
                    onContinue?.(event);
                }
            }}
            className="workspace-theme @container min-w-0 overflow-hidden rounded-lg border border-(--workspace-line) bg-(--workspace-surface) text-(--workspace-ink) shadow-xs"
        >
            <div className="flex flex-col gap-6 px-4 py-5 sm:px-6 sm:py-6 xl:p-[30px]">
                <header className="flex flex-col gap-2.5">
                    <p className="text-[10px] font-semibold tracking-widest text-(--workspace-accent) uppercase">
                        Step 2 of 5
                    </p>
                    <h2
                        id={titleId}
                        className="text-[22px] leading-tight font-semibold tracking-tight"
                    >
                        Bring your catalogs together
                    </h2>
                    <p className="text-[13px] leading-relaxed text-(--workspace-muted)">
                        Add the old and new URL lists.
                    </p>
                </header>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-(--workspace-muted)">
                        CSV files
                        {maxFileSize ? ` · up to ${maxFileSize} each` : null}
                    </p>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={!onLoadDemo || processing}
                        onClick={onLoadDemo}
                        className={workspaceOutlineButton}
                    >
                        <FlaskConical aria-hidden="true" className="size-3.5" />{' '}
                        Load demo dataset
                    </Button>
                </div>

                {error && (
                    <Alert className="border-(--workspace-red)/20 bg-(--workspace-red-soft) text-xs text-(--workspace-red)">
                        <AlertCircle aria-hidden="true" />
                        <p>{error}</p>
                    </Alert>
                )}

                <div className="grid min-w-0 gap-4 @min-[520px]:grid-cols-2 @min-[520px]:gap-[19px]">
                    <CatalogFileField
                        label="Old website catalog"
                        name="source_csv"
                        catalog={source}
                        disabled={processing}
                        onFileSelect={(file) => onFileSelect?.('source', file)}
                    />
                    <CatalogFileField
                        label="New website catalog"
                        name="target_csv"
                        catalog={target}
                        disabled={processing}
                        onFileSelect={(file) => onFileSelect?.('target', file)}
                    />
                </div>

                <div className="flex items-start gap-2 rounded-md border border-(--workspace-blue)/15 bg-(--workspace-blue-soft) p-3 text-xs leading-relaxed text-(--workspace-blue)">
                    <Info
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0"
                    />
                    <p>
                        You’ll choose which columns contain your URLs, SKUs and
                        titles in the next step.
                    </p>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--workspace-line) bg-(--workspace-sidebar)/45 px-4 py-4 sm:px-6 xl:px-[30px] xl:py-5">
                <Button
                    type="button"
                    variant="outline"
                    disabled={!onBack || processing}
                    onClick={onBack}
                    className={workspaceOutlineButton}
                >
                    <ArrowLeft aria-hidden="true" className="size-4" /> Back
                </Button>
                <Button
                    type="submit"
                    disabled={cannotContinue}
                    className={workspacePrimaryButton}
                >
                    {processing ? 'Continuing…' : 'Continue'}{' '}
                    <ArrowRight aria-hidden="true" className="size-4" />
                </Button>
            </div>
        </form>
    );
}
