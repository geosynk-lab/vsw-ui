import { Box, Typography } from "@mui/material";
import type * as React from "react";

import { chainagePct } from "./chainageScale";

export interface ChainageRulerProps {
    min: number;
    max: number;
    /** Chainages that get a tick and a label. */
    ticks: readonly number[];
    reversed?: boolean;
    /** Tick text, e.g. `n => \`CH ${n}\``. Default the plain number. */
    format?: (n: number) => string;
    /** Same label column width as the ChainageRows. */
    labelWidth: number;
    /** Text under the `min` end ("Start", "Northbound"). It follows `min` to the right when reversed. */
    startLabel?: string;
    /** Text under the `max` end. */
    endLabel?: string;
    className?: string;
}

/** The chainage axis of a chainage chart: ticks and labels lined up with the tracks above or below it. */
export function ChainageRuler({ min, max, ticks, reversed = false, format = String, labelWidth, startLabel, endLabel, className }: ChainageRulerProps): React.ReactElement {
    const style = { "--vsui-chainage-label-w": `${labelWidth}px` } as React.CSSProperties;
    const left = reversed ? endLabel : startLabel;
    const right = reversed ? startLabel : endLabel;
    return (
        <Box className={["vsui-chainage-row vsui-chainage-ruler", className].filter(Boolean).join(" ")} data-variant="ruler" style={style}>
            <Box className="vsui-chainage-row-label" />
            <Box className="vsui-chainage-row-track">
                <Box className="vsui-chainage-ticks">
                    {ticks.map(t => {
                        const pct = chainagePct(t, min, max, reversed);
                        return (
                            <Box key={t} className="vsui-chainage-tick" data-edge={pct <= 0 ? "start" : pct >= 100 ? "end" : undefined} style={{ left: `${pct}%` }}>
                                <Typography variant="micro" color="text.secondary" component="span" noWrap className="vsui-chainage-tick-label">
                                    {format(t)}
                                </Typography>
                            </Box>
                        );
                    })}
                </Box>
                {(left || right) && (
                    <Box className="vsui-chainage-ends">
                        <Typography variant="micro" color="text.secondary" noWrap>
                            {left}
                        </Typography>
                        <Typography variant="micro" color="text.secondary" noWrap>
                            {right}
                        </Typography>
                    </Box>
                )}
            </Box>
        </Box>
    );
}
