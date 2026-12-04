import { Box, GlobalStyles, Stack, Typography } from "@mui/material";
import type { Breakpoint } from "@mui/material/styles";
import type * as React from "react";

import { EmptyState, ErrorState, LoadingState } from "../components/feedback";
import { useIsDarkTheme } from "../theme/useIsDarkTheme";
import { SPACE, resolveDataColor, type DataColor } from "../tokens";
import { chartClassRules } from "./charts.theme";

export interface LegendItem {
    label: string;
    /** A DataColor (`{ series: 0 }`, `{ status: "good" }`, `{ palette, key }`), or a CSS colour / hex as before. */
    color: string | DataColor;
}

export interface ChartCardProps {
    title: string;
    subtitle?: string;
    /** IconButtons at the top right (export, full screen). */
    actions?: React.ReactNode;
    /** Series shown under the title. Required for 2+ series (colour is never the only cue). */
    legend?: LegendItem[];
    /** Where the legend sits under the title: start (default) or center. */
    legendAlign?: "start" | "center";
    /** Show the legend for a single series too (it names what the colour means: "Pass rate"). Default: 2+ only. */
    showSingleLegend?: boolean;
    /**
     * With `aside`: plot (default) puts the title over the plot column only, beside the side panel; full spans the
     * title over the whole card, so the side panel sits under it next to the plot.
     */
    header?: "plot" | "full";
    /** A side panel to the right of the plot (key figures, a breakdown list). */
    aside?: React.ReactNode;
    /** Width of `aside` in px. Default 240. */
    asideWidth?: number;
    /**
     * Below this breakpoint the side panel stacks under the plot at full width (a narrow dock on a tablet); from it up
     * it sits beside the plot. Best with `header="full"`. Default: always beside. It follows the viewport width (MUI
     * breakpoints are media queries), not the card's own width: a narrow card on a wide screen keeps its aside beside.
     */
    asideStackBelow?: Breakpoint;
    /** Content under the plot and the side panel, full width (a note, a data source line, a Slider over the axis). */
    footer?: React.ReactNode;
    /** Plot height in px. Default 240. */
    height?: number;
    state?: "ready" | "loading" | "empty" | "error";
    emptyTitle?: string;
    onRetry?: () => void;
    /** A Nivo Responsive* chart using useNivoTheme(). */
    children: React.ReactNode;
    className?: string;
}

/** The frame for every chart: title, legend, plot area, optional side panel, and loading / empty / error. */
export function ChartCard({
    title,
    subtitle,
    actions,
    legend,
    legendAlign = "start",
    showSingleLegend = false,
    header = "plot",
    aside,
    asideWidth = 240,
    asideStackBelow,
    footer,
    height = 240,
    state = "ready",
    emptyTitle = "No data for this selection",
    onRetry,
    children,
    className,
}: ChartCardProps): React.ReactElement {
    const isDark = useIsDarkTheme();
    const heading = (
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
    );
    const showLegend = legend && legend.length > (showSingleLegend ? 0 : 1);
    const plot = (
        <Stack spacing={SPACE.sm} flex={1} minWidth={0}>
            {showLegend && (
                <Stack
                    direction="row"
                    spacing={SPACE.md}
                    useFlexGap
                    flexWrap="wrap"
                    justifyContent={legendAlign === "center" ? "center" : "flex-start"}
                    component="ul"
                    className="vsui-chart-legend"
                    aria-label="Legend"
                >
                    {legend.map(l => (
                        <Stack key={l.label} component="li" direction="row" spacing={SPACE.xs} alignItems="center">
                            <span
                                className="vsui-legend-key"
                                style={{ "--vsui-key": typeof l.color === "string" ? l.color : resolveDataColor(l.color, isDark).cssFill } as React.CSSProperties}
                                aria-hidden
                            />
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
    // asideStackBelow: column under the breakpoint, row from it; the side panel takes the full width when stacked.
    const at = <T,>(below: T, from: T): T | Partial<Record<Breakpoint, T>> => (asideStackBelow ? { xs: below, [asideStackBelow]: from } : from);
    const side = aside !== undefined && aside !== null && aside !== false && (
        <Box flex="none" width={at<number | string>("100%", asideWidth)} maxWidth={at("100%", "40%")} minWidth={0} className="vsui-chart-aside">
            {aside}
        </Box>
    );
    // No side panel: the title is always over the plot, as before.
    const fullHeader = header === "full" || !side;
    return (
        <Stack
            spacing={SPACE.sm}
            padding={SPACE.md}
            className={["vsui-chart-card", className].filter(Boolean).join(" ")}
            data-header={side ? header : undefined}
            data-aside-stack={side && asideStackBelow ? asideStackBelow : undefined}
        >
            <GlobalStyles styles={chartClassRules} />
            {fullHeader && heading}
            {side ? (
                <Stack direction={at<"column" | "row">("column", "row")} spacing={SPACE.md} alignItems="stretch" minWidth={0}>
                    {fullHeader ? (
                        plot
                    ) : (
                        <Stack spacing={SPACE.sm} flex={1} minWidth={0}>
                            {heading}
                            {plot}
                        </Stack>
                    )}
                    {side}
                </Stack>
            ) : (
                plot
            )}
            {footer !== undefined && footer !== null && footer !== false && <Box minWidth={0} className="vsui-chart-footer">{footer}</Box>}
        </Stack>
    );
}
