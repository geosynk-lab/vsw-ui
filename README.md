# @geosynk/vsw-ui

Shared UI for VertiGIS Studio Web apps: components, design tokens, the MUI theme, icons and page templates, plus a
showcase that shows every component in every state. Apps take their whole look from here, so every panel looks and
behaves the same.

- **What to use for what:** [COMPONENTS.md](COMPONENTS.md) ("for X use Y" and the hard rules). It ships in the package,
  so an app reads the rules for exactly the version it installed.
- **The same catalogue as data:** [contract/components.json](contract/components.json): all 65 public components, their
  entry point, what each is for and which imports it replaces.
- **Rules for people and agents working in this repo:** [AGENTS.md](AGENTS.md).

## Using it in an app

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

It blocks the imports vsw-ui replaces (MUI controls, MUI X DataGrid and date pickers, icon libraries, hand-built TanStack
tables), and each error names the vsw-ui component to use instead. It is built from `contract/components.json`.

### VertiGIS skill

Projects set up with the [VertiGIS Web SDK skill](https://github.com/geosynk-lab/vertigis-sdk-skills) detect vsw-ui:
AGENTS.md gets a short UI section that points at the installed `COMPONENTS.md`, and the rule validator runs with
`"profile": "vsw-ui"` in `.vertigis-rules.json`, where `UI_IMPORT` reads the same contract.

## Scripts

| Script | What it does |
|---|---|
| `DEV_HTTP=1 PORT=3011 npm start` | Showcase at http://localhost:3011 (runs inside the VertiGIS viewer, so it needs network access) |
| `npm run build:lib` | Library build to `dist/` (tsup and `tsc -p tsconfig.lib.json`); runs on `prepack` |
| `npm run build` | Showcase production build to `build/` |
| `npm run typecheck` / `npm run lint` | Types; ESLint (the showcase is held to the same import gate as apps) |
| `npm run verify:styles` | Zero-cosmetic-`sx` check |
| `npm run check:contract` | Fails when `contract/components.json` and the real exports disagree, and tests the ESLint gate |
| `npm run test:screenshots` | With the showcase running: compares every section in light and dark with `tests/screenshots/` |

After an intended visual change, review the new images in `tests/screenshots/__actual__/` and refresh the baselines with
`node scripts/screenshots.mjs --update`. Identical runs differ by 0-2 pixels; a section fails above 10.

The rule validator: `python3 ~/.agents/skills/vertigis-web-sdk-skill/scripts/validate_web_sdk.py --path .`, with this
repo's overrides in `.vertigis-rules.json` and known debt in `.vertigis-baseline.json`.

### Dev server options

`npm start` passes options after `--` to webpack-dev-server, for example `npm start -- --host 0.0.0.0 --allowed-hosts auto`
(also `--port`, `--type`, `--key`, `--cert`, `--ca`; see the
[VertiGIS Web SDK docs](https://developers.vertigis.com/docs/web/sdk-overview/)).

## Upgrading

- VertiGIS Web SDK: `npx @vertigis/web-sdk@latest upgrade`
- Geosynk skill files (AGENTS.md block, scripts, validator profile):
  `npx -y github:geosynk-lab/vertigis-sdk-skills vertigis-web upgrade --dry-run`, then without `--dry-run`.

## Learn more

[VertiGIS Studio Web SDK documentation](https://developers.vertigis.com/docs/web/sdk-overview/) on the
[VertiGIS Studio Developer Center](https://developers.vertigis.com/docs/web/overview/).
