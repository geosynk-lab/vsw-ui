import { Box } from "@mui/material";
import * as React from "react";

import { useScrollEdges } from "../../templates/useScrollEdges";

export interface ScrollAreaProps {
    /** Accessible name; the area is keyboard-focusable so it can be scrolled without a mouse. */
    label: string;
    /** Scrolls past this height (px or CSS length). */
    maxHeight: number | string;
    children: React.ReactNode;
    className?: string;
}

/** A scrolling box with the vsw-ui scrollbar and soft edges where more content is hidden. */
export function ScrollArea({ label, maxHeight, children, className }: ScrollAreaProps): React.ReactElement {
    const ref = React.useRef<HTMLDivElement>(null);
    const { edges, onScroll } = useScrollEdges(ref);
    return (
        <Box
            ref={ref}
            role="region"
            aria-label={label}
            tabIndex={0}
            onScroll={onScroll}
            maxHeight={maxHeight}
            overflow="auto"
            data-scrolled-top={edges.top}
            data-scrolled-bottom={edges.bottom}
            className={["vsui-scroll-area", className].filter(Boolean).join(" ")}
        >
            {children}
        </Box>
    );
}
