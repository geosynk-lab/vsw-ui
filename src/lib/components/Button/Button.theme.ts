import { ACTIVE, CONTROL_ACTIVE, CONTROL_HOVER, DISABLED, DISABLED_OPACITY, FOCUS, HOVER, focusRing, pressedFill } from "../../theme/states";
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
    [ACTIVE]: { backgroundColor: pressedFill(p.bgHover, p.fgHover), color: p.fgHover, borderColor: p.borderHover },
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
        [ACTIVE]: { backgroundColor: CONTROL_ACTIVE },
        // text.disabled already reads as disabled; fading it as well would drop it to about 1.8:1.
        [DISABLED]: { color: COLOR.text.disabled },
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
        [ACTIVE]: { backgroundColor: `color-mix(in srgb, ${err.subtle} 80%, ${err.text})` },
        [DISABLED]: { color: COLOR.text.disabled },
    },
    "&.vsui-variant-outlined": paint({ ...COLOR.button, bgHover: CONTROL_HOVER, fgHover: COLOR.button.fg }),
    // A dropdown trigger that reads like an input: regular body text, label at the start, caret at the end.
    "&.vsui-variant-field": {
        ...paint({ ...COLOR.button, bgHover: CONTROL_HOVER, fgHover: COLOR.button.fg }),
        fontSize: FONT_SIZE.body2,
        fontWeight: FONT_WEIGHT.regular,
        justifyContent: "space-between",
        "& .MuiButton-endIcon": { marginInlineStart: "auto", paddingInlineStart: SPACE_PX.xs },
    },
    // Selected (on): its own tint with an accent edge, never the hover or primary fill. Listed after the
    // variants with the same specificity as their :hover, so a selected button keeps its fill on hover.
    "&.vsui-selected, &.vsui-selected:hover, &.vsui-selected.vsui-force-hover": {
        backgroundColor: COLOR.selected.bg,
        color: COLOR.selected.fg,
        borderColor: COLOR.selected.border,
        // Border + 1px inset ring = a 2px accent edge, so the state reads even when the tint is faint.
        boxShadow: `inset 0 0 0 1px ${COLOR.selected.border}`,
    },
    "&.vsui-selected:hover, &.vsui-selected.vsui-force-hover": { backgroundColor: COLOR.selected.bgHover },
    "&.vsui-selected:active, &.vsui-selected.vsui-force-active": { backgroundColor: pressedFill(COLOR.selected.bgHover, COLOR.selected.fg) },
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
