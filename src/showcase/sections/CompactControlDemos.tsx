import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { DataTable, Icon, Legend, ListRow, SPACE, Section, Slider, StatusBadge, ToggleGroup } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";

const RESULTS = [
    { id: "1", lot: "LOT-101", layer: "AC", pass: true },
    { id: "2", lot: "LOT-102", layer: "DGB", pass: false },
];

/** Dense-panel pieces: separate toggles, inline sliders, clickable / two-part badges, status icons, xs rows. */
export function CompactControlDemos(): React.ReactElement {
    const [height, setHeight] = React.useState<"s" | "m" | "l">("m");
    const [opacity, setOpacity] = React.useState(70);
    const [width, setWidth] = React.useState(2);
    const [row, setRow] = React.useState("AC");
    const [opened, setOpened] = React.useState(0);
    return (
        <>
            <ShowcaseGroup title='ToggleGroup variant="separate" · option ariaLabel separate from tooltip'>
                <Box maxWidth={320}>
                    <ToggleGroup
                        label="Dock height"
                        variant="separate"
                        size="sm"
                        value={height}
                        onChange={setHeight}
                        options={(["s", "m", "l"] as const).map(v => ({ value: v, label: v.toUpperCase(), ariaLabel: `${{ s: "Small", m: "Medium", l: "Large" }[v]} dock height`, tooltip: `${{ s: 240, m: 320, l: 420 }[v]} px` }))}
                    />
                </Box>
            </ShowcaseGroup>
            <ShowcaseGroup title='Slider valueDisplay="inline" · "none"'>
                <Stack spacing={SPACE.sm} maxWidth={360}>
                    <Slider label="Opacity" value={opacity} onChange={setOpacity} min={0} max={100} valueDisplay="inline" labelWidth={72} format={n => `${n}%`} />
                    <Slider label="Line width" value={width} onChange={setWidth} min={1} max={8} valueDisplay="inline" labelWidth={72} format={n => `${n} px`} />
                    <Slider label="Smoothing" value={width} onChange={setWidth} min={1} max={8} valueDisplay="none" />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="StatusBadge value (label | value) · onClick · Icon tone / color · captionStrong">
                <Stack direction="row" spacing={SPACE.sm} alignItems="center" useFlexGap flexWrap="wrap">
                    <StatusBadge label="IRI" value="2.4" />
                    <StatusBadge label="Fail" value="12" tone="error" onClick={() => setOpened(n => n + 1)} ariaLabel="Fail 12, show failed lots" />
                    <StatusBadge label="Lot 7" color={{ status: "good" }} fill="solid" size="sm" onClick={() => undefined} />
                    <Icon name="check" tone="success" title="Pass" />
                    <Icon name="close" color={{ status: "critical" }} title="Fail" />
                    <Icon name="warning" tone="warning" />
                    <Typography variant="captionStrong">Caption strong</Typography>
                    <Typography variant="caption" color="text.secondary">
                        caption · failed lots opened {opened}×
                    </Typography>
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title='ListRow size="xs" (28px) · Section icon · Legend columns / grow · DataTable align center'>
                <Box className="vsui-grid vsui-grid-cards">
                    <Section title="Layers" icon="layers" count={3}>
                        {["AC", "DGB", "SG"].map(code => (
                            <ListRow key={code} title={`Layer ${code}`} size="xs" icon="layers" selected={row === code} onClick={() => setRow(code)} />
                        ))}
                    </Section>
                    <Stack spacing={SPACE.md}>
                        <Legend ariaLabel="Result legend" columns={2} items={[{ label: "Pass", color: { status: "good" } }, { label: "Fail", color: { status: "critical" } }, { label: "Warning", color: { status: "warning" } }, { label: "Gap", color: { tone: "neutral" }, fill: "hatched", variant: "swatch" }]} />
                        <Legend grow items={[{ label: "Pass", color: { status: "good" }, variant: "swatch" }, { label: "Fail", color: { status: "critical" }, variant: "swatch" }]} />
                        <DataTable
                            label="Results"
                            size="sm"
                            rows={RESULTS}
                            rowKey={r => r.id}
                            columns={[
                                { key: "lot", header: "Lot", rowHeader: true },
                                { key: "layer", header: "Layer", align: "center" },
                                { key: "pass", header: "Result", align: "center", render: r => <Icon name={r.pass ? "check" : "close"} tone={r.pass ? "success" : "error"} title={r.pass ? "Pass" : "Fail"} /> },
                            ]}
                        />
                    </Stack>
                </Box>
                <Note>Icon tone uses the panel-readable status colours; color takes any DataColor. Without either, icons draw in currentColor.</Note>
            </ShowcaseGroup>
        </>
    );
}
