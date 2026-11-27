/**
 * Corner radius. One name per step. Which element uses which step is fixed in RADIUS_ROLE.
 * `lg` reads either host variable name (--borderRadiusLg or --borderRadiusLarge).
 */
export const RADIUS = {
    none: "0",
    sm: "var(--borderRadiusSm, 2px)",
    md: "var(--borderRadius, 4px)",
    lg: "var(--borderRadiusLg, var(--borderRadiusLarge, 8px))",
    pill: "9999px",
    round: "50%",
} as const;

/** The radius each kind of element uses. Components read this, never RADIUS directly. */
export const RADIUS_ROLE = {
    control: RADIUS.md, // button, icon button, input, select, search
    badge: RADIUS.sm, // badge, small tag
    chip: RADIUS.pill, // chip, filter chip
    surface: RADIUS.lg, // card, paper, dialog, popover, menu
    avatar: RADIUS.round,
} as const;

export type RadiusStep = keyof typeof RADIUS;
