import type { Header } from "@tanstack/react-table";
import type * as React from "react";

export interface ColumnResizerProps<R> {
    header: Header<R, unknown>;
    /** Width the column is drawn at. With fill it can be wider than the column's own size. */
    size: number;
    /** Accessible name of the column ("Resize Name column"). */
    label: string;
    /** Sets the column's width (arrow keys, and the first step of a drag on a filled column). */
    onResize: (colId: string, width: number) => void;
}

/** The drag and keyboard handle on a header cell's right edge (ArrowLeft / ArrowRight, Shift for bigger steps). */
export function ColumnResizer<R>({ header: h, size, label, onResize }: ColumnResizerProps<R>): React.ReactElement {
    const minSize = h.column.columnDef.minSize ?? 64;
    const maxSize = h.column.columnDef.maxSize ?? 600;

    const onKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>): void => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        e.stopPropagation();
        const step = e.shiftKey ? 48 : 16;
        const delta = e.key === "ArrowRight" ? step : -step;
        onResize(h.column.id, Math.max(minSize, Math.min(maxSize, size + delta)));
    };

    // TanStack starts a drag from the column's own size. With fill the column is shown wider, so first store the
    // shown width as the user's width, then start the drag on the next tick, once that width is in table state.
    const startResize = (e: React.MouseEvent | React.TouchEvent): void => {
        if (Math.round(size) === Math.round(h.getSize())) return h.getResizeHandler()(e);
        onResize(h.column.id, Math.round(size));
        setTimeout(() => h.getResizeHandler()(e), 0);
    };

    return (
        <span
            role="separator"
            tabIndex={0}
            aria-orientation="vertical"
            aria-label={`Resize ${label} column`}
            aria-valuemin={minSize}
            aria-valuemax={maxSize}
            aria-valuenow={Math.round(size)}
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
            onKeyDown={onKeyDown}
            onClick={e => e.stopPropagation()}
            className={["vsui-col-resizer", h.column.getIsResizing() && "vsui-resizing"].filter(Boolean).join(" ")}
        />
    );
}
