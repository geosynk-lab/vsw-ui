/**
 * Text styles in px. The VertiGIS host sets the root font size to 10px, so rem values shrink
 * (0.75rem = 7.5px); each repo tuned its own rem values against that, which is one cause of drift.
 * Host reference: body text 14px, small text 12px.
 */
export const FONT_SIZE = {
    h5: "20px",
    h6: "16px",
    subtitle1: "14px",
    subtitle2: "13px",
    body1: "14px",
    body2: "13px", // compact host body text
    caption: "12px", // host small text
    overline: "12px",
    micro: "11px", // dense metadata: small badges, chart text
    button: "13px",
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
