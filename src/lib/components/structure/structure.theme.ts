import { FOCUS, HOVER, focusRing } from "../../theme/states";
import { COLOR, CONTROL_HEIGHT, FONT_SIZE, FONT_WEIGHT, RADIUS_ROLE, SPACE_PX } from "../../tokens";

const rowHover = `color-mix(in srgb, ${COLOR.text.primary} 6%, transparent)`;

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
                [HOVER]: { color: COLOR.text.primary, backgroundColor: rowHover },
                [FOCUS]: { ...focusRing, outlineOffset: -2 },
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
                "&.MuiTableRow-hover:hover, &.vsui-force-hover": { backgroundColor: rowHover },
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
        "&.vsui-clickable:hover, &.vsui-force-hover": { backgroundColor: rowHover },
        "&.Mui-focusVisible, &:focus-visible, &.vsui-force-focus": { ...focusRing, outlineOffset: -2 },
        "&.vsui-selected": { backgroundColor: COLOR.interactive.itemSelected },
        "&.Mui-disabled, &.vsui-disabled": { opacity: 0.55, cursor: "default" },
    },
    ".vsui-list-row .vsui-row-hit": { flex: 1, minWidth: 0, justifyContent: "flex-start", textAlign: "left", borderRadius: "inherit", color: "inherit", font: "inherit" },
    ".vsui-list-row .vsui-row-leading": { color: COLOR.text.secondary, display: "inline-flex" },
    ".vsui-section-header .vsui-section-chevron": { display: "inline-flex", color: COLOR.text.secondary, transition: "transform 120ms" },
    ".vsui-section-header[aria-expanded='false'] .vsui-section-chevron": { transform: "rotate(-90deg)" },
    ".MuiMenuItem-root.vsui-menu-danger": { color: COLOR.status.error.text },
    ".vsui-panel-footer": { borderTop: `1px solid ${COLOR.border.primary}` },
    ".vsui-sidebar-panel, .vsui-detail-panel": { backgroundColor: COLOR.surface.primary, color: COLOR.text.primary },
    ".vsui-card": { border: `1px solid ${COLOR.border.primary}`, borderRadius: RADIUS_ROLE.surface, backgroundColor: COLOR.surface.primary },
} as const;
