import { CONTROL_HEIGHT, DENSITY_VAR } from "../tokens";

/**
 * How big controls are.
 * - `"auto"` (default): desktop sizes, and touch sizes on a coarse pointer (tablet, phone).
 * - `"compact"`: always desktop sizes (28 / 32px controls).
 * - `"touch"`: always touch sizes, e.g. a field-tablet build or a "large controls" user setting.
 */
export type Density = "auto" | "compact" | "touch";

/** Touch sizes: controls 44px (WCAG 2.5.5), rows and labels at least 44px, small inline targets at least 32px. */
const TOUCH_VARS = {
    [DENSITY_VAR.controlSm]: CONTROL_HEIGHT.lg,
    [DENSITY_VAR.controlMd]: CONTROL_HEIGHT.lg,
    [DENSITY_VAR.targetMin]: CONTROL_HEIGHT.lg,
    [DENSITY_VAR.targetInline]: "32px",
} as const;

/**
 * Global rules that set the density variables. They live on :root because popovers and menus mount
 * outside the widget, so density is app-wide: one setting per app.
 */
export function densityRules(density: Density): Record<string, unknown> {
    if (density === "compact") return {};
    if (density === "touch") return { ":root": TOUCH_VARS };
    return { "@media (pointer: coarse)": { ":root": TOUCH_VARS } };
}
