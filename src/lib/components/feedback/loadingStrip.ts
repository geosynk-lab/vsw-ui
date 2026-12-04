import type { DataColor, DataFill } from "../../tokens";

export interface StripSegment {
    color?: DataColor;
    fill?: DataFill;
}

/** How a run of items becomes one drawn segment: its most common colour, or its worst (critical > warning > good > neutral). */
export type SegmentFold = "majority" | "worst";

/** Severity of a segment's colour for the "worst" fold: critical / error 4, serious 3, warning 2, good / success 1, anything else 0. */
export function segmentSeverity(seg: StripSegment): number {
    const c = seg.color;
    if (!c) return 0;
    if ("status" in c) return { critical: 4, serious: 3, warning: 2, good: 1 }[c.status] ?? 0;
    if ("tone" in c) return { error: 4, warning: 2, success: 1 }[c.tone as string] ?? 0;
    return 0;
}

/**
 * Folds any number of strip segments into at most `max` drawn ones. Each drawn segment covers an equal run of
 * items and takes, with "majority" (default), the most common colour and fill in it (ties: the first), or with
 * "worst" the most severe one, so a single failure in a run still shows (ties: the first).
 */
export function bucketStripSegments(segments: readonly StripSegment[], max: number, fold: SegmentFold = "majority"): readonly StripSegment[] {
    if (segments.length <= max) return segments;
    return Array.from({ length: max }, (_v, b) => {
        const run = segments.slice(Math.floor((b * segments.length) / max), Math.floor(((b + 1) * segments.length) / max));
        if (fold === "worst") return run.reduce<StripSegment | undefined>((w, seg) => (!w || segmentSeverity(seg) > segmentSeverity(w) ? seg : w), undefined) ?? {};
        const counts = new Map<string, { seg: StripSegment; n: number }>();
        for (const seg of run) {
            const key = JSON.stringify([seg.color ?? null, seg.fill ?? null]);
            const hit = counts.get(key);
            if (hit) hit.n += 1;
            else counts.set(key, { seg, n: 1 });
        }
        let best: { seg: StripSegment; n: number } | undefined;
        for (const c of counts.values()) if (!best || c.n > best.n) best = c;
        return best?.seg ?? {};
    });
}
