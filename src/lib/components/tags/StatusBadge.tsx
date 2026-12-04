import { ButtonBase } from "@mui/material";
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
    /** md (default) or sm: a smaller badge for dense rows and card corners (codes, ids); xs: smaller still, for code badges on dense cards. */
    size?: "xs" | "sm" | "md";
    /** A second part after a divider: a two-part `label | value` pill ("Fail | 12", "IRI | 2.4"). */
    value?: string;
    /** Makes the badge a button (open the details it summarises). For a filter pill use Chip. */
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    /**
     * With `onClick`: the button's name when the text alone is not enough. It must contain the visible text, so
     * voice users can say what they see (WCAG 2.5.3): label "Fail", value "12" → "Fail 12, show failed lots".
     */
    ariaLabel?: string;
    className?: string;
}

/** A status or count. Read-only unless `onClick` is given; then it is a button that keeps the badge look. */
export function StatusBadge({ label, tone = "neutral", solid, dot, color, fill, size = "md", value, onClick, ariaLabel, className }: StatusBadgeProps): React.ReactElement {
    const isDark = useIsDarkTheme();
    const classes = [
        "vsui-status-badge",
        color ? "vsui-theme-color" : `vsui-tone-${tone}`,
        solid && "vsui-solid",
        size === "sm" && "vsui-size-sm",
        size === "xs" && "vsui-size-xs",
        value !== undefined && "vsui-badge-split",
        onClick && "vsui-clickable",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    let style: React.CSSProperties | undefined;
    if (isDataColor(color)) {
        const vars = dataColorVars(color, isDark);
        style = { "--vsui-badge-color": vars["--vsui-data-fill"], "--vsui-badge-on": vars["--vsui-data-text"] } as React.CSSProperties;
    } else if (color) {
        style = { "--vsui-badge-color": themeColorVar(color) } as React.CSSProperties;
    }
    // The space between the two parts is not drawn (flex items), but screen readers read "Fail 12", not "Fail12".
    const content = (
        <>
            {dot && <span className="vsui-status-dot" aria-hidden />}
            {value === undefined ? (
                label
            ) : (
                <>
                    <span className="vsui-badge-label">{label}</span> <span className="vsui-badge-value">{value}</span>
                </>
            )}
        </>
    );
    if (onClick) {
        return (
            <ButtonBase component="span" disableRipple onClick={onClick} aria-label={ariaLabel} className={classes} style={style} data-fill={color ? fill : undefined}>
                {content}
            </ButtonBase>
        );
    }
    return (
        <span className={classes} style={style} data-fill={color ? fill : undefined}>
            {content}
        </span>
    );
}
