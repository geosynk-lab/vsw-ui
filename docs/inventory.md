# UI inventory of the VertiGIS Web repos

Source: `04-Vertigis-Web/{basemap, design, gisannotator, itp, monitoring, pavement, photo360, pim, punchlist, trimble, propellerhistory}/src`,
counted 2026-11-27. "files" = files importing the element; "repos" = repos using it.
This is the evidence behind the vsw-ui catalogue (`implementation_plan.md` §6).

## MUI elements in use

| Element | files | repos | Most used props |
|---|---|---|---|
| Button | 140 | 10 | `size="small"` 133 · `variant="outlined"` 128 · `startIcon` 59 · `contained` 29 · `text` 18 · `color="error"/"warning"` 8 |
| IconButton | 91 | 10 | `size="small"` 138 · `color="error"` 5 |
| Tooltip | 92 | 7 | `placement="top"` 33 |
| Paper | 57 | 9 | |
| TextField | 43 | 8 | `size="small"` 44 · `fullWidth` 15 |
| ButtonBase | 35 | 6 | hand-built clickable rows: group headers, collapsible sections, tree / list rows, option cards |
| ToggleButton / Group | 33 / 21 | 7 / 6 | `exclusive` 16 · `size="small"` 12 · `fullWidth` 5 |
| Alert | 28 | 8 | `error` 19 · `info` 9 · `warning` 6 · `success` 2 |
| Chip | 25 | 6 | `size="small"` 43 · `outlined` 9 · selected-state toggles |
| CircularProgress | 25 | 8 | |
| InputAdornment | 24 | 7 | search icons, clear buttons |
| MenuItem / Menu | 20 / 9 | 7 / 3 | |
| Checkbox | 16 | 7 | with FormControlLabel (11) |
| Dialog (+Title/Content/Actions) | 16 | 6 | |
| Collapse | 16 | 6 | collapsible sections |
| Autocomplete | 13 | 6 | searchable select |
| Popover | 12 | 6 | filter menus |
| Card | 12 | 4 | |
| Table (+Head/Body/Row/Cell) | 9–11 | 5 | TableSortLabel 4 |
| Slider | 10 | 6 | `size="small"` 7 · `marks` 1 · range (chainage) |
| Select | 8 | 5 | `size="small"` 9 |
| Switch | 4 | 3 | `size="small"` |
| Tabs / Tab | 4 | 2 | `variant="fullWidth"` |
| Badge | 4 | 4 | |
| LinearProgress / Skeleton | 4 / 3 | 3 / 2 | |
| Accordion | 2 | 2 | |
| Radio / RadioGroup | 2 | 1 | |

`@vertigis/web/ui` is imported in 3 repos only (photo360 30, propellerhistory 6, trimble 2).

## Hand-built component kinds (by file name)

| Kind | files | repos |
|---|---|---|
| Toolbar | 19 | 9 |
| Header | 19 | 8 |
| Card | 32 | 7 |
| Filter | 18 | 7 |
| Panel | 19 | 6 |
| Loading | 18 | 6 |
| List | 18 | 6 |
| Banner | 8 | 6 |
| Error | 6 | 6 |
| Table | 18 | 5 |
| Section | 16 | 5 |
| Row | 11 | 5 |
| Dialog | 9 | 5 |
| Footer | 8 | 5 |
| Select | 7 | 5 |
| Search | 7 | 4 |
| Badge | 5 | 4 |
| Drawer / Sidebar | 13 / 8 | 4 / 4 |
| Picker | 9 | 4 |
| Slider / Slicer | 3 / 2 | 3 / 2 |
| EmptyState | 3 | 3 |

## What this means for the catalogue

- **Secondary (outlined) is the default button**, not primary.
- MUI `size="small"` is used almost everywhere; in the host it renders about 31–32px tall, so it maps to
  vsw-ui `md` (32px, the default). vsw-ui `sm` (28px) is for dense rows (table rows, compact toolbars).
- Every icon button needs a tooltip (92 Tooltip files, placement top).
- `ButtonBase` rows → one `ListRow` and one `SectionHeader` (collapsible).
- Toolbar, Header, Footer, Panel, Banner → page pieces and a `SidebarPanel` template.
- Loading, Error, EmptyState are rebuilt in 6 repos → one set of state components.
