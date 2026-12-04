import type { Breakpoint } from "@mui/material/styles";

/** A px number or CSS length ("20%"), or one per breakpoint (`{ md: 280, lg: 320 }`); a missing step keeps the one below it. */
export type AsideLength = number | string | Partial<Record<Breakpoint, number | string>>;

type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

const ORDER: Breakpoint[] = ["xs", "sm", "md", "lg", "xl"];

/** `below` under the breakpoint, `from` from it up; just `from` without one. */
export function atStack<T>(stackBelow: Breakpoint | undefined, below: T, from: T): Responsive<T> {
    return stackBelow ? { xs: below, [stackBelow]: from } : from;
}

/**
 * The aside's width or max width as an MUI responsive value. A per-breakpoint value starts from `fallback` at xs (so
 * `{ md: 280 }` keeps the default below md). With `stackBelow`, every step under it is `stacked` (full width) and the
 * step at it takes the value in force there.
 */
export function asideLength(value: AsideLength | undefined, fallback: number | string, stackBelow?: Breakpoint, stacked: number | string = "100%"): Responsive<number | string> {
    const v = value ?? fallback;
    if (typeof v !== "object" && !stackBelow) return v;
    const per: Partial<Record<Breakpoint, number | string>> = typeof v === "object" ? { xs: fallback, ...v } : { xs: v };
    if (!stackBelow) return per;
    const at = ORDER.indexOf(stackBelow);
    let inForce: number | string = fallback;
    for (const bp of ORDER.slice(0, at + 1)) inForce = per[bp] ?? inForce;
    const out: Partial<Record<Breakpoint, number | string>> = { xs: stacked, [stackBelow]: inForce };
    for (const bp of ORDER.slice(at + 1)) {
        if (per[bp] !== undefined) out[bp] = per[bp];
    }
    return out;
}
