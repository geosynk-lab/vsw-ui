import { Box, Typography } from "@mui/material";
import type * as React from "react";

import { cssVars } from "./cssVars";

export const STATES = ["default", "hover", "pressed", "focus", "disabled"] as const;
export type ShowState = (typeof STATES)[number] | "loading" | "selected" | "selected hover";

/** Props that put a vsw-ui control into a state without the pointer (see lib/theme/states.ts). */
export function stateProps(state: ShowState): { className?: string; disabled?: boolean; loading?: boolean } {
    switch (state) {
        case "hover":
        case "selected hover":
            return { className: "vsui-force-hover" };
        case "pressed":
            return { className: "vsui-force-active" };
        case "focus":
            return { className: "vsui-force-focus" };
        case "disabled":
            return { disabled: true };
        case "loading":
            return { loading: true };
        case "default":
        case "selected":
            return {};
    }
}

export interface StateMatrixProps<R extends string, C extends string> {
    rows: readonly R[];
    columns: readonly C[];
    render: (row: R, column: C) => React.ReactNode;
}

/** A spec table: one row per variant, one column per state. */
export function StateMatrix<R extends string, C extends string>({ rows, columns, render }: StateMatrixProps<R, C>): React.ReactElement {
    return (
        <Box className="vsui-matrix-scroll">
            <Box className="vsui-matrix" style={cssVars({ cols: String(columns.length) })} role="table">
                <Box role="row" className="vsui-matrix-row">
                    <Box role="columnheader" aria-label="Variant" />
                    {columns.map(c => (
                        <Typography key={c} variant="caption" className="vsui-muted" role="columnheader">
                            {c}
                        </Typography>
                    ))}
                </Box>
                {rows.map(r => (
                    <Box key={r} role="row" className="vsui-matrix-row">
                        <Typography variant="caption" role="rowheader">
                            {r}
                        </Typography>
                        {columns.map(c => (
                            <Box key={c} role="cell" className="vsui-matrix-cell">
                                {render(r, c)}
                            </Box>
                        ))}
                    </Box>
                ))}
            </Box>
        </Box>
    );
}
