import { Stack } from "@mui/material";
import type * as React from "react";

import { StrokePreview } from "./StrokePreview";
import type { StrokeArrow, StrokeDash } from "./StrokePreview";
import { SPACE } from "../../tokens";
import type { ControlSize } from "../../tokens";
import { ToggleGroup } from "../ToggleGroup";
import { PickerSelect } from "../inputs/listbox/PickerSelect";

export interface StrokeValue {
    /** Line width in px. */
    width: number;
    dash: StrokeDash;
    arrow?: StrokeArrow;
}

export interface StrokePickerProps {
    value: StrokeValue;
    onChange: (value: StrokeValue) => void;
    /** Name of the group, e.g. "Line" or "Outline". */
    label?: string;
    /** Width choices in px (default 1, 2, 3, 5, 8). */
    widths?: readonly number[];
    /** Show arrowhead choices (lines and leaders, not area outlines). */
    arrows?: boolean;
    size?: ControlSize;
    disabled?: boolean;
    className?: string;
}

const DASHES: { value: StrokeDash; tooltip: string }[] = [
    { value: "solid", tooltip: "Solid" },
    { value: "dash", tooltip: "Dashed" },
    { value: "dot", tooltip: "Dotted" },
    { value: "dash-dot", tooltip: "Dash-dot" },
];
const ARROWS: { value: StrokeArrow; tooltip: string }[] = [
    { value: "none", tooltip: "No arrowhead" },
    { value: "end", tooltip: "Arrow at end" },
    { value: "start", tooltip: "Arrow at start" },
    { value: "both", tooltip: "Arrows at both ends" },
];

/** Line style in one place: width, dash pattern and arrowheads, each shown as a sample of the line. */
export function StrokePicker({ value, onChange, label = "Line", widths = [1, 2, 3, 5, 8], arrows, size = "sm", disabled, className }: StrokePickerProps): React.ReactElement {
    const set = (patch: Partial<StrokeValue>): void => onChange({ ...value, ...patch });
    return (
        <Stack spacing={SPACE.sm} role="group" aria-label={label} className={className}>
            <PickerSelect
                label={`${label} width`}
                size={size}
                disabled={disabled}
                value={String(value.width)}
                onChange={w => set({ width: Number(w) })}
                options={widths.map(w => ({ value: String(w), label: `${w} px`, leading: <StrokePreview width={w} dash={value.dash} /> }))}
            />
            <ToggleGroup
                label={`${label} pattern`}
                size={size}
                disabled={disabled}
                value={value.dash}
                onChange={dash => set({ dash })}
                options={DASHES.map(d => ({ ...d, preview: <StrokePreview width={2} dash={d.value} length={24} /> }))}
            />
            {arrows && (
                <ToggleGroup
                    label={`${label} arrowheads`}
                    size={size}
                    disabled={disabled}
                    value={value.arrow ?? "none"}
                    onChange={arrow => set({ arrow })}
                    options={ARROWS.map(a => ({ ...a, preview: <StrokePreview width={2} arrow={a.value} length={24} /> }))}
                />
            )}
        </Stack>
    );
}
