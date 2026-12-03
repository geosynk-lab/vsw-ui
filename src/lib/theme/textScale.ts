import { FONT_SIZE_PX, fontSizeVar } from "../tokens";
import type { FontStep } from "../tokens";

/**
 * How big text is, app-wide.
 * - `"default"`: body 13 / 14px, small text 12px.
 * - `"compact"`: one step smaller, for dense side panels and dashboards. Nothing goes below 11px.
 */
export type TextScale = "default" | "compact";

const COMPACT_PX: Record<FontStep, number> = {
    h5: 18,
    h6: 15,
    subtitle1: 13,
    subtitle2: 12,
    body1: 13,
    body2: 12,
    caption: 11,
    overline: 11,
    micro: 11,
    button: 12,
};

/** The px size of a step at a scale (charts draw on canvas / SVG and need numbers). */
export const fontSizePx = (step: FontStep, scale: TextScale = "default"): number => (scale === "compact" ? COMPACT_PX[step] : FONT_SIZE_PX[step]);

/**
 * Global rules that set the text-size variables. On :root because popovers and menus mount outside the widget,
 * so text scale is app-wide like density: one setting per app.
 */
export function textScaleRules(scale: TextScale): Record<string, unknown> {
    if (scale === "default") return {};
    const vars = Object.fromEntries((Object.keys(COMPACT_PX) as FontStep[]).map(s => [fontSizeVar(s), `${COMPACT_PX[s]}px`]));
    return { ":root": vars };
}
