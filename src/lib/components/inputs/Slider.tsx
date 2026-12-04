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
    /**
     * "header" (default): the label and current value above the track.
     * "ends": no visible label (it names the thumbs instead); the values sit under the track ends in `micro`
     * text, the same size as chart axis text, so a slider under a chart lines up with it. A range shows
     * [from, to]; a single value shows the limits.
     */
    valueDisplay?: "header" | "ends";
    /** What screen readers read for a value ("10 m", "CH 1450"). Default `format`. */
    valueText?: (n: number) => string;
    /** Accessible name of the thumb(s) when it should say more than the visible label ("Chainage window, CH 0 to 2400"). */
    ariaLabel?: string;
    /**
     * Draws `max` on the left and `min` on the right, to match a reversed ChainageTrack (a road surveyed against
     * the direction of travel). Values, `marks`, `format` and the arrow keys keep meaning chainage: the right arrow
     * moves the thumb right, so it lowers the value.
     */
    reversed?: boolean;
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
    valueDisplay = "header",
    ariaLabel,
    valueText,
    reversed = false,
    disabled,
    helperText,
    className,
}: SliderProps<V>): React.ReactElement {
    const id = React.useId();
    const messageId = React.useId();
    const ends = valueDisplay === "ends";
    const shown = Array.isArray(value) ? `${format(value[0])} – ${format(value[1])}` : format(value);
    const [from, to] = Array.isArray(value) ? value : [min, max];
    // Reversed: the MUI slider runs on mirrored numbers (min + max - v); `scale` maps them back, so the thumb's
    // aria-valuenow, aria-valuetext and value label all carry the real chainage. onChange values are mapped back too.
    const flip = (n: number): number => (reversed ? min + max - n : n);
    const flipValue = (v: number | number[]): V => {
        if (!reversed) return v as V;
        return (Array.isArray(v) ? [flip(v[1]), flip(v[0])] : flip(v)) as V;
    };
    return (
        <Field messageId={messageId} helperText={helperText} disabled={disabled} className={className}>
            {!ends && (
                <Stack direction="row" justifyContent="space-between" alignItems="baseline" spacing={SPACE.sm}>
                    <Typography variant="caption" component="label" id={id} className="vsui-field-label">
                        {label}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {shown}
                    </Typography>
                </Stack>
            )}
            <MuiSlider
                aria-label={ariaLabel ?? (ends ? label : undefined)}
                aria-labelledby={ends || ariaLabel ? undefined : id}
                aria-describedby={helperText ? messageId : undefined}
                value={reversed ? flipValue(value) : value}
                onChange={(_e, v) => onChange(flipValue(v))}
                onChangeCommitted={onChangeCommitted && ((_e, v) => onChangeCommitted(flipValue(v)))}
                min={min}
                max={max}
                step={step}
                marks={reversed ? marks?.map(m => ({ ...m, value: flip(m.value) })) : marks}
                disabled={disabled}
                valueLabelDisplay="auto"
                scale={reversed ? flip : undefined}
                // scale() also mirrors aria-valuemin / max; keep them as the real limits.
                slotProps={reversed ? { input: { "aria-valuemin": min, "aria-valuemax": max } } : undefined}
                valueLabelFormat={format}
                getAriaValueText={n => (valueText ?? format)(n)}
                disableSwap
            />
            {ends && (
                <Stack direction="row" justifyContent="space-between" spacing={SPACE.sm} minWidth={0} className="vsui-slider-ends">
                    <Typography variant="micro" color="text.secondary" noWrap>
                        {format(reversed ? to : from)}
                    </Typography>
                    <Typography variant="micro" color="text.secondary" noWrap flexShrink={0}>
                        {format(reversed ? from : to)}
                    </Typography>
                </Stack>
            )}
        </Field>
    );
}
