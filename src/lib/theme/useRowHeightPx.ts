import * as React from "react";

import { DENSITY_VAR } from "../tokens";

/** The touch minimum for rows right now: 0 on desktop, 44 under touch density. */
function readTargetMin(): number {
    if (typeof document === "undefined") return 0;
    const px = parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue(DENSITY_VAR.targetMin));
    return Number.isFinite(px) ? px : 0;
}

/** Density is a :root variable set by a style tag (VsuiThemeProvider) or by the pointer media query: watch both. */
function subscribe(onChange: () => void): () => void {
    const media = window.matchMedia?.("(pointer: coarse)");
    media?.addEventListener?.("change", onChange);
    const styles = new MutationObserver(onChange);
    styles.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => {
        media?.removeEventListener?.("change", onChange);
        styles.disconnect();
    };
}

/**
 * A row height in px that follows density, for virtual lists (which need a number, not `max(36px, var(...))`).
 * Returns `px` on desktop and at least the touch minimum under touch density, the same as `rowHeight(px)` in CSS.
 */
export function useRowHeightPx(px: number): number {
    const min = React.useSyncExternalStore(subscribe, readTargetMin, () => 0);
    return Math.max(px, min);
}
