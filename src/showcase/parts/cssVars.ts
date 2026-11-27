import type * as React from "react";

/** Passes a token to showcase CSS as a custom property, so the CSS file draws the token itself. */
export function cssVars(vars: Record<string, string | number>): React.CSSProperties {
    return Object.fromEntries(Object.entries(vars).map(([k, v]) => [`--${k}`, typeof v === "number" ? `${v}px` : v]));
}
