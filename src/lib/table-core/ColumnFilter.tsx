import { Popover, Stack, Typography } from "@mui/material";
import type { Column } from "@tanstack/react-table";
import * as React from "react";

import { Button, Checkbox, IconButton, SearchField, SPACE, TextField } from "../index";

interface Props<R> {
    column: Column<R, unknown>;
    kind: "text" | "select";
    header: string;
}

/** The filter button in a column header and its popover. */
export function ColumnFilter<R>({ column, kind, header }: Props<R>): React.ReactElement {
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const [q, setQ] = React.useState("");
    const active = column.getIsFiltered();
    const value = column.getFilterValue();

    const options = React.useMemo(() => {
        if (kind !== "select" || !anchor) return [];
        return [...column.getFacetedUniqueValues().keys()]
            .filter((v): v is string | number => v !== null && v !== undefined && v !== "")
            .map(String)
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    }, [kind, anchor, column]);
    const picked = Array.isArray(value) ? (value as string[]) : [];

    return (
        <>
            <IconButton icon="filter" label={active ? `Filter ${header} (on)` : `Filter ${header}`} size="sm" selected={active} onClick={e => setAnchor(e.currentTarget)} />
            <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: "bottom", horizontal: "left" }}>
                <Stack spacing={SPACE.sm} padding={SPACE.md} width={260}>
                    <Typography variant="subtitle2">{`Filter: ${header}`}</Typography>
                    {kind === "text" ? (
                        <TextField
                            autoFocus
                            placeholder="Contains…"
                            value={typeof value === "string" ? value : ""}
                            onChange={v => column.setFilterValue(v || undefined)}
                        />
                    ) : (
                        <>
                            {options.length > 8 && <SearchField value={q} onChange={setQ} placeholder="Find value" size="sm" />}
                            <Stack maxHeight={240} overflow="auto">
                                {options
                                    .filter(o => o.toLowerCase().includes(q.toLowerCase()))
                                    .map(o => (
                                        <Checkbox
                                            key={o}
                                            label={o}
                                            checked={picked.includes(o)}
                                            onChange={on => {
                                                const next = on ? [...picked, o] : picked.filter(p => p !== o);
                                                column.setFilterValue(next.length ? next : undefined);
                                            }}
                                        />
                                    ))}
                            </Stack>
                        </>
                    )}
                    <Stack direction="row" justifyContent="flex-end">
                        <Button variant="ghost" size="sm" disabled={!active} onClick={() => column.setFilterValue(undefined)}>
                            Clear
                        </Button>
                    </Stack>
                </Stack>
            </Popover>
        </>
    );
}
