/** Pure chainage → position maths for the chainage components (no DOM). */

/** Where `value` sits between `min` and `max`, in percent from the left (0–100, clamped). Reversed puts `max` on the left. */
export function chainagePct(value: number, min: number, max: number, reversed = false): number {
    const span = max - min;
    if (!(span > 0) || !Number.isFinite(value)) return reversed ? 100 : 0;
    const pct = Math.min(100, Math.max(0, ((value - min) / span) * 100));
    return reversed ? 100 - pct : pct;
}

/** A start–end range as `left` / `width` percentages (start and end may come in either order). */
export function chainageBox(start: number, end: number, scale: { min: number; max: number; reversed?: boolean }): { left: number; width: number } {
    const a = chainagePct(start, scale.min, scale.max, scale.reversed);
    const b = chainagePct(end, scale.min, scale.max, scale.reversed);
    return { left: Math.min(a, b), width: Math.abs(b - a) };
}

/** Roughly how wide a one-line label is at caption / micro size, in px (no measuring; used to hide labels that would not fit). */
export function labelWidthPx(text: string, charPx = 6.5): number {
    return text.length * charPx + 8;
}

/** CSS `left` for a position inside the track area of a chart whose rows start with a `labelWidth` px label column. */
export function trackLeft(pct: number, labelWidth = 0): string {
    return labelWidth ? `calc(${labelWidth}px + (100% - ${labelWidth}px) * ${pct / 100})` : `${pct}%`;
}
