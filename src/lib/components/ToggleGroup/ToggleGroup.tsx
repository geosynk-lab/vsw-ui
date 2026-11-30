import { Stack, ToggleButton, ToggleButtonGroup, Tooltip } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";
import type { IconProp } from "../../icons";
import type { ControlSize } from "../../tokens";

interface ToggleOptionBase<T extends string> {
    value: T;
    icon?: IconProp;
    /** A custom sample drawn instead of the icon (line style, dash pattern, arrowhead). Decorative: name it with label or tooltip. */
    preview?: React.ReactNode;
    disabled?: boolean;
}

/** An option needs a name: visible `label`, or `tooltip` for an icon-only / preview-only option. */
export type ToggleOption<T extends string> = ToggleOptionBase<T> &
    (
        | { /** Visible text. */ label: string; /** Optional extra tooltip. */ tooltip?: string }
        | { label?: undefined; /** Tooltip and accessible name of an icon-only or preview-only option. */ tooltip: string }
    );

interface ToggleGroupCommon<T extends string> {
    /** The value type comes from `value`, so options and onChange are checked against it. */
    options: ToggleOption<NoInfer<T>>[];
    /** Accessible name of the whole group, e.g. "View mode". */
    label: string;
    size?: ControlSize;
    fullWidth?: boolean;
    /** Separate buttons that wrap onto more rows instead of one joined segmented bar (many options, narrow panel). */
    wrap?: boolean;
    disabled?: boolean;
    className?: string;
}

/** Pick exactly one. */
export interface ToggleGroupSingleProps<T extends string> extends ToggleGroupCommon<T> {
    multiple?: false;
    value: T;
    onChange: (value: NoInfer<T>) => void;
}

/** Turn any number on or off (measure: show length, area, angles). */
export interface ToggleGroupMultipleProps<T extends string> extends ToggleGroupCommon<T> {
    multiple: true;
    value: readonly T[];
    onChange: (value: NoInfer<T>[]) => void;
}

export type ToggleGroupProps<T extends string> = ToggleGroupSingleProps<T> | ToggleGroupMultipleProps<T>;

/**
 * A segmented control: pick exactly one of a few options (view mode, unit, period), or with `multiple`
 * turn several on and off. Each option is a toggle button with aria-pressed.
 */
export function ToggleGroup<T extends string>(props: ToggleGroupMultipleProps<T>): React.ReactElement;
export function ToggleGroup<T extends string>(props: ToggleGroupSingleProps<T>): React.ReactElement;
export function ToggleGroup<T extends string>(props: ToggleGroupProps<T>): React.ReactElement {
    const { options, label, size = "md", fullWidth, wrap, disabled, className } = props;
    const onGroupChange = (_e: React.MouseEvent<HTMLElement>, next: T | T[] | null): void => {
        if (props.multiple === true) {
            props.onChange(Array.isArray(next) ? next : []);
            return;
        }
        // Exclusive: MUI sends null when the pressed option is clicked again; keep exactly one selected.
        if (next !== null && !Array.isArray(next)) props.onChange(next);
    };
    return (
        <ToggleButtonGroup
            exclusive={!props.multiple}
            value={props.multiple ? [...props.value] : props.value}
            onChange={onGroupChange}
            aria-label={label}
            fullWidth={fullWidth}
            disabled={disabled}
            className={["vsui-toggle-group", wrap && "vsui-toggle-wrap", className].filter(Boolean).join(" ")}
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
                        className={["vsui-toggle", `vsui-size-${size}`, iconOnly && "vsui-icon-only", o.preview !== undefined && "vsui-has-preview"]
                            .filter(Boolean)
                            .join(" ")}
                    >
                        {o.preview !== undefined ? (
                            <Stack component="span" direction="row" alignItems="center" justifyContent="center" aria-hidden>
                                {o.preview}
                            </Stack>
                        ) : (
                            o.icon && <Icon name={o.icon} size="sm" />
                        )}
                        {o.label}
                    </ToggleButton>
                );
                return o.tooltip ? (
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
