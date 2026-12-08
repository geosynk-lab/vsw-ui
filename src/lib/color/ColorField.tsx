import { ButtonBase, GlobalStyles, Popover, Stack, Typography } from "@mui/material";
import * as React from "react";
import { HexAlphaColorPicker, HexColorInput, HexColorPicker } from "react-colorful";

import { Field } from "../components/inputs";
import type { FieldLayout } from "../components/inputs";
import { SPACE } from "../tokens";
import { EyeDropperButton } from "./EyeDropperButton";
import { colorClassRules } from "./color.theme";

/** Default presets: the chart categorical colours plus black, grey, white and the brand yellow. */
export const DEFAULT_COLOR_PRESETS = ["#2a78d6", "#eb6834", "#1baf7a", "#eda100", "#e87ba4", "#008300", "#6250d6", "#e34948", "#000000", "#808080", "#ffffff", "#ffc709"];

const RECENT_KEY = "vsui-recent-colours";
const RECENT_MAX = 8;

function loadRecent(): string[] {
    try {
        const v: unknown = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
        return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, RECENT_MAX) : [];
    } catch {
        return [];
    }
}

function saveRecent(list: string[]): void {
    try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    } catch {
        // Storage can be blocked; recent colours are a convenience only.
    }
}

function alphaPercent(hex: string): number {
    if (hex.length === 9) {
        const a = parseInt(hex.slice(7, 9), 16);
        if (!Number.isNaN(a)) return Math.round((a / 255) * 100);
    }
    return 100;
}

export interface ColorFieldProps {
    label?: string;
    layout?: FieldLayout;
    labelWidth?: number | string;
    /** #rrggbb, or #rrggbbaa when `alpha` is on (default true). */
    value: string;
    onChange: (value: string) => void;
    /** Adds a transparency slider and #rrggbbaa values. Default true. */
    alpha?: boolean;
    presets?: string[];
    /** Remembers the last colours picked (this browser only). Default true. */
    recent?: boolean;
    /** Shows an eyedropper in the picker where the browser supports it (Chromium, Edge). Default true. */
    eyeDropper?: boolean;
    helperText?: string;
    error?: string;
    disabled?: boolean;
    className?: string;
}

/** The one colour input: swatch + hex field; the swatch opens presets, a picker with alpha, and recent colours. */
export function ColorField({ label, layout, labelWidth, value, onChange, alpha = true, presets = DEFAULT_COLOR_PRESETS, recent = true, eyeDropper = true, helperText, error, disabled, className }: ColorFieldProps): React.ReactElement {
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const [recents, setRecents] = React.useState<string[]>(() => (recent ? loadRecent() : []));
    const id = React.useId();
    const messageId = React.useId();
    const hasMessage = Boolean(error ?? helperText);

    const remember = (c: string): void => {
        if (!recent) return;
        const next = [c, ...recents.filter(r => r.toLowerCase() !== c.toLowerCase())].slice(0, RECENT_MAX);
        setRecents(next);
        saveRecent(next);
    };
    const close = (): void => {
        remember(value);
        setAnchor(null);
    };
    const pickScreenColor = (hex: string): void => {
        const rgb = hex.toLowerCase();
        onChange(alpha ? `${rgb}${value.length === 9 ? value.slice(7, 9) : "ff"}` : rgb);
    };
    const Picker = alpha ? HexAlphaColorPicker : HexColorPicker;
    const swatch = (c: string, onPick: () => void, labelText: string): React.ReactElement => (
        <ButtonBase key={labelText + c} className={`vsui-color-chip${c.toLowerCase() === value.toLowerCase() ? " vsui-selected" : ""}`} onClick={onPick} aria-label={labelText}>
            <span style={{ "--vsui-color": c } as React.CSSProperties} />
        </ButtonBase>
    );

    return (
        <Field label={label} layout={layout} labelWidth={labelWidth} htmlFor={id} messageId={messageId} helperText={helperText} error={error} disabled={disabled} className={className}>
            <GlobalStyles styles={colorClassRules} />
            <Stack direction="row" spacing={SPACE.sm} alignItems="center" className={`vsui-color-field${disabled ? " vsui-disabled" : ""}`}>
                <ButtonBase className="vsui-color-swatch" disabled={disabled} onClick={e => setAnchor(e.currentTarget)} aria-label={`Pick colour, current ${value}`} aria-haspopup="dialog">
                    <span style={{ "--vsui-color": value } as React.CSSProperties} />
                </ButtonBase>
                <HexColorInput
                    id={id}
                    prefixed
                    alpha={alpha}
                    color={value}
                    onChange={onChange}
                    onBlur={() => remember(value)}
                    disabled={disabled}
                    aria-invalid={Boolean(error) || undefined}
                    aria-describedby={hasMessage ? messageId : undefined}
                    className="vsui-color-input"
                />
                {alpha && (
                    <Typography variant="caption" color="text.secondary" className="vsui-color-pct">
                        {alphaPercent(value)}%
                    </Typography>
                )}
            </Stack>
            <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={close} anchorOrigin={{ vertical: "bottom", horizontal: "left" }}>
                <Stack spacing={SPACE.md} padding={SPACE.md} width={232} className="vsui-color-popover">
                    <Picker color={value} onChange={onChange} />
                    <Stack spacing={SPACE.xs}>
                        <Stack direction="row" alignItems="center" justifyContent="space-between">
                            <Typography variant="caption" className="vsui-muted">
                                Presets
                            </Typography>
                            {eyeDropper && <EyeDropperButton onPick={pickScreenColor} />}
                        </Stack>
                        <div className="vsui-color-grid">{presets.map(c => swatch(c, () => onChange(alpha && c.length === 7 ? `${c}ff` : c), `Preset ${c}`))}</div>
                    </Stack>
                    {recents.length > 0 && (
                        <Stack spacing={SPACE.xs}>
                            <Typography variant="caption" className="vsui-muted">
                                Recent
                            </Typography>
                            <div className="vsui-color-grid">{recents.map(c => swatch(c, () => onChange(c), `Recent ${c}`))}</div>
                        </Stack>
                    )}
                </Stack>
            </Popover>
        </Field>
    );
}
