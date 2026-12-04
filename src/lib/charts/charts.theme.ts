import { COLOR, FONT_SIZE_PX, RADIUS_ROLE, SHADOW } from "../tokens";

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
