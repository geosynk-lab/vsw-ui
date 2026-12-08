import { ButtonBase, GlobalStyles, Popover, Stack, Tooltip, Typography } from "@mui/material";
import * as React from "react";
import { HexAlphaColorPicker, HexColorInput, HexColorPicker } from "react-colorful";

import { DEFAULT_COLOR_PRESETS } from "./ColorField";
import { EyeDropperButton } from "./EyeDropperButton";
import { colorClassRules } from "./color.theme";
import { Field } from "../components/inputs";
import { Icon } from "../icons";
import { SPACE } from "../tokens";

/** A swatch: a hex value, or a hex value with a name for the accessible label ("Safety orange"). */
export type ColorOption = string | { name: string; value: string };

export interface ColorSwatchBarProps {
    label?: string;
    value: string;
    onChange: (value: string) => void;
    colors?: readonly ColorOption[];
    /** Colours in the custom picker's palette. Defaults to `colors` when given, else the standard presets. */
    palette?: readonly ColorOption[];
    /** Shows a "None" swatch first; picking it calls onChange(noneValue). */
    allowNone?: boolean;
    /** Value that means "no colour". Default "transparent". An empty value also counts as none. */
    noneValue?: string;
    /** Enables alpha slider & #rrggbbaa values in the custom picker. Default true. */
    alpha?: boolean;
    /** Shows a "+" button at the end of the bar to pick any custom colour + opacity. Default true. */
    allowCustom?: boolean;
    /** Custom-colour button: "plus" (default) always shows +; "swatch" shows only the custom colour once one is set. */
    trigger?: "plus" | "swatch";
    variant?: "circle" | "square";
    /** xs (14px look in a 20px touch target) · sm (20px) for dense single-row toolbars · md (24px, default). */
    size?: "xs" | "sm" | "md";
    /** Shows an eyedropper in the custom picker where the browser supports it (Chromium, Edge). Default true. */
    eyeDropper?: boolean;
    helperText?: string;
    disabled?: boolean;
    className?: string;
}

const optValue = (c: ColorOption): string => (typeof c === "string" ? c : c.value);
const optName = (c: ColorOption): string => (typeof c === "string" ? c : c.name);

function baseRgb(hex: string): string {
    return hex.length === 9 ? hex.slice(0, 7).toLowerCase() : hex.toLowerCase();
}

function alphaHex(hex: string): string {
    return hex.length === 9 ? hex.slice(7, 9).toLowerCase() : "ff";
}

function alphaPct(hex: string): number {
    const a = parseInt(alphaHex(hex), 16);
    return Number.isNaN(a) ? 100 : Math.round((a / 255) * 100);
}

/** Inline colour swatch bar (like GIS annotation toolbars) with optional "+" custom alpha colour picker. */
export function ColorSwatchBar({
    label,
    value,
    onChange,
    colors,
    palette,
    allowNone = false,
    noneValue = "transparent",
    alpha = true,
    allowCustom = true,
    trigger = "plus",
    variant = "circle",
    size = "md",
    eyeDropper = true,
    helperText,
    disabled,
    className,
}: ColorSwatchBarProps): React.ReactElement {
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const labelId = React.useId();
    const messageId = React.useId();
    const barColors: readonly ColorOption[] = colors ?? DEFAULT_COLOR_PRESETS.slice(0, 8);
    const popColors: readonly ColorOption[] = palette ?? colors ?? DEFAULT_COLOR_PRESETS;
    const isNone = allowNone && (value === "" || value === noneValue);
    const currentRgb = isNone ? "" : baseRgb(value);
    const currentAlpha = isNone ? "ff" : alphaHex(value);
    const matchesPreset = isNone || barColors.some(c => baseRgb(optValue(c)) === currentRgb);
    const showCustomOnly = trigger === "swatch" && !matchesPreset;
    const chip = (c: ColorOption, key: string, labelPrefix: string): React.ReactElement => {
        const v = optValue(c);
        const selected = baseRgb(v) === currentRgb;
        const nextVal = alpha ? `${baseRgb(v)}${currentAlpha}` : baseRgb(v);
        return (
            <Tooltip key={key} title={disabled ? "" : optName(c)} placement="top">
                <ButtonBase
                    disabled={disabled}
                    onClick={() => onChange(nextVal)}
                    aria-label={`${labelPrefix} ${optName(c)}`}
                    aria-pressed={selected}
                    className={["vsui-color-chip", shapeClass, selected && "vsui-selected"].filter(Boolean).join(" ")}
                >
                    <span style={{ "--vsui-color": v } as React.CSSProperties} />
                </ButtonBase>
            </Tooltip>
        );
    };
    const Picker = alpha ? HexAlphaColorPicker : HexColorPicker;
    const shapeClass = variant === "circle" ? "vsui-color-bar-circle" : "";
    const sizeClass = size === "md" ? "" : `vsui-color-bar-${size}`;

    const content = (
        <>
            <GlobalStyles styles={colorClassRules} />
            <Stack
                role="group"
                aria-labelledby={label ? labelId : undefined}
                aria-describedby={helperText ? messageId : undefined}
                direction="row"
                spacing={SPACE.xs}
                alignItems="center"
                useFlexGap
                flexWrap="wrap"
                className={["vsui-color-bar", sizeClass, disabled && "vsui-disabled", !label && !helperText && className].filter(Boolean).join(" ")}
            >
                {allowNone && (
                    <ButtonBase
                        disabled={disabled}
                        onClick={() => onChange(noneValue)}
                        aria-label="No colour"
                        aria-pressed={isNone}
                        className={["vsui-color-chip", "vsui-color-none", shapeClass, isNone && "vsui-selected"].filter(Boolean).join(" ")}
                    />
                )}
                {barColors.map(c => chip(c, optValue(c), "Colour"))}
                {allowCustom && (
                    <ButtonBase
                        disabled={disabled}
                        onClick={e => setAnchor(e.currentTarget)}
                        aria-label={`Custom colour and opacity (${alphaPct(value)}%)`}
                        aria-haspopup="dialog"
                        className={["vsui-color-chip", "vsui-color-plus", shapeClass, !matchesPreset && "vsui-selected"].filter(Boolean).join(" ")}
                    >
                        {!matchesPreset && <span style={{ "--vsui-color": value } as React.CSSProperties} />}
                        {!showCustomOnly && <Icon name="add" size="sm" className="vsui-color-plus-icon" />}
                    </ButtonBase>
                )}
            </Stack>
            <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: "bottom", horizontal: "left" }}>
                <Stack spacing={SPACE.sm} padding={SPACE.md} width={232} className="vsui-color-popover">
                    <Picker color={isNone ? optValue(popColors[0] ?? barColors[0] ?? "") : value} onChange={onChange} />
                    <Stack direction="row" spacing={SPACE.sm} alignItems="center">
                        <HexColorInput prefixed alpha={alpha} color={isNone ? "" : value} onChange={onChange} className="vsui-color-input" />
                        {alpha && (
                            <Typography variant="caption" color="text.secondary" className="vsui-color-pct">
                                {alphaPct(value)}%
                            </Typography>
                        )}
                        {eyeDropper && <EyeDropperButton onPick={hex => onChange(alpha ? `${baseRgb(hex)}${currentAlpha}` : baseRgb(hex))} />}
                    </Stack>
                    <Stack spacing={SPACE.xs}>
                        <Typography variant="caption" color="text.secondary">
                            Palette
                        </Typography>
                        <div className="vsui-color-grid">
                            {popColors.map(c => chip(c, `pop-${optValue(c)}`, "Palette"))}
                        </div>
                    </Stack>
                </Stack>
            </Popover>
        </>
    );

    if (!label && !helperText) return content;

    return (
        <Field label={label} labelId={labelId} messageId={messageId} helperText={helperText} disabled={disabled} className={className}>
            {content}
        </Field>
    );
}
