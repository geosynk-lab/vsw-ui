import { Popover, Stack, Typography } from "@mui/material";
import * as React from "react";

import { SPACE } from "../../tokens";
import { Button } from "../Button";

export interface PopconfirmProps {
    open: boolean;
    /** The button that asked; the confirm opens next to it and focus returns to it. */
    anchorEl: HTMLElement | null;
    onClose: () => void;
    onConfirm: () => void;
    /** The question: "Delete all 12 mark-ups?" */
    title: string;
    /** What happens, if it is not obvious: "This cannot be undone." */
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    /** Destructive action: danger button, and focus starts on Cancel. */
    danger?: boolean;
}

/**
 * A small confirm next to the button that asked, for a quick yes / no (delete all, discard). Use ConfirmDialog when
 * the decision needs more text or the trigger may scroll away.
 */
export function Popconfirm({ open, anchorEl, onClose, onConfirm, title, description, confirmLabel = "Confirm", cancelLabel = "Cancel", danger }: PopconfirmProps): React.ReactElement {
    const titleId = React.useId();
    const descId = React.useId();
    return (
        <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={onClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            transformOrigin={{ vertical: "top", horizontal: "center" }}
            slotProps={{ paper: { role: "alertdialog", "aria-labelledby": titleId, "aria-describedby": description ? descId : undefined, className: "vsui-popconfirm" } }}
        >
            <Stack spacing={SPACE.sm} padding={SPACE.md} maxWidth={280}>
                <Typography variant="subtitle2" id={titleId}>
                    {title}
                </Typography>
                {description && (
                    <Typography variant="body2" color="text.secondary" id={descId}>
                        {description}
                    </Typography>
                )}
                <Stack direction="row" spacing={SPACE.sm} justifyContent="flex-end">
                    <Button size="sm" variant="ghost" onClick={onClose} autoFocus={danger}>
                        {cancelLabel}
                    </Button>
                    <Button
                        size="sm"
                        variant={danger ? "danger" : "primary"}
                        autoFocus={!danger}
                        onClick={() => {
                            onClose();
                            onConfirm();
                        }}
                    >
                        {confirmLabel}
                    </Button>
                </Stack>
            </Stack>
        </Popover>
    );
}
