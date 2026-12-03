import { Stack } from "@mui/material";
import type * as React from "react";

import { FormFooter } from "../components/ButtonBar";
import type { FormFooterProps } from "../components/ButtonBar";
import { InlineMessage } from "../components/feedback";
import { SPACE_ROLE } from "../tokens";
import { SidebarPanel } from "./SidebarPanel";
import type { SidebarPanelProps } from "./SidebarPanel";

export interface FormPanelProps extends Omit<SidebarPanelProps, "footer" | "content" | "padding" | "toolbar"> {
    /** Saves the form (the primary button, and Enter in a field). */
    onSave: () => void;
    onCancel?: () => void;
    onDelete?: () => void;
    saveLabel?: string;
    cancelLabel?: string;
    deleteLabel?: string;
    /** The form has unsaved changes: enables Save and shows "Unsaved changes". Default true. */
    dirty?: boolean;
    /** The fields are valid. False disables Save. Default true. */
    valid?: boolean;
    /** A save is running: spinner on Save, fields stay as they are. */
    saving?: boolean;
    /** The last save failed: shown above the fields. Field errors go on the fields themselves. */
    saveError?: string;
    /** Extra props for the footer (print, extra actions, size). */
    footerProps?: Omit<FormFooterProps, "onSave" | "onCancel" | "onDelete" | "saving" | "canSave" | "status">;
    /** The fields. They are spaced with the standard field gap. */
    children?: React.ReactNode;
}

/**
 * The standard edit panel: header → fields in a `<form>` → FormFooter (one primary button). Save is disabled until
 * the form is dirty and valid, a failed save shows above the fields, and loading / error views come from SidebarPanel.
 */
export function FormPanel({
    onSave,
    onCancel,
    onDelete,
    saveLabel,
    cancelLabel,
    deleteLabel,
    dirty = true,
    valid = true,
    saving,
    saveError,
    footerProps,
    children,
    className,
    ...panel
}: FormPanelProps): React.ReactElement {
    const canSave = dirty && valid && !saving;
    return (
        <SidebarPanel
            {...panel}
            content="form"
            className={["vsui-form-panel", className].filter(Boolean).join(" ")}
            footer={
                <FormFooter
                    {...footerProps}
                    onSave={onSave}
                    onCancel={onCancel}
                    onDelete={onDelete}
                    saveLabel={saveLabel}
                    cancelLabel={cancelLabel}
                    deleteLabel={deleteLabel}
                    saving={saving}
                    canSave={canSave}
                    status={dirty && !saving ? "Unsaved changes" : undefined}
                />
            }
        >
            <Stack
                component="form"
                noValidate
                spacing={SPACE_ROLE.fieldGap}
                onSubmit={(e: React.FormEvent) => {
                    e.preventDefault();
                    if (canSave) onSave();
                }}
            >
                {saveError && (
                    <InlineMessage tone="error" title="Could not save">
                        {saveError}
                    </InlineMessage>
                )}
                {children}
            </Stack>
        </SidebarPanel>
    );
}
