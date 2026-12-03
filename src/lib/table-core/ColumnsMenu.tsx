import { Popover, Stack, Typography } from "@mui/material";
import type { Column, Table } from "@tanstack/react-table";
import * as React from "react";

import { Button, Checkbox, IconButton, SPACE } from "../index";

export interface ColumnsMenuProps<R> {
    table: Table<R>;
    /** The name shown for a column; `undefined` leaves it out of the menu. Default: a string header, else the id; ids starting with "__" are left out. */
    labelOf?: (column: Column<R, unknown>) => string | undefined;
    onMoveColumn?: (colId: string, dir: -1 | 1) => void;
    onResetAll?: () => void;
}

/** "Columns" button: show/hide and keyboard-reorder columns. */
export function defaultColumnLabel<R>(column: Column<R, unknown>): string | undefined {
    if (column.id.startsWith("__")) return undefined;
    const header = column.columnDef.header;
    return typeof header === "string" ? header : column.id;
}

export function ColumnsMenu<R>({ table, labelOf = defaultColumnLabel, onMoveColumn, onResetAll }: ColumnsMenuProps<R>): React.ReactElement {
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const leafCols = table.getAllLeafColumns().filter(c => labelOf(c) !== undefined);
    const hidden = leafCols.filter(c => !c.getIsVisible()).length;

    return (
        <>
            <Button icon="adjust" variant="secondary" onClick={e => setAnchor(e.currentTarget)}>
                {hidden ? `Columns (${hidden} hidden)` : "Columns"}
            </Button>
            <Popover
                open={Boolean(anchor)}
                anchorEl={anchor}
                onClose={() => setAnchor(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <Stack padding={SPACE.md} spacing={SPACE.xs} minWidth={240}>
                    <Typography variant="subtitle2">Columns</Typography>
                    {leafCols.map((col, idx) => {
                        const label = labelOf(col) ?? col.id;
                        return (
                            <Stack key={col.id} direction="row" alignItems="center" justifyContent="space-between" spacing={SPACE.xs}>
                                <Checkbox label={label} checked={col.getIsVisible()} disabled={!col.getCanHide()} onChange={v => col.toggleVisibility(v)} />
                                {onMoveColumn && (
                                    <Stack direction="row" spacing={0}>
                                        <IconButton
                                            icon="collapse"
                                            label={`Move ${label} up`}
                                            size="sm"
                                            disabled={idx === 0}
                                            onClick={() => onMoveColumn(col.id, -1)}
                                        />
                                        <IconButton
                                            icon="expand"
                                            label={`Move ${label} down`}
                                            size="sm"
                                            disabled={idx === leafCols.length - 1}
                                            onClick={() => onMoveColumn(col.id, 1)}
                                        />
                                    </Stack>
                                )}
                            </Stack>
                        );
                    })}
                    <Stack direction="row" justifyContent="flex-end" paddingTop={SPACE.xs}>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                table.resetColumnVisibility();
                                onResetAll?.();
                            }}
                        >
                            Reset
                        </Button>
                    </Stack>
                </Stack>
            </Popover>
        </>
    );
}
