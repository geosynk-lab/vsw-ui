import { DISABLED_OPACITY, FOCUS, HOVER, SURFACE_HOVER, focusRingInset } from "../../theme/states";
import { COLOR, CONTROL_HEIGHT, FONT_SIZE, FONT_WEIGHT, MOTION, RADIUS_ROLE, ROW_HEIGHT_PX, SHADOW, SPACE_PX, Z_INDEX, rowHeight } from "../../tokens";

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
                minHeight: rowHeight(36),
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
            root: { fontSize: FONT_SIZE.body2, borderBottom: `1px solid ${COLOR.border.secondary}`, padding: `0 ${SPACE_PX.md}`, height: rowHeight(ROW_HEIGHT_PX.table.md) },
            head: { fontSize: FONT_SIZE.caption, fontWeight: FONT_WEIGHT.semibold, color: COLOR.text.secondary, height: ROW_HEIGHT_PX.tableHead, backgroundColor: COLOR.surface.secondary },
            alignRight: { fontVariantNumeric: "tabular-nums" },
            sizeSmall: { height: rowHeight(ROW_HEIGHT_PX.table.sm) },
        },
    },
    MuiTableRow: {
        styleOverrides: {
            root: {
                "&.MuiTableRow-hover:hover, &.vsui-force-hover": { backgroundColor: SURFACE_HOVER },
                "&.Mui-selected, &.Mui-selected:hover": { backgroundColor: COLOR.interactive.itemSelected },
                "&.vsui-clickable": { cursor: "pointer" },
                "&.vsui-clickable:focus-visible": focusRingInset,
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
        styleOverrides: { paper: { borderRadius: RADIUS_ROLE.surface, boxShadow: SHADOW.overlay } },
    },
    MuiDialogTitle: {
        styleOverrides: { root: { fontSize: FONT_SIZE.h6, fontWeight: FONT_WEIGHT.semibold, padding: `${SPACE_PX.lg} ${SPACE_PX.lg} ${SPACE_PX.sm}` } },
    },
    MuiDialogContent: {
        styleOverrides: { root: { padding: `${SPACE_PX.sm} ${SPACE_PX.lg}`, "&.vsui-dialog-headerless": { padding: SPACE_PX.lg } } },
    },
    MuiDialogActions: {
        styleOverrides: { root: { padding: `${SPACE_PX.md} ${SPACE_PX.lg} ${SPACE_PX.lg}` } },
    },
} as const;

/** Layout pieces that are not MUI components. */
export const structureClassRules = {
    ".vsui-muted": { color: COLOR.text.secondary },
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
        // Selected keeps its tint on hover; the accent bar carries the state (the tint alone is ~1.18:1).
        "&.vsui-selected, &.vsui-selected.vsui-clickable:hover, &.vsui-selected.vsui-force-hover": {
            backgroundColor: COLOR.selected.bg,
            boxShadow: `inset 3px 0 0 ${COLOR.selected.border}`,
        },
        "&.vsui-selected.vsui-clickable:hover, &.vsui-selected.vsui-force-hover": { backgroundColor: COLOR.selected.bgHover },
        "&.Mui-disabled, &.vsui-disabled": { opacity: DISABLED_OPACITY, cursor: "default" },
    },
    ".vsui-list-row .vsui-row-hit": {
        flex: 1,
        minWidth: 0,
        justifyContent: "flex-start",
        textAlign: "left",
        borderRadius: "inherit",
        color: "inherit",
        "&.Mui-focusVisible, &:focus-visible": focusRingInset,
    },
    ".vsui-list-row .vsui-row-rename": { width: "100%", fontSize: "inherit", "& input": { padding: `0 ${SPACE_PX.xs}`, borderRadius: RADIUS_ROLE.control, boxShadow: `inset 0 0 0 1px ${COLOR.border.focus}` } },
    ".vsui-list-row .vsui-row-leading": { color: COLOR.text.secondary, display: "inline-flex" },
    ".MuiMenuItem-root.vsui-menu-danger": { color: COLOR.status.error.text },
    ".vsui-card": { border: `1px solid ${COLOR.border.primary}`, borderRadius: RADIUS_ROLE.surface, backgroundColor: COLOR.surface.primary },
    ".vsui-table-banded .MuiTableBody-root .MuiTableRow-root:nth-of-type(even):not(.Mui-selected)": { backgroundColor: COLOR.surface.secondary },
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
        outline: "none",
    },
    ".vsui-drawer-backdrop": {
        position: "absolute",
        inset: 0,
        zIndex: Z_INDEX.drawer,
        display: "flex",
        outline: "none",
        "&.vsui-drawer-align-right": { justifyContent: "flex-end" },
    },
    ".vsui-drawer-scrim": {
        position: "absolute",
        inset: 0,
        backgroundColor: COLOR.surface.overlay,
    },
    ".vsui-drawer-panel.vsui-drawer-side": {
        position: "relative",
        inset: "auto",
        width: 260,
        maxWidth: "85%",
        boxShadow: SHADOW.overlay,
        "&.vsui-drawer-left": {
            borderRight: `1px solid ${COLOR.border.primary}`,
            animation: `vsui-drawer-in-left ${MOTION.normal} ${MOTION.ease}`,
        },
        "&.vsui-drawer-right": {
            borderLeft: `1px solid ${COLOR.border.primary}`,
            animation: `vsui-drawer-in-right ${MOTION.normal} ${MOTION.ease}`,
        },
    },
    "@keyframes vsui-drawer-in-left": { from: { transform: "translateX(-100%)" }, to: { transform: "translateX(0)" } },
    "@keyframes vsui-drawer-in-right": { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
    ".vsui-breadcrumbs": {
        "& .MuiBreadcrumbs-ol": { flexWrap: "nowrap", overflow: "hidden" },
        "& .MuiBreadcrumbs-li": { minWidth: 0, display: "inline-flex", alignItems: "center" },
        "& .MuiBreadcrumbs-separator": { margin: `0 ${SPACE_PX.xs}`, color: COLOR.text.secondary },
    },
    ".vsui-crumb-btn": {
        display: "inline-flex",
        alignItems: "center",
        maxWidth: 160,
        padding: `2px ${SPACE_PX.xs}`,
        borderRadius: RADIUS_ROLE.control,
        color: COLOR.text.secondary,
        textAlign: "left",
        "&:hover": { backgroundColor: SURFACE_HOVER, color: COLOR.text.primary },
        "&.Mui-focusVisible, &:focus-visible": focusRingInset,
    },
    ".vsui-crumb-current": { fontWeight: FONT_WEIGHT.semibold, color: COLOR.text.primary, maxWidth: 180 },
    ".vsui-popover-header": { borderBottom: `1px solid ${COLOR.border.secondary}` },
    ".vsui-popover-footer": { borderTop: `1px solid ${COLOR.border.secondary}` },
    ".vsui-selection-bar": {
        padding: `${SPACE_PX.xs} ${SPACE_PX.md}`,
        borderRadius: RADIUS_ROLE.control,
        border: `1px solid ${COLOR.accent.primary}`,
        backgroundColor: COLOR.interactive.itemSelected,
        color: COLOR.text.primary,
        "& .vsui-selection-count": { fontWeight: FONT_WEIGHT.semibold, fontVariantNumeric: "tabular-nums" },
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
} as const;
