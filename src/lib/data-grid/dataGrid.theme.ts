import { COLOR } from "../index";
import { TABLE_CORE_RULES } from "../table-core/tableCore.theme";
import { focusRingInset } from "../theme/states";

/** DataGrid's own rules (column drag, cell editing) on top of the shared table rules. */
export const DATA_GRID_RULES = {
    ...TABLE_CORE_RULES,
    ".vsui-data-grid .vsui-col-draggable": { cursor: "grab", userSelect: "none", overflow: "hidden" },
    ".vsui-data-grid .vsui-col-drop-target": { boxShadow: `inset 2px 0 0 ${COLOR.accent.primary}` },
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
} as const;
