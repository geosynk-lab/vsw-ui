/** Transition timing tokens. Respect prefers-reduced-motion via reducedMotionRules. */
export const MOTION = {
    fast: "120ms",
    normal: "180ms",
    ease: "cubic-bezier(0.2, 0, 0, 1)",
} as const;

export const reducedMotionRules = {
    "@media (prefers-reduced-motion: reduce)": {
        ".vsui-item-card, .vsui-surface-card, .vsui-option-card, .vsui-card-chevron, .vsui-section-chevron, .vsui-tree-chevron, .vsui-ls-seg, .vsui-cal-day, .vsui-chainage-seg, .vsui-chainage-row-chevron, .vsui-pager-dot-mark, .vsui-dock-panel, .MuiCollapse-root": {
            transition: "none",
        },
        ".vsui-drawer-side, .vsui-ls-seg-done, .vsui-ls-seg-error, .vsui-ls-seg-data, .vsui-ls-seg-next, .vsui-ls-centre-move::before": {
            animation: "none",
        },
        ".vsui-busy-icon-fill, .vsui-ls-sweep, .MuiCircularProgress-svg, .MuiCircularProgress-circle, .MuiLinearProgress-bar1, .MuiLinearProgress-bar2": {
            animation: "none",
        },
    },
} as const;
