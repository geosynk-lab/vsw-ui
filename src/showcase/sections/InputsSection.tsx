import { Box, Stack } from "@mui/material";
import * as React from "react";

import { PickerDemo } from "./PickerDemo";
import { Checkbox, DateField, DateRangeField, DateTimeField, FileField, NumberField, RadioGroup, SearchField, SearchableSelect, Select, Slider, SPACE, Switch, TextField } from "../../lib";
import type { DateRangeValue, SelectOption } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note, ShowcaseSection } from "../parts/ShowcaseSection";

const LOTS: SelectOption[] = Array.from({ length: 40 }, (_v, i) => ({ value: `LOT-${100 + i}`, label: `LOT-${100 + i} · Pavement ${i % 4 === 0 ? "base" : "wearing course"}` }));
type Status = "open" | "progress" | "closed";
const STATUS: SelectOption<Status>[] = [
    { value: "open", label: "Open" },
    { value: "progress", label: "In progress" },
    { value: "closed", label: "Closed" },
];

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
    const [lots, setLots] = React.useState<string[]>(["LOT-101", "LOT-104", "LOT-108", "LOT-112"]);
    const [a, setA] = React.useState(true);
    const [b, setB] = React.useState(false);
    const [sw, setSw] = React.useState(true);
    const [radio, setRadio] = React.useState<"open" | "progress" | "closed">("progress");
    const [opacity, setOpacity] = React.useState(70);
    const [range, setRange] = React.useState<[number, number]>([1200, 2400]);
    const [fromDate, setFromDate] = React.useState("2026-11-01");
    const [toDate, setToDate] = React.useState("2026-11-27");
    const [inspectionAt, setInspectionAt] = React.useState("2026-11-27T09:30");
    const [dateRange, setDateRange] = React.useState<DateRangeValue>({ from: "2026-11-01", to: "2026-11-27" });
    const [buffer, setBuffer] = React.useState(25);
    const [dpi, setDpi] = React.useState(300);
    const [files, setFiles] = React.useState<File[]>([]);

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
                    <Select ariaLabel="Status" options={STATUS} value={status} onChange={setStatus} size="sm" />
                    <SearchableSelect label="Lot" options={LOTS} value={lot} onChange={setLot} placeholder="Type a lot number" />
                    <SearchableSelect label="Lots (multiple)" multiple options={LOTS} value={lots} onChange={setLots} />
                    <SearchableSelect label="Lots (compact +N)" multiple limitTags={1} options={LOTS} value={lots} onChange={setLots} helperText="Shows first chip + remaining count" />
                </Box>
                <Note>Select for a short fixed list; SearchableSelect for long lists and multi-select (add limitTags=&#123;1&#125; to keep narrow side panels single-line).</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title='Inline labels (layout="inline")'>
                <Stack spacing={SPACE.sm} maxWidth={340}>
                    <Select layout="inline" labelWidth={88} size="sm" label="Status" options={STATUS} value={status} onChange={setStatus} />
                    <TextField layout="inline" labelWidth={88} size="sm" label="Lot code" value="LOT-104" />
                    <NumberField layout="inline" labelWidth={88} size="sm" label="Buffer" value={buffer} onChange={setBuffer} min={0} max={500} step={5} unit="m" />
                    <Select<Status> layout="inline" labelWidth={88} size="sm" label="Required" options={STATUS} value="" onChange={setStatus} required error="Pick a status" />
                </Stack>
                <Note>Use layout=&quot;inline&quot; + labelWidth in compact sidebars where vertical space is tight. Validation messages stay aligned under the control.</Note>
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
                        <Switch label="Disabled on" checked disabled onChange={() => undefined} />
                        <Switch label="Disabled off" checked={false} disabled onChange={() => undefined} />
                        <Switch label="Off · hover" checked={false} onChange={() => undefined} className="vsui-force-hover" />
                        <Switch label="On · hover" checked onChange={() => undefined} className="vsui-force-hover" />
                        <Switch label="Off · focus" checked={false} onChange={() => undefined} className="vsui-force-focus" />
                        <Switch label="On · focus" checked onChange={() => undefined} className="vsui-force-focus" />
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
                    <Slider label="Chart date range" valueDisplay="ends" value={range} onChange={setRange} min={0} max={4000} step={50} format={n => `CH ${n}`} />
                </Box>
                <Note>valueDisplay=&quot;ends&quot;: no visible label; the values sit under the track ends in micro text, the size of chart axis labels. Use it under a chart.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="DateField · DateTimeField · DateRangeField (MUI-X-style calendar)">
                <Box className="vsui-grid vsui-grid-field">
                    <DateField label="Inspection from" value={fromDate} onChange={setFromDate} max={toDate} />
                    <DateField label="Inspection to" value={toDate} onChange={setToDate} min={fromDate} />
                    <DateTimeField label="Inspection date & time" value={inspectionAt} onChange={setInspectionAt} />
                    <DateField label="Required date" value="" onChange={() => undefined} required error="Select an inspection date" />
                    <DateField label="Disabled" value="2026-11-15" onChange={() => undefined} disabled />
                    <DateRangeField label="Capture date range (dropdown)" value={dateRange} onChange={setDateRange} helperText="Interactive range calendar + presets" />
                </Box>
                <Box className="vsui-narrow-wide">
                    <DateRangeField label="Capture date range (inline)" variant="inline" value={dateRange} onChange={setDateRange} presets />
                </Box>
                <Note>Custom MUI-X-style calendar popovers with month/year drill-down, continuous range bands, hover preview, Today/Clear actions, and Light/Dark tokens.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="NumberField (number picker)">
                <Box className="vsui-grid vsui-grid-field">
                    <NumberField label="Buffer distance" value={buffer} onChange={setBuffer} min={0} max={500} step={5} unit="m" />
                    <NumberField label="Export resolution" value={dpi} onChange={setDpi} min={72} max={600} step={50} unit="dpi" />
                    <NumberField label="Dense (sm 28)" value={buffer} onChange={setBuffer} min={0} max={500} step={5} size="sm" unit="m" />
                    <NumberField label="Disabled" value={100} onChange={() => undefined} unit="%" disabled />
                </Box>
                <Note>Step with − / + buttons or ArrowUp / ArrowDown; clamps to min/max on blur.</Note>
            </ShowcaseGroup>

            <PickerDemo />

            <ShowcaseGroup title="FileField (dropzone &amp; attachments)">
                <Box className="vsui-grid vsui-grid-field">
                    <FileField
                        label="Survey report"
                        files={files}
                        onChange={setFiles}
                        accept=".csv,.geojson,.xml"
                        multiple
                        helperText="Drag and drop or click to pick files"
                    />
                    <FileField
                        label="Site photo (error)"
                        files={[]}
                        onChange={() => undefined}
                        accept="image/*"
                        error="Attach at least one photo"
                    />
                </Box>
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}
