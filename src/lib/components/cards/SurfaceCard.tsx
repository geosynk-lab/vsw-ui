import { Box, ButtonBase, Stack } from "@mui/material";
import type * as React from "react";

import { useIsDarkTheme } from "../../theme/useIsDarkTheme";
import { SPACE, isDataColor, resolveDataColor, type BadgeTone, type DataColor } from "../../tokens";

export interface SurfaceCardProps {
    /** A 3px coloured left edge: a status tone, or a DataColor (a lot result, a layer). */
    statusStripe?: BadgeTone | DataColor;
    /** The card is the selected one. */
    selected?: boolean;
    /** tint (default): accent border on a selected tint, as ItemCard. outline: accent border only, the surface stays plain. */
    selectedStyle?: "tint" | "outline";
    /** Hover feedback without a click handler (the click is handled by a parent). Implied by `onClick`. */
    clickable?: boolean;
    /**
     * Click or Enter / Space on the card. The event carries Ctrl / Cmd / Shift for multi-select. With `onClick` the
     * card body is one button: keep controls out of `children` and put them in `actions`.
     */
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    /** The button's accessible name when the children alone do not say it well ("Lot 12, failed, CH 1200 to 1450"). */
    ariaLabel?: string;
    /** What a screen reader adds to a clickable selected card's name. Default "selected". */
    selectedText?: string;
    disabled?: boolean;
    /** IconButtons at the top right, outside the card's click target. */
    actions?: React.ReactNode;
    /** Inner padding: none (the children pad themselves), sm 8px, md 12px (default). */
    padding?: "none" | "sm" | "md";
    /** Any layout: a metadata grid, a mini chart, a custom header. */
    children: React.ReactNode;
    className?: string;
}

const PAD = { none: SPACE.none, sm: SPACE.sm, md: SPACE.md } as const;

/**
 * The card surface of ItemCard with your own layout inside: border, radius, hover, selected (tint or outline) and a
 * status stripe from a tone or a DataColor. Use ItemCard when its title / subtitle / badges lines fit; use this when
 * the content is custom.
 */
export function SurfaceCard({
    statusStripe,
    selected,
    selectedStyle = "tint",
    clickable,
    onClick,
    ariaLabel,
    selectedText = "selected",
    disabled,
    actions,
    padding = "md",
    children,
    className,
}: SurfaceCardProps): React.ReactElement {
    const isDark = useIsDarkTheme();
    const dataStripe = isDataColor(statusStripe) ? resolveDataColor(statusStripe, isDark).cssFill : undefined;
    const toneStripe = typeof statusStripe === "string" ? statusStripe : undefined;
    const classes = [
        "vsui-surface-card",
        (onClick || clickable) && !disabled && "vsui-clickable",
        selected && "vsui-selected",
        toneStripe && `vsui-status-stripe vsui-stripe-${toneStripe}`,
        dataStripe && "vsui-status-stripe vsui-stripe-theme",
        disabled && "vsui-disabled",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    // The selected state is said as part of the button's name (it is a selection, not a toggle or a page).
    const cue = onClick && selected;
    const body = (
        <Box flex={1} minWidth={0} padding={PAD[padding]} paddingRight={actions && padding !== "none" ? SPACE.xs : undefined}>
            {children}
            {cue && !ariaLabel && <span className="vsui-visually-hidden">, {selectedText}</span>}
        </Box>
    );
    return (
        <Box
            className={classes}
            data-selected-style={selected ? selectedStyle : undefined}
            style={dataStripe ? ({ "--vsui-card-stripe": dataStripe } as React.CSSProperties) : undefined}
        >
            <Stack direction="row" alignItems="flex-start">
                {onClick ? (
                    <ButtonBase
                        component="div"
                        disableRipple
                        disabled={disabled}
                        onClick={onClick}
                        aria-label={ariaLabel && cue ? `${ariaLabel}, ${selectedText}` : ariaLabel}
                        className="vsui-card-hit"
                    >
                        {body}
                    </ButtonBase>
                ) : (
                    body
                )}
                {actions && (
                    <Stack direction="row" spacing={SPACE.xs} alignItems="center" paddingRight={SPACE.sm} paddingY={SPACE.sm}>
                        {actions}
                    </Stack>
                )}
            </Stack>
        </Box>
    );
}
