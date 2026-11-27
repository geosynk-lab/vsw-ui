import { Alert, AlertTitle } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import type { StatusTone } from "../../tokens";
import { IconButton } from "../IconButton";

const TONE_ICON: Record<StatusTone, IconName> = { info: "info", success: "success", warning: "warning", error: "error" };

export interface InlineMessageProps {
    tone: StatusTone;
    title?: string;
    children?: React.ReactNode;
    /** A button that resolves the message ("Retry", "Open settings"). */
    action?: React.ReactNode;
    /** Shows a close button. */
    onClose?: () => void;
    className?: string;
}

/** A message inside a panel or form: info, success, warning or error. For a whole-panel failure use ErrorState. */
export function InlineMessage({ tone, title, children, action, onClose, className }: InlineMessageProps): React.ReactElement {
    return (
        <Alert
            severity={tone}
            role={tone === "error" || tone === "warning" ? "alert" : "status"}
            icon={<Icon name={TONE_ICON[tone]} size="md" />}
            className={["vsui-message", `vsui-tone-${tone}`, className].filter(Boolean).join(" ")}
            action={
                action || onClose ? (
                    <>
                        {action}
                        {onClose && <IconButton icon="close" label="Dismiss" size="sm" onClick={onClose} />}
                    </>
                ) : undefined
            }
        >
            {title && <AlertTitle>{title}</AlertTitle>}
            {children}
        </Alert>
    );
}
