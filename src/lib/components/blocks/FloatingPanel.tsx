import { Paper } from "@mui/material";
import type * as React from "react";

export type FloatingPlacement = "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right";

export interface FloatingPanelProps {
    /** Where it sits inside the nearest positioned parent (the map container). */
    placement: FloatingPlacement;
    /** Accessible name of the region, e.g. "Selection tools". */
    label: string;
    /** Distance from the edges (default "md", 12px; "lg" 16px). */
    inset?: "sm" | "md" | "lg";
    children: React.ReactNode;
    className?: string;
}

/**
 * A raised panel floating over the map: a selection toolbar, a style sheet, a changes list. Place it inside a
 * `position: relative` container; it keeps inside it and never wider than it.
 */
export function FloatingPanel({ placement, label, inset = "md", children, className }: FloatingPanelProps): React.ReactElement {
    return (
        <Paper
            elevation={3}
            role="region"
            aria-label={label}
            data-placement={placement}
            data-inset={inset}
            className={["vsui-floating-panel", className].filter(Boolean).join(" ")}
        >
            {children}
        </Paper>
    );
}
