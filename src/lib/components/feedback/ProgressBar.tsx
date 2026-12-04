import { Box, LinearProgress, Stack, Typography } from "@mui/material";
import * as React from "react";

import { useIsDarkTheme } from "../../theme/useIsDarkTheme";
import { SPACE, resolveDataColor, type DataColor } from "../../tokens";
import { TruncatedText } from "../blocks/TruncatedText";

export type ProgressTone = "accent" | "success" | "warning" | "error";

interface ProgressBarCommon {
    label?: string;
    /** Right-aligned summary (e.g. "42 / 60 lots"). Defaults to rounded percentage when label is set. */
    detail?: string;
    tone?: ProgressTone;
    className?: string;
}

/** One bar: `value` percent in the `tone` colour. */
export interface ProgressBarValueProps extends ProgressBarCommon {
    /** Progress percentage from 0 to 100. */
    value: number;
    segments?: never;
    total?: never;
}

/** A stacked bar: one part per outcome (pass, fail, missing) in its data colour, drawn left to right. */
export interface ProgressBarSegmentsProps extends ProgressBarCommon {
    segments: readonly ProgressSegment[];
    /** With `count` parts: the count that fills the bar (60 lots). Default the sum of the counts, so the bar is full. */
    total?: number;
    value?: never;
}

export type ProgressBarProps = ProgressBarValueProps | ProgressBarSegmentsProps;

/** A part of a stacked bar: a percentage (`value`) or a count (`count`, a share of `total` or of all counts). */
export type ProgressSegment = {
    color: DataColor;
    /** "Pass", "Fail", "Missing": read by screen readers with the share. */
    label?: string;
} & ({ value: number; count?: never } | { count: number; value?: never });

/** Each part's share of the bar in percent. */
function progressSegmentPercents(segments: readonly ProgressSegment[], total?: number): number[] {
    const counted = segments.reduce((sum, s) => sum + (s.count !== undefined ? Math.max(0, s.count) : 0), 0);
    const denom = total ?? counted;
    return segments.map(s => {
        const pct = s.count !== undefined ? (denom > 0 ? (Math.max(0, s.count) / denom) * 100 : 0) : Math.max(0, s.value);
        return Math.min(100, pct);
    });
}

/** Determinate progress bar for QA coverage, upload progress, or completion counts. */
export function ProgressBar(props: ProgressBarProps): React.ReactElement {
    const { label, detail, tone = "accent", segments, className } = props;
    const labelId = React.useId();
    const isDark = useIsDarkTheme();
    const percents = segments ? progressSegmentPercents(segments, props.total) : [];
    const sum = segments ? percents.reduce((a, b) => a + b, 0) : (props.value ?? 0);
    const clamped = Math.max(0, Math.min(100, sum));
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
                    aria-valuetext={[summary, ...segments.flatMap((s, i) => (s.label ? [`${s.label} ${s.count ?? `${Math.round(percents[i])}%`}`] : []))].join(", ")}
                    className="vsui-progress-stack"
                >
                    {segments.map((s, i) => (
                        <Box
                            key={`${s.label ?? ""}-${i}`}
                            className="vsui-progress-part"
                            style={{ width: `${percents[i]}%`, "--vsui-data-fill": resolveDataColor(s.color, isDark).cssFill } as React.CSSProperties}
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
