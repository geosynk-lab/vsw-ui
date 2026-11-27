/**
 * Text styles in px. The VertiGIS host sets the root font size to 10px, so rem values shrink
 * (0.75rem = 7.5px); each repo tuned its own rem values against that, which is one cause of drift.
 * Host reference: body text 14px, small text 12px.
 */
export const FONT_SIZE = {
    h5: "24px",
    h6: "20px",
    subtitle1: "16px",
    subtitle2: "14px",
    body1: "16px",
    body2: "14px", // host body text
    caption: "12px", // host small text
    overline: "12px",
    button: "14px",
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

export const FONT_FAMILY = "var(--defaultFont, inherit)";
