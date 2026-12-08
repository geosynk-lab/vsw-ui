import { Box, Stack, Typography } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { ResponsiveLine } from "@nivo/line";
import { ResponsivePie } from "@nivo/pie";
import { ResponsiveScatterPlot } from "@nivo/scatterplot";
import * as React from "react";

import { ChartLayoutDemos } from "./ChartLayoutDemos";
import { HistogramDemos } from "./HistogramDemos";
import { IconButton, SPACE, ToggleGroup, useIsDarkTheme } from "../../lib";
import { ChartCard, ChartTooltip, CHART_STATUS, chartColors, chartContrastText, useNivoTheme } from "../../lib/charts";
import { ColorField, ColorSwatchBar } from "../../lib/color";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

const BAR = ["P-01", "P-02", "P-03", "P-04", "P-05"].map((p, i) => ({ package: p, Passed: 20 + ((i * 7) % 15), Failed: 2 + ((i * 3) % 6) }));
const LINE_SERIES = ["SP-01", "SP-02", "SP-03"];
const LINE = LINE_SERIES.map((id, s) => ({ id, data: Array.from({ length: 12 }, (_v, m) => ({ x: `M${m + 1}`, y: -(m * (1.2 + s * 0.6)) - Math.sin(m + s) * 1.5 })) }));
const LAYERS = ["Base", "Wearing", "Subgrade", "Kerb"];
const PIE = LAYERS.map((l, i) => ({ id: l, label: l, value: [18, 12, 8, 4][i] }));
const SCATTER = [{ id: "Tests", data: Array.from({ length: 60 }, (_v, i) => ({ x: 50 + ((i * 17) % 250), y: 92 + ((i * 7) % 9) + Math.sin(i) })) }];

export function ChartsSection(): React.ReactElement {
    const theme = useNivoTheme();
    const colors = chartColors(useIsDarkTheme());
    const [state, setState] = React.useState<"ready" | "loading" | "empty" | "error">("ready");
    const s = state;
    const exportBtn = <IconButton icon="download" label="Export chart" size="sm" />;
    return (
        <ShowcaseSection
            id="charts"
            title="Charts"
            description="Nivo with one theme (useNivoTheme) and one palette (CHART_COLORS, fixed order). ChartCard gives every chart the same title, legend and loading / empty / error. Import from @geosynk/vsw-ui/charts."
        >
            <ToggleGroup label="Chart state" size="sm" value={state} onChange={setState} options={[{ value: "ready", label: "Ready" }, { value: "loading", label: "Loading" }, { value: "empty", label: "Empty" }, { value: "error", label: "Error" }]} />
            <Box className="vsui-grid vsui-grid-charts">
                <ChartCard title="Tests by package" subtitle="Pass / fail, last 30 days" state={s} actions={exportBtn} legend={[{ label: "Passed", color: CHART_STATUS.good }, { label: "Failed", color: CHART_STATUS.critical }]}>
                    <ResponsiveBar
                        data={BAR}
                        keys={["Passed", "Failed"]}
                        indexBy="package"
                        theme={theme}
                        colors={[CHART_STATUS.good, CHART_STATUS.critical]}
                        margin={{ top: 8, right: 8, bottom: 28, left: 36 }}
                        padding={0.35}
                        innerPadding={2}
                        borderRadius={4}
                        enableLabel={false}
                        tooltip={({ id, value, indexValue }) => (
                            <ChartTooltip title={String(indexValue)} rows={[{ label: String(id), value: `${value} tests`, color: { status: id === "Passed" ? "good" : "critical" } }]} />
                        )}
                        axisLeft={{ tickSize: 0, tickPadding: 6 }}
                        axisBottom={{ tickSize: 0, tickPadding: 6 }}
                        enableGridY
                        role="img"
                        ariaLabel="Tests by package"
                    />
                </ChartCard>
                <ChartCard title="Settlement" subtitle="mm, by survey point" state={s} actions={exportBtn} legend={LINE_SERIES.map((l, i) => ({ label: l, color: colors[i] }))}>
                    <ResponsiveLine
                        data={LINE}
                        theme={theme}
                        colors={[...colors]}
                        margin={{ top: 8, right: 12, bottom: 28, left: 40 }}
                        yScale={{ type: "linear", min: "auto", max: "auto" }}
                        lineWidth={2}
                        pointSize={0}
                        enableSlices="x"
                        axisLeft={{ tickSize: 0, tickPadding: 6 }}
                        axisBottom={{ tickSize: 0, tickPadding: 6 }}
                        role="img"
                        ariaLabel="Settlement"
                    />
                </ChartCard>
                <ChartCard title="Lots by layer" state={s} legend={PIE.map((p, i) => ({ label: `${p.label} (${p.value})`, color: colors[i] }))}>
                    <ResponsivePie
                        data={PIE}
                        theme={theme}
                        colors={[...colors]}
                        margin={{ top: 12, right: 12, bottom: 12, left: 12 }}
                        innerRadius={0.6}
                        padAngle={1.5}
                        cornerRadius={2}
                        enableArcLinkLabels={false}
                        arcLabelsSkipAngle={20}
                        arcLabelsTextColor={d => chartContrastText(d.color)}
                        role="img"
                    />
                </ChartCard>
                <ChartCard title="Compaction vs depth" subtitle="% vs mm" state={s}>
                    <ResponsiveScatterPlot
                        data={SCATTER}
                        theme={theme}
                        colors={[colors[0]]}
                        nodeSize={8}
                        margin={{ top: 8, right: 12, bottom: 28, left: 40 }}
                        xScale={{ type: "linear", min: 0, max: "auto" }}
                        yScale={{ type: "linear", min: 85, max: 105 }}
                        axisLeft={{ tickSize: 0, tickPadding: 6 }}
                        axisBottom={{ tickSize: 0, tickPadding: 6 }}
                        role="img"
                        ariaLabel="Compaction vs depth"
                    />
                </ChartCard>
            </Box>
            <Typography variant="caption" className="vsui-muted">
                Status colours (good / critical) only for status meaning; series use CHART_COLORS in order. A single series needs no legend; 2+ always show one.
            </Typography>
            <HistogramDemos />
            <ChartLayoutDemos />
        </ShowcaseSection>
    );
}

export function ColorSection(): React.ReactElement {
    const [a, setA] = React.useState("#2a78d6ff");
    const [b, setB] = React.useState("#e3494880");
    const [c, setC] = React.useState("#ffc709");
    const [barCircle, setBarCircle] = React.useState("#eb6834cc");
    const [barSquare, setBarSquare] = React.useState("#1baf7aff");
    const [fill, setFill] = React.useState("transparent");
    const [custom, setCustom] = React.useState("#3a7d8c99");
    const [xsCircle, setXsCircle] = React.useState("#2a78d6ff");
    const [xsSquare, setXsSquare] = React.useState("#e34948ff");
    const [xsCustom, setXsCustom] = React.useState("#3a7d8c99");
    const eyeDropperSupported = typeof window !== "undefined" && "EyeDropper" in window;
    return (
        <ShowcaseSection
            id="color"
            title="Colour"
            description="ColorField (swatch + hex + alpha %) and ColorSwatchBar (inline GIS annotation palette + custom alpha picker). Import from @geosynk/vsw-ui/color."
        >
            <ShowcaseGroup title="ColorField (with alpha by default)">
                <Stack direction="row" spacing={SPACE.xl} useFlexGap flexWrap="wrap" alignItems="flex-start">
                    <ColorField label="Lot colour" value={a} onChange={setA} helperText="Alpha enabled by default (#rrggbbaa)" />
                    <ColorField label="Markup fill (50%)" value={b} onChange={setB} alpha helperText="#rrggbbaa" />
                    <ColorField label="Opaque brand presets" value={c} onChange={setC} alpha={false} presets={["#ffc709", "#ff721b", "#000000", "#ffffff"]} recent={false} />
                    <ColorField label="Disabled" value="#808080ff" onChange={() => undefined} disabled />
                    <ColorField label="Error" value={a} onChange={setA} error="Pick a darker colour for contrast" />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="ColorSwatchBar (GIS annotation style)">
                <Stack direction="row" spacing={SPACE.xl} useFlexGap flexWrap="wrap" alignItems="flex-start">
                    <ColorSwatchBar label="Stroke colour (circles + custom alpha)" value={barCircle} onChange={setBarCircle} variant="circle" />
                    <ColorSwatchBar label="Fill colour (squares + custom alpha)" value={barSquare} onChange={setBarSquare} variant="square" />
                    <ColorSwatchBar
                        label="Fill (None + named colours)"
                        value={fill}
                        onChange={setFill}
                        allowNone
                        colors={[
                            { name: "Safety orange", value: "#eb6834" },
                            { name: "Survey blue", value: "#2a78d6" },
                            { name: "Grass green", value: "#1baf7a" },
                        ]}
                        size="sm"
                    />
                    <ColorSwatchBar label="Custom shown as a swatch" value={custom} onChange={setCustom} trigger="swatch" size="sm" />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="ColorSwatchBar · size xs (14px look, 20px touch target)">
                <Stack direction="row" spacing={SPACE.xl} useFlexGap flexWrap="wrap" alignItems="flex-start">
                    <ColorSwatchBar label="xs circles" value={xsCircle} onChange={setXsCircle} variant="circle" size="xs" allowNone />
                    <ColorSwatchBar label="xs squares" value={xsSquare} onChange={setXsSquare} variant="square" size="xs" allowNone />
                    <ColorSwatchBar label="xs custom as a swatch" value={xsCustom} onChange={setXsCustom} trigger="swatch" size="xs" />
                    <ColorSwatchBar label="sm for comparison" value={xsCircle} onChange={setXsCircle} size="sm" />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="Eyedropper in the picker">
                <Stack spacing={SPACE.sm}>
                    <Typography variant="body2" color="text.secondary">
                        {eyeDropperSupported ? "This browser has the EyeDropper API: open a picker to see the eyedropper button." : "This browser has no EyeDropper API (Firefox, Safari), so the button is not shown."}
                    </Typography>
                    <Stack direction="row" spacing={SPACE.xl} useFlexGap flexWrap="wrap" alignItems="flex-start">
                        <ColorField label="Colour field" value={a} onChange={setA} />
                        <ColorSwatchBar label="Swatch bar" value={barCircle} onChange={setBarCircle} />
                        <ColorSwatchBar label="eyeDropper={false}" value={barSquare} onChange={setBarSquare} variant="square" eyeDropper={false} />
                    </Stack>
                </Stack>
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}
