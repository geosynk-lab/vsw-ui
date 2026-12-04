import { Box, Typography } from "@mui/material";
import type * as React from "react";

import { chainagePct, trackLeft } from "./chainageScale";
import type { DataColor } from "../../tokens";
import { RichTooltip } from "../blocks/RichTooltip";
import { StatusBadge } from "../tags/StatusBadge";

interface ChainageMarkerBase {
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

/** Placed by chainage, on the same scale as the tracks. */
export interface ChainageMarkerAtProps extends ChainageMarkerBase {
    at: number;
    min: number;
    max: number;
    reversed?: boolean;
    /** Label column width of the rows, so `at` lands in the track area. Default 0 (no label column). */
    labelWidth?: number;
    px?: never;
}

/** Placed in px from the container's left edge (a cursor that follows the pointer). */
export interface ChainageMarkerPxProps extends ChainageMarkerBase {
    px: number;
    at?: never;
    min?: never;
    max?: never;
    reversed?: never;
    labelWidth?: never;
}

export type ChainageMarkerProps = ChainageMarkerAtProps | ChainageMarkerPxProps;

/**
 * A vertical line across a chainage chart. Place it inside the chart's container (position: relative) next to the
 * rows; it is positioned absolutely and lets the pointer through except on its label when it has a tooltip.
 */
export function ChainageMarker(props: ChainageMarkerProps): React.ReactElement {
    const { variant, label, badge, tooltip, ariaLabel, topOffset = 0, bottomOffset = 0, className } = props;
    const left = props.px !== undefined ? `${props.px}px` : trackLeft(chainagePct(props.at, props.min, props.max, props.reversed), props.labelWidth);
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
