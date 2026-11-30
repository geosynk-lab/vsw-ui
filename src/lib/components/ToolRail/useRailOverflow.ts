import * as React from "react";

interface RailOverflowOptions {
    rootRef: React.RefObject<HTMLElement | null>;
    moreRef: React.RefObject<HTMLElement | null>;
    count: number;
    vertical: boolean;
    enabled: boolean;
}

/**
 * How many rail items fit before a "More" button. Item sizes are measured while they are in the rail and cached,
 * so items can move back when the rail grows. Returns `count` (everything) when `enabled` is false.
 */
export function useRailOverflow({ rootRef, moreRef, count, vertical, enabled }: RailOverflowOptions): number {
    const [visible, setVisible] = React.useState(count);
    const sizes = React.useRef<number[]>([]);

    const recompute = React.useCallback((): void => {
        const root = rootRef.current;
        if (!root || !enabled) return;
        const style = window.getComputedStyle(root);
        const gap = parseFloat(vertical ? style.rowGap : style.columnGap) || 0;
        root.querySelectorAll<HTMLElement>(":scope > .vsui-rail-item").forEach(el => {
            const r = el.getBoundingClientRect();
            sizes.current[Number(el.dataset.index)] = vertical ? r.height : r.width;
        });
        const avail = vertical ? root.clientHeight : root.clientWidth;
        const moreRect = moreRef.current?.getBoundingClientRect();
        const more = (moreRect ? (vertical ? moreRect.height : moreRect.width) : 32) + gap;
        let used = 0;
        let fit = 0;
        for (let i = 0; i < count; i++) {
            const size = sizes.current[i];
            // Not measured yet: show everything once, measure, then decide.
            if (size === undefined) {
                setVisible(count);
                return;
            }
            const reserve = i < count - 1 ? more : 0;
            if (used + size + reserve > avail + 0.5) break;
            used += size + gap;
            fit = i + 1;
        }
        setVisible(fit);
    }, [rootRef, moreRef, count, vertical, enabled]);

    // A different set of children: forget the sizes and measure them all again.
    React.useLayoutEffect(() => {
        sizes.current = [];
        setVisible(count);
    }, [count]);

    // The rail or any shown item changes size (panel resized, a tool's icon changed): fit again. A ResizeObserver
    // reports once on observe, after layout and before paint, so the first fit does not flash.
    React.useEffect(() => {
        const root = rootRef.current;
        if (!root || !enabled || typeof ResizeObserver === "undefined") return undefined;
        const observer = new ResizeObserver(() => recompute());
        observer.observe(root);
        root.querySelectorAll(":scope > .vsui-rail-item").forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, [rootRef, enabled, recompute, visible]);

    return enabled ? Math.min(visible, count) : count;
}
