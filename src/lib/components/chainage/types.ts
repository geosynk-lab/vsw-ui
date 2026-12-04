import type * as React from "react";

import type { DataColor, DataFill } from "../../tokens";

/** One coloured range on a ChainageTrack. */
export interface ChainageSegment {
    id: string;
    /** Chainage where it starts and ends (either order). */
    start: number;
    end: number;
    /** Default `{ tone: "neutral" }`. */
    color?: DataColor;
    /** solid (default) · hatched (a gap) · dashed (an error) · empty (not commenced). */
    fill?: DataFill;
    /** Short text drawn inside when it fits ("AC14"). */
    label?: string;
    /** Second line when it fits and the track is md / lg ("40 mm"). */
    sublabel?: string;
    /** What a screen reader says: "Layer AC14, CH 1450 to 1600, conforming". */
    ariaLabel: string;
    /** Rich content on hover and focus (shown in a RichTooltip). */
    tooltip?: React.ReactNode;
    /** Clickable. Default: true when the track has `onSegmentClick`. */
    interactive?: boolean;
}
