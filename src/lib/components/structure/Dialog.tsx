import { DialogActions, DialogContent, DialogTitle, Dialog as MuiDialog, Stack } from "@mui/material";
import * as React from "react";

import { SPACE } from "../../tokens";
import { ButtonBar } from "../ButtonBar";
import { IconButton } from "../IconButton";

export interface DialogProps {
    open: boolean;
    onClose: () => void;
    /** Dialog title. Required unless `headerless`; when headerless it becomes the dialog's `aria-label`. */
    title?: string;
    /** Omits the title row and close button (Escape and backdrop click still call `onClose`) and gives the content even padding on all sides. Default false. */
    headerless?: boolean;
    children: React.ReactNode;
    /** Footer buttons (secondary then primary), laid out by ButtonBar. */
    actions?: React.ReactNode;
    /** Footer action on the left (danger "Delete"). */
    startAction?: React.ReactNode;
    /** sm 400px (confirm) · md 560px (form, default) · lg 800px. */
    width?: "sm" | "md" | "lg";
}

const WIDTH = { sm: "xs", md: "sm", lg: "md" } as const;

/** A modal: title with close button (unless `headerless`), content, ButtonBar footer. */
export function Dialog({ open, onClose, title, headerless = false, children, actions, startAction, width = "md" }: DialogProps): React.ReactElement {
    const titleId = React.useId();
    return (
        <MuiDialog open={open} onClose={onClose} maxWidth={WIDTH[width]} fullWidth aria-labelledby={headerless ? undefined : titleId} slotProps={headerless && title ? { paper: { "aria-label": title } } : undefined}>
            {!headerless && (
                <Stack direction="row" alignItems="center" paddingRight={SPACE.sm}>
                    <DialogTitle id={titleId} sx={{ flex: 1, minWidth: 0 }}>
                        {title}
                    </DialogTitle>
                    <IconButton icon="close" label="Close" onClick={onClose} />
                </Stack>
            )}
            <DialogContent className={headerless ? "vsui-dialog-headerless" : undefined}>{children}</DialogContent>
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
