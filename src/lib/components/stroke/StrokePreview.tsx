import type * as React from "react";

export type StrokeDash = "solid" | "dash" | "dot" | "dash-dot";
export type StrokeArrow = "none" | "start" | "end" | "both";

export interface StrokePreviewProps {
    /** Line width in px. */
    width?: number;
    dash?: StrokeDash;
    arrow?: StrokeArrow;
    /** Length of the sample in px (default 32). */
    length?: number;
}

/** Dash pattern for a stroke width, as an SVG / ArcGIS-style dash array. Also useful for drawing the real feature. */
export function dashArray(dash: StrokeDash, width: number): string | undefined {
    const w = Math.max(width, 1);
    if (dash === "dash") return `${3 * w} ${2 * w}`;
    if (dash === "dot") return `0 ${2 * w}`;
    // The dot is one width long: a zero-length dash only shows with round caps, and dash-dot uses butt caps.
    if (dash === "dash-dot") return `${3 * w} ${1.5 * w} ${w} ${1.5 * w}`;
    return undefined;
}

/** A line sample in the current text colour: for stroke options, legends and style buttons. Decorative. */
export function StrokePreview({ width = 2, dash = "solid", arrow = "none", length = 32 }: StrokePreviewProps): React.ReactElement {
    const h = Math.max(12, width * 3 + 4);
    const y = h / 2;
    const head = Math.max(4, width * 2);
    const x1 = arrow === "start" || arrow === "both" ? head : 1;
    const x2 = arrow === "end" || arrow === "both" ? length - head : length - 1;
    return (
        <svg width={length} height={h} viewBox={`0 0 ${length} ${h}`} aria-hidden focusable="false" className="vsui-stroke-preview">
            <line x1={x1} y1={y} x2={x2} y2={y} stroke="currentColor" strokeWidth={width} strokeLinecap={dash === "dot" ? "round" : "butt"} strokeDasharray={dashArray(dash, width)} />
            {(arrow === "start" || arrow === "both") && <path d={`M${head + 1} ${y - head} L1 ${y} L${head + 1} ${y + head}Z`} fill="currentColor" />}
            {(arrow === "end" || arrow === "both") && <path d={`M${length - head - 1} ${y - head} L${length - 1} ${y} L${length - head - 1} ${y + head}Z`} fill="currentColor" />}
        </svg>
    );
}
