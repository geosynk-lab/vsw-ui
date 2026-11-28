import { focusRing } from "../../theme/states";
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
            },
        },
    },
} as const;
