import { COLOR } from "../tokens";

/**
 * State selectors. Each includes a `vsui-force-*` class so the showcase can show a state without the
 * pointer — the showcase is then an exact picture of the real state.
 */
export const HOVER = "&:hover, &.vsui-force-hover";
export const FOCUS = "&.Mui-focusVisible, &:focus-visible, &.vsui-force-focus";
export const ACTIVE = "&:active, &.vsui-force-active";
export const DISABLED = "&.Mui-disabled";

/**
 * One focus ring for every control: a 2px gap in the panel colour, then a 2px ring.
 * Drawn with box-shadow (not outline) so the gap is even on every side and at the rounded corners,
 * and bordered variants do not read as a double border.
 */
export const focusRing = {
    outline: "none",
    boxShadow: `0 0 0 2px ${COLOR.surface.primary}, 0 0 0 4px ${COLOR.border.focus}`,
} as const;

/** Inset ring for full-width rows and cards, where an outer ring would be clipped by the scroll area. */
export const focusRingInset = {
    outline: `2px solid ${COLOR.border.focus}`,
    outlineOffset: "-2px",
} as const;

/** Disabled controls also fade, so the state reads even where the host's disabled colours are close to normal. */
export const DISABLED_OPACITY = 0.55;

/** Shared hover tints so interactive rows/cards and controls feel identical in Light and Dark themes. */
export const SURFACE_HOVER = `color-mix(in srgb, ${COLOR.text.primary} 6%, transparent)`;
export const CONTROL_HOVER = `color-mix(in srgb, ${COLOR.text.primary} 8%, transparent)`;
