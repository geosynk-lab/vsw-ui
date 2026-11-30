import { Slider as MuiSlider, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Field } from "./Field";
import { SPACE } from "../../tokens";

type Value = number | [number, number];

export interface SliderProps<V extends Value> {
    label: string;
    /** A number, or [from, to] for a range. */
    value: V;
    /** Every step while dragging: update the preview. */
    onChange: (value: NoInfer<V>) => void;
    /** Once, when the pointer is released or a key changes the value: commit (save, push an undo step). */
    onChangeCommitted?: (value: NoInfer<V>) => void;
    min: number;
    max: number;
    step?: number;
    /** Labelled ticks, e.g. chainage stations. */
    marks?: { value: number; label?: string }[];
    /** Formats the value shown beside the label and on the thumb (units, chainage). */
    format?: (n: number) => string;
    disabled?: boolean;
    helperText?: string;
    className?: string;
}

/** A number (or range) within known limits: opacity, chainage, date span. Shows the current value beside the label. */
export function Slider<V extends Value>({
    label,
    value,
    onChange,
    onChangeCommitted,
    min,
    max,
    step = 1,
    marks,
    format = String,
    disabled,
    helperText,
    className,
}: SliderProps<V>): React.ReactElement {
    const id = React.useId();
    const messageId = React.useId();
    const shown = Array.isArray(value) ? `${format(value[0])} – ${format(value[1])}` : format(value);
    return (
        <Field messageId={messageId} helperText={helperText} disabled={disabled} className={className}>
            <Stack direction="row" justifyContent="space-between" alignItems="baseline" spacing={SPACE.sm}>
                <Typography variant="caption" component="label" id={id} className="vsui-field-label">
                    {label}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    {shown}
                </Typography>
            </Stack>
            <MuiSlider
                aria-labelledby={id}
                aria-describedby={helperText ? messageId : undefined}
                value={value}
                onChange={(_e, v) => onChange(v as V)}
                onChangeCommitted={onChangeCommitted && ((_e, v) => onChangeCommitted(v as V))}
                min={min}
                max={max}
                step={step}
                marks={marks}
                disabled={disabled}
                valueLabelDisplay="auto"
                valueLabelFormat={format}
                disableSwap
            />
        </Field>
    );
}
