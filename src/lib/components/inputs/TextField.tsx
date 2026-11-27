import { TextField as MuiTextField, type TextFieldProps as MuiTextFieldProps } from "@mui/material";
import * as React from "react";

import { Field } from "./Field";
import type { ControlSize } from "../../tokens";

export interface TextFieldProps
    extends Omit<MuiTextFieldProps, "label" | "size" | "variant" | "helperText" | "error" | "onChange" | "value"> {
    label?: string;
    helperText?: string;
    /** Error message (shown in place of the hint). */
    error?: string;
    size?: ControlSize;
    value?: string;
    onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

/** A text input with its label above. Full width by default. */
export const TextField = React.forwardRef<HTMLDivElement, TextFieldProps>((
    { label, helperText, error, size = "md", required, disabled, id, onChange, fullWidth = true, className, ...rest },
    ref
) => {
    const autoId = React.useId();
    const inputId = id ?? autoId;
    return (
        <Field label={label} htmlFor={inputId} required={required} helperText={helperText} error={error} disabled={disabled}>
            <MuiTextField
                ref={ref}
                {...rest}
                id={inputId}
                variant="outlined"
                size="small"
                hiddenLabel
                required={required}
                disabled={disabled}
                error={Boolean(error)}
                fullWidth={fullWidth}
                onChange={e => onChange?.(e.target.value, e)}
                className={[`vsui-size-${size}`, className].filter(Boolean).join(" ")}
            />
        </Field>
    );
});
