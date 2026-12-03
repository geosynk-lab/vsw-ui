import { Box, GlobalStyles, LinearProgress, Table as MuiTable, TableBody, TableCell, TableContainer, TableRow } from "@mui/material";
import type { Row, Table } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import * as React from "react";

import { AdvancedTableHead } from "./AdvancedTableHead";
import { AdvancedTableRow } from "./AdvancedTableRow";
import { ADVANCED_TABLE_RULES } from "./advancedTable.theme";
import { pinOffsets } from "./pinning";
import { tableStateView } from "../components/feedback/tableState";
import { ROW_HEIGHT_PX, useRowHeightPx } from "../index";
import type { ControlSize, TableStateProps } from "../index";
import { useGridWidths } from "../table-core/useGridWidths";
import "./types";

export interface AdvancedTableProps<R> extends Omit<TableStateProps, "loading"> {
    /** The table from `useAdvancedTable`. The app owns its state (sorting, grouping, pinning, paging, selection). */
    table: Table<R>;
    /** Accessible name of the table. */
    label: string;
    /** Scroll-area height in px, or "fill" to take the parent's height (the parent must be a flex column or have a height). Default 420. */
    height?: number | "fill";
    /** sm rows 28px · md rows 36px (default). Rows grow to 44px under touch density. */
    size?: ControlSize;
    /** @deprecated Use `size`. */
    density?: ControlSize;
    /** Alternating row backgrounds. */
    banded?: boolean;
    /** Columns stretch to the table's width, in proportion to their size; `meta.grow: false` keeps a width. */
    fill?: boolean;
    /** Draws only the rows in view, so thousands are fine. Default true; off when `renderSubComponent` is set. */
    virtual?: boolean;
    /** A leaf row was clicked (or Enter). Group rows open and close instead. */
    onRowClick?: (row: Row<R>) => void;
    /** Highlighted row id (e.g. the feature shown on the map). */
    activeKey?: string;
    /** @deprecated Use `activeKey`. */
    activeRowId?: string;
    /** Server data is loading: a bar over the rows, which dim. */
    loading?: boolean;
    /** Full-width content under an expanded row (details, a chart). Needs `getRowCanExpand` on the table. */
    renderSubComponent?: (row: Row<R>) => React.ReactNode;
    /** Above the table (AdvancedTableToolbar). */
    toolbar?: React.ReactNode;
    /** Below the table (AdvancedTablePagination, totals). */
    footer?: React.ReactNode;
    className?: string;
}

/**
 * Draws any TanStack table in the vsw-ui look: multi-level headers, pinned columns, group rows with aggregates,
 * tree rows, sorting, filters, resizing, virtual rows and server data. For a plain list of records use DataGrid.
 */
export function AdvancedTable<R>({
    table,
    label,
    height = 420,
    size,
    density: densityProp,
    banded = false,
    fill = false,
    virtual = true,
    onRowClick,
    activeKey,
    activeRowId,
    loading = false,
    error,
    empty,
    renderSubComponent,
    toolbar,
    footer,
    emptyTitle = "No rows",
    className,
}: AdvancedTableProps<R>): React.ReactElement {
    const state = table.getState();
    const rows = table.getRowModel().rows;
    // Same order the header and row cells use: pinned left, centre, pinned right (getVisibleLeafColumns ignores pinning).
    // Grouped columns are not drawn: the group's value shows in the label column, its rows indented under it.
    const leafCols = [...table.getLeftVisibleLeafColumns(), ...table.getCenterVisibleLeafColumns(), ...table.getRightVisibleLeafColumns()].filter(
        c => !c.getIsGrouped()
    );
    const { scrollRef, setScroll, sizeOf, tableWidth } = useGridWidths(table, state.columnSizing, fill, leafCols);
    const pins = pinOffsets(leafCols.map(c => ({ id: c.id, pinned: c.getIsPinned(), width: sizeOf(c.id, c.getSize()) })));
    // The column that carries the indent and expander: tree data, or grouping (it then also shows the group's value).
    const labelColumnId = table.options.getSubRows || state.grouping.length > 0 ? leafCols.find(c => !c.id.startsWith("__"))?.id : undefined;
    const isVirtual = virtual && !renderSubComponent;
    const density = size ?? densityProp ?? "md";
    const active = activeKey ?? activeRowId;
    const rowHeight = useRowHeightPx(ROW_HEIGHT_PX.table[density]);
    const virtualizer = useVirtualizer({
        count: isVirtual ? rows.length : 0,
        getScrollElement: () => scrollRef.current,
        estimateSize: () => rowHeight,
        overscan: 12,
    });
    React.useEffect(() => virtualizer.measure(), [rowHeight, virtualizer]); // size change, touch density
    const items = isVirtual ? virtualizer.getVirtualItems() : rows.map((_, index) => ({ index, start: 0, end: 0 }));
    const padTop = isVirtual ? (items[0]?.start ?? 0) : 0;
    const padBottom = isVirtual ? virtualizer.getTotalSize() - (items.at(-1)?.end ?? 0) : 0;
    const colCount = leafCols.length;
    const filtered = state.columnFilters.length > 0 || Boolean(state.globalFilter);
    const classes = ["vsui-table-core", "vsui-advanced-table", height === "fill" && "vsui-fill", banded && "vsui-banded", className];

    const spacer = (h: number) =>
        h > 0 && (
            <TableRow>
                <TableCell colSpan={colCount} className="vsui-grid-spacer" style={{ height: h }} />
            </TableRow>
        );

    return (
        <Box className={classes.filter(Boolean).join(" ")}>
            <GlobalStyles styles={ADVANCED_TABLE_RULES} />
            {toolbar}
            {error && tableStateView({ error, hasRows: true })}
            <Box className="vsui-adv-frame" hidden={Boolean(error)}>
                {loading && <LinearProgress className="vsui-adv-loading" aria-label="Loading rows" />}
                <TableContainer ref={setScroll} className="vsui-grid-scroll" style={height === "fill" ? undefined : { height }}>
                    <MuiTable size={density === "sm" ? "small" : "medium"} aria-label={label} aria-busy={loading || undefined} style={{ width: tableWidth }}>
                        <colgroup>
                            {leafCols.map(c => (
                                <col key={c.id} style={{ width: sizeOf(c.id, c.getSize()) }} />
                            ))}
                        </colgroup>
                        <AdvancedTableHead table={table} pins={pins} sizeOf={sizeOf} />
                        <TableBody>
                            {spacer(padTop)}
                            {rows.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={colCount}>
                                        {tableStateView({ loading, empty, emptyTitle, hasRows: false, filtered })}
                                    </TableCell>
                                </TableRow>
                            )}
                            {items.map(vi => {
                                const row = rows[vi.index];
                                return (
                                    <AdvancedTableRow
                                        key={row.id}
                                        row={row}
                                        index={vi.index}
                                        pins={pins}
                                        labelColumnId={labelColumnId}
                                        active={row.id === active}
                                        onRowClick={onRowClick}
                                        renderSubComponent={renderSubComponent}
                                        colCount={colCount}
                                    />
                                );
                            })}
                            {spacer(padBottom)}
                        </TableBody>
                    </MuiTable>
                </TableContainer>
            </Box>
            {footer}
        </Box>
    );
}
