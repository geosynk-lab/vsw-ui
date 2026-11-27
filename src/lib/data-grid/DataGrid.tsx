import { GlobalStyles, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { flexRender } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import * as React from "react";

import { ColumnsMenu } from "./ColumnsMenu";
import { GridHeaderCell } from "./GridHeaderCell";
import { GridSettingsMenu } from "./GridSettingsMenu";
import { DATA_GRID_RULES } from "./dataGrid.theme";
import type { DataGridColumn } from "./types";
import { useDataGridState } from "./useDataGridState";
import { Chip, EmptyState, SearchField, SPACE } from "../index";

export interface DataGridProps<R> {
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
    /** sm rows 28px (default 36px). */
    dense?: boolean;
    /** Alternating zebra-banded row backgrounds (can also be toggled in Table settings). */
    banded?: boolean;
    /** Height of the scroll area in px. Rows are virtualised, so thousands are fine. Default 420. */
    height?: number;
    /** Shows the search box. Default true. */
    search?: boolean;
    /** Extra controls on the toolbar's right (export button…). */
    toolbarEnd?: React.ReactNode;
    emptyTitle?: string;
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
    dense,
    banded = false,
    height = 420,
    search = true,
    toolbarEnd,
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
    } = useDataGridState({ columns, rows, rowKey, onSelectionChange, dense });

    const visibleRows = table.getRowModel().rows;
    const scrollRef = React.useRef<HTMLDivElement>(null);
    const rowHeight = isDense ? 28 : 36;
    const virtual = useVirtualizer({
        count: visibleRows.length,
        getScrollElement: () => scrollRef.current,
        estimateSize: () => rowHeight,
        overscan: 12,
    });
    const items = virtual.getVirtualItems();
    const padTop = items[0]?.start ?? 0;
    const padBottom = virtual.getTotalSize() - (items.at(-1)?.end ?? 0);
    const colCount = table.getVisibleLeafColumns().length;
    const headerOf = (id: string): string => columns.find(c => c.id === id)?.header ?? id;
    const hasCustomOrder = columnOrder.join(",") !== defaultOrder.join(",");
    const hasCustomSizing = Object.keys(columnSizing).length > 0;

    return (
        <Stack spacing={SPACE.sm} className={["vsui-data-grid", isBanded && "vsui-banded", className].filter(Boolean).join(" ")}>
            <GlobalStyles styles={DATA_GRID_RULES} />
            <Stack direction="row" spacing={SPACE.sm} alignItems="center" useFlexGap flexWrap="wrap">
                {search && (
                    <Stack flex={1} minWidth={160} maxWidth={320}>
                        <SearchField value={globalFilter} onChange={setGlobalFilter} placeholder={`Search ${label.toLowerCase()}`} />
                    </Stack>
                )}
                <Typography variant="caption" className="vsui-muted" flex={search ? undefined : 1}>
                    {visibleRows.length === rows.length ? `${rows.length} rows` : `${visibleRows.length} of ${rows.length} rows`}
                </Typography>
                <Stack direction="row" spacing={SPACE.sm} marginInlineStart="auto" alignItems="center" useFlexGap flexWrap="wrap">
                    {toolbarEnd}
                    <ColumnsMenu table={table} columns={columns} onMoveColumn={moveColumnStep} onResetAll={() => setColumnOrder(defaultOrder)} />
                    <GridSettingsMenu
                        table={table}
                        dense={isDense}
                        onDenseChange={setIsDense}
                        banded={isBanded}
                        onBandedChange={setIsBanded}
                        hasCustomOrder={hasCustomOrder}
                        onResetOrder={() => setColumnOrder(defaultOrder)}
                        hasCustomSizing={hasCustomSizing}
                        onResetSizing={() => setColumnSizing({})}
                    />
                </Stack>
            </Stack>

            {columnFilters.length > 0 && (
                <Stack direction="row" spacing={SPACE.xs} useFlexGap flexWrap="wrap" alignItems="center">
                    {columnFilters.map(f => (
                        <Chip
                            key={f.id}
                            label={`${headerOf(f.id)}: ${Array.isArray(f.value) ? (f.value as string[]).join(", ") : String(f.value as string)}`}
                            onRemove={() => table.getColumn(f.id)?.setFilterValue(undefined)}
                        />
                    ))}
                    <Chip label="Clear all" icon="clear" onClick={() => table.resetColumnFilters()} />
                </Stack>
            )}

            {rows.length === 0 ? (
                <EmptyState title={emptyTitle} />
            ) : (
                <TableContainer ref={scrollRef} className="vsui-grid-scroll" style={{ height }}>
                    <Table
                        stickyHeader
                        size={isDense ? "small" : "medium"}
                        aria-label={label}
                        aria-rowcount={visibleRows.length}
                        style={{ width: table.getTotalSize() }}
                    >
                        <TableHead>
                            {table.getHeaderGroups().map(hg => (
                                <TableRow key={hg.id}>
                                    {hg.headers.map(h => (
                                        <GridHeaderCell
                                            key={h.id}
                                            header={h}
                                            def={columns.find(c => c.id === h.column.id)}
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
                                    <TableRow
                                        key={row.id}
                                        hover={Boolean(onRowClick)}
                                        selected={row.getIsSelected() || row.id === activeKey}
                                        tabIndex={onRowClick ? 0 : undefined}
                                        onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                                        onKeyDown={
                                            onRowClick
                                                ? e => {
                                                      if (e.key === "Enter" || e.key === " ") {
                                                          e.preventDefault();
                                                          onRowClick(row.original);
                                                      }
                                                  }
                                                : undefined
                                        }
                                        className={[onRowClick && "vsui-clickable", vi.index % 2 === 1 && "vsui-row-odd"].filter(Boolean).join(" ") || undefined}
                                    >
                                        {row.getVisibleCells().map(cell => {
                                            const colDef = columns.find(c => c.id === cell.column.id);
                                            const raw = colDef && !colDef.cell ? colDef.value(row.original) : null;
                                            const cellTitle = typeof raw === "string" || typeof raw === "number" ? String(raw) : undefined;
                                            return (
                                                <TableCell
                                                    key={cell.id}
                                                    align={colDef?.align}
                                                    title={cellTitle}
                                                    padding={cell.column.id === "__select" ? "checkbox" : "normal"}
                                                    style={{ width: cell.column.getSize(), maxWidth: cell.column.getSize() }}
                                                >
                                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                                </TableCell>
                                            );
                                        })}
                                    </TableRow>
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
