/**
 * Text styles in px. The VertiGIS host sets the root font size to 10px, so rem values shrink
 * (0.75rem = 7.5px); each repo tuned its own rem values against that, which is one cause of drift.
 * Host reference: body text 14px, small text 12px.
 */
/** The default sizes in px. Canvas and SVG text (charts) read these; everything else reads FONT_SIZE. */
export const FONT_SIZE_PX = {
    h5: 20,
    h6: 16,
    subtitle1: 14,
    subtitle2: 13,
    body1: 14,
    body2: 13, // compact host body text
    caption: 12, // host small text
    overline: 12,
    micro: 11, // dense metadata: small badges, chart text
    button: 13,
} as const;

export type FontStep = keyof typeof FONT_SIZE_PX;

/** The CSS variable behind each size. VsuiThemeProvider's `textScale` sets them (see theme/textScale.ts). */
export const fontSizeVar = (step: FontStep): string => `--vsui-fs-${step}`;

const steps = Object.keys(FONT_SIZE_PX) as FontStep[];

/**
 * Text sizes. Each reads its CSS variable and falls back to the default px size, so one provider setting
 * (`textScale`) resizes all text in an app; no app steps Typography variants down by hand.
 */
export const FONT_SIZE = Object.fromEntries(steps.map(s => [s, `var(${fontSizeVar(s)}, ${FONT_SIZE_PX[s]}px)`])) as Record<FontStep, string>;

/**
 * What each Typography variant is for. One role per variant, so two authors pick the same one.
 * h1–h4 are not on the scale (they fail typecheck and lint).
 */
export const TEXT_ROLE = {
    panelTitle: "h5",
    dialogTitle: "h6",
    sectionTitle: "subtitle1",
    rowTitle: "subtitle2",
    reading: "body1",
    body: "body2",
    meta: "caption",
    /** Bold caption: a label or figure that must stand out in caption-size text. */
    metaStrong: "captionStrong",
    eyebrow: "overline",
    dense: "micro",
} as const;

export const FONT_WEIGHT = {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
} as const;

export const LINE_HEIGHT = {
    tight: 1.25,
    normal: 1.5,
} as const;
