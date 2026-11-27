import { Stack, Typography } from "@mui/material";
import type * as React from "react";

import { SPACE } from "../../tokens";
import { Button } from "../Button";
import { ButtonBar } from "./ButtonBar";

export interface FormFooterProps {
    onSave?: () => void;
    onCancel?: () => void;
    onExit?: () => void;
    onDelete?: () => void;
    onPrint?: () => void;
    saveLabel?: string;
    savingLabel?: string;
    cancelLabel?: string;
    exitLabel?: string;
    deleteLabel?: string;
    printLabel?: string;
    /** Disables save while showing a spinner on the primary button. */
    saving?: boolean;
    /** Set false when form is clean or invalid. Defaults to true. */
    canSave?: boolean;
    /** Optional subtle status text on the left (e.g. "Unsaved changes", "Saved 2m ago"). */
    status?: string;
    /** Extra custom actions before the primary button. */
    extra?: React.ReactNode;
    className?: string;
}

/**
 * Standardized form / editor / panel footer built on ButtonBar.
 * Left: delete, exit, or status. Right: print, extra, cancel, save (one primary).
 */
export function FormFooter({
    onSave,
    onCancel,
    onExit,
    onDelete,
    onPrint,
    saveLabel = "Save",
    savingLabel,
    cancelLabel = "Cancel",
    exitLabel = "Exit",
    deleteLabel = "Delete",
    printLabel = "Print",
    saving = false,
    canSave = true,
    status,
    extra,
    className,
}: FormFooterProps): React.ReactElement {
    const busyText = savingLabel ?? (saveLabel === "Save" ? "Saving…" : saveLabel);
    const start = (onDelete || onExit || status) && (
        <Stack direction="row" alignItems="center" spacing={SPACE.sm} useFlexGap>
            {onDelete && (
                <Button variant="danger" icon="delete" onClick={onDelete} disabled={saving}>
                    {deleteLabel}
                </Button>
            )}
            {onExit && (
                <Button variant="ghost" icon="exit" onClick={onExit} disabled={saving}>
                    {exitLabel}
                </Button>
            )}
            {status && (
                <Typography variant="caption" color="text.secondary" noWrap title={status}>
                    {status}
                </Typography>
            )}
        </Stack>
    );

    return (
        <ButtonBar start={start} className={["vsui-form-footer", className].filter(Boolean).join(" ")}>
            {onPrint && (
                <Button icon="print" onClick={onPrint} disabled={saving}>
                    {printLabel}
                </Button>
            )}
            {extra}
            {onCancel && (
                <Button onClick={onCancel} disabled={saving}>
                    {cancelLabel}
                </Button>
            )}
            {onSave && (
                <Button variant="primary" icon="save" onClick={onSave} loading={saving} disabled={!canSave}>
                    {saving ? busyText : saveLabel}
                </Button>
            )}
        </ButtonBar>
    );
}
