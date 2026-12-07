import { Badge, IconButton as MuiIconButton, Tooltip, type IconButtonProps as MuiIconButtonProps, type TooltipProps } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import type { IconProp } from "../../icons";
import type { ControlSize } from "../../tokens";

export type IconButtonVariant = "ghost" | "outlined" | "primary" | "danger" | "ghost-danger";

export interface IconButtonProps extends Omit<MuiIconButtonProps, "children" | "color" | "size" | "aria-label"> {
    icon: IconProp;
    /** Required. Shown as the tooltip and read by screen readers. */
    label: string;
    /** ghost (default, in toolbars and rows) · ghost-danger (quiet row delete) · outlined (stands alone) · primary · danger. */
    variant?: IconButtonVariant;
    /** md 32px (default, 20px icon) · sm 28px (16px icon) for dense rows. */
    size?: ControlSize;
    /** On / off state for a toggle icon button (sets aria-pressed). */
    selected?: boolean;
    /**
     * The button's menu or popover is open (sets aria-expanded and an "open" tint, separate from selected).
     * Pass it whenever the button opens something; aria-haspopup defaults to "true".
     */
    open?: boolean;
    /**
     * For a collapse / expand control (a section, a dock, a tree branch): sets aria-expanded only, with no popup
     * flag and no "open" tint. Use `open` for a button that opens a menu or popover.
     */
    expanded?: boolean;
    /** Small icon after the main one, usually "expand" for a button that opens a list of choices. */
    endIcon?: IconProp;
    /** Keyboard shortcut shown in the tooltip, e.g. "L" or "Ctrl+Z". Display only: the app owns the binding. */
    shortcut?: string;
    /** Optional count badge shown on the top-right corner when > 0. */
    badge?: number;
    /** Draws a small corner mark: pressing this button opens a list or menu. */
    menuMark?: boolean;
    /** Max value before showing "+" (default 99). */
    badgeMax?: number;
    /** Makes the badge a clear button: on hover or focus it turns into a red close icon. */
    onBadgeClear?: () => void;
    /** Name of the clear action (default "Clear {label}"). */
    badgeClearLabel?: string;
    /**
     * The tooltip. Default (true) shows `label` (and `shortcut`). Pass longer text or rich content to explain more
     * than the short accessible name ("Zoom to the selected lots on the map"); `label` stays the button's name.
     * Set false only where a visible label sits right next to the button.
     */
    tooltip?: boolean | React.ReactNode;
    /** Where the tooltip opens. Default "top"; a vertical toolbar on the left wants "right". */
    tooltipPlacement?: TooltipProps["placement"];
}

/** A button with only an icon. Always has a label and a tooltip on top. */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>((
    {
        icon,
        label,
        variant = "ghost",
        size = "md",
        selected,
        open,
        expanded,
        endIcon,
        shortcut,
        menuMark,
        badge,
        badgeMax = 99,
        onBadgeClear,
        badgeClearLabel,
        tooltip = true,
        tooltipPlacement = "top",
        className,
        disabled,
        ...rest
    },
    ref
) => {
    const tipId = React.useId();
    const [tipOpen, setTipOpen] = React.useState(false);
    const classes = [
        "vsui-icon-btn",
        `vsui-variant-${variant}`,
        `vsui-size-${size}`,
        selected && "vsui-selected",
        open && "vsui-open",
        endIcon && "vsui-has-end-icon",
        menuMark && "vsui-icon-button--menu-mark",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    const hasBadge = badge !== undefined && badge > 0;
    const accessibleLabel = hasBadge ? `${label} (${badge})` : label;
    const tooltipBase: React.ReactNode = tooltip === true ? accessibleLabel : tooltip;
    const tooltipText = shortcut && typeof tooltipBase === "string" ? `${tooltipBase} (${shortcut})` : tooltipBase;
    const button = (
        <MuiIconButton
            ref={ref}
            {...rest}
            disabled={disabled}
            aria-label={accessibleLabel}
            aria-pressed={selected}
            aria-describedby={tooltip !== true && tipOpen ? tipId : rest["aria-describedby"]}
            aria-expanded={open ?? expanded}
            aria-haspopup={rest["aria-haspopup"] ?? (open === undefined ? undefined : true)}
            className={classes}
        >
            <Icon name={icon} size={size === "sm" ? "sm" : "md"} />
            {endIcon && <Icon name={endIcon} size="sm" className="vsui-icon-btn-end" />}
        </MuiIconButton>
    );
    const withTooltip = tooltip === false || tooltip === null || tooltip === undefined || tooltip === "" ? button : (
        <Tooltip id={tipId} title={tooltipText} placement={tooltipPlacement} onOpen={() => setTipOpen(true)} onClose={() => setTipOpen(false)}>
            {/*
              A disabled button fires no events, so the tooltip listens on a wrapper. The wrapper is always there:
              if it appeared only when disabled, a click that disables the button would swap the Tooltip's child, the
              new wrapper would never get mouseleave and the tooltip would stay open. The name and description sit on
              the button (a custom tooltip describes it while open), so the wrapper drops the aria-label the Tooltip would put on it.
            */}
            <span className="vsui-tooltip-anchor" aria-label={undefined} aria-labelledby={undefined}>
                {button}
            </span>
        </Tooltip>
    );
    if (!hasBadge) return withTooltip;
    const count = badge > badgeMax ? `${badgeMax}+` : String(badge);
    // The count is already in the button's name, so the plain badge is hidden from screen readers.
    const content = onBadgeClear && !disabled ? (
        <button type="button" className="vsui-badge-clear" aria-label={badgeClearLabel ?? `Clear ${label}`} onClick={onBadgeClear}>
            {/* vertigis-rule-disable RAW_HTML_TEXT -- badge glyph sized by the MuiBadge theme; Typography would override it */}
            <span className="vsui-badge-count" aria-hidden>{count}</span>
            <span className="vsui-badge-x" aria-hidden><Icon name="close" size="sm" /></span>
        </button>
    ) : (
        <>
            {/* vertigis-rule-disable RAW_HTML_TEXT -- badge glyph sized by the MuiBadge theme; Typography would override it */}
            <span aria-hidden>{count}</span>
        </>
    );
    return (
        <Badge badgeContent={content} className={onBadgeClear && !disabled ? "vsui-badge-clearable" : undefined}>
            {withTooltip}
        </Badge>
    );
});

export default IconButton;
