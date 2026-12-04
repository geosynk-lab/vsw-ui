/**
 * Data colours: the colour of a thing in the data (a pavement layer, a test result, a series), as opposed to UI
 * chrome. One description works in the DOM (CSS variables that follow the host theme) and on canvas, maps and
 * Plotly (plain hex). Apps never write a colour: they name a tone, a chart status, a series slot, a host theme
 * colour, or a key in a palette registered once at bootstrap.
 */
import type * as React from "react";

import { CHART_STATUS, chartColors, chartContrastText } from "./chartPalette";
import { COLOR, type StatusTone } from "./color";
import { themeColorVar, type ThemeColor } from "./themeColor";

/** A status tone, or neutral (StatusBadge `tone`). */
export type BadgeTone = StatusTone | "neutral";
export type DataStatus = keyof typeof CHART_STATUS;
export type DataSeries = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type DataColor = { tone: BadgeTone } | { status: DataStatus } | { series: DataSeries } | { theme: ThemeColor } | { palette: string; key: string };

/** How a data colour fills its shape: solid, hatched (gap / missing), dashed outline (error), empty outline (not started). */
export type DataFill = "solid" | "hatched" | "dashed" | "empty";

export interface ResolvedDataColor {
    /** Plain hex for canvas, maps and Plotly. */
    fill: string;
    /** Black or white, whichever reads on `fill` (>= 4.5:1). */
    text: string;
    /** CSS value for the DOM: the host or palette variable with `fill` as fallback, so it follows the theme. */
    cssFill: string;
    /** CSS text colour paired with `cssFill`. */
    cssText: string;
}

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Solid tone colours per mode: the host alert fallbacks in light, VsuiThemeProvider's dark status colours in dark. */
const TONE_HEX: Record<"light" | "dark", Record<BadgeTone, string>> = {
    light: { error: "#b22222", warning: "#9e4300", success: "#006e36", info: "#2c2c2c", neutral: "#595959" },
    dark: { error: "#ff7b7b", warning: "#ffb74d", success: "#6ee09c", info: "#c2c8d2", neutral: "#a8b0bc" },
};

const THEME_HEX_LIGHT: Record<ThemeColor, string> = {
    primaryAccent: "#007ac2",
    primaryForeground: "#212121",
    secondaryForeground: "#595959",
    emphasizedButtonBackground: "#ffc709",
    alertRedBackground: "#b22222",
    alertAmberBackground: "#9e4300",
    alertGreenBackground: "#006e36",
    alertGrayBackground: "#2c2c2c",
};
const THEME_HEX_DARK: Partial<Record<ThemeColor, string>> = { primaryForeground: "#e8e8e8", secondaryForeground: "#a8b0bc" };

/** Host foreground paired with each theme colour, so text follows the host when it restyles the fill. */
const THEME_TEXT: Record<ThemeColor, string> = {
    primaryAccent: COLOR.surface.primary,
    primaryForeground: COLOR.surface.primary,
    secondaryForeground: COLOR.surface.primary,
    emphasizedButtonBackground: COLOR.emphasizedButton.fg,
    alertRedBackground: COLOR.status.error.onSolid,
    alertAmberBackground: COLOR.status.warning.onSolid,
    alertGreenBackground: COLOR.status.success.onSolid,
    alertGrayBackground: COLOR.status.info.onSolid,
};

/** A palette entry: a fill hex, or a fill with the text colour that reads on it (else black or white is picked). */
export type PaletteEntry = string | { fill: string; text?: string };

const palettes = new Map<string, Map<string, { fill: string; text: string }>>();

/** Expands #abc to #aabbcc and lower-cases, so contrast and canvas code see one form. */
function normalizeHex(hex: string): string {
    const h = hex.trim().toLowerCase();
    return h.length === 4 ? `#${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}` : h;
}

/**
 * A CSS custom-property-safe name part. Letters and digits pass; every other character (including `-` and `_`)
 * becomes `_<hex code point>_`, so two different names never map to the same variable ("a-b"+"c" vs "a"+"b-c").
 */
const cssName = (s: string): string => s.replace(/[^A-Za-z0-9]/g, ch => `_${(ch.codePointAt(0) ?? 0).toString(16)}_`);

const isHex = (v: unknown): v is string => typeof v === "string" && HEX.test(v.trim());
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/**
 * Registers named palettes once at app bootstrap: `{ layer: { AC: "#2a78d6", DGB: { fill: "#ffd54f", text: "#000" } } }`.
 * Entries resolve to `var(--vsuiPalette-<name>-<key>, <fill>)` and `var(--vsuiPalette-<name>-<key>-text, <text>)`,
 * so a brand stylesheet can override both; name and key are escaped into the variable name (letters and digits
 * stay as they are). Colours must be hex (#rgb or #rrggbb); bad input is skipped with a warning, never thrown.
 * Registering a name again replaces that palette.
 */
export function registerPalettes(p: Record<string, Record<string, PaletteEntry>>): void {
    if (!isRecord(p)) {
        console.warn("[vsw-ui] registerPalettes expects an object of palettes; nothing was registered.");
        return;
    }
    for (const [name, entries] of Object.entries(p)) {
        if (!isRecord(entries)) {
            console.warn(`[vsw-ui] registerPalettes: palette ${name} is not an object; skipped.`);
            continue;
        }
        const map = new Map<string, { fill: string; text: string }>();
        for (const [key, value] of Object.entries(entries)) {
            const fill = isHex(value) ? value : isRecord(value) && isHex(value.fill) ? value.fill : undefined;
            if (!fill) {
                console.warn(`[vsw-ui] registerPalettes: ${name}.${key} is not a hex colour; it shows as neutral.`);
                continue;
            }
            const hex = normalizeHex(fill);
            const text = isRecord(value) && isHex(value.text) ? normalizeHex(value.text) : chartContrastText(hex);
            map.set(key, { fill: hex, text });
        }
        palettes.set(name, map);
    }
}

/** The registered fill hex for a palette entry, or undefined. */
export function paletteColor(name: string, key: string): string | undefined {
    return palettes.get(name)?.get(key)?.fill;
}

/** Forgets every registered palette (tests). */
export function clearPalettes(): void {
    palettes.clear();
}

/** True for a DataColor object (as opposed to a ThemeColor name or a raw CSS string). */
export function isDataColor(value: unknown): value is DataColor {
    if (!value || typeof value !== "object") return false;
    return "tone" in value || "status" in value || "series" in value || "theme" in value || ("palette" in value && "key" in value);
}

function neutral(isDark: boolean): ResolvedDataColor {
    const fill = TONE_HEX[isDark ? "dark" : "light"].neutral;
    return { fill, text: chartContrastText(fill), cssFill: COLOR.text.secondary, cssText: COLOR.surface.primary };
}

const plain = (hex: string): ResolvedDataColor => {
    const text = chartContrastText(hex);
    return { fill: hex, text, cssFill: hex, cssText: text };
};

/**
 * Resolves a data colour for the current mode. Never throws: an unknown tone, status, series, theme name or
 * palette key falls back to the neutral tone.
 */
export function resolveDataColor(c: DataColor, isDark: boolean): ResolvedDataColor {
    const mode = isDark ? "dark" : "light";
    if ("palette" in c) {
        const entry = palettes.get(c.palette)?.get(c.key);
        if (!entry) return neutral(isDark);
        const v = `--vsuiPalette-${cssName(c.palette)}-${cssName(c.key)}`;
        return { fill: entry.fill, text: entry.text, cssFill: `var(${v}, ${entry.fill})`, cssText: `var(${v}-text, ${entry.text})` };
    }
    if ("tone" in c) {
        if (c.tone === "neutral" || !(c.tone in COLOR.status)) return neutral(isDark);
        const fill = TONE_HEX[mode][c.tone];
        return { fill, text: chartContrastText(fill), cssFill: COLOR.status[c.tone].solid, cssText: COLOR.status[c.tone].onSolid };
    }
    if ("status" in c) {
        const hex = (CHART_STATUS as Record<string, string>)[c.status];
        return hex ? plain(hex) : neutral(isDark);
    }
    if ("series" in c) {
        const hex = chartColors(isDark)[c.series];
        return hex ? plain(hex) : neutral(isDark);
    }
    if ("theme" in c) {
        const hex = (isDark ? THEME_HEX_DARK[c.theme] : undefined) ?? THEME_HEX_LIGHT[c.theme];
        if (!hex) return neutral(isDark);
        return { fill: hex, text: chartContrastText(hex), cssFill: themeColorVar(c.theme), cssText: THEME_TEXT[c.theme] };
    }
    return neutral(isDark);
}

/** The two custom properties data-fill rules read; typed so the object can go straight into `style`. */
export type DataColorVars = React.CSSProperties & Record<"--vsui-data-fill" | "--vsui-data-text", string>;

/** CSS custom properties `--vsui-data-fill` / `--vsui-data-text` for a library element styled by data-fill rules. */
export function dataColorVars(c: DataColor, isDark: boolean): DataColorVars {
    const r = resolveDataColor(c, isDark);
    return { "--vsui-data-fill": r.cssFill, "--vsui-data-text": r.cssText };
}
