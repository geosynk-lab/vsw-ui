import { TableCell, TableRow } from "@mui/material";
import type { Row } from "@tanstack/react-table";
import type * as React from "react";

import { AdvancedTableCell } from "./AdvancedTableCell";
import type { PinInfo } from "./pinning";

export interface AdvancedTableRowProps<R> {
    row: Row<R>;
    index: number;
    pins: Record<string, PinInfo>;
    /** Column id that carries the indent and expander (tree data or grouping), and the group's value on group rows. */
    labelColumnId?: string;
    active: boolean;
    onRowClick?: (row: Row<R>) => void;
    /** Full-width content under an expanded row (rows then vary in height, so the table is not virtual). */
    renderSubComponent?: (row: Row<R>) => React.ReactNode;
    colCount: number;
}

/** A body row. A group row opens and closes on click or Enter; other rows call onRowClick. */
export function AdvancedTableRow<R>({ row, index, pins, labelColumnId, active, onRowClick, renderSubComponent, colCount }: AdvancedTableRowProps<R>): React.ReactElement {
    const group = row.getIsGrouped();
    const activate = group ? () => row.toggleExpanded() : onRowClick ? () => onRowClick(row) : undefined;
    const onKeyDown = (e: React.KeyboardEvent<HTMLTableRowElement>): void => {
        // Only keys on the row itself: Space on a checkbox ticks it, Enter on a button presses it.
        if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault();
        activate?.();
    };
    const cells = row.getVisibleCells().filter(c => !c.column.getIsGrouped());
    const groupCell = group ? row.getAllCells().find(c => c.column.id === row.groupingColumnId) : undefined;
    const classes = [activate && "vsui-clickable", index % 2 === 1 && "vsui-row-odd", group && "vsui-group-row"].filter(Boolean).join(" ");
    return (
        <>
            <TableRow
                hover={Boolean(activate)}
                selected={row.getIsSelected() || active}
                tabIndex={activate ? 0 : undefined}
                onClick={activate}
                onKeyDown={activate ? onKeyDown : undefined}
                aria-expanded={row.getCanExpand() ? row.getIsExpanded() : undefined}
                className={classes || undefined}
            >
                {cells.map(cell => (
                    <AdvancedTableCell key={cell.id} cell={cell} row={row} pin={pins[cell.column.id]} label={cell.column.id === labelColumnId} groupCell={groupCell} />
                ))}
            </TableRow>
            {renderSubComponent && row.getIsExpanded() && !group && (
                <TableRow className="vsui-sub-row">
                    <TableCell colSpan={colCount}>{renderSubComponent(row)}</TableCell>
                </TableRow>
            )}
        </>
    );
}
