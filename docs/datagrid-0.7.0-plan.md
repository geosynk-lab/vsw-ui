# DataGrid 0.7.0 — fill, editable cells, settings slot, toolbar slot

Status: **DRAFT, waiting for approval.** No code changes until approved.
Consumer: the GIS Annotator's Mark-ups Table. All changes are additive: every new prop is optional and the default
behaviour is the same as 0.6.0.

## 1. Public API (additions only)

```ts
// types.ts
export type CellEditKind = "text" | "number" | "select" | "date";
export interface DataGridEditOption { value: string; label: string }
interface DataGridColumn<R> {
    // …existing fields unchanged
    edit?: CellEditKind;                 // no edit → read-only (default)
    editOptions?: DataGridEditOption[];  // for edit: "select"
    editable?: (row: R) => boolean;      // default: () => true when `edit` is set
}
// DataGrid.tsx
interface DataGridProps<R> {
    // …existing fields unchanged
    fill?: boolean;
    onCellEdit?: (row: R, columnId: string, value: string | number | null) => void | Promise<void>;
    settingsExtra?: React.ReactNode;
    toolbarStart?: React.ReactNode;
}
```

Value passed to `onCellEdit`: `text` and `date` give a string (`YYYY-MM-DD`), `number` gives `number | null` (empty is `null`),
and `select` gives the option `value`. An unchanged value does not call `onCellEdit`. Cells stay read-only unless both `onCellEdit` and `column.edit` are set.

## 2. Behaviour

### 2.1 `fill`
- A `ResizeObserver` measures the scroll container (`useElementWidth`).
- `fillColumnWidths(cols, containerWidth, userSized)` is a pure, tested function. It finds the spare width
  (container − sum of widths). It then gives that spare width to the columns the user has **not** resized, in
  proportion to their `width`. The checkbox column and columns resized by dragging keep their width. The
  remainder goes to the last flexible column, so the total width is exact and no 1px gap is left.
- The table width becomes `max(total, container)`. When the container is narrower than the columns, the table scrolls
  as it does today.
- **Resize when fill is on:** TanStack starts a drag from the column's base size, not its stretched size, so the
  column would jump. On drag start (and on a keyboard resize), the hook first writes the column's displayed width into
  `columnSizing`. From then on the column counts as user-sized.
- "Reset column widths" clears `columnSizing`, so the column goes back to stretching.
- Without `fill`, nothing changes.

### 2.2 Editable cells
- **Focus:** an editable cell gets `tabIndex=0`, an `aria-label` such as "Edit Name, row MK-12" via a visually hidden description, and
  a focus ring from the theme.
- **Start editing:** double-click, or Enter / F2 on the focused cell. Enter on that cell is stopped there, so it does not fire the row's Enter →
  `onRowClick`.
- **Editor:** `TextField size="sm"` (text, number and date), or `Select size="sm"` with `editOptions`. Each gets
  `aria-label` = the column header and `autoFocus`. The text is selected when the editor opens.
- **Keys:** Enter or blur saves, Esc cancels, and focus goes back to the cell. Tab / Shift+Tab saves and opens the next / previous
  editable cell. It goes along the row, then to the next row, skips cells where `editable(row)` is false, and scrolls
  the virtualiser to that row.
- **Select:** a value picked from the list saves at once. Closing the menu without a pick cancels. Blur is ignored
  while the menu is open (the menu lives in a portal).
- **Saving:** the draft stays on screen while the promise runs (`aria-busy`).
  - On reject: the draft is dropped and the row's own value shows again. The cell gets `data-status="error"`
    (theme: an error-token outline) and an error `Icon` with a `Tooltip` holding the message. The message is also announced in a
    polite live region. The error clears on the next edit of that cell.
  - Invalid number input shows an inline error and does not call `onCellEdit`.
- **Isolation:** the editor stops `click`, `dblclick`, `mousedown` and `keydown` from reaching the row. So
  editing never calls `onRowClick` and never changes the checkbox selection (selection still only changes from the checkbox).
- New files: `useCellEditing.ts` (state, save/cancel, Tab order, errors), `CellEditor.tsx` (controls),
  `GridBodyCell.tsx` (view / editor / error per cell). DataGrid.tsx gets smaller, not bigger.

### 2.3 `settingsExtra`
- Rendered in `GridSettingsMenu` after "Banded rows", then a `Divider`, then the existing reset block (which keeps its
  own Divider before it). When the slot is not set, nothing changes.

### 2.4 `toolbarStart`
- Rendered right after the row-count caption, inside the toolbar's flex row.

## 3. Files

| File | Change |
|---|---|
| `src/lib/data-grid/types.ts` | new column fields and types |
| `src/lib/data-grid/fillColumnWidths.ts` | new: pure function |
| `src/lib/data-grid/useElementWidth.ts` | new: ResizeObserver hook |
| `src/lib/data-grid/useCellEditing.ts` | new |
| `src/lib/data-grid/CellEditor.tsx` | new |
| `src/lib/data-grid/GridBodyCell.tsx` | new: body cell moved out of DataGrid.tsx |
| `src/lib/data-grid/DataGrid.tsx` | new props, wiring (≤ 250 lines) |
| `src/lib/data-grid/GridHeaderCell.tsx` | `size` prop (displayed width), write the width before resizing |
| `src/lib/data-grid/GridSettingsMenu.tsx` | `extra` slot |
| `src/lib/data-grid/dataGrid.theme.ts` | editor cell padding, focus ring, `data-status="error"`, token-only |
| `src/lib/data-grid/index.ts` | export new types |
| `src/showcase/sections/DataSection.tsx` + new `MarkupsGridDemo.tsx` | Lots grid with `fill`; Mark-ups demo with text, number, select and date edits, a locked row, a save that fails on purpose, and a Units select in `settingsExtra` + "Isolated: 3" chip in `toolbarStart` |
| `tests/unit/dataGrid.test.tsx` | new (see §4) |
| `COMPONENTS.md` | DataGrid row + a short "DataGrid editing" note |
| `package.json` | 0.7.0 |
| `tests/screenshots/*data-grid.png` | refresh after review |

Every file stays at 250 lines or fewer. No colours or radii in `sx`.

## 4. Tests (vitest + Testing Library + axe)
1. `fillColumnWidths`: spreads in proportion; keeps user-sized and `__select` columns; no spare width → unchanged; total is exact.
2. Without `fill`, the table width = the sum of column widths (backward compatible).
3. Double-click → editor; Enter saves → `onCellEdit(row, id, value)`; Esc cancels → not called.
4. F2 / Enter on the focused cell opens the editor; Enter does **not** call `onRowClick`.
5. Tab moves to the next editable cell and skips `editable(row) === false`.
6. Number: `"12.5"` → `12.5`, empty → `null`, `"abc"` → inline error, `onCellEdit` not called.
7. Select saves the option value.
8. A rejected promise → the error is shown, the old value is back, and the alert text is present.
9. Editing does not change the selection (`onSelectionChange` not called again) and does not call `onRowClick`.
10. No column has `edit` → no cell is focusable / editable.
11. `settingsExtra` is shown in the popover between Banded rows and the reset actions; `toolbarStart` is shown after the count.
12. axe: no violations with the editor open.

## 5. Verification gate
`npx tsc --noEmit` · `npm run lint` · `npm run verify:styles` · `npm test` · `npm run build` · `npm run build:lib` ·
`npm run check:contract` · the VertiGIS rule validator · `npm run test:screenshots` (review, then `--update` the data-grid images).
Evidence goes in `walkthrough.md`. Tracking: a new GitHub issue with this plan; one commit, **no push, no publish**.

## 6. Open questions
1. **Double-click and `onRowClick`.** The first click of a double-click is an ordinary click, so a row's
   `onRowClick` (e.g. zoom to the mark-up) fires before editing starts. Options:
   (a) accept it: the click selects the row and the double-click edits (spreadsheet-like). **Recommended.**
   (b) on editable cells, wait ~250 ms before `onRowClick`, which makes every row click on those cells feel slower.
2. **Date editor.** (a) `TextField size="sm" type="date"` gives the native picker, blur-to-save works, and it matches your
   "TextField and Select" instruction. **Recommended.** (b) `DateField size="sm"` matches vsw-ui's look, but its
   calendar popover makes blur-to-save harder.
3. **Keyboard model.** Each editable cell is a Tab stop (simple; Tab out of the grid passes through the visible
   editable cells). A roving-tabindex grid with arrow keys is the "real" ARIA grid, but it is bigger than this change.
   **Recommended: Tab stops now, roving later.**
