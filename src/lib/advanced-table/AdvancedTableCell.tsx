import { Box, TableCell, Typography } from "@mui/material";
import { flexRender } from "@tanstack/react-table";
import type { Cell, Row } from "@tanstack/react-table";
import type * as React from "react";

import { AdvancedTableExpander } from "./AdvancedTableExpander";
import { SELECT_COLUMN_ID } from "./columns";
import { pinProps } from "./pinning";
import type { PinInfo } from "./pinning";

export interface AdvancedTableCellProps<R> {
    cell: Cell<R, unknown>;
    row: Row<R>;
    pin?: PinInfo;
    /** This is the label column: it carries the indent and expander (tree data or grouping). */
    label: boolean;
    /** On a group row: the grouped column's cell, whose value the label column shows. */
    groupCell?: Cell<R, unknown>;
}

/** The indent for a row's depth, then the expander, then the content. */
function Indented<R>({ row, children }: { row: Row<R>; children: React.ReactNode }): React.ReactElement {
    return (
        <Box component="span" className="vsui-adv-indent" style={{ "--vsui-depth": row.depth } as React.CSSProperties}>
            <AdvancedTableExpander row={row} />
            <Box component="span" className="vsui-adv-label">
                {children}
            </Box>
        </Box>
    );
}

function content<R>(cell: Cell<R, unknown>, row: Row<R>, label: boolean, groupCell?: Cell<R, unknown>): React.ReactNode {
    const def = cell.column.columnDef;
    const ctx = cell.getContext();
    if (label && groupCell) {
        return (
            <Indented row={row}>
                {flexRender(groupCell.column.columnDef.cell, groupCell.getContext())}{" "}
                <Typography component="span" variant="caption" color="text.secondary">
                    {`(${row.subRows.length})`}
                </Typography>
            </Indented>
        );
    }
    // TanStack also calls a tree parent's cells "aggregated" (the row has sub-rows); only group rows show aggregates.
    if (row.getIsGrouped()) return cell.getIsAggregated() ? flexRender(def.aggregatedCell ?? def.cell, ctx) : null;
    if (label) return <Indented row={row}>{flexRender(def.cell, ctx)}</Indented>;
    return flexRender(def.cell, ctx);
}

/** One body cell: group value with count (label column), aggregated value, indented label, or plain content. */
export function AdvancedTableCell<R>({ cell, row, pin, label, groupCell }: AdvancedTableCellProps<R>): React.ReactElement {
    const { className, style } = pinProps(pin);
    return (
        <TableCell
            padding={cell.column.id === SELECT_COLUMN_ID ? "checkbox" : "normal"}
            align={cell.column.columnDef.meta?.align}
            className={className}
            style={style}
        >
            {content(cell, row, label, groupCell)}
        </TableCell>
    );
}
