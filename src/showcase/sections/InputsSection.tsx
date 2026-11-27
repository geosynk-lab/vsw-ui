import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Checkbox, RadioGroup, SearchField, SearchableSelect, Select, Slider, SPACE, Switch, TextField } from "../../lib";
import type { SelectOption } from "../../lib";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

const LOTS: SelectOption[] = Array.from({ length: 40 }, (_v, i) => ({ value: `LOT-${100 + i}`, label: `LOT-${100 + i} · Pavement ${i % 4 === 0 ? "base" : "wearing course"}` }));
type Status = "open" | "progress" | "closed";
const STATUS: SelectOption<Status>[] = [
    { value: "open", label: "Open" },
    { value: "progress", label: "In progress" },
    { value: "closed", label: "Closed" },
];

function Note({ children }: { children: React.ReactNode }): React.ReactElement {
    return (
        <Typography variant="caption" className="vsui-muted">
            {children}
        </Typography>
    );
}

function TextFieldStates(): React.ReactElement {
    const [v, setV] = React.useState("");
    return (
        <Box className="vsui-grid vsui-grid-field">
            <TextField label="Default" placeholder="Lot number" value={v} onChange={setV} />
            <TextField label="Filled" value="LOT-104" />
            <TextField label="Hover" value="LOT-104" className="vsui-force-hover" />
            <TextField label="Focus" value="LOT-104" className="vsui-force-focus" />
            <TextField label="With hint" placeholder="e.g. 12.5" helperText="Metres from the start of the chainage" />
            <TextField label="Error" value="12,5" error="Use a dot for decimals" />
            <TextField label="Required" required placeholder="Title" />
            <TextField label="Disabled" value="Read only value" disabled />
            <TextField label="Small (28)" size="sm" placeholder="Dense row" />
            <TextField label="Multiline" multiline minRows={3} placeholder="Comment" />
        </Box>
    );
}

export function InputsSection(): React.ReactElement {
    const [filterCount, setFilterCount] = React.useState(2);
    const [q, setQ] = React.useState("pavement");
    const [q2, setQ2] = React.useState("");
    const [status, setStatus] = React.useState<"open" | "progress" | "closed" | "">("");
    const [lot, setLot] = React.useState<string | null>(null);
    const [lots, setLots] = React.useState<string[]>(["LOT-101", "LOT-104"]);
    const [a, setA] = React.useState(true);
    const [b, setB] = React.useState(false);
    const [sw, setSw] = React.useState(true);
    const [radio, setRadio] = React.useState<"open" | "progress" | "closed">("progress");
    const [opacity, setOpacity] = React.useState(70);
    const [range, setRange] = React.useState<[number, number]>([1200, 2400]);

    return (
        <ShowcaseSection
            id="inputs"
            title="Inputs"
            description="Label above the control, hint or error below — the same layout for every input. 32px tall (sm 28px)."
        >
            <ShowcaseGroup title="TextField · states">
                <TextFieldStates />
            </ShowcaseGroup>

            <ShowcaseGroup title="SearchField">
                <Box className="vsui-grid vsui-grid-field">
                    <SearchField value={q2} onChange={setQ2} placeholder="Search lots" />
                    <SearchField value={q} onChange={setQ} placeholder="Search lots" />
                    <SearchField value={q} onChange={setQ} placeholder="Search lots" onFilterClick={() => undefined} activeFilters={filterCount} onClearFilters={() => setFilterCount(0)} />
                    <SearchField value={q2} onChange={setQ2} placeholder="Search lots" onFilterClick={() => undefined} />
                    <SearchField value={q} onChange={setQ} placeholder="Search lots" loading />
                    <SearchField value={q2} onChange={setQ2} placeholder="Search (small)" size="sm" />
                </Box>
                <Note>Empty · with text (clear button) · with filter button and active count · loading · small. Never build a search box by hand.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="Select and SearchableSelect">
                <Box className="vsui-grid vsui-grid-field">
                    <Select label="Status" options={STATUS} value={status} onChange={setStatus} />
                    <Select<Status> label="Status (disabled)" options={STATUS} value="open" onChange={() => undefined} disabled />
                    <SearchableSelect label="Lot" options={LOTS} value={lot} onChange={setLot} placeholder="Type a lot number" />
                    <SearchableSelect label="Lots (multiple)" multiple options={LOTS} value={lots} onChange={setLots} />
                </Box>
                <Note>Select for a short fixed list; SearchableSelect for long lists and multi-select (chips).</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="Checkbox · Switch · RadioGroup">
                <Stack direction="row" spacing={SPACE.xl} useFlexGap flexWrap="wrap" alignItems="flex-start">
                    <Stack>
                        <Checkbox label="Checked" checked={a} onChange={setA} />
                        <Checkbox label="Unchecked" checked={b} onChange={setB} />
                        <Checkbox label="Indeterminate" checked={false} indeterminate onChange={() => undefined} />
                        <Checkbox label="Disabled" checked disabled onChange={() => undefined} />
                        <Checkbox label="With hint" checked={a} onChange={setA} helperText="Applies after Save" />
                    </Stack>
                    <Stack>
                        <Switch label="Show lots on map" checked={sw} onChange={setSw} />
                        <Switch label="Auto-refresh" checked={!sw} onChange={v => setSw(!v)} />
                        <Switch label="Disabled" checked disabled onChange={() => undefined} />
                    </Stack>
                    <RadioGroup label="Status" options={STATUS} value={radio} onChange={setRadio} />
                    <RadioGroup label="Status (row)" row options={STATUS} value={radio} onChange={setRadio} />
                </Stack>
                <Note>Checkbox: a choice applied later (Save / Apply). Switch: takes effect at once. RadioGroup: 2–5 options that must all be visible.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="Slider">
                <Box className="vsui-grid vsui-grid-field">
                    <Slider label="Layer opacity" value={opacity} onChange={setOpacity} min={0} max={100} format={n => `${n}%`} />
                    <Slider
                        label="Chainage"
                        value={range}
                        onChange={setRange}
                        min={0}
                        max={4000}
                        step={50}
                        format={n => `CH ${n}`}
                        marks={[{ value: 0, label: "0" }, { value: 2000, label: "2000" }, { value: 4000, label: "4000" }]}
                    />
                    <Slider label="Disabled" value={40} onChange={() => undefined} min={0} max={100} disabled />
                </Box>
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}
