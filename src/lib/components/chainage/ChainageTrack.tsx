import { Box } from "@mui/material";
import * as React from "react";

import { ChainageSegmentView } from "./ChainageSegmentView";
import { chainagePct } from "./chainageScale";
import type { ChainageSegment } from "./types";
import { useElementWidth } from "./useElementWidth";
import { useSegmentRoving } from "./useSegmentRoving";
import { useIsDarkTheme } from "../../theme/useIsDarkTheme";

export interface ChainageTrackProps {
    /** Chainage at the start and end of the track. */
    min: number;
    max: number;
    /** `max` on the left (surveyed against the direction of travel). */
    reversed?: boolean;
    segments: readonly ChainageSegment[];
    /** The selected segment: drawn with a ring and `aria-current`; it is also the track's Tab stop. */
    activeId?: string;
    /** Click or Enter / Space on an interactive segment. `el` is the segment, to anchor a popover. */
    onSegmentClick?: (seg: ChainageSegment, el: HTMLElement) => void;
    /** Chainages that get a grid line (lot or section boundaries). */
    boundaries?: readonly number[];
    /** sm 16px (no sublabels) · md 24px (default) · lg 32px. */
    size?: "sm" | "md" | "lg";
    /** Track height in px; overrides `size` (sublabels show from 24px). */
    height?: number;
    /** Names the track: "Pavement layers, CH 0 to 2400". */
    ariaLabel: string;
    className?: string;
}

/**
 * Coloured ranges along a chainage (pavement layers, conformance, work status). Segments sit on a rail with a
 * grid at `boundaries`; colours are DataColors and the fill says what kind of range it is. Labels show only when
 * they fit. The track is one Tab stop: arrow keys move between segments in screen order, Home / End to the ends.
 * Put it in a ChainageRow to line it up with a ChainageRuler and ChainageMarkers.
 */
export function ChainageTrack({ min, max, reversed = false, segments, activeId, onSegmentClick, boundaries, size = "md", height, ariaLabel, className }: ChainageTrackProps): React.ReactElement {
    const [ref, width] = useElementWidth<HTMLDivElement>();
    const isDark = useIsDarkTheme();
    const interactiveOf = React.useCallback((seg: ChainageSegment): boolean => seg.interactive ?? Boolean(onSegmentClick), [onSegmentClick]);
    const isFocusable = React.useCallback((seg: ChainageSegment): boolean => interactiveOf(seg) || Boolean(seg.tooltip), [interactiveOf]);
    const roving = useSegmentRoving({ segments, min, max, reversed, activeId, isFocusable });
    return (
        <Box
            ref={ref}
            role="group"
            aria-label={ariaLabel}
            data-size={size}
            className={["vsui-chainage-track", className].filter(Boolean).join(" ")}
            style={height !== undefined && height > 0 ? { height } : undefined}
            onKeyDown={roving.onKeyDown}
        >
            <Box className="vsui-chainage-rail" aria-hidden />
            {boundaries?.map(b => (
                <Box key={b} className="vsui-chainage-gridline" aria-hidden style={{ left: `${chainagePct(b, min, max, reversed)}%` }} />
            ))}
            {segments.map(seg => (
                <ChainageSegmentView
                    key={seg.id}
                    ref={roving.refFor(seg.id)}
                    segment={seg}
                    min={min}
                    max={max}
                    reversed={reversed}
                    isDark={isDark}
                    trackWidth={width}
                    active={seg.id === activeId}
                    interactive={interactiveOf(seg)}
                    showSublabel={height !== undefined && height > 0 ? height >= 24 : size !== "sm"}
                    tabIndex={roving.tabIndexOf(seg.id)}
                    onFocus={roving.onFocus}
                    onClick={onSegmentClick}
                />
            ))}
        </Box>
    );
}
