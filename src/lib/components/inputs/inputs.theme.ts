import { DISABLED_OPACITY } from "../../theme/states";
import { COLOR, CONTROL_HEIGHT, FONT_SIZE, FONT_WEIGHT, RADIUS_ROLE, SPACE_PX } from "../../tokens";

const menuHover = `color-mix(in srgb, ${COLOR.text.primary} 8%, transparent)`;
const FOCUSED = "&.Mui-focused .MuiOutlinedInput-notchedOutline, .vsui-force-focus & .MuiOutlinedInput-notchedOutline";
const HOVERED = "&:hover .MuiOutlinedInput-notchedOutline, .vsui-force-hover & .MuiOutlinedInput-notchedOutline";

/** Inputs, selects, menus, checkboxes, switches, radios and sliders. */
export const inputThemeOverrides = {
    MuiOutlinedInput: {
        styleOverrides: {
            root: {
                minHeight: CONTROL_HEIGHT.md,
                borderRadius: RADIUS_ROLE.control,
                backgroundColor: COLOR.input.bg,
                color: COLOR.input.fg,
                fontSize: FONT_SIZE.body2,
                ".vsui-size-sm &": { minHeight: CONTROL_HEIGHT.sm },
                "& .MuiOutlinedInput-notchedOutline": { borderColor: COLOR.input.border },
                [HOVERED]: { borderColor: COLOR.text.primary },
                [FOCUSED]: { borderColor: COLOR.border.focus, borderWidth: 2 },
                "&.Mui-error .MuiOutlinedInput-notchedOutline": { borderColor: COLOR.status.error.text },
                "&.Mui-disabled": { opacity: DISABLED_OPACITY },
                "&.Mui-disabled .MuiOutlinedInput-notchedOutline": { borderColor: COLOR.input.borderDisabled },
                "&.MuiInputBase-adornedStart": { paddingLeft: SPACE_PX.sm },
                "&.MuiInputBase-adornedEnd": { paddingRight: SPACE_PX.xs },
            },
            input: {
                padding: `0 ${SPACE_PX.md}`,
                height: CONTROL_HEIGHT.md,
                boxSizing: "border-box",
                ".vsui-size-sm &": { height: CONTROL_HEIGHT.sm },
                "&::placeholder": { color: COLOR.input.placeholder, opacity: 1 },
                ".MuiInputBase-adornedStart &": { paddingLeft: SPACE_PX.xs },
            },
            multiline: { padding: `${SPACE_PX.sm} ${SPACE_PX.md}` },
            inputMultiline: { height: "auto", padding: 0 },
        },
    },
    MuiInputAdornment: {
        styleOverrides: { root: { color: COLOR.text.secondary, gap: SPACE_PX.xs } },
    },
    MuiFormHelperText: {
        styleOverrides: {
            root: {
                margin: `${SPACE_PX.xs} 0 0`,
                fontSize: FONT_SIZE.caption,
                color: COLOR.text.secondary,
                "&.Mui-error": { color: COLOR.status.error.text },
            },
        },
    },
    MuiFormLabel: {
        styleOverrides: {
            root: {
                fontSize: FONT_SIZE.caption,
                fontWeight: FONT_WEIGHT.semibold,
                color: COLOR.text.primary,
                "&.Mui-focused, &.Mui-error, &.Mui-disabled": { color: COLOR.text.primary },
                "& .MuiFormLabel-asterisk": { color: COLOR.status.error.text },
            },
        },
    },
    MuiFormControlLabel: {
        styleOverrides: {
            root: { marginLeft: 0, marginRight: 0, gap: SPACE_PX.xs },
            label: { fontSize: FONT_SIZE.body2, "&.Mui-disabled": { color: COLOR.text.disabled } },
        },
    },
    MuiMenu: {
        styleOverrides: { paper: { borderRadius: RADIUS_ROLE.surface, marginTop: SPACE_PX.xs } },
    },
    MuiPopover: {
        styleOverrides: { paper: { borderRadius: RADIUS_ROLE.surface } },
    },
    MuiAutocomplete: {
        styleOverrides: {
            paper: { borderRadius: RADIUS_ROLE.surface, marginTop: SPACE_PX.xs },
            option: { minHeight: CONTROL_HEIGHT.md, fontSize: FONT_SIZE.body2 },
            noOptions: { fontSize: FONT_SIZE.body2, color: COLOR.text.secondary },
            root: {
                // MUI's own small-size padding is more specific than slot overrides; match and outrank it.
                "&& .MuiOutlinedInput-root.MuiInputBase-sizeSmall": { paddingTop: 0, paddingBottom: 0, paddingLeft: SPACE_PX.xs },
                "&& .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input": { padding: `0 ${SPACE_PX.sm}` },
            },
            tag: { margin: 2 },
        },
    },
    MuiMenuItem: {
        styleOverrides: {
            root: {
                minHeight: CONTROL_HEIGHT.md,
                fontSize: FONT_SIZE.body2,
                gap: SPACE_PX.sm,
                "&:hover": { backgroundColor: menuHover },
                "&.Mui-selected, &.Mui-selected:hover": { backgroundColor: COLOR.interactive.itemSelected },
            },
        },
    },
    MuiCheckbox: {
        defaultProps: { size: "small", disableRipple: true },
        styleOverrides: {
            root: {
                padding: SPACE_PX.xs,
                color: COLOR.input.border,
                "&.Mui-checked, &.MuiCheckbox-indeterminate": { color: COLOR.accent.primary },
                "&.Mui-focusVisible, &.vsui-force-focus": { outline: `2px solid ${COLOR.border.focus}`, outlineOffset: -2 },
                "&.Mui-disabled": { color: COLOR.input.borderDisabled },
            },
        },
    },
    MuiRadio: {
        defaultProps: { size: "small", disableRipple: true },
        styleOverrides: {
            root: {
                padding: SPACE_PX.xs,
                color: COLOR.input.border,
                "&.Mui-checked": { color: COLOR.accent.primary },
                "&.Mui-disabled": { color: COLOR.input.borderDisabled },
            },
        },
    },
    MuiSwitch: {
        defaultProps: { size: "small", disableRipple: true },
        styleOverrides: {
            switchBase: {
                "&.Mui-checked": { color: COLOR.surface.primary },
                "&.Mui-checked + .MuiSwitch-track": { backgroundColor: COLOR.accent.primary, opacity: 1 },
            },
            track: { backgroundColor: COLOR.input.border, opacity: 1 },
            thumb: { boxShadow: "none" },
        },
    },
    MuiSlider: {
        defaultProps: { size: "small" },
        styleOverrides: {
            root: { color: COLOR.accent.primary, height: 4, "&.Mui-disabled": { color: COLOR.input.borderDisabled } },
            rail: { backgroundColor: COLOR.border.primary, opacity: 1 },
            thumb: {
                width: 14,
                height: 14,
                "&:hover, &.Mui-focusVisible": { boxShadow: `0 0 0 6px color-mix(in srgb, ${COLOR.accent.primary} 16%, transparent)` },
            },
            valueLabel: { fontSize: FONT_SIZE.caption, borderRadius: RADIUS_ROLE.badge },
            markLabel: { fontSize: FONT_SIZE.caption, color: COLOR.text.secondary },
        },
    },
} as const;

const IN_FIELD = 24; // buttons inside a 32px field: 4px of space above, below and to the right
const pillHover = `color-mix(in srgb, ${COLOR.emphasizedButton.fg} 12%, ${COLOR.emphasizedButton.bg})`;

/** Buttons inside the search field and the [filter | count] pill. */
export const searchClassRules = {
    ".vsui-search .MuiOutlinedInput-root.MuiInputBase-adornedEnd": { paddingRight: SPACE_PX.xs },
    ".vsui-search .MuiInputAdornment-positionEnd": { gap: 2, marginLeft: SPACE_PX.xs },
    ".vsui-search .vsui-icon-btn.vsui-in-field": { width: IN_FIELD, height: IN_FIELD },
    ".vsui-search.vsui-size-sm .vsui-icon-btn.vsui-in-field": { width: 20, height: 20 },
    ".vsui-filter-pill": {
        display: "inline-flex",
        alignItems: "stretch",
        height: IN_FIELD,
        borderRadius: RADIUS_ROLE.control,
        overflow: "hidden",
        backgroundColor: COLOR.emphasizedButton.bg,
        color: COLOR.emphasizedButton.fg,
        boxShadow: `inset 0 0 0 1px ${COLOR.emphasizedButton.border}`,
        "& .vsui-filter-pill-main, & .vsui-filter-pill-count": {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: "inherit",
            "&:hover": { backgroundColor: pillHover },
            "&.Mui-focusVisible": { outline: `2px solid ${COLOR.border.focus}`, outlineOffset: -2 },
        },
        "& .vsui-filter-pill-main": { width: IN_FIELD },
        "& .vsui-filter-pill-count": {
            minWidth: 20,
            padding: `0 ${SPACE_PX.xs}`,
            borderLeft: `1px solid color-mix(in srgb, ${COLOR.emphasizedButton.fg} 25%, transparent)`,
            fontSize: FONT_SIZE.caption,
            fontWeight: FONT_WEIGHT.bold,
            fontVariantNumeric: "tabular-nums",
        },
        // The count turns into × on hover / keyboard focus when it can clear the filters.
        "& .vsui-count-x": { display: "none" },
        "& .vsui-clearable:hover, & .vsui-clearable.Mui-focusVisible": {
            "& .vsui-count-num": { display: "none" },
            "& .vsui-count-x": { display: "inline-flex" },
        },
    },
} as const;
