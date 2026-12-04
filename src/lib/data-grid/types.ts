import type * as React from "react";

export type CellValue = string | number | null | undefined;

/** The editor a cell opens: text box, number box, option list or date picker. */
export type CellEditKind = "text" | "number" | "select" | "date";

export interface DataGridEditOption {
    value: string;
    label: string;
}

/** The value DataGrid passes to `onCellEdit`: a string (text, date `YYYY-MM-DD`, select value) or a number (`null` when cleared). */
export type CellEditValue = string | number | null;

export interface DataGridColumn<R> {
    id: string;
    header: string;
    /** The value used for sorting, filtering and (by default) display. */
    value: (row: R) => CellValue;
    /** Custom cell content (badges, links). */
    cell?: (row: R) => React.ReactNode;
    /** text (contains) · select (pick values; good for status, type) · none. Default: text. */
    filter?: "text" | "select" | "none";
    /** Numbers "right"; short codes, flags and icons "center". Default "left". */
    align?: "left" | "center" | "right";
    /** Width in px. */
    width?: number;
    /** With `fill`, the column takes a share of the spare width. Default true; false keeps `width` (row numbers, icons). */
    grow?: boolean;
    /** Can be hidden from the Columns menu. Default true. */
    hideable?: boolean;
    /** Starts hidden (the user can add it from the Columns menu). */
    defaultHidden?: boolean;
    sortable?: boolean;
    /** Makes the cell editable (needs `onCellEdit` on the grid). Read-only when not set. */
    edit?: CellEditKind;
    /** The options for `edit: "select"`. */
    editOptions?: DataGridEditOption[];
    /** Per-row lock. Default: every row is editable when `edit` is set. */
    editable?: (row: R) => boolean;
}
