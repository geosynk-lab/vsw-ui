/**
 * Fixed sizes for controls and icons, so controls on one row line up in every app.
 * `sm` and `md` read CSS variables that VsuiThemeProvider's `density` raises to 44px on touch screens;
 * the fallbacks are the desktop sizes.
 */
export const CONTROL_HEIGHT = {
    sm: "var(--vsui-control-sm, 28px)",
    md: "var(--vsui-control-md, 32px)", // default
    lg: "44px", // touch target (WCAG 2.5.5); what sm and md become under touch density
} as const;

/** The CSS variables behind touch density, set by VsuiThemeProvider (see theme/density.ts). */
export const DENSITY_VAR = {
    controlSm: "--vsui-control-sm",
    controlMd: "--vsui-control-md",
    /** Minimum height of rows, tabs, menu items and choice labels: 0 on desktop, 44px on touch. */
    targetMin: "--vsui-target-min",
    /** Minimum size of small inline targets (carets, swatches, steppers, chips): 0 on desktop, 32px on touch. */
    targetInline: "--vsui-target-inline",
} as const;

/** A row or label height that grows to the touch minimum: `max(36px, <touch min>)`. */
export const rowHeight = (px: number): string => `max(${px}px, var(${DENSITY_VAR.targetMin}, 0px))`;

/**
 * Row heights in px on desktop, by size. Read them through `rowHeight()` in CSS and `useRowHeightPx()` for a
 * virtual list, so rows grow to the touch minimum with density like every other control.
 */
export const ROW_HEIGHT_PX = {
    table: { sm: 28, md: 36 },
    tableHead: 32,
    list: { xs: 28, sm: 36, md: 48 },
    treeHeader: 32,
} as const;

/** A small inline target that grows to the touch minimum: `max(14px, <touch inline min>)`. */
export const inlineTarget = (px: number): string => `max(${px}px, var(${DENSITY_VAR.targetInline}, 0px))`;

export const ICON_SIZE = {
    sm: 16, // inside controls (buttons, inputs, chips)
    md: 20, // standalone icon button
    lg: 24, // empty / error states
} as const;

/** lucide stroke width that matches MUI Outlined icons. */
export const ICON_STROKE = 1.75;

/** The `size` prop of controls. `lg` is a token only; touch density raises sm and md instead. */
export type ControlSize = "sm" | "md";
export type IconSize = keyof typeof ICON_SIZE;
