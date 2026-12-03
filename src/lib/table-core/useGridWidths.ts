import type { Column, ColumnSizingState, Table } from "@tanstack/react-table";
import * as React from "react";

import { fillColumnWidths } from "./fillColumnWidths";

/** A column declared `grow: false` keeps its width when the grid fills its container. */
const growsOf = (meta: unknown): boolean => (meta as { grow?: boolean } | undefined)?.grow !== false;

/**
 * The scroll element and the widths DataGrid draws with. With `fill`, a ResizeObserver measures the scroll area's
 * inner width (no border, no scrollbar) and `fillColumnWidths` stretches the columns the user has not resized.
 * `columns` are the columns drawn (AdvancedTable leaves out grouped ones). The element is kept in state (not only a ref) so the observer attaches when the table first mounts.
 */
export function useGridWidths<R>(table: Table<R>, columnSizing: ColumnSizingState, fill: boolean, columns: Column<R>[] = table.getVisibleLeafColumns()) {
    const scrollRef = React.useRef<HTMLDivElement | null>(null);
    const [scrollEl, setScrollEl] = React.useState<HTMLDivElement | null>(null);
    const [containerWidth, setContainerWidth] = React.useState(0);
    const setScroll = React.useCallback((el: HTMLDivElement | null) => {
        scrollRef.current = el;
        setScrollEl(el);
    }, []);

    React.useLayoutEffect(() => {
        if (!fill || !scrollEl) return undefined;
        setContainerWidth(scrollEl.clientWidth);
        const observer = new ResizeObserver(() => setContainerWidth(scrollEl.clientWidth));
        observer.observe(scrollEl);
        return () => observer.disconnect();
    }, [scrollEl, fill]);

    const width = fill && scrollEl ? containerWidth : 0;
    const filled = width
        ? fillColumnWidths(
              columns.map(c => ({ id: c.id, width: c.getSize(), fixed: c.id.startsWith("__") || c.id in columnSizing || !growsOf(c.columnDef.meta) })),
              width
          )
        : null;

    return {
        scrollRef,
        setScroll,
        /** Displayed width of a column: its filled width, or `base` without fill. */
        sizeOf: (id: string, base: number): number => filled?.[id] ?? base,
        tableWidth: Math.max(columns.reduce((sum, c) => sum + c.getSize(), 0), width),
    };
}
