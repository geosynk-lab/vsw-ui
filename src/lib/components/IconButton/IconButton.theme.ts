import { CONTROL_ACTIVE, DISABLED, focusRing } from "../../theme/states";
import { COLOR, CONTROL_HEIGHT, RADIUS_ROLE } from "../../tokens";
import { buttonVariantRules } from "../Button/Button.theme";

export const iconButtonClassRules = {
    ".vsui-tooltip-anchor": { display: "inline-flex" },
    // Count badge with a clear action: the count turns into a red close icon on hover or keyboard focus.
    ".vsui-badge-clearable .MuiBadge-badge": {
        padding: 0,
        "&:hover, &:focus-within": { backgroundColor: COLOR.status.error.solid, color: COLOR.status.error.onSolid },
        "&:hover .vsui-badge-count, &:focus-within .vsui-badge-count": { visibility: "hidden" },
        "&:hover .vsui-badge-x, &:focus-within .vsui-badge-x": { display: "flex" },
    },
    ".vsui-badge-clear": {
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: "0 4px",
        border: 0,
        borderRadius: "inherit",
        background: "none",
        color: "inherit",
        fontSize: "inherit",
        fontWeight: "inherit",
        lineHeight: "inherit",
        cursor: "pointer",
        "&:focus-visible": focusRing,
    },
    ".vsui-badge-x": { position: "absolute", inset: 0, display: "none", alignItems: "center", justifyContent: "center" },
    ".vsui-badge-x svg": { width: 12, height: 12 },
} as const;

export const iconButtonThemeOverrides = {
    MuiIconButton: {
        defaultProps: { disableRipple: true },
        styleOverrides: {
            root: {
                padding: 0,
                flex: "none",
                borderRadius: RADIUS_ROLE.control,
                border: "1px solid transparent",
                "&.vsui-size-md": { width: CONTROL_HEIGHT.md, height: CONTROL_HEIGHT.md },
                "&.vsui-size-sm": { width: CONTROL_HEIGHT.sm, height: CONTROL_HEIGHT.sm },
                ...buttonVariantRules,
                // Open (its menu or popover is showing): a pressed tint, so it never reads as selected.
                "&.vsui-open:not(.vsui-selected)": { backgroundColor: CONTROL_ACTIVE },
                // Icon + caret: as tall as the size, a little wider than square.
                "&.vsui-has-end-icon": { width: "auto", paddingInline: 4, gap: 2 },
                // Menu mark: a small triangle in the bottom-right corner says "this opens a list".
                "&.vsui-icon-button--menu-mark": {
                    position: "relative",
                    "&::after": {
                        content: '""',
                        position: "absolute",
                        right: 3,
                        bottom: 3,
                        width: 0,
                        height: 0,
                        borderStyle: "solid",
                        borderWidth: "0 0 5px 5px",
                        borderColor: `transparent transparent ${COLOR.text.secondary} transparent`,
                        pointerEvents: "none",
                    },
                    [`${DISABLED}::after`]: { borderBottomColor: COLOR.text.disabled },
                },
                "& .vsui-icon-btn-end": { width: 14, height: 14 },
            },
        },
    },
} as const;
