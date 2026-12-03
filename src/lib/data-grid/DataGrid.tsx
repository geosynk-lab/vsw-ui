import { Box, GlobalStyles, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { useVirtualizer } from "@tanstack/react-virtual";
import * as React from "react";

import { GridBodyRow } from "./GridBodyRow";
import { GridHeaderCell } from "./GridHeaderCell";
import { GridToolbar } from "./GridToolbar";
import { DATA_GRID_RULES } from "./dataGrid.theme";
import type { CellEditValue, DataGridColumn } from "./types";
import { useCellEditing } from "./useCellEditing";
import { useDataGridState } from "./useDataGridState";
import { tableStateView } from "../components/feedback/tableState";
import { BusyLine, EmptyState, ROW_HEIGHT_PX, SPACE, useRowHeightPx } from "../index";
import type { ControlSize, TableStateProps } from "../index";
import { useGridWidths } from "../table-core/useGridWidths";

export interface DataGridProps<R> extends TableStateProps {
    /** Accessible name of the table. */
    label: string;
    columns: DataGridColumn<R>[];
    rows: R[];
    rowKey: (row: R) => string;
    onRowClick?: (row: R) => void;
    /** Highlighted row (e.g. the one shown on the map). */
    activeKey?: string;
    /** Checkbox column; reports selected keys. */
    onSelectionChange?: (keys: string[]) => void;
    /** sm rows 28px · md rows 36px (default). Rows grow to 44px under touch density. */
    size?: ControlSize;
    /** @deprecated Use `size="sm"`. */
    dense?: boolean;
    /** Alternating zebra-banded row backgrounds (can also be toggled in Table settings). */
    banded?: boolean;
    /** Height of the scroll area in px. Rows are virtualised, so thousands are fine. Default 420. */
    height?: number;
    /** Shows the search box. Default true. */
    search?: boolean;
    /** Extra controls on the toolbar's right (export button…). */
    toolbarEnd?: React.ReactNode;
    /** Content right after the row count (status chips such as "Isolated: 3"). */
    toolbarStart?: React.ReactNode;
    /** App settings in the "Table settings" popover, under Banded rows (e.g. a Units select). */
    settingsExtra?: React.ReactNode;
    /** Columns stretch to the grid's width, in proportion to their `width`; widths the user dragged are kept. */
    fill?: boolean;
    /**
     * Saves an edited cell (columns with `edit`). Reject to show the error in the cell and put the old value back.
     * The grid does not change `rows`: update them here.
     */
    onCellEdit?: (row: R, columnId: string, value: CellEditValue) => void | Promise<void>;
    className?: string;
}

/** A data table with sort, per-column filters, show / hide columns, search and virtual rows (TanStack Table). */
export function DataGrid<R>({
    label,
    columns,
    rows,
    rowKey,
    onRowClick,
    activeKey,
    onSelectionChange,
    size,
    dense,
    loading,
    error,
    empty,
    banded = false,
    height = 420,
    search = true,
    toolbarEnd,
    toolbarStart,
    settingsExtra,
    fill = false,
    onCellEdit,
    emptyTitle = "No rows",
    className,
}: DataGridProps<R>): React.ReactElement {
    const [isBanded, setIsBanded] = React.useState(banded);
    const [dragColId, setDragColId] = React.useState<string | null>(null);
    const [dropColId, setDropColId] = React.useState<string | null>(null);

    React.useEffect(() => setIsBanded(banded), [banded]);
    const {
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
    } = useDataGridState({ columns, rows, rowKey, onSelectionChange, dense: size ? size === "sm" : dense });

    const visibleRows = table.getRowModel().rows;
    const rootRef = React.useRef<HTMLDivElement>(null);
    const { scrollRef, setScroll, sizeOf, tableWidth } = useGridWidths(table, columnSizing, fill);
    const hintId = React.useId();
    const rowHeight = useRowHeightPx(ROW_HEIGHT_PX.table[isDense ? "sm" : "md"]);
    const stateView = tableStateView({ loading, error, empty, emptyTitle, hasRows: rows.length > 0 });
    const virtual = useVirtualizer({
        count: visibleRows.length,
        getScrollElement: () => scrollRef.current,
        estimateSize: () => rowHeight,
        overscan: 12,
    });
    React.useEffect(() => virtual.measure(), [rowHeight, virtual]); // dense toggle, touch density
    const items = virtual.getVirtualItems();
    const padTop = items[0]?.start ?? 0;
    const padBottom = virtual.getTotalSize() - (items.at(-1)?.end ?? 0);
    const leafCols = table.getVisibleLeafColumns();
    const colCount = leafCols.length;
    const edit = useCellEditing({
        columns,
        rows: visibleRows,
        colIds: leafCols.map(c => c.id),
        onCellEdit,
        scrollToIndex: i => virtual.scrollToIndex(i),
        rootRef,
    });

    return (
        <Stack ref={rootRef} spacing={SPACE.sm} className={["vsui-table-core vsui-data-grid", isBanded && "vsui-banded", className].filter(Boolean).join(" ")}>
            <GlobalStyles styles={DATA_GRID_RULES} />
            {onCellEdit && (
                <>
                    <Box component="span" id={hintId} hidden>
                        Press Enter to edit
                    </Box>
                    <Box component="span" role="status" className="vsui-grid-live">
                        {edit.announcement}
                    </Box>
                </>
            )}
            <GridToolbar
                table={table}
                columns={columns}
                label={label}
                search={search}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
                columnFilters={columnFilters}
                rowCount={rows.length}
                visibleCount={visibleRows.length}
                toolbarStart={toolbarStart}
                toolbarEnd={toolbarEnd}
                onMoveColumn={moveColumnStep}
                settings={{
                    dense: isDense,
                    onDenseChange: setIsDense,
                    banded: isBanded,
                    onBandedChange: setIsBanded,
                    hasCustomOrder: columnOrder.join(",") !== defaultOrder.join(","),
                    onResetOrder: () => setColumnOrder(defaultOrder),
                    hasCustomSizing: Object.keys(columnSizing).length > 0,
                    onResetSizing: () => setColumnSizing({}),
                    extra: settingsExtra,
                }}
            />

            {stateView ?? (
                <TableContainer ref={setScroll} className="vsui-grid-scroll" style={{ height }}>
                    <BusyLine open={Boolean(loading)} label="Loading rows…" />
                    <Table
                        stickyHeader
                        size={isDense ? "small" : "medium"}
                        aria-label={label}
                        aria-rowcount={visibleRows.length}
                        aria-busy={loading || undefined}
                        style={{ width: tableWidth }}
                    >
                        <TableHead>
                            {table.getHeaderGroups().map(hg => (
                                <TableRow key={hg.id}>
                                    {hg.headers.map(h => (
                                        <GridHeaderCell
                                            key={h.id}
                                            header={h}
                                            def={columns.find(c => c.id === h.column.id)}
                                            size={sizeOf(h.column.id, h.getSize())}
                                            dragColId={dragColId}
                                            dropColId={dropColId}
                                            onDragStart={setDragColId}
                                            onDragOverCol={setDropColId}
                                            onDragLeaveCol={id => setDropColId(prev => (prev === id ? null : prev))}
                                            onDropCol={id => {
                                                if (dragColId) moveColumn(dragColId, id);
                                                setDragColId(null);
                                                setDropColId(null);
                                            }}
                                            onDragEnd={() => {
                                                setDragColId(null);
                                                setDropColId(null);
                                            }}
                                            onResizeBy={(colId, width) => setColumnSizing(prev => ({ ...prev, [colId]: width }))}
                                        />
                                    ))}
                                </TableRow>
                            ))}
                        </TableHead>
                        <TableBody>
                            {padTop > 0 && (
                                <TableRow>
                                    <TableCell colSpan={colCount} className="vsui-grid-spacer" style={{ height: padTop }} />
                                </TableRow>
                            )}
                            {visibleRows.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={colCount}>
                                        <EmptyState icon="search" title="No rows match" description="Change the search or clear the filters." />
                                    </TableCell>
                                </TableRow>
                            )}
                            {items.map(vi => {
                                const row = visibleRows[vi.index];
                                return (
                                    <GridBodyRow
                                        key={row.id}
                                        row={row}
                                        index={vi.index}
                                        columns={columns}
                                        active={row.id === activeKey}
                                        onRowClick={onRowClick}
                                        edit={edit}
                                        sizeOf={sizeOf}
                                        hintId={hintId}
                                    />
                                );
                            })}
                            {padBottom > 0 && (
                                <TableRow>
                                    <TableCell colSpan={colCount} className="vsui-grid-spacer" style={{ height: padBottom }} />
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Stack>
    );
}
