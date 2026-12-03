import { Button as MuiButton, type ButtonProps as MuiButtonProps } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import type { IconProp } from "../../icons";
import type { ControlSize } from "../../tokens";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "field";

export interface ButtonProps extends Omit<MuiButtonProps, "variant" | "color" | "size" | "startIcon" | "endIcon"> {
    /**
     * secondary (outlined) is the default. One primary per view. danger for destructive actions.
     * field: a dropdown trigger that reads like an input (regular text, caret at the end), e.g. a filter or a time range.
     */
    variant?: ButtonVariant;
    /** md 32px (default) · sm 28px for dense rows. */
    size?: ControlSize;
    /** Icon before the label (registry name or custom ReactElement). */
    icon?: IconProp;
    /** Icon after the label (e.g. `expand` on a menu button, `openExternal` on a link). */
    endIcon?: IconProp;
    /** Shows a spinner in place of the icon and disables the button. */
    loading?: boolean;
}

/** The only button. For an icon without a label use IconButton. */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>((
    { variant = "secondary", size = "md", icon, endIcon, loading = false, className, ...rest },
    ref
) => {
    const classes = ["vsui-btn", `vsui-variant-${variant}`, `vsui-size-${size}`, icon && "vsui-has-icon", className].filter(Boolean).join(" ");
    return (
        <MuiButton
            ref={ref}
            {...rest}
            variant={variant === "ghost" ? "text" : "outlined"}
            className={classes}
            loading={loading}
            loadingPosition={icon ? "start" : "center"}
            startIcon={icon ? <Icon name={icon} size="sm" /> : undefined}
            endIcon={endIcon ? <Icon name={endIcon} size="sm" /> : undefined}
        />
    );
});

export default Button;
