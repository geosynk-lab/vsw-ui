import { CONTROL_HEIGHT, RADIUS_ROLE } from "../../tokens";
import { buttonVariantRules } from "../Button/Button.theme";

export const iconButtonClassRules = {
    ".vsui-tooltip-anchor": { display: "inline-flex" },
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
