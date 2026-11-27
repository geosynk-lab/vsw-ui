import { DISABLED, DISABLED_OPACITY, FOCUS, HOVER, focusRing } from "../../theme/states";
import { COLOR, CONTROL_HEIGHT, FONT_SIZE, FONT_WEIGHT, RADIUS_ROLE, SPACE_PX } from "../../tokens";

const ghostHover = `color-mix(in srgb, ${COLOR.text.primary} 8%, transparent)`;

export const toggleGroupThemeOverrides = {
    MuiToggleButtonGroup: {
        styleOverrides: {
            root: { gap: 0, borderRadius: RADIUS_ROLE.control },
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
                "&.vsui-size-sm": { height: CONTROL_HEIGHT.sm, padding: `0 ${SPACE_PX.sm}` },
                "&.vsui-icon-only.vsui-size-md": { width: CONTROL_HEIGHT.md, padding: 0 },
                "&.vsui-icon-only.vsui-size-sm": { width: CONTROL_HEIGHT.sm, padding: 0 },
                [HOVER]: { backgroundColor: ghostHover },
                "&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.vsui-force-hover": {
                    backgroundColor: COLOR.emphasizedButton.bg,
                    color: COLOR.emphasizedButton.fg,
                },
                [DISABLED]: { color: COLOR.button.fgDisabled, borderColor: COLOR.button.borderDisabled, opacity: DISABLED_OPACITY },
                [FOCUS]: { ...focusRing, zIndex: 1 },
            },
        },
    },
} as const;
