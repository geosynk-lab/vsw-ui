/** Fixed sizes for controls and icons, so controls on one row line up in every app. */
export const CONTROL_HEIGHT = {
    sm: "28px",
    md: "32px", // default
} as const;

export const ICON_SIZE = {
    sm: 16, // inside controls (buttons, inputs, chips)
    md: 20, // standalone icon button
    lg: 24, // empty / error states
} as const;

/** lucide stroke width that matches MUI Outlined icons. */
export const ICON_STROKE = 1.75;

export type ControlSize = keyof typeof CONTROL_HEIGHT;
export type IconSize = keyof typeof ICON_SIZE;
