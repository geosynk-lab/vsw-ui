# VertiGIS app theme audit (light and dark)

- `theme-original.json`: the theme as supplied.
- `theme-fixed.json`: the corrected `"themes": [ … ]` block, in the same layout as the app config. Paste it over the existing block.

40 values change (17 light, 23 dark). Every other key is untouched. Contrast is WCAG 2.x: 4.5:1 for text, 3:1 for icons, control edges and focus indicators. Disabled states are exempt but should still *look* disabled.

## Result

| | Before | After |
|---|---|---|
| Light: pairs below the WCAG minimum | 7 | 0 |
| Dark: pairs below the WCAG minimum | 9 | 0 |

## Critical: unreadable or invisible

| Theme | Problem | Before | Fix | After |
|---|---|---|---|---|
| dark | Row text on hover: `itemHoverBackground` is full brand yellow under light grey text | 1.20 | `#2d2d2d` (text at ~6% over the panel) | 10.53 |
| both | Amber alert hover: white text on a white hover fill | 1.00 | `alertAmberForegroundHover` `#bf5300` (matches Red / Green / Gray hover) | 4.72 |
| both | Primary button icon: white or yellow icon on yellow | 1.00–1.75 | `emphasizedButtonIcon(Hover)` `#000000`, same as its label | 7.67–13.43 |
| light | Secondary button icon: yellow on white, white on yellow hover | 1.56 | `buttonIcon(Hover)` `#000000` | 13.43–21 |
| both | Accent icon: yellow on a white tile | 1.56 | `accentIconBackground(Hover)` `#2c2c2c` (the existing border colour), icon stays yellow | 8.93 |
| dark | Secondary button edge: black border on a dark panel | 1.29 | Outlined button (see below) | 6.31 |
| light | Row text on hover: saturated purple `#9870d0` | 3.40 | `#f0f0f0` | 11.25 |

## Meaning: passes contrast but tells the user the wrong thing

| Theme | Problem | Fix |
|---|---|---|
| both | **Leftover purple** from the template (`#9870d0`, `#e7dcf5`, `#300072`, `#28005f`, `#5a1fab`) in hover, selection, a disabled icon and the dark tab accent. Nothing else in the theme is purple. | Selection becomes a brand-yellow tint (`#fff4cc` light, `#443b1c` dark); hover becomes a neutral tint; the dark tab accent becomes `#ffc709`; the disabled icon matches the disabled label. |
| light | **Hover was louder than selection** (strong purple vs pale lavender), so moving the mouse looked like selecting. | Hover is now a quiet grey; selection is a warm tint. |
| dark | **Secondary text = primary text** (`#e1e1e1` both): no hierarchy for captions, meta and helper text. | `secondaryForeground` `#bdbdbd`: 8.67 on the panel, 5.52 on `secondaryBackground`, where the inactive toolbar tabs draw it. (`#b0b0b0` was tried first and measured only 4.78 on the tabs.) |
| dark | **Field errors were white**, not red. | `errorHelperTextForeground` `#ff7b7b` (6.1 on its background). |
| dark | **Primary button has no hover** (hover = same yellow). | `emphasizedButtonBackgroundHover` `#ff721b`, as in light. |
| dark | **Secondary button was a light beige fill** (`#dfc68b`): the brightest thing in a dark UI, and close in hue to the yellow primary, so the two buttons compete. | Outlined like light: panel fill, `#e1e1e1` label and icon, `#a1a1a1` border; hover still fills yellow. *This is the one change that is mainly taste; the beige passes contrast. Keep the original four `button*` dark values if the beige is deliberate.* |
| light | **Disabled looked enabled**: disabled button label `#404040` (10.4:1) and `disabledIconFill` `#323232` (12.8:1) are nearly the enabled black. | `#808080` (3.95:1): clearly disabled, still legible. |
| dark | **Disabled icons vanished** (`#323232` on `#202020`, 1.27) and disabled inputs turned a bright mid-grey `#808080`. | `disabledIconFill` `#7c7c7c`; `primaryBackgroundDisabled` `#2c2c2c`. |
| light | **Border hierarchy inverted**: `secondaryBorder` `#a1a1a1` was darker than `primaryBorder` `#c6c6c6`. | `secondaryBorder` `#e0e0e0`. |
| dark | **Dividers invisible**: `secondaryBorder` 1.06, `primaryBorder` 1.27. | `#323232` and `#404040`. |
| light | **Accent hover indistinguishable** from accent (`#000` → `#2c2c2c`). | `primaryAccentHover` `#575757`. |

## Confirmed in the app

- **`tabSecondaryForeground` is the active tab label**, drawn on `primaryBackground` (dark screenshot: yellow `#ffc709` on `#202020`, 10.42). It is text, so light needs 4.5:1: yellow on white fails (1.56), and the dark gold `#8a6400` passes (5.4).
- **Inactive tab labels use `secondaryForeground` on `secondaryBackground`** (`#404040`), the lowest-contrast place secondary text appears.

## Assumptions to confirm

- **Purple was not intentional.** If it is part of a brand, keep it in one place only (selection), never in hover.

## Not changed, worth checking in the app

- `loadingBarBackground` (`#ffefba` / `#ffe58e`) is close to the yellow accent (about 1.1–1.3). If the bar fills with `accentColor`, the progress is hard to see, especially in dark.
- `splashScreenForeground` (yellow / black) depends on the splash background, which the theme doesn't include.
- Light `primaryAccent` is black, almost the same as body text `#323232`. Links and checked states can't rely on colour alone there: keep underlines and check marks.
- `alert*BackgroundHover` is white in both themes, so alerts flash white on hover in dark. That's readable now, just bright.

## How it was measured

Each foreground was paired with the background the host draws it on (39 pairs per theme: text, button and alert states, icons, borders, disabled states) and scored with the WCAG relative-luminance formula. The fixed file was re-scored the same way: 0 failures in either theme.
