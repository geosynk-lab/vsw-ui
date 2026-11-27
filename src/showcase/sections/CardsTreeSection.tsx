import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { LOT_ROWS, STATUS_TONE } from "./sampleData";
import type { SampleLot } from "./sampleData";
import { GroupTree, IconButton, ItemCard, ListRow, OptionCard, SearchField, SPACE, StatCard, StatGrid, StatusBadge } from "../../lib";
import type { TreeGroup } from "../../lib";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

const zoom = <IconButton icon="zoomTo" label="Zoom to lot" size="sm" />;

const TREE: TreeGroup<SampleLot>[] = [
    {
        id: "p04",
        kind: "Package",
        label: "P-04 Northern carriageway",
        icon: "layers",
        count: 4,
        actions: <IconButton icon="zoomTo" label="Zoom to package" size="sm" />,
        groups: [
            { id: "p04-base", kind: "Layer", label: "Base course", count: 2, items: LOT_ROWS.slice(0, 2) },
            { id: "p04-wear", kind: "Layer", label: "Wearing course", count: 2, items: LOT_ROWS.slice(2, 4) },
        ],
    },
    {
        id: "p05",
        kind: "Package",
        label: "P-05 Ramp A",
        icon: "layers",
        count: 25,
        items: Array.from({ length: 25 }, (_v, i) => ({ ...LOT_ROWS[i % LOT_ROWS.length], id: `LOT-2${String(i).padStart(2, "0")}` })),
    },
    { id: "p06", kind: "Package", label: "P-06 Not started", icon: "layers", count: 0 },
];

export function CardsTreeSection(): React.ReactElement {
    const [q, setQ] = React.useState("base");
    const [selected, setSelected] = React.useState("LOT-104");
    const [exportMode, setExportMode] = React.useState<"pdf" | "csv" | "geojson">("pdf");
    return (
        <ShowcaseSection id="cards" title="Cards and trees" description="ItemCard lines follow the props you pass. GroupTree nests groups at any depth; its items are ListRow or ItemCard.">
            <Box className="vsui-grid vsui-grid-cards">
                <ShowcaseGroup title="1 line">
                    <ItemCard title="Base course — north bound" onClick={() => undefined} />
                </ShowcaseGroup>
                <ShowcaseGroup title="2 lines">
                    <ItemCard code="LOT-101" title="Base course" subtitle="CH 1200–1450" onClick={() => undefined} actions={zoom} />
                </ShowcaseGroup>
                <ShowcaseGroup title="3 lines (status)">
                    <ItemCard status={{ label: "In progress", tone: "warning" }} code="LOT-101" title="Base course" subtitle="North bound, CH 1200–1450" onClick={() => undefined} actions={zoom} indicator="map" />
                </ShowcaseGroup>
                <ShowcaseGroup title="3 lines (meta) · badges">
                    <ItemCard code="LOT-117" title="Subgrade" subtitle="South bound" meta="9 tests · updated 2 days ago" badges={<StatusBadge tone="error" label="Failed" />} onClick={() => undefined} />
                </ShowcaseGroup>
                <ShowcaseGroup title="Icon · swatch">
                    <Stack spacing={SPACE.sm}>
                        <ItemCard icon="layers" title="Design model" subtitle="IFC · 12 MB" onClick={() => undefined} />
                        <ItemCard swatch="#2a78d6" title="Base course" subtitle="Layer colour" onClick={() => undefined} />
                    </Stack>
                </ShowcaseGroup>
                <ShowcaseGroup title="Selected · hover · disabled">
                    <Stack spacing={SPACE.sm}>
                        <ItemCard code="LOT-104" title="Wearing course" subtitle="Selected" selected onClick={() => undefined} />
                        <ItemCard code="LOT-104" title="Wearing course" subtitle="Hover" onClick={() => undefined} className="vsui-force-hover" />
                        <ItemCard code="LOT-104" title="Wearing course" subtitle="Disabled" disabled onClick={() => undefined} />
                    </Stack>
                </ShowcaseGroup>
                <ShowcaseGroup title="Expandable (click)">
                    <ItemCard status={{ label: "Open", tone: "info" }} code="LOT-104" title="Wearing course" subtitle="Ramp A, CH 1450–1600" defaultExpanded actions={zoom}>
                        <Stack spacing={SPACE.xs}>
                            <Typography variant="caption" className="vsui-muted">
                                Details shown in place, like the lot cards in itp and pavement.
                            </Typography>
                            <ListRow title="Compaction" meta="CH 1480 · 97%" density="sm" badges={<StatusBadge tone="success" label="Pass" />} />
                        </Stack>
                    </ItemCard>
                </ShowcaseGroup>
                <ShowcaseGroup title="Compact · search highlight">
                    <Stack spacing={SPACE.xs}>
                        <SearchField value={q} onChange={setQ} placeholder="Highlight" size="sm" />
                        {LOT_ROWS.slice(0, 3).map(r => (
                            <ItemCard key={r.id} density="compact" code={r.id} title={r.title} highlight={q} selected={selected === r.id} onClick={() => setSelected(r.id)} badges={<StatusBadge tone={STATUS_TONE[r.status]} label={r.status} />} />
                        ))}
                    </Stack>
                </ShowcaseGroup>
            </Box>

            <ShowcaseGroup title="OptionCard (selectable mode / format)">
                <Box role="radiogroup" aria-label="Export format" className="vsui-grid vsui-grid-cards">
                    <OptionCard
                        icon="print"
                        title="PDF report"
                        description="Formatted print sheet with map extent and sign-off table."
                        selected={exportMode === "pdf"}
                        onClick={() => setExportMode("pdf")}
                    />
                    <OptionCard
                        icon="download"
                        title="CSV spreadsheet"
                        description="Flat tabular export for Excel and TeamBinder import."
                        selected={exportMode === "csv"}
                        onClick={() => setExportMode("csv")}
                    />
                    <OptionCard
                        icon="map"
                        title="GeoJSON"
                        description="Spatial polygons with lot attributes in WGS84."
                        selected={exportMode === "geojson"}
                        onClick={() => setExportMode("geojson")}
                    />
                </Box>
            </ShowcaseGroup>

            <ShowcaseGroup title="StatCard · StatGrid">
                <StatGrid>
                    <StatCard label="Lots" value="42" detail="in package P-04" />
                    <StatCard label="Tested" value="36" detail="86% of lots" tone="info" />
                    <StatCard label="Passed" value="31" detail="+3 this week" tone="success" />
                    <StatCard label="Failed" value="5" detail="needs action" tone="error" />
                </StatGrid>
            </ShowcaseGroup>

            <Stack direction="row" spacing={SPACE.xl} useFlexGap flexWrap="wrap" alignItems="flex-start">
                <ShowcaseGroup title="GroupTree · ListRow items">
                    <Box className="vsui-panel-frame vsui-panel-frame-scroll">
                        <GroupTree
                            label="Lots by package"
                            groups={TREE}
                            itemKey={r => r.id}
                            pageSize={10}
                            renderItem={r => <ListRow title={r.id} meta={r.title} density="sm" badges={<StatusBadge tone={STATUS_TONE[r.status]} label={r.status} />} onClick={() => undefined} />}
                        />
                    </Box>
                </ShowcaseGroup>
                <ShowcaseGroup title="GroupTree · ItemCard items">
                    <Box className="vsui-panel-frame vsui-panel-frame-scroll">
                        <GroupTree
                            label="Lots by package (cards)"
                            groups={TREE.slice(0, 1)}
                            defaultOpen="all"
                            itemKey={r => r.id}
                            renderItem={r => <ItemCard density="compact" code={r.id} title={r.title} subtitle={r.chainage} actions={zoom} onClick={() => undefined} />}
                        />
                    </Box>
                </ShowcaseGroup>
            </Stack>
        </ShowcaseSection>
    );
}
