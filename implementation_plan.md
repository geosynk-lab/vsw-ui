# vsw-ui — Implementation Plan

Status: **DRAFT — awaiting approval.** No component code is written until this plan is approved.

## 1. Goal

One shared UI package, `@geosynk/vsw-ui`, plus a showcase app in this repo. Every VertiGIS Web repo
uses the same tokens, theme, icons and components, so buttons, search bars, filters, badges, padding
and radius look the same everywhere.

## 2. Why (evidence from the audit of 11 repos in `04-Vertigis-Web`)

| Cause | Evidence |
|---|---|
| Token files are copied per repo, then drift | 10 own `tokens/ui.ts`, 7 own `muiTheme.ts` (all different). `caption` = 0.75 / 0.875 / 0.975rem; `body1` = 1 / 1.0625 / 1.1375rem |
| The SDK template is the copy source | `scripts/create.js` copies `template-custom/src/tokens/*` into each new project; `upgrade` never refreshes them |
| Tokens have values but no role rules | Radius values agree (2/4/8px) but names differ (`Lg` / `Large` / `Medium` / `md`); search bar height is 32, `inputHeight`, or `100%` |
| Hard-coded values bypass tokens | monitoring 583 hex / 999 px, gisannotator 384 / 582, pim 185 / 595; 158 distinct font sizes |
| Four icon sources | lucide (design, itp, pavement), MUI icons (punchlist, trimble), both (pim), VertiGIS (photo360), inline SVG (gisannotator) |
| Same components rebuilt per repo | Search ×6 repos, Filter ×7, Toolbar ×9, Header ×8, Banner ×6 |
| Version drift | `create.js` pins `@mui/material ^5.15.0`; apps use `^7.3.11`. `@vertigis/web` 5.40.0 → 5.44.1 |

## 3. Decisions

| # | Decision | Default (proposed) | Status |
|---|---|---|---|
| D1 | Where the package lives | This repo (`vsw-ui`), separate from the SDK — the SDK's `sync.sh` merges upstream VertiGIS and protects only listed paths | proposed |
| D2 | Icon library | **MUI icons primary, lucide as fallback** — both only through the `Icon` wrapper (see §4a) | **decided by user** |
| D3 | Reference look | pim tokens (most complete set: ui, spacing, typography, control/surface rules) | proposed |
| D4 | MUI major | v7 (matches all live apps); fix `create.js` pin later | proposed |
| D5 | Distribution | npm package (`pnpm pack` for local test, then publish); read-only vendor copy as fallback | proposed |

## 4. Repo layout

```
vsw-ui/
  src/lib/                 ← the package (published)
    tokens/                ui, spacing, typography, radius, controlSize, index
    theme/                 muiTheme, VsuiThemeProvider, useIsDarkTheme
    icons/                 Icon wrapper (one library, sizes 16 / 20 / 24)
    components/            Button, IconButton, SearchBar, SearchableSelect, FilterPanel,
                           Badge, Chip, Toolbar, PanelHeader, ListRow,
                           EmptyState, LoadingState, ErrorState
    index.ts               public API (the only import path)
  src/showcase/            ← UiShowcase widget; imports ONLY from src/lib
  src/index.ts             registers UiShowcase with VertiGIS
  app/layout.xml           showcase layout (the app opens on the showcase)
```

`package.json`: `react`, `react-dom`, `@mui/material`, `@emotion/*`, `@vertigis/web`, `@mui/icons-material`
and `lucide-react` are **peerDependencies** (React and `@vertigis/web` are webpack externals in the SDK; MUI is not, so a
bundled copy would duplicate MUI and break the theme).

## 4a. Icon rules (D2)

- **Primary:** `@mui/icons-material`, **Outlined** variant by default (closest to lucide's line style).
- **Fallback:** `lucide-react`, only when MUI has no fitting icon.
- **One entry point:** apps import icons only from `@geosynk/vsw-ui` (`<Icon name="search" />`, or
  `<Icon icon={SomeLucideIcon} />`). The wrapper sets the size (16 / 20 / 24), the colour
  (`currentColor`), and for lucide a fixed `strokeWidth` (1.75) so lucide and MUI icons look alike side by side.
- **Registry:** `src/lib/icons/registry.ts` maps names to icons (`search`, `filter`, `close`, `add`, …) so
  the same action always uses the same icon in every repo.
- **Lint:** direct imports of `@mui/icons-material` or `lucide-react` are blocked outside `src/lib/icons/`.
- **Showcase:** an icon sheet showing every registry icon at 16 / 20 / 24, MUI and lucide side by side.

## 5. Role mapping (draft — what the tokens are *for*)

| Role | Token |
|---|---|
| Control height (button, input, select, search) | sm 28px · **md 32px (default)** |
| Button / input / select radius | `radius.md` 4px |
| Badge, small chip, inline tag | `radius.sm` 2px |
| Card, paper, dialog, popover | `radius.lg` 8px |
| Pill chip, avatar | `radius.pill` / `radius.round` |
| Icon size | 16px in controls · 20px standalone icon button · 24px empty states |
| Spacing scale | 8px grid: 4, 8, 12, 16, 24, 32 (pim `SPACING`) |
| Text | **px, not rem** — host root is 10px. caption 12px · body2 14px (host body) · body1 16px · h6 20px · h5 24px; theme sets `htmlFontSize` from the real root |
| Gap inside a control (icon ↔ label) | 8px |

One radius name per step (`sm / md / lg / pill / round`). No `Large` / `Lg` aliases.

## 6. Catalogue (from `docs/inventory.md`)

Every component is shown in the showcase with **all its variants × sizes × states** side by side:
default · hover · focus-visible · active/selected · disabled · loading (where it applies).
Hover and focus are forced in the showcase with a `vsui-force-*` class, which the theme styles exactly
like the real state, so the showcase is the visual spec.

| Group | Components | Variants / states shown |
|---|---|---|
| Buttons | `Button` | primary (filled) · **secondary (outlined, default)** · ghost (text) · danger · × sm 28 / md 32 · text only / icon + text / text + end icon · loading · disabled · full width |
| | `IconButton` | ghost (default) · outlined · primary · danger · × sm / md · required `label` → tooltip + aria-label · selected (toggle) |
| | `ButtonBar` | footer actions: secondary left of primary, right aligned; with destructive action on the left |
| | `ToggleGroup` | segmented control, text / icon / icon + text, exclusive, full width |
| Inputs | `TextField` | default · with helper · error · disabled · multiline |
| | `SearchField` | plain · with clear · with filter button + active-filter count · loading |
| | `Select`, `SearchableSelect` | single · multi with chips · empty · disabled |
| | `Checkbox`, `Switch`, `RadioGroup` | checked · unchecked · indeterminate · disabled · with label |
| | `Slider` | single · range · with marks · disabled |
| Tags | `Chip` | filter chip (selected / not) · removable · with icon |
| | `StatusBadge` | info · success · warning · error · neutral · count badge |
| Feedback | `InlineMessage` (Alert) | info · success · warning · error · with action |
| | `LoadingState`, `EmptyState`, `ErrorState` | spinner · skeleton rows · linear · empty with action · error with retry |
| | `Tooltip` | top (default) |
| Structure | `PanelHeader` | title · subtitle · actions · back button |
| | `Toolbar` | search + filter + actions; dense |
| | `SectionHeader` | collapsible (replaces hand-built `ButtonBase` headers) · with count · with action |
| | `ListRow` | title · meta · leading icon · trailing actions · selected · hover · disabled |
| | `Card`, `Tabs`, `DataTable` (compact, sortable), `Dialog` (title + content + `ButtonBar`), `Menu` | |
| Headers | `PanelBanner` (brand header) | icon left · no icon · back + icon right · subtitle · actions · long title |
| Cards | `ItemCard`, `StatCard` | 1 / 2 / 3 lines · status row · leading icon / swatch · badges · actions · selected · expandable · search highlight · compact |
| Trees | `GroupTree` | nested groups (any depth) · group icon · kind caption · count · actions · show more · items as ListRow or ItemCard |
| Data (entry `/data-grid`) | `DataGrid` on TanStack v8 | sort · per-column filter · show / hide columns · global search · row selection · virtual rows · dense |
| Charts (entry `/charts`) | `useNivoTheme`, `CHART_COLORS`, `ChartCard` | Bar · Line · Pie · Scatter in one theme; loading / empty |
| Colour (entry `/color`) | `ColorField` | swatch + hex · presets · picker (react-colorful) · optional alpha · recent colours |
| Templates | `SidebarPanelTemplate` | PanelHeader → Toolbar (search + filters) → list of ListRow → ButtonBar footer; with loading / empty / error |
| | `DialogTemplate`, `DetailTemplate` | form dialog; detail view with sections |

Plus **`COMPONENTS.md`**: a "for X use Y" guide for people and AI agents (e.g. "a clickable row → `ListRow`,
never `ButtonBase`"; "a destructive action → `Button variant="danger"`"), linked from the template `AGENTS.md`.

## 7. Steps (each one is verified before the next)

| # | Step | Verify |
|---|---|---|
| 0 | Scaffold repo with the local SDK (`create vsw-ui --skip-install --no-skills`) | ✅ done |
| 1 | Install deps, align to MUI v7, set peerDependencies, `start.sh` runs | app opens on localhost |
| 2 | Port pim tokens into `src/lib/tokens`, apply role mapping (§5), single radius names | `tsc` + lint pass |
| 3 | Theme + `Icon` wrapper (D2) | showcase Foundations section renders, light + dark |
| 4 | Components in groups (Buttons → Inputs → Tags → Feedback → Structure → Templates), each added to the showcase with all states, plus `COMPONENTS.md` | measured in the running host + `tsc` + lint + `verify:styles` |
| 5 | Lint rules: no hex / px outside `tokens/`, no direct `@mui/icons-material` / `lucide-react` import outside `src/lib/icons/`, no direct MUI import of wrapped components | rules fail on a seeded violation |
| 6 | Package build + `pnpm pack`; install the `.tgz` in a **copy** of pim | pim builds, one MUI copy in bundle |
| 7 | Publish `@geosynk/vsw-ui` (semantic-release) | version on registry |
| 8 | Push back into SDK: `template-custom` depends on `@geosynk/vsw-ui` instead of copying `src/tokens/*`; add lint rules to `config/eslint.config.js.template`; fix MUI pin in `create.js`; template `AGENTS.md` says "use vsw-ui, never build a local SearchBar" | `npm run create` → new project shows showcase |
| 9 | Migrate apps one at a time (pim first) | each app builds; visual diff vs before |

Steps 8–9 change other repos and need separate approval at that point.

## 8. Risks

- Duplicate MUI / emotion instance if peer deps are wrong → theme not applied. Mitigation: step 6 bundle check.
- pim tokens contain pim-specific rules (`pimRules.ts`, `ganttSx.ts`) — only generic tokens are ported.
- Migrating apps changes their look slightly (e.g. caption size in monitoring 0.975 → 0.75rem). Expected and intended.

## 9. Out of scope

- Charts (nivo) and PDF print styles — they keep own colour tokens for now.
- Map symbol colours.
