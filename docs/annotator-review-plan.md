# vsw-ui — plan from the GIS Annotator UX review

Status: **Approved 1 Dec 2026. Batch 1 shipped in 0.2.0 (issue #4); Batch 2 in 0.3.0 (issue #5); Batch 3 in 0.4.0 (issue #6); Batches 4 and 5 in 0.5.0 (issues #8, #7).** Source: the annotator review handoff (1 Dec 2026). Working tree 0.1.10.

## Spot-checked against source (1 Dec 2026)

| Claim | Confirmed at |
|---|---|
| Only `sm` 28px / `md` 32px heights | `src/lib/tokens/size.ts:2-5` |
| `focusRing` is `outline: none` + box-shadow; `ACTIVE` unused | `src/lib/theme/states.ts:8-20` |
| MenuButton runs `onClick` straight after `close()` | `src/lib/components/structure/MenuButton.tsx:49-52` |
| Slider has only `onChange` | `src/lib/components/inputs/Slider.tsx:9-24` |
| `ListRow.onClick: () => void`; `aria-selected` on a role-less Stack | `src/lib/components/structure/ListRow.tsx:20,54` |
| Swatch popover ignores `colors`, uses `DEFAULT_COLOR_PRESETS` | `src/lib/color/ColorSwatchBar.tsx:126` |
| `.vsui-selected` has no hover rule, so ghost `:hover` wins | `src/lib/components/Button/Button.theme.ts:45,60` |
| ESLint preset is a deny-list from `replaces` | `eslint/index.js:18-27` |
| No test script; CI has no tests | `package.json`, `.github/workflows/ci.yml:36-40` |

## Batches

Each batch: one minor version, one issue, the six-tier gate, showcase states, `check:contract`, screenshot review, then the matching annotator workaround removed.

### Batch 1 — 0.2.0: fixes with no new API (low risk)
1. `focusRing`: `outline: 2px solid transparent` + box-shadow (survives forced-colours).
2. Pressed state: use `ACTIVE`; add `COLOR.selected.{bg,fg,border}`; `.vsui-selected` keeps its fill on hover.
3. `ListRow`: `role="option"`/`aria-selected` only inside a listbox, otherwise `aria-pressed` or `aria-current`; `onClick(event)`; `onDoubleClick`; `trailing` slot.
4. `MenuButton`: run the item's `onClick` after the menu has closed and focus returned (`TransitionProps.onExited`); add `divider`, `shortcut`, `checked`.
5. `Slider`: `onChangeCommitted`.
6. `ColorSwatchBar`: popover uses `colors`; `allowNone`; `{ name, value }` swatches; expose a prop for the plus icon so apps stop targeting `.vsui-color-plus-icon`.
7. Disabled text dimmed once (drop opacity where the colour is already `text.disabled`); `.vsui-custom-icon` size rule; reduced motion for drawer and loading screen.
8. A11y: `EmptyState role="status"`; `DrawerPanel` aria-modal only with a focus trap.

### Batch 2 — 0.3.0: touch density (done)
`CONTROL_HEIGHT.lg = 44px`; `VsuiThemeProvider density="auto" | "compact" | "touch"` sets CSS variables, so every control follows it. Touch: controls 44px; rows, tabs and labels at least 44px; carets, swatches, steppers and chips at least 32px. Changed from the draft: no `::after` hit areas (they overlap in dense toolbars) and no per-component size props (density covers them). One size vocabulary is breaking, so it waits for 1.0.

### Batch 3 — 0.4.0: new interaction components (done)
`ToolRail` (orientation, separators, roving tabindex, overflow wrap/menu); `IconButton` `open`, `endIcon`, `shortcut`; `ToggleGroup` `multiple`, `wrap`, `option.preview`, required name; `PickerSelect`/`ListBox` (leading, description, group, search, `renderValue`, list/grid, keyboard); `ListRow` editing/`onRename`; nullable `NumberField` with `precision`.

### Batch 4 — 0.5.0: building blocks (done)
`FloatingPanel`, `ScrollArea`, `Thumbnail`, `TruncatedText`, `Avatar`, `DragHandle`, `MapLabel scale`, `ToastProvider`/`useToast`, `Popconfirm`, `StrokePicker`, `registerIcons()` and the missing icons, Paper elevation → `SHADOW.overlay`, panel container queries.

### Batch 5 — tooling (done in 0.5.0, except a state matrix per showcase section)
vitest + Testing Library + axe, `test` script, tests and screenshots in CI; ESLint switched to an allow-list from `contract.allowed`, plus rules for icon-only Button, native `title=`, raw `<svg>`, `.vsui-*` in app CSS; one allow-list source (contract) with COMPONENTS.md generated or checked; `StateMatrix` per showcase section.

### Later (needs design)
Context menu, command palette, split button, resizable splitter, comment thread, presence.

## Not covered
Nothing rendered yet: contrast in the live host, tablet clipping and the ghost-hover bug need a showcase check before the fix.
