import { useId } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { workspaceOutlineButton, workspacePrimaryButton } from './workspace-ui';
import './workspace.css';

type EditRedirectDestinationProps = {
    open: boolean;
    source: string;
    destination: string;
    error?: string;
    saving?: boolean;
    onClose: () => void;
    onDestinationChange: (destination: string) => void;
    onSave: () => void;
};

export function EditRedirectDestination({
    open,
    source,
    destination,
    error,
    saving = false,
    onClose,
    onDestinationChange,
    onSave,
}: EditRedirectDestinationProps) {
    const sourceId = useId();
    const destinationId = useId();
    const errorId = useId();

    return (
        <Dialog
            open={open}
            onOpenChange={(isOpen) => {
                if (!isOpen) {
                    onClose();
                }
            }}
        >
            <DialogContent className="workspace-theme max-h-[90dvh] overflow-y-auto border-(--workspace-line) bg-(--workspace-surface) text-(--workspace-ink)">
                <DialogHeader>
                    <DialogTitle>Change destination</DialogTitle>
                    <DialogDescription className="text-(--workspace-muted)">
                        Review the redirect again after changing its
                        destination.
                    </DialogDescription>
                </DialogHeader>
                <form
                    className="grid gap-4"
                    onSubmit={(event) => {
                        event.preventDefault();
                        onSave();
                    }}
                >
                    <div className="grid gap-2">
                        <Label htmlFor={sourceId}>Old URL</Label>
                        <Input
                            id={sourceId}
                            value={source}
                            readOnly
                            className="border-(--workspace-line) bg-(--workspace-hover) text-(--workspace-muted)"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor={destinationId}>New destination</Label>
                        <Input
                            id={destinationId}
                            type="url"
                            required
                            value={destination}
                            placeholder="https://new-site.com/products/example"
                            aria-invalid={Boolean(error)}
                            aria-describedby={error ? errorId : undefined}
                            onChange={(event) =>
                                onDestinationChange(event.currentTarget.value)
                            }
                            className="border-(--workspace-line) focus-visible:border-(--workspace-accent) focus-visible:ring-(--workspace-accent)/20"
                        />
                        {error && (
                            <p
                                id={errorId}
                                role="alert"
                                className="text-xs text-(--workspace-red)"
                            >
                                {error}
                            </p>
                        )}
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className={workspaceOutlineButton}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={saving}
                            className={workspacePrimaryButton}
                        >
                            {saving ? 'Saving…' : 'Save destination'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
