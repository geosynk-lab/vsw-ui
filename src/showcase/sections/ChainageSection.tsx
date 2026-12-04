import { Box, Stack } from "@mui/material";
import * as React from "react";

import { DataColorDemos } from "./DataColorDemos";
import { BOUNDARIES, CONFORMANCE, LABEL_WIDTH, LAYER_ROWS, TICKS, ch } from "./chainageSample";
import { ChainageMarker, ChainageRow, ChainageRuler, ChainageTrack, Legend, SPACE, Switch } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note, ShowcaseSection } from "../parts/ShowcaseSection";

const MIN = 0;
const MAX = 2400;

export function ChainageSection(): React.ReactElement {
    const [active, setActive] = React.useState<string | undefined>("c3");
    const [open, setOpen] = React.useState(true);
    const [reversed, setReversed] = React.useState(false);
    const scale = { min: MIN, max: MAX, reversed };

    return (
        <ShowcaseSection
            id="chainage"
            title="Chainage & data colours"
            description="Ranges along a road: layer tracks in a registered palette, conformance in chart status colours, gaps hatched, errors dashed, not-commenced empty. Rows, ruler and markers share one label width so they line up."
        >
            <ShowcaseGroup title="ChainageRow · ChainageTrack · ChainageRuler · ChainageMarker">
                <Switch label="Reversed (CH 2400 on the left)" checked={reversed} onChange={setReversed} />
                <Box position="relative" paddingTop={SPACE.lg}>
                    <ChainageRuler {...scale} ticks={TICKS} format={ch} labelWidth={LABEL_WIDTH} label="Chainage" tickPlacement="above" />
                    <ChainageRow title="Pavement layers" subtitle="4 layers" variant="group" labelWidth={LABEL_WIDTH} open={open} onToggle={setOpen} tooltip="Layers as built, from the survey of 3 Dec">
                        {LAYER_ROWS.map(row => (
                            <ChainageRow key={row.title} title={row.title} subtitle={row.subtitle} variant="subgroup" labelWidth={LABEL_WIDTH}>
                                <ChainageTrack {...scale} segments={row.segments} boundaries={BOUNDARIES} ariaLabel={`${row.title}, CH 0 to 2400`} />
                            </ChainageRow>
                        ))}
                    </ChainageRow>
                    <ChainageRow title="Conformance" subtitle="By lot" labelWidth={LABEL_WIDTH}>
                        <ChainageTrack
                            {...scale}
                            size="lg"
                            segments={CONFORMANCE}
                            boundaries={BOUNDARIES}
                            activeId={active}
                            onSegmentClick={seg => setActive(seg.id)}
                            ariaLabel="Conformance by lot, CH 0 to 2400"
                        />
                    </ChainageRow>
                    <ChainageRow title="Work status" subtitle="height 12px" labelWidth={LABEL_WIDTH} tooltip="Not commenced, in progress and complete, by lot">
                        <ChainageTrack {...scale} height={12} segments={CONFORMANCE.map(({ tooltip: _tooltip, ...s }) => s)} ariaLabel="Work status, CH 0 to 2400" />
                    </ChainageRow>
                    <ChainageRow title="Inspections (titleAlign track)" variant="group" titleAlign="track" labelWidth={LABEL_WIDTH} />
                    <ChainageRow title="Northbound (titleAlign center)" variant="group" titleAlign="center" labelWidth={LABEL_WIDTH} />
                    <ChainageRuler {...scale} ticks={TICKS} format={ch} labelWidth={LABEL_WIDTH} startLabel="Start" endLabel="End" />
                    <ChainageMarker {...scale} labelWidth={LABEL_WIDTH} at={1150} variant="boundary" badge={{ label: "Lot 103", color: { status: "critical" } }} tooltip="Lot 103 ends at CH 1150" bottomOffset={40} />
                    <ChainageMarker {...scale} labelWidth={LABEL_WIDTH} at={1720} variant="cursor" label="CH 1720" bottomOffset={40} />
                </Box>
                <Legend
                    items={[
                        { label: "Pass", color: { status: "good" }, variant: "swatch" },
                        { label: "Fail", color: { status: "critical" }, variant: "swatch" },
                        { label: "Gap", color: { tone: "neutral" }, variant: "swatch", fill: "hatched" },
                        { label: "Error", color: { status: "serious" }, variant: "swatch", fill: "dashed" },
                        { label: "Not commenced", color: { palette: "layer", key: "WC" }, variant: "swatch", fill: "empty" },
                    ]}
                />
                <Note>Click a conformance segment (or Tab to it and press Enter) to select it. Labels drop out where a segment is too narrow; the screen reader name stays. The top ruler has tickPlacement above and a label; row titles with a tooltip take focus.</Note>
            </ShowcaseGroup>
            <Stack spacing={SPACE.lg}>
                <DataColorDemos />
            </Stack>
        </ShowcaseSection>
    );
}
