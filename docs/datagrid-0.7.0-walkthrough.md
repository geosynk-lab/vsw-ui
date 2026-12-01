# DataGrid 0.7.0 — walkthrough

Plan: [datagrid-0.7.0-plan.md](datagrid-0.7.0-plan.md). Issue: [geosynk-lab/vsw-ui#13](https://github.com/geosynk-lab/vsw-ui/issues/13).
Decisions taken (the plan's recommended options):
- The first click of a double-click is still a row click.
- The date editor is `TextField type="date"`.
- Each editable cell is a Tab stop. A roving tabindex is left for later.

## What changed

| Feature | Where |
|---|---|
| `fill` | `fillColumnWidths.ts` (pure), `useGridWidths.ts` (ResizeObserver + displayed widths), `GridHeaderCell` (`size`, stores the shown width before a drag) |
| Editable cells | `types.ts` (`edit`, `editOptions`, `editable`), `useCellEditing.ts`, `CellEditor.tsx`, `GridBodyCell.tsx`, `GridBodyRow.tsx`, `onCellEdit` on `DataGrid` |
| `settingsExtra` | `GridSettingsMenu` `extra`: Banded rows → Divider → app content → Divider → reset actions |
| `toolbarStart` | `GridToolbar.tsx` (toolbar and filter chips moved out of DataGrid.tsx), right after the row count |
| Look | `dataGrid.theme.ts`: editable-cell focus ring, editor padding, `aria-busy` fade, `data-status="error"` outline, visually hidden live region; tokens only |
| Docs | `COMPONENTS.md` (row + "DataGrid editing"), `README.md` release notes, `contract/components.json` `useFor`, version 0.7.0 |
| Showcase | Lots grid uses `fill`; new `MarkupsGridDemo.tsx` (every editor type, locked rows, a save that fails on purpose, Units selects in settings, "Isolated: 3") |

Largest file: `DataGrid.tsx` at 237 lines (was 239). All data-grid files are at 250 lines or fewer.

One small behaviour fix along the way: the row's Enter / Space handler now acts only when the row itself has focus.
Before, a key on any element inside the row (for example the checkbox) bubbled up and also called `onRowClick`.

## Evidence (exit codes)

| Gate | Command | Result |
|---|---|---|
| Typecheck | `npx tsc --noEmit` | 0 |
| Lint | `npm run lint` | 0 (0 errors; the 2 remaining warnings are in `src/auth/index.ts`, unchanged) |
| Zero-cosmetic sx | `npm run verify:styles` | 0, `PASS Zero-Cosmetic-SX audit` |
| Unit + a11y | `npm test` | 0, `Test Files 8 passed (8) · Tests 48 passed (48)` (14 new in `tests/unit/dataGrid.test.tsx`) |
| App build | `npm run build` | 0 |
| Library build | `npm run build:lib` | 0 |
| Contract | `npm run check:contract` | 0, `PASS eslint gate` |
| Rule validator | `validate_web_sdk.py --path .` | 1, **the same as `main`**: `critical=12 major=3 minor=18` both before and after, no new finding in changed files (the DataGrid.tsx file-length baseline entry was re-keyed to its new first line) |
| Screenshots | `node scripts/screenshots.mjs` | `PASS screenshots: 30 sections` after reviewing and updating `light/dark-data-grid.png` |
| Browser | showcase on :3011 | Mark-ups table 963px in a 963px area, no horizontal scroll; Lots (1034px of columns) still scrolls in a 963px area; clearing a name → cell `data-status="error"`, old value back, live region "Name not saved: A mark-up needs a name"; settings popover order is correct |

## Known gaps (not in this change)

Both were fixed in 0.7.1 ([geosynk-lab/vsw-ui#14](https://github.com/geosynk-lab/vsw-ui/issues/14)).

- `Select` (the public component) does not give its combobox an accessible name from its `label`. axe reports
  `aria-input-field-name`. The Units select an app puts in `settingsExtra` will have this problem until `Select` is fixed. The
  grid's own select editor works around it with `SelectDisplayProps["aria-label"]`.
- `Icon title` on MUI-sourced icons: MUI's `SvgIcon` adds `aria-hidden="true"`, which hides the title. `GridBodyCell` puts the
  name on a wrapper span instead.

## Methodology

**Why fill is computed in JS.** `table-layout: fixed` with `width: 100%` would make the browser spread spare width
over *every* column, including the ones the user resized, which breaks "keep any width the user set by dragging".
So the grid works out the widths itself:
- **Measure.** A ResizeObserver on the scroll area reads `clientWidth`, which excludes the border and the vertical scrollbar. So the
  filled row never causes a horizontal scrollbar.
- **Classify.** A column is `fixed` when it is the checkbox column or has an entry in TanStack's `columnSizing` state.
  That state holds only widths the user set, so "user-resized" is just `id in columnSizing`.
- **Distribute.** `fillColumnWidths` floors each share, `floor(spare × w / Σw)`. The pixels left over go to the last flexible
  column, so the widths add up to exactly the container width. Rounding each share to the nearest pixel instead could
  overshoot by a pixel and show a scrollbar.
- **Reset.** "Reset column widths" clears `columnSizing`, so every column becomes flexible again.

**The drag-start trap.** TanStack's resize handler reads the column's *stored* size when a drag starts, but with fill
the column is shown wider. The header first writes the shown width into `columnSizing`, then starts the drag
on the next tick, once that width is in table state. Otherwise the column would jump narrower on the first mouse move.

**Editing as a small state machine.** `useCellEditing` holds the state:
- `editing` (at most one open cell),
- `pending` (values waiting for `onCellEdit`, shown in place of the row value),
- `errors` (per cell),
- `announcement` (a polite live region).

The grid never changes `rows`; the app owns its data. So "put the old value back" just means dropping the pending
draft: the cell then shows `column.value(row)` again.

**One outcome per editor.** Enter, Tab, Esc, a pick in the list, and the blur that comes when the editor unmounts can
all fire for one edit. A `done` ref in `CellEditor` lets only the first one count. For the select, MUI closes the menu
*before* it reports the picked value. So closing the menu schedules a cancel for the next tick, and a pick that arrives
first wins.

**Keeping edits away from the row.** React's synthetic events bubble through portals to their React parents.
So a click on the select's menu (which is rendered in a portal) would still reach the row's `onClick`.
The editor's wrapper stops `click`, `dblclick`, `mousedown` and `keydown` from going further. The cell's own Enter / F2 handler stops
propagation too, and the row only reacts to keys on itself (`e.target === e.currentTarget`). Selection changes only
through the checkbox, so editing never changes it.
