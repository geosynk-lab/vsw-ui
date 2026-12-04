import { Box, Typography } from "@mui/material";
import * as React from "react";

import { chainageBox, labelWidthPx } from "./chainageScale";
import type { ChainageSegment } from "./types";
import { dataColorVars } from "../../tokens";
import { RichTooltip } from "../blocks/RichTooltip";

interface Props {
    segment: ChainageSegment;
    min: number;
    max: number;
    reversed: boolean;
    isDark: boolean;
    trackWidth: number;
    active: boolean;
    interactive: boolean;
    showSublabel: boolean;
    /** Roving tabindex from the track: 0 for the one Tab stop, -1 for other focusable segments, undefined when not focusable. */
    tabIndex?: number;
    onFocus: (id: string) => void;
    onClick?: (seg: ChainageSegment, el: HTMLElement) => void;
}

/** One segment of a ChainageTrack: a button when interactive, an image otherwise. */
export const ChainageSegmentView = React.forwardRef<HTMLElement, Props>((
    { segment, min, max, reversed, isDark, trackWidth, active, interactive, showSublabel, tabIndex, onFocus, onClick },
    ref
) => {
    const { left, width } = chainageBox(segment.start, segment.end, { min, max, reversed });
    const px = (width / 100) * trackWidth;
    const labelFits = Boolean(segment.label) && px >= labelWidthPx(segment.label ?? "");
    const sublabelFits = labelFits && showSublabel && Boolean(segment.sublabel) && px >= labelWidthPx(segment.sublabel ?? "", 6);
    const style: React.CSSProperties = { left: `${left}%`, width: `${width}%`, ...dataColorVars(segment.color ?? { tone: "neutral" }, isDark) };

    const node = (
        <Box
            ref={ref}
            component={interactive ? "button" : "div"}
            type={interactive ? "button" : undefined}
            role={interactive ? undefined : "img"}
            tabIndex={tabIndex}
            aria-label={segment.ariaLabel}
            aria-current={active ? "true" : undefined}
            className={["vsui-chainage-seg", interactive && "vsui-clickable"].filter(Boolean).join(" ")}
            data-fill={segment.fill ?? "solid"}
            data-active={active ? "true" : undefined}
            data-id={segment.id}
            style={style}
            onFocus={() => onFocus(segment.id)}
            onClick={interactive && onClick ? (e: React.MouseEvent<HTMLElement>) => onClick(segment, e.currentTarget) : undefined}
        >
            {labelFits && (
                <Typography variant="micro" component="span" noWrap className="vsui-chainage-seg-label" aria-hidden>
                    {segment.label}
                </Typography>
            )}
            {sublabelFits && (
                <Typography variant="micro" component="span" noWrap className="vsui-chainage-seg-sublabel" aria-hidden>
                    {segment.sublabel}
                </Typography>
            )}
        </Box>
    );
    return segment.tooltip ? <RichTooltip content={segment.tooltip}>{node}</RichTooltip> : node;
});
