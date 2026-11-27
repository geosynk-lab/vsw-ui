/**
 * Chart colours. Categorical order is fixed: series N always gets slot N (never cycle; a 9th series folds
 * into "Other"). Validated (dataviz validate_palette.js): CVD and normal-vision separation pass in light
 * (on #ffffff) and dark. Light slots 3, 4, 5 are under 3:1 on white, so charts always show a legend or labels.
 * Plain hex on purpose: Nivo writes colours into SVG attributes, where CSS variables do not work.
 */
export const CHART_COLORS = {
    light: ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300", "#6250d6", "#e34948"],
    dark: ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181", "#0ca30c", "#9085e9", "#e66767"],
} as const;

/** Status colours for charts (pass / fail…). Reserved: never use them as series colours. */
export const CHART_STATUS = {
    good: "#0ca30c",
    warning: "#fab219",
    serious: "#ec835a",
    critical: "#d03b3b",
} as const;

/** Single-hue ramp (light → dark) for magnitude: heatmaps, choropleths. */
export const CHART_SEQUENTIAL = ["#cde2fb", "#9ec5f4", "#6da7ec", "#3987e5", "#2a78d6", "#1c5cab", "#104281", "#0d366b"] as const;

export function chartColors(isDark: boolean): readonly string[] {
    return isDark ? CHART_COLORS.dark : CHART_COLORS.light;
}
