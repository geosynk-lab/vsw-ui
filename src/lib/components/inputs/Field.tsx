import { FormHelperText, FormLabel, Stack } from "@mui/material";
import type * as React from "react";

import { SPACE } from "../../tokens";

export interface FieldProps {
    /** Visible label above the control. */
    label?: string;
    /** id of the control the label is for. */
    htmlFor?: string;
    /** Optional id on FormLabel so button-based controls can reference it with aria-labelledby. */
    labelId?: string;
    /** Optional id on FormHelperText so inputs can link it with aria-describedby. */
    messageId?: string;
    required?: boolean;
    /** Hint under the control. Replaced by `error` when there is one. */
    helperText?: string;
    /** Error message. Shows in red under the control. */
    error?: string;
    disabled?: boolean;
    children: React.ReactNode;
    className?: string;
}

/** Label above, control, then hint or error below. Every vsw-ui input uses this layout. */
export function Field({
    label,
    htmlFor,
    labelId,
    messageId,
    required,
    helperText,
    error,
    disabled,
    children,
    className,
}: FieldProps): React.ReactElement {
    const message = error ?? helperText;
    return (
        <Stack spacing={SPACE.xs} width="100%" minWidth={0} className={["vsui-field", className].filter(Boolean).join(" ")}>
            {label && (
                <FormLabel id={labelId} htmlFor={htmlFor} required={required} error={Boolean(error)} disabled={disabled}>
                    {label}
                </FormLabel>
            )}
            {children}
            {message && (
                <FormHelperText id={messageId} error={Boolean(error)}>
                    {message}
                </FormHelperText>
            )}
        </Stack>
    );
}
