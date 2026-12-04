import { Box, Stack, TableCell, TableHead, TableRow, TableSortLabel } from "@mui/material";
import { flexRender } from "@tanstack/react-table";
import type { Header, Table } from "@tanstack/react-table";
import type * as React from "react";

import { SELECT_COLUMN_ID } from "./columns";
import { headerPin, pinProps } from "./pinning";
import type { PinInfo } from "./pinning";
import { SPACE } from "../index";
import { ColumnFilter } from "../table-core/ColumnFilter";
import { ColumnResizer } from "../table-core/ColumnResizer";
import { justifyFor } from "../table-core/align";

/** The name used for a column's filter title and resize handle. */
export function headerLabel<R>(h: Header<R, unknown>): string {
    const header = h.column.columnDef.header;
    return h.column.columnDef.meta?.label ?? (typeof header === "string" ? header : h.column.id);
}

interface HeadCellProps<R> {
    header: Header<R, unknown>;
    table: Table<R>;
    pin?: PinInfo;
    width: number;
    /** Columns it spans, leaving out grouped columns (they are not drawn). */
    span: number;
}

function HeadCell<R>({ header: h, table, pin, width, span }: HeadCellProps<R>): React.ReactElement {
    const { className, style } = pinProps(pin);
    const group = h.subHeaders.length > 0;
    const classes = [className, group && "vsui-head-group"].filter(Boolean).join(" ") || undefined;
    if (h.isPlaceholder) return <TableCell colSpan={span} className={classes} style={style} />;
    if (group || h.column.id === SELECT_COLUMN_ID) {
        return (
            <TableCell colSpan={span} padding={group ? "normal" : "checkbox"} className={classes} style={style}>
                {flexRender(h.column.columnDef.header, h.getContext())}
            </TableCell>
        );
    }
    const meta = h.column.columnDef.meta;
    const sorted = h.column.getIsSorted();
    const label = headerLabel(h);
    return (
        <TableCell align={meta?.align} sortDirection={sorted || false} className={classes} style={style}>
            <Stack direction="row" alignItems="center" spacing={SPACE.xs} width="100%" minWidth={0}>
                <Box display="flex" alignItems="center" flex={1} minWidth={0} justifyContent={justifyFor(meta?.align)}>
                    {h.column.getCanSort() ? (
                        <TableSortLabel active={Boolean(sorted)} direction={sorted || "asc"} onClick={h.column.getToggleSortingHandler()}>
                            {flexRender(h.column.columnDef.header, h.getContext())}
                        </TableSortLabel>
                    ) : (
                        flexRender(h.column.columnDef.header, h.getContext())
                    )}
                </Box>
                {h.column.getCanFilter() && meta?.filter !== "none" && (
                    <ColumnFilter column={h.column} kind={meta?.filter === "select" ? "select" : "text"} header={label} />
                )}
            </Stack>
            {h.column.getCanResize() && (
                <ColumnResizer header={h} size={width} label={label} onResize={(id, w) => table.setColumnSizing(prev => ({ ...prev, [id]: w }))} />
            )}
        </TableCell>
    );
}

export interface AdvancedTableHeadProps<R> {
    table: Table<R>;
    pins: Record<string, PinInfo>;
    sizeOf: (colId: string, base: number) => number;
}

/** Every header row (multi-level headers have several), sticky at the top. */
export function AdvancedTableHead<R>({ table, pins, sizeOf }: AdvancedTableHeadProps<R>): React.ReactElement {
    return (
        <TableHead>
            {table.getHeaderGroups().map(hg => (
                <TableRow key={hg.id}>
                    {hg.headers.map(h => {
                        // Grouped columns are not drawn, so their headers go and group headers span fewer columns.
                        const span = h.colSpan - h.getLeafHeaders().filter(l => l.subHeaders.length === 0 && l.column.getIsGrouped()).length;
                        if (span <= 0) return null;
                        return <HeadCell key={h.id} header={h} span={span} table={table} pin={headerPin(h, pins)} width={sizeOf(h.column.id, h.getSize())} />;
                    })}
                </TableRow>
            ))}
        </TableHead>
    );
}
