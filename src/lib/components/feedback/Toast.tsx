import { Snackbar } from "@mui/material";
import type * as React from "react";

import { InlineMessage } from "./InlineMessage";
import type { StatusTone } from "../../tokens";

/** Where the toast appears in the window. */
export type ToastPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";

const anchorOf = (position: ToastPosition) => {
    const [vertical, horizontal] = position.split("-") as ["top" | "bottom", "left" | "center" | "right"];
    return { vertical, horizontal };
};

export interface ToastProps {
    open: boolean;
    onClose: () => void;
    message: React.ReactNode;
    title?: string;
    tone?: StatusTone;
    /** Optional inline action (e.g. Undo). */
    action?: React.ReactNode;
    /** Auto-dismiss delay in ms. Pass `null` to stay open until dismissed. */
    autoHideDuration?: number | null;
    /** Called when the close animation has finished (ToastProvider shows the next toast then). */
    onExited?: () => void;
    /** Where it appears (default `"bottom-right"`). */
    position?: ToastPosition;
}

/** Transient confirmation or notice (e.g. "Saved", "Copied"). For persistent panel messages, use InlineMessage. */
export function Toast({
    open,
    onClose,
    message,
    title,
    tone = "info",
    action,
    autoHideDuration,
    onExited,
    position = "bottom-right",
}: ToastProps): React.ReactElement {
    const duration = autoHideDuration === undefined ? (action || tone === "error" ? null : 4000) : autoHideDuration;
    return (
        <Snackbar
            open={open}
            onClose={(_e, reason) => {
                if (reason !== "clickaway") onClose();
            }}
            autoHideDuration={duration}
            anchorOrigin={anchorOf(position)}
            className="vsui-toast"
            slotProps={{ transition: { onExited } }}
        >
            <div>
                <InlineMessage tone={tone} title={title} action={action} onClose={onClose} className="vsui-toast-message">
                    {message}
                </InlineMessage>
            </div>
        </Snackbar>
    );
}
