import * as React from "react";

import { makeMarkups, metres, squareMetres } from "./sampleMarkups";
import type { MarkupRecord } from "./sampleMarkups";
import { StatusBadge } from "../../../lib";
import {
    AdvancedTable,
    AdvancedTableToolbar,
    createColumnHelper,
    getFilteredRowModel,
    getSortedRowModel,
    rowNumberColumn,
    selectColumn,
    useAdvancedTable,
} from "../../../lib/advanced-table";
import type { ColumnDef } from "../../../lib/advanced-table";

const DATA = makeMarkups(500);
const col = createColumnHelper<MarkupRecord>();
const TONE = { Open: "info", "In review": "warning", Done: "success" } as const;

const COLUMNS = [
    selectColumn<MarkupRecord>(),
    rowNumberColumn<MarkupRecord>(),
    col.accessor("name", { header: "Name", size: 180 }),
    col.group({
        id: "where",
        header: "Where",
        columns: [col.accessor("layer", { header: "Layer", size: 120 }), col.accessor("type", { header: "Type", size: 100 })],
    }),
    col.group({
        id: "measurements",
        header: "Measurements",
        columns: [
            col.accessor("lengthM", { header: "Length", size: 110, meta: { align: "right", filter: "none" }, cell: c => metres(c.getValue<number>()) }),
            col.accessor("areaM2", { header: "Area", size: 110, meta: { align: "right", filter: "none" }, cell: c => squareMetres(c.getValue<number>()) }),
            col.accessor("perimeterM", { header: "Perimeter", size: 120, meta: { align: "right", filter: "none" }, cell: c => metres(c.getValue<number>()) }),
        ],
    }),
    col.group({
        id: "audit",
        header: "Audit",
        columns: [
            col.accessor("author", { header: "Author", size: 130 }),
            col.accessor("created", { header: "Created", size: 120 }),
            col.accessor("modified", { header: "Modified", size: 120 }),
        ],
    }),
    col.accessor("status", { header: "Status", size: 120, cell: c => <StatusBadge label={c.getValue()} tone={TONE[c.getValue()]} /> }),
] as ColumnDef<MarkupRecord>[];

/** A wide table: checkbox, # and Name stay on the left and Status on the right while the rest scrolls; grouped headers above. */
export function PinnedDemo(): React.ReactElement {
    const table = useAdvancedTable({
        data: DATA,
        columns: COLUMNS,
        getRowId: r => r.id,
        enableRowSelection: true,
        initialState: { columnPinning: { left: ["__select", "__rownum", "name"], right: ["status"] } },
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
    });
    const [active, setActive] = React.useState<string | undefined>("MK-0003");
    return (
        <AdvancedTable
            table={table}
            label="Mark-ups, wide"
            height={340}
            fill
            banded
            density="sm"
            activeRowId={active}
            onRowClick={r => setActive(r.id)}
            toolbar={<AdvancedTableToolbar table={table} />}
        />
    );
}
