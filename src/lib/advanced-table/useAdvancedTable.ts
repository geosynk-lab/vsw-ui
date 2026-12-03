import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import type { RowData, Table, TableOptions } from "@tanstack/react-table";

import { SELECT_COLUMN_ID } from "./columns";

/** TanStack's table options; `getCoreRowModel` is optional because the hook supplies it. */
export type AdvancedTableOptions<R extends RowData> = Omit<TableOptions<R>, "getCoreRowModel"> &
    Partial<Pick<TableOptions<R>, "getCoreRowModel">>;

/**
 * TanStack's `useReactTable` with vsw-ui defaults: the core row model, live column resizing, and the same column
 * widths as DataGrid (min 64, default 140, max 600). Anything passed overrides a default. Add the row models for
 * the features you use (`getSortedRowModel`, `getGroupedRowModel`, `getExpandedRowModel`, `getPaginationRowModel`…).
 * A `selectColumn()` starts pinned left, so grouping (which moves grouped columns to the front) never moves it.
 */
export function useAdvancedTable<R extends RowData>(options: AdvancedTableOptions<R>): Table<R> {
    const hasSelect = options.columns.some(c => c.id === SELECT_COLUMN_ID);
    const left = options.initialState?.columnPinning?.left ?? [];
    const initialState =
        hasSelect && !left.includes(SELECT_COLUMN_ID)
            ? { ...options.initialState, columnPinning: { ...options.initialState?.columnPinning, left: [SELECT_COLUMN_ID, ...left] } }
            : options.initialState;
    return useReactTable<R>({
        getCoreRowModel: getCoreRowModel(),
        columnResizeMode: "onChange",
        enableColumnResizing: true,
        ...options,
        initialState,
        defaultColumn: { minSize: 64, size: 140, maxSize: 600, ...options.defaultColumn },
    });
}
