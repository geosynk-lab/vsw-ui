import { Divider, Popover, Stack, Typography } from "@mui/material";
import type { Table } from "@tanstack/react-table";
import * as React from "react";

import { Button, IconButton, SPACE, Switch, ToggleGroup } from "../index";

export interface GridSettingsMenuProps<R> {
    table: Table<R>;
    dense: boolean;
    onDenseChange: (dense: boolean) => void;
    banded: boolean;
    onBandedChange: (banded: boolean) => void;
    hasCustomOrder: boolean;
    onResetOrder: () => void;
    hasCustomSizing: boolean;
    onResetSizing: () => void;
    /** App settings shown under "Banded rows", above the reset actions (e.g. a Units select). */
    extra?: React.ReactNode;
}

/** Compact settings popover for DataGrid: row density, banded rows, app settings, reset column order/widths, and clear filters. */
export function GridSettingsMenu<R>({
    table,
    dense,
    onDenseChange,
    banded,
    onBandedChange,
    hasCustomOrder,
    onResetOrder,
    hasCustomSizing,
    onResetSizing,
    extra,
}: GridSettingsMenuProps<R>): React.ReactElement {
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const hasFilters = table.getState().columnFilters.length > 0 || Boolean(table.getState().globalFilter);

    return (
        <>
            <IconButton icon="settings" label="Table settings" variant="outlined" onClick={e => setAnchor(e.currentTarget)} />
            <Popover
                open={Boolean(anchor)}
                anchorEl={anchor}
                onClose={() => setAnchor(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
                <Stack padding={SPACE.md} spacing={SPACE.md} width={240}>
                    <Typography variant="subtitle2">Table settings</Typography>
                    <Stack spacing={SPACE.xs}>
                        <Typography variant="caption" color="text.secondary">
                            Row density
                        </Typography>
                        <ToggleGroup
                            label="Row density"
                            size="sm"
                            fullWidth
                            value={dense ? "dense" : "normal"}
                            onChange={v => onDenseChange(v === "dense")}
                            options={[
                                { value: "normal", label: "Comfortable" },
                                { value: "dense", label: "Dense" },
                            ]}
                        />
                    </Stack>
                    <Switch label="Banded rows" checked={banded} onChange={onBandedChange} />
                    {extra && (
                        <>
                            <Divider />
                            <Stack spacing={SPACE.sm}>{extra}</Stack>
                        </>
                    )}
                    <Divider />
                    <Stack spacing={SPACE.xs}>
                        <Typography variant="caption" color="text.secondary">
                            Drag column headers to reorder, or drag column edges to resize width.
                        </Typography>
                        <Button variant="ghost" size="sm" icon="reset" disabled={!hasCustomOrder} onClick={onResetOrder}>
                            Reset column order
                        </Button>
                        <Button variant="ghost" size="sm" icon="reset" disabled={!hasCustomSizing} onClick={onResetSizing}>
                            Reset column widths
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            icon="clear"
                            disabled={!hasFilters}
                            onClick={() => {
                                table.resetColumnFilters();
                                table.setGlobalFilter("");
                            }}
                        >
                            Clear all filters
                        </Button>
                    </Stack>
                </Stack>
            </Popover>
        </>
    );
}
