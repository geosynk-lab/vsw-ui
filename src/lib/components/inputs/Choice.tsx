import {
    Checkbox as MuiCheckbox,
    FormControlLabel,
    FormHelperText,
    FormLabel,
    Radio,
    RadioGroup as MuiRadioGroup,
    Stack,
    Switch as MuiSwitch,
} from "@mui/material";
import * as React from "react";

import type { SelectOption } from "./Select";
import { SPACE } from "../../tokens";

export interface CheckboxProps {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    /** Some but not all children are checked. */
    indeterminate?: boolean;
    disabled?: boolean;
    helperText?: string;
    className?: string;
}

/** A yes / no choice that is applied later (with Save or Apply). For an instant on / off setting use Switch. */
export function Checkbox({ label, checked, onChange, indeterminate, disabled, helperText, className }: CheckboxProps): React.ReactElement {
    return (
        <Stack className={className}>
            <FormControlLabel
                label={label}
                disabled={disabled}
                control={<MuiCheckbox checked={checked} indeterminate={indeterminate} onChange={(_e, v) => onChange(v)} />}
            />
            {helperText && <FormHelperText className="vsui-choice-help">{helperText}</FormHelperText>}
        </Stack>
    );
}

export interface SwitchProps {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
    className?: string;
}

/** An on / off setting that applies at once (show layer, auto-refresh). */
export function Switch({ label, checked, onChange, disabled, className }: SwitchProps): React.ReactElement {
    return (
        <FormControlLabel
            className={className}
            label={label}
            disabled={disabled}
            control={<MuiSwitch checked={checked} onChange={(_e, v) => onChange(v)} />}
        />
    );
}

export interface RadioGroupProps<T extends string> {
    label: string;
    options: SelectOption<NoInfer<T>>[];
    value: T;
    onChange: (value: NoInfer<T>) => void;
    /** Options side by side (2–3 short options). */
    row?: boolean;
    disabled?: boolean;
    className?: string;
}

/** Pick one of 2–5 options that all need to be visible. Fewer words → ToggleGroup; long list → Select. */
export function RadioGroup<T extends string>({ label, options, value, onChange, row, disabled, className }: RadioGroupProps<T>): React.ReactElement {
    const id = React.useId();
    return (
        <Stack spacing={SPACE.xs} className={className}>
            <FormLabel id={id} disabled={disabled}>
                {label}
            </FormLabel>
            <MuiRadioGroup aria-labelledby={id} row={row} value={value} onChange={(_e, v) => onChange(v as T)}>
                {options.map(o => (
                    <FormControlLabel key={o.value} value={o.value} label={o.label} disabled={disabled || o.disabled} control={<Radio />} />
                ))}
            </MuiRadioGroup>
        </Stack>
    );
}
