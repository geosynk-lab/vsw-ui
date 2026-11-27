import { Typography } from "@mui/material";
import type * as React from "react";

import { Button } from "../Button";
import { Dialog } from "./Dialog";

export interface ConfirmDialogProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    description: React.ReactNode;
    confirmLabel?: string;
    cancelLabel?: string;
    /** Uses a danger button for destructive actions (delete, overwrite). */
    danger?: boolean;
    loading?: boolean;
}

/** Compact confirmation modal (sm width) with Cancel + Primary or Danger action. */
export function ConfirmDialog({
    open,
    onClose,
    onConfirm,
    title,
    description,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    danger = false,
    loading = false,
}: ConfirmDialogProps): React.ReactElement {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            title={title}
            width="sm"
            actions={
                <>
                    <Button onClick={onClose} disabled={loading}>
                        {cancelLabel}
                    </Button>
                    <Button variant={danger ? "danger" : "primary"} onClick={onConfirm} loading={loading}>
                        {confirmLabel}
                    </Button>
                </>
            }
        >
            <Typography variant="body2">{description}</Typography>
        </Dialog>
    );
}
