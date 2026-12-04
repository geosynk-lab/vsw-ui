import { dataFillRules } from "../../theme/dataFillRules";
import { DISABLED_OPACITY, SURFACE_HOVER, focusRingInset } from "../../theme/states";
import { COLOR, RADIUS_ROLE, SPACE_PX } from "../../tokens";

/** Legend items and marks (dot, swatch, line; data fills). */
export const legendClassRules = {
    ".vsui-legend-item": {
        display: "inline-flex",
        alignItems: "center",
        gap: SPACE_PX.xs,
        padding: `2px ${SPACE_PX.xs}`,
        border: 0,
        borderRadius: RADIUS_ROLE.control,
        background: "transparent",
        color: COLOR.text.primary,
        "&.vsui-clickable": { cursor: "pointer" },
        "&.vsui-clickable:hover": { backgroundColor: SURFACE_HOVER },
        "&.vsui-clickable:focus-visible": focusRingInset,
        "&.vsui-legend-inactive": { opacity: DISABLED_OPACITY, textDecoration: "line-through" },
        // grow: equal-width items that share the row (a legend under a full-width chart or strip).
        "&.vsui-legend-grow": { flex: "1 1 0", minWidth: 0, justifyContent: "center" },
    },
    ".vsui-legend-mark": { flex: "none", backgroundColor: "var(--vsui-legend-color)", ...dataFillRules("var(--vsui-legend-color)", "inherit") },
    ".vsui-legend-dot": { width: 8, height: 8, borderRadius: "50%" },
    ".vsui-legend-swatch": { width: 12, height: 12, borderRadius: RADIUS_ROLE.badge, border: `1px solid ${COLOR.border.primary}` },
    ".vsui-legend-line": { width: 14, height: 3, borderRadius: RADIUS_ROLE.badge, "&[data-line='dashed']": { height: 0, borderRadius: 0, backgroundColor: "transparent", borderTop: "2px dashed var(--vsui-legend-color)" } },
    ".vsui-legend-count": { fontVariantNumeric: "tabular-nums" },
} as const;
