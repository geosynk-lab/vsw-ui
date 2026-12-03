import { MenuItem } from "@mui/material";
import type * as React from "react";

import type { FieldLayout } from "./Field";
import { TextField } from "./TextField";
import type { ControlSize } from "../../tokens";

export interface SelectOption<T extends string = string> {
    value: T;
    label: string;
    disabled?: boolean;
}

export interface SelectProps<T extends string> {
    label?: string;
    /** Accessible name when there is no visible `label` (e.g. a toolbar dropdown whose options explain themselves). */
    "aria-label"?: string;
    /** Same as `aria-label` (kept for 0.10 code). */
    ariaLabel?: string;
    layout?: FieldLayout;
    labelWidth?: number | string;
    options: SelectOption<NoInfer<T>>[];
    /** "" shows the placeholder. */
    value: T | "";
    onChange: (value: NoInfer<T>) => void;
    placeholder?: string;
    helperText?: string;
    error?: string;
    size?: ControlSize;
    disabled?: boolean;
    required?: boolean;
    className?: string;
}

/** Pick one of a fixed list (up to ~15 options). Longer or searchable lists → SearchableSelect. */
export function Select<T extends string>({ options, value, onChange, placeholder = "Select…", ariaLabel: ariaLabelProp, "aria-label": ariaLabelAttr, ...rest }: SelectProps<T>): React.ReactElement {
    // A visible label names the combobox via aria-labelledby (TextField); otherwise MUI puts this on the combobox div.
    const ariaLabel = ariaLabelAttr ?? ariaLabelProp;
    const htmlInput = ariaLabel && !rest.label ? { "aria-label": ariaLabel } : undefined;
    return (
        <TextField
            {...rest}
            select
            value={value}
            onChange={v => onChange(v as T)}
            slotProps={{
                htmlInput,
                select: {
                    displayEmpty: true,
                    renderValue: (v: unknown) =>
                        v === "" ? (
                            <span className="vsui-select-value vsui-placeholder">{placeholder}</span>
                        ) : (
                            <span className="vsui-select-value">
                                {options.find(o => o.value === v)?.label ?? (typeof v === "string" ? v : "")}
                            </span>
                        ),
                },
            }}
        >
            {options.map(o => (
                <MenuItem key={o.value} value={o.value} disabled={o.disabled}>
                    {o.label}
                </MenuItem>
            ))}
        </TextField>
    );
}
