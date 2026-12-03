import { COLOR, FONT_WEIGHT, SPACE_PX } from "../index";
import { TABLE_CORE_RULES } from "../table-core/tableCore.theme";
import { SURFACE_HOVER } from "../theme/states";

/** A translucent row tint laid over the opaque cell background, so pinned cells match the row they sit in. */
const tint = (color: string): string => `linear-gradient(${color}, ${color})`;

/** AdvancedTable's rules on top of the shared table rules: sticky header, pinned columns, group and tree rows, loading. */
export const ADVANCED_TABLE_RULES = {
    ...TABLE_CORE_RULES,
    ".vsui-advanced-table": { display: "flex", flexDirection: "column", gap: SPACE_PX.sm, minHeight: 0 },
    // height="fill": the table takes its parent's height (the parent must be a flex column or have a height).
    ".vsui-advanced-table.vsui-fill": { flex: "1 1 auto", height: "100%" },
    ".vsui-advanced-table .vsui-adv-frame": { position: "relative", display: "flex", flexDirection: "column", minHeight: 0 },
    ".vsui-advanced-table.vsui-fill .vsui-adv-frame, .vsui-advanced-table.vsui-fill .vsui-grid-scroll": { flex: "1 1 auto", minHeight: 0 },
    // The whole head sticks, so every header row of a multi-level header stays visible.
    ".vsui-advanced-table .MuiTableHead-root": { position: "sticky", top: 0, zIndex: 3 },
    ".vsui-advanced-table .MuiTableCell-head.vsui-head-group": { borderBottom: `1px solid ${COLOR.border.primary}` },
    // Pinned columns: sticky and opaque, so scrolling columns pass underneath.
    ".vsui-advanced-table .vsui-pinned": { position: "sticky", zIndex: 1 },
    ".vsui-advanced-table .MuiTableCell-body.vsui-pinned": { backgroundColor: COLOR.surface.primary },
    ".vsui-advanced-table .MuiTableCell-head.vsui-pinned": { zIndex: 2 },
    ".vsui-advanced-table.vsui-banded .vsui-row-odd:not(.Mui-selected) .MuiTableCell-body.vsui-pinned": { backgroundColor: COLOR.surface.secondary },
    ".vsui-advanced-table .MuiTableRow-hover:hover .MuiTableCell-body.vsui-pinned": { backgroundImage: tint(SURFACE_HOVER) },
    ".vsui-advanced-table .Mui-selected .MuiTableCell-body.vsui-pinned": { backgroundImage: tint(COLOR.interactive.itemSelected) },
    ".vsui-advanced-table .vsui-pin-edge-left": { boxShadow: `inset -1px 0 0 ${COLOR.border.primary}` },
    ".vsui-advanced-table .vsui-pin-edge-right": { boxShadow: `inset 1px 0 0 ${COLOR.border.primary}` },
    // Group and tree rows: 20px of indent per level, then the 28px expander (or the same space when there is none).
    ".vsui-advanced-table .vsui-adv-indent": {
        display: "flex",
        alignItems: "center",
        gap: SPACE_PX.xs,
        minWidth: 0,
        paddingLeft: "calc(var(--vsui-depth, 0) * 20px)",
        marginLeft: `-${SPACE_PX.xs}`,
    },
    ".vsui-advanced-table .vsui-adv-label": { overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 },
    ".vsui-advanced-table .vsui-adv-expander-space": { flex: "none", width: "var(--vsui-control-sm, 28px)" },
    ".vsui-advanced-table .vsui-group-row .MuiTableCell-body": { fontWeight: FONT_WEIGHT.semibold },
    ".vsui-advanced-table .vsui-sub-row > .MuiTableCell-body": { whiteSpace: "normal", height: "auto", paddingBlock: SPACE_PX.sm },
    // Loading: a thin bar over the top of the rows, which dim.
    ".vsui-advanced-table .vsui-adv-loading": { position: "absolute", top: 0, left: 0, right: 0, zIndex: 4 },
    ".vsui-advanced-table .MuiTable-root[aria-busy='true'] .MuiTableBody-root": { opacity: 0.6 },
} as const;
