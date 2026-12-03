import { Box, Stack, Typography } from "@mui/material";
import type { Table } from "@tanstack/react-table";
import type * as React from "react";

import { IconButton, Select, SPACE } from "../index";

export interface AdvancedTablePaginationProps<R> {
    table: Table<R>;
    /** Choices for rows per page. Default 25, 50, 100. */
    pageSizes?: number[];
}

/** "1–50 of 1,240", given the page and the total. */
export function pageRangeLabel(pageIndex: number, pageSize: number, total: number): string {
    if (total === 0) return "0 of 0";
    const from = pageIndex * pageSize + 1;
    const to = Math.min(total, (pageIndex + 1) * pageSize);
    return `${from.toLocaleString()}–${to.toLocaleString()} of ${total.toLocaleString()}`;
}

/**
 * Rows per page, the range shown and previous / next. Works with client paging (`getPaginationRowModel`) and
 * server paging (`manualPagination` plus `rowCount`).
 */
export function AdvancedTablePagination<R>({ table, pageSizes = [25, 50, 100] }: AdvancedTablePaginationProps<R>): React.ReactElement {
    const { pageIndex, pageSize } = table.getState().pagination;
    return (
        <Stack direction="row" spacing={SPACE.sm} alignItems="center" justifyContent="flex-end">
            <Box width={200} flex="none">
                <Select
                    label="Rows per page"
                    layout="inline"
                    size="sm"
                    options={pageSizes.map(n => ({ value: String(n), label: String(n) }))}
                    value={String(pageSize)}
                    onChange={v => table.setPageSize(Number(v))}
                />
            </Box>
            <Typography variant="caption" color="text.secondary" noWrap flexShrink={0} aria-live="polite">
                {pageRangeLabel(pageIndex, pageSize, table.getRowCount())}
            </Typography>
            <Stack direction="row" spacing={SPACE.xs}>
                <IconButton icon="previous" size="sm" label="Previous page" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()} />
                <IconButton icon="next" size="sm" label="Next page" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()} />
            </Stack>
        </Stack>
    );
}
