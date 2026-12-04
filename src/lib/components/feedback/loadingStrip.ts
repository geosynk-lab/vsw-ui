import type { DataColor, DataFill } from "../../tokens";

export interface StripSegment {
    color?: DataColor;
    fill?: DataFill;
}

/**
 * Folds any number of strip segments into at most `max` drawn ones. Each drawn segment covers an equal run of
 * items and takes the most common colour and fill in it (ties: the first). An app that needs "any fail shows"
 * folds its items itself before passing them.
 */
export function bucketStripSegments(segments: readonly StripSegment[], max: number): readonly StripSegment[] {
    if (segments.length <= max) return segments;
    return Array.from({ length: max }, (_v, b) => {
        const run = segments.slice(Math.floor((b * segments.length) / max), Math.floor(((b + 1) * segments.length) / max));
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
