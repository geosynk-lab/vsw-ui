# Handoff: vsw-ui → SDK template and repo migration

Date: 2026-11-28. Repo: `04-Vertigis-Web/vsw-ui` ([davekazemi/vsw-ui](https://github.com/davekazemi/vsw-ui)),
branch `main`, last commit `dc175c9`, in sync with `origin/main`. Tracking issue:
[davekazemi/vsw-ui#1](https://github.com/davekazemi/vsw-ui/issues/1) (open).

## 1. Why this exists

The ~11 VertiGIS Web repos drift because `01-Vertigis-Web-SDK/scripts/create.js` **copies** `template-custom/`
(including `src/tokens/ui.ts`, `typography.ts`, `spacing.ts`, `muiTheme.ts`) into every new project. Each copy then
diverges, and `upgrade` only refreshes `config/*.template`, so existing repos never get template fixes.

Decision: the real UI lives in one package, `@geosynk/vsw-ui`. Repos **depend** on it and do not copy it. The
template only imports it, and a showcase displays it.

## 2. What is done (phase 1: the package)

- **Tokens** (`src/lib/tokens`): colour (host CSS variables), radius, spacing (8px grid), size (controls 32/28px,
  icons 16/20/24), typography (px; the host root is 10px), shadow, motion, z-index.
- **Theme** (`src/lib/theme`):
  - `createVsuiTheme`, with `fontFamily: "inherit"` and `htmlFontSize` read from the root;
  - `VsuiThemeProvider`, with `GlobalStyles` and no CssBaseline;
  - portals mount inside `.vsw-app`;
  - shared hover and focus states (focus ring drawn with box-shadow);
  - `useIsDarkTheme`.
- **Icons**: `<Icon name>` registry, MUI Outlined first and lucide as a fallback.
- **Components**:
  - Buttons: `Button`, `IconButton`, `ButtonBar`, `FormFooter`, `ToggleGroup`.
  - Inputs: `TextField`, `NumberField`, `Select`, `SearchableSelect`, `SearchField` (filter pill; the count turns into × on hover), `Checkbox`, `Switch`, `RadioGroup`, `Slider`, `DateField`, `DateRangeField`, `FileField`.
  - Tags: `Chip`, `StatusBadge`.
  - Feedback: `InlineMessage`, `Toast`, `ProgressBar`, Loading/Empty/Error states, `LoadingScreen`, `BusyOverlay`, `ErrorBoundary`.
  - Page structure: `PanelHeader`, `Toolbar`, `Section`, `ListRow`, `Tabs`, `DataTable`, `Dialog`, `ConfirmDialog`, `MenuButton`, `DrawerPanel`, `PopoverPanel`, `Breadcrumbs`, `KeyValueList`, `Legend`, `ActiveFilters`, `SelectionBar`, `Stepper`.
  - Headers and cards: `PanelBanner`, `PanelIcon`, `ItemCard`, `StatCard`/`StatGrid`, `OptionCard`, `HighlightText`, `GroupTree`.
- **Templates**: `SidebarPanel`, `DetailPanel`.
- **Sub-entry points**, which need extra libraries:
  - `/data-grid`: TanStack table with sort, column filters, column visibility, resize/reorder and virtual rows;
  - `/charts`: Nivo with `useNivoTheme`, `chartColors`, `CHART_STATUS` and `ChartCard`;
  - `/color`: `ColorField` and `ColorSwatchBar`.
- **Showcase** (`src/showcase`): every component in every state, with a sticky bar that switches the viewer between light and dark. The layout is showcase-only.
- **Rules for people and agents:**
  - `COMPONENTS.md` ("for X use Y", hard rules, sizes, writing);
  - `AGENTS.md` (no font, no CssBaseline, zero cosmetic `sx`, 8px grid, 6-tier verification);
  - `docs/inventory.md` (usage evidence from the repos).
- **Design review**: Impeccable critique scores went 22 → 26/40 (`.impeccable/critique/`). The badge contrast issue is fixed in `dc175c9`. Still open:
  - brand yellow is overloaded: primary, hover, selected and highlight all use it;
  - "selected" looks different across components (lavender / border + yellow edge / yellow fill);
  - no section navigation in the showcase.

Run it:

```bash
cd 01_Work/04-Vertigis-Web/vsw-ui && DEV_HTTP=1 PORT=3011 npm start
```

Checks:

```bash
npx tsc --noEmit && npx eslint src --max-warnings 0 && npm run verify:styles && npm run build
```

## 3. Working tree right now (not mine, uncommitted)

These files have uncommitted edits from a concurrent session. **Review them and commit them, or discard them, before
starting phase 2:**

- `COMPONENTS.md`
- Cards: `ItemCard`, `cards.theme`
- Feedback: `LoadingScreen`, `feedback.theme`
- Headers: `PanelIcon`, `headers.theme`
- Inputs: `DateRangePopover`, `Field`
- Tree: `GroupTree`, `tree.theme`
- `GridHeaderCell`
- Showcase: `CardsTreeSection`, the new `LotAndDesignDemos.tsx`
- `.impeccable/critique/` (untracked)
- `.impeccable/live/server.json` was deleted

## 4. What is left, in order

| # | Step | Done when |
|---|---|---|
| 1 | **Make it a real package.** Add `exports` to `package.json` for `.`, `./data-grid`, `./charts`, `./color` (types + ESM), a lib build (tsc or tsup to `dist/`, separate from the showcase webpack build), and `files`. Keep MUI, emotion, react and `@vertigis/web` as peers. | `pnpm pack` makes a tarball whose imports resolve |
| 2 | **Lint guard.** Add an ESLint config to the package (e.g. `@geosynk/vsw-ui/eslint`) that bans `@mui/material` Button/IconButton/TextField/Chip/Alert/ToggleButton/Tabs/Dialog/ButtonBase, icon library imports and cosmetic `sx` in apps. Ship `verify_zero_cosmetic_sx.py` as a bin. | A repo using the config fails lint on a raw MUI `Button` |
| 3 | **Pilot in one repo.** Install the tarball into a *copy* of `pim` (most varied UI). Replace its `src/tokens` + theme provider with `VsuiThemeProvider`, then migrate one panel to `SidebarPanel`. Note gaps as new vsw-ui variants, not local styles. | pim builds, the panel looks right in light and dark |
| 4 | **Publish.** Pick a registry (GitHub Packages under `@geosynk` or a private npm). Version 0.1.0 and keep a CHANGELOG. **Needs approval.** | `pnpm add @geosynk/vsw-ui` works from a clean repo |
| 5 | **SDK template** (`01-Vertigis-Web-SDK/template-custom`). Remove `src/tokens/{ui,typography,spacing,muiTheme,VertiGisThemeProvider}.ts(x)` and `hooks/useIsDarkTheme.ts`. Add the dependency, wrap `CustomWidget` in `VsuiThemeProvider`, build it from `SidebarPanel`, copy `COMPONENTS.md` + the AGENTS.md rules into the template. Optionally add a `UiShowcase` widget that only imports from the package. **Needs approval** (it changes the public scaffold). | `create` scaffolds a project with no token files of its own, and it builds |
| 6 | **Migrate the repos**, one PR per repo: basemap, design, gisannotator, itp, monitoring, pavement, photo360, pim, punchlist, trimble, propellerhistory. Order: pim → itp → pavement → punchlist → design → others. Delete each repo's own tokens/theme once it is on the package. **Each PR needs approval; never push without it.** | Each repo passes its own checks and has no local `tokens/ui.ts` |
| 7 | **Design follow-ups.** One "selected" colour and one hover colour everywhere. Solid yellow only for primary + banner. Add a section menu to the showcase bar. Screen-reader fixes: `aria-selected`/`aria-pressed` on the clickable element, and a PanelBanner heading-level prop. | The critique scores 30/40 or more |

## 5. Known gaps and risks

- **Security:** 6 repos have `certs/key.pem` committed. They were reported but not fixed. Rotate the certificates and remove the files from git history (needs approval).
- **Not yet standardised:** timelines. The showcase does not show dark mode for every chart.
- **Theme persistence:** the theme switch uses the host's `ui.set-theme`. It does not survive a reload, which is expected.
- **Typography:** `ColorField`'s hex input may not pick up the host font. Check it after the `fontFamily` removal.
- **Dev port:** port 3001 belongs to the gisannotator dev server, and `start.sh` kills whatever runs on it. Always use `PORT=3011`.

## 6. Rules the next agent must keep

- Read `AGENTS.md` and `COMPONENTS.md` first.
- If a look is missing, add a variant to vsw-ui. Never style in the app.
- Stage only files you changed, and commit with a concise message.
- **Never push, publish or open PRs in other repos without explicit approval.**
- Run the checks in §2 and report their real output.
