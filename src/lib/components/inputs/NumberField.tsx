import { Stack, Typography } from "@mui/material";
import * as React from "react";

import { Field } from "./Field";
import type { FieldLayout } from "./Field";
import type { ControlSize } from "../../tokens";
import { IconButton } from "../IconButton";

interface NumberFieldCommon {
    label?: string;
    layout?: FieldLayout;
    labelWidth?: number | string;
    min?: number;
    max?: number;
    step?: number;
    /** Optional unit suffix inside the control (e.g. "m", "%", "px", "dpi"). */
    unit?: string;
    /** Decimal places: values are rounded to it and shown with it (e.g. 2 → "1.50"). Default: as typed. */
    precision?: number;
    helperText?: string;
    error?: string;
    size?: ControlSize;
    required?: boolean;
    disabled?: boolean;
    className?: string;
}

/** A number that is always set. */
export interface NumberFieldValueProps extends NumberFieldCommon {
    nullable?: false;
    value: number;
    onChange: (value: number) => void;
}

/** A number that may be empty ("no limit", "inherit"): clearing the box gives null. */
export interface NumberFieldNullableProps extends NumberFieldCommon {
    nullable: true;
    value: number | null;
    onChange: (value: number | null) => void;
    /** Placeholder shown while empty, e.g. "Auto". */
    placeholder?: string;
}

export type NumberFieldProps = NumberFieldValueProps | NumberFieldNullableProps;

function clamp(n: number, min?: number, max?: number, precision?: number): number {
    let v = n;
    if (min !== undefined && v < min) v = min;
    if (max !== undefined && v > max) v = max;
    const f = 10 ** (precision ?? 6);
    return Math.round(v * f) / f;
}

const show = (v: number | null, precision?: number): string => (v === null ? "" : precision === undefined ? String(v) : v.toFixed(precision));

/** Numeric picker with − / + steppers, clamping, keyboard ArrowUp/Down, and optional unit suffix. */
export function NumberField(props: NumberFieldNullableProps): React.ReactElement;
export function NumberField(props: NumberFieldValueProps): React.ReactElement;
export function NumberField(props: NumberFieldProps): React.ReactElement {
    const { label, layout, labelWidth, value, min, max, step = 1, unit, precision, helperText, error, size = "md", required, disabled, className } = props;
    const nullable = props.nullable === true;
    const emit = (v: number | null): void => {
        if (props.nullable === true) props.onChange(v);
        else if (v !== null) props.onChange(v);
    };
    const id = React.useId();
    const messageId = React.useId();
    const hasMessage = Boolean(error ?? helperText);
    const [draft, setDraft] = React.useState(show(value, precision));

    React.useEffect(() => {
        setDraft(show(value, precision));
    }, [value, precision]);

    const commit = (raw: string): void => {
        if (raw.trim() === "" && nullable) {
            emit(null);
            setDraft("");
            return;
        }
        // Accept a decimal comma as well as a point.
        const parsed = Number(raw.trim().replace(",", "."));
        if (raw.trim() === "" || Number.isNaN(parsed)) {
            setDraft(show(value, precision));
            return;
        }
        const next = clamp(parsed, min, max, precision);
        emit(next);
        setDraft(show(next, precision));
    };

    const bump = (delta: number): void => {
        // From empty, the first step lands on the lower limit (or 0).
        const base = value ?? (delta > 0 ? (min ?? 0) - delta : (max ?? min ?? 0) - delta);
        emit(clamp(base + delta, min, max, precision));
    };

    const atMin = value !== null && min !== undefined && value <= min;
    const atMax = value !== null && max !== undefined && value >= max;

    return (
        <Field label={label} layout={layout} labelWidth={labelWidth} htmlFor={id} messageId={messageId} required={required} helperText={helperText} error={error} disabled={disabled}>
            <Stack
                direction="row"
                alignItems="center"
                className={["vsui-number-field", `vsui-size-${size}`, error && "vsui-error", disabled && "vsui-disabled", className]
                    .filter(Boolean)
                    .join(" ")}
            >
                <IconButton
                    icon="remove"
                    label={`Decrease ${label ?? "value"}`}
                    size="sm"
                    disabled={disabled || atMin}
                    onClick={() => bump(-step)}
                    className="vsui-number-step"
                />
                <input
                    id={id}
                    role="spinbutton"
                    type="text"
                    inputMode="decimal"
                    value={draft}
                    disabled={disabled}
                    aria-invalid={Boolean(error)}
                    aria-describedby={hasMessage ? messageId : undefined}
                    aria-valuemin={min}
                    aria-valuemax={max}
                    aria-valuenow={value ?? undefined}
                    placeholder={props.nullable === true ? props.placeholder : undefined}
                    onChange={e => setDraft(e.target.value)}
                    onBlur={() => commit(draft)}
                    onKeyDown={e => {
                        if (e.key === "ArrowUp") {
                            e.preventDefault();
                            bump(step);
                        } else if (e.key === "ArrowDown") {
                            e.preventDefault();
                            bump(-step);
                        } else if (e.key === "Enter") {
                            commit(draft);
                        }
                    }}
                    className="vsui-number-input"
                />
                {unit && (
                    <Typography variant="caption" color="text.secondary" className="vsui-number-unit">
                        {unit}
                    </Typography>
                )}
                <IconButton
                    icon="add"
                    label={`Increase ${label ?? "value"}`}
                    size="sm"
                    disabled={disabled || atMax}
                    onClick={() => bump(step)}
                    className="vsui-number-step"
                />
            </Stack>
        </Field>
    );
}
