import { Stack } from "@mui/material";
import * as React from "react";

import { makeMarkups, metres, squareMetres } from "./sampleMarkups";
import type { MarkupRecord } from "./sampleMarkups";
import { Select, StatusBadge } from "../../../lib";
import {
    AdvancedTable,
    AdvancedTableToolbar,
    createColumnHelper,
    getExpandedRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getGroupedRowModel,
    getSortedRowModel,
    selectColumn,
    selectFilterFn,
    useAdvancedTable,
} from "../../../lib/advanced-table";
import type { ColumnDef, ExpandedState, GroupingState } from "../../../lib/advanced-table";

const DATA = makeMarkups(240);
const col = createColumnHelper<MarkupRecord>();
const TONE = { Open: "info", "In review": "warning", Done: "success" } as const;

const COLUMNS = [
    selectColumn<MarkupRecord>(),
    col.accessor("name", { header: "Name", size: 200, enableGrouping: false }),
    col.accessor("layer", { header: "Layer", size: 120, filterFn: selectFilterFn, meta: { filter: "select" } }),
    col.accessor("type", { header: "Type", size: 100, filterFn: selectFilterFn, meta: { filter: "select" } }),
    col.accessor("status", {
        header: "Status",
        size: 120,
        filterFn: selectFilterFn,
        meta: { filter: "select" },
        cell: c => <StatusBadge label={c.getValue()} tone={TONE[c.getValue()]} />,
    }),
    col.accessor("lengthM", {
        header: "Length",
        size: 110,
        meta: { align: "right", filter: "none" },
        aggregationFn: "sum",
        cell: c => metres(c.getValue()),
        aggregatedCell: c => metres(Math.round(c.getValue<number>() * 10) / 10),
    }),
    col.accessor("areaM2", {
        header: "Area",
        size: 110,
        meta: { align: "right", filter: "none" },
        aggregationFn: "sum",
        cell: c => squareMetres(c.getValue()),
        aggregatedCell: c => squareMetres(Math.round(c.getValue<number>() * 10) / 10),
    }),
] as ColumnDef<MarkupRecord>[];

const GROUP_BY = [
    { value: "none", label: "No grouping" },
    { value: "layer", label: "Layer" },
    { value: "layer,type", label: "Layer, then type" },
    { value: "status", label: "Status" },
];

/** Group by one or two columns, with totals per group and select-all across groups. */
export function GroupedDemo(): React.ReactElement {
    const [grouping, setGrouping] = React.useState<GroupingState>(["layer"]);
    const [expanded, setExpanded] = React.useState<ExpandedState>({ "layer:Cables": true });
    const table = useAdvancedTable({
        data: DATA,
        columns: COLUMNS,
        getRowId: r => r.id,
        state: { grouping, expanded },
        onGroupingChange: setGrouping,
        onExpandedChange: setExpanded,
        enableRowSelection: true,
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
        getGroupedRowModel: getGroupedRowModel(),
        getExpandedRowModel: getExpandedRowModel(),
        autoResetExpanded: false,
    });
    return (
        <AdvancedTable
            table={table}
            label="Mark-ups grouped"
            height={360}
            fill
            toolbar={
                <AdvancedTableToolbar
                    table={table}
                    end={
                        <Stack width={200}>
                            <Select
                                label="Group by"
                                layout="inline"
                                size="sm"
                                options={GROUP_BY}
                                value={grouping.join(",") || "none"}
                                onChange={v => setGrouping(v === "none" ? [] : v.split(","))}
                            />
                        </Stack>
                    }
                />
            }
        />
    );
}
