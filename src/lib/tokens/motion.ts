/** Transition timing tokens. Respect prefers-reduced-motion via reducedMotionRule. */
export const MOTION = {
    fast: "120ms",
    normal: "180ms",
    ease: "cubic-bezier(0.2, 0, 0, 1)",
} as const;

export const reducedMotionRules = {
    "@media (prefers-reduced-motion: reduce)": {
        ".vsui-item-card, .vsui-option-card, .vsui-card-chevron, .vsui-section-chevron": {
            transition: "none",
        },
        ".vsui-busy-icon-fill, .vsui-ls-sweep": {
            animation: "none",
        },
    },
} as const;
