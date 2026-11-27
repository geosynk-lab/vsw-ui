/**
 * Stacking layers inside a panel. Keep all panel layers strictly below MUI portals (1200+)
 * so local overlays and drawers never cover Popovers, Menus, Dialogs, or VertiGIS host chrome.
 */
export const Z_INDEX = {
    focus: 1,
    sticky: 5,
    overlay: 10,
    drawer: 12,
    topbar: 20,
} as const;

export type ZIndexLayer = keyof typeof Z_INDEX;
