import { ButtonBase, GlobalStyles, Popover, Stack, Typography } from "@mui/material";
import * as React from "react";
import { HexAlphaColorPicker, HexColorInput, HexColorPicker } from "react-colorful";

import { DEFAULT_COLOR_PRESETS } from "./ColorField";
import { colorClassRules } from "./color.theme";
import { Field } from "../components/inputs";
import { Icon } from "../icons";
import { SPACE } from "../tokens";

export interface ColorSwatchBarProps {
    label?: string;
    value: string;
    onChange: (value: string) => void;
    colors?: readonly string[];
    /** Enables alpha slider & #rrggbbaa values in the custom picker. Default true. */
    alpha?: boolean;
    /** Shows a "+" button at the end of the bar to pick any custom colour + opacity. Default true. */
    allowCustom?: boolean;
    variant?: "circle" | "square";
    /** sm (20px) for dense single-row toolbars · md (24px, default). */
    size?: "sm" | "md";
    helperText?: string;
    disabled?: boolean;
    className?: string;
}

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
    colors = DEFAULT_COLOR_PRESETS.slice(0, 8),
    alpha = true,
    allowCustom = true,
    variant = "circle",
    size = "md",
    helperText,
    disabled,
    className,
}: ColorSwatchBarProps): React.ReactElement {
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const labelId = React.useId();
    const messageId = React.useId();
    const currentRgb = baseRgb(value);
    const currentAlpha = alphaHex(value);
    const matchesPreset = colors.some(c => baseRgb(c) === currentRgb);
    const Picker = alpha ? HexAlphaColorPicker : HexColorPicker;
    const shapeClass = variant === "circle" ? "vsui-color-bar-circle" : "";
    const sizeClass = size === "sm" ? "vsui-color-bar-sm" : "";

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
                {colors.map(c => {
                    const selected = baseRgb(c) === currentRgb;
                    const nextVal = alpha ? `${baseRgb(c)}${currentAlpha}` : baseRgb(c);
                    return (
                        <ButtonBase
                            key={c}
                            disabled={disabled}
                            onClick={() => onChange(nextVal)}
                            aria-label={`Colour ${c}`}
                            aria-pressed={selected}
                            title={c}
                            className={["vsui-color-chip", shapeClass, selected && "vsui-selected"].filter(Boolean).join(" ")}
                        >
                            <span style={{ "--vsui-color": c } as React.CSSProperties} />
                        </ButtonBase>
                    );
                })}
                {allowCustom && (
                    <ButtonBase
                        disabled={disabled}
                        onClick={e => setAnchor(e.currentTarget)}
                        aria-label={`Custom colour and opacity (${alphaPct(value)}%)`}
                        aria-haspopup="dialog"
                        title={`Custom colour (${alphaPct(value)}%)`}
                        className={["vsui-color-chip", "vsui-color-plus", shapeClass, !matchesPreset && "vsui-selected"].filter(Boolean).join(" ")}
                    >
                        {!matchesPreset && <span style={{ "--vsui-color": value } as React.CSSProperties} />}
                        <Icon name="add" size="sm" className="vsui-color-plus-icon" />
                    </ButtonBase>
                )}
            </Stack>
            <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: "bottom", horizontal: "left" }}>
                <Stack spacing={SPACE.sm} padding={SPACE.md} width={232} className="vsui-color-popover">
                    <Picker color={value} onChange={onChange} />
                    <Stack direction="row" spacing={SPACE.sm} alignItems="center">
                        <HexColorInput prefixed alpha={alpha} color={value} onChange={onChange} className="vsui-color-input" />
                        {alpha && (
                            <Typography variant="caption" color="text.secondary" className="vsui-color-pct">
                                {alphaPct(value)}%
                            </Typography>
                        )}
                    </Stack>
                    <Stack spacing={SPACE.xs}>
                        <Typography variant="caption" color="text.secondary">
                            Palette
                        </Typography>
                        <div className="vsui-color-grid">
                            {DEFAULT_COLOR_PRESETS.map(c => {
                                const selected = baseRgb(c) === currentRgb;
                                const nextVal = alpha ? `${baseRgb(c)}${currentAlpha}` : baseRgb(c);
                                return (
                                    <ButtonBase
                                        key={`pop-${c}`}
                                        onClick={() => onChange(nextVal)}
                                        aria-label={`Palette ${c}`}
                                        title={c}
                                        className={["vsui-color-chip", shapeClass, selected && "vsui-selected"].filter(Boolean).join(" ")}
                                    >
                                        <span style={{ "--vsui-color": c } as React.CSSProperties} />
                                    </ButtonBase>
                                );
                            })}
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
