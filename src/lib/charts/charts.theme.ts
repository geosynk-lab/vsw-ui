import { dataFillRules } from "../theme/dataFillRules";
import { focusRing } from "../theme/states";
import { COLOR, FONT_SIZE_PX, RADIUS, RADIUS_ROLE, SHADOW } from "../tokens";

/** The chart tooltip surface: Nivo's `theme.tooltip.container` and ChartTooltip both use it, so they match. */
export const chartTooltipSurface = {
    background: COLOR.surface.primary,
    color: COLOR.text.primary,
    fontSize: FONT_SIZE_PX.caption,
    borderRadius: RADIUS_ROLE.surface,
    boxShadow: SHADOW.overlay,
    border: `1px solid ${COLOR.border.primary}`,
    padding: "6px 10px",
} as const;

export const chartClassRules = {
    ".vsui-chart-card": {
        border: `1px solid ${COLOR.border.primary}`,
        borderRadius: RADIUS_ROLE.surface,
        backgroundColor: COLOR.surface.primary,
        color: COLOR.text.primary,
        minWidth: 0,
    },
    ".vsui-chart-subtitle": { color: COLOR.text.secondary },
    ".vsui-chart-legend": { listStyle: "none", margin: 0, padding: 0 },
    ".vsui-legend-key": { width: 10, height: 10, borderRadius: 2, backgroundColor: "var(--vsui-key)" },
    ".vsui-chart-plot": { position: "relative", minWidth: 0 },
} as const;

/** BarHistogram: stacked bars with rounded tops on a baseline; segments use the data-fill rules. */
export const histogramClassRules = {
    ".vsui-histogram-plot": { borderBottom: `1px solid ${COLOR.border.primary}` },
    ".vsui-histogram-bar": {
        boxSizing: "border-box",
        overflow: "hidden",
        borderRadius: `${RADIUS.sm} ${RADIUS.sm} 0 0`,
        outline: "none",
        "&:focus-visible": focusRing,
    },
    ".vsui-histogram-seg": {
        display: "block",
        flex: "1 1 0",
        minHeight: 1,
        boxSizing: "border-box",
        border: "0 solid transparent",
        backgroundColor: "var(--vsui-data-fill)",
        ...dataFillRules("var(--vsui-data-fill)", "var(--vsui-data-text)"),
    },
    // Read by screen readers, not drawn (the bin summary).
    ".vsui-visually-hidden": {
        position: "absolute",
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0 0 0 0)",
        whiteSpace: "nowrap",
        border: 0,
    },
} as const;
