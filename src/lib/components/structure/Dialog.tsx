import { DialogActions, DialogContent, DialogTitle, Dialog as MuiDialog, Stack } from "@mui/material";
import * as React from "react";

import { SPACE } from "../../tokens";
import { ButtonBar } from "../ButtonBar";
import { IconButton } from "../IconButton";

export interface DialogProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    /** Footer buttons (secondary then primary), laid out by ButtonBar. */
    actions?: React.ReactNode;
    /** Footer action on the left (danger "Delete"). */
    startAction?: React.ReactNode;
    /** sm 400px (confirm) · md 560px (form, default) · lg 800px. */
    width?: "sm" | "md" | "lg";
}

const WIDTH = { sm: "xs", md: "sm", lg: "md" } as const;

/** A modal: title with close button, content, ButtonBar footer. */
export function Dialog({ open, onClose, title, children, actions, startAction, width = "md" }: DialogProps): React.ReactElement {
    const titleId = React.useId();
    return (
        <MuiDialog open={open} onClose={onClose} maxWidth={WIDTH[width]} fullWidth aria-labelledby={titleId}>
            <Stack direction="row" alignItems="center" paddingRight={SPACE.sm}>
                <DialogTitle id={titleId} sx={{ flex: 1, minWidth: 0 }}>
                    {title}
                </DialogTitle>
                <IconButton icon="close" label="Close" onClick={onClose} />
            </Stack>
            <DialogContent>{children}</DialogContent>
            {(actions || startAction) && (
                <DialogActions>
                    <Stack flex={1}>
                        <ButtonBar start={startAction}>{actions}</ButtonBar>
                    </Stack>
                </DialogActions>
            )}
        </MuiDialog>
    );
}
