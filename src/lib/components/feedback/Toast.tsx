import { Snackbar } from "@mui/material";
import type * as React from "react";

import { InlineMessage } from "./InlineMessage";
import type { StatusTone } from "../../tokens";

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
}: ToastProps): React.ReactElement {
    const duration = autoHideDuration === undefined ? (action || tone === "error" ? null : 4000) : autoHideDuration;
    return (
        <Snackbar
            open={open}
            onClose={(_e, reason) => {
                if (reason !== "clickaway") onClose();
            }}
            autoHideDuration={duration}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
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
