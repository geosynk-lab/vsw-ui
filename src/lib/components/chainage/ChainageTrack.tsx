import { Box } from "@mui/material";
import type * as React from "react";

import { ChainageSegmentView } from "./ChainageSegmentView";
import { chainagePct } from "./chainageScale";
import type { ChainageSegment } from "./types";
import { useElementWidth } from "./useElementWidth";

export interface ChainageTrackProps {
    /** Chainage at the start and end of the track. */
    min: number;
    max: number;
    /** `max` on the left (surveyed against the direction of travel). */
    reversed?: boolean;
    segments: readonly ChainageSegment[];
    /** The selected segment: drawn with a ring and `aria-current`. */
    activeId?: string;
    /** Click or Enter / Space on an interactive segment. `el` is the segment, to anchor a popover. */
    onSegmentClick?: (seg: ChainageSegment, el: HTMLElement) => void;
    /** Chainages that get a grid line (lot or section boundaries). */
    boundaries?: readonly number[];
    /** sm 16px (no sublabels) · md 24px (default) · lg 32px. */
    size?: "sm" | "md" | "lg";
    /** Names the track: "Pavement layers, CH 0 to 2400". */
    ariaLabel: string;
    className?: string;
}

/**
 * Coloured ranges along a chainage (pavement layers, conformance, work status). Segments sit on a rail with a
 * grid at `boundaries`; colours are DataColors and the fill says what kind of range it is. Labels show only when
 * they fit. Put it in a ChainageRow to line it up with a ChainageRuler and ChainageMarkers.
 */
export function ChainageTrack({ min, max, reversed = false, segments, activeId, onSegmentClick, boundaries, size = "md", ariaLabel, className }: ChainageTrackProps): React.ReactElement {
    const [ref, width] = useElementWidth<HTMLDivElement>();
    return (
        <Box ref={ref} role="group" aria-label={ariaLabel} data-size={size} className={["vsui-chainage-track", className].filter(Boolean).join(" ")}>
            <Box className="vsui-chainage-rail" aria-hidden />
            {boundaries?.map(b => (
                <Box key={b} className="vsui-chainage-gridline" aria-hidden style={{ left: `${chainagePct(b, min, max, reversed)}%` }} />
            ))}
            {segments.map(seg => (
                <ChainageSegmentView
                    key={seg.id}
                    segment={seg}
                    min={min}
                    max={max}
                    reversed={reversed}
                    trackWidth={width}
                    active={seg.id === activeId}
                    interactive={seg.interactive ?? Boolean(onSegmentClick)}
                    showSublabel={size !== "sm"}
                    onClick={onSegmentClick}
                />
            ))}
        </Box>
    );
}
