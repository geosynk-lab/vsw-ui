import { Popover, Stack, Typography } from "@mui/material";
import type { Table } from "@tanstack/react-table";
import * as React from "react";

import type { DataGridColumn } from "./types";
import { Button, Checkbox, IconButton, SPACE } from "../index";

export interface ColumnsMenuProps<R> {
    table: Table<R>;
    columns: DataGridColumn<R>[];
    onMoveColumn?: (colId: string, dir: -1 | 1) => void;
    onResetAll?: () => void;
}

/** "Columns" button: show/hide and keyboard-reorder columns. */
export function ColumnsMenu<R>({ table, columns, onMoveColumn, onResetAll }: ColumnsMenuProps<R>): React.ReactElement {
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const leafCols = table.getAllLeafColumns().filter(c => columns.some(d => d.id === c.id));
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
                        const def = columns.find(c => c.id === col.id);
                        if (!def) return null;
                        return (
                            <Stack key={col.id} direction="row" alignItems="center" justifyContent="space-between" spacing={SPACE.xs}>
                                <Checkbox label={def.header} checked={col.getIsVisible()} disabled={!col.getCanHide()} onChange={v => col.toggleVisibility(v)} />
                                {onMoveColumn && (
                                    <Stack direction="row" spacing={0}>
                                        <IconButton
                                            icon="collapse"
                                            label={`Move ${def.header} up`}
                                            size="sm"
                                            disabled={idx === 0}
                                            onClick={() => onMoveColumn(col.id, -1)}
                                        />
                                        <IconButton
                                            icon="expand"
                                            label={`Move ${def.header} down`}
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
