import type * as React from "react";

import { useIsDarkTheme } from "../../theme/useIsDarkTheme";
import { dataColorVars, isDataColor, themeColorVar, type BadgeTone, type DataColor, type DataFill, type ThemeColor } from "../../tokens";

export interface StatusBadgeProps {
    /** Short text: "Open", "Failed", "3". */
    label: string;
    /** info · success · warning · error · neutral (default). */
    tone?: BadgeTone;
    /** Strong fill for the one thing that must stand out (e.g. "Overdue"). Default is a pale tint. */
    solid?: boolean;
    /** A dot before the label, for live states (Running, Online). */
    dot?: boolean;
    /**
     * In place of `tone`: a host theme colour (from `THEME_COLORS`) set in config, or a data colour
     * (`{ palette, key }`, `{ status }`, `{ series }`…) so the badge matches a chart, track or map. The dot takes it,
     * the fill is a pale tint (or `fill`).
     */
    color?: ThemeColor | DataColor;
    /** With `color`: solid, hatched (gap), dashed (error) or empty (not commenced), as on a ChainageTrack. */
    fill?: DataFill;
    /** md (default) or sm: a smaller badge for dense rows and card corners (codes, ids). */
    size?: "sm" | "md";
    className?: string;
}

/** A read-only status or count. Not clickable — for a clickable pill use Chip. */
export function StatusBadge({ label, tone = "neutral", solid, dot, color, fill, size = "md", className }: StatusBadgeProps): React.ReactElement {
    const isDark = useIsDarkTheme();
    const classes = ["vsui-status-badge", color ? "vsui-theme-color" : `vsui-tone-${tone}`, solid && "vsui-solid", size === "sm" && "vsui-size-sm", className].filter(Boolean).join(" ");
    let style: React.CSSProperties | undefined;
    if (isDataColor(color)) {
        const vars = dataColorVars(color, isDark);
        style = { "--vsui-badge-color": vars["--vsui-data-fill"], "--vsui-badge-on": vars["--vsui-data-text"] } as React.CSSProperties;
    } else if (color) {
        style = { "--vsui-badge-color": themeColorVar(color) } as React.CSSProperties;
    }
    return (
        <span className={classes} style={style} data-fill={color ? fill : undefined}>
            {dot && <span className="vsui-status-dot" aria-hidden />}
            {label}
        </span>
    );
}
