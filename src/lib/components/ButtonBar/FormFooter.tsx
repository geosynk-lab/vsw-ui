import { Stack } from "@mui/material";
import type * as React from "react";

import { SPACE } from "../../tokens";
import type { ControlSize } from "../../tokens";
import { Button } from "../Button";
import { ButtonBar } from "./ButtonBar";
import { TruncatedText } from "../blocks/TruncatedText";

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
    /** Button size: `"md"` (default) or `"sm"` for narrow 320–360px sidebars. */
    size?: ControlSize;
    /** Adds panel-footer padding and top hairline border when rendered outside SidebarPanel/DetailPanel. */
    inset?: boolean;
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
    size = "md",
    inset = false,
    className,
}: FormFooterProps): React.ReactElement {
    const busyText = savingLabel ?? (saveLabel === "Save" ? "Saving…" : saveLabel);
    const start = (onDelete || onExit || status) && (
        <Stack direction="row" alignItems="center" spacing={SPACE.sm} minWidth={0} flex={status ? "1 1 auto" : undefined} useFlexGap>
            {onDelete && (
                <Button variant="danger" size={size} icon="delete" onClick={onDelete} disabled={saving}>
                    {deleteLabel}
                </Button>
            )}
            {onExit && (
                <Button size={size} icon="exit" onClick={onExit} disabled={saving}>
                    {exitLabel}
                </Button>
            )}
            {status && (
                <TruncatedText text={status} variant="caption" color="text.secondary">
                    {status}
                </TruncatedText>
            )}
        </Stack>
    );

    return (
        <ButtonBar start={start} inset={inset} className={["vsui-form-footer", className].filter(Boolean).join(" ")}>
            {onPrint && (
                <Button size={size} icon="print" onClick={onPrint} disabled={saving}>
                    {printLabel}
                </Button>
            )}
            {extra}
            {onCancel && (
                <Button size={size} onClick={onCancel} disabled={saving}>
                    {cancelLabel}
                </Button>
            )}
            {onSave && (
                <Button variant="primary" size={size} icon="save" onClick={onSave} loading={saving} disabled={!canSave}>
                    {saving ? busyText : saveLabel}
                </Button>
            )}
        </ButtonBar>
    );
}
