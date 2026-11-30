import { CONTROL_HOVER, DISABLED, DISABLED_OPACITY, FOCUS, HOVER, focusRing } from "../../theme/states";
import { COLOR, CONTROL_HEIGHT, FONT_SIZE, FONT_WEIGHT, RADIUS_ROLE, SPACE_PX } from "../../tokens";

interface Palette {
    bg: string;
    fg: string;
    border: string;
    bgHover: string;
    fgHover: string;
    borderHover: string;
    bgDisabled: string;
    fgDisabled: string;
    borderDisabled: string;
}

const paint = (p: Palette) => ({
    backgroundColor: p.bg,
    color: p.fg,
    borderColor: p.border,
    [HOVER]: { backgroundColor: p.bgHover, color: p.fgHover, borderColor: p.borderHover },
    [DISABLED]: { backgroundColor: p.bgDisabled, color: p.fgDisabled, borderColor: p.borderDisabled, opacity: DISABLED_OPACITY },
});

const err = COLOR.status.error;

/** The look of every vsw-ui button variant and size. Used by Button and IconButton. */
export const buttonVariantRules = {
    "&.vsui-variant-secondary": paint(COLOR.button),
    "&.vsui-variant-primary": paint(COLOR.emphasizedButton),
    "&.vsui-variant-danger": paint({
        bg: err.solid,
        fg: err.onSolid,
        border: err.border,
        bgHover: err.solidHover,
        fgHover: err.onSolidHover,
        borderHover: err.border,
        bgDisabled: err.solid,
        fgDisabled: err.onSolid,
        borderDisabled: err.border,
    }),
    "&.vsui-variant-ghost": {
        backgroundColor: "transparent",
        color: COLOR.text.primary,
        borderColor: "transparent",
        [HOVER]: { backgroundColor: CONTROL_HOVER },
        [DISABLED]: { color: COLOR.text.disabled, opacity: DISABLED_OPACITY },
    },
    "&.vsui-variant-ghost-danger": {
        backgroundColor: "transparent",
        color: err.text,
        borderColor: "transparent",
        [HOVER]: {
            backgroundColor: err.subtle,
            color: err.text,
            borderColor: `color-mix(in srgb, ${err.text} 35%, transparent)`,
        },
        [DISABLED]: { color: COLOR.text.disabled, opacity: DISABLED_OPACITY },
    },
    "&.vsui-variant-outlined": paint({ ...COLOR.button, bgHover: CONTROL_HOVER, fgHover: COLOR.button.fg }),
    "&.vsui-selected": {
        backgroundColor: COLOR.emphasizedButton.bg,
        color: COLOR.emphasizedButton.fg,
        borderColor: COLOR.emphasizedButton.border,
    },
    [FOCUS]: focusRing,
} as const;

export const buttonThemeOverrides = {
    MuiButton: {
        defaultProps: { disableElevation: true, disableRipple: true },
        styleOverrides: {
            root: {
                minWidth: 0,
                borderRadius: RADIUS_ROLE.control,
                border: "1px solid transparent",
                fontSize: FONT_SIZE.button,
                fontWeight: FONT_WEIGHT.semibold,
                lineHeight: 1,
                whiteSpace: "nowrap",
                textTransform: "none",
                "&.vsui-size-md": { height: CONTROL_HEIGHT.md, padding: `0 ${SPACE_PX.md}` },
                "&.vsui-size-md.vsui-has-icon": { paddingInlineStart: SPACE_PX.sm },
                "&.vsui-size-sm": {
                    height: CONTROL_HEIGHT.sm,
                    padding: `0 ${SPACE_PX.sm}`,
                    "& .MuiButton-startIcon": { marginInlineEnd: SPACE_PX.xs },
                    "& .MuiButton-endIcon": { marginInlineStart: SPACE_PX.xs },
                },
                "& .MuiButton-startIcon": { margin: 0, marginInlineEnd: SPACE_PX.sm },
                "& .MuiButton-endIcon": { margin: 0, marginInlineStart: SPACE_PX.sm },
                "& .MuiButton-loadingIndicator": { color: "inherit" },
                ...buttonVariantRules,
            },
        },
    },
} as const;
