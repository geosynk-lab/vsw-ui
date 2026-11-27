/**
 * Spacing on an 8px grid. Values are MUI spacing multipliers (1 = 8px), so use them as
 * `theme.spacing(SPACE.md)` or in `sx` (`p: SPACE.md`). SPACE_PX holds the same steps in px for CSS.
 */
export const SPACE = {
    none: 0,
    xs: 0.5, // 4px
    sm: 1, // 8px
    md: 1.5, // 12px
    lg: 2, // 16px
    xl: 3, // 24px
    xxl: 4, // 32px
} as const;

export const SPACE_PX = {
    none: "0px",
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "24px",
    xxl: "32px",
} as const;

/** The spacing each kind of gap uses. */
export const SPACE_ROLE = {
    inlineGap: SPACE.sm, // icon <-> label inside a control
    controlGap: SPACE.sm, // between buttons, between checkboxes
    fieldGap: SPACE.md, // between form fields
    sectionGap: SPACE.lg, // between panel sections
    cardPadding: SPACE.md,
    panelPadding: SPACE.lg,
    emptyStatePadding: SPACE.xxl,
} as const;

export type SpaceStep = keyof typeof SPACE;
