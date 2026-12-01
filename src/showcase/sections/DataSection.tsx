import { Box, Typography } from "@mui/material";
import * as React from "react";

import { MarkupsGridDemo } from "./MarkupsGridDemo";
import { STATUS_TONE } from "./sampleData";
import type { SampleLot } from "./sampleData";
import { Button, StatusBadge } from "../../lib";
import { DataGrid } from "../../lib/data-grid";
import type { DataGridColumn } from "../../lib/data-grid";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

const STATUSES: SampleLot["status"][] = ["Open", "In progress", "Closed", "Failed"];
const LAYERS = ["Base course", "Wearing course", "Subgrade", "Kerb", "Asphalt patch"];

interface GridRow extends SampleLot {
    layer: string;
    package: string;
    start: number;
    updated: string;
}

const ROWS: GridRow[] = Array.from({ length: 500 }, (_v, i) => {
    const start = 1000 + ((i * 37) % 4000);
    return {
        id: `LOT-${1000 + i}`,
        title: `${LAYERS[i % LAYERS.length]} — section ${(i % 12) + 1}`,
        chainage: `CH ${start}–${start + 150}`,
        status: STATUSES[(i * 7) % 4],
        tests: (i * 13) % 20,
        layer: LAYERS[i % LAYERS.length],
        package: `P-0${(i % 6) + 1}`,
        start,
        updated: `2026-11-${String((i % 27) + 1).padStart(2, "0")}`,
    };
});

const COLUMNS: DataGridColumn<GridRow>[] = [
    { id: "id", header: "Lot", value: r => r.id, width: 120, hideable: false },
    { id: "title", header: "Title", value: r => r.title, width: 260 },
    { id: "package", header: "Package", value: r => r.package, filter: "select", width: 110 },
    { id: "layer", header: "Layer", value: r => r.layer, filter: "select", width: 150 },
    { id: "status", header: "Status", value: r => r.status, filter: "select", width: 140, cell: r => <StatusBadge tone={STATUS_TONE[r.status]} label={r.status} /> },
    { id: "start", header: "Start CH", value: r => r.start, align: "right", width: 100, filter: "none" },
    { id: "tests", header: "Tests", value: r => r.tests, align: "right", width: 90, filter: "none" },
    { id: "updated", header: "Updated", value: r => r.updated, width: 120, defaultHidden: true },
];

export function DataSection(): React.ReactElement {
    const [selected, setSelected] = React.useState<string[]>([]);
    const onSelection = React.useCallback((keys: string[]) => setSelected(keys), []);
    return (
        <ShowcaseSection
            id="data-grid"
            title="DataGrid"
            description="TanStack Table v8 (import from @geosynk/vsw-ui/data-grid). Drag column headers to reorder, drag column edges to resize width, sort, filter per column, show / hide columns, toggle density in Settings, search, select rows. 500 rows, virtualised. `fill` stretches columns to the width; columns with `edit` are editable."
        >
            <ShowcaseGroup title="DataGrid">
                <Box className="vsui-table-scroll">
                    <DataGrid
                        label="Lots"
                        columns={COLUMNS}
                        rows={ROWS}
                        rowKey={r => r.id}
                        fill
                        onSelectionChange={onSelection}
                        onRowClick={() => undefined}
                        toolbarEnd={<Button icon="download" disabled={!selected.length}>{selected.length ? `Export ${selected.length}` : "Export"}</Button>}
                    />
                </Box>
                <Typography variant="caption" className="vsui-muted">
                    “Updated” starts hidden — add it from Columns. Status, Package and Layer filter by values; text columns filter by “contains”.
                </Typography>
            </ShowcaseGroup>
            <MarkupsGridDemo />
        </ShowcaseSection>
    );
}
