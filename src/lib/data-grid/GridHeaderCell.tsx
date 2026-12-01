import { Box, Stack, TableCell, TableSortLabel } from "@mui/material";
import { flexRender, type Header } from "@tanstack/react-table";
import type * as React from "react";

import { ColumnFilter } from "./ColumnFilter";
import type { DataGridColumn } from "./types";
import { SPACE } from "../index";

export interface GridHeaderCellProps<R> {
    header: Header<R, unknown>;
    def?: DataGridColumn<R>;
    /** Displayed width. With `fill` it can be wider than the column's own size. Default: the column's size. */
    size?: number;
    dragColId: string | null;
    dropColId: string | null;
    onDragStart: (colId: string) => void;
    onDragOverCol: (colId: string) => void;
    onDragLeaveCol: (colId: string) => void;
    onDropCol: (colId: string) => void;
    onDragEnd: () => void;
    onResizeBy: (colId: string, width: number) => void;
}

/** Sortable, filterable, draggable, and keyboard-resizable header cell for DataGrid. */
export function GridHeaderCell<R>({
    header: h,
    def,
    size,
    dragColId,
    dropColId,
    onDragStart,
    onDragOverCol,
    onDragLeaveCol,
    onDropCol,
    onDragEnd,
    onResizeBy,
}: GridHeaderCellProps<R>): React.ReactElement {
    const sorted = h.column.getIsSorted();
    const canDrag = h.column.id !== "__select";
    const curSize = size ?? h.getSize();
    const minSize = h.column.columnDef.minSize ?? 64;
    const maxSize = h.column.columnDef.maxSize ?? 600;

    const handleResizerKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>): void => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        e.stopPropagation();
        const step = e.shiftKey ? 48 : 16;
        const delta = e.key === "ArrowRight" ? step : -step;
        onResizeBy(h.column.id, Math.max(minSize, Math.min(maxSize, curSize + delta)));
    };

    // TanStack starts a drag from the column's own size. With fill the column is shown wider, so first store the
    // shown width as the user's width, then start the drag on the next tick, once that width is in table state.
    const startResize = (e: React.MouseEvent | React.TouchEvent): void => {
        if (Math.round(curSize) === Math.round(h.getSize())) return h.getResizeHandler()(e);
        onResizeBy(h.column.id, Math.round(curSize));
        setTimeout(() => h.getResizeHandler()(e), 0);
    };

    // The checkbox column is not sortable, draggable or resizable: render the checkbox directly, laid out like the body cells.
    if (h.column.id === "__select") {
        return (
            <TableCell padding="checkbox" style={{ width: curSize, minWidth: curSize }}>
                {flexRender(h.column.columnDef.header, h.getContext())}
            </TableCell>
        );
    }

    return (
        <TableCell
            align={def?.align}
            style={{ width: curSize, minWidth: curSize }}
            sortDirection={sorted || false}
            padding={h.column.id === "__select" ? "checkbox" : "normal"}
            onDragOver={e => {
                if (!canDrag || !dragColId || dragColId === h.column.id) return;
                e.preventDefault();
                onDragOverCol(h.column.id);
            }}
            onDragLeave={() => onDragLeaveCol(h.column.id)}
            onDrop={e => {
                e.preventDefault();
                onDropCol(h.column.id);
            }}
            className={dropColId === h.column.id ? "vsui-col-drop-target" : undefined}
        >
            <Stack
                direction="row"
                alignItems="center"
                spacing={SPACE.xs}
                width="100%"
                minWidth={0}
                draggable={canDrag}
                onDragStart={() => canDrag && onDragStart(h.column.id)}
                onDragEnd={onDragEnd}
                className={canDrag ? "vsui-col-draggable" : undefined}
            >
                <Box
                    display="flex"
                    alignItems="center"
                    flex={1}
                    minWidth={0}
                    justifyContent={def?.align === "right" ? "flex-end" : "flex-start"}
                >
                    {h.column.getCanSort() ? (
                        <TableSortLabel active={Boolean(sorted)} direction={sorted || "asc"} onClick={h.column.getToggleSortingHandler()}>
                            {flexRender(h.column.columnDef.header, h.getContext())}
                        </TableSortLabel>
                    ) : (
                        flexRender(h.column.columnDef.header, h.getContext())
                    )}
                </Box>
                {def && h.column.getCanFilter() && <ColumnFilter column={h.column} kind={def.filter === "select" ? "select" : "text"} header={def.header} />}
            </Stack>
            {canDrag && h.column.getCanResize() && (
                <span
                    role="separator"
                    tabIndex={0}
                    aria-orientation="vertical"
                    aria-label={`Resize ${def?.header ?? h.column.id} column`}
                    aria-valuemin={minSize}
                    aria-valuemax={maxSize}
                    aria-valuenow={Math.round(curSize)}
                    draggable={false}
                    onDragStart={e => e.preventDefault()}
                    onMouseDown={e => {
                        e.preventDefault();
                        e.stopPropagation();
                        startResize(e);
                    }}
                    onTouchStart={e => {
                        e.stopPropagation();
                        startResize(e);
                    }}
                    onKeyDown={handleResizerKeyDown}
                    onClick={e => e.stopPropagation()}
                    className={["vsui-col-resizer", h.column.getIsResizing() && "vsui-resizing"].filter(Boolean).join(" ")}
                />
            )}
        </TableCell>
    );
}
