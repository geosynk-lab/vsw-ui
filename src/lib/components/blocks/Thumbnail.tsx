import { Paper } from "@mui/material";
import type * as React from "react";

const SIZE = { sm: 48, md: 72, lg: 112 } as const;

export interface ThumbnailProps {
    src: string;
    /** What the picture shows; "" only when the text next to it already says so. */
    alt: string;
    /** sm 48 · md 72 (default) · lg 112 px, square. */
    size?: keyof typeof SIZE;
    /** cover (default) fills the square; contain shows the whole image (plans, drawings). */
    fit?: "cover" | "contain";
    className?: string;
}

/** A small image in a bordered frame: photo, plan page, symbol preview. */
export function Thumbnail({ src, alt, size = "md", fit = "cover", className }: ThumbnailProps): React.ReactElement {
    const px = SIZE[size];
    return (
        <Paper variant="outlined" className={["vsui-thumbnail", className].filter(Boolean).join(" ")} style={{ width: px, height: px }}>
            <img src={src} alt={alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: fit }} />
        </Paper>
    );
}
