import { COLOR, RADIUS_ROLE } from "../index";
import { focusRingInset } from "../theme/states";

/**
 * Rules both tables share (DataGrid and DataTable): fixed layout, one-line cells, the checkbox cell, banding,
 * clickable rows, the column resizer and the scroll frame. Each table's root carries the `vsui-table-core` class.
 */
export const TABLE_CORE_RULES = {
    ".vsui-grid-spacer": { padding: 0, border: 0 },
    ".vsui-table-core .MuiTable-root": { tableLayout: "fixed" },
    // One line per cell: rows keep a fixed height, which virtual scrolling needs.
    ".vsui-table-core .MuiTableCell-body": { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", boxSizing: "border-box" },
    ".vsui-table-core .MuiTableCell-body.MuiTableCell-alignRight": { fontVariantNumeric: "tabular-nums" },
    ".vsui-table-core .MuiTableCell-head": { whiteSpace: "nowrap", position: "relative", boxSizing: "border-box" },
    // Checkbox column: no cell padding, checkbox centred. Three classes, so it beats MUI's own
    // ".css-…-MuiTableCell-root.MuiTableCell-paddingCheckbox" (0 12px 0 16px), which is inserted later with two;
    // with that padding the 20px checkbox ran past the 40px cell and body cells drew an ellipsis beside it.
    ".vsui-table-core .MuiTableCell-root.MuiTableCell-paddingCheckbox": { padding: 0, textAlign: "center", textOverflow: "clip" },
    ".vsui-table-core.vsui-banded .MuiTableBody-root .MuiTableRow-root.vsui-row-odd:not(.Mui-selected)": {
        backgroundColor: COLOR.surface.secondary,
    },
    ".vsui-table-core .MuiTableRow-root.vsui-clickable": { cursor: "pointer" },
    ".vsui-table-core .MuiTableRow-root.vsui-clickable:focus-visible": focusRingInset,
    ".vsui-table-core .vsui-col-resizer": {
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
    ".vsui-table-core .vsui-grid-live": {
        position: "absolute",
        width: 1,
        height: 1,
        overflow: "hidden",
        clipPath: "inset(50%)",
        whiteSpace: "nowrap",
    },
    ".vsui-grid-scroll": { border: `1px solid ${COLOR.border.primary}`, borderRadius: RADIUS_ROLE.surface },
} as const;
