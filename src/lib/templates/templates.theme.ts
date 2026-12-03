/** Rules of the panel templates on top of the shared panel chrome (components/structure/panelChrome.theme.ts). */
export const templateClassRules = {
    // TablePanel: the table scrolls, not the panel, so its header stays put and it reaches both edges.
    ".vsui-table-panel .vsui-panel-body": { overflow: "hidden", scrollbarGutter: "auto" },
    ".vsui-table-panel .vsui-panel-body > .MuiTableContainer-root": { flex: "1 1 auto", minHeight: 0 },
} as const;
