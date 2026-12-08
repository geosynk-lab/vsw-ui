import { Stack, Typography } from "@mui/material";
import * as React from "react";

import { LOT_ROWS } from "./sampleData";
import { IconButton, ListRow, Section, Select, Slider, SPACE, TextField, ToggleGroup } from "../../lib";
import { ColorSwatchBar } from "../../lib/color";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";

const TEXT = [{ name: "White", value: "#ffffff" }, "#c62828", "#0079c1", "#2e7d32", "#e65100", "#212121"];

/** Collapsible sections in a settings form (indented body) and in a list (flush body). */
export function SectionDemo(): React.ReactElement {
    const [opacity, setOpacity] = React.useState(100);
    const [placement, setPlacement] = React.useState<"along" | "above" | "below">("along");
    const [review, setReview] = React.useState("");
    const [colour, setColour] = React.useState("#212121");
    const [leadersOn, setLeadersOn] = React.useState(false);
    return (
        <ShowcaseGroup title="Section (collapsible)">
            <Stack direction="row" spacing={SPACE.lg} useFlexGap flexWrap="wrap" alignItems="flex-start">
                <Stack className="vsui-panel-frame vsui-panel-frame-short" width={360} padding={SPACE.md} spacing={SPACE.sm}>
                    <TextField label="Label" value="Traffic Barrier" onChange={() => undefined} size="sm" />
                    <Slider label="Opacity" value={opacity} onChange={setOpacity} min={0} max={100} format={n => `${n}%`} />
                    <Section title="Measurement" defaultOpen={false}>
                        <Typography variant="body2">Length 128.4 m</Typography>
                    </Section>
                    <Section title="Review" defaultOpen>
                        <Select label="Status" value={review} onChange={setReview} placeholder="No review" options={[{ value: "open", label: "Open" }, { value: "done", label: "Resolved" }]} size="sm" />
                    </Section>
                    <Section
                        title="Leaders"
                        disabled={!leadersOn}
                        disabledHint="Turn on with the eye to edit"
                        defaultOpen
                        action={<IconButton icon={leadersOn ? "show" : "hide"} label={leadersOn ? "Turn leaders off" : "Turn leaders on"} size="sm" onClick={() => setLeadersOn(v => !v)} />}
                    >
                        <Typography variant="body2">Leader line settings</Typography>
                    </Section>
                    <Section title="Label style & placement" defaultOpen>
                        <Stack spacing={SPACE.sm}>
                            <ToggleGroup label="Placement" value={placement} onChange={setPlacement} options={[{ value: "along", label: "Along" }, { value: "above", label: "Above" }, { value: "below", label: "Below" }]} />
                            <ColorSwatchBar label="Text colour" value={colour} onChange={setColour} colors={TEXT} allowNone />
                        </Stack>
                    </Section>
                </Stack>
                <Stack className="vsui-panel-frame vsui-panel-frame-short" width={320} padding={SPACE.sm}>
                    <Section title="Open lots" count={2} defaultOpen flush action={<IconButton icon="add" label="Add lot" size="sm" />}>
                        {LOT_ROWS.filter(r => r.status === "Open").map(r => (
                            <ListRow key={r.id} title={r.id} meta={r.title} size="sm" onClick={() => undefined} />
                        ))}
                    </Section>
                    <Section title="Closed lots" count={1} defaultOpen={false} flush>
                        <ListRow title="LOT-122" meta="Kerb and channel" size="sm" onClick={() => undefined} />
                    </Section>
                    <Section title="Not collapsible">
                        <Typography variant="body2">A plain titled group.</Typography>
                    </Section>
                </Stack>
            </Stack>
            <Note>A collapsible section has a line above it and its body is indented under the title, so the fields read as part of it. Use flush for lists that should keep the full width.</Note>
        </ShowcaseGroup>
    );
}
