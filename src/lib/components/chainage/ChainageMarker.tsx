import { Box, Typography } from "@mui/material";
import type * as React from "react";

import { chainagePct, trackLeft } from "./chainageScale";
import type { DataColor } from "../../tokens";
import { RichTooltip } from "../blocks/RichTooltip";
import { StatusBadge } from "../tags/StatusBadge";

export interface ChainageMarkerProps {
    /** Chainage to mark (needs `min` and `max`). */
    at?: number;
    /** Or a position in px from the container's left edge (a cursor that follows the pointer). */
    px?: number;
    /** Scale for `at`: the same values as the tracks. */
    min?: number;
    max?: number;
    reversed?: boolean;
    /** Label column width of the rows, so `at` lands in the track area. Default 0. */
    labelWidth?: number;
    /** cursor: a solid accent line (hover position, current chainage). boundary: a dashed line (lot or section edge). */
    variant: "cursor" | "boundary";
    /** Text at the top of the line ("CH 1450"). */
    label?: string;
    /** A coloured badge at the top of the line ("Lot 12" in its status colour). */
    badge?: { label: string; color: DataColor };
    /** Rich content on hover and focus. */
    tooltip?: React.ReactNode;
    /** Name for screen readers when there is a tooltip. Default `label` or the badge label. */
    ariaLabel?: string;
    /** px kept clear at the top and bottom of the container (a ruler, a header). */
    topOffset?: number;
    bottomOffset?: number;
    className?: string;
}

/**
 * A vertical line across a chainage chart. Place it inside the chart's container (position: relative) next to the
 * rows; it is positioned absolutely and lets the pointer through except on its label when it has a tooltip.
 */
export function ChainageMarker({ at, px, min = 0, max = 0, reversed = false, labelWidth = 0, variant, label, badge, tooltip, ariaLabel, topOffset = 0, bottomOffset = 0, className }: ChainageMarkerProps): React.ReactElement | null {
    if (px === undefined && at === undefined) return null;
    const left = px !== undefined ? `${px}px` : trackLeft(chainagePct(at ?? min, min, max, reversed), labelWidth);
    const head = (badge || label) && (
        <Box
            className="vsui-chainage-marker-head"
            tabIndex={tooltip ? 0 : undefined}
            role={tooltip ? "img" : undefined}
            aria-label={tooltip ? (ariaLabel ?? label ?? badge?.label) : undefined}
        >
            {badge && <StatusBadge label={badge.label} color={badge.color} fill="solid" size="sm" />}
            {label && (
                <Typography variant="micro" component="span" noWrap className="vsui-chainage-marker-label">
                    {label}
                </Typography>
            )}
        </Box>
    );
    return (
        <Box className={["vsui-chainage-marker", className].filter(Boolean).join(" ")} data-variant={variant} style={{ left, top: topOffset, bottom: bottomOffset }}>
            <Box className="vsui-chainage-marker-line" aria-hidden />
            {head && tooltip ? <RichTooltip content={tooltip}>{head}</RichTooltip> : head}
        </Box>
    );
}
