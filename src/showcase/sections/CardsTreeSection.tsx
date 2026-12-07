import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { GroupTreeControlledDemo } from "./GroupTreeControlledDemo";
import { LotMappingCardDemo } from "./LotAndDesignDemos";
import { SurfaceCardDemos } from "./SurfaceCardDemos";
import { LOT_ROWS, STATUS_TONE } from "./sampleData";
import { IconButton, ItemCard, ListRow, OptionCard, OptionCardGroup, SearchField, SPACE, StatCard, StatGrid, StatusBadge } from "../../lib";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

const zoom = <IconButton icon="zoomTo" label="Zoom to lot" size="sm" />;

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
                <ShowcaseGroup title="Overline (record ID) · highlight">
                    <Stack spacing={SPACE.sm}>
                        <ItemCard overline="ETSA-WEMP-20261201-00001" title="Western Main Pipeline" subtitle="12 annotations · updated today" onClick={() => undefined} />
                        <ItemCard status={{ label: "Draft", tone: "info" }} overline="ETSA-WEMP-20261201-00002" title="Eastern Lateral" highlight="00002" onClick={() => undefined} />
                    </Stack>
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
                            <ListRow title="Compaction" meta="CH 1480 · 97%" size="sm" badges={<><StatusBadge size="sm" label="CH-1480" /><StatusBadge tone="success" label="Pass" /></>} />
                        </Stack>
                    </ItemCard>
                </ShowcaseGroup>
                <ShowcaseGroup title="Compact · search highlight">
                    <Stack spacing={SPACE.xs}>
                        <SearchField value={q} onChange={setQ} placeholder="Highlight" size="sm" />
                        {LOT_ROWS.slice(0, 3).map(r => (
                            <ItemCard key={r.id} size="sm" code={r.id} title={r.title} highlight={q} selected={selected === r.id} onClick={() => setSelected(r.id)} badges={<StatusBadge tone={STATUS_TONE[r.status]} label={r.status} />} />
                        ))}
                    </Stack>
                </ShowcaseGroup>
            </Box>

            <ShowcaseGroup title="OptionCardGroup + OptionCard (radio semantics + arrow keys)">
                <OptionCardGroup label="Export format" value={exportMode} onChange={setExportMode} className="vsui-grid vsui-grid-cards">
                    <OptionCard
                        value="pdf"
                        icon="print"
                        title="PDF report"
                        description="Formatted print sheet with map extent and sign-off table."
                    />
                    <OptionCard
                        value="csv"
                        icon="download"
                        title="CSV spreadsheet"
                        description="Flat tabular export for Excel and TeamBinder import."
                    />
                    <OptionCard
                        value="geojson"
                        icon="map"
                        title="GeoJSON"
                        description="Spatial polygons with lot attributes in WGS84."
                    />
                </OptionCardGroup>
            </ShowcaseGroup>

            <ShowcaseGroup title="StatCard · StatGrid">
                <StatGrid>
                    <StatCard label="Lots" value="42" detail="in package P-04" />
                    <StatCard label="Tested" value="36" detail="86% of lots" tone="info" />
                    <StatCard label="Passed" value="31" detail="+3 this week" tone="success" />
                    <StatCard label="Failed" value="5" detail="needs action" tone="error" />
                </StatGrid>
                <StatGrid columns={2} wrap>
                    <StatCard label="Min. points achieved" value="12 / 15" detail="Tolerance window ±5 mm on design level" tone="success" />
                    <StatCard label="Tolerance window" value="±5 mm" detail="Applies to every surveyed lot in the package" />
                </StatGrid>
            </ShowcaseGroup>

            <SurfaceCardDemos />

            <LotMappingCardDemo />

            <GroupTreeControlledDemo />
        </ShowcaseSection>
    );
}
