import { Stack, Typography } from "@mui/material";
import type { ColumnFiltersState, Table } from "@tanstack/react-table";
import type * as React from "react";

import { GridSettingsMenu, type GridSettingsMenuProps } from "./GridSettingsMenu";
import type { DataGridColumn } from "./types";
import { Chip, SearchField, SPACE } from "../index";
import { ColumnsMenu } from "../table-core/ColumnsMenu";

export interface GridToolbarProps<R> {
    table: Table<R>;
    columns: DataGridColumn<R>[];
    label: string;
    search: boolean;
    globalFilter: string;
    onGlobalFilterChange: (q: string) => void;
    columnFilters: ColumnFiltersState;
    rowCount: number;
    visibleCount: number;
    toolbarStart?: React.ReactNode;
    toolbarEnd?: React.ReactNode;
    onMoveColumn: (colId: string, dir: -1 | 1) => void;
    /** Everything the settings popover needs except `table`. */
    settings: Omit<GridSettingsMenuProps<R>, "table">;
}

/** DataGrid's toolbar (search, row count, app slots, Columns, Table settings) and its active-filter chips. */
export function GridToolbar<R>({
    table,
    columns,
    label,
    search,
    globalFilter,
    onGlobalFilterChange,
    columnFilters,
    rowCount,
    visibleCount,
    toolbarStart,
    toolbarEnd,
    onMoveColumn,
    settings,
}: GridToolbarProps<R>): React.ReactElement {
    const headerOf = (id: string): string => columns.find(c => c.id === id)?.header ?? id;
    return (
        <>
            <Stack direction="row" spacing={SPACE.sm} alignItems="center" useFlexGap flexWrap="wrap">
                {search && (
                    <Stack flex={1} minWidth={160} maxWidth={320}>
                        <SearchField value={globalFilter} onChange={onGlobalFilterChange} placeholder={`Search ${label.toLowerCase()}`} />
                    </Stack>
                )}
                <Typography variant="caption" className="vsui-muted" flex={search || toolbarStart ? undefined : 1}>
                    {visibleCount === rowCount ? `${rowCount} rows` : `${visibleCount} of ${rowCount} rows`}
                </Typography>
                {toolbarStart}
                <Stack direction="row" spacing={SPACE.sm} marginInlineStart="auto" alignItems="center" useFlexGap flexWrap="wrap">
                    {toolbarEnd}
                    <ColumnsMenu table={table} labelOf={col => columns.find(c => c.id === col.id)?.header} onMoveColumn={onMoveColumn} onResetAll={settings.onResetOrder} />
                    <GridSettingsMenu table={table} {...settings} />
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
        </>
    );
}
