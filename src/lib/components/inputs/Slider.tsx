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
     * "inline": label | track | value on one row (a compact setting in a list or a toolbar).
     * "none": no visible value (the thumb's value label still shows while dragging); the label stays above.
     */
    valueDisplay?: "header" | "ends" | "inline" | "none";
    /**
     * Hides the label visually; it stays in the DOM as the slider's accessible name. With `valueDisplay="none"` only
     * the track and thumbs show (a slider under a chart whose title already says what it is).
     */
    hideLabel?: boolean;
    /** inline only: width of the label in px, so stacked inline sliders line up. Default: the label's own width. */
    labelWidth?: number;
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
    hideLabel = false,
    labelWidth,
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
    const inline = valueDisplay === "inline";
    // hideLabel: the label leaves every spaced row (so it takes no gap) and goes last in the field, out of flow.
    const shownLabel = (el: React.ReactElement): React.ReactElement | null => (hideLabel ? null : el);
    const labelEl = (
        <Typography
            variant="caption"
            component="label"
            id={id}
            className={hideLabel ? "vsui-field-label vsui-visually-hidden" : "vsui-field-label"}
            noWrap={inline}
            flexShrink={0}
            width={inline && !hideLabel ? labelWidth : undefined}
        >
            {label}
        </Typography>
    );
    const slider = (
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
    );
    if (inline) {
        return (
            <Field messageId={messageId} helperText={helperText} disabled={disabled} className={className}>
                <Stack
                    direction="row"
                    alignItems="center"
                    spacing={SPACE.md}
                    minWidth={0}
                    className="vsui-slider-inline"
                >
                    {shownLabel(labelEl)}
                    <Stack flex={1} minWidth={0} justifyContent="center">
                        {slider}
                    </Stack>
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        noWrap
                        flexShrink={0}
                        className="vsui-slider-inline-value"
                    >
                        {shown}
                    </Typography>
                </Stack>
                {hideLabel && labelEl}
            </Field>
        );
    }
    return (
        <Field messageId={messageId} helperText={helperText} disabled={disabled} className={className}>
            {valueDisplay === "none" && shownLabel(labelEl)}
            {valueDisplay === "header" && (
                <Stack
                    direction="row"
                    justifyContent={hideLabel ? "flex-end" : "space-between"}
                    alignItems="baseline"
                    spacing={SPACE.sm}
                    className="vsui-slider-header"
                >
                    {shownLabel(labelEl)}
                    <Typography variant="caption" color="text.secondary">
                        {shown}
                    </Typography>
                </Stack>
            )}
            {slider}
            {ends && (
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    spacing={SPACE.sm}
                    minWidth={0}
                    className="vsui-slider-ends"
                >
                    <Typography variant="micro" color="text.secondary" noWrap>
                        {format(reversed ? to : from)}
                    </Typography>
                    <Typography variant="micro" color="text.secondary" noWrap flexShrink={0}>
                        {format(reversed ? from : to)}
                    </Typography>
                </Stack>
            )}
            {hideLabel && !ends && labelEl}
        </Field>
    );
}
