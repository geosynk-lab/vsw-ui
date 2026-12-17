<p align="center">
  <a href="https://geosynk.com.au/" target="_blank" rel="noopener noreferrer">
    <img src="https://geosynk.com.au/images/logo/LOGO_MAIN1.svg" alt="Geosynk" width="380" />
  </a>
</p>

# @geosynk/vsw-ui

[![npm](https://img.shields.io/npm/v/@geosynk/vsw-ui.svg)](https://www.npmjs.com/package/@geosynk/vsw-ui)
[![CI](https://github.com/geosynk-lab/vsw-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/geosynk-lab/vsw-ui/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Maintained by Geosynk](https://img.shields.io/badge/maintained%20by-Geosynk-f47c22.svg)](https://geosynk.com.au/)
[![VertiGIS Web SDK](https://img.shields.io/badge/vertigis-Web%20SDK-0078d4.svg)](https://developers.vertigisstudio.com/docs/web/overview/)

Shared UI for VertiGIS Studio Web apps: components, design tokens, the MUI theme, icons and page templates, plus a
showcase that shows every component in every state. Apps take their whole look from here, so every panel looks and
behaves the same, in light and dark, on desktop and touch.

- **What to use for what:** [COMPONENTS.md](COMPONENTS.md) ("for X use Y" and the hard rules). It ships in the package,
  so an app reads the rules for exactly the version it installed.
- **The same catalogue as data:** [contract/components.json](contract/components.json): all 81 public components, their
  entry point, what each is for and which imports it replaces.
- **Rules for people and agents working in this repo:** [AGENTS.md](AGENTS.md).

---

## 🚀 Install

```bash
npm install @geosynk/vsw-ui
```

Peer dependencies: React 18+, `@mui/material` and `@mui/icons-material` 7, Emotion, `@vertigis/web` 5.42+ and
`lucide-react`. The sub-entry points need their own optional peers: TanStack Table and Virtual for `data-grid` and `advanced-table`, Nivo
0.99 for `charts`, `react-colorful` for `color`, TipTap 3 and DOMPurify for `rich-text`.

| Entry point | Contents |
|---|---|
| `@geosynk/vsw-ui` | Theme provider, tokens, icons, controls, layout blocks and page templates |
| `@geosynk/vsw-ui/data-grid` | `DataGrid` (TanStack Table, virtualised) |
| `@geosynk/vsw-ui/advanced-table` | `AdvancedTable` and `useAdvancedTable`: any TanStack table (grouping, tree rows, pinned columns, header groups, server data) |
| `@geosynk/vsw-ui/charts` | `ChartCard`, chart palette and a Nivo theme from the host tokens |
| `@geosynk/vsw-ui/color` | `ColorField` and `ColorSwatchBar` |
| `@geosynk/vsw-ui/rich-text` | `RichTextField` (bold, italic, underline, lists) and the read-only `RichText` |
| `@geosynk/vsw-ui/eslint` | ESLint preset that blocks the imports vsw-ui replaces |
| `@geosynk/vsw-ui/COMPONENTS.md`, `@geosynk/vsw-ui/contract/components.json` | The rules and catalogue for the installed version |

## 💡 Using it in an app

```tsx
import { VsuiThemeProvider, Button, IconButton, SidebarPanel } from "@geosynk/vsw-ui";
import { DataGrid } from "@geosynk/vsw-ui/data-grid";   // charts: @geosynk/vsw-ui/charts, colour: @geosynk/vsw-ui/color
```

Wrap the app once in `VsuiThemeProvider`. Import controls from vsw-ui; from `@mui/material` import only layout and text
(`Box`, `Stack`, `Grid`, `Typography`, `Tooltip`, `Divider`, `Paper`, `Card`). No colours, borders, radii or fonts in app
code: if a look is missing, add a component or variant here.

### Import gate (ESLint)

Add the preset last in the app's `eslint.config.js`:

```js
import vswUi from "@geosynk/vsw-ui/eslint";
export default [...sdkConfig, ...vswUi];
```

It blocks the imports vsw-ui replaces (MUI controls, MUI X, icon libraries, hand-built TanStack tables, third-party
toast / grid / chart / date libraries, emotion and `styled`), and each error names the vsw-ui component to use instead.
It also reports raw `<button>` / `<input>` / `<table>`, cosmetic keys in `sx` / `style`, and Typography variants off the
type scale. It is built from `contract/components.json`.

The VertiGIS SDK's ESLint config turns every error into a warning, so `eslint` never fails on these rules. Run the gate
on its own in CI; it exits 1 on an error:

```bash
npx vsw-ui-check
```

---

## 🎨 With the VertiGIS SDK skills

[VertiGIS SDK AI Skills](https://github.com/geosynk-lab/vertigis-sdk-skills) teach coding agents (Claude Code, Cursor,
Copilot, Antigravity, Gemini) the VertiGIS Web SDK. The pieces have one job each:

| Piece | Owns |
|---|---|
| VertiGIS Web SDK | the platform: layout, models, commands, Designer |
| vsw-ui | everything visual, plus the rules for using it (`COMPONENTS.md`, `contract/components.json`) |
| Web SDK skill | SDK know-how, and pointing agents to vsw-ui |

Install the skill in an app:

```bash
npx skills add geosynk-lab/vertigis-sdk-skills --skill vertigis-web-sdk-skill
```

When a project depends on `@geosynk/vsw-ui`:

- `initiate` (and `upgrade`) write a short UI section in AGENTS.md that points at
  `node_modules/@geosynk/vsw-ui/COMPONENTS.md`, so agents read the rules for the installed version, and create
  `.vertigis-rules.json` with `"profile": "vsw-ui"`.
- The validator's `vsw-ui` profile turns off the rules about building tokens, a theme or component styling (vsw-ui
  checks those once in its own CI) and adds `UI_IMPORT` (reads the installed contract, so an import of
  `@mui/x-data-grid` fails with "use DataGrid from @geosynk/vsw-ui/data-grid") and `APP_COSMETIC_CSS` (app CSS may only
  lay things out). Every report lists the profile and what it hid.

---

## 🛠️ Developing vsw-ui

| Script | What it does |
|---|---|
| `DEV_HTTP=1 PORT=3011 npm start` | Showcase at http://localhost:3011 (runs inside the VertiGIS viewer, so it needs network access) |
| `./start.sh` | Showcase on a free port: `PORT` exactly if set (fails if taken), otherwise 3001, or the first free port from 3000 up. Never stops other servers |
| `npm run build:lib` | Library build to `dist/` (tsup and `tsc -p tsconfig.lib.json`); runs on `prepack` |
| `npm run build` | Showcase production build to `build/` |
| `npm run typecheck` / `npm run lint` | Types; ESLint (the showcase is held to the same import gate as apps) |
| `npm run verify:styles` | Zero-cosmetic-`sx` check |
| `npm run check:contract` | Fails when `contract/components.json` and the real exports disagree, and tests the ESLint gate |
| `npm test` | Unit tests (Vitest) |
| `npm run test:screenshots` | With the showcase running: compares every section in light and dark with `tests/screenshots/` |

After an intended visual change, review the new images in `tests/screenshots/__actual__/` and refresh the baselines with
`node scripts/screenshots.mjs --update`. Identical runs differ by 0-2 pixels; a section fails above 10.

The rule validator: `python3 ~/.agents/skills/vertigis-web-sdk-skill/scripts/validate_web_sdk.py --path .`, with this
repo's overrides in `.vertigis-rules.json` and known debt in `.vertigis-baseline.json`.

### Dev server options

`npm start` passes options after `--` to webpack-dev-server, for example `npm start -- --host 0.0.0.0 --allowed-hosts auto`
(also `--type`, `--key`, `--cert`, `--ca`; see the
[VertiGIS Web SDK docs](https://developers.vertigis.com/docs/web/sdk-overview/)). `--port` has no effect, because `webpack.config.js` sets the port. Set the `PORT` environment variable instead.

### Releasing

CI checks every pull request and push to `main`. Publishing a GitHub release with a tag such as `v0.6.0` publishes that
version to npm with provenance (npm trusted publishing, no token in the repo). A pre-release tag (`v1.2.0-beta.1`) goes
to the `next` channel.

### Release notes

- **0.8.0**: `DataGrid` column `grow: false` keeps its `width` when the grid fills (row numbers, icons). Theme
  colours for config-driven status colours: `THEME_COLORS`, `ThemeColor`, `isThemeColor()`, `themeColorVar()`, a
  closed list of VertiGIS host token names (`primaryAccent`, `alertGreenBackground`, ...), never hex. `StatusBadge
  color` and `ItemCard status.color` take one (the dot and stripe get the colour, the text stays readable); `tone` is
  now optional on `ItemCard status`.
- **0.7.3**: `DataGrid` checkbox cells really have no padding now (MUI's own checkbox-cell padding won before), so
  the checkbox is centred in its 40px column and rows no longer show a stray "…" beside it. No API changes.
- **0.7.2**: `DataGrid` column widths. The checkbox column stays 40px (it was widened to the 64px minimum and could be
  resized), and a column that declares a `width` under 64px (for example a `#` column) keeps it. No API changes.
- **0.7.1**: Accessibility fixes. `Select` (and `TextField select`) now names its dropdown from the visible
  `label`, and `Icon title` is read out on MUI-sourced icons too. No API changes.
- **0.7.0**: `DataGrid` gets `fill` (columns stretch to the width, widths the user dragged are kept), editable cells
  (column `edit` / `editOptions` / `editable` + `onCellEdit`), `settingsExtra` in the Table settings popover and a
  `toolbarStart` slot. All optional; without them the grid works as in 0.6.
- **0.6.0**: `overline` on `ItemCard` and `PanelBanner`, a small muted line above the title for a record ID or
  reference number. `ItemCard` highlights search matches in it. Optional; nothing else changes.
- **0.5.2**: README refresh. No code changes.

## Upgrading

- VertiGIS Web SDK: `npx @vertigis/web-sdk@latest upgrade`
- Geosynk skill files (AGENTS.md block, scripts, validator profile):
  `npx -y github:geosynk-lab/vertigis-sdk-skills vertigis-web upgrade --dry-run`, then without `--dry-run`.

## Learn more

[VertiGIS Studio Web SDK documentation](https://developers.vertigis.com/docs/web/sdk-overview/) on the
[VertiGIS Studio Developer Center](https://developers.vertigis.com/docs/web/overview/).

---

## About Geosynk

[Geosynk](https://geosynk.com.au/) is an Australian geospatial engineering and software consultancy delivering
enterprise GIS architecture, custom VertiGIS solutions and modern web applications.

- **Website:** [geosynk.com.au](https://geosynk.com.au/)
- **Issues and feature requests:** [github.com/geosynk-lab/vsw-ui/issues](https://github.com/geosynk-lab/vsw-ui/issues)
