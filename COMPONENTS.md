# vsw-ui components — what to use

Rules for people and AI agents building VertiGIS Web panels. Everything here is imported from
`@geosynk/vsw-ui`. The showcase (`DEV_HTTP=1 PORT=3011 npm start`) shows every component; Button and IconButton have a full variant × state matrix, the rest show their main states.

## Hard rules

1. **Import UI from `@geosynk/vsw-ui` only.** From `@mui/material` an app may import only these layout and text
   primitives (type imports are always fine); everything else is a vsw-ui component. The ESLint preset enforces
   this list and `npm run check:contract` keeps it equal to `contract/components.json` → `allowed`:
   <!-- allowed:@mui/material -->`Box`, `Stack`, `Grid`, `Container`, `Typography`, `Divider`, `Paper`, `Card`, `CardContent`, `CardMedia`, `Tooltip`, `Collapse`, `Fade`, `Grow`, `Link`, `List`, `Menu`, `MenuItem`, `ClickAwayListener`, `Portal`, `useMediaQuery`<!-- /allowed -->
2. **Use `<Icon name="…" />` for standard actions.** For domain-specific icons not in `src/lib/icons/registry.ts` (e.g. discipline or specialty CAD icons), register them once with `registerIcons({ tower: <svg …/> })` (declare the name in `VsuiCustomIcons`) and use them by name, or pass a `lucide-react` element directly to any component's `icon` prop (`IconProp`). Do not import `@mui/icons-material`, `react-icons`, or FontAwesome directly.
3. **No colours, radii, font sizes or shadows in app code.** Not in `sx`, not in `style`, not in CSS, and no
   `styled()` / emotion. If a look is missing, add a variant to vsw-ui. Spacing uses `SPACE` / `SPACE_ROLE` (8px grid).
   No raw `<button>`, `<input>`, `<select>`, `<textarea>` or `<table>`: use the vsw-ui control.
4. **Every new panel starts from a template** (`SidebarPanel`, `DetailPanel`, `FormPanel` or `TablePanel`). Never
   hand-build loading, empty or error views, and never pick body padding by hand: say what the body holds with `content`.
5. **One primary button per view.** Default button is secondary.

## For X, use Y

| You need | Use | Not |
|---|---|---|
| An action with a label | `Button` (secondary default) | MUI `Button`, `ButtonBase` |
| The main action of a view (one) | `Button variant="primary"` | a second primary |
| Delete / remove / irreversible | `Button variant="danger"` (in a ButtonBar `start`) | red `sx` |
| A low-emphasis action (Reset, Cancel inline, link-like) | `Button variant="ghost"` | text links styled by hand |
| An action with only an icon | `IconButton icon label` (`ghost`, `ghost-danger` for dense row delete, `outlined`, `primary`, `danger`, optional `badge`; `tooltip` for longer text or content than the short `label`, `tooltipPlacement="right"` in a vertical toolbar) | an icon in a `Button`, `<svg onClick>` |
| An on/off icon (show layer, pin) | `IconButton selected` | colour change by hand |
| Footer actions (dialog, form, panel) | `ButtonBar` (`inset` for standalone footer padding + top border; danger in `start`) | a hand-made flex row |
| Standard form / editor footer (Cancel, Exit, Print, Delete, Save) | `FormFooter` (`saving`, `canSave`, `status`, `size="sm"` for narrow panels, `inset`) | custom `EditorFooter` / `ValidateFooter` |
| More actions than fit | `MenuButton` (danger items last) | a row of 5 icon buttons |
| A family of tools in one toolbar slot (draw lines / areas, select modes) | `ToolGroupButton` (`items`, `value`, `onSelect`; click runs the last tool, caret picks another; `caret="corner"` + `menuPlacement="side"` for touch and vertical rails) | one IconButton per tool, or a MenuButton that hides the active tool |
| A drawing / selection toolbar (a row or column of tools) | `ToolRail` (`label`, `orientation`, `overflow="wrap" \| "menu"`) with `ToolRailSeparator` between groups; one Tab stop, arrow keys move | `Stack role="toolbar"` + `Divider`; every tool its own Tab stop |
| An icon button that collapses / expands something (a dock, a section) | `IconButton expanded` (aria-expanded only: no popup flag, no open tint) | `open` (that is for menus) |
| An icon button that opens a menu or popover | `IconButton` with `open` (and `endIcon="expand"` for a list of choices; `menuMark` for a small corner mark on a button that opens a list or picker; `shortcut` for the tooltip) | an icon-only `Button` that flips to primary while open |
| Several on / off options side by side (show length, area, angles) | `ToggleGroup multiple` (`wrap` for many; `preview` for line-style samples) | loose IconButtons; Buttons with manual `aria-pressed` |
| Pick one of 2–4 short options (view, unit) | `ToggleGroup` (option `ariaLabel` when the spoken name differs from the `tooltip`; `variant="separate"` for gapped buttons that share the full width) | Tabs, radio buttons |
| Pick one of 2–5 options, all visible, with words | `RadioGroup` | |
| Pick one of a short fixed list | `Select` (`ariaLabel` when there is no visible label) | |
| Pick from a long list / type to filter / multi-select | `SearchableSelect` (`limitTags={1}` for compact `+N` counter) | `Autocomplete` from MUI |
| Pick from rich options: picture, second line, groups, tiles, search (symbol, style, template) | `PickerSelect` (`renderValue`, `listLayout="grid"`, `columns="auto"`, `searchable`, `loading`, `empty`; `aria-label` when there is no visible label); `ListBox` when the list is always visible | Button + PopoverPanel + TextField with `role="option"` on buttons |
| Text input | `TextField` (label above, or beside via `layout="inline"` + `labelWidth`, hint / error below) | floating MUI labels |
| A form field whose control is a button (draw boundary, pick location) | `Field` (label, hint, error) wrapping a secondary `Button` | a `Paper` / `Card` around one field |
| Number picker with − / + steppers & unit | `NumberField` (`min`, `max`, `step`, `unit`, `precision`; `nullable` for an optional value) | raw `<input type="number">` |
| Date or date-time picker (MUI-X-style calendar) | `DateField` (`withTime` or `DateTimeField`) | raw `<input type="date">`, external pickers |
| Date range picker (range calendar + presets) | `DateRangeField` (`variant="dropdown" \| "inline"`, `presets`, `withTime`) | two loose date inputs |
| File upload / attachment dropzone | `FileField` (`accept`, `multiple`, size + remove) | raw `<input type="file">` |
| A search box | `SearchField` (clear, filter button, count, loading) | `TextField` + icon by hand |
| Active filter chips + Clear all | `ActiveFilters` | hand-built chip rows |
| A choice applied later (Save / Apply) | `Checkbox` | Switch |
| A setting that applies at once | `Switch` | Checkbox |
| A number / range within limits (opacity, chainage) | `Slider` (`valueDisplay="ends"` under a chart: values under the track ends in `micro` text; `reversed` to match a reversed ChainageTrack; `ariaLabel` for a fuller thumb name; screen readers read `format` (or `valueText`), "10 m" not "10"; `valueDisplay="inline"` for label \| track \| value on one row (`labelWidth` lines stacked ones up), `"none"` for no value text; `hideLabel` hides the label but keeps it as the name, so `valueDisplay="none" hideLabel` shows only the thumbs) | two native range inputs |
| A filter pill, a picked value, an active filter | `Chip` (`selected`, `onRemove`; `size="sm"` for dense counts such as "7", "99+" in a list-group header) | `StatusBadge` |
| A read-only status or count | `StatusBadge tone` (`size="sm"` in dense rows and card corners, `size="xs"` for code badges on dense cards; `value` for a two-part `label \| value` pill) | `Chip`, coloured text |
| A badge that opens what it counts (12 failed lots) | `StatusBadge onClick` (it becomes a button that keeps the badge look; an `ariaLabel` must contain the visible text: "Fail 12, show failed lots") | a `Chip` styled as a badge, a `Box onClick` |
| The colour of a thing in the data (a layer, a test result, a series) | a `DataColor`: `{ palette, key }` (app calls `registerPalettes` once at bootstrap; an entry is `"#hex"` or `{ fill, text }`), `{ status }` (CHART_STATUS), `{ series: 0–7 }`, `{ tone }`, `{ theme }`; `DataFill` `solid` · `hatched` (gap) · `dashed` (error) · `empty` (not commenced). For canvas / maps / Plotly: `resolveDataColor(c, isDark)` → `{ fill, text }` hex; any token or `cssFill` with host overrides: `resolveColorToRgba(colorOrCssVar, alpha?)` → `rgba(…)` (nested `var()` fallbacks) | hex in app code, a colour lookup table per repo |
| A status or label in a data colour (layer code, lot result) | `StatusBadge color={DataColor} fill` | a `Chip` or `Box` coloured by hand |
| A status colour set in config (project or review status) | `StatusBadge color` / `ItemCard status.color` with a name from `THEME_COLORS` (check with `isThemeColor`) | a hex or rgb value from config, `sx` colour |
| A message inside a form or panel | `InlineMessage tone` | MUI `Alert`, a red `Typography` |
| A transient confirmation ("Saved", "Copied") | `useToast().show({ message, tone, action })` under one `ToastProvider` (queued, one at a time; `position="top-center"` etc. on the provider or per toast, default bottom-right); `Toast` for a single controlled one | MUI `Snackbar` by hand; toast state and timers in app code |
| Determinate progress / QA coverage | `ProgressBar` (`value`, `label`, `detail`, `tone`; `segments` with DataColors for a stacked pass / fail / missing bar: each part a `value` percent or a `count`, normalised to `total` or to the sum) | bare `LinearProgress` |
| A panel or list is loading | `LoadingState` (skeleton for lists, spinner for panels, linear for refresh) | a bare `CircularProgress` |
| Multi-source startup loading page (animated strip + checklist) | `LoadingScreen` (`steps`, `onRetry`, `onExit`; `segments` colours the strip per item with DataColors, folded to 40 drawn segments by the most common colour of each run, or the most severe with `segmentFold="worst"`; `progress` 0–100 drives the figure for batched downloads; `failureFigure="percent"`, `figureMotion="eased"` (reduced-motion aware); on failure Retry sits under the figure (count or percent) and Exit in a footer row at the bottom left; the screen fills its container's height, so in a SidebarPanel Exit sits at the very bottom; `retryPlacement="actions"` / `"heading"` move Retry) | custom `PavementLoading` / `DataLoadingCard` |
| Blocking wait overlay for Save / PDF / Export (animated icon + optional progress/facts/cancel) | `BusyOverlay` (`icon="save" \| "print"`, `progress`, `facts`, `onCancel`) or `BusyLine` | custom `SavingOverlay` / `PrintProgressOverlay` |
| Catching runtime errors in a panel | `ErrorBoundary` (renders `ErrorState` + Retry) | per-repo error boundaries |
| Nothing to show / no results | `EmptyState` (`icon="search"` for no results) | "No data" text |
| A panel could not load | `ErrorState onRetry` | an InlineMessage in place of content |
| The top of a panel | `PanelHeader` (≤ 3 ghost IconButtons, `onBack` for drill-down) | a custom header |
| Search + view controls under the header | `Toolbar` | |
| A titled / collapsible group | `Section` (`icon` before the title; `defaultOpen` makes it collapsible: a line above, the body indented under the title; `flush` keeps a list full width; `disabled` mutes the header, blocks toggling and keeps the body collapsed, `disabledHint` is its tooltip, and the `action` slot stays live for an on / off eye) | `ButtonBase` + `Collapse` |
| An item in a list | `ListRow` (title, meta, icon, badges, trailing, actions, selected; `size="xs"` (28px) for one-line dense tool lists; `onClick(event)` for Ctrl / Shift; `editing` + `onRename` for inline rename; `""` means the name was cleared) | `ButtonBase` rows, `ListItemButton`, a wrapper div to read modifier keys |
| A drop line in a drag-to-reorder list | `DropIndicator` (`placement="before" \| "after"` on the row's top or bottom edge, in a `position: relative` row; `inset` in SPACE steps for nested rows) | a `Divider` or a hand-drawn line |
| Read-only attribute pairs in a detail view | `KeyValueList` (`items`, `copyValue`, `dense`) | hand-built `Stack` pairs |
| Views of the same item (Details / Tests / Files) | `Tabs` | ToggleGroup |
| A few pages of one view (chart pages, steps of a tour) shown as dots | `Pager` (`count`, `active`, `onChange`, `label`, `labels` per page; one Tab stop, arrows / Home / End; `showCurrent` + `onCurrentClick` for a clickable current label) | a row of dot `Box`es with `onClick` |
| Tabular data in a panel | `DataTable` (sortable, numbers right, codes and flags `align="center"` (also DataGrid column `align`, AdvancedTable `meta.align`); column `rowHeader` makes that column `th scope="row"`) | MUI `Table` by hand |
| A modal | `Dialog` (title, close, ButtonBar footer; sm / md / lg; `headerless` drops the title row and close button and gives the content even padding on all sides, so a `PanelBanner` first child sits inset evenly; `title` then becomes the `aria-label`) | MUI `Dialog` by hand |
| A delete / confirmation prompt | `ConfirmDialog` (`danger`, `confirmLabel`); `Popconfirm` for a quick yes / no next to the button; `MenuAction.confirm` for a menu item | a full `Dialog` by hand; a confirm inside a toast |
| Slide-over filter / sort sheet or slide-out drawer menu | `DrawerPanel` (`open`, `onClose`, `side="full" \| "left" \| "right"`, `footer`) | hand-positioned overlays |
| Compact anchored filter / options popover | `PopoverPanel` (`anchorEl`, `onClose`, `title`, `footer`) | raw MUI `Popover` |
| A panel floating over the map (selection toolbar, style sheet) | `FloatingPanel` (`placement` or a free `position`, `label`, `role="toolbar" \| "dialog"`, `layer`, `inset`; ref and handlers pass through) | an absolutely positioned `Paper` placed by hand in app CSS |
| Text on the map (measurement, feature name) | `MapLabel` (`scale`, `tone`) | `transform: scale()` on a label |
| A person (author, presence, assignee) | `Avatar` (`name`, `src`, `size`; `label` for "Assigned to …", `interactive={false}` inside a clickable row) | a `StatusBadge` + `Tooltip` faking initials |
| Text that may not fit on one line | `TruncatedText` (tooltip only when cut, keyboard-reachable) | native `title=` (mouse only) |
| A small picture, a drag grip, a scrolling box | `Thumbnail` (`xs` 20 for a symbol beside a title), `DragHandle` (spread the drag library's props), `ScrollArea` | `<img>` / `<svg>` / `overflow: auto` by hand |
| Line width, dash and arrowheads | `StrokePicker` (`arrows`); `StrokePreview` for a line sample | option SVGs and a width popover by hand |
| Hierarchical drill-down path (3+ levels) | `Breadcrumbs` (`items`, `maxItems`) | hand-joined `/` strings |
| Contextual bulk actions for selected rows/cards | `SelectionBar` (`count`, `onClear`, actions) | custom selection banner |
| Compact multi-step wizard bar (360px panels) | `Stepper` (`steps`, `activeStep`, `onStepClick`) | bulky MUI `Stepper` |
| Map or chart legend (dot / swatch / line) | `Legend` (`items` with DataColor `color`, `fill`, `line="dashed"`; toggleable series: `off` + `onToggle` on the Legend or the item; `ariaLabel`, `tooltip` per item; on the Legend: `ariaLabel` names it, `columns` for a grid, `grow` for equal-width items) | hand-built legend rows |
| Radio-style selectable mode / format card | `OptionCardGroup` + `OptionCard` (`value`, `title`, `description`, `icon`) | hand-built selectable `Paper` |
| The brand header of a widget or form | `PanelBanner` (icon left; with `onBack` the icon moves right; `overline`, `subtitle`, `actions`) | a yellow `Paper` by hand |
| A card in a list (lot, package, file, punch item) | `ItemCard` (`title`, `overline`, `code` / `codeSuffix`, `subtitle`, `status` + `statusStripe`, `indicator` + `indicatorTone`, `tintColor`, `badges`, `actions`, `selected`, `highlight`, `size="sm"`; `body` for an always-visible metadata grid that is not the expandable part; `onClick(event)` for Ctrl / Cmd / Shift multi-select) | `Card` + `CardActionArea` by hand |
| A card with your own layout inside (a lot summary grid, a mini chart) that needs the card look: stripe, hover, selected | `SurfaceCard` (`statusStripe` tone or DataColor, `selected` + `selectedStyle="tint" \| "outline"`, `clickable`, `onClick(event)` + `ariaLabel` (the body is one button), `actions` outside it, `padding` (`"xs"` 4px to `"md"`, or per axis `{ x, y }`), `fill` to stretch to the parent's height, `gap` between body children, `clip={false}` to let content spill) | ItemCard's internal `vsui-*` classes on a MUI `Card` |
| An outlined surface: a group of fields, a thin bordered strip (`padding="xs"` or `{ x: "sm", y: "xs" }`), the frame of an iframe or map canvas that fills its parent (`padding="none"` + `fill`, the content `flex: 1`) | `SurfaceCard` | `Paper variant="outlined"` with padding / border `sx` |
| A sheet that opens inline under a toolbar and pushes the list down (filters, options) | `SurfaceCard` `open` (height transition, unmounted while closed) | `Collapse` + outlined `Paper` by hand |
| A card that opens in place | `ItemCard` with `children` (click toggles, optional `hideChevron`) | `Collapse` by hand |
| A custom card whose detail area opens from app state (a selection), not a click on the card | `SurfaceCard` `details` + `detailsOpen` (+ `detailsId` for `aria-controls`): under a divider, unmounted while closed | `Collapse` inside a `SurfaceCard` by hand |
| A KPI number | `StatCard` inside `StatGrid` (`columns={4}` or `{ xs: 2, md: 4 }` for a fixed grid; `gap="xs" | "sm" | "md"`) | a big `Typography` |
| Groups inside groups (packages → layers → lots, disciplines → folders → files) | `GroupTree` (`variant="default" \| "category"`, `renderItem` returns ListRow or ItemCard; open state from `defaultOpen`, or controlled by `expanded` (group ids, any depth) + `onToggle(id, open)` when a store owns it) | a recursive list by hand |
| A record ID above a name (project ref, reference number) | `overline` on `ItemCard` or `PanelBanner` | a caption `Typography` above the title by hand |
| Search text marked in results | `highlight` on ItemCard, or `HighlightText` (`query` a phrase or a list of words; `tone="subtle"` for a neutral grey mark) | `<b>` by hand |
| A data table with filters / columns / drag-reorder / settings / many rows | `DataGrid` from `@geosynk/vsw-ui/data-grid` (TanStack; `fill` to stretch columns, column `grow: false` to keep a width, `toolbarStart` / `toolbarEnd` slots, `settingsExtra` for app settings in the gear popover) | MUI X DataGrid |
| A table DataGrid cannot do: grouping with totals, tree rows, pinned columns, header groups, server-side sort / filter / paging, any other TanStack feature | `useAdvancedTable` + `AdvancedTable` from `@geosynk/vsw-ui/advanced-table` (`AdvancedTableToolbar`, `AdvancedTablePagination`, `selectColumn()`, `rowNumberColumn()`; see "AdvancedTable") | `useReactTable` by hand, `@tanstack/react-table` imports |
| Cells the user edits in place (rename, change type, fix a length) | `DataGrid` column `edit` (`"text" \| "number" \| "select" \| "date"`, `editOptions`, `editable(row)`) + `onCellEdit` (see "DataGrid editing") | an input in a `cell` renderer |
| A small static table | `DataTable` | |
| A heat-map matrix (pass rate by lot × layer) | `DataTable` column `cellColor: row => DataColor \| undefined` (filled cell, contrast-safe text); on the table `cellGap` (fills as tiles, 2px apart) and `columnLines` (rule between columns) | cell `render` returning a coloured `Box` |
| A table that is loading, failed or empty | the table's own `loading`, `error` (`ErrorStateProps`, `onRetry`) and `empty` (`EmptyStateProps`) props; the highlighted row is `activeKey` on all three tables | a spinner or message composed around the table |
| Ranges along a chainage (pavement layers, conformance by lot, work status) | `ChainageTrack` (one Tab stop, arrows in screen order; `segments` with DataColor + fill, `boundaries`, `activeId`, `onSegmentClick(seg, el)`, `reversed`, `size` or `height` in px) inside `ChainageRow` (`variant="track" \| "group" \| "subgroup"`, `labelWidth`; group collapses with `open` / `onToggle`; `tooltip` on the title; `titleAlign="track"` starts the title at the track, `titleAlign="center"` centres a group title between two dashed rules) | absolutely positioned `Box`es with hex backgrounds |
| The chainage axis under / over tracks | `ChainageRuler` (`ticks`, `format`, `labelWidth`, `startLabel` / `endLabel`, `label` in the label column, `tickPlacement="above"` over the tracks) | hand-placed tick labels |
| A cursor or boundary line across a chainage chart | `ChainageMarker` (`at` + `min` / `max` + `labelWidth`, or `px`; `variant="cursor" \| "boundary"`, `label`, `badge`, `tooltip`, `topOffset` / `bottomOffset`) inside the chart's `position: relative` box | a 1px `Box` with a border colour |
| Details on hover / focus with a title and rich content | `RichTooltip` (`title`, `content`, `interactive`; never buttons or links inside: use `PopoverPanel`) | a dark `Tooltip` stuffed with layout |
| A chart | Nivo `Responsive*` with `theme={useNivoTheme()}` and `chartColors()` inside `ChartCard` (`@geosynk/vsw-ui/charts`; legend items take DataColors, `legendAlign`, `showSingleLegend`, a side panel in `aside` with `header="full"` to span the title over it, `asideStackBelow="md"` to stack it under the plot on narrow viewports (media query, not card width), `footer` under both or `footerSpan="plot"` under the plot only; `asideWidth` / `asideMaxWidth` in px, a CSS length or per breakpoint; `asideScroll` + `asideLabel` to scroll a long aside within the plot row) |
| Nivo colours from DataColors | `colors={dataColorAccessor(isDark)}` (reads `color` on each datum or series, or `colorOf`), `nivoColor(color, isDark)` for one hex, from `@geosynk/vsw-ui/charts` | `resolveDataColor(...).fill` mapped by hand |
| A distribution with stacked parts (deviation histogram, results per range) | `BarHistogram` (`bins` of `{ label, segments: { value, color: DataColor }[] }`, `height`, `ariaLabel`, `legend`; per-bin `tooltip`; `minBarFraction={0.06}` so small bins stay visible) from `@geosynk/vsw-ui/charts` | flex `Box`es with heights by hand, an SVG `rect` per bar | a Nivo theme per repo, random colours |
| Pass / fail colours in a chart | `CHART_STATUS` | series colours for status |
| A custom Nivo `tooltip` / `sliceTooltip` renderer | return `ChartTooltip` (`title`, `rows` with DataColor dots, `children`) from `@geosynk/vsw-ui/charts` | a hand-styled `Paper` / `Box` |
| A note with bold, italic, underline, bullets or numbering | `RichTextField` (`maxLength` caps the stored HTML, `minRows`; grows with its text, never scrolls) from `@geosynk/vsw-ui/rich-text`; `RichText` to show the value read-only; `richTextToPlain` for search and export | TipTap or Quill set up in the app, a `TextField` with Markdown, `dangerouslySetInnerHTML` by hand |
| A colour input (with alpha) | `ColorField` (`alpha` default true) from `@geosynk/vsw-ui/color` | `react-colorful` or `<input type="color">` by hand |
| An inline GIS annotation swatch bar | `ColorSwatchBar` (`variant="circle" \| "square"`, `size="xs" \| "sm" \| "md"`, `+` alpha picker with an eyedropper where the browser has one; `eyeDropper={false}` turns it off) from `@geosynk/vsw-ui/color` | hand-built swatch strips |
| A list panel | `SidebarPanel` template (`title` optional for headerless panels, `headerVariant="header" \| "banner"`, `content="form" \| "list" \| "cards" \| "table"` sets the body padding so text lands on the panel gutter) | body padding by hand |
| One item's details | `DetailPanel` template (`headerVariant="header" \| "banner"`, `content`) | |
| An edit form in a panel | `FormPanel` template (`onSave`, `onCancel`, `dirty`, `valid`, `saving`, `saveError`; fields are its children) | a `<form>` + `FormFooter` composed by hand |
| A sheet docked at the bottom over the map (charts, results) | `DockPanel` template (`label`, `header` / `headerCenter` / `headerEnd` slots, `actions`, `height` and `offset` (px, CSS length or per breakpoint), `minimised` + `onMinimisedChange` (`unmountWhenMinimised`), `onClose`, `actionSize`, `bodyOverflow`, `headerPadding` (a SPACE step or one per breakpoint) and `headerMinHeight` (px); stacks at the theme's drawer level; `position="static"` in a layout slot) | a fixed `Paper` with `zIndex` and a `Divider` by hand |
| A panel that is one table | `TablePanel` template (the table fills it to the edges; `footer` for pagination) | `SidebarPanel` with zero padding by hand |

## Entry points

- `@geosynk/vsw-ui/eslint` — ESLint preset. It blocks the imports vsw-ui replaces (MUI controls, MUI X, icon
  libraries, hand-built TanStack tables, third-party toast / grid / chart / date libraries, emotion and `styled`),
  each with a message naming the vsw-ui component, and it reports raw HTML controls, cosmetic keys in `sx` / `style`
  and off-scale Typography variants. Add it last in the app's `eslint.config.js`: `export default [...sdkConfig, ...vswUi];`
- `npx vsw-ui-check` — runs only those rules over `src` and **exits 1 on an error**. Put it in CI: the VertiGIS SDK's
  ESLint config turns every error into a warning (`eslint-plugin-only-warn`), so `eslint` alone never fails on the gate.
  `--strict` also fails on the hints (icon-only Button, native `title=`, raw `<svg>`).
- `@geosynk/vsw-ui/contract/components.json` — the same catalogue as data: every component, its entry point, what it
  is for and which imports it replaces. The VertiGIS skill validator reads it (`"profile": "vsw-ui"`).
- `@geosynk/vsw-ui` — tokens, theme, icons, components, templates.
- `@geosynk/vsw-ui/data-grid` — needs `@tanstack/react-table` and `@tanstack/react-virtual`.
- `@geosynk/vsw-ui/advanced-table` — same peers as `data-grid`. Re-exports the TanStack helpers and types apps need
  (`createColumnHelper`, `get*RowModel`, `ColumnDef`, the state types…), so apps never import `@tanstack/react-table`.
- `@geosynk/vsw-ui/charts` — needs `@nivo/core`, `@nivo/theming` and the chart packages you use.
- `@geosynk/vsw-ui/color` — needs `react-colorful`.
- `@geosynk/vsw-ui/rich-text` — needs `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extensions`, `@tiptap/pm`,
  `@tiptap/core` (3.34+) and `dompurify`. Values are sanitised HTML; plain text from older records shows as paragraphs.

## Charts

- Series colours come from `chartColors(isDark)` in fixed order: series 1 is always slot 1. A 9th series folds into "Other".
- Two or more series always show a legend (ChartCard does it from `legend`). One axis only — never two y-scales.
- Status colours (`CHART_STATUS`) only mean status, never "series 4".

## Sizes

- Controls are **32px** (`md`, default). Use `size="sm"` (28px) only inside dense rows and compact toolbars.
- **One name for size: `size="sm" | "md"`** on every control, row, card and table (`ListRow`, `ItemCard`, `KeyValueList`, `DataTable`, `DataGrid`, `AdvancedTable`). The older `density` / `dense` props on those still work and are deprecated. `density` now means one thing: touch sizing on `VsuiThemeProvider`.
- Row heights are tokens (`ROW_HEIGHT_PX`: table 28 / 36, list 36 / 48, tree header 32) and follow touch density: read them with `rowHeight()` in CSS, `useRowHeightPx()` for a virtual list.
- Gutters: text in a panel starts on `SPACE_ROLE.gutter` (16px). Rows, group headers and section headers share `SPACE_ROLE.rowInset` (8px). A template's `content` prop picks the body padding (`CONTENT_PADDING`) so both line up; never add padding to make edges meet.
- Touch is handled by `VsuiThemeProvider density`, not by picking sizes. The default, `"auto"`, makes `sm` and `md` 44px on a coarse pointer (tablet), with rows, tabs and choice labels at least 44px and small inline targets (carets, swatches, steppers, chips) at least 32px. `"compact"` never enlarges; `"touch"` always does. Density is app-wide: one value per app. Never hard-code a control height: read `CONTROL_HEIGHT`, `rowHeight()` or `inlineTarget()` so it follows density.
- Icons: 16 in controls, 20 in icon buttons, 24 in empty / error states — set by the components, never by hand. A status icon (green pass, red fail) is `<Icon tone="success" />` or `<Icon color={DataColor} />`; without them icons draw in currentColor.
- Text: use `Typography` variants (`body2` is the host's body text, `caption` its small text). Never set `fontSize`.
  One role per variant (`TEXT_ROLE`): `h5` panel title, `h6` dialog or card title, `subtitle1` section title, `subtitle2` row title, `body1` reading text, `body2` body, `caption` meta, `captionStrong` bold meta (a label or figure in caption-size text), `overline` eyebrow, `micro` dense metadata. `h1`–`h4` are not on the scale: they fail typecheck and lint.
- Smaller text for a dense app is `VsuiThemeProvider textScale="compact"` (one step down, never below 11px), app-wide. Never step variants down by hand. Sizes are CSS variables (`FONT_SIZE`); canvas text reads `FONT_SIZE_PX` / `fontSizePx()`.

## Changes in 0.25.0

Backward compatible: one new value, and a new default layout for the failure state.

- `LoadingScreen` failure state: Retry sits directly under the big figure (the `1/3` count or the percent), centred
  to it, and Exit sits in a footer row at the bottom left, outside the card.
- `LoadingScreen` fills its container's height: it grows in a flex column (a `SidebarPanel` body) and takes
  `min-height: 100%` in a parent with a set height. The card stays at the top and the Exit row sits at the very bottom
  of the panel. Content taller than the panel scrolls, with Exit after it. Consumers inside a `SidebarPanel` (or another
  flex column) get this on update, with no code change. A consumer that wraps the screen in its own block element
  with `height: auto` must let that wrapper fill too (a flex column with `flex: 1`, or `height: 100%`).
- `retryPlacement` gains `"figure"`, the new default, for both `failureFigure` values. `"actions"` (under the text) and
  `"heading"` (beside the title) still work, and now place Retry only: Exit is always in the footer row. To match the
  other apps, drop an explicit `retryPlacement`.

## Changes in 0.24.0

Backward compatible: one new optional value.

- `Thumbnail` `size="xs"`: a 20px square for a symbol beside a list-group or row title, where a colour swatch or 20px
  icon sits. It draws no outlined frame (no border, no padding): the bare image fills the 20px box, `fit` is respected,
  and the small control radius stays. `alt` works as before; `""` keeps it decorative.

## Changes in 0.23.0

Backward compatible: new optional props and one new component.

- `ColorSwatchBar` `size="xs"`: the chip and circle are painted 14px (about 2/3 of `sm`), inside the same 20px touch
  target as `sm`, so only the look shrinks. Works for `variant` circle and square, and for `trigger="swatch"`.
- Eyedropper in the colour picker of `ColorSwatchBar` and `ColorField`: an `IconButton` ("Pick a colour from the screen")
  that uses the browser EyeDropper API. The picked colour is applied like a typed hex, keeping the current alpha.
  It renders only where `window.EyeDropper` exists (Chromium, Edge); cancelling is silent. `eyeDropper={false}` turns it off.
- `DropIndicator` (`placement="before" | "after"`, `inset` in SPACE steps, `className`): the drop line of a drag-to-reorder
  list. A 2px accent line with a small circle at its start, absolutely positioned on the top or bottom edge of a
  `position: relative` parent, with `pointer-events: none` and `aria-hidden`.

## Changes in 0.22.0

Backward compatible: two new optional props.

- `Section`: `disabled` (title and chevron muted with the theme's disabled colour and opacity, `aria-disabled` on the header,
  click does not call `onToggle`, body stays collapsed whatever `open` says; a disabled section shows the chevron even
  without `defaultOpen` / `open`) and `disabledHint` (a tooltip on the header). The `action` slot stays interactive.
- `Chip`: `size="sm"` (20px, micro text, 4px label padding) for dense counts in a list-group header; fits "99+".

## Changes in 0.21.0

Backward compatible: two new optional props, both off by default.

- `DataTable`: `cellGap` draws `cellColor` fills as tiles with a 2px gap in the panel colour, so neighbouring cells in a
  heat-map matrix read apart. `columnLines` draws a thin separator between columns, header included.

## Changes in 0.20.0

Backward compatible: one new optional prop, and two fixes with no API change.

- Fix: a tooltip no longer stays open when a click disables its button ("Move up" at the top of a list, "Next" at the
  last step). `IconButton` always renders its tooltip anchor (an inline-flex `span.vsui-tooltip-anchor`; it was only
  there while disabled, so the button remounted and the tooltip never got its mouse-leave); the accessible name and
  description stay on the button. `ToggleGroup` closes an option's tooltip when that option's disabled state changes.
- `StatCard`: `wrap` (`true` | `"label"`, default off) lets the label (and with `true` also the detail) wrap to at most
  2 lines, then cut with "…", instead of one cut line; the value stays on one line. Use it in narrow 2-column grids
  where "MIN. POINTS ACHIEVED" is cut. `StatGrid` takes the same `wrap` for all its cards; a card's own `wrap` wins.
- `TruncatedText`: `wrap` (default off) allows 2 lines; the tooltip then shows when the text is cut by height.

## Changes in 0.19.0

Everything is backward compatible: new optional props, and one widened type (`SurfaceCard` `padding`). The defaults
keep the 0.18 look.

- `SurfaceCard`: `padding` adds `"xs"` (4px) and takes one step per axis, `{ x: "sm", y: "xs" }` (a missing axis is
  `"md"`; types `SurfacePadding`, `SurfacePaddingStep`); `fill` stretches the card to its parent (`flex: 1`, at least
  100% of its height) and makes the body a column, so a child with `flex: 1` (a chart, an iframe, a map canvas) takes
  the rest; `open` makes it an inline sheet that opens and closes with a height transition (`timeout="auto"`) and is
  unmounted while closed; `details` + `detailsOpen` (controlled) show a region under the body after a divider,
  unmounted while closed, with `detailsId` for the opener's `aria-controls`; `gap` (a SPACE step) makes the body a
  spaced column (with `fill`, a child with `mt: "auto"` sits at the bottom); `clip={false}` sets `overflow: visible`
  (default `true`, clipped); the root gets `minWidth: 0` (it shrinks in a flex row) only with `padding="xs"`, per-axis
  padding or `fill`, so 0.18 cards keep their sizing.

SurfaceCard caveats:

- `fill` sets `minHeight: 100%`: in a definite-height column that also holds siblings, the card plus its siblings
  overflow the column. There, leave `fill` out and give the card `flex: 1` + `minHeight: 0` through a layout wrapper.
- `fill` inside `open` has no effect: the transition wrapper sits between the card and its parent.
- The default `overflow: hidden` clips focus rings, a slider's value label and thumb halo, and popover-like children
  that are not portalled; pass `clip={false}`. Only do that on a card that is neither clickable nor selected, where
  the hover / selected fill and the stripe no longer need clipping to the corners.
- The `detailsId` element exists only while the details are open (or closing), so set the opener's `aria-controls`
  only while `detailsOpen` is true.

## Changes in 0.18.0

Everything is backward compatible: new optional props, and one widened type (`ChartCard` `asideWidth`). The defaults
keep the 0.17 look.

- `DockPanel`: `headerPadding` (the header's side padding: a SPACE step or one per breakpoint,
  `{ xs: "sm", sm: "md", md: "lg" }`; default `"lg"`, the panel gutter) and `headerMinHeight` (px, default 40;
  `actionSize="md"` does not change it, pass `48` yourself).
- `ChartCard`: `footerSpan` (`"card"` default; `"plot"` puts `footer` under the plot column only, beside the aside, and
  under the plot above the aside when stacked); `asideWidth` takes px, a CSS length (`"20%"`) or one per breakpoint
  (`{ md: 280, lg: 320 }`, type `AsideLength`), and `asideMaxWidth` (default `"40%"`) the same; `asideScroll` caps the
  aside to the plot row while it sits beside the plot and scrolls it as a ScrollArea named by `asideLabel` (default
  "`title` details"); stacked it shows all its content.

## Changes in 0.17.0

Everything is backward compatible: new optional props, and three widened types (`DockPanel` `position`, `height` and
`offset`; `ChainageRow` `titleAlign`; `StatusBadge` `size`).

- `DockPanel`: `position="static"` (in the layout flow, full width, no drawer zIndex); `height` and `offset.left` /
  `offset.right` take a CSS length or one per breakpoint (`{ xs: "75vh", md: 420 }`, type `DockLength`);
  `headerCenter` (the header becomes a three-column grid, the middle centred) and `headerEnd`; `bodyOverflow`
  (`"auto"` default, `"hidden"`); `unmountWhenMinimised`; `actionSize` (`"sm"` default, `"md"`). `minimiseLabel` /
  `closeLabel` name the buttons; the minimise name stays the same, with `aria-expanded` and `aria-controls`.
  DOM change: the header's right side (`actions`, minimise and close) is now wrapped in `.vsui-dock-header-end`
  (rendered only when it has content), and `header` in `.vsui-dock-header-start`; a selector that expected the
  buttons as direct children of `.vsui-dock-header` must target `.vsui-dock-header-end`. With `headerCenter` the
  header is a grid from `sm` up (the right column grows rather than clip, the start truncates) and a flex row below.
- `Slider`: `hideLabel` (visually hidden, still the accessible name, and out of the layout: the header value stays
  right, the inline track starts at the edge); with `valueDisplay="none"` only the thumbs show.
- `StatGrid`: `gap` `"xs" | "sm" | "md"` (SPACE steps; default stays 8px).
- `BarHistogram`: `minBarFraction` (least height of a non-empty bin as a fraction of the plot height, e.g. `0.06`).
- `ChainageRow`: `titleAlign="center"` centres the title across the track column; a group draws it between two dashed rules.
- `ChartCard`: `asideStackBelow` (a breakpoint; below it `aside` stacks under the plot at full width) and `footer`
  (under the plot and the side panel). The breakpoint follows the viewport width, not the card's width.
- `StatusBadge`: `size="xs"` (14px, micro text, smaller dot) for code badges on dense cards; a clickable xs badge
  keeps a 24 × 24px hit area (WCAG 2.5.8).
- Tokens: `SPACE_PX.xxs` (`"2px"`, CSS only, no `SPACE` step) for insets inside tiny chips.

## Changes in 0.16.0

Everything is backward compatible. Two types were widened, which matters only if your code reads them back:

- `ChartCard` legend `LegendItem.color` (charts entry) is now `string | DataColor` (was `string`).
- `ItemCard` `highlight` and `HighlightText` `query` are now `string | readonly string[]` (were `string`).
- `ListRow` `size` adds `"xs"`; `Slider` `valueDisplay` adds `"inline"` and `"none"`; column `align` adds `"center"` on
  DataTable, DataGrid and AdvancedTable `meta`; `ROW_HEIGHT_PX.list` gains `xs`.

## Writing

- Buttons say what happens: "Save", "Export CSV", "Delete lot" — not "OK", "Submit", "Yes".
- Empty states say what is empty and what to do: "No lots yet" + one action.
- Errors say what failed, plainly, without codes or stack traces, and offer Retry when it can help.

## Data formatting & truncation

- **Numbers & units**: right-align numeric columns in tables, use tabular numerals (`font-variant-numeric: tabular-nums`), put a space before units (`25 m`, `1,420 m²`, except `%` → `95%`), and use an en-dash for ranges (`CH 1450–1600`).
- **Missing / null values**: render `—` (em-dash), never `"null"`, `"N/A"`, `"undefined"`, or blank space.
- **Truncation vs wrapping**: truncate single-line titles, codes, and headers with `noWrap` + `minWidth={0}` on the flex parent; let form labels, helper text, descriptions, and error messages wrap naturally.

## AdvancedTable

- The app owns the table: `const table = useAdvancedTable({ data, columns, getRowId, ...TanStack options })`, then
  `<AdvancedTable table={table} label="…" />`. Add the row models for what you use (`getSortedRowModel()`,
  `getFilteredRowModel()`, `getGroupedRowModel()` + `getExpandedRowModel()`, `getPaginationRowModel()`).
- Column `meta`: `align` (`"right"` for numbers), `filter` (`"text"` default, `"select"` with `filterFn: selectFilterFn`
  and `getFacetedUniqueValues()`, `"none"`), `grow: false` to keep a width with `fill`, `label` when `header` is not a string.
- Grouping: `state.grouping` plus `aggregationFn` and `aggregatedCell` on the columns; group rows show the value, a
  count and the aggregates, and open on click. Tree rows: `getSubRows`; the first data column is indented with an expander.
- Pinning: `columnPinning: { left: ["__select", "name"], right: ["status"] }`. Header groups: `columnHelper.group(...)`.
- Server data: `manualPagination` / `manualSorting` / `manualFiltering`, `rowCount` from the server, `loading` while
  fetching, and `AdvancedTablePagination` as `footer`. Fetch from the state you own (`pagination`, `sorting`,
  `columnFilters`, `globalFilter`) and drop answers to older queries.
- `height="fill"` takes the parent's height (the parent is a flex column or has a height). Selection is state you own,
  so nothing is reported until the user ticks a box. `renderSubComponent` turns virtual rows off (rows vary in height).

## DataGrid editing

- Cells are read-only unless the column has `edit` **and** the grid has `onCellEdit(row, columnId, value)`. `editable(row)` locks single rows.
- Double-click, or Enter / F2 on the focused cell, opens a `sm` TextField (text, number, date) or select. Enter or blur saves, Esc cancels, Tab / Shift+Tab saves and opens the next / previous editable cell.
- `value` is a string (text, date `YYYY-MM-DD`, select option `value`) or, for `number`, a number (`null` when cleared). An unchanged value is not sent.
- The grid never changes `rows`: update them in `onCellEdit`. Return a promise to show the cell as saving; reject it (with an `Error` whose message the user can read) to show the error in the cell and put the old value back.
- Editing never fires `onRowClick` or changes the checkbox selection (the first click of a double-click is still an ordinary row click).
- Put units in the column `header` and convert in `value` / `onCellEdit`; the Units choice belongs in `settingsExtra`.

## Forms & validation

- Validate on blur or submit — not aggressively on the first keystroke — and clear a field error as soon as the user fixes it.
- Show field-level errors on the input (`error="..."`) and server/network failures in an `InlineMessage` at the top of the form.
- Prevent double-submits with `FormFooter` `saving` (plus `BusyOverlay` for slow saves/prints).
- Controls in a form are `md` (32px): buttons, inputs, search, toggles. `sm` is for dense rows and compact toolbars only.
- Do not box a single field in a `Paper` or `Card`: surfaces have larger corners and a lighter border than inputs, so the field stops matching its neighbours. Group related fields with `Section`.

## Elevation, stacking & motion

- **Border OR shadow, never both**: flat surfaces inside a panel use a `1px` border (`COLOR.border.primary`) with no drop shadow; only floating surfaces (`Dialog`, `ConfirmDialog`, `Menu`, `Popover`, `Toast`, `FloatingPanel`) use `SHADOW.overlay`. `Paper elevation` 1–2 gives `SHADOW.raised`, 3+ `SHADOW.overlay`.
- **Stacking (`Z_INDEX`)**: use `Z_INDEX` (`focus: 1`, `sticky: 5`, `overlay: 10`, `drawer: 12`, `topbar: 20`) — never invent `zIndex: 9999` that covers MUI portals or VertiGIS host chrome.
- **Motion (`MOTION`)**: use `MOTION.fast` (`120ms`) / `MOTION.normal` (`180ms`) with `MOTION.ease`; always respect `prefers-reduced-motion: reduce`.
