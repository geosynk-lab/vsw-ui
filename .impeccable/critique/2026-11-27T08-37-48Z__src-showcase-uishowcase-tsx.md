---
target: sample ui
total_score: 22
max_score: 40
na_heuristics: 
p0_count: 1
p1_count: 4
target_identity: "file:/home/davood/Workspace/01_Work/04-Vertigis-Web/vsw-ui/src/showcase/UiShowcase.tsx"
target_fingerprint: "sha256:641889fd14e4e198cb3f455adf4455cad98b70b593063822169d8663dec6c17c"
target_path: /home/davood/Workspace/01_Work/04-Vertigis-Web/vsw-ui/src/showcase/UiShowcase.tsx
timestamp: 2026-11-27T08-37-48Z
slug: src-showcase-uishowcase-tsx
---
Method: dual-agent (A: e3380c1c-6d87-414b-9307-cd42055e3cac · B: 9943b163-392c-4f49-8748-e4e00389fa89)

### Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | No active-section or scroll indicator across ~14,176px (15.7 viewports); `TemplatesSection` `Body state` updates `SidebarPanel` while leaving `DetailPanel` unchanged. |
| 2 | Match System / Real World | 3 | Civil/GIS domain copy (lots, chainage, compaction, TeamBinder) is authentic, but `SidebarPanel` shows an active `Open` chip while displaying all 5 statuses. |
| 3 | User Control and Freedom | 1 | Zero table of contents, section jump links, search, or back-to-top across 13 sections; no Light/Dark host theme switcher. |
| 4 | Consistency and Standards | 3 | Core component grammar (32px/28px heights, 8px grid, yellow-on-black active states) is cohesive; breaks on stacked unlabelled `DataTable`s and a blue-tinted disabled `Switch`. |
| 5 | Error Prevention | 2 | Interactive-looking showcase controls silently no-op (`SidebarPanel` filter chips, `DetailPanel` `Details`/`Tests` tabs, static `Dialog` inputs). |
| 6 | Recognition Rather Than Recall | 2 | Finding a component or icon requires blind-scrolling 14,000+ px and scanning 38 ungrouped icons; `Foundations` omits CSS variable names and copyable tokens. |
| 7 | Flexibility and Efficiency | 1 | No keyboard jump shortcuts, section filter, click-to-copy for icon/token names, or single-section isolation mode. |
| 8 | Aesthetic and Minimalist Design | 3 | Individual components are crisp and restrained, though 28 tinted warning/success badges miss WCAG AA contrast and the unframed 13-section wall creates scroll fatigue. |
| 9 | Error Recovery | 2 | Component-level `ErrorState` copy is strong, but `ShowcaseErrorBoundary` wraps the entire 13-section stack instead of each section, blanking the whole page on one throw. |
| 10 | Help and Documentation | 3 | Concise inline `Note` captions clarify usage rules, but `COMPONENTS.md` guidance isn't surfaced and subpath import hints are inconsistent. |
| **Total** | | **22/40** | **Acceptable** |

### Design Specificity Verdict

**LLM assessment**: Partially specific — unmistakably authored for VertiGIS Studio Web / GeoSynk civil-GIS workflows in its *components and sample data* (brand amber `#ffc709` with crisp 1px black borders, 360px side-panel templates, authentic lot/chainage/TeamBinder copy, GIS map icons), but generic and under-designed in its *showcase shell*. `UiShowcase.tsx` is an unindexed ~14,176px vertical dump with no page title, no navigation, no search, and no Light/Dark host-theme switcher despite host-governed theming being a core architectural pillar of `@geosynk/vsw-ui`.

**Deterministic scan**:
- CLI static scan (`impeccable detect --json src/showcase`): exit `0`, `0` findings (regex-only scan on `.css/.ts/.tsx` — element/contrast rules did not run).
- Live browser scan (`detect.js` injected into the viewer iframe at `http://localhost:3011`): **39 findings** across 6 rules:
  - `low-contrast` (**29**): **15×** `#bf5300` on `#f7eae0` (4.0:1, needs 4.5:1 — warning tinted surfaces) and **13×** `#008040` on `#e0f0e8` (4.3:1, needs 4.5:1 — success tinted surfaces) are **real WCAG AA misses** that the unanchored review did not catch visually; **1×** `#9e9e9e` on `#ffffff` (2.7:1) is likely a disabled control/placeholder (verify).
  - `nested-cards` (**5**): Card-inside-card in showcase specimen framing / expandable `ItemCard` / `GroupTree` demos.
  - `skipped-heading` (**2**): `<h1>` inside `PanelBanner` followed by `<h3>` (`PanelHeader · variants`) is a **real heading-hierarchy bug** (corroborating Assessment A's missing page `<h1>` finding); `<h3> Typography` → `<h5> h5 — ...` is a **false positive** (intentional typography specimen).
  - `straggler` (**1**): `"TeamBinder."` widow on line 2 of demo copy.
  - `em-dash-overuse` (**1**): 62 em-dashes in body text (partly specimen labels like `h5 — ...`).
  - `repeating-stripes-gradient` (**1**): **Likely false positive** from `ColorField`'s functional alpha-transparency checkerboard.

**Visual overlays**: Injection succeeded in the isolated browser inspection context (71 overlay nodes rendered, 39 findings logged to console; live server on port 8400 was stopped cleanly with `--keep-inject` after capture, so no persistent overlay remains open).

### Overall Impression
The underlying `@geosynk/vsw-ui` component library is genuinely well-crafted — cohesive, crisp, and domain-authentic — far cleaner than typical enterprise GIS extensions. However, the showcase shell (`UiShowcase.tsx`) undersells it: it clips off-screen at the exact 360–420px VertiGIS side-panel width it exists to serve, lacks navigation or a dark-theme toggle across 14,176px, contains half-wired demos, and has 28 real WCAG AA contrast misses on tinted warning/success surfaces.

### What's Working
1. **Unmistakable, high-contrast brand & control grammar**: Brand amber `#ffc709` paired with crisp 1px borders, neutral surfaces, and clear focus rings gives `PanelBanner`, `ToggleGroup`, `Button`, `Chip`, and `SidebarPanel` a purposeful, field-ready GIS identity.
2. **Authentic domain realism**: Civil-infrastructure data (`LOT-101`, `CH 1200–1450`, `TeamBinder`, `12d report`) stress-tests real-world density, truncation, and status semantics instead of generic Lorem Ipsum.
3. **Forced pseudo-state matrices (`StateMatrix`)**: Side-by-side `default`, `hover`, `focus`, `disabled`, and `loading`/`selected` states make visual regression and focus-ring auditing fast at a glance.

### Priority Issues

1. **[P0] Responsive Layout Clips Across All 13 Sections at Side-Panel Widths (`420px` & `768px`)**
   - **What**: `.vsui-matrix` (`grid-template-columns: 88px repeat(var(--cols), minmax(max-content, 1fr))` in `src/showcase/UiShowcase.css`) and `DataGrid` lack horizontal scroll wrappers, and `.vsui-showcase` children lack `min-width: 0`. This pins the flex column to `~914px` intrinsic width, clipping text, inputs, charts, and side-by-side `Templates` off the right edge at `768px` and `420px`.
   - **Why it matters**: `vsw-ui` is built specifically for narrow VertiGIS side panels (`360–420px`). A showcase that breaks at `420px` cannot demonstrate its own primary deployment environment.
   - **Fix**: Add `min-width: 0; max-width: 100%` to `.vsui-showcase > *` and `.vsui-showcase-section`, wrap `StateMatrix` and `DataTable`/`DataGrid` in `overflow-x: auto` containers, and use `width: min(360px, 100%)` on `.vsui-panel-frame` so `SidebarPanel` and `DetailPanel` stack cleanly on narrow viewports.
   - **Suggested command**: `$impeccable adapt`

2. **[P1] WCAG AA Contrast Failures on Tinted Warning & Success Surfaces**
   - **What**: Live browser scanning flagged 28 normal/small-text contrast failures: 15× warning text `#bf5300` on `#f7eae0` (**4.0:1**) and 13× success text `#008040` on `#e0f0e8` (**4.3:1**), both below the 4.5:1 WCAG AA threshold (plus 1× `#9e9e9e` on `#ffffff` at 2.7:1 to verify whether disabled).
   - **Why it matters**: `StatusBadge` and `InlineMessage` carry critical QA/inspection states (`Failed`, `Open`, `Approved`). Sub-AA contrast degrades legibility on bright field tablets and fails enterprise accessibility audits.
   - **Fix**: Darken the warning foreground token slightly (e.g. `#9e4300` on `#f7eae0` ≥ 5.2:1) and success foreground token (e.g. `#006e36` on `#e0f0e8` ≥ 5.1:1) in `src/lib/tokens/color.ts` (or lighten their tinted backgrounds) and verify both light and dark themes.
   - **Suggested command**: `$impeccable colorize`

3. **[P1] Zero Navigation, Orientation, or Light/Dark Theme Switcher Across 14,176px**
   - **What**: `UiShowcase.tsx` renders 13 sections (~15.7 desktop viewports) with no `<h1>` header, no sticky Table of Contents / sidebar nav, no search/filter, and no Light/Dark host theme switcher. `Templates` — mandated by `COMPONENTS.md` Hard Rule #4 as the starting point for every panel — is buried at section #11 (`y=10,090`).
   - **Why it matters**: Developers must blind-scroll 10,000+ px to find a component or compare tokens, and have no way to verify dark-mode tokens (`useIsDarkTheme`, `useNivoTheme`) in the showcase.
   - **Fix**: Add a compact sticky header or collapsible left rail (`<nav>`) with an `<h1>` title, jump links to all 13 `#section` anchors with active-section state, a quick filter, and a Light/Dark host-theme toggle; consider promoting `Templates` near the top.
   - **Suggested command**: `$impeccable layout`

4. **[P1] Half-Wired Interactive Demos Undermine Trust (`TemplatesSection`, `StructureSection`)**
   - **What**: In `TemplatesSection.tsx`, `Body state` (`Ready / Loading / Empty / Error`) updates `SidebarPanel` but is omitted from `DetailPanel`; the `Open` filter chip renders `selected` while all 5 statuses remain visible and clicking does nothing; `DetailPanel` `Details`/`Tests` tabs render identical content. In `StructureSection.tsx`, `Dialog` `TextField`s have static `value` props with no `onChange`.
   - **Why it matters**: Engineers treat a live showcase as executable documentation. Dead or contradictory controls make it look like `@geosynk/vsw-ui` components themselves are buggy.
   - **Fix**: Pass `state` (with `empty`/`error`) to `DetailPanel`, wire `SidebarPanel` chips to filter `rows`, render distinct content per `DetailPanel` tab, and bind local state to the `Dialog` inputs.
   - **Suggested command**: `$impeccable polish`

5. **[P1] Broken ARIA Table & Heading Semantics + Whole-Page ErrorBoundary**
   - **What**: `StateMatrix.tsx` puts `role="table"` on the grid and `role="columnheader"`/`rowheader`/`cell` directly on children with no `role="row"` wrappers. `PanelBanner` emits `<h1>` inside every banner variant while showcase subsections jump to `<h3>` (flagged as `skipped-heading` by `detect.js`), and there is no document `<h1>`. `ShowcaseErrorBoundary` wraps the entire 13-section stack instead of each section, contradicting its own JSDoc.
   - **Why it matters**: Screen readers (NVDA/VoiceOver) cannot navigate table coordinates without `role="row"`, multiple `<h1>`s + skipped heading levels break landmark navigation, and a single broken component blanks the whole showcase.
   - **Fix**: Use semantic `<table>`/`<tr>`/`<th>`/`<td>` (or `role="row"` wrappers) in `StateMatrix`, change `PanelBanner` heading element to `<h2>`/`component="div"` (or configurable `headingLevel`) while adding one page `<h1>`, and wrap each `<ShowcaseSection>` in its own `<ShowcaseErrorBoundary>`.
   - **Suggested command**: `$impeccable harden`

### Persona Red Flags

- **Alex (Power User — VertiGIS Engineer referencing `vsw-ui` daily)**:
  - No quick-jump nav, keyboard search, or section filter — must scroll 10,000+ px to reach `#data-grid`, `#foundations`, or `#icons`.
  - No click-to-copy for icon names (`IconsSection`) or token/CSS-variable names (`FoundationsSection`).
  - No Light/Dark theme toggle to verify how components and Nivo charts behave under dark portal themes.
- **Jordan (First-Timer — Developer building their first VertiGIS panel)**:
  - Opens directly onto 8 stacked `PanelBanner` variants with no `<h1>` or "Start here: Templates" orientation (`Templates` is buried at section #11, `y=10,090`).
  - Clicking the `Open` chip in `SidebarPanel` or the `Tests` tab in `DetailPanel` does nothing, creating confusion over whether `Chip`/`Tabs` are broken.
  - Two `DataTable` instances stacked back-to-back in `StructureSection` with an 8px gap and no subheading look like a rendering bug.
- **Sam (Accessibility-Dependent — Keyboard & Screen Reader User)**:
  - `StateMatrix` omits `role="row"` inside `role="table"`, breaking screen-reader table navigation.
  - Missing `<h1>`, no `<nav>` landmark, multiple `<h1>`s from `PanelBanner` causing `<h1>`→`<h3>` skips, and hundreds of tabbable demo controls with no skip links.
  - 28 warning/success tinted surfaces fall below WCAG AA 4.5:1 contrast (`4.0:1` and `4.3:1`).
  - Forced `.vsui-force-focus` rings visually mimic real keyboard focus, making it hard for sighted keyboard users to track true focus.

### Minor Observations
- **Stacked `DataTable`s (`StructureSection.tsx`)**: Normal and dense `DataTable`s sit 8px apart with no sub-label, reading as one table with a duplicated header.
- **Ungrouped `IconsSection`**: All 38 icons render in a flat grid even though `src/lib/icons/registry.ts` already groups them into 6 semantic categories (`Actions`, `Search and filter`, `Navigation`, `Status`, `Objects`, `Map`).
- **`ColorField` white swatch & disabled `Switch`**: The white preset swatch blends into the white popover (needs a 1px `--primaryBorder` ring); disabled checked `Switch` retains a blue tint unlike disabled `Checkbox`/`RadioGroup`.
- **Copy-pasted `Note` helper**: Identical `function Note(...)` is duplicated across 5 section files instead of living in `src/showcase/parts/`.
- **Minor copy/polish**: `TeamBinder.` widow line (`straggler`), 62 em-dashes across specimen descriptions, and slightly tight descender clearance in `StatCard` detail text.
- **Cognitive load (6/8 checklist failures)**: Single focus, Chunking (≤4), One thing at a time, Minimal choices (≤4), Working memory, and Progressive disclosure all fail due to all 13 sections + 38 icons + 10 text fields + 8 banners expanding simultaneously.

### Questions to Consider
- Should `Templates` (`SidebarPanel` + `DetailPanel`) be the hero at the top of the showcase instead of section #11, matching `COMPONENTS.md` Hard Rule #4?
- How can developers trust host-governed theming if the showcase can only render one light theme instead of letting them toggle Light / Dark / Custom Brand?
- Now that `vsw-ui` has 13 sections (including DataGrid, Nivo Charts, ColorField, and 38 icons), should the showcase move to a sticky left-rail section switcher (with an optional "All" mode for visual diffing)?
