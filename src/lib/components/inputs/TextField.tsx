import { TextField as MuiTextField, type TextFieldProps as MuiTextFieldProps } from "@mui/material";
import * as React from "react";

import { Field } from "./Field";
import type { FieldLayout } from "./Field";
import type { ControlSize } from "../../tokens";

export interface TextFieldProps
    extends Omit<MuiTextFieldProps, "label" | "size" | "variant" | "color" | "helperText" | "error" | "onChange" | "value"> {
    label?: string;
    layout?: FieldLayout;
    labelWidth?: number | string;
    helperText?: string;
    /** Error message (shown in place of the hint). */
    error?: string;
    size?: ControlSize;
    value?: string;
    onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

/** A text input with its label above (or inline via `layout="inline"`). Full width by default. */
export const TextField = React.forwardRef<HTMLDivElement, TextFieldProps>((
    { label, layout, labelWidth, helperText, error, size = "md", required, disabled, id, onChange, fullWidth = true, slotProps, className, ...rest },
    ref
) => {
    const autoId = React.useId();
    const messageId = React.useId();
    const labelId = React.useId();
    const inputId = id ?? autoId;
    const hasMessage = Boolean(error ?? helperText);
    const mergedHtmlInput = hasMessage
        ? { "aria-describedby": messageId, ...slotProps?.htmlInput }
        : slotProps?.htmlInput;
    // A select's combobox is a div, not the input `htmlFor` points at; it is named through aria-labelledby instead.
    const nameSelect = Boolean(rest.select && label) && typeof slotProps?.select !== "function";
    const select = nameSelect ? { labelId, ...(slotProps?.select as object | undefined) } : slotProps?.select;
    return (
        <Field label={label} layout={layout} labelWidth={labelWidth} htmlFor={inputId} labelId={nameSelect ? labelId : undefined} messageId={messageId} required={required} helperText={helperText} error={error} disabled={disabled}>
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
                slotProps={slotProps || hasMessage || nameSelect ? { ...slotProps, htmlInput: mergedHtmlInput, select } : undefined}
                onChange={e => onChange?.(e.target.value, e)}
                className={[`vsui-size-${size}`, className].filter(Boolean).join(" ")}
            />
        </Field>
    );
});
