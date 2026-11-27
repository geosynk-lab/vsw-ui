import { Box, ButtonBase, Popover, Stack, Typography } from "@mui/material";
import * as React from "react";

import { DateField } from "./DateField";
import { Field } from "./Field";
import { Icon } from "../../icons";
import { SPACE } from "../../tokens";
import type { ControlSize } from "../../tokens";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { Chip } from "../tags";

export interface DateRangeValue {
    from: string;
    to: string;
}

export interface DateRangeFieldProps {
    label?: string;
    value: DateRangeValue;
    onChange: (value: DateRangeValue) => void;
    /** "dropdown" (default): single 32px trigger opening a popover; "inline": two side-by-side inputs. */
    variant?: "dropdown" | "inline";
    /** Include time selection (`datetime-local`) on From and To inputs. */
    withTime?: boolean;
    /** Show quick preset chips ("Last 7d", "Last 30d", "This month", "Clear"). */
    presets?: boolean;
    placeholder?: string;
    helperText?: string;
    error?: string;
    size?: ControlSize;
    required?: boolean;
    disabled?: boolean;
    className?: string;
}

function isoDate(d: Date, withTime: boolean): string {
    if (!withTime) return d.toISOString().slice(0, 10);
    const pad = (n: number): string => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function daysAgo(days: number, withTime: boolean): DateRangeValue {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days);
    return { from: isoDate(start, withTime), to: isoDate(end, withTime) };
}

function thisMonth(withTime: boolean): DateRangeValue {
    const end = new Date();
    const start = new Date(end.getFullYear(), end.getMonth(), 1, 0, 0);
    return { from: isoDate(start, withTime), to: isoDate(end, withTime) };
}

function formatSummary(v: DateRangeValue, placeholder: string): string {
    const fmt = (s: string): string => s.replace("T", " ");
    if (v.from && v.to) return `${fmt(v.from)} – ${fmt(v.to)}`;
    if (v.from) return `From ${fmt(v.from)}`;
    if (v.to) return `Until ${fmt(v.to)}`;
    return placeholder;
}

/** Standardized Start → End date (or date-time) range picker in a single dropdown or inline pair. */
export function DateRangeField({
    label,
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
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const hasValue = Boolean(value.from || value.to);

    const presetRow = presets && !disabled && (
        <Stack direction="row" spacing={SPACE.xs} useFlexGap flexWrap="wrap">
            <Chip label="Last 7d" onClick={() => onChange(daysAgo(7, withTime))} />
            <Chip label="Last 30d" onClick={() => onChange(daysAgo(30, withTime))} />
            <Chip label="This month" onClick={() => onChange(thisMonth(withTime))} />
            {hasValue && <Chip label="Clear" onClick={() => onChange({ from: "", to: "" })} />}
        </Stack>
    );

    if (variant === "inline") {
        return (
            <Field label={label} required={required} helperText={helperText} error={error} disabled={disabled} className={className}>
                <Stack spacing={SPACE.xs}>
                    <Box className="vsui-date-range-grid">
                        <DateField
                            value={value.from}
                            onChange={from => onChange({ ...value, from })}
                            withTime={withTime}
                            max={value.to || undefined}
                            size={size}
                            disabled={disabled}
                            error={error ? " " : undefined}
                        />
                        <DateField
                            value={value.to}
                            onChange={to => onChange({ ...value, to })}
                            withTime={withTime}
                            min={value.from || undefined}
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
        <Field label={label} required={required} helperText={helperText} error={error} disabled={disabled} className={className}>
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
                    onClick={e => setAnchor(e.currentTarget.parentElement)}
                    aria-haspopup="dialog"
                    aria-expanded={Boolean(anchor)}
                    className="vsui-date-range-hit"
                >
                    <Icon name="calendar" size="sm" />
                    <Typography variant="body2" noWrap flex={1} className={hasValue ? undefined : "vsui-date-range-placeholder"}>
                        {formatSummary(value, placeholder)}
                    </Typography>
                    <Icon name="expand" size="sm" />
                </ButtonBase>
                {hasValue && !disabled && (
                    <IconButton
                        icon="clear"
                        label="Clear date range"
                        size="sm"
                        onClick={() => onChange({ from: "", to: "" })}
                        className="vsui-date-range-clear"
                    />
                )}
            </Stack>
            <Popover
                open={Boolean(anchor)}
                anchorEl={anchor}
                onClose={() => setAnchor(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            >
                <Stack spacing={SPACE.md} padding={SPACE.md} width={withTime ? 300 : 280}>
                    {presetRow}
                    <Stack spacing={SPACE.sm}>
                        <DateField
                            label="From"
                            value={value.from}
                            onChange={from => onChange({ ...value, from })}
                            withTime={withTime}
                            max={value.to || undefined}
                            size="sm"
                        />
                        <DateField
                            label="To"
                            value={value.to}
                            onChange={to => onChange({ ...value, to })}
                            withTime={withTime}
                            min={value.from || undefined}
                            size="sm"
                        />
                    </Stack>
                    <Stack direction="row" justifyContent="flex-end">
                        <Button size="sm" variant="primary" onClick={() => setAnchor(null)}>
                            Done
                        </Button>
                    </Stack>
                </Stack>
            </Popover>
        </Field>
    );
}
