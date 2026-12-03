# DataTable: the advanced TanStack table — implementation plan

Status: **Approved, built as `AdvancedTable`** (vsw-ui already exports a small `DataTable`, so the name changed: entry `@geosynk/vsw-ui/advanced-table`, hook `useAdvancedTable`, class prefix `vsui-adv-`). The rest of this plan is as approved.

## 1. Goal

vsw-ui gets two tables:

| | `DataGrid` (exists) | `DataTable` (new) |
|---|---|---|
| For | Ordinary lists of records | Anything DataGrid cannot do |
| API | Props: `columns`, `rows`, `onCellEdit`… | Bring your own table: the app calls `useDataTable(...)` (TanStack `useReactTable` with vsw-ui defaults) and passes the table to `<DataTable table={table} />` |
| Who owns the state | DataGrid | The app (sorting, grouping, pinning, paging, selection) |

The app owns the TanStack table instance, so **every TanStack feature works**. DataTable draws whatever rows and headers the instance produces. V1 adds visual support for:

1. **Grouping and aggregation**: group rows with an expander, the group value and its count, and aggregated cells (sum, count, min/max, custom).
2. **Tree rows**: `getSubRows`, indented by depth, with an expander in the first column.
3. **Column pinning**: sticky left and right columns, with an edge shadow while scrolling sideways.
4. **Multi-level headers**: header groups with `colSpan`, and placeholder headers drawn empty.
5. **Server-side data**: works with `manualSorting`, `manualFiltering` and `manualPagination`, plus a `loading` state and a `DataTablePagination` bar.

Other TanStack features (row pinning, faceting, fuzzy filters, column ordering, row selection) work out of the box, because DataTable renders the row model as it is. Anything that later needs its own chrome gets a part, not a prop.

It also fixes the two DataGrid gaps found in gisannotator, for this table:
- `height="fill"`: fills its parent; no ResizeObserver needed in the app.
- No selection report on mount: the app owns `rowSelection` state, so nothing fires unless the user acts.

## 2. Public API (`@geosynk/vsw-ui/data-table`)

```tsx
import { DataTable, DataTablePagination, useDataTable, selectColumn, getGroupedRowModel, getExpandedRowModel, type ColumnDef } from "@geosynk/vsw-ui/data-table";

const table = useDataTable({
    data, columns,                       // TanStack ColumnDef[] (createColumnHelper works)
    getRowId: r => r.id,
    getGroupedRowModel: getGroupedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    initialState: { grouping: ["layer"], columnPinning: { left: ["__select", "name"] } },
});

<DataTable
    table={table}
    label="Mark-ups"
    height="fill"                        // or a number (px)
    density="sm"                         // sm 28px · md 36px
    banded
    onRowClick={row => ...}              // TanStack Row<R>, not just the record
    activeRowId={selectedId}
    loading={isFetching}                 // server mode: overlay plus aria-busy
    toolbar={<DataTableToolbar table={table} search />}
    footer={<DataTablePagination table={table} />}
    emptyTitle="No mark-ups"
/>
```

- **`useDataTable(options)`**: `useReactTable` with vsw-ui defaults (`getCoreRowModel`, `columnResizeMode: "onChange"`, `defaultColumn` sizes as in DataGrid). Every option can be overridden.
- **Curated TanStack re-exports**: `createColumnHelper`, `flexRender`, the `get*RowModel` factories, the aggregation functions, and the types (`ColumnDef`, `Row`, `Table`, the state types). Apps keep importing from vsw-ui, so the ESLint ban on importing `@tanstack/react-table` directly stays in force.
- **Column helpers**: `selectColumn()` (40px checkbox column, select-all with indeterminate), `rowNumberColumn()` (narrow, left-aligned `#`).
- **Parts**, each usable alone: `DataTableToolbar` (search, columns menu, density), `DataTablePagination` (page size, first/prev/next/last, "1–50 of 1,240"), `DataTableExpander`.
- Virtual rows are on by default (fixed row height), as in DataGrid. `virtual={false}` turns them off for short tables that use `renderSubComponent` (rows of variable height).

## 3. Files (all ≤ 250 lines)

**Shared core, `src/lib/table-core/`**: pulled out of data-grid; DataGrid then imports these and looks the same.
- `tableCore.theme.ts`: the grid rules common to both tables (fixed layout, nowrap cells, checkbox cell, resizer, banding, focus ring).
- `ColumnResizer.tsx`: drag and keyboard resize handle (from GridHeaderCell).
- `ColumnFilter.tsx`, `ColumnsMenu.tsx`: made generic over a TanStack `Table`, not `DataGridColumn`.

**New, `src/lib/data-table/`**
- `DataTable.tsx`: shell: scroll container, virtualiser, head, body, empty and loading states.
- `DataTableHead.tsx`: header groups with colSpan, placeholders, sort label, filter slot, resizer, pinned offsets.
- `DataTableRow.tsx`: leaf, group and tree rows; `getIsGrouped` / `getIsAggregated` / `getIsPlaceholder` cells; indent by depth.
- `DataTableExpander.tsx`, `DataTableToolbar.tsx`, `DataTablePagination.tsx`.
- `useDataTable.ts`: defaults merge. `columns.tsx`: `selectColumn`, `rowNumberColumn`.
- `pinning.ts`: pure helpers: sticky `left`/`right` offset and edge class for a column (`getStart("left")`, `getAfter("right")`, `getIsLastColumn`, `getIsFirstColumn`).
- `useFillHeight.ts`: the `height="fill"` measurement, kept inside the table.
- `dataTable.theme.ts`: pinned cell backgrounds and edge shadow, group row, tree indent, loading overlay. Tokens only, no hex.
- `index.ts`: entry exports and curated re-exports.

**Build and contract**: new `./data-table` export in `package.json` and `tsup.config.ts`. A `DataTable` entry in `contract/components.json`. Its `replaces` list includes `@tanstack/react-table`, so the lint gate tells apps to import from vsw-ui.

## 4. Showcase, tests, docs

- **Showcase** section "DataTable", with four demos: grouped mark-ups with sum and count; a tree (layer → mark-up → vertices); a wide pinned table with "Measurements" and "Audit" header groups; a mocked server with async paging, sort and filter (800 ms delay, so `loading` shows). Each demo in light and dark, sm and md density, plus empty and loading states.
- **Unit tests (vitest)**: pinning offsets and edge classes; header colSpan and placeholders; group and aggregated cell rendering; `selectColumn` select-all and indeterminate; pagination labels and buttons in manual mode; no `onRowSelectionChange` call on mount.
- **Screenshots**: new baselines for the section. Existing DataGrid baselines must not change after the table-core extraction; that proves the refactor kept the look.
- **COMPONENTS.md**: "simple records → `DataGrid`; grouping, tree, pinning, header groups, server data or any other TanStack feature → `DataTable`", plus a short "DataTable recipes" section. Same in README's entry-point table.

## 5. Phases

1. **Extract table-core**, then switch DataGrid to it. Gates plus DataGrid screenshots unchanged.
2. **DataTable core**: shell, head with header groups, rows, virtualiser, pinning, `height="fill"`.
3. **Grouping and tree rows**, aggregated cells, expander.
4. **Server mode**: `loading`, `DataTablePagination`, manual-mode wiring.
5. **Toolbar, column helpers, showcase, tests, contract, docs.**
6. **Release 0.10.0**: needs your approval to push and tag.

Each phase ends with the full gate run: tsc, lint, verify:styles, vitest, check:contract, build:lib, the validator, and screenshots.

## 6. Out of scope for v1

- Cell editing in DataTable. DataGrid keeps it; the app can render its own editor in a `cell`. It could move to table-core later.
- Drag-to-reorder columns in DataTable. Ordering works through the columns menu's up and down buttons.
- Rebuilding DataGrid on DataTable. Possible later, once DataTable has settled.
- Moving gisannotator to DataTable. A separate task once 0.10.0 is out.

## 7. Decisions to confirm

1. **Entry name**: `@geosynk/vsw-ui/data-table`, component `DataTable`. Alternative: `AdvancedTable`.
2. **Re-exports**: a curated list (recommended: keeps the contract readable) or `export *` from TanStack.
3. **Virtual by default** with fixed row heights, with `virtual={false}` for variable-height sub-components.
