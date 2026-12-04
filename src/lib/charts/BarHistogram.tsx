import { Box, GlobalStyles, Stack, Typography } from "@mui/material";
import * as React from "react";

import { RichTooltip } from "../components/blocks/RichTooltip";
import { Legend, type LegendItem } from "../components/structure/Legend";
import { useIsDarkTheme } from "../theme/useIsDarkTheme";
import { SPACE, dataColorVars, type DataColor, type DataFill } from "../tokens";
import { histogramClassRules } from "./charts.theme";

export interface HistogramSegment {
    value: number;
    color: DataColor;
    /** What the part is ("Pass", "Fail"): used in the summary screen readers hear. */
    label?: string;
    /** solid (default), hatched, dashed or empty, as on a ChainageTrack. */
    fill?: DataFill;
}

export interface HistogramBin {
    /** The bin's axis label ("−20", "0 to 5 mm"). */
    label: string;
    /** Stacked from the baseline up, in order. */
    segments: readonly HistogramSegment[];
    /** Details on hover and focus (the bin's range and counts). A non-empty bin with a tooltip becomes focusable. */
    tooltip?: React.ReactNode;
}

export interface BarHistogramProps {
    bins: readonly HistogramBin[];
    /** Plot height in px (bars only, without the labels). Default 160. */
    height?: number;
    /** Names the chart ("Elevation deviation, ΔZ mm"). A summary of every bin is read after it. */
    ariaLabel: string;
    /** Legend items above the plot (DataColor `color`, `variant: "swatch"`). */
    legend?: readonly LegendItem[];
    /** Top of the value scale. Default: the largest bin total. */
    max?: number;
    /**
     * The least height a non-empty bin draws at, as a fraction of the plot height (0.06 = 6%), so a bin of 1 next to
     * a bin of 500 still shows. Empty bins stay flat. Default 0 (a 2px sliver). The summary and tooltips keep the real values.
     */
    minBarFraction?: number;
    /** How a value is said in the summary and tooltips. Default `toLocaleString()`. */
    formatValue?: (n: number) => string;
    className?: string;
}

const total = (bin: HistogramBin): number => bin.segments.reduce((sum, s) => sum + Math.max(0, s.value), 0);

/** "−20 to −10: 12 (Pass 10, Fail 2)": what a screen reader hears for one bin. */
function binSummary(bin: HistogramBin, fmt: (n: number) => string): string {
    const parts = bin.segments.filter(s => s.value > 0 && s.label).map(s => `${s.label} ${fmt(s.value)}`);
    return `${bin.label}: ${fmt(total(bin))}${parts.length ? ` (${parts.join(", ")})` : ""}`;
}

/**
 * A histogram of stacked vertical bars drawn from tokens and DataColors (no chart library): a deviation
 * distribution, results per range. One image to assistive technology, named by `ariaLabel` and described by a
 * summary of every bin; with per-bin tooltips each bar is its own named image instead, and the non-empty bars
 * that have a tooltip take focus.
 */
export function BarHistogram({ bins, height = 160, ariaLabel, legend, max, minBarFraction = 0, formatValue, className }: BarHistogramProps): React.ReactElement {
    const isDark = useIsDarkTheme();
    const summaryId = React.useId();
    const fmt = formatValue ?? ((n: number) => n.toLocaleString());
    const top = Math.max(max ?? 0, ...bins.map(total), 1);
    const floor = Number.isFinite(minBarFraction) ? Math.min(1, Math.max(0, minBarFraction)) : 0;
    const perBin = bins.some(b => b.tooltip !== undefined);
    const summary = bins.map(b => binSummary(b, fmt)).join("; ");

    const columns = bins.map((bin, i) => {
        const binTotal = total(bin);
        // Only a drawn bar with a tooltip takes focus: an empty bin has no height to show a focus ring on.
        const focusable = perBin && bin.tooltip !== undefined && binTotal > 0;
        const bar = (
            <Stack
                justifyContent="flex-end"
                width="100%"
                height={`${(binTotal > 0 ? Math.max(binTotal / top, floor) : 0) * 100}%`}
                minHeight={binTotal > 0 ? 2 : 0}
                className="vsui-histogram-bar"
                {...(perBin ? { role: "img", "aria-label": binSummary(bin, fmt), tabIndex: focusable ? 0 : undefined } : {})}
            >
                {[...bin.segments].reverse().map((seg, j) =>
                    seg.value > 0 ? (
                        <span key={j} className="vsui-histogram-seg" data-fill={seg.fill ?? "solid"} style={{ ...dataColorVars(seg.color, isDark), flexGrow: seg.value }} />
                    ) : null
                )}
            </Stack>
        );
        return (
            <Stack key={`${bin.label}-${i}`} flex="1 1 0" minWidth={0} height="100%" justifyContent="flex-end" alignItems="center">
                {focusable ? (
                    <RichTooltip title={bin.label} content={bin.tooltip}>
                        {bar}
                    </RichTooltip>
                ) : (
                    bar
                )}
            </Stack>
        );
    });

    return (
        <Stack spacing={SPACE.sm} minWidth={0} className={["vsui-histogram", className].filter(Boolean).join(" ")}>
            <GlobalStyles styles={histogramClassRules} />
            {legend && legend.length > 0 && <Legend items={legend} />}
            <Stack spacing={SPACE.xs} minWidth={0}>
                <Box
                    display="flex"
                    alignItems="flex-end"
                    gap={SPACE.xs}
                    height={height}
                    className="vsui-histogram-plot"
                    {...(perBin ? { role: "group", "aria-label": ariaLabel } : { role: "img", "aria-label": ariaLabel, "aria-describedby": summaryId })}
                >
                    {columns}
                </Box>
                <Box display="flex" gap={SPACE.xs} aria-hidden>
                    {bins.map((bin, i) => (
                        <Typography key={`${bin.label}-${i}`} variant="micro" color="text.secondary" noWrap flex="1 1 0" minWidth={0} textAlign="center">
                            {bin.label}
                        </Typography>
                    ))}
                </Box>
            </Stack>
            {!perBin && (
                <span id={summaryId} className="vsui-visually-hidden">
                    {summary}
                </span>
            )}
        </Stack>
    );
}
