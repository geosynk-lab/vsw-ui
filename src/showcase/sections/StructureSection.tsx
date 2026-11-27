import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { LOT_ROWS, STATUS_TONE } from "./sampleData";
import type { SampleLot } from "./sampleData";
import {
    ActiveFilters,
    Button,
    COLOR,
    ConfirmDialog,
    DataTable,
    Dialog,
    IconButton,
    KeyValueList,
    Legend,
    ListRow,
    MenuButton,
    PanelHeader,
    SearchField,
    Section,
    SPACE,
    StatusBadge,
    Stepper,
    Tabs,
    TextField,
    Toolbar,
} from "../../lib";
import type { ActiveFilterItem, Column } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note, ShowcaseSection } from "../parts/ShowcaseSection";

const COLUMNS: Column<SampleLot>[] = [
    { key: "id", header: "Lot", sortValue: r => r.id, width: 96 },
    { key: "title", header: "Title", sortValue: r => r.title },
    { key: "status", header: "Status", sortValue: r => r.status, render: r => <StatusBadge tone={STATUS_TONE[r.status]} label={r.status} /> },
    { key: "tests", header: "Tests", sortValue: r => r.tests, align: "right", width: 72 },
];

const INITIAL_FILTERS: ActiveFilterItem[] = [
    { key: "status", label: "Status", value: "Open" },
    { key: "package", label: "Package", value: "P-04" },
    { key: "layer", label: "Layer", value: "Wearing course" },
];

export function StructureSection(): React.ReactElement {
    const [filterCount, setFilterCount] = React.useState(2);
    const [q, setQ] = React.useState("");
    const [tab, setTab] = React.useState<"details" | "tests" | "files">("details");
    const [selected, setSelected] = React.useState("LOT-104");
    const [dialog, setDialog] = React.useState(false);
    const [confirmOpen, setConfirmOpen] = React.useState(false);
    const [activeFilters, setActiveFilters] = React.useState<ActiveFilterItem[]>(INITIAL_FILTERS);
    const [step, setStep] = React.useState(1);
    const [hiddenLayers, setHiddenLayers] = React.useState<Record<string, boolean>>({});
    const [dialogTitle, setDialogTitle] = React.useState("Wearing course — ramp A");
    const [dialogChainage, setDialogChainage] = React.useState("CH 1450–1600");

    return (
        <ShowcaseSection id="structure" title="Structure" description="The pieces a panel is made of. Templates put them together.">
            <ShowcaseGroup title="PanelHeader · Toolbar">
                <Stack className="vsui-panel-frame vsui-panel-frame-short">
                    <PanelHeader
                        title="Pavement lots"
                        subtitle="Package P-04 · 42 lots"
                        actions={
                            <>
                                <IconButton icon="refresh" label="Refresh" />
                                <MenuButton
                                    items={[
                                        { label: "Export CSV", icon: "download", onClick: () => undefined },
                                        { label: "Settings", icon: "settings", onClick: () => undefined },
                                        { label: "Delete package", icon: "delete", danger: true, onClick: () => undefined },
                                    ]}
                                />
                            </>
                        }
                    />
                    <Toolbar divided end={<IconButton icon="sort" label="Sort" />}>
                        <SearchField value={q} onChange={setQ} placeholder="Search lots" onFilterClick={() => undefined} activeFilters={filterCount} onClearFilters={() => setFilterCount(0)} />
                    </Toolbar>
                    <PanelHeader title="LOT-104" subtitle="Wearing course — ramp A" onBack={() => undefined} actions={<IconButton icon="openExternal" label="Open in TeamBinder" />} />
                </Stack>
                <Note>Header actions are ghost IconButtons, at most three; anything more goes in the MenuButton (danger items last).</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="ListRow · states">
                <Stack className="vsui-panel-frame vsui-panel-frame-short" padding={SPACE.sm}>
                    {LOT_ROWS.slice(0, 3).map(r => (
                        <ListRow
                            key={r.id}
                            title={`${r.id} · ${r.title}`}
                            meta={r.chainage}
                            icon="layers"
                            badges={<StatusBadge tone={STATUS_TONE[r.status]} label={r.status} />}
                            actions={<IconButton icon="zoomTo" label="Zoom to lot" size="sm" />}
                            selected={selected === r.id}
                            onClick={() => setSelected(r.id)}
                        />
                    ))}
                    <ListRow title="Hover" meta="forced" icon="layers" onClick={() => undefined} className="vsui-force-hover" />
                    <ListRow title="Disabled" meta="no access" icon="layers" onClick={() => undefined} disabled />
                    <ListRow title="Dense (36px)" icon="layers" density="sm" onClick={() => undefined} />
                </Stack>
            </ShowcaseGroup>

            <ShowcaseGroup title="Section (collapsible)">
                <Stack className="vsui-panel-frame vsui-panel-frame-short" padding={SPACE.sm} spacing={SPACE.sm}>
                    <Section title="Open lots" count={2} defaultOpen action={<IconButton icon="add" label="Add lot" size="sm" />}>
                        {LOT_ROWS.filter(r => r.status === "Open").map(r => (
                            <ListRow key={r.id} title={r.id} meta={r.title} density="sm" onClick={() => undefined} />
                        ))}
                    </Section>
                    <Section title="Closed lots" count={1} defaultOpen={false}>
                        <ListRow title="LOT-122" meta="Kerb and channel" density="sm" onClick={() => undefined} />
                    </Section>
                    <Section title="Not collapsible">
                        <Typography variant="body2">A plain titled group.</Typography>
                    </Section>
                </Stack>
            </ShowcaseGroup>

            <ShowcaseGroup title="Tabs">
                <Box className="vsui-narrow">
                    <Tabs
                        label="Lot"
                        value={tab}
                        onChange={setTab}
                        fullWidth
                        tabs={[
                            { value: "details", label: "Details" },
                            { value: "tests", label: "Tests", count: 12 },
                            { value: "files", label: "Files", icon: "copy" },
                        ]}
                    />
                </Box>
                <Note>Tabs switch between views of one thing. A mode or filter is a ToggleGroup.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="DataTable (sortable)">
                <Stack spacing={SPACE.md}>
                    <Stack spacing={SPACE.xs}>
                        <Note>Default density</Note>
                        <Box className="vsui-table-scroll">
                            <DataTable label="Lots" columns={COLUMNS} rows={LOT_ROWS} rowKey={r => r.id} onRowClick={r => setSelected(r.id)} selectedKey={selected} />
                        </Box>
                    </Stack>
                    <Stack spacing={SPACE.xs}>
                        <Note>Dense</Note>
                        <Box className="vsui-table-scroll">
                            <DataTable label="Lots (dense)" dense columns={COLUMNS} rows={LOT_ROWS.slice(0, 2)} rowKey={r => r.id} />
                        </Box>
                    </Stack>
                </Stack>
            </ShowcaseGroup>

            <ShowcaseGroup title="Dialog · ConfirmDialog">
                <Stack direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap">
                    <Button onClick={() => setDialog(true)}>Open form dialog</Button>
                    <Button variant="danger" icon="delete" onClick={() => setConfirmOpen(true)}>
                        Open confirm dialog
                    </Button>
                </Stack>
                <Dialog
                    open={dialog}
                    onClose={() => setDialog(false)}
                    title="Edit lot LOT-104"
                    startAction={
                        <Button variant="danger" icon="delete" onClick={() => { setDialog(false); setConfirmOpen(true); }}>
                            Delete
                        </Button>
                    }
                    actions={
                        <>
                            <Button onClick={() => setDialog(false)}>Cancel</Button>
                            <Button variant="primary" onClick={() => setDialog(false)}>
                                Save
                            </Button>
                        </>
                    }
                >
                    <Stack spacing={SPACE.md}>
                        <TextField label="Title" value={dialogTitle} onChange={setDialogTitle} />
                        <TextField label="Chainage" value={dialogChainage} onChange={setDialogChainage} helperText="From – to, in metres" />
                    </Stack>
                </Dialog>
                <ConfirmDialog
                    open={confirmOpen}
                    onClose={() => setConfirmOpen(false)}
                    onConfirm={() => setConfirmOpen(false)}
                    title="Delete LOT-104?"
                    description="This removes LOT-104 and its 6 linked compaction test records. This action cannot be undone."
                    confirmLabel="Delete lot"
                    danger
                />
            </ShowcaseGroup>

            <ShowcaseGroup title="ActiveFilters">
                <Stack spacing={SPACE.sm} className="vsui-narrow-wide">
                    <ActiveFilters
                        items={activeFilters}
                        onRemove={key => setActiveFilters(prev => prev.filter(f => f.key !== key))}
                        onClearAll={() => setActiveFilters([])}
                    />
                    {activeFilters.length === 0 && (
                        <Box>
                            <Button size="sm" onClick={() => setActiveFilters(INITIAL_FILTERS)}>
                                Restore sample filters
                            </Button>
                        </Box>
                    )}
                </Stack>
                <Note>Pairs with SearchField to show applied filters with one-click removal and Clear all.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="KeyValueList (attribute details)">
                <Box className="vsui-narrow vsui-frame">
                    <KeyValueList
                        items={[
                            { label: "Lot ID", value: "LOT-104", copyValue: "LOT-104" },
                            { label: "Chainage", value: "CH 1450–1600", copyValue: "CH 1450–1600" },
                            { label: "Package", value: "P-04 · Southbound" },
                            { label: "Area", value: "1,420 m²" },
                            { label: "Status", value: <StatusBadge tone="warning" label="Open" /> },
                        ]}
                    />
                </Box>
                <Note>Read-only 2-column attribute rows for DetailPanel and expanded ItemCards, with optional click-to-copy.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="Stepper (multi-step wizard)">
                <Stack spacing={SPACE.sm} className="vsui-narrow vsui-frame">
                    <Stepper
                        activeStep={step}
                        onStepClick={setStep}
                        steps={[
                            { id: "area", label: "Area" },
                            { id: "options", label: "Options" },
                            { id: "review", label: "Review" },
                        ]}
                    />
                    <Stack direction="row" spacing={SPACE.sm} justifyContent="space-between">
                        <Button size="sm" disabled={step === 0} onClick={() => setStep(s => Math.max(0, s - 1))}>
                            Back
                        </Button>
                        <Button size="sm" variant="primary" onClick={() => setStep(s => (s < 2 ? s + 1 : 0))}>
                            {step < 2 ? "Next" : "Restart"}
                        </Button>
                    </Stack>
                </Stack>
                <Note>Compact 360px-ready step bar. Completed steps are clickable to jump back.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="Legend (map &amp; chart layers)">
                <Stack spacing={SPACE.sm} className="vsui-narrow-wide vsui-frame">
                    <Legend
                        items={[
                            {
                                id: "pass",
                                label: "Passed",
                                color: COLOR.status.success.solid,
                                count: 42,
                                active: !hiddenLayers.pass,
                                onClick: () => setHiddenLayers(h => ({ ...h, pass: !h.pass })),
                            },
                            {
                                id: "open",
                                label: "Open",
                                color: COLOR.status.warning.solid,
                                count: 14,
                                active: !hiddenLayers.open,
                                onClick: () => setHiddenLayers(h => ({ ...h, open: !h.open })),
                            },
                            {
                                id: "fail",
                                label: "Failed",
                                color: COLOR.status.error.solid,
                                count: 4,
                                active: !hiddenLayers.fail,
                                onClick: () => setHiddenLayers(h => ({ ...h, fail: !h.fail })),
                            },
                            { id: "align", label: "Alignment", color: COLOR.accent.primary, variant: "line" },
                            { id: "lot", label: "Lot boundary", color: COLOR.brand.banner, variant: "swatch" },
                        ]}
                    />
                </Stack>
                <Note>Click items with onClick to toggle visibility. Supports dot, swatch, and line symbols.</Note>
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}
