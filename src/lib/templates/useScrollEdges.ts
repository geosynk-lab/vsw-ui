import * as React from "react";

export interface ScrollEdges {
    top: boolean;
    bottom: boolean;
}

/**
 * Tracks whether a scrollable panel body has overflow hidden above (`top`) or below (`bottom`)
 * the visible viewport so fixed headers, toolbars and footers can show subtle elevation cues.
 */
export function useScrollEdges(ref: React.RefObject<HTMLElement | null>): {
    edges: ScrollEdges;
    onScroll: () => void;
} {
    const [edges, setEdges] = React.useState<ScrollEdges>({ top: false, bottom: false });

    const measure = React.useCallback(() => {
        const el = ref.current;
        if (!el) return;
        const top = el.scrollTop > 1;
        const bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
        setEdges(prev => (prev.top === top && prev.bottom === bottom ? prev : { top, bottom }));
    }, [ref]);

    React.useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        measure();
        const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
        ro?.observe(el);
        const mo = typeof MutationObserver !== "undefined" ? new MutationObserver(measure) : null;
        mo?.observe(el, { childList: true, subtree: true });
        return () => {
            ro?.disconnect();
            mo?.disconnect();
        };
    }, [ref, measure]);

    return { edges, onScroll: measure };
}
