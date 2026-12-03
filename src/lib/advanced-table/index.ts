/** @geosynk/vsw-ui/advanced-table — needs @tanstack/react-table and @tanstack/react-virtual. */
import "./types";

export * from "./AdvancedTable";
export * from "./AdvancedTableExpander";
export { AdvancedTablePagination, pageRangeLabel } from "./AdvancedTablePagination";
export type { AdvancedTablePaginationProps } from "./AdvancedTablePagination";
export { AdvancedTableToolbar, rowCountLabel } from "./AdvancedTableToolbar";
export type { AdvancedTableToolbarProps } from "./AdvancedTableToolbar";
export { rowNumberColumn, selectColumn, selectFilterFn, ROW_NUMBER_COLUMN_ID, SELECT_COLUMN_ID } from "./columns";
export { useAdvancedTable } from "./useAdvancedTable";
export type { AdvancedTableOptions } from "./useAdvancedTable";

// TanStack, through vsw-ui: apps import these from here, never from @tanstack/react-table (the ESLint preset blocks it).
export {
    aggregationFns,
    createColumnHelper,
    filterFns,
    flexRender,
    getCoreRowModel,
    getExpandedRowModel,
    getFacetedMinMaxValues,
    getFacetedRowModel,
    getFacetedUniqueValues,
    getFilteredRowModel,
    getGroupedRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    sortingFns,
} from "@tanstack/react-table";
export type {
    AggregationFn,
    Cell,
    CellContext,
    Column,
    ColumnDef,
    ColumnFiltersState,
    ColumnHelper,
    ColumnOrderState,
    ColumnPinningState,
    ColumnSizingState,
    ExpandedState,
    FilterFn,
    GroupingState,
    Header,
    HeaderContext,
    OnChangeFn,
    PaginationState,
    Row,
    RowSelectionState,
    SortingState,
    Table,
    Updater,
    VisibilityState,
} from "@tanstack/react-table";
