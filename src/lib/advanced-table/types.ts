import type { RowData } from "@tanstack/react-table";

/**
 * What AdvancedTable reads from a column's `meta`. Declared on TanStack's ColumnMeta, so `meta: { align: "right" }`
 * type-checks in an app's column definitions.
 */
declare module "@tanstack/react-table" {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- the type parameters must match TanStack's declaration
    interface ColumnMeta<TData extends RowData, TValue> {
        /** Cell and header alignment. Numbers: "right"; short codes, flags and icons: "center". Default "left". */
        align?: "left" | "center" | "right";
        /** The header's filter button: text (contains), select (pick values; needs `filterFn: selectFilterFn`), none. Default text. */
        filter?: "text" | "select" | "none";
        /** With `fill`, the column takes a share of the spare width. Default true. */
        grow?: boolean;
        /** Name in the Columns menu, filter title and resize handle, when `header` is not a string. */
        label?: string;
    }
}

export {};
