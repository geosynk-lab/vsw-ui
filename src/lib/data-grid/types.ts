import type * as React from "react";

export type CellValue = string | number | null | undefined;

export interface DataGridColumn<R> {
    id: string;
    header: string;
    /** The value used for sorting, filtering and (by default) display. */
    value: (row: R) => CellValue;
    /** Custom cell content (badges, links). */
    cell?: (row: R) => React.ReactNode;
    /** text (contains) · select (pick values; good for status, type) · none. Default: text. */
    filter?: "text" | "select" | "none";
    align?: "left" | "right";
    /** Width in px. */
    width?: number;
    /** Can be hidden from the Columns menu. Default true. */
    hideable?: boolean;
    /** Starts hidden (the user can add it from the Columns menu). */
    defaultHidden?: boolean;
    sortable?: boolean;
}
