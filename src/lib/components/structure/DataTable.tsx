import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from "@mui/material";
import * as React from "react";

import { EmptyState } from "../feedback";

export interface Column<R> {
    key: string;
    header: string;
    /** Cell content. Defaults to `String(row[key])`. */
    render?: (row: R) => React.ReactNode;
    /** Value used for sorting. Omit to make the column not sortable. */
    sortValue?: (row: R) => string | number;
    align?: "left" | "right";
    /** Fixed width, e.g. 96. */
    width?: number;
}

export interface DataTableProps<R> {
    columns: Column<R>[];
    rows: R[];
    rowKey: (row: R) => string;
    /** Accessible name of the table. */
    label: string;
    onRowClick?: (row: R) => void;
    selectedKey?: string;
    /** sm 28px rows (default 36px). */
    dense?: boolean;
    emptyTitle?: string;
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
    selectedKey,
    dense,
    emptyTitle = "Nothing to show",
    maxHeight,
    className,
}: DataTableProps<R>): React.ReactElement {
    const [sort, setSort] = React.useState<Sort>(null);
    const sorted = React.useMemo(() => {
        const col = sort && columns.find(c => c.key === sort.key);
        if (!sort || !col?.sortValue) return rows;
        const get = col.sortValue;
        const dir = sort.dir === "asc" ? 1 : -1;
        return [...rows].sort((a, b) => (get(a) > get(b) ? dir : get(a) < get(b) ? -dir : 0));
    }, [rows, sort, columns]);

    if (rows.length === 0) return <EmptyState title={emptyTitle} />;

    return (
        <TableContainer className={["vsui-table", className].filter(Boolean).join(" ")} style={maxHeight ? { maxHeight } : undefined}>
            <Table size={dense ? "small" : "medium"} stickyHeader aria-label={label}>
                <TableHead>
                    <TableRow>
                        {columns.map(c => (
                            <TableCell key={c.key} align={c.align} width={c.width} sortDirection={sort?.key === c.key ? sort.dir : false}>
                                {c.sortValue ? (
                                    <TableSortLabel
                                        active={sort?.key === c.key}
                                        direction={sort?.key === c.key ? sort.dir : "asc"}
                                        onClick={() => setSort(s => (s?.key === c.key && s.dir === "asc" ? { key: c.key, dir: "desc" } : { key: c.key, dir: "asc" }))}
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
                                selected={k === selectedKey}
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
                                {columns.map(c => (
                                    <TableCell key={c.key} align={c.align}>
                                        {c.render ? c.render(r) : cellText((r as Record<string, unknown>)[c.key])}
                                    </TableCell>
                                ))}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
