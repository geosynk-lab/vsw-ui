import { GlobalStyles, Stack, Typography } from "@mui/material";
import type * as React from "react";

import { EmptyState, ErrorState, LoadingState } from "../components/feedback";
import { SPACE } from "../tokens";
import { chartClassRules } from "./charts.theme";

export interface LegendItem {
    label: string;
    color: string;
}

export interface ChartCardProps {
    title: string;
    subtitle?: string;
    /** IconButtons at the top right (export, full screen). */
    actions?: React.ReactNode;
    /** Series shown under the title. Required for 2+ series (colour is never the only cue). */
    legend?: LegendItem[];
    /** Plot height in px. Default 240. */
    height?: number;
    state?: "ready" | "loading" | "empty" | "error";
    emptyTitle?: string;
    onRetry?: () => void;
    /** A Nivo Responsive* chart using useNivoTheme(). */
    children: React.ReactNode;
    className?: string;
}

/** The frame for every chart: title, legend, plot area, and loading / empty / error. */
export function ChartCard({ title, subtitle, actions, legend, height = 240, state = "ready", emptyTitle = "No data for this selection", onRetry, children, className }: ChartCardProps): React.ReactElement {
    return (
        <Stack spacing={SPACE.sm} padding={SPACE.md} className={["vsui-chart-card", className].filter(Boolean).join(" ")}>
            <GlobalStyles styles={chartClassRules} />
            <Stack direction="row" alignItems="flex-start" spacing={SPACE.sm}>
                <Stack flex={1} minWidth={0}>
                    <Typography variant="subtitle2" component="h3">
                        {title}
                    </Typography>
                    {subtitle && (
                        <Typography variant="caption" className="vsui-chart-subtitle">
                            {subtitle}
                        </Typography>
                    )}
                </Stack>
                {actions}
            </Stack>
            {legend && legend.length > 1 && (
                <Stack direction="row" spacing={SPACE.md} useFlexGap flexWrap="wrap" component="ul" className="vsui-chart-legend" aria-label="Legend">
                    {legend.map(l => (
                        <Stack key={l.label} component="li" direction="row" spacing={SPACE.xs} alignItems="center">
                            <span className="vsui-legend-key" style={{ "--vsui-key": l.color } as React.CSSProperties} aria-hidden />
                            <Typography variant="caption">{l.label}</Typography>
                        </Stack>
                    ))}
                </Stack>
            )}
            <div className="vsui-chart-plot" style={{ height }}>
                {state === "loading" ? (
                    <LoadingState label={`Loading ${title.toLowerCase()}…`} />
                ) : state === "empty" ? (
                    <EmptyState title={emptyTitle} />
                ) : state === "error" ? (
                    <ErrorState description={`${title} could not load.`} onRetry={onRetry} />
                ) : (
                    children
                )}
            </div>
        </Stack>
    );
}
