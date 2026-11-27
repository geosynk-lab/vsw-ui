import type * as React from "react";

import type { StatusTone } from "../../tokens";

export type BadgeTone = StatusTone | "neutral";

export interface StatusBadgeProps {
    /** Short text: "Open", "Failed", "3". */
    label: string;
    /** info · success · warning · error · neutral (default). */
    tone?: BadgeTone;
    /** Strong fill for the one thing that must stand out (e.g. "Overdue"). Default is a pale tint. */
    solid?: boolean;
    /** A dot before the label, for live states (Running, Online). */
    dot?: boolean;
    className?: string;
}

/** A read-only status or count. Not clickable — for a clickable pill use Chip. */
export function StatusBadge({ label, tone = "neutral", solid, dot, className }: StatusBadgeProps): React.ReactElement {
    const classes = ["vsui-status-badge", `vsui-tone-${tone}`, solid && "vsui-solid", className].filter(Boolean).join(" ");
    return (
        <span className={classes}>
            {dot && <span className="vsui-status-dot" aria-hidden />}
            {label}
        </span>
    );
}
