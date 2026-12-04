import { Box } from "@mui/material";
import type { Breakpoint } from "@mui/material/styles";
import type * as React from "react";

import { asideLength, atStack, type AsideLength } from "./chartCardLayout";
import { ScrollArea } from "../components/blocks";

export interface ChartCardAsideProps {
    width?: AsideLength;
    maxWidth?: AsideLength;
    stackBelow?: Breakpoint;
    /** Cap the aside to the plot row and scroll it on its own (only while beside the plot). */
    scroll: boolean;
    /** Name of the scrolling region. */
    scrollLabel: string;
    children: React.ReactNode;
}

/**
 * The ChartCard side panel. With `scroll`, its content sits in an absolutely placed ScrollArea, so the aside adds no
 * height of its own: the row is as tall as the plot column and the aside scrolls within it. Stacked under the plot
 * (below `stackBelow`) it flows again and shows all its content.
 */
export function ChartCardAside({ width, maxWidth, stackBelow, scroll, scrollLabel, children }: ChartCardAsideProps): React.ReactElement {
    return (
        <Box
            flex="none"
            width={asideLength(width, 240, stackBelow)}
            maxWidth={asideLength(maxWidth, "40%", stackBelow)}
            minWidth={0}
            position={scroll ? "relative" : undefined}
            data-scroll={scroll || undefined}
            className="vsui-chart-aside"
        >
            {scroll ? (
                <Box position={atStack<"static" | "absolute">(stackBelow, "static", "absolute")} top={0} bottom={0} left={0} right={0} display="flex" flexDirection="column">
                    <ScrollArea label={scrollLabel} maxHeight="100%">
                        {children}
                    </ScrollArea>
                </Box>
            ) : (
                children
            )}
        </Box>
    );
}
