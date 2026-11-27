import { COLOR, RADIUS_ROLE } from "../index";
import { focusRingInset } from "../theme/states";

export const DATA_GRID_RULES = {
    ".vsui-grid-spacer": { padding: 0, border: 0 },
    ".vsui-data-grid .MuiTable-root": { tableLayout: "fixed" },
    // One line per cell: rows keep a fixed height, which virtual scrolling needs.
    ".vsui-data-grid .MuiTableCell-body": { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", boxSizing: "border-box" },
    ".vsui-data-grid .MuiTableCell-body.MuiTableCell-alignRight": { fontVariantNumeric: "tabular-nums" },
    ".vsui-data-grid .MuiTableCell-head": { whiteSpace: "nowrap", position: "relative", boxSizing: "border-box" },
    ".vsui-data-grid.vsui-banded .MuiTableBody-root .MuiTableRow-root.vsui-row-odd:not(.Mui-selected)": {
        backgroundColor: COLOR.surface.secondary,
    },
    ".vsui-data-grid .MuiTableRow-root.vsui-clickable": { cursor: "pointer" },
    ".vsui-data-grid .MuiTableRow-root.vsui-clickable:focus-visible": focusRingInset,
    ".vsui-data-grid .vsui-col-draggable": { cursor: "grab", userSelect: "none", overflow: "hidden" },
    ".vsui-data-grid .vsui-col-drop-target": { boxShadow: `inset 2px 0 0 ${COLOR.accent.primary}` },
    ".vsui-data-grid .vsui-col-resizer": {
        position: "absolute",
        top: 0,
        right: 0,
        width: 10,
        height: "100%",
        cursor: "col-resize",
        userSelect: "none",
        touchAction: "none",
        zIndex: 2,
        "&::after": {
            content: '""',
            position: "absolute",
            top: 6,
            bottom: 6,
            right: 4,
            width: 2,
            borderRadius: 1,
            backgroundColor: COLOR.border.primary,
        },
        "&:hover::after, &:focus-visible::after, &.vsui-resizing::after": { backgroundColor: COLOR.accent.primary },
        "&:focus-visible": focusRingInset,
    },
    ".vsui-grid-scroll": { border: `1px solid ${COLOR.border.primary}`, borderRadius: RADIUS_ROLE.surface },
} as const;
