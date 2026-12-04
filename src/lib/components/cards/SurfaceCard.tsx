import { Box, ButtonBase, Collapse, Divider, Stack } from "@mui/material";
import type * as React from "react";

import { useIsDarkTheme } from "../../theme/useIsDarkTheme";
import { SPACE, isDataColor, resolveDataColor, type BadgeTone, type DataColor, type SpaceStep } from "../../tokens";

/** A SurfaceCard padding step: none (the children pad themselves), xs 4px, sm 8px, md 12px. */
export type SurfacePaddingStep = "none" | "xs" | "sm" | "md";
/** One step on all sides, or one per axis (`{ x: "sm", y: "xs" }`); a missing axis takes `"md"`. */
export type SurfacePadding = SurfacePaddingStep | { x?: SurfacePaddingStep; y?: SurfacePaddingStep };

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
    /** Inner padding: none (the children pad themselves), xs 4px, sm 8px, md 12px (default), or one per axis. */
    padding?: SurfacePadding;
    /**
     * Stretch to the parent's height (at least 100% of it, and `flex: 1` in a flex parent). The body becomes a column
     * that fills the card, so a child with `flex: 1` (a chart, an iframe, a map canvas) takes the rest of the height.
     */
    fill?: boolean;
    /** Space between the body's children (a SPACE step). The body becomes a flex column; with `fill` a child with `mt: auto` sits at the bottom. */
    gap?: SpaceStep;
    /**
     * Clip the content to the rounded surface (default true). `false` lets a slider's value label or thumb halo, a focus
     * ring or a popover-like child spill past the padding. Only safe on a card that is neither clickable nor selected:
     * the hover / selected fill and the stripe then no longer clip to the corners.
     */
    clip?: boolean;
    /**
     * Inline sheet: with `open` set, the card opens and closes with a height transition (pushing what follows down) and
     * is unmounted while closed. Leave it out for a card that is always shown.
     */
    open?: boolean;
    /** A region under the body, after a divider, shown while `detailsOpen` (height transition, unmounted while closed). */
    details?: React.ReactNode;
    /** Show `details`. Controlled: the app opens it (from a selection, say), not a click on the card. */
    detailsOpen?: boolean;
    /** The id of the details region, for the opener's `aria-controls`. */
    detailsId?: string;
    /** Any layout: a metadata grid, a mini chart, a custom header. */
    children: React.ReactNode;
    className?: string;
}

const PAD = { none: SPACE.none, xs: SPACE.xs, sm: SPACE.sm, md: SPACE.md } as const;

// fill: the card stretches to its parent (as a flex child and to at least its height); the row and body fill the card.
const FILL_ROOT = { display: "flex", flexDirection: "column", flex: 1, minHeight: "100%" } as const;
const FILL_ROW = { flex: 1, minHeight: 0 } as const;

function padAxes(padding: SurfacePadding): { x: SurfacePaddingStep; y: SurfacePaddingStep } {
    return typeof padding === "string" ? { x: padding, y: padding } : { x: padding.x ?? "md", y: padding.y ?? "md" };
}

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
    fill,
    gap,
    clip = true,
    open,
    details,
    detailsOpen = false,
    detailsId,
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
        !clip && "vsui-no-clip",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    // The selected state is said as part of the button's name (it is a selection, not a toggle or a page).
    const cue = onClick && selected;
    const pad = padAxes(padding);
    const body = (
        <Box
            flex={1}
            minWidth={0}
            paddingX={PAD[pad.x]}
            paddingY={PAD[pad.y]}
            paddingRight={actions && pad.x !== "none" ? SPACE.xs : undefined}
            display={fill || gap ? "flex" : undefined}
            flexDirection={fill || gap ? "column" : undefined}
            gap={gap ? SPACE[gap] : undefined}
            minHeight={fill ? 0 : undefined}
        >
            {children}
            {cue && !ariaLabel && <span className="vsui-visually-hidden">, {selectedText}</span>}
        </Box>
    );
    const card = (
        <Box
            className={classes}
            data-selected-style={selected ? selectedStyle : undefined}
            style={dataStripe ? ({ "--vsui-card-stripe": dataStripe } as React.CSSProperties) : undefined}
            // minWidth 0 (shrink in a flex row) only with the 0.19 layout options, so 0.18 cards keep their sizing.
            minWidth={fill || padding === "xs" || typeof padding === "object" ? 0 : undefined}
            {...(fill ? FILL_ROOT : undefined)}
        >
            <Stack direction="row" alignItems={fill ? "stretch" : "flex-start"} {...(fill ? FILL_ROW : undefined)}>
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
                    <Stack direction="row" spacing={SPACE.xs} alignItems="center" alignSelf="flex-start" paddingRight={SPACE.sm} paddingY={SPACE.sm}>
                        {actions}
                    </Stack>
                )}
            </Stack>
            {details !== undefined && (
                <Collapse in={detailsOpen} unmountOnExit id={detailsId}>
                    <Divider />
                    {details}
                </Collapse>
            )}
        </Box>
    );
    if (open === undefined) return card;
    return (
        <Collapse in={open} timeout="auto" unmountOnExit>
            {card}
        </Collapse>
    );
}
