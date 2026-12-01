import { TableRow } from "@mui/material";
import type { Row } from "@tanstack/react-table";
import type * as React from "react";

import { GridBodyCell } from "./GridBodyCell";
import type { DataGridColumn } from "./types";
import type { useCellEditing } from "./useCellEditing";

export interface GridBodyRowProps<R> {
    row: Row<R>;
    index: number;
    columns: DataGridColumn<R>[];
    active: boolean;
    onRowClick?: (row: R) => void;
    edit: ReturnType<typeof useCellEditing<R>>;
    sizeOf: (colId: string, base: number) => number;
    hintId: string;
}

/** One body row of DataGrid: click / Enter for onRowClick, and its cells. */
export function GridBodyRow<R>({ row, index, columns, active, onRowClick, edit, sizeOf, hintId }: GridBodyRowProps<R>): React.ReactElement {
    const onKeyDown = (e: React.KeyboardEvent<HTMLTableRowElement>): void => {
        // Only keys on the row itself: Enter on an editable cell edits it, Space on a checkbox ticks it.
        if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault();
        onRowClick?.(row.original);
    };
    return (
        <TableRow
            hover={Boolean(onRowClick)}
            selected={row.getIsSelected() || active}
            tabIndex={onRowClick ? 0 : undefined}
            onClick={onRowClick ? () => onRowClick(row.original) : undefined}
            onKeyDown={onRowClick ? onKeyDown : undefined}
            className={[onRowClick && "vsui-clickable", index % 2 === 1 && "vsui-row-odd"].filter(Boolean).join(" ") || undefined}
        >
            {row.getVisibleCells().map(cell => {
                const target = { rowId: row.id, colId: cell.column.id };
                return (
                    <GridBodyCell
                        key={cell.id}
                        cell={cell}
                        def={columns.find(c => c.id === cell.column.id)}
                        width={sizeOf(cell.column.id, cell.column.getSize())}
                        editable={edit.canEdit(row.original, cell.column.id)}
                        editing={edit.editing?.rowId === row.id && edit.editing.colId === cell.column.id}
                        pending={edit.isPending(target) ? { value: edit.pendingOf(target) ?? null } : undefined}
                        error={edit.errorOf(target)}
                        hintId={hintId}
                        onStartEdit={() => edit.start(target)}
                        onCommit={edit.commit}
                        onCancel={edit.cancel}
                    />
                );
            })}
        </TableRow>
    );
}
