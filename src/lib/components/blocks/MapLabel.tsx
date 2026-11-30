import { Typography } from "@mui/material";
import type * as React from "react";

export interface MapLabelProps {
    children: React.ReactNode;
    /** Size relative to the normal label (1). Follows the map or a user setting: 0.75 small … 2 large. */
    scale?: number;
    /** accent: the label of the selected feature. */
    tone?: "default" | "accent";
    /** Position on the map overlay (left / top in px, transform for anchoring). Layout only. */
    style?: Pick<React.CSSProperties, "left" | "top" | "right" | "bottom" | "transform">;
    className?: string;
}

/**
 * Text on the map (measurements, feature names): a halo keeps it readable on imagery, and `scale` sets its size
 * without transform: scale() hacks, so it stays crisp and its box matches its size.
 */
export function MapLabel({ children, scale = 1, tone = "default", style, className }: MapLabelProps): React.ReactElement {
    return (
        <Typography
            variant="caption"
            component="span"
            data-tone={tone}
            className={["vsui-map-label", className].filter(Boolean).join(" ")}
            style={{ ...style, "--vsui-map-label-scale": String(scale) } as React.CSSProperties}
        >
            {children}
        </Typography>
    );
}
