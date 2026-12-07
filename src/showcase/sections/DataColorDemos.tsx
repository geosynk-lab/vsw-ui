import { Stack, Typography } from "@mui/material";
import * as React from "react";

import { ch } from "./chainageSample";
import { DataTable, IconButton, ItemCard, KeyValueList, Legend, LoadingScreen, ProgressBar, RichTooltip, SPACE, Slider, StatusBadge } from "../../lib";
import type { Column, DataColor, LegendItem } from "../../lib";
import { ChartTooltip } from "../../lib/charts";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";

const SERIES: LegendItem[] = [
    { id: "iri", label: "IRI", color: { series: 0 }, variant: "line", ariaLabel: "Show or hide IRI", tooltip: "International roughness index, m/km" },
    { id: "rut", label: "Rut depth", color: { series: 1 }, variant: "line" },
    { id: "limit", label: "Limit", color: { status: "critical" }, line: "dashed", tooltip: "Specification limit" },
];

const LOT_STRIP = Array.from({ length: 24 }, (_v, i) => (i % 7 === 3 ? { color: { status: "critical" as const } } : i % 9 === 5 ? { color: { tone: "neutral" as const }, fill: "hatched" as const } : { color: { status: "good" as const } }));

interface PassRow {
    lot: string;
    wc: number;
    ac: number;
    bc: number;
}
const PASS_ROWS: PassRow[] = [
    { lot: "Lot 101", wc: 100, ac: 96, bc: 100 },
    { lot: "Lot 102", wc: 88, ac: 72, bc: 94 },
    { lot: "Lot 103", wc: 61, ac: 45, bc: 80 },
];
const rate = (n: number): DataColor => (n >= 90 ? { status: "good" } : n >= 70 ? { status: "warning" } : { status: "critical" });
const PASS_COLUMNS: Column<PassRow>[] = [
    { key: "lot", header: "Lot", rowHeader: true },
    ...(["wc", "ac", "bc"] as const).map(k => ({ key: k, header: k.toUpperCase(), align: "right" as const, render: (r: PassRow) => `${r[k]}%`, cellColor: (r: PassRow) => rate(r[k]) })),
];

/** StatusBadge, Legend, ProgressBar, LoadingScreen, Slider, IconButton, ItemCard and tooltip extensions from 0.15.0. */
export function DataColorDemos(): React.ReactElement {
    const [off, setOff] = React.useState<string[]>(["rut"]);
    const [window, setWindow] = React.useState<[number, number]>([400, 1600]);
    const [dockOpen, setDockOpen] = React.useState(true);
    const [picked, setPicked] = React.useState<string>("none");
    const [progress, setProgress] = React.useState(80);

    return (
        <>
            <ShowcaseGroup title="StatusBadge color (DataColor) · fill">
                <Stack direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap" alignItems="center">
                    <StatusBadge label="AC14" color={{ palette: "layer", key: "AC" }} fill="solid" />
                    <StatusBadge label="Pass" color={{ status: "good" }} />
                    <StatusBadge label="Gap" color={{ tone: "neutral" }} fill="hatched" />
                    <StatusBadge label="Level error" color={{ status: "serious" }} fill="dashed" />
                    <StatusBadge label="Not commenced" color={{ palette: "layer", key: "WC" }} fill="empty" />
                    <StatusBadge label="Series 3" color={{ series: 2 }} solid />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="Legend · toggle, off state, dashed line, tooltip">
                <Legend items={SERIES.map(s => ({ ...s, off: off.includes(s.id ?? "") }))} onToggle={item => setOff(o => (o.includes(item.id ?? "") ? o.filter(x => x !== item.id) : [...o, item.id ?? ""]))} />
            </ShowcaseGroup>
            <ShowcaseGroup title="DataTable rowHeader · cellColor (heat map)">
                <DataTable label="Pass rate by lot and layer" size="sm" columns={PASS_COLUMNS} rows={PASS_ROWS} rowKey={r => r.lot} className="vsui-narrow" />
            </ShowcaseGroup>
            <ShowcaseGroup title="DataTable cellGap · columnLines (heat map as tiles)">
                <DataTable label="Pass rate by lot and layer, tiles" size="sm" columns={PASS_COLUMNS} rows={PASS_ROWS} rowKey={r => r.lot} cellGap columnLines className="vsui-narrow" />
            </ShowcaseGroup>
            <ShowcaseGroup title="ProgressBar segments (stacked)">
                <Stack spacing={SPACE.md} className="vsui-narrow">
                    <ProgressBar
                        label="Lot conformance"
                        detail="57 of 60 tested"
                        total={60}
                        segments={[
                            { count: 42, color: { status: "good" }, label: "Pass" },
                            { count: 9, color: { status: "critical" }, label: "Fail" },
                            { count: 6, color: { tone: "neutral" }, label: "Missing" },
                        ]}
                    />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="Slider reversed · ariaLabel · valueText">
                <Stack spacing={SPACE.md} className="vsui-narrow">
                    <Slider label="Chainage window" ariaLabel="Chainage window, reversed" reversed value={window} onChange={setWindow} min={0} max={2400} step={50} format={ch} valueText={n => `chainage ${n} metres`} />
                    <Slider label="Chainage window" valueDisplay="ends" reversed value={window} onChange={setWindow} min={0} max={2400} step={50} format={ch} />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="IconButton expanded · tooltip text and placement · RichTooltip · ChartTooltip">
                <Stack direction="row" spacing={SPACE.md} alignItems="flex-start" useFlexGap flexWrap="wrap">
                    <IconButton icon={dockOpen ? "collapse" : "expand"} label={dockOpen ? "Collapse chart dock" : "Expand chart dock"} expanded={dockOpen} onClick={() => setDockOpen(!dockOpen)} />
                    <IconButton icon="zoomTo" label="Zoom to" tooltip="Zoom to the selected lots on the map" tooltipPlacement="right" />
                    <RichTooltip title="Lot 103" content="Compaction failed at CH 1020. 2 retests booked.">
                        <IconButton icon="info" label="Lot 103 details" tooltip={false} />
                    </RichTooltip>
                    <ChartTooltip
                        title={ch(1450)}
                        rows={[
                            { label: "IRI", value: "2.4 m/km", color: { series: 0 } },
                            { label: "Rut depth", value: "6 mm", color: { series: 1 } },
                            { label: "Status", value: "Fail", color: { status: "critical" } },
                        ]}
                    />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="ItemCard body · onClick(event)">
                <Stack spacing={SPACE.sm} className="vsui-narrow">
                    <ItemCard
                        code="LOT-103"
                        title="Asphalt base"
                        status={{ label: "Failed", tone: "error" }}
                        selected={picked !== "none"}
                        onClick={e => setPicked(e.ctrlKey || e.metaKey ? "added with Ctrl / Cmd" : e.shiftKey ? "range with Shift" : "single")}
                        body={<KeyValueList size="sm" items={[{ label: "Chainage", value: "CH 900–1150" }, { label: "Tests", value: "4 (1 fail)" }]} />}
                    />
                    <Typography variant="caption" color="text.secondary">
                        Last click: {picked}
                    </Typography>
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="LoadingScreen segments · progress">
                <Stack spacing={SPACE.sm} className="vsui-narrow-wide">
                    <Slider label="Download progress" value={progress} onChange={setProgress} min={0} max={100} format={n => `${n}%`} />
                    <LoadingScreen
                        title="Downloading lots"
                        steps={[
                            { id: "lots", label: "Lots", status: "received" },
                            { id: "tests", label: "Test results", status: "received" },
                        ]}
                        progress={progress}
                        segments={LOT_STRIP}
                        stripStartLabel={ch(0)}
                        stripEndLabel={ch(2400)}
                    />
                </Stack>
                <Note>One strip segment per lot in its pass / fail colour; `progress` drives the figure while batches download after every source has answered.</Note>
            </ShowcaseGroup>
        </>
    );
}
