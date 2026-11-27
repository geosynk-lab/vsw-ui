import { LinearProgress, Stack, Typography } from "@mui/material";
import * as React from "react";

import { SPACE } from "../../tokens";

export type ProgressTone = "accent" | "success" | "warning" | "error";

export interface ProgressBarProps {
    /** Progress percentage from 0 to 100. */
    value: number;
    label?: string;
    /** Right-aligned summary (e.g. "42 / 60 lots"). Defaults to rounded percentage when label is set. */
    detail?: string;
    tone?: ProgressTone;
    className?: string;
}

/** Determinate progress bar for QA coverage, upload progress, or completion counts. */
export function ProgressBar({ value, label, detail, tone = "accent", className }: ProgressBarProps): React.ReactElement {
    const labelId = React.useId();
    const clamped = Math.max(0, Math.min(100, value));
    const summary = detail ?? `${Math.round(clamped)}%`;
    return (
        <Stack spacing={SPACE.xs} className={["vsui-progress", `vsui-progress-${tone}`, className].filter(Boolean).join(" ")}>
            {(label || detail) && (
                <Stack direction="row" justifyContent="space-between" alignItems="baseline" spacing={SPACE.sm}>
                    {label && (
                        <Typography id={labelId} variant="caption" noWrap title={label}>
                            {label}
                        </Typography>
                    )}
                    <Typography variant="caption" color="text.secondary" className="vsui-progress-value">
                        {summary}
                    </Typography>
                </Stack>
            )}
            <LinearProgress
                variant="determinate"
                value={clamped}
                aria-labelledby={label ? labelId : undefined}
                aria-label={label ? undefined : "Progress"}
                aria-valuetext={summary}
            />
        </Stack>
    );
}
