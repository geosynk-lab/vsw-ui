import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { LOT_ROWS, STATUS_TONE } from "./sampleData";
import type { SampleLot } from "./sampleData";
import { Button, DataTable, Dialog, IconButton, ListRow, MenuButton, PanelHeader, SearchField, Section, SPACE, StatusBadge, Tabs, TextField, Toolbar } from "../../lib";
import type { Column } from "../../lib";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

const COLUMNS: Column<SampleLot>[] = [
    { key: "id", header: "Lot", sortValue: r => r.id, width: 96 },
    { key: "title", header: "Title", sortValue: r => r.title },
    { key: "status", header: "Status", sortValue: r => r.status, render: r => <StatusBadge tone={STATUS_TONE[r.status]} label={r.status} /> },
    { key: "tests", header: "Tests", sortValue: r => r.tests, align: "right", width: 72 },
];

function Note({ children }: { children: React.ReactNode }): React.ReactElement {
    return (
        <Typography variant="caption" className="vsui-muted">
            {children}
        </Typography>
    );
}

export function StructureSection(): React.ReactElement {
    const [filterCount, setFilterCount] = React.useState(2);
    const [q, setQ] = React.useState("");
    const [tab, setTab] = React.useState<"details" | "tests" | "files">("details");
    const [selected, setSelected] = React.useState("LOT-104");
    const [dialog, setDialog] = React.useState(false);

    return (
        <ShowcaseSection id="structure" title="Structure" description="The pieces a panel is made of. Templates (below) put them together.">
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
                <DataTable label="Lots" columns={COLUMNS} rows={LOT_ROWS} rowKey={r => r.id} onRowClick={r => setSelected(r.id)} selectedKey={selected} />
                <DataTable label="Lots (dense)" dense columns={COLUMNS} rows={LOT_ROWS.slice(0, 2)} rowKey={r => r.id} />
            </ShowcaseGroup>

            <ShowcaseGroup title="Dialog">
                <Box>
                    <Button onClick={() => setDialog(true)}>Open dialog</Button>
                </Box>
                <Dialog
                    open={dialog}
                    onClose={() => setDialog(false)}
                    title="Edit lot LOT-104"
                    startAction={
                        <Button variant="danger" icon="delete">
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
                        <TextField label="Title" value="Wearing course — ramp A" />
                        <TextField label="Chainage" value="CH 1450–1600" helperText="From – to, in metres" />
                    </Stack>
                </Dialog>
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}
