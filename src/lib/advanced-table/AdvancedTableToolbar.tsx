import { Box, Stack, Typography } from "@mui/material";
import type { Table } from "@tanstack/react-table";
import type * as React from "react";

import { SearchField, SPACE } from "../index";
import { ColumnsMenu, defaultColumnLabel } from "../table-core/ColumnsMenu";

export interface AdvancedTableToolbarProps<R> {
    table: Table<R>;
    /** Search box bound to the table's global filter. Default true. */
    search?: boolean;
    searchPlaceholder?: string;
    /** "Columns" button (show, hide, reorder). Default true. */
    columns?: boolean;
    /** Row count ("120 of 1,240 rows"). Default true. */
    count?: boolean;
    /** After the count (status chips). */
    start?: React.ReactNode;
    /** Before the Columns button (export, group-by). */
    end?: React.ReactNode;
}

/** The row count text: filtered of total, or the server's `rowCount` with manual pagination. */
export function rowCountLabel<R>(table: Table<R>): string {
    const total = table.getRowCount();
    const shown = table.options.manualPagination || table.options.manualFiltering ? total : table.getFilteredRowModel().rows.length;
    const all = table.options.manualPagination ? total : table.getCoreRowModel().rows.length;
    const noun = all === 1 ? "row" : "rows";
    return shown === all ? `${all.toLocaleString()} ${noun}` : `${shown.toLocaleString()} of ${all.toLocaleString()} ${noun}`;
}

/** Search, row count, app slots and the Columns menu, for AdvancedTable's `toolbar`. */
export function AdvancedTableToolbar<R>({
    table,
    search = true,
    searchPlaceholder = "Search",
    columns = true,
    count = true,
    start,
    end,
}: AdvancedTableToolbarProps<R>): React.ReactElement {
    const query = table.getState().globalFilter;
    return (
        <Stack direction="row" spacing={SPACE.sm} alignItems="center" minWidth={0}>
            {search && (
                <Box flex="0 1 280px" minWidth={160}>
                    <SearchField value={typeof query === "string" ? query : ""} onChange={v => table.setGlobalFilter(v)} placeholder={searchPlaceholder} size="sm" />
                </Box>
            )}
            {count && (
                <Typography variant="caption" color="text.secondary" noWrap flexShrink={0} aria-live="polite">
                    {rowCountLabel(table)}
                </Typography>
            )}
            {start}
            <Box flex={1} />
            {end}
            {columns && (
                <ColumnsMenu
                    table={table}
                    labelOf={c => c.columnDef.meta?.label ?? defaultColumnLabel(c)}
                    onMoveColumn={(id, dir) => {
                        const order = table.getState().columnOrder.length ? [...table.getState().columnOrder] : table.getAllLeafColumns().map(c => c.id);
                        const i = order.indexOf(id);
                        const j = i + dir;
                        if (i < 0 || j < 0 || j >= order.length) return;
                        [order[i], order[j]] = [order[j], order[i]];
                        table.setColumnOrder(order);
                    }}
                    onResetAll={() => table.resetColumnOrder()}
                />
            )}
        </Stack>
    );
}
