import { Paper } from "@mui/material";
import * as React from "react";

import type { ZIndexLayer } from "../../tokens";

export type FloatingPlacement = "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right";

export interface FloatingPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role" | "aria-label" | "children"> {
    /** Where it sits inside the nearest positioned parent (the map container). Default "top-right"; ignored with `position`. */
    placement?: FloatingPlacement;
    /** A free point instead of a placement, in px from the parent's top-left: a toolbar that follows the selection or is dragged. */
    position?: { top: number; left: number };
    /** Accessible name, e.g. "Selection tools". */
    label: string;
    /** "region" (default), "toolbar" (a row of tools; add arrow keys with ToolRail inside) or "dialog" (a non-modal sheet). */
    role?: "region" | "toolbar" | "dialog";
    /** Stacking layer inside the panel (Z_INDEX): "overlay" (default), "drawer" or "topbar". Always below MUI popovers. */
    layer?: Extract<ZIndexLayer, "overlay" | "drawer" | "topbar">;
    /** Distance from the edges (default "md", 12px; "lg" 16px). */
    inset?: "sm" | "md" | "lg";
    children: React.ReactNode;
}

/**
 * A raised panel floating over the map: a selection toolbar, a style sheet, a changes list. Place it inside a
 * `position: relative` container; it keeps inside it and never wider than it. Event handlers, `data-*` and the
 * ref pass through (for dragging, Escape to close, measuring).
 */
export const FloatingPanel = React.forwardRef<HTMLDivElement, FloatingPanelProps>((
    { placement = "top-right", position, label, role = "region", layer = "overlay", inset = "md", children, className, style, ...rest },
    ref
) => (
    <Paper
        {...rest}
        ref={ref}
        elevation={3}
        role={role}
        aria-label={label}
        data-placement={position ? "free" : placement}
        data-layer={layer}
        data-inset={inset}
        className={["vsui-floating-panel", className].filter(Boolean).join(" ")}
        style={position ? { ...style, top: position.top, left: position.left } : style}
    >
        {children}
    </Paper>
));
FloatingPanel.displayName = "FloatingPanel";
