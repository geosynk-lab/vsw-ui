import type * as React from "react";

import { TextField } from "./TextField";
import type { ControlSize } from "../../tokens";

export interface DateFieldProps {
    label?: string;
    /** ISO date string (YYYY-MM-DD), or YYYY-MM-DDTHH:mm when `withTime` is true. */
    value: string;
    onChange: (value: string) => void;
    /** Switches to native date + time picker (`datetime-local`). */
    withTime?: boolean;
    min?: string;
    max?: string;
    helperText?: string;
    error?: string;
    size?: ControlSize;
    required?: boolean;
    disabled?: boolean;
    className?: string;
}

/** Native date (or date-time) input wrapped in vsw-ui Field chrome (32px default, zero external picker dependencies). */
export function DateField({
    label,
    value,
    onChange,
    withTime = false,
    min,
    max,
    helperText,
    error,
    size = "md",
    required,
    disabled,
    className,
}: DateFieldProps): React.ReactElement {
    return (
        <TextField
            type={withTime ? "datetime-local" : "date"}
            label={label}
            value={value}
            onChange={onChange}
            helperText={helperText}
            error={error}
            size={size}
            required={required}
            disabled={disabled}
            slotProps={{ htmlInput: { min, max } }}
            className={["vsui-date-field", className].filter(Boolean).join(" ")}
        />
    );
}

/** Convenience wrapper for DateField with time selection enabled (`YYYY-MM-DDTHH:mm`). */
export function DateTimeField(props: Omit<DateFieldProps, "withTime">): React.ReactElement {
    return <DateField {...props} withTime />;
}
