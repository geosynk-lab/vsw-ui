import { COLOR, MOTION } from "../tokens";

/** Rules of the panel templates on top of the shared panel chrome (components/structure/panelChrome.theme.ts). */
export const templateClassRules = {
    // TablePanel: the table scrolls, not the panel, so its header stays put and it reaches both edges.
    ".vsui-table-panel .vsui-panel-body": { overflow: "hidden", scrollbarGutter: "auto" },
    ".vsui-table-panel .vsui-panel-body > .MuiTableContainer-root": { flex: "1 1 auto", minHeight: 0 },
    // DockPanel: a sheet docked over the map. Its top divider is the edge (border, not shadow: never both).
    ".vsui-dock-panel": {
        boxSizing: "border-box",
        backgroundColor: COLOR.surface.primary,
        color: COLOR.text.primary,
        borderTop: `1px solid ${COLOR.border.primary}`,
        transition: `height ${MOTION.normal} ${MOTION.ease}`,
    },
    ".vsui-dock-panel:not([data-minimised]) .vsui-dock-header": { borderBottom: `1px solid ${COLOR.border.secondary}`, flexShrink: 0 },
} as const;
