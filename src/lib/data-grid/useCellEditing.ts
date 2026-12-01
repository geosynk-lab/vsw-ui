import type { Row } from "@tanstack/react-table";
import * as React from "react";

import type { CellEditValue, DataGridColumn } from "./types";

export interface EditTarget {
    rowId: string;
    colId: string;
}

export interface UseCellEditingArgs<R> {
    columns: DataGridColumn<R>[];
    /** Rows in display order (sorted and filtered). */
    rows: Row<R>[];
    /** Visible column ids in display order. */
    colIds: string[];
    onCellEdit?: (row: R, columnId: string, value: CellEditValue) => void | Promise<void>;
    /** Scrolls the virtual list so a row is rendered (Tab can move past the visible rows). */
    scrollToIndex: (index: number) => void;
    /** The grid root, used to give focus back to a cell when editing ends. */
    rootRef: React.RefObject<HTMLElement | null>;
}

/** Commit: 0 stays on the cell; 1 / -1 opens the next / previous editable cell (Tab / Shift+Tab). */
export type EditMove = 0 | 1 | -1;

const keyOf = (t: EditTarget): string => JSON.stringify([t.rowId, t.colId]);

function parse(kind: DataGridColumn<unknown>["edit"], raw: string): CellEditValue | undefined {
    if (kind !== "number") return raw;
    const text = raw.trim();
    if (text === "") return null;
    const n = Number(text);
    return Number.isFinite(n) ? n : undefined;
}

/** Edit state for DataGrid: which cell is open, drafts being saved, per-cell errors and a live announcement. */
export function useCellEditing<R>({ columns, rows, colIds, onCellEdit, scrollToIndex, rootRef }: UseCellEditingArgs<R>) {
    const [editing, setEditing] = React.useState<EditTarget | null>(null);
    const [pending, setPending] = React.useState<Record<string, CellEditValue>>({});
    const [errors, setErrors] = React.useState<Record<string, string>>({});
    const [announcement, setAnnouncement] = React.useState("");

    const colById = React.useMemo(() => new Map(columns.map(c => [c.id, c])), [columns]);

    const canEdit = React.useCallback(
        (row: R, colId: string): boolean => {
            const col = colById.get(colId);
            return Boolean(onCellEdit && col?.edit && (col.editable?.(row) ?? true));
        },
        [colById, onCellEdit]
    );

    const focusCell = React.useCallback(
        (t: EditTarget): void => {
            requestAnimationFrame(() => {
                const cells: HTMLElement[] = [...(rootRef.current?.querySelectorAll<HTMLElement>("[data-col-id]") ?? [])];
                cells.find(el => el.dataset.rowId === t.rowId && el.dataset.colId === t.colId)?.focus();
            });
        },
        [rootRef]
    );

    /** The next editable cell after `from` in reading order (along the row, then the next rows). */
    const findNext = React.useCallback(
        (from: EditTarget, dir: 1 | -1): { target: EditTarget; index: number } | null => {
            let r = rows.findIndex(x => x.id === from.rowId);
            let c = colIds.indexOf(from.colId);
            if (r < 0 || c < 0) return null;
            for (let steps = rows.length * colIds.length; steps > 0; steps--) {
                c += dir;
                if (c >= colIds.length) [r, c] = [r + 1, 0];
                if (c < 0) [r, c] = [r - 1, colIds.length - 1];
                if (r < 0 || r >= rows.length) return null;
                if (canEdit(rows[r].original, colIds[c])) return { target: { rowId: rows[r].id, colId: colIds[c] }, index: r };
            }
            return null;
        },
        [rows, colIds, canEdit]
    );

    const start = React.useCallback((t: EditTarget): void => {
        setErrors(prev => {
            const { [keyOf(t)]: _cleared, ...rest } = prev;
            return rest;
        });
        setEditing(t);
    }, []);

    const cancel = React.useCallback((): void => {
        if (editing) focusCell(editing);
        setEditing(null);
    }, [editing, focusCell]);

    const save = React.useCallback(
        async (row: R, t: EditTarget, value: CellEditValue): Promise<void> => {
            const key = keyOf(t);
            setPending(prev => ({ ...prev, [key]: value }));
            try {
                await onCellEdit?.(row, t.colId, value);
            } catch (err) {
                const header = colById.get(t.colId)?.header ?? t.colId;
                const message = (err instanceof Error ? err.message : typeof err === "string" ? err : "") || "Could not save";
                setErrors(prev => ({ ...prev, [key]: message }));
                setAnnouncement(`${header} not saved: ${message}`);
            } finally {
                setPending(({ [key]: _done, ...rest }) => rest);
            }
        },
        [onCellEdit, colById]
    );

    const commit = React.useCallback(
        (raw: string, move: EditMove): void => {
            if (!editing) return;
            const row = rows.find(x => x.id === editing.rowId)?.original;
            const col = colById.get(editing.colId);
            if (row === undefined || !col) return setEditing(null);
            const value = parse(col.edit, raw);
            const before = col.value(row);
            if (value === undefined) {
                setErrors(prev => ({ ...prev, [keyOf(editing)]: "Enter a number" }));
                setAnnouncement(`${col.header}: enter a number`);
            } else if (String(value ?? "") !== String(before ?? "")) {
                save(row, editing, value).catch((): undefined => undefined);
            }
            const next = move === 0 ? null : findNext(editing, move);
            if (next) {
                scrollToIndex(next.index);
                setEditing(next.target);
            } else {
                focusCell(editing);
                setEditing(null);
            }
        },
        [editing, rows, colById, findNext, save, scrollToIndex, focusCell]
    );

    return {
        editing,
        canEdit,
        start,
        cancel,
        commit,
        announcement,
        pendingOf: (t: EditTarget): CellEditValue | undefined => pending[keyOf(t)],
        isPending: (t: EditTarget): boolean => keyOf(t) in pending,
        errorOf: (t: EditTarget): string | undefined => errors[keyOf(t)],
    };
}
