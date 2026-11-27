import { COLOR, RADIUS_ROLE } from "../tokens";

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
