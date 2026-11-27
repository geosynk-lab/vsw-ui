import { Popover, Stack, Typography } from "@mui/material";
import type { Table } from "@tanstack/react-table";
import * as React from "react";

import { Button, Checkbox, SPACE } from "../index";
import type { DataGridColumn } from "./types";

/** "Columns" button: show / hide columns. */
export function ColumnsMenu<R>({ table, columns }: { table: Table<R>; columns: DataGridColumn<R>[] }): React.ReactElement {
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const hidden = table.getAllLeafColumns().filter(c => !c.getIsVisible()).length;
    return (
        <>
            <Button icon="adjust" variant="secondary" onClick={e => setAnchor(e.currentTarget)}>
                {hidden ? `Columns (${hidden} hidden)` : "Columns"}
            </Button>
            <Popover open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: "bottom", horizontal: "right" }} transformOrigin={{ vertical: "top", horizontal: "right" }}>
                <Stack padding={SPACE.md} spacing={SPACE.xs} minWidth={220}>
                    <Typography variant="subtitle2">Columns</Typography>
                    {table.getAllLeafColumns().map(col => {
                        const def = columns.find(c => c.id === col.id);
                        if (!def) return null;
                        return <Checkbox key={col.id} label={def.header} checked={col.getIsVisible()} disabled={!col.getCanHide()} onChange={v => col.toggleVisibility(v)} />;
                    })}
                    <Stack direction="row" justifyContent="flex-end" paddingTop={SPACE.xs}>
                        <Button variant="ghost" size="sm" onClick={() => table.resetColumnVisibility()}>
                            Reset
                        </Button>
                    </Stack>
                </Stack>
            </Popover>
        </>
    );
}
