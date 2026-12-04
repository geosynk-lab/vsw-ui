import { Box, Stack, Typography } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import type * as React from "react";

import { SPACE, StatusBadge, type DataColor, useIsDarkTheme } from "../../lib";
import { BarHistogram, ChartCard, dataColorAccessor, useNivoTheme } from "../../lib/charts";
import type { HistogramBin } from "../../lib/charts";
import { ShowcaseGroup } from "../parts/ShowcaseSection";

const PASS: DataColor = { status: "good" };
const WARN: DataColor = { status: "warning" };
const FAIL: DataColor = { status: "critical" };

const BINS: HistogramBin[] = [-25, -15, -5, 5, 15, 25].map(mid => {
    const n = Math.round(60 * Math.exp(-(mid * mid) / 300));
    const fail = Math.abs(mid) > 20 ? n : 0;
    const warn = Math.abs(mid) > 10 && !fail ? Math.round(n * 0.6) : 0;
    return {
        label: `${mid > 0 ? "+" : ""}${mid}`,
        segments: [
            { value: n - fail - warn, color: PASS, label: "Pass" },
            { value: warn, color: WARN, label: "Near limit" },
            { value: fail, color: FAIL, label: "Fail", fill: "hatched" as const },
        ],
        tooltip: `ΔZ ${mid - 5} to ${mid + 5} mm: ${n} points`,
    };
});

const BY_STATUS = [
    { layer: "Base", value: 31 },
    { layer: "Wearing", value: 12 },
    { layer: "Subgrade", value: 5 },
];
const LAYER_COLOR: Record<string, DataColor> = { Base: PASS, Wearing: WARN, Subgrade: FAIL };

/** BarHistogram, ChartCard legend / aside / header options, and Nivo colours from DataColors. */
export function HistogramDemos(): React.ReactElement {
    const theme = useNivoTheme();
    const isDark = useIsDarkTheme();
    const legend = [
        { label: "Pass", color: PASS, variant: "swatch" as const },
        { label: "Near limit", color: WARN, variant: "swatch" as const },
        { label: "Fail", color: FAIL, variant: "swatch" as const, fill: "hatched" as const },
    ];
    return (
        <ShowcaseGroup title="BarHistogram · ChartCard aside (header full) · dataColorAccessor">
            <Box className="vsui-grid vsui-grid-charts">
                <ChartCard title="Elevation deviation" subtitle="ΔZ mm, all lots" height={180} legend={legend.map(l => ({ label: l.label, color: l.color }))} legendAlign="center">
                    <BarHistogram bins={BINS} height={150} ariaLabel="Elevation deviation distribution, ΔZ mm" />
                </ChartCard>
                <ChartCard
                    title="Lots by result"
                    subtitle="header full: the title spans the side panel"
                    header="full"
                    height={160}
                    legend={[{ label: "Lots", color: { series: 0 } }]}
                    showSingleLegend
                    asideWidth={140}
                    aside={
                        <Stack spacing={SPACE.sm}>
                            <Typography variant="captionStrong">48 lots</Typography>
                            <StatusBadge label="Fail" value="5" tone="error" />
                        </Stack>
                    }
                >
                    <ResponsiveBar
                        data={BY_STATUS}
                        keys={["value"]}
                        indexBy="layer"
                        theme={theme}
                        colors={dataColorAccessor<{ indexValue: string | number }>(isDark, d => LAYER_COLOR[String(d.indexValue)])}
                        margin={{ top: 8, right: 8, bottom: 28, left: 32 }}
                        padding={0.35}
                        enableLabel={false}
                        axisLeft={{ tickSize: 0, tickPadding: 6 }}
                        axisBottom={{ tickSize: 0, tickPadding: 6 }}
                        role="img"
                        ariaLabel="Lots by result"
                    />
                </ChartCard>
            </Box>
            <BarHistogram bins={BINS.map(({ tooltip: _t, ...b }) => b)} height={80} ariaLabel="Compact histogram" legend={legend} />
        </ShowcaseGroup>
    );
}
