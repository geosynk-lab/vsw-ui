import { CONTROL_ACTIVE, CONTROL_HOVER, DISABLED, DISABLED_OPACITY, FOCUS, HOVER, focusRing } from "../../theme/states";
import { COLOR, CONTROL_HEIGHT, FONT_SIZE, FONT_WEIGHT, RADIUS_ROLE, SPACE_PX, Z_INDEX } from "../../tokens";

export const toggleGroupThemeOverrides = {
    MuiToggleButtonGroup: {
        styleOverrides: {
            root: {
                gap: 0,
                borderRadius: RADIUS_ROLE.control,
                // wrap: separate rounded buttons with a gap, so rows can break (MUI joins grouped buttons).
                "&.vsui-toggle-wrap": { flexWrap: "wrap", gap: SPACE_PX.xs },
                // separate: the same separate buttons on one row, sharing the full width equally.
                "&.vsui-toggle-separate": { display: "flex", width: "100%", gap: SPACE_PX.xs },
                "&.vsui-toggle-separate .MuiToggleButton-root": { flex: "1 1 0", minWidth: 0 },
                "&.vsui-toggle-wrap .MuiToggleButton-root, &.vsui-toggle-separate .MuiToggleButton-root": {
                    marginLeft: 0,
                    borderRadius: RADIUS_ROLE.control,
                    borderLeftColor: COLOR.button.border,
                    "&.Mui-selected": { borderLeftColor: COLOR.selected.border },
                    "&.Mui-disabled": { borderLeftColor: COLOR.button.borderDisabled },
                },
            },
        },
    },
    MuiToggleButton: {
        defaultProps: { disableRipple: true },
        styleOverrides: {
            root: {
                gap: SPACE_PX.xs,
                textTransform: "none",
                fontSize: FONT_SIZE.button,
                fontWeight: FONT_WEIGHT.semibold,
                lineHeight: 1,
                color: COLOR.button.fg,
                backgroundColor: COLOR.button.bg,
                borderColor: COLOR.button.border,
                "&.vsui-size-md": { height: CONTROL_HEIGHT.md, padding: `0 ${SPACE_PX.md}` },
                // Small toggles sit in dense chrome (chart headers, legends): small regular text, the fill shows the choice.
                "&.vsui-size-sm": {
                    height: CONTROL_HEIGHT.sm,
                    padding: `0 ${SPACE_PX.sm}`,
                    fontSize: FONT_SIZE.caption,
                    fontWeight: FONT_WEIGHT.regular,
                },
                "&.vsui-icon-only.vsui-size-md": { width: CONTROL_HEIGHT.md, padding: 0 },
                "&.vsui-icon-only.vsui-size-sm": { width: CONTROL_HEIGHT.sm, padding: 0 },
                // A preview (line style, dash, arrowhead) is wider than an icon: keep the height, let the width follow.
                "&.vsui-has-preview.vsui-icon-only": { width: "auto", minWidth: CONTROL_HEIGHT.md, padding: `0 ${SPACE_PX.sm}` },
                [HOVER]: { backgroundColor: CONTROL_HOVER },
                "&:active, &.vsui-force-active": { backgroundColor: CONTROL_ACTIVE },
                "&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.vsui-force-hover": {
                    backgroundColor: COLOR.selected.bg,
                    color: COLOR.selected.fg,
                    borderColor: COLOR.selected.border,
                    // Border + 1px inset ring = a 2px accent edge, so the state reads even when the tint is faint.
                    boxShadow: `inset 0 0 0 1px ${COLOR.selected.border}`,
                },
                "&.Mui-selected:hover, &.Mui-selected.vsui-force-hover": { backgroundColor: COLOR.selected.bgHover },
                [DISABLED]: { color: COLOR.button.fgDisabled, borderColor: COLOR.button.borderDisabled, opacity: DISABLED_OPACITY },
                [FOCUS]: { ...focusRing, zIndex: Z_INDEX.focus },
            },
        },
    },
} as const;
