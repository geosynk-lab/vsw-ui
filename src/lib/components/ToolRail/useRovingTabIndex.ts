import * as React from "react";

/** Controls a rail can stop on. Elements made -1 by this hook still match, so they stay in the rotation. */
const ITEM = 'button:not([disabled]), a[href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), [role="button"]:not([aria-disabled="true"])';
/** Inside these the arrow keys belong to the control (caret movement, slider value), not to the rail. */
const OWNS_ARROWS = 'input, select, textarea, [role="slider"], [role="spinbutton"], [contenteditable="true"]';

const items = (root: HTMLElement): HTMLElement[] => Array.from(root.querySelectorAll<HTMLElement>(ITEM));

/**
 * Roving tabindex (WAI-ARIA toolbar pattern): the rail is one Tab stop; arrow keys, Home and End move between
 * its controls. The stop is the last control used, else the pressed one, else the first.
 */
export function useRovingTabIndex(rootRef: React.RefObject<HTMLElement | null>, orientation: "horizontal" | "vertical"): {
    onKeyDown: React.KeyboardEventHandler<HTMLElement>;
    onFocus: React.FocusEventHandler<HTMLElement>;
} {
    const current = React.useRef<HTMLElement | null>(null);

    const sync = React.useCallback((): void => {
        const root = rootRef.current;
        if (!root) return;
        const all = items(root);
        const stop =
            (current.current && all.includes(current.current) ? current.current : null) ??
            all.find(el => el.getAttribute("aria-pressed") === "true") ??
            all[0];
        for (const el of all) {
            const want = el === stop ? 0 : -1;
            if (el.tabIndex !== want) el.tabIndex = want;
        }
    }, [rootRef]);

    // Children render on their own (a tool turns on, a button is added), so watch the DOM, not this component.
    React.useLayoutEffect(() => {
        const root = rootRef.current;
        if (!root) return undefined;
        sync();
        const observer = new MutationObserver(sync);
        observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["disabled", "aria-pressed", "aria-disabled"] });
        return () => observer.disconnect();
    }, [rootRef, sync]);

    const onFocus: React.FocusEventHandler<HTMLElement> = e => {
        const root = rootRef.current;
        if (root && e.target instanceof HTMLElement && items(root).includes(e.target)) {
            current.current = e.target;
            sync();
        }
    };

    const onKeyDown: React.KeyboardEventHandler<HTMLElement> = e => {
        const root = rootRef.current;
        const target = e.target;
        if (!root || !(target instanceof HTMLElement) || target.closest(OWNS_ARROWS)) return;
        const all = items(root);
        const at = all.indexOf(target);
        if (at < 0) return;
        const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
        const prevKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
        let to: number | null = null;
        if (e.key === nextKey) to = (at + 1) % all.length;
        else if (e.key === prevKey) to = (at - 1 + all.length) % all.length;
        else if (e.key === "Home") to = 0;
        else if (e.key === "End") to = all.length - 1;
        if (to === null) return;
        e.preventDefault();
        all[to]?.focus();
    };

    return { onKeyDown, onFocus };
}
