import { COLOR } from "../tokens";

const THUMB_REST = `color-mix(in srgb, ${COLOR.text.primary} 20%, transparent)`;
const THUMB_HOVER = `color-mix(in srgb, ${COLOR.text.primary} 36%, transparent)`;
const THUMB_ACTIVE = `color-mix(in srgb, ${COLOR.text.primary} 50%, transparent)`;

/**
 * Scoped targets so scrollbars never leak outside the VertiGIS host shell or vsw-ui panels/portals.
 */
const SCROLLBAR_SCOPE = [
    ".vsw-app",
    ".vsw-app *",
    ".vsui-sidebar-panel",
    ".vsui-sidebar-panel *",
    ".vsui-detail-panel",
    ".vsui-detail-panel *",
    ".vsui-drawer-panel",
    ".vsui-drawer-panel *",
    ".vsui-showcase",
    ".vsui-showcase *",
    ".MuiDialog-paper",
    ".MuiDialog-paper *",
    ".MuiPopover-paper",
    ".MuiPopover-paper *",
    ".MuiAutocomplete-listbox",
].join(", ");

/**
 * Modern, subtle scrollbars scoped to `.vsw-app` and vsw-ui surfaces.
 * Uses `::-webkit-scrollbar` (6px pill thumb) in Chromium/WebKit and standard
 * `scrollbar-width: thin` + `scrollbar-color` in Firefox (where `::-webkit-scrollbar` is unsupported).
 */
export const scrollbarClassRules = {
    "@supports not selector(::-webkit-scrollbar)": {
        [SCROLLBAR_SCOPE]: {
            scrollbarWidth: "thin",
            scrollbarColor: `${THUMB_REST} transparent`,
        },
    },
    [SCROLLBAR_SCOPE]: {
        "&::-webkit-scrollbar": {
            width: 6,
            height: 6,
        },
        "&::-webkit-scrollbar-track": {
            background: "transparent",
        },
        "&::-webkit-scrollbar-thumb": {
            backgroundColor: THUMB_REST,
            borderRadius: "9999px",
        },
        "&::-webkit-scrollbar-thumb:hover": {
            backgroundColor: THUMB_HOVER,
        },
        "&::-webkit-scrollbar-thumb:active": {
            backgroundColor: THUMB_ACTIVE,
        },
        "&::-webkit-scrollbar-corner": {
            background: "transparent",
        },
    },
} as const;
