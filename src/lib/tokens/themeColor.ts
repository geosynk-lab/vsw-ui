/**
 * Host theme colours an app may pick from config (a status colour, for example). A closed list of VertiGIS theme
 * token names, never a hex or rgb value: the colour follows the app's branding and light / dark theme, and config
 * (or generated code) cannot bring in a colour of its own. Background colours are left out: a dot or tint in the
 * panel colour would not show.
 */
const THEME_COLOR_FALLBACKS = {
    primaryAccent: "#007ac2",
    primaryForeground: "#212121",
    secondaryForeground: "#595959",
    emphasizedButtonBackground: "#ffc709",
    alertRedBackground: "#b22222",
    alertAmberBackground: "#9e4300",
    alertGreenBackground: "#006e36",
    alertGrayBackground: "#2c2c2c",
} as const;

export type ThemeColor = keyof typeof THEME_COLOR_FALLBACKS;

/** Every allowed name, in a stable order (for a Designer picker or docs). */
export const THEME_COLORS = Object.keys(THEME_COLOR_FALLBACKS) as readonly ThemeColor[];

/** True when `value` is one of `THEME_COLORS` (exact, case-sensitive). */
export function isThemeColor(value: unknown): value is ThemeColor {
    return typeof value === "string" && Object.prototype.hasOwnProperty.call(THEME_COLOR_FALLBACKS, value);
}

/** The CSS value for a theme colour: the host variable with a light-theme fallback. */
export function themeColorVar(color: ThemeColor): string {
    return `var(--${color}, ${THEME_COLOR_FALLBACKS[color]})`;
}
