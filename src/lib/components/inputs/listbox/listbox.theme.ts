import { DISABLED_OPACITY, SURFACE_HOVER, focusRingInset } from "../../../theme/states";
import { COLOR, CONTROL_HEIGHT, RADIUS_ROLE, SPACE_PX, rowHeight } from "../../../tokens";

/** ListBox options (list rows or grid tiles) and the PickerSelect field trigger. */
export const listBoxClassRules = {
    ".vsui-listbox": {
        overflowY: "auto",
        outline: "none",
        "&.vsui-lb-grid .vsui-lb-items": {
            display: "grid",
            gridTemplateColumns: "repeat(var(--vsui-lb-cols, 4), minmax(0, 1fr))",
            gap: SPACE_PX.xs,
        },
        "&.vsui-lb-autofill .vsui-lb-items": { gridTemplateColumns: "repeat(auto-fill, minmax(var(--vsui-lb-min, 72px), 1fr))" },
        "&.vsui-lb-list .vsui-lb-items": { display: "flex", flexDirection: "column" },
        // Keyboard focus is on the listbox; the highlighted option shows the ring.
        "&:focus-visible .vsui-lb-option.vsui-active": focusRingInset,
    },
    // A search box that drives the list keeps the focus, so the highlight always shows there.
    ".vsui-popover-panel .vsui-listbox[tabindex='-1'] .vsui-lb-option.vsui-active": focusRingInset,
    ".vsui-lb-group": { display: "block", padding: `${SPACE_PX.sm} ${SPACE_PX.sm} ${SPACE_PX.xs}` },
    ".vsui-lb-option": {
        display: "flex",
        alignItems: "center",
        gap: SPACE_PX.sm,
        minHeight: rowHeight(32),
        padding: `${SPACE_PX.xs} ${SPACE_PX.sm}`,
        borderRadius: RADIUS_ROLE.control,
        color: COLOR.text.primary,
        cursor: "pointer",
        userSelect: "none",
        "&.vsui-active": { backgroundColor: SURFACE_HOVER },
        "&.vsui-selected": { backgroundColor: COLOR.selected.bg, boxShadow: `inset 3px 0 0 ${COLOR.selected.border}` },
        "&.vsui-disabled": { opacity: DISABLED_OPACITY, cursor: "default" },
        "& .vsui-lb-check": { flex: "none", color: COLOR.selected.border },
    },
    ".vsui-lb-grid .vsui-lb-option": {
        flexDirection: "column",
        justifyContent: "center",
        gap: SPACE_PX.xs,
        padding: SPACE_PX.sm,
        border: "1px solid transparent",
        "&.vsui-selected": { boxShadow: "none", borderColor: COLOR.selected.border },
    },
    ".vsui-lb-leading": { flex: "none", color: COLOR.text.secondary },
    ".vsui-lb-empty": { padding: SPACE_PX.sm },
    // Doubled with the MUI class: ButtonBase's reset (border 0, padding 0) loads later at equal specificity.
    ".MuiButtonBase-root.vsui-picker-trigger": {
        display: "flex",
        width: "100%",
        gap: SPACE_PX.sm,
        justifyContent: "space-between",
        textAlign: "left",
        height: CONTROL_HEIGHT.md,
        padding: `0 ${SPACE_PX.sm}`,
        boxSizing: "border-box",
        color: COLOR.input.fg,
        backgroundColor: COLOR.input.bg,
        border: `1px solid ${COLOR.input.border}`,
        borderRadius: RADIUS_ROLE.control,
        "&.vsui-size-sm": { height: CONTROL_HEIGHT.sm },
        "&:hover:not(.Mui-disabled)": { borderColor: COLOR.text.primary },
        "&.Mui-focusVisible, &.vsui-open": { borderColor: COLOR.border.focus, boxShadow: `inset 0 0 0 1px ${COLOR.border.focus}` },
        "&.vsui-error": { borderColor: COLOR.status.error.text },
        "&.Mui-disabled": { opacity: DISABLED_OPACITY, borderColor: COLOR.input.borderDisabled },
    },
} as const;
