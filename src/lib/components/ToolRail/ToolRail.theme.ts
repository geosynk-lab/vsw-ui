import { COLOR, SPACE_PX } from "../../tokens";

/** ToolRail: a flex row (or column) of tools with thin separators between groups. */
export const toolRailClassRules = {
    ".vsui-tool-rail": {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: SPACE_PX.xs,
        "&.vsui-rail-vertical": { flexDirection: "column" },
        "&.vsui-rail-wrap": { flexWrap: "wrap" },
        // menu: take the space the parent gives and no more, so the items that do not fit can be measured.
        "&.vsui-rail-menu": { flexWrap: "nowrap", flex: "1 1 auto", minWidth: 0, maxWidth: "100%" },
        "&.vsui-rail-menu.vsui-rail-vertical": { minHeight: 0, maxHeight: "100%" },
    },
    ".vsui-rail-item": { display: "flex", alignItems: "center", flex: "none", alignSelf: "stretch" },
    ".vsui-rail-separator": {
        flex: "none",
        alignSelf: "stretch",
        width: 1,
        margin: `${SPACE_PX.xs} 0`,
        backgroundColor: COLOR.border.separator,
        ".vsui-rail-vertical &": { width: "auto", height: 1, margin: `0 ${SPACE_PX.xs}` },
    },
} as const;
