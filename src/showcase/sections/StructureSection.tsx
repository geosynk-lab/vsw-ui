import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { StructureExtrasGroup } from "./StructureExtrasGroup";
import { LOT_ROWS, STATUS_TONE } from "./sampleData";
import type { SampleLot } from "./sampleData";
import {
    DataTable,
    DrawerPanel,
    IconButton,
    ListRow,
    MenuButton,
    PanelHeader,
    SearchField,
    Section,
    SPACE,
    StatusBadge,
    Tabs,
    Toolbar,
} from "../../lib";
import type { Column } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note, ShowcaseSection } from "../parts/ShowcaseSection";

const COLUMNS: Column<SampleLot>[] = [
    { key: "id", header: "Lot", sortValue: r => r.id, width: 96 },
    { key: "title", header: "Title", sortValue: r => r.title },
    { key: "status", header: "Status", sortValue: r => r.status, render: r => <StatusBadge tone={STATUS_TONE[r.status]} label={r.status} /> },
    { key: "tests", header: "Tests", sortValue: r => r.tests, align: "right", width: 72 },
];

export function StructureSection(): React.ReactElement {
    const [filterCount, setFilterCount] = React.useState(2);
    const [q, setQ] = React.useState("");
    const [tab, setTab] = React.useState<"details" | "tests" | "files">("details");
    const [selected, setSelected] = React.useState("LOT-104");
    const [menuOpen, setMenuOpen] = React.useState(false);
    const [navItem, setNavItem] = React.useState("Lots");
    const [rowName, setRowName] = React.useState("Trailing slot");
    const [renaming, setRenaming] = React.useState(false);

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
                                        { label: "Export CSV", icon: "download", shortcut: "Ctrl+E", onClick: () => undefined },
                                        { label: "Show chainage", checked: true, onClick: () => undefined },
                                        { label: "Settings", icon: "settings", divider: true, onClick: () => undefined },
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

            <ShowcaseGroup title="Drawer Menu (click menu icon)">
                <Box position="relative" overflow="hidden" className="vsui-panel-frame vsui-panel-frame-short">
                    <Stack height="100%">
                        <PanelHeader
                            title={navItem}
                            subtitle="Slide-out drawer menu"
                            actions={<IconButton icon="menu" label="Open menu" onClick={() => setMenuOpen(true)} />}
                        />
                        <Stack padding={SPACE.md} spacing={SPACE.sm}>
                            <Typography variant="body2" color="text.secondary">
                                Active view: {navItem}. Click the menu icon to open the slide-out DrawerPanel (`side=&quot;left&quot;`).
                            </Typography>
                        </Stack>
                    </Stack>
                    <DrawerPanel open={menuOpen} onClose={() => setMenuOpen(false)} side="left" title="Navigation" subtitle="Pavement workspace">
                        {[
                            { id: "Lots", icon: "layers" as const, count: "42" },
                            { id: "Inspections", icon: "check" as const, count: "12" },
                            { id: "Map layers", icon: "map" as const },
                            { id: "Settings", icon: "settings" as const },
                        ].map(item => (
                            <ListRow
                                key={item.id}
                                title={item.id}
                                icon={item.icon}
                                density="sm"
                                selected={navItem === item.id}
                                badges={item.count ? <StatusBadge label={item.count} /> : undefined}
                                onClick={() => {
                                    setNavItem(item.id);
                                    setMenuOpen(false);
                                }}
                            />
                        ))}
                    </DrawerPanel>
                </Box>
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
                    <ListRow
                        title={rowName}
                        meta="double-click to rename"
                        icon="layers"
                        trailing={<StatusBadge tone="info" label="DK" />}
                        editing={renaming}
                        onDoubleClick={() => setRenaming(true)}
                        onRename={setRowName}
                        onEditEnd={() => setRenaming(false)}
                    />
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

            <ShowcaseGroup title="DataTable (sortable, keyboard accessible)">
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

            <StructureExtrasGroup />
        </ShowcaseSection>
    );
}
