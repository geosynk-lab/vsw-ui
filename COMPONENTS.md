# vsw-ui components — what to use

Rules for people and AI agents building VertiGIS Web panels. Everything here is imported from
`@geosynk/vsw-ui`. The showcase (`DEV_HTTP=1 PORT=3011 npm start`) shows every component in every state.

## Hard rules

1. **Import UI from `@geosynk/vsw-ui` only.** Do not import `Button`, `IconButton`, `TextField`, `Chip`, `Alert`,
   `ToggleButton`, `Tabs`, `Dialog` or `ButtonBase` from `@mui/material` in an app. Layout primitives
   (`Box`, `Stack`, `Typography`) from MUI are fine.
2. **No icon library imports.** Use `<Icon name="…" />` or a component's `icon` prop. Missing icon → add a name to
   `src/lib/icons/registry.ts` (MUI Outlined first, lucide only if MUI has none).
3. **No colours, radii, font sizes or shadows in app code.** Not in `sx`, not in `style`, not in CSS. If a look is
   missing, add a variant to vsw-ui. Spacing uses `SPACE` / `SPACE_ROLE` (8px grid).
4. **Every new panel starts from a template** (`SidebarPanel` or `DetailPanel`). Never hand-build loading, empty or
   error views.
5. **One primary button per view.** Default button is secondary.

## For X, use Y

| You need | Use | Not |
|---|---|---|
| An action with a label | `Button` (secondary default) | MUI `Button`, `ButtonBase` |
| The main action of a view (one) | `Button variant="primary"` | a second primary |
| Delete / remove / irreversible | `Button variant="danger"` (in a ButtonBar `start`) | red `sx` |
| A low-emphasis action (Reset, Cancel inline, link-like) | `Button variant="ghost"` | text links styled by hand |
| An action with only an icon | `IconButton icon label` (label is required) | an icon in a `Button`, `<svg onClick>` |
| An on/off icon (show layer, pin) | `IconButton selected` | colour change by hand |
| Footer actions (dialog, form, panel) | `ButtonBar` (secondary … primary, danger in `start`) | a hand-made flex row |
| More actions than fit | `MenuButton` (danger items last) | a row of 5 icon buttons |
| Pick one of 2–4 short options (view, unit) | `ToggleGroup` | Tabs, radio buttons |
| Pick one of 2–5 options, all visible, with words | `RadioGroup` | |
| Pick one of a short fixed list | `Select` | |
| Pick from a long list / type to filter / multi-select | `SearchableSelect` | `Autocomplete` from MUI |
| Text input | `TextField` (label above, hint / error below) | floating MUI labels |
| A search box | `SearchField` (clear, filter button, count, loading) | `TextField` + icon by hand |
| A choice applied later (Save / Apply) | `Checkbox` | Switch |
| A setting that applies at once | `Switch` | Checkbox |
| A number / range within limits (opacity, chainage) | `Slider` | |
| A filter pill, a picked value, an active filter | `Chip` (`selected`, `onRemove`) | `StatusBadge` |
| A read-only status or count | `StatusBadge tone` | `Chip`, coloured text |
| A message inside a form or panel | `InlineMessage tone` | MUI `Alert`, a red `Typography` |
| A panel or list is loading | `LoadingState` (skeleton for lists, spinner for panels, linear for refresh) | a bare `CircularProgress` |
| Nothing to show / no results | `EmptyState` (`icon="search"` for no results) | "No data" text |
| A panel could not load | `ErrorState onRetry` | an InlineMessage in place of content |
| The top of a panel | `PanelHeader` (≤ 3 ghost IconButtons, `onBack` for drill-down) | a custom header |
| Search + view controls under the header | `Toolbar` | |
| A titled / collapsible group | `Section` (`defaultOpen` makes it collapsible) | `ButtonBase` + `Collapse` |
| An item in a list | `ListRow` (title, meta, icon, badges, actions, selected) | `ButtonBase` rows, `ListItemButton` |
| Views of the same item (Details / Tests / Files) | `Tabs` | ToggleGroup |
| Tabular data in a panel | `DataTable` (sortable, numbers right) | MUI `Table` by hand |
| A modal | `Dialog` (title, close, ButtonBar footer; sm / md / lg) | MUI `Dialog` by hand |
| A list panel | `SidebarPanel` template | |
| One item's details | `DetailPanel` template | |

## Sizes

- Controls are **32px** (`md`, default). Use `size="sm"` (28px) only inside dense rows and compact toolbars.
- Icons: 16 in controls, 20 in icon buttons, 24 in empty / error states — set by the components, never by hand.
- Text: use `Typography` variants (`body2` is the host's body text, `caption` its small text). Never set `fontSize`.

## Writing

- Buttons say what happens: "Save", "Export CSV", "Delete lot" — not "OK", "Submit", "Yes".
- Empty states say what is empty and what to do: "No lots yet" + one action.
- Errors say what failed, plainly, without codes or stack traces, and offer Retry when it can help.
