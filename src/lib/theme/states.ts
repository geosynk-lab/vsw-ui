import { COLOR } from "../tokens";

/**
 * State selectors. Each includes a `vsui-force-*` class so the showcase can show a state without the
 * pointer — the showcase is then an exact picture of the real state.
 */
export const HOVER = "&:hover, &.vsui-force-hover";
export const FOCUS = "&.Mui-focusVisible, &:focus-visible, &.vsui-force-focus";
export const ACTIVE = "&:active, &.vsui-force-active";
export const DISABLED = "&.Mui-disabled";

/** One focus ring for every control. */
export const focusRing = {
    outline: `2px solid ${COLOR.border.focus}`,
    outlineOffset: "2px",
} as const;

/** Disabled controls also fade, so the state reads even where the host's disabled colours are close to normal. */
export const DISABLED_OPACITY = 0.55;
