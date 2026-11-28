import { ToggleButton, ToggleButtonGroup, Tooltip } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";
import type { IconProp } from "../../icons";
import type { ControlSize } from "../../tokens";

export interface ToggleOption<T extends string> {
    value: T;
    /** Visible text. Without it the option is icon-only and `icon` + `tooltip` are required. */
    label?: string;
    icon?: IconProp;
    /** Tooltip and accessible name for an icon-only option. */
    tooltip?: string;
    disabled?: boolean;
}

export interface ToggleGroupProps<T extends string> {
    /** The value type comes from `value`, so options and onChange are checked against it. */
    options: ToggleOption<NoInfer<T>>[];
    value: T;
    onChange: (value: NoInfer<T>) => void;
    /** Accessible name of the whole group, e.g. "View mode". */
    label: string;
    size?: ControlSize;
    fullWidth?: boolean;
    disabled?: boolean;
    className?: string;
}

/** A segmented control: pick exactly one of a few options (view mode, unit, period). */
export function ToggleGroup<T extends string>({
    options,
    value,
    onChange,
    label,
    size = "md",
    fullWidth,
    disabled,
    className,
}: ToggleGroupProps<T>): React.ReactElement {
    return (
        <ToggleButtonGroup
            exclusive
            value={value}
            onChange={(_e, next: T | null) => next !== null && onChange(next)}
            aria-label={label}
            fullWidth={fullWidth}
            disabled={disabled}
            className={["vsui-toggle-group", className].filter(Boolean).join(" ")}
        >
            {options.map(o => {
                const iconOnly = !o.label;
                const isDisabled = Boolean(disabled || o.disabled);
                const button = (
                    <ToggleButton
                        key={o.value}
                        value={o.value}
                        disabled={isDisabled}
                        aria-label={o.label ?? o.tooltip}
                        className={["vsui-toggle", `vsui-size-${size}`, iconOnly && "vsui-icon-only"].filter(Boolean).join(" ")}
                    >
                        {o.icon && <Icon name={o.icon} size="sm" />}
                        {o.label}
                    </ToggleButton>
                );
                return iconOnly && o.tooltip ? (
                    <Tooltip key={o.value} title={o.tooltip} placement="top">
                        {isDisabled ? <span className="vsui-tooltip-anchor">{button}</span> : button}
                    </Tooltip>
                ) : (
                    button
                );
            })}
        </ToggleButtonGroup>
    );
}

export default ToggleGroup;
