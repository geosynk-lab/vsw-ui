import { Checkbox as MuiCheckbox, GlobalStyles, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel, Typography } from "@mui/material";
import {
    flexRender,
    getCoreRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";
import type { ColumnDef, ColumnFiltersState, FilterFn, RowSelectionState, SortingState, VisibilityState } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import * as React from "react";

import { Chip, COLOR, EmptyState, RADIUS_ROLE, SearchField, SPACE } from "../index";
import { ColumnFilter } from "./ColumnFilter";
import { ColumnsMenu } from "./ColumnsMenu";
import type { CellValue, DataGridColumn } from "./types";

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
    /** Height of the scroll area in px. Rows are virtualised, so thousands are fine. Default 420. */
    height?: number;
    /** Shows the search box. Default true. */
    search?: boolean;
    /** Extra controls on the toolbar's right (export button…). */
    toolbarEnd?: React.ReactNode;
    emptyTitle?: string;
    className?: string;
}

const DATA_GRID_RULES = {
    ".vsui-grid-spacer": { padding: 0, border: 0 },
    // One line per cell: rows keep a fixed height, which virtual scrolling needs.
    ".vsui-data-grid .MuiTableCell-body": { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 320 },
    ".vsui-data-grid .MuiTableCell-head": { whiteSpace: "nowrap" },
    ".vsui-grid-scroll": { border: `1px solid ${COLOR.border.primary}`, borderRadius: RADIUS_ROLE.surface },
} as const;

const textFilter: FilterFn<unknown> = (row, id, q: string) => String(row.getValue<CellValue>(id) ?? "").toLowerCase().includes(q.toLowerCase());
const selectFilter: FilterFn<unknown> = (row, id, picked: string[]) => picked.includes(String(row.getValue<CellValue>(id) ?? ""));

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
    height = 420,
    search = true,
    toolbarEnd,
    emptyTitle = "No rows",
    className,
}: DataGridProps<R>): React.ReactElement {
    const [sorting, setSorting] = React.useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
    const [globalFilter, setGlobalFilter] = React.useState("");
    const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
    const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>(() =>
        Object.fromEntries(columns.filter(c => c.defaultHidden).map(c => [c.id, false]))
    );

    const defs = React.useMemo<ColumnDef<R>[]>(
        () => [
            ...(onSelectionChange
                ? [
                      {
                          id: "__select",
                          size: 40,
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
                                  slotProps={{ input: { "aria-label": "Select row" } }}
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
        state: { sorting, columnFilters, globalFilter, rowSelection, columnVisibility },
        getRowId: rowKey,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onGlobalFilterChange: setGlobalFilter,
        onRowSelectionChange: setRowSelection,
        onColumnVisibilityChange: setColumnVisibility,
        globalFilterFn: textFilter as FilterFn<R>,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
    });

    React.useEffect(() => onSelectionChange?.(Object.keys(rowSelection).filter(k => rowSelection[k])), [rowSelection, onSelectionChange]);

    const visibleRows = table.getRowModel().rows;
    const scrollRef = React.useRef<HTMLDivElement>(null);
    const rowHeight = dense ? 28 : 36;
    const virtual = useVirtualizer({ count: visibleRows.length, getScrollElement: () => scrollRef.current, estimateSize: () => rowHeight, overscan: 12 });
    const items = virtual.getVirtualItems();
    const padTop = items[0]?.start ?? 0;
    const padBottom = virtual.getTotalSize() - (items.at(-1)?.end ?? 0);
    const colCount = table.getVisibleLeafColumns().length;
    const headerOf = (id: string): string => columns.find(c => c.id === id)?.header ?? id;

    return (
        <Stack spacing={SPACE.sm} className={["vsui-data-grid", className].filter(Boolean).join(" ")}>
            <GlobalStyles styles={DATA_GRID_RULES} />
            <Stack direction="row" spacing={SPACE.sm} alignItems="center">
                {search && (
                    <Stack flex={1} maxWidth={320}>
                        <SearchField value={globalFilter} onChange={setGlobalFilter} placeholder={`Search ${label.toLowerCase()}`} />
                    </Stack>
                )}
                <Typography variant="caption" className="vsui-muted" flex={search ? undefined : 1}>
                    {visibleRows.length === rows.length ? `${rows.length} rows` : `${visibleRows.length} of ${rows.length} rows`}
                </Typography>
                <Stack direction="row" spacing={SPACE.sm} marginLeft="auto">
                    {toolbarEnd}
                    <ColumnsMenu table={table} columns={columns} />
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
                    <Table stickyHeader size={dense ? "small" : "medium"} aria-label={label} aria-rowcount={visibleRows.length}>
                        <TableHead>
                            {table.getHeaderGroups().map(hg => (
                                <TableRow key={hg.id}>
                                    {hg.headers.map(h => {
                                        const def = columns.find(c => c.id === h.column.id);
                                        const sorted = h.column.getIsSorted();
                                        return (
                                            <TableCell key={h.id} align={def?.align} width={h.column.columnDef.size} sortDirection={sorted || false} padding={h.column.id === "__select" ? "checkbox" : "normal"}>
                                                <Stack direction="row" alignItems="center" spacing={SPACE.xs} justifyContent={def?.align === "right" ? "flex-end" : "flex-start"}>
                                                    {h.column.getCanSort() ? (
                                                        <TableSortLabel active={Boolean(sorted)} direction={sorted || "asc"} onClick={h.column.getToggleSortingHandler()}>
                                                            {flexRender(h.column.columnDef.header, h.getContext())}
                                                        </TableSortLabel>
                                                    ) : (
                                                        flexRender(h.column.columnDef.header, h.getContext())
                                                    )}
                                                    {def && h.column.getCanFilter() && <ColumnFilter column={h.column} kind={def.filter === "select" ? "select" : "text"} header={def.header} />}
                                                </Stack>
                                            </TableCell>
                                        );
                                    })}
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
                                        onClick={onRowClick && (() => onRowClick(row.original))}
                                        className={onRowClick ? "vsui-clickable" : undefined}
                                    >
                                        {row.getVisibleCells().map(cell => (
                                            <TableCell key={cell.id} align={columns.find(c => c.id === cell.column.id)?.align} padding={cell.column.id === "__select" ? "checkbox" : "normal"}>
                                                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                            </TableCell>
                                        ))}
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
