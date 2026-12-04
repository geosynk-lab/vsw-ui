import { Box, Stack, Typography } from "@mui/material";
import type * as React from "react";

import { useIsDarkTheme } from "../theme";
import { SPACE, resolveDataColor, type DataColor } from "../tokens";
import { chartTooltipSurface } from "./charts.theme";

export interface ChartTooltipRow {
    label: string;
    /** Already formatted ("12.4 m", "92%"). */
    value: React.ReactNode;
    /** The series or status colour, drawn as a dot before the label. */
    color?: DataColor;
}

export interface ChartTooltipProps {
    /** First line: the x value or the hovered item ("CH 1450", "Lot 12"). */
    title?: string;
    rows?: readonly ChartTooltipRow[];
    /** Anything else, under the rows. */
    children?: React.ReactNode;
    className?: string;
}

/**
 * The surface for a custom Nivo `tooltip={…}` / `sliceTooltip={…}` renderer, styled like Nivo's own tooltips
 * (`useNivoTheme` only styles the built-in ones). Return it from the renderer; never style a tooltip box by hand.
 */
export function ChartTooltip({ title, rows, children, className }: ChartTooltipProps): React.ReactElement {
    const isDark = useIsDarkTheme();
    return (
        <Stack spacing={SPACE.xs} role="tooltip" className={["vsui-chart-tooltip", className].filter(Boolean).join(" ")} style={chartTooltipSurface}>
            {title && (
                <Typography variant="subtitle2" component="div">
                    {title}
                </Typography>
            )}
            {rows?.map((row, i) => (
                <Stack key={`${row.label}-${i}`} direction="row" alignItems="center" spacing={SPACE.sm}>
                    {row.color && (
                        <Box
                            component="span"
                            aria-hidden
                            className="vsui-chart-tooltip-key"
                            style={{ "--vsui-key": resolveDataColor(row.color, isDark).cssFill } as React.CSSProperties}
                        />
                    )}
                    <Typography variant="caption" component="span" color="text.secondary" flex={1} noWrap>
                        {row.label}
                    </Typography>
                    <Typography variant="caption" component="span" className="vsui-chart-tooltip-value">
                        {row.value}
                    </Typography>
                </Stack>
            ))}
            {children}
        </Stack>
    );
}
