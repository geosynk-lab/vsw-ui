import { CONTROL_HOVER, DISABLED_OPACITY, FOCUS, focusRing, focusRingInset } from "../../theme/states";
import { COLOR, CONTROL_HEIGHT, FONT_SIZE, FONT_WEIGHT, RADIUS, RADIUS_ROLE, SPACE_PX, rowHeight, CONTAINER } from "../../tokens";

/** Switch geometry in px: the thumb sits inside the track with an even inset. */
const SWITCH = { width: 36, height: 20, thumb: 14, inset: 3 } as const;

const FOCUSED = "&.Mui-focused .MuiOutlinedInput-notchedOutline, .vsui-force-focus & .MuiOutlinedInput-notchedOutline";
const HOVERED = "&:hover .MuiOutlinedInput-notchedOutline, .vsui-force-hover & .MuiOutlinedInput-notchedOutline";

/** Core MUI input, select, autocomplete, checkbox, radio, switch, and slider theme overrides. */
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
                "&.MuiInputBase-adornedStart": { paddingInlineStart: SPACE_PX.sm },
                "&.MuiInputBase-adornedEnd": { paddingInlineEnd: SPACE_PX.xs },
            },
            input: {
                padding: `0 ${SPACE_PX.md}`,
                height: CONTROL_HEIGHT.md,
                boxSizing: "border-box",
                ".vsui-size-sm &:not(.MuiInputBase-inputMultiline)": { height: CONTROL_HEIGHT.sm, padding: `0 ${SPACE_PX.sm}` },
                "&.MuiSelect-select": {
                    display: "flex",
                    alignItems: "center",
                    minHeight: 0,
                    paddingInlineEnd: "32px",
                    ".vsui-size-sm &": { paddingInlineEnd: "28px" },
                },
                "&::placeholder": { color: COLOR.input.placeholder, opacity: 1 },
                ".MuiInputBase-adornedStart &": { paddingInlineStart: SPACE_PX.xs },
            },
            multiline: { padding: `${SPACE_PX.sm} ${SPACE_PX.md}` },
            inputMultiline: { height: "auto", padding: 0 },
        },
    },
    MuiSelect: {
        styleOverrides: {
            icon: {
                color: COLOR.text.secondary,
                right: SPACE_PX.sm,
                top: "50%",
                transform: "translateY(-50%)",
                "&.MuiSelect-iconOpen": { transform: "translateY(-50%) rotate(180deg)" },
            },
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
            // No extra gap: the control's own 4px padding already sits between the circle / box and the label.
            root: { marginLeft: 0, marginRight: 0, gap: 0, minHeight: rowHeight(0) },
            label: { fontSize: FONT_SIZE.body2, "&.Mui-disabled": { color: COLOR.text.disabled } },
        },
    },
    // Side-by-side options (RadioGroup row) need clear space between one label and the next circle.
    MuiFormGroup: { styleOverrides: { row: { columnGap: SPACE_PX.lg } } },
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
                "&& .MuiOutlinedInput-root.MuiInputBase-sizeSmall": { paddingTop: 0, paddingBottom: 0, paddingInlineStart: SPACE_PX.xs, alignItems: "center" },
                "&& .MuiOutlinedInput-root.MuiInputBase-sizeSmall .MuiAutocomplete-input": { padding: `0 ${SPACE_PX.sm}` },
                "&&.vsui-size-sm .MuiChip-root": { height: 20 },
                "&& .MuiAutocomplete-endAdornment": { top: "50%", transform: "translateY(-50%)" },
                "&&.vsui-compact-multi .MuiOutlinedInput-root": {
                    flexWrap: "nowrap",
                    overflow: "hidden",
                    alignItems: "center",
                    gap: SPACE_PX.xs,
                    paddingRight: 58,
                },
                "&&.vsui-compact-multi .vsui-chip-trunc": {
                    minWidth: 0,
                    maxWidth: "calc(100% - 44px)",
                    flex: "0 1 auto",
                    "& .MuiChip-label": { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
                },
                "&&.vsui-compact-multi .vsui-chip-count": { flex: "none" },
                "&&.vsui-compact-multi .MuiAutocomplete-input": { minWidth: 16, width: 16, flex: "1 1 16px", padding: `0 ${SPACE_PX.xs}` },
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
                "&:hover": { backgroundColor: CONTROL_HOVER },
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
                [FOCUS]: focusRingInset,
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
                [FOCUS]: focusRingInset,
                "&.Mui-disabled": { color: COLOR.input.borderDisabled },
            },
        },
    },
    // A pill with the thumb inside it. Off: outlined track, dark thumb. On: filled track, thumb in the panel colour.
    // So on and off differ by fill and by thumb side, not only by a colour shade.
    MuiSwitch: {
        defaultProps: { size: "small", disableRipple: true },
        styleOverrides: {
            root: {
                "&.MuiSwitch-sizeSmall": { width: SWITCH.width, height: SWITCH.height, padding: 0, margin: `${SPACE_PX.xs} ${SPACE_PX.sm} ${SPACE_PX.xs} ${SPACE_PX.xs}`, overflow: "visible" },
                "&.MuiSwitch-sizeSmall .MuiSwitch-switchBase": { padding: SWITCH.inset },
                "&.MuiSwitch-sizeSmall .MuiSwitch-switchBase.Mui-checked": { transform: `translateX(${SWITCH.width - SWITCH.height}px)` },
                "&.MuiSwitch-sizeSmall .MuiSwitch-thumb": { width: SWITCH.thumb, height: SWITCH.thumb },
            },
            switchBase: {
                color: COLOR.input.border,
                "&:hover, &.Mui-checked:hover": { backgroundColor: "transparent" },
                "&:hover + .MuiSwitch-track, .vsui-force-hover & + .MuiSwitch-track": { borderColor: COLOR.text.primary },
                "&.Mui-focusVisible + .MuiSwitch-track, .vsui-force-focus & + .MuiSwitch-track": focusRing,
                "&.Mui-checked": { color: COLOR.surface.primary },
                "&.Mui-checked + .MuiSwitch-track": { backgroundColor: COLOR.accent.primary, borderColor: COLOR.accent.primary, opacity: 1 },
                "&.Mui-checked:hover + .MuiSwitch-track, .vsui-force-hover &.Mui-checked + .MuiSwitch-track": {
                    backgroundColor: COLOR.accent.hover,
                    borderColor: COLOR.accent.hover,
                },
                "&.Mui-disabled": { color: COLOR.input.borderDisabled },
                "&.Mui-disabled + .MuiSwitch-track": { borderColor: COLOR.input.borderDisabled, opacity: 1 },
                "&.Mui-checked.Mui-disabled": { color: COLOR.surface.primary },
                "&.Mui-checked.Mui-disabled + .MuiSwitch-track": { backgroundColor: COLOR.input.borderDisabled, opacity: 1 },
            },
            track: {
                boxSizing: "border-box",
                border: `1px solid ${COLOR.input.border}`,
                borderRadius: RADIUS.pill,
                backgroundColor: "transparent",
                opacity: 1,
            },
            thumb: { boxShadow: "none" },
        },
    },
    MuiSlider: {
        defaultProps: { size: "small" },
        styleOverrides: {
            root: {
                color: COLOR.accent.primary,
                height: 4,
                "&.Mui-disabled": { color: COLOR.input.borderDisabled },
                // Mark labels hang under the track: keep the next element clear of them.
                "&.MuiSlider-marked": { marginBottom: SPACE_PX.xl },
            },
            rail: { backgroundColor: COLOR.border.primary, opacity: 1 },
            thumb: {
                width: 14,
                height: 14,
                "&:hover": { boxShadow: `0 0 0 6px color-mix(in srgb, ${COLOR.accent.primary} 16%, transparent)` },
                "&.Mui-focusVisible": focusRing,
            },
            valueLabel: { fontSize: FONT_SIZE.caption, borderRadius: RADIUS_ROLE.badge },
            markLabel: { fontSize: FONT_SIZE.caption, color: COLOR.text.secondary },
        },
    },
} as const;

export const inputFieldClassRules = {
    ".vsui-placeholder": { color: COLOR.input.placeholder },
    ".vsui-select-value": { display: "block", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
    ".vsui-field-label": { fontWeight: FONT_WEIGHT.semibold },
    ".vsui-field-inline-label": {
        display: "flex",
        alignItems: "center",
        minHeight: CONTROL_HEIGHT.md,
        "& .MuiFormLabel-root": { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
    },
    ".vsui-field-inline:has(.vsui-size-sm) .vsui-field-inline-label": { minHeight: CONTROL_HEIGHT.sm },
    // Under the label: the small control is 28px wide (20px glyph + 4px padding each side) and the label follows directly.
    ".vsui-choice-help": { paddingInlineStart: "28px" },
    // A narrow panel has no room for a label beside its control: put it above, as in the stacked layout.
    [CONTAINER.narrow]: {
        ".vsui-field.vsui-field-inline": { flexDirection: "column", alignItems: "stretch", gap: SPACE_PX.xs },
        ".vsui-field.vsui-field-inline > *": { marginLeft: 0 },
        ".vsui-field.vsui-field-inline .vsui-field-inline-label": { width: "auto", minHeight: 0 },
    },
} as const;
