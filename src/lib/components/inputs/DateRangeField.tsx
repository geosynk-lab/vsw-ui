import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import * as React from "react";

import { DateField } from "./DateField";
import { DateRangePopover } from "./DateRangePopover";
import { Field } from "./Field";
import type { FieldLayout } from "./Field";
import { daysAgoRange, formatDisplayDate, thisMonthRange } from "./calendarUtils";
import { Icon } from "../../icons";
import { SPACE } from "../../tokens";
import type { ControlSize } from "../../tokens";
import { IconButton } from "../IconButton";
import { Chip } from "../tags";

export interface DateRangeValue {
    from: string;
    to: string;
}

export interface DateRangeFieldProps {
    label?: string;
    layout?: FieldLayout;
    labelWidth?: number | string;
    value: DateRangeValue;
    onChange: (value: DateRangeValue) => void;
    /** "dropdown" (default): single 32px trigger opening a range calendar; "inline": two side-by-side DateFields. */
    variant?: "dropdown" | "inline";
    /** Include time selection (`HH:mm`) on From and To. */
    withTime?: boolean;
    /** Show quick preset chips ("Last 7d", "Last 30d", "This month"). */
    presets?: boolean;
    placeholder?: string;
    helperText?: string;
    error?: string;
    size?: ControlSize;
    required?: boolean;
    disabled?: boolean;
    className?: string;
}

function formatSummary(v: DateRangeValue, withTime: boolean, placeholder: string): string {
    if (v.from && v.to) return `${formatDisplayDate(v.from, withTime)} – ${formatDisplayDate(v.to, withTime)}`;
    if (v.from) return `From ${formatDisplayDate(v.from, withTime)}`;
    if (v.to) return `Until ${formatDisplayDate(v.to, withTime)}`;
    return placeholder;
}

/** MUI-X-Pro-style interactive Start → End date (or date-time) range picker with 2-click calendar band and presets. */
export function DateRangeField({
    label,
    layout,
    labelWidth,
    value,
    onChange,
    variant = "dropdown",
    withTime = false,
    presets = true,
    placeholder = "Select date range…",
    helperText,
    error,
    size = "md",
    required,
    disabled,
    className,
}: DateRangeFieldProps): React.ReactElement {
    const labelId = React.useId();
    const messageId = React.useId();
    const hasMessage = Boolean(error ?? helperText);
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const hasValue = Boolean(value.from || value.to);

    const presetRow = presets && !disabled && (
        <Stack direction="row" spacing={SPACE.xs} useFlexGap flexWrap="wrap">
            <Chip label="Last 7d" onClick={() => onChange(daysAgoRange(7, withTime))} />
            <Chip label="Last 30d" onClick={() => onChange(daysAgoRange(30, withTime))} />
            <Chip label="This month" onClick={() => onChange(thisMonthRange(withTime))} />
        </Stack>
    );

    if (variant === "inline") {
        return (
            <Field label={label} layout={layout} labelWidth={labelWidth} labelId={labelId} messageId={messageId} required={required} helperText={helperText} error={error} disabled={disabled} className={className}>
                <Stack spacing={SPACE.xs}>
                    <Box className="vsui-date-range-grid">
                        <DateField
                            value={value.from}
                            onChange={from => onChange({ ...value, from })}
                            withTime={withTime}
                            max={value.to || undefined}
                            placeholder="Start date…"
                            size={size}
                            disabled={disabled}
                            error={error ? " " : undefined}
                        />
                        <DateField
                            value={value.to}
                            onChange={to => onChange({ ...value, to })}
                            withTime={withTime}
                            min={value.from || undefined}
                            placeholder="End date…"
                            size={size}
                            disabled={disabled}
                            error={error ? " " : undefined}
                        />
                    </Box>
                    {presetRow}
                </Stack>
            </Field>
        );
    }

    return (
        <Field label={label} layout={layout} labelWidth={labelWidth} labelId={labelId} messageId={messageId} required={required} helperText={helperText} error={error} disabled={disabled} className={className}>
            <Stack
                direction="row"
                alignItems="center"
                className={["vsui-date-range-trigger", `vsui-size-${size}`, error && "vsui-error", disabled && "vsui-disabled"]
                    .filter(Boolean)
                    .join(" ")}
            >
                <ButtonBase
                    disabled={disabled}
                    disableRipple
                    onClick={e => setAnchor(e.currentTarget.parentElement ?? e.currentTarget)}
                    aria-labelledby={label ? labelId : undefined}
                    aria-describedby={hasMessage ? messageId : undefined}
                    aria-invalid={Boolean(error) || undefined}
                    aria-haspopup="dialog"
                    aria-expanded={Boolean(anchor)}
                    className="vsui-date-range-hit"
                >
                    <Icon name="calendar" size="sm" />
                    <Typography variant="body2" noWrap flex={1} className={hasValue ? undefined : "vsui-date-range-placeholder"}>
                        {formatSummary(value, withTime, placeholder)}
                    </Typography>
                    <Icon name="expand" size="sm" />
                </ButtonBase>
                {hasValue && !disabled && !required && (
                    <IconButton
                        icon="clear"
                        label="Clear date range"
                        size="sm"
                        onClick={() => onChange({ from: "", to: "" })}
                        className="vsui-date-range-clear"
                    />
                )}
            </Stack>
            <DateRangePopover
                anchorEl={anchor}
                onClose={() => setAnchor(null)}
                value={value}
                onChange={onChange}
                withTime={withTime}
                presets={presetRow}
            />
        </Field>
    );
}
