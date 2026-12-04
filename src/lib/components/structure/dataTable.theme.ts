import { dataFillRules } from "../../theme/dataFillRules";

/** DataTable `cellColor`: a cell filled in its data colour with the paired contrast text. */
export const dataTableClassRules = {
    ".MuiTableCell-root.vsui-data-cell": {
        fontVariantNumeric: "tabular-nums",
        ...dataFillRules("var(--vsui-data-fill)", "var(--vsui-data-text)"),
    },
} as const;
