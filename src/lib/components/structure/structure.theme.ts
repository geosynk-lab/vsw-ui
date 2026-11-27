import { DISABLED_OPACITY, FOCUS, HOVER, SURFACE_HOVER, focusRingInset } from "../../theme/states";
import { COLOR, CONTROL_HEIGHT, FONT_SIZE, FONT_WEIGHT, MOTION, RADIUS_ROLE, SPACE_PX, Z_INDEX } from "../../tokens";

export const structureThemeOverrides = {
    MuiTabs: {
        styleOverrides: {
            root: { minHeight: CONTROL_HEIGHT.md, borderBottom: `1px solid ${COLOR.border.primary}` },
            indicator: { backgroundColor: COLOR.accent.primary, height: 2 },
        },
    },
    MuiTab: {
        defaultProps: { disableRipple: true },
        styleOverrides: {
            root: {
                minHeight: 36,
                minWidth: 0,
                padding: `0 ${SPACE_PX.md}`,
                gap: SPACE_PX.xs,
                textTransform: "none",
                fontSize: FONT_SIZE.body2,
                fontWeight: FONT_WEIGHT.medium,
                color: COLOR.text.secondary,
                "&.Mui-selected": { color: COLOR.text.primary, fontWeight: FONT_WEIGHT.semibold },
                [HOVER]: { color: COLOR.text.primary, backgroundColor: SURFACE_HOVER },
                [FOCUS]: focusRingInset,
            },
        },
    },
    MuiTableCell: {
        styleOverrides: {
            root: { fontSize: FONT_SIZE.body2, borderBottom: `1px solid ${COLOR.border.secondary}`, padding: `0 ${SPACE_PX.md}`, height: 36 },
            head: { fontSize: FONT_SIZE.caption, fontWeight: FONT_WEIGHT.semibold, color: COLOR.text.secondary, height: 32, backgroundColor: COLOR.surface.secondary },
            sizeSmall: { height: 28 },
        },
    },
    MuiTableRow: {
        styleOverrides: {
            root: {
                "&.MuiTableRow-hover:hover, &.vsui-force-hover": { backgroundColor: SURFACE_HOVER },
                "&.Mui-selected, &.Mui-selected:hover": { backgroundColor: COLOR.interactive.itemSelected },
            },
        },
    },
    MuiTableSortLabel: {
        styleOverrides: { root: { "&.Mui-active": { color: COLOR.text.primary } }, icon: { fontSize: 16 } },
    },
    MuiListItemIcon: {
        styleOverrides: { root: { minWidth: 0, color: "inherit", ".MuiMenuItem-root &": { minWidth: 0 } } },
    },
    MuiListItemText: {
        styleOverrides: { primary: { fontSize: FONT_SIZE.body2 } },
    },
    MuiDialog: {
        styleOverrides: { paper: { borderRadius: RADIUS_ROLE.surface, boxShadow: "var(--shadowElevated, 0 10px 20px rgba(0,0,0,0.19))" } },
    },
    MuiDialogTitle: {
        styleOverrides: { root: { fontSize: FONT_SIZE.h6, fontWeight: FONT_WEIGHT.semibold, padding: `${SPACE_PX.lg} ${SPACE_PX.lg} ${SPACE_PX.sm}` } },
    },
    MuiDialogContent: {
        styleOverrides: { root: { padding: `${SPACE_PX.sm} ${SPACE_PX.lg}` } },
    },
    MuiDialogActions: {
        styleOverrides: { root: { padding: `${SPACE_PX.md} ${SPACE_PX.lg} ${SPACE_PX.lg}` } },
    },
} as const;

/** Layout pieces that are not MUI components. */
export const structureClassRules = {
    ".vsui-panel-header": { borderBottom: `1px solid ${COLOR.border.primary}` },
    ".vsui-panel-header .vsui-panel-subtitle, .vsui-list-row .vsui-row-meta, .vsui-section-header .vsui-section-count": {
        color: COLOR.text.secondary,
    },
    ".vsui-toolbar.vsui-toolbar-divided": { borderBottom: `1px solid ${COLOR.border.secondary}` },
    ".vsui-list-row, .vsui-section-header": {
        width: "100%",
        textAlign: "left",
        borderRadius: RADIUS_ROLE.control,
        color: COLOR.text.primary,
        "&.vsui-clickable": { cursor: "pointer" },
        "&.vsui-clickable:hover, &.vsui-force-hover": { backgroundColor: SURFACE_HOVER },
        "&.Mui-focusVisible, &:focus-visible, &.vsui-force-focus": focusRingInset,
        "&.vsui-selected": { backgroundColor: COLOR.interactive.itemSelected },
        "&.Mui-disabled, &.vsui-disabled": { opacity: DISABLED_OPACITY, cursor: "default" },
    },
    ".vsui-list-row .vsui-row-hit": { flex: 1, minWidth: 0, justifyContent: "flex-start", textAlign: "left", borderRadius: "inherit", color: "inherit" },
    ".vsui-list-row .vsui-row-leading": { color: COLOR.text.secondary, display: "inline-flex" },
    ".vsui-section-header .vsui-section-chevron": { display: "inline-flex", color: COLOR.text.secondary, transition: `transform ${MOTION.fast} ${MOTION.ease}` },
    ".vsui-section-header[aria-expanded='false'] .vsui-section-chevron": { transform: "rotate(-90deg)" },
    ".MuiMenuItem-root.vsui-menu-danger": { color: COLOR.status.error.text },
    ".vsui-panel-footer": { borderTop: `1px solid ${COLOR.border.primary}` },
    ".vsui-sidebar-panel, .vsui-detail-panel": { backgroundColor: COLOR.surface.primary, color: COLOR.text.primary },
    ".vsui-card": { border: `1px solid ${COLOR.border.primary}`, borderRadius: RADIUS_ROLE.surface, backgroundColor: COLOR.surface.primary },
    ".vsui-kv-list": { margin: 0, display: "flex", flexDirection: "column" },
    ".vsui-kv-row": { padding: `${SPACE_PX.sm} 0`, borderBottom: `1px solid ${COLOR.border.secondary}` },
    ".vsui-kv-row:last-child": { borderBottom: 0 },
    ".vsui-kv-dense .vsui-kv-row": { padding: `${SPACE_PX.xs} 0` },
    ".vsui-kv-label": { flex: "none" },
    ".vsui-kv-value": { margin: 0, fontVariantNumeric: "tabular-nums" },
    ".vsui-drawer-panel": {
        position: "absolute",
        inset: 0,
        zIndex: Z_INDEX.drawer,
        backgroundColor: COLOR.surface.primary,
        color: COLOR.text.primary,
    },
    ".vsui-stepper": { margin: 0, padding: 0, listStyle: "none", width: "100%" },
    ".vsui-step-li": { listStyle: "none" },
    ".vsui-step-btn": {
        display: "inline-flex",
        alignItems: "center",
        gap: SPACE_PX.xs,
        padding: `2px ${SPACE_PX.xs}`,
        border: 0,
        borderRadius: RADIUS_ROLE.control,
        background: "transparent",
        color: COLOR.text.secondary,
        minWidth: 0,
        "&.vsui-clickable": { cursor: "pointer" },
        "&.vsui-clickable:hover": { backgroundColor: SURFACE_HOVER, color: COLOR.text.primary },
        "&.vsui-clickable:focus-visible": focusRingInset,
        "&.vsui-step-active": { color: COLOR.text.primary },
        "&.vsui-step-done": { color: COLOR.text.primary },
    },
    ".vsui-step-num": {
        flex: "none",
        width: 20,
        height: 20,
        borderRadius: "50%",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: FONT_SIZE.caption,
        fontWeight: FONT_WEIGHT.semibold,
        border: `1px solid ${COLOR.border.primary}`,
        backgroundColor: COLOR.surface.secondary,
        color: COLOR.text.secondary,
        ".vsui-step-active &": {
            backgroundColor: COLOR.emphasizedButton.bg,
            borderColor: COLOR.emphasizedButton.border,
            color: COLOR.emphasizedButton.fg,
        },
        ".vsui-step-done &": {
            backgroundColor: COLOR.status.success.subtle,
            borderColor: COLOR.status.success.text,
            color: COLOR.status.success.text,
        },
    },
    ".vsui-step-label": { fontWeight: FONT_WEIGHT.medium, ".vsui-step-active &": { fontWeight: FONT_WEIGHT.semibold } },
    ".vsui-step-line": {
        flex: 1,
        height: 1,
        minWidth: 8,
        backgroundColor: COLOR.border.primary,
        "&.vsui-step-done": { backgroundColor: COLOR.status.success.text },
    },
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
    },
    ".vsui-legend-mark": { flex: "none", backgroundColor: "var(--vsui-legend-color)" },
    ".vsui-legend-dot": { width: 8, height: 8, borderRadius: "50%" },
    ".vsui-legend-swatch": { width: 12, height: 12, borderRadius: RADIUS_ROLE.badge, border: `1px solid ${COLOR.border.primary}` },
    ".vsui-legend-line": { width: 14, height: 3, borderRadius: RADIUS_ROLE.badge },
    ".vsui-legend-count": { fontVariantNumeric: "tabular-nums" },
} as const;
