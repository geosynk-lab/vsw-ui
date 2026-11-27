/** Text styles. Sizes follow the majority of the repos (caption 0.75rem, body2 0.875rem, body1 1rem). */
export const FONT_SIZE = {
    h5: "1.5rem",
    h6: "1.25rem",
    subtitle1: "1rem",
    subtitle2: "0.875rem",
    body1: "1rem",
    body2: "0.875rem",
    caption: "0.75rem",
    overline: "0.75rem",
    button: "0.875rem",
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
