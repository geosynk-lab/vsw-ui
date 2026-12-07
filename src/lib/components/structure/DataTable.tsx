import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from "@mui/material";
import * as React from "react";

import { useIsDarkTheme } from "../../theme/useIsDarkTheme";
import { dataColorVars, type ControlSize, type DataColor } from "../../tokens";
import { BusyLine } from "../feedback";
import { tableStateView } from "../feedback/tableState";
import type { TableStateProps } from "../feedback/tableState";

export interface Column<R> {
    key: string;
    header: string;
    /** Cell content. Defaults to `String(row[key])`. */
    render?: (row: R) => React.ReactNode;
    /** Value used for sorting. Omit to make the column not sortable. */
    sortValue?: (row: R) => string | number;
    /** Numbers "right"; short codes, flags and icons "center". Default "left". */
    align?: "left" | "center" | "right";
    /** Fixed width, e.g. 96. */
    width?: number;
    /** This column names the row (the lot, the layer): its cells are `<th scope="row">`, so screen readers announce it with every cell. */
    rowHeader?: boolean;
    /**
     * Fills the cell in a data colour with contrast-safe text, for heat-map style matrices (pass rate by lot and
     * layer). Return undefined to leave a cell plain.
     */
    cellColor?: (row: R) => DataColor | undefined;
}

export interface DataTableProps<R> extends TableStateProps {
    columns: Column<R>[];
    rows: R[];
    rowKey: (row: R) => string;
    /** Accessible name of the table. */
    label: string;
    onRowClick?: (row: R) => void;
    /** Highlighted row (e.g. the one shown on the map). */
    activeKey?: string;
    /** @deprecated Use `activeKey`. */
    selectedKey?: string;
    /** sm 28px rows · md 36px (default). Rows grow to 44px under touch density. */
    size?: ControlSize;
    /** @deprecated Use `size="sm"`. */
    dense?: boolean;
    /** Filled cells (`cellColor`) drawn as tiles with a small gap between them, for a heat-map matrix. Default off. */
    cellGap?: boolean;
    /** A thin line between columns, header included. Default off. */
    columnLines?: boolean;
    /** Max height before the body scrolls (header stays). */
    maxHeight?: number;
    className?: string;
}

/** Plain cell text: strings and numbers only; anything else needs a `render`. */
function cellText(v: unknown): string {
    return typeof v === "string" || typeof v === "number" ? String(v) : "";
}

type Sort = { key: string; dir: "asc" | "desc" } | null;

/** A compact, sortable table for panels. Numbers align right. */
export function DataTable<R>({
    columns,
    rows,
    rowKey,
    label,
    onRowClick,
    activeKey,
    selectedKey,
    size,
    dense,
    cellGap,
    columnLines,
    loading,
    error,
    empty,
    emptyTitle = "Nothing to show",
    maxHeight,
    className,
}: DataTableProps<R>): React.ReactElement {
    const [sort, setSort] = React.useState<Sort>(null);
    const isDark = useIsDarkTheme();
    const sorted = React.useMemo(() => {
        const col = sort && columns.find(c => c.key === sort.key);
        if (!sort || !col?.sortValue) return rows;
        const get = col.sortValue;
        const dir = sort.dir === "asc" ? 1 : -1;
        return [...rows].sort((a, b) => (get(a) > get(b) ? dir : get(a) < get(b) ? -dir : 0));
    }, [rows, sort, columns]);

    const stateView = tableStateView({ loading, error, empty, emptyTitle, hasRows: rows.length > 0 });
    if (stateView) return stateView;
    const active = activeKey ?? selectedKey;
    const small = size ? size === "sm" : Boolean(dense);

    return (
        <TableContainer
            className={[
                "vsui-table",
                cellGap && "vsui-table-cell-gap",
                columnLines && "vsui-table-column-lines",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
            style={maxHeight ? { maxHeight } : undefined}
        >
            <BusyLine open={Boolean(loading)} label="Loading rows…" />
            <Table size={small ? "small" : "medium"} stickyHeader aria-label={label} aria-busy={loading || undefined}>
                <TableHead>
                    <TableRow>
                        {columns.map(c => (
                            <TableCell
                                key={c.key}
                                align={c.align}
                                width={c.width}
                                sortDirection={sort?.key === c.key ? sort.dir : false}
                            >
                                {c.sortValue ? (
                                    <TableSortLabel
                                        active={sort?.key === c.key}
                                        direction={sort?.key === c.key ? sort.dir : "asc"}
                                        onClick={() =>
                                            setSort(s =>
                                                s?.key === c.key && s.dir === "asc"
                                                    ? { key: c.key, dir: "desc" }
                                                    : { key: c.key, dir: "asc" }
                                            )
                                        }
                                    >
                                        {c.header}
                                    </TableSortLabel>
                                ) : (
                                    c.header
                                )}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {sorted.map(r => {
                        const k = rowKey(r);
                        return (
                            <TableRow
                                key={k}
                                hover={Boolean(onRowClick)}
                                selected={k === active}
                                tabIndex={onRowClick ? 0 : undefined}
                                onClick={onRowClick ? () => onRowClick(r) : undefined}
                                onKeyDown={
                                    onRowClick
                                        ? e => {
                                              if (e.key === "Enter" || e.key === " ") {
                                                  e.preventDefault();
                                                  onRowClick(r);
                                              }
                                          }
                                        : undefined
                                }
                                className={onRowClick ? "vsui-clickable" : undefined}
                            >
                                {columns.map(c => {
                                    const color = c.cellColor?.(r);
                                    return (
                                        <TableCell
                                            key={c.key}
                                            align={c.align}
                                            {...(c.rowHeader ? { component: "th", scope: "row" } : {})}
                                            className={color ? "vsui-data-cell" : undefined}
                                            data-fill={color ? "solid" : undefined}
                                            style={color ? dataColorVars(color, isDark) : undefined}
                                        >
                                            {c.render ? c.render(r) : cellText((r as Record<string, unknown>)[c.key])}
                                        </TableCell>
                                    );
                                })}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
