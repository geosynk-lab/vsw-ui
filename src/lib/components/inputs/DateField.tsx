import { ButtonBase, Popover, Stack, Typography } from "@mui/material";
import * as React from "react";

import { CalendarGrid } from "./CalendarGrid";
import { Field } from "./Field";
import type { FieldLayout } from "./Field";
import { TimeSelect } from "./TimeSelect";
import {
    formatDisplayDate,
    isDateDisabled,
    isoLocalDate,
    parseIso,
} from "./calendarUtils";
import { Icon } from "../../icons";
import { SPACE } from "../../tokens";
import type { ControlSize } from "../../tokens";
import { Button } from "../Button";
import { IconButton } from "../IconButton";

export interface DateFieldProps {
    label?: string;
    layout?: FieldLayout;
    labelWidth?: number | string;
    /** ISO date string (YYYY-MM-DD), or YYYY-MM-DDTHH:mm when `withTime` is true. */
    value: string;
    onChange: (value: string) => void;
    /** Switches to date + time picker (`YYYY-MM-DDTHH:mm`). */
    withTime?: boolean;
    min?: string;
    max?: string;
    placeholder?: string;
    helperText?: string;
    error?: string;
    size?: ControlSize;
    required?: boolean;
    disabled?: boolean;
    className?: string;
}

/** MUI-X-style date (or date-time) picker with calendar popover, today/clear actions, and 8px-grid styling. */
export function DateField({
    label,
    layout,
    labelWidth,
    value,
    onChange,
    withTime = false,
    min,
    max,
    placeholder,
    helperText,
    error,
    size = "md",
    required,
    disabled,
    className,
}: DateFieldProps): React.ReactElement {
    const labelId = React.useId();
    const messageId = React.useId();
    const hasMessage = Boolean(error ?? helperText);
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);

    const parsed = parseIso(value);
    const now = new Date();
    const [viewYM, setViewYM] = React.useState({
        year: parsed?.year ?? now.getFullYear(),
        month: parsed?.month ?? now.getMonth(),
    });

    const openPicker = (el: HTMLElement): void => {
        const p = parseIso(value);
        const ref = p ?? { year: new Date().getFullYear(), month: new Date().getMonth() };
        setViewYM({ year: ref.year, month: ref.month });
        setAnchor(el);
    };

    const currentHour = parsed?.hour ?? "09";
    const currentMinute = parsed?.minute ?? "00";

    const selectDay = (dateIso: string): void => {
        onChange(withTime ? `${dateIso}T${currentHour}:${currentMinute}` : dateIso);
        if (!withTime) setAnchor(null);
    };

    const updateTime = (hour: string, minute: string): void => {
        const baseDate = parsed?.date ?? isoLocalDate(new Date());
        onChange(`${baseDate}T${hour}:${minute}`);
    };

    const todayIso = isoLocalDate(new Date());
    const todayDisabled = isDateDisabled(todayIso, min, max);
    const display = value ? formatDisplayDate(value, withTime) : (placeholder ?? (withTime ? "Select date & time…" : "Select date…"));

    return (
        <Field label={label} layout={layout} labelWidth={labelWidth} labelId={labelId} messageId={messageId} required={required} helperText={helperText} error={error} disabled={disabled} className={className}>
            <Stack
                direction="row"
                alignItems="center"
                className={["vsui-date-trigger", `vsui-size-${size}`, error && "vsui-error", disabled && "vsui-disabled"]
                    .filter(Boolean)
                    .join(" ")}
            >
                <ButtonBase
                    disabled={disabled}
                    disableRipple
                    onClick={e => openPicker(e.currentTarget.parentElement ?? e.currentTarget)}
                    aria-labelledby={label ? labelId : undefined}
                    aria-describedby={hasMessage ? messageId : undefined}
                    aria-invalid={Boolean(error) || undefined}
                    aria-haspopup="dialog"
                    aria-expanded={Boolean(anchor)}
                    className="vsui-date-hit"
                >
                    <Typography variant="body2" noWrap flex={1} className={value ? undefined : "vsui-date-placeholder"}>
                        {display}
                    </Typography>
                    <Icon name="calendar" size="sm" />
                </ButtonBase>
                {value && !disabled && !required && (
                    <IconButton
                        icon="clear"
                        label="Clear date"
                        size="sm"
                        onClick={() => onChange("")}
                        className="vsui-date-clear"
                    />
                )}
            </Stack>

            <Popover
                open={Boolean(anchor)}
                anchorEl={anchor}
                onClose={() => setAnchor(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            >
                <Stack spacing={SPACE.sm} padding={SPACE.md} width={280}>
                    <CalendarGrid
                        viewYear={viewYM.year}
                        viewMonth={viewYM.month}
                        onViewChange={(year, month) => setViewYM({ year, month })}
                        selectedDate={parsed?.date}
                        minDate={min}
                        maxDate={max}
                        onSelectDate={selectDay}
                    />
                    {withTime && (
                        <Stack className="vsui-cal-time-row">
                            <TimeSelect label="Time" hour={currentHour} minute={currentMinute} onChange={updateTime} />
                        </Stack>
                    )}
                    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={SPACE.xs} className="vsui-cal-footer">
                        <Button
                            size="sm"
                            variant="ghost"
                            disabled={todayDisabled}
                            onClick={() => {
                                const d = new Date();
                                setViewYM({ year: d.getFullYear(), month: d.getMonth() });
                                selectDay(todayIso);
                            }}
                        >
                            Today
                        </Button>
                        <Stack direction="row" spacing={SPACE.xs}>
                            {value && !required && (
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => {
                                        onChange("");
                                        setAnchor(null);
                                    }}
                                >
                                    Clear
                                </Button>
                            )}
                            {withTime && (
                                <Button size="sm" variant="primary" onClick={() => setAnchor(null)}>
                                    Done
                                </Button>
                            )}
                        </Stack>
                    </Stack>
                </Stack>
            </Popover>
        </Field>
    );
}

/** Convenience wrapper for DateField with time selection enabled (`YYYY-MM-DDTHH:mm`). */
export function DateTimeField(props: Omit<DateFieldProps, "withTime">): React.ReactElement {
    return <DateField {...props} withTime />;
}
