import { Checkbox as MuiCheckbox } from "@mui/material";
import type { ColumnDef, FilterFn, RowData } from "@tanstack/react-table";

import type { CellValue } from "../data-grid/types";

export const SELECT_COLUMN_ID = "__select";
export const ROW_NUMBER_COLUMN_ID = "__rownum";

/** For `meta: { filter: "select" }` columns: keeps rows whose value is one of the picked values. */
export const selectFilterFn: FilterFn<unknown> = (row, id, picked: string[]) => picked.includes(String(row.getValue<CellValue>(id) ?? ""));

/**
 * The 40px checkbox column, with select-all (indeterminate when some rows are ticked). Pass `enableRowSelection`
 * to the table; on a group row the box ticks the whole group.
 */
export function selectColumn<R extends RowData>(): ColumnDef<R> {
    return {
        id: SELECT_COLUMN_ID,
        size: 40,
        minSize: 40,
        maxSize: 40,
        enableResizing: false,
        enableSorting: false,
        enableHiding: false,
        enableColumnFilter: false,
        enableGrouping: false,
        meta: { grow: false, label: "Select" },
        header: ({ table }) => (
            <MuiCheckbox
                checked={table.getIsAllRowsSelected()}
                indeterminate={table.getIsSomeRowsSelected()}
                onChange={table.getToggleAllRowsSelectedHandler()}
                slotProps={{ input: { "aria-label": "Select all rows" } }}
            />
        ),
        cell: ({ row }) => (
            <MuiCheckbox
                checked={row.getIsSelected()}
                indeterminate={row.getIsSomeSelected()}
                disabled={!row.getCanSelect()}
                onChange={row.getToggleSelectedHandler()}
                onClick={e => e.stopPropagation()}
                slotProps={{ input: { "aria-label": `Select row ${row.id}` } }}
            />
        ),
    };
}

/**
 * A narrow, left-aligned "#" column: the record's place in the data (plus the page offset with manual
 * pagination). Group rows and tree sub-rows show no number.
 */
export function rowNumberColumn<R extends RowData>(): ColumnDef<R> {
    return {
        id: ROW_NUMBER_COLUMN_ID,
        header: "#",
        size: 48,
        minSize: 40,
        maxSize: 96,
        enableSorting: false,
        enableHiding: false,
        enableColumnFilter: false,
        enableGrouping: false,
        meta: { grow: false, label: "Row number" },
        cell: ({ row, table }) => {
            const grouped = table.getState().grouping.length > 0;
            if (row.getIsGrouped() || (!grouped && row.depth > 0)) return null;
            const { pageIndex, pageSize } = table.getState().pagination;
            return row.index + 1 + (table.options.manualPagination ? pageIndex * pageSize : 0);
        },
    };
}
