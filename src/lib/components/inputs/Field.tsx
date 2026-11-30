import { Box, FormHelperText, FormLabel, Stack } from "@mui/material";
import type * as React from "react";

import { SPACE } from "../../tokens";

export type FieldLayout = "stacked" | "inline";

export interface FieldProps {
    /** Visible label above (default) or beside (`layout="inline"`) the control. */
    label?: string;
    /** `"stacked"` (default, label above) or `"inline"` (label beside control to save vertical space). */
    layout?: FieldLayout;
    /** Optional fixed label width when `layout="inline"` (e.g. `88` or `"35%"`) so stacked rows align. */
    labelWidth?: number | string;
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

/** Label above (or inline beside), control, then hint or error below. Every vsw-ui input uses this layout. */
export function Field({
    label,
    layout = "stacked",
    labelWidth,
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
    const labelEl = label ? (
        <FormLabel id={labelId} htmlFor={htmlFor} required={required} error={Boolean(error)} disabled={disabled}>
            {label}
        </FormLabel>
    ) : null;
    const messageEl = message ? (
        <FormHelperText id={messageId} error={Boolean(error)}>
            {message}
        </FormHelperText>
    ) : null;

    if (layout === "inline" && labelEl) {
        return (
            <Stack
                direction="row"
                alignItems={message ? "flex-start" : "center"}
                spacing={SPACE.sm}
                width="100%"
                minWidth={0}
                className={["vsui-field", "vsui-field-inline", className].filter(Boolean).join(" ")}
            >
                <Box flexShrink={0} width={labelWidth} className="vsui-field-inline-label">
                    {labelEl}
                </Box>
                <Stack flex={1} minWidth={0} spacing={SPACE.xs}>
                    {children}
                    {messageEl}
                </Stack>
            </Stack>
        );
    }

    return (
        <Stack spacing={SPACE.xs} width="100%" minWidth={0} className={["vsui-field", className].filter(Boolean).join(" ")}>
            {labelEl}
            {children}
            {messageEl}
        </Stack>
    );
}
