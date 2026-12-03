import type * as React from "react";

import { themeColorVar, type StatusTone, type ThemeColor } from "../../tokens";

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
    /** A host theme colour (from `THEME_COLORS`) in place of `tone`, for colours set in config: the dot takes it, the fill is a pale tint. */
    color?: ThemeColor;
    /** md (default) or sm: a smaller badge for dense rows and card corners (codes, ids). */
    size?: "sm" | "md";
    className?: string;
}

/** A read-only status or count. Not clickable — for a clickable pill use Chip. */
export function StatusBadge({ label, tone = "neutral", solid, dot, color, size = "md", className }: StatusBadgeProps): React.ReactElement {
    const classes = ["vsui-status-badge", color ? "vsui-theme-color" : `vsui-tone-${tone}`, solid && "vsui-solid", size === "sm" && "vsui-size-sm", className].filter(Boolean).join(" ");
    return (
        <span className={classes} style={color ? ({ "--vsui-badge-color": themeColorVar(color) } as React.CSSProperties) : undefined}>
            {dot && <span className="vsui-status-dot" aria-hidden />}
            {label}
        </span>
    );
}
