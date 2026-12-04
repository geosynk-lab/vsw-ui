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
    /** 2px: CSS only (no SPACE step), for hairline insets inside tiny chips (xs badges, labels on track segments). */
    xxs: "2px",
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
    /** Where text starts and ends in a panel: header, toolbar, body and footer all line up on it. */
    gutter: SPACE.lg,
    /** Side padding inside a hoverable row, group header or section header, so their text shares one edge. */
    rowInset: SPACE.sm,
} as const;

/**
 * Body padding of a panel by what it holds, so text lands on the gutter whatever the content:
 * rows bring their own inset (gutter − rowInset), cards sit a step inside, a form starts on the gutter,
 * a table fills the panel.
 */
export const CONTENT_PADDING = {
    list: SPACE_ROLE.gutter - SPACE_ROLE.rowInset,
    cards: SPACE.md,
    form: SPACE_ROLE.gutter,
    /** Full bleed: a table or map that draws to the panel's edges and pads itself. */
    table: 0,
} as const;

export type PanelContent = keyof typeof CONTENT_PADDING;

export type SpaceStep = keyof typeof SPACE;
