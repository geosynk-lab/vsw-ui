import { Checkbox as MuiCheckbox } from "@mui/material";
import {
    getCoreRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import type {
    ColumnDef,
    ColumnFiltersState,
    ColumnOrderState,
    ColumnSizingState,
    FilterFn,
    RowSelectionState,
    SortingState,
    VisibilityState,
} from "@tanstack/react-table";
import * as React from "react";

import type { CellValue, DataGridColumn } from "./types";

/** The checkbox column: a 28px checkbox with 6px either side. */
const SELECT_COL_WIDTH = 40;
/** Smallest width a column can be dragged to, unless it declares a narrower `width`. */
const DEFAULT_MIN_WIDTH = 64;

const textFilter: FilterFn<unknown> = (row, id, q: string) =>
    String(row.getValue<CellValue>(id) ?? "").toLowerCase().includes(q.toLowerCase());
const selectFilter: FilterFn<unknown> = (row, id, picked: string[]) =>
    picked.includes(String(row.getValue<CellValue>(id) ?? ""));

export interface UseDataGridArgs<R> {
    columns: DataGridColumn<R>[];
    rows: R[];
    rowKey: (row: R) => string;
    onSelectionChange?: (keys: string[]) => void;
    dense?: boolean;
}

/** Encapsulates TanStack Table state, column order/sizing sync, and selection callbacks for DataGrid. */
export function useDataGridState<R>({ columns, rows, rowKey, onSelectionChange, dense }: UseDataGridArgs<R>) {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [globalFilter, setGlobalFilter] = React.useState("");
    const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
    const [isDense, setIsDense] = React.useState(Boolean(dense));
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>(() =>
        Object.fromEntries(columns.filter(c => c.defaultHidden).map(c => [c.id, false]))
    );
    const defaultOrder = React.useMemo<ColumnOrderState>(
        () => [...(onSelectionChange ? ["__select"] : []), ...columns.map(c => c.id)],
        [columns, onSelectionChange]
    );
    const [columnOrder, setColumnOrder] = React.useState<ColumnOrderState>(defaultOrder);
    const [columnSizing, setColumnSizing] = React.useState<ColumnSizingState>({});

    React.useEffect(() => setIsDense(Boolean(dense)), [dense]);
    React.useEffect(() => {
        setColumnOrder(prev => {
            const valid = new Set(defaultOrder);
            const kept = prev.filter(id => valid.has(id));
            const added = defaultOrder.filter(id => !kept.includes(id));
            const next = [...(kept.includes("__select") ? ["__select"] : []), ...kept.filter(id => id !== "__select"), ...added.filter(id => id !== "__select")];
            if (added.includes("__select")) next.unshift("__select");
            return next.join(",") === prev.join(",") ? prev : next;
        });
    }, [defaultOrder]);

    const moveColumn = React.useCallback((fromId: string, toId: string): void => {
        if (fromId === toId || fromId === "__select" || toId === "__select") return;
        setColumnOrder(prev => {
            const list = prev.length ? [...prev] : [...defaultOrder];
            const fromIdx = list.indexOf(fromId);
            const toIdx = list.indexOf(toId);
            if (fromIdx < 0 || toIdx < 0) return list;
            list.splice(fromIdx, 1);
            list.splice(toIdx, 0, fromId);
            return list;
        });
    }, [defaultOrder]);

    const moveColumnStep = React.useCallback((colId: string, dir: -1 | 1): void => {
        setColumnOrder(prev => {
            const list = prev.length ? [...prev] : [...defaultOrder];
            const idx = list.indexOf(colId);
            const targetIdx = idx + dir;
            if (idx < 0 || targetIdx < 0 || targetIdx >= list.length || list[targetIdx] === "__select") return list;
            [list[idx], list[targetIdx]] = [list[targetIdx], list[idx]];
            return list;
        });
    }, [defaultOrder]);

    const defs = React.useMemo<ColumnDef<R>[]>(
        () => [
            ...(onSelectionChange
                ? [
                      {
                          id: "__select",
                          // Fixed: just the checkbox. Its own min/max so defaultColumn.minSize (64) does not widen it.
                          size: SELECT_COL_WIDTH,
                          minSize: SELECT_COL_WIDTH,
                          maxSize: SELECT_COL_WIDTH,
                          enableResizing: false,
                          enableSorting: false,
                          enableHiding: false,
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
                                  onChange={row.getToggleSelectedHandler()}
                                  onClick={e => e.stopPropagation()}
                                  slotProps={{ input: { "aria-label": `Select row ${row.id}` } }}
                              />
                          ),
                      } satisfies ColumnDef<R>,
                  ]
                : []),
            ...columns.map(
                (c): ColumnDef<R> => ({
                    id: c.id,
                    accessorFn: c.value,
                    header: c.header,
                    size: c.width,
                    // A declared width below the default minimum (e.g. a narrow "#" column) is honoured.
                    minSize: c.width ? Math.min(c.width, DEFAULT_MIN_WIDTH) : undefined,
                    meta: { grow: c.grow ?? true },
                    enableSorting: c.sortable ?? true,
                    enableHiding: c.hideable ?? true,
                    enableColumnFilter: c.filter !== "none",
                    filterFn: (c.filter === "select" ? selectFilter : textFilter) as FilterFn<R>,
                    cell: ({ row }) => (c.cell ? c.cell(row.original) : (c.value(row.original) ?? "")),
                })
            ),
        ],
        [columns, onSelectionChange]
    );

    const table = useReactTable({
        data: rows,
        columns: defs,
        state: { sorting, columnFilters, globalFilter, rowSelection, columnVisibility, columnOrder, columnSizing },
        getRowId: rowKey,
        columnResizeMode: "onChange",
        enableColumnResizing: true,
        defaultColumn: { minSize: DEFAULT_MIN_WIDTH, size: 140, maxSize: 600 },
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onGlobalFilterChange: setGlobalFilter,
        onRowSelectionChange: setRowSelection,
        onColumnVisibilityChange: setColumnVisibility,
        onColumnOrderChange: setColumnOrder,
        onColumnSizingChange: setColumnSizing,
        globalFilterFn: textFilter as FilterFn<R>,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
    });

    React.useEffect(() => onSelectionChange?.(Object.keys(rowSelection).filter(k => rowSelection[k])), [rowSelection, onSelectionChange]);

    return {
        table,
        columnFilters,
        globalFilter,
        setGlobalFilter,
        isDense,
        setIsDense,
        defaultOrder,
        columnOrder,
        setColumnOrder,
        columnSizing,
        setColumnSizing,
        moveColumn,
        moveColumnStep,
    };
}
