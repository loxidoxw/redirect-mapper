import { ArrowLeft, ArrowRight, ChevronDown, FlaskConical } from 'lucide-react';
import type { FormEventHandler } from 'react';
import { useId } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    workspaceOutlineButton,
    workspacePrimaryButton,
} from '@/components/workspace/workspace-ui';
import { cn } from '@/lib/utils';
import '../workspace/workspace.css';

const migrationTypes = [
    { value: 'ecommerce', label: 'E-commerce migration' },
    { value: 'cms', label: 'CMS migration' },
    { value: 'domain', label: 'Domain migration' },
    { value: 'url-structure', label: 'URL structure change' },
    { value: 'custom', label: 'Custom migration' },
] as const;

type MigrationSetupValues = {
    name: string;
    source_origin: string;
    target_origin: string;
    migration_type: (typeof migrationTypes)[number]['value'];
};

export type MigrationSetupFormProps = {
    defaultValues?: Partial<MigrationSetupValues>;
    errors?: Partial<Record<keyof MigrationSetupValues, string>>;
    processing?: boolean;
    onContinue?: FormEventHandler<HTMLFormElement>;
    onCancel?: () => void;
    onUseDemo?: () => void;
};

const fields = [
    {
        name: 'name',
        label: 'Project name',
        type: 'text',
        placeholder: 'e.g. Form & Field · Shopify migration',
        fullWidth: true,
    },
    {
        name: 'source_origin',
        label: 'Old website domain',
        type: 'url',
        placeholder: 'https://old-website.com',
        fullWidth: false,
    },
    {
        name: 'target_origin',
        label: 'New website domain',
        type: 'url',
        placeholder: 'https://new-website.com',
        fullWidth: false,
    },
] as const;

const controlClass =
    'h-10 w-full rounded-md border border-(--workspace-line) bg-(--workspace-surface) px-3 text-(--workspace-ink) shadow-none outline-none placeholder:text-(--workspace-muted) focus-visible:border-(--workspace-accent) focus-visible:ring-2 focus-visible:ring-(--workspace-accent)/20 aria-invalid:border-(--workspace-red) dark:bg-(--workspace-surface) sm:text-sm';

export function MigrationSetupForm({
    defaultValues,
    errors,
    processing = false,
    onContinue,
    onCancel,
    onUseDemo,
}: MigrationSetupFormProps) {
    const formId = useId();
    const titleId = `${formId}-title`;
    const typeId = `${formId}-migration-type`;
    const typeErrorId = `${typeId}-error`;

    const handleSubmit: FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        if (!processing) {
            onContinue?.(event);
        }
    };

    return (
        <form
            aria-labelledby={titleId}
            aria-busy={processing || undefined}
            onSubmit={handleSubmit}
            className="workspace-theme @container min-w-0 overflow-hidden rounded-lg border border-(--workspace-line) bg-(--workspace-surface) text-(--workspace-ink) shadow-xs"
        >
            <div className="px-4 py-5 sm:px-6 sm:py-6 xl:px-[30px] xl:py-[30px]">
                <header className="mb-6 flex flex-col gap-2.5">
                    <p className="text-[10px] font-semibold tracking-widest text-(--workspace-accent) uppercase">
                        Step 1 of 5
                    </p>
                    <h2
                        id={titleId}
                        className="text-[22px] leading-tight font-semibold tracking-tight"
                    >
                        Set up your project
                    </h2>
                    <p className="text-[13px] leading-relaxed text-(--workspace-muted)">
                        Give this migration a name and tell us what’s changing.
                    </p>
                </header>

                <fieldset
                    disabled={processing}
                    className="grid min-w-0 gap-x-[19px] gap-y-[22px] @min-[500px]:grid-cols-2"
                >
                    <legend className="sr-only">Migration details</legend>
                    {fields.map(
                        ({ name, label, type, placeholder, fullWidth }) => {
                            const fieldId = `${formId}-${name}`;
                            const errorId = `${fieldId}-error`;
                            const error = errors?.[name];

                            return (
                                <div
                                    key={name}
                                    className={cn(
                                        'grid min-w-0 content-start gap-2',
                                        fullWidth && '@min-[500px]:col-span-2',
                                    )}
                                >
                                    <Label
                                        htmlFor={fieldId}
                                        className="text-[13px] leading-tight font-semibold"
                                    >
                                        {label}
                                    </Label>
                                    <Input
                                        id={fieldId}
                                        name={name}
                                        type={type}
                                        required
                                        placeholder={placeholder}
                                        defaultValue={defaultValues?.[name]}
                                        aria-invalid={Boolean(error)}
                                        aria-describedby={
                                            error ? errorId : undefined
                                        }
                                        className={controlClass}
                                    />
                                    <InputError
                                        id={errorId}
                                        message={error}
                                        className="text-xs"
                                    />
                                </div>
                            );
                        },
                    )}

                    <div className="grid min-w-0 gap-2 @min-[500px]:col-span-2">
                        <Label
                            htmlFor={typeId}
                            className="text-[13px] leading-tight font-semibold"
                        >
                            Migration type
                        </Label>
                        <div className="relative min-w-0">
                            <select
                                id={typeId}
                                name="migration_type"
                                required
                                defaultValue={
                                    defaultValues?.migration_type ?? 'ecommerce'
                                }
                                aria-invalid={Boolean(errors?.migration_type)}
                                aria-describedby={
                                    errors?.migration_type
                                        ? typeErrorId
                                        : undefined
                                }
                                className={cn(
                                    controlClass,
                                    'appearance-none pr-9 text-base',
                                )}
                            >
                                {migrationTypes.map(({ value, label }) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                            <ChevronDown
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-(--workspace-muted)"
                            />
                        </div>
                        <InputError
                            id={typeErrorId}
                            message={errors?.migration_type}
                            className="text-xs"
                        />
                    </div>
                </fieldset>

                <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 rounded-md border border-dashed border-(--workspace-line) bg-(--workspace-sidebar) p-4 @min-[500px]:grid-cols-[auto_minmax(0,1fr)_auto]">
                    <FlaskConical
                        aria-hidden="true"
                        className="size-[18px] text-(--workspace-accent)"
                    />
                    <div>
                        <p className="text-xs font-semibold">Just exploring?</p>
                        <p className="mt-1 text-xs leading-relaxed text-(--workspace-muted)">
                            Fill in a sample project and try the full workflow.
                        </p>
                    </div>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={!onUseDemo || processing}
                        onClick={onUseDemo}
                        className={cn(
                            'col-start-2 justify-self-start text-xs @min-[500px]:col-start-auto',
                            workspaceOutlineButton,
                        )}
                    >
                        Use demo project
                    </Button>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--workspace-line) bg-(--workspace-sidebar)/45 px-4 py-4 sm:px-6 xl:px-[30px] xl:py-5">
                <Button
                    type="button"
                    variant="outline"
                    disabled={!onCancel || processing}
                    onClick={onCancel}
                    className={workspaceOutlineButton}
                >
                    <ArrowLeft aria-hidden="true" className="size-4" /> Cancel
                </Button>
                <Button
                    type="submit"
                    disabled={!onContinue || processing}
                    className={workspacePrimaryButton}
                >
                    {processing ? 'Continuing…' : 'Continue'}{' '}
                    <ArrowRight aria-hidden="true" className="size-4" />
                </Button>
            </div>
        </form>
    );
}
