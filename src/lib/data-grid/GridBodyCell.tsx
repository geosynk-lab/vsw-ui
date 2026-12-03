import { Box, Stack, TableCell, Tooltip } from "@mui/material";
import { flexRender, type Cell } from "@tanstack/react-table";
import type * as React from "react";

import { CellEditor } from "./CellEditor";
import type { DataGridColumn } from "./types";
import type { EditMove } from "./useCellEditing";
import { Icon, SPACE } from "../index";

export interface GridBodyCellProps<R> {
    cell: Cell<R, unknown>;
    def?: DataGridColumn<R>;
    /** Displayed width (fill can make it wider than the column's own size). */
    width: number;
    editable: boolean;
    editing: boolean;
    /** A saved value still waiting for onCellEdit; shown instead of the row's value. */
    pending?: { value: string | number | null };
    error?: string;
    /** id of the "Press Enter to edit" hint. */
    hintId: string;
    onStartEdit: () => void;
    onCommit: (raw: string, move: EditMove) => void;
    onCancel: () => void;
}

function display<R>(def: DataGridColumn<R>, v: string | number | null): string {
    if (v === null || v === "") return "";
    return def.edit === "select" ? (def.editOptions?.find(o => o.value === v)?.label ?? String(v)) : String(v);
}

/** One body cell of DataGrid: the value, or the editor while editing, with pending and error states. */
export function GridBodyCell<R>({
    cell,
    def,
    width,
    editable,
    editing,
    pending,
    error,
    hintId,
    onStartEdit,
    onCommit,
    onCancel,
}: GridBodyCellProps<R>): React.ReactElement {
    const row = cell.row.original;
    const raw = def ? def.value(row) : null;
    const cellTitle = def && !def.cell && (typeof raw === "string" || typeof raw === "number") ? String(raw) : undefined;
    const content = def && pending ? display(def, pending.value) : flexRender(cell.column.columnDef.cell, cell.getContext());

    const onKeyDown = (e: React.KeyboardEvent<HTMLTableCellElement>): void => {
        if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== "F2")) return;
        // Enter here edits the cell; it must not reach the row, where Enter means onRowClick.
        e.preventDefault();
        e.stopPropagation();
        onStartEdit();
    };

    return (
        <TableCell
            align={def?.align}
            // A Tooltip per cell would cost a ResizeObserver per cell of a virtual grid; the full text is also readable by widening the column.
            // eslint-disable-next-line vsw-ui/no-native-title -- see above
            title={editing || error ? undefined : cellTitle}
            padding={cell.column.id === "__select" ? "checkbox" : "normal"}
            style={{ width, maxWidth: width }}
            tabIndex={editable && !editing ? 0 : undefined}
            aria-describedby={editable && !editing ? hintId : undefined}
            aria-busy={pending ? true : undefined}
            data-row-id={editable ? cell.row.id : undefined}
            data-col-id={editable ? cell.column.id : undefined}
            data-status={error ? "error" : undefined}
            onDoubleClick={editable && !editing ? onStartEdit : undefined}
            onKeyDown={editable && !editing ? onKeyDown : undefined}
            className={[editable && "vsui-cell-editable", editing && "vsui-cell-editing"].filter(Boolean).join(" ") || undefined}
        >
            {editing && def?.edit ? (
                <CellEditor
                    kind={def.edit}
                    options={def.editOptions}
                    label={def.header}
                    initial={raw === null || raw === undefined ? "" : String(raw)}
                    onCommit={onCommit}
                    onCancel={onCancel}
                />
            ) : error ? (
                <Stack direction="row" alignItems="center" spacing={SPACE.xs} minWidth={0}>
                    <Tooltip title={error}>
                        <span className="vsui-cell-error-icon" role="img" aria-label={`Not saved: ${error}`}>
                            <Icon name="error" />
                        </span>
                    </Tooltip>
                    <Box minWidth={0} overflow="hidden" textOverflow="ellipsis">
                        {content}
                    </Box>
                </Stack>
            ) : (
                content
            )}
        </TableCell>
    );
}
