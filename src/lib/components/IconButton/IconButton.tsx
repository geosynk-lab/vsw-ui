import { IconButton as MuiIconButton, Tooltip, type IconButtonProps as MuiIconButtonProps } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import type { ControlSize } from "../../tokens";

export type IconButtonVariant = "ghost" | "outlined" | "primary" | "danger";

export interface IconButtonProps extends Omit<MuiIconButtonProps, "children" | "color" | "size" | "aria-label"> {
    icon: IconName;
    /** Required. Shown as the tooltip and read by screen readers. */
    label: string;
    /** ghost (default, in toolbars and rows) · outlined (stands alone) · primary · danger. */
    variant?: IconButtonVariant;
    /** md 32px (default, 20px icon) · sm 28px (16px icon) for dense rows. */
    size?: ControlSize;
    /** On / off state for a toggle icon button (sets aria-pressed). */
    selected?: boolean;
    /** Set false only where a visible label sits right next to the button. */
    tooltip?: boolean;
}

/** A button with only an icon. Always has a label and a tooltip on top. */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>((
    { icon, label, variant = "ghost", size = "md", selected, tooltip = true, className, disabled, ...rest },
    ref
) => {
    const classes = ["vsui-icon-btn", `vsui-variant-${variant}`, `vsui-size-${size}`, selected && "vsui-selected", className]
        .filter(Boolean)
        .join(" ");
    const button = (
        <MuiIconButton
            ref={ref}
            {...rest}
            disabled={disabled}
            aria-label={label}
            aria-pressed={selected}
            className={classes}
        >
            <Icon name={icon} size={size === "sm" ? "sm" : "md"} />
        </MuiIconButton>
    );
    if (!tooltip) return button;
    return (
        <Tooltip title={label} placement="top">
            {/* A disabled button fires no events, so the tooltip listens on a wrapper. */}
            {disabled ? <span className="vsui-tooltip-anchor">{button}</span> : button}
        </Tooltip>
    );
});

export default IconButton;
