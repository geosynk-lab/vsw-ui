import * as React from "react";

import { chainageBox } from "./chainageScale";
import type { ChainageSegment } from "./types";

interface Options {
    segments: readonly ChainageSegment[];
    min: number;
    max: number;
    reversed: boolean;
    activeId?: string;
    isFocusable: (seg: ChainageSegment) => boolean;
}

/**
 * Roving tabindex for a ChainageTrack (WAI-ARIA toolbar pattern): the track is one Tab stop; ArrowLeft / ArrowRight
 * move in visual order (so they follow the screen when reversed), Home / End jump to the ends. The stop is the last
 * segment focused, else the active one, else the leftmost.
 */
export function useSegmentRoving({ segments, min, max, reversed, activeId, isFocusable }: Options): {
    tabIndexOf: (id: string) => number | undefined;
    refFor: (id: string) => (el: HTMLElement | null) => void;
    onFocus: (id: string) => void;
    onKeyDown: React.KeyboardEventHandler<HTMLElement>;
} {
    const els = React.useRef(new Map<string, HTMLElement>());
    const [current, setCurrent] = React.useState<string | undefined>(undefined);
    const order = React.useMemo(
        () =>
            segments
                .filter(isFocusable)
                .map(s => ({ id: s.id, left: chainageBox(s.start, s.end, { min, max, reversed }).left }))
                .sort((a, b) => a.left - b.left)
                .map(s => s.id),
        [segments, min, max, reversed, isFocusable]
    );
    const stop = (current && order.includes(current) ? current : undefined) ?? (activeId && order.includes(activeId) ? activeId : undefined) ?? order[0];

    const onKeyDown: React.KeyboardEventHandler<HTMLElement> = e => {
        const at = order.indexOf(current ?? stop ?? "");
        if (at < 0) return;
        const next = e.key === "ArrowRight" ? at + 1 : e.key === "ArrowLeft" ? at - 1 : e.key === "Home" ? 0 : e.key === "End" ? order.length - 1 : -2;
        if (next === -2) return;
        e.preventDefault();
        const id = order[Math.max(0, Math.min(order.length - 1, next))];
        setCurrent(id);
        els.current.get(id)?.focus();
    };

    return {
        tabIndexOf: id => (order.includes(id) ? (id === stop ? 0 : -1) : undefined),
        refFor: id => el => {
            if (el) els.current.set(id, el);
            else els.current.delete(id);
        },
        onFocus: setCurrent,
        onKeyDown,
    };
}
