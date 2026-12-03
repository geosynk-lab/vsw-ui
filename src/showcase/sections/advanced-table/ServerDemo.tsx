import * as React from "react";

import { fetchPage } from "./fakeServer";
import type { PageResult } from "./fakeServer";
import { makeMarkups, metres } from "./sampleMarkups";
import type { MarkupRecord } from "./sampleMarkups";
import type { ColumnDef, ColumnFiltersState, PaginationState, SortingState } from "../../../lib/advanced-table";
import { AdvancedTable, AdvancedTablePagination, AdvancedTableToolbar, createColumnHelper, useAdvancedTable } from "../../../lib/advanced-table";

const SERVER_DATA = makeMarkups(1240);
const col = createColumnHelper<MarkupRecord>();
const COLUMNS = [
    col.accessor("id", { header: "ID", size: 110 }),
    col.accessor("name", { header: "Name", size: 200 }),
    col.accessor("layer", { header: "Layer", size: 120 }),
    col.accessor("author", { header: "Author", size: 130 }),
    col.accessor("lengthM", { header: "Length", size: 110, meta: { align: "right", filter: "none" }, cell: c => metres(c.getValue()) }),
] as ColumnDef<MarkupRecord>[];

/** Server data: sorting, filters, search and paging go to the "server" (800 ms), which returns one page and the total. */
export function ServerDemo(): React.ReactElement {
    const [pagination, setPagination] = React.useState<PaginationState>({ pageIndex: 0, pageSize: 25 });
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [filters, setFilters] = React.useState<ColumnFiltersState>([]);
    const [search, setSearch] = React.useState("");
    const [result, setResult] = React.useState<PageResult>({ rows: [], total: 0 });
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        let current = true; // a newer query replaces this one: drop its answer
        setLoading(true);
        fetchPage(SERVER_DATA, { ...pagination, sorting, filters, search }).then(r => {
            if (!current) return;
            setResult(r);
            setLoading(false);
        }, () => setLoading(false));
        return () => {
            current = false;
        };
    }, [pagination, sorting, filters, search]);

    const table = useAdvancedTable({
        data: result.rows,
        columns: COLUMNS,
        getRowId: r => r.id,
        rowCount: result.total,
        state: { pagination, sorting, columnFilters: filters, globalFilter: search },
        onPaginationChange: setPagination,
        onSortingChange: setSorting,
        onColumnFiltersChange: setFilters,
        onGlobalFilterChange: setSearch,
        manualPagination: true,
        manualSorting: true,
        manualFiltering: true,
    });
    return (
        <AdvancedTable
            table={table}
            label="Mark-ups on the server"
            height={320}
            density="sm"
            fill
            loading={loading}
            toolbar={<AdvancedTableToolbar table={table} searchPlaceholder="Search the server" />}
            footer={<AdvancedTablePagination table={table} />}
        />
    );
}
