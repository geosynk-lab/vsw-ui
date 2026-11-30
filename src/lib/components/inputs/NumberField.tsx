import { Stack, Typography } from "@mui/material";
import * as React from "react";

import { Field } from "./Field";
import type { FieldLayout } from "./Field";
import type { ControlSize } from "../../tokens";
import { IconButton } from "../IconButton";

export interface NumberFieldProps {
    label?: string;
    layout?: FieldLayout;
    labelWidth?: number | string;
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    /** Optional unit suffix inside the control (e.g. "m", "%", "px", "dpi"). */
    unit?: string;
    helperText?: string;
    error?: string;
    size?: ControlSize;
    required?: boolean;
    disabled?: boolean;
    className?: string;
}

function clamp(n: number, min?: number, max?: number): number {
    let v = n;
    if (min !== undefined && v < min) v = min;
    if (max !== undefined && v > max) v = max;
    return Math.round(v * 1e6) / 1e6;
}

/** Numeric picker with − / + steppers, clamping, keyboard ArrowUp/Down, and optional unit suffix. */
export function NumberField({
    label,
    layout,
    labelWidth,
    value,
    onChange,
    min,
    max,
    step = 1,
    unit,
    helperText,
    error,
    size = "md",
    required,
    disabled,
    className,
}: NumberFieldProps): React.ReactElement {
    const id = React.useId();
    const messageId = React.useId();
    const hasMessage = Boolean(error ?? helperText);
    const [draft, setDraft] = React.useState(String(value));

    React.useEffect(() => {
        setDraft(String(value));
    }, [value]);

    const commit = (raw: string): void => {
        const parsed = Number(raw);
        if (raw.trim() === "" || Number.isNaN(parsed)) {
            setDraft(String(value));
            return;
        }
        const next = clamp(parsed, min, max);
        onChange(next);
        setDraft(String(next));
    };

    const bump = (delta: number): void => {
        const next = clamp(value + delta, min, max);
        onChange(next);
    };

    const atMin = min !== undefined && value <= min;
    const atMax = max !== undefined && value >= max;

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
                    aria-valuenow={value}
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
