import { Box, LinearProgress, Stack, Typography, useTheme } from "@mui/material";
import * as React from "react";

import { SPACE, resolveDataColor, type DataColor } from "../../tokens";
import { TruncatedText } from "../blocks/TruncatedText";

export type ProgressTone = "accent" | "success" | "warning" | "error";

export interface ProgressBarProps {
    /** Progress percentage from 0 to 100. Optional when `segments` is given. */
    value?: number;
    label?: string;
    /** Right-aligned summary (e.g. "42 / 60 lots"). Defaults to rounded percentage when label is set. */
    detail?: string;
    tone?: ProgressTone;
    /**
     * A stacked bar in place of `value` / `tone`: one part per outcome (pass, fail, missing), each a percentage of the
     * whole bar in its data colour. Parts are drawn left to right; the total is capped at 100. Labels are read out.
     */
    segments?: readonly ProgressSegment[];
    className?: string;
}

export interface ProgressSegment {
    /** Percentage of the whole bar (0–100). */
    value: number;
    color: DataColor;
    /** "Pass", "Fail", "Missing": read by screen readers with the value. */
    label?: string;
}

/** Determinate progress bar for QA coverage, upload progress, or completion counts. */
export function ProgressBar({ value = 0, label, detail, tone = "accent", segments, className }: ProgressBarProps): React.ReactElement {
    const labelId = React.useId();
    const isDark = useTheme().palette.mode === "dark";
    const total = segments ? segments.reduce((sum, s) => sum + Math.max(0, s.value), 0) : value;
    const clamped = Math.max(0, Math.min(100, total));
    const summary = detail ?? `${Math.round(clamped)}%`;
    return (
        <Stack spacing={SPACE.xs} className={["vsui-progress", `vsui-progress-${tone}`, className].filter(Boolean).join(" ")}>
            {(label || detail) && (
                <Stack direction="row" justifyContent="space-between" alignItems="baseline" spacing={SPACE.sm}>
                    {label && (
                        <TruncatedText id={labelId} text={label} variant="caption" />
                    )}
                    <Typography variant="caption" color="text.secondary" className="vsui-progress-value">
                        {summary}
                    </Typography>
                </Stack>
            )}
            {segments ? (
                <Box
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(clamped)}
                    aria-labelledby={label ? labelId : undefined}
                    aria-label={label ? undefined : "Progress"}
                    aria-valuetext={[summary, ...segments.filter(s => s.label).map(s => `${s.label} ${Math.round(s.value)}%`)].join(", ")}
                    className="vsui-progress-stack"
                >
                    {segments.map((s, i) => (
                        <Box
                            key={`${s.label ?? ""}-${i}`}
                            className="vsui-progress-part"
                            style={{ width: `${Math.max(0, Math.min(100, s.value))}%`, "--vsui-data-fill": resolveDataColor(s.color, isDark).cssFill } as React.CSSProperties}
                        />
                    ))}
                </Box>
            ) : (
                <LinearProgress
                    variant="determinate"
                    value={clamped}
                    aria-labelledby={label ? labelId : undefined}
                    aria-label={label ? undefined : "Progress"}
                    aria-valuetext={summary}
                />
            )}
        </Stack>
    );
}
