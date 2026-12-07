import { dataFillRules } from "../../theme/dataFillRules";
import { COLOR } from "../../tokens";

/** Gap around a filled cell with `cellGap`, in px (a ring in the panel colour, so the fills read as tiles). */
const CELL_GAP_PX = 2;

/** DataTable `cellColor`: a cell filled in its data colour with the paired contrast text. */
export const dataTableClassRules = {
    ".MuiTableCell-root.vsui-data-cell": {
        fontVariantNumeric: "tabular-nums",
        ...dataFillRules("var(--vsui-data-fill)", "var(--vsui-data-text)"),
    },
    // `cellGap`: filled cells drawn as tiles, apart from their neighbours
    ".vsui-table-cell-gap .MuiTableCell-root.vsui-data-cell": {
        boxShadow: `inset 0 0 0 ${CELL_GAP_PX}px ${COLOR.surface.primary}`,
    },
    // `columnLines`: a thin rule between columns, header included
    ".vsui-table-column-lines .MuiTableCell-root + .MuiTableCell-root": {
        borderLeft: `1px solid ${COLOR.border.separator}`,
    },
} as const;
