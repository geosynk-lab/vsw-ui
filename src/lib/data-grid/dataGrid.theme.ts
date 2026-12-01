import { COLOR, RADIUS_ROLE } from "../index";
import { focusRingInset } from "../theme/states";

export const DATA_GRID_RULES = {
    ".vsui-grid-spacer": { padding: 0, border: 0 },
    ".vsui-data-grid .MuiTable-root": { tableLayout: "fixed" },
    // One line per cell: rows keep a fixed height, which virtual scrolling needs.
    ".vsui-data-grid .MuiTableCell-body": { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", boxSizing: "border-box" },
    ".vsui-data-grid .MuiTableCell-body.MuiTableCell-alignRight": { fontVariantNumeric: "tabular-nums" },
    ".vsui-data-grid .MuiTableCell-head": { whiteSpace: "nowrap", position: "relative", boxSizing: "border-box" },
    // Checkbox column: no cell padding, checkbox centred. Three classes, so it beats MUI's own
    // ".css-…-MuiTableCell-root.MuiTableCell-paddingCheckbox" (0 12px 0 16px), which is inserted later with two;
    // with that padding the 20px checkbox ran past the 40px cell and body cells drew an ellipsis beside it.
    ".vsui-data-grid .MuiTableCell-root.MuiTableCell-paddingCheckbox": { padding: 0, textAlign: "center", textOverflow: "clip" },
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
    // Editable cells: a Tab stop with the inset ring; the editor fills the cell; a failed save outlines the cell.
    ".vsui-data-grid .MuiTableCell-body.vsui-cell-editable": { cursor: "text" },
    ".vsui-data-grid .MuiTableCell-body.vsui-cell-editable:focus-visible": focusRingInset,
    ".vsui-data-grid .MuiTableCell-body.vsui-cell-editing": { paddingTop: 0, paddingBottom: 0, paddingLeft: 4, paddingRight: 4 },
    ".vsui-data-grid .vsui-cell-editor": { width: "100%", minWidth: 0 },
    ".vsui-data-grid .MuiTableCell-body[aria-busy='true']": { opacity: 0.7 },
    ".vsui-data-grid .MuiTableCell-body[data-status='error']": {
        outline: `2px solid ${COLOR.status.error.border}`,
        outlineOffset: "-2px",
    },
    ".vsui-data-grid .vsui-cell-error-icon": { display: "inline-flex", flexShrink: 0, color: COLOR.status.error.text },
    ".vsui-data-grid .vsui-grid-live": {
        position: "absolute",
        width: 1,
        height: 1,
        overflow: "hidden",
        clipPath: "inset(50%)",
        whiteSpace: "nowrap",
    },
    ".vsui-grid-scroll": { border: `1px solid ${COLOR.border.primary}`, borderRadius: RADIUS_ROLE.surface },
} as const;
