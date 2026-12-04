import * as React from "react";

const DURATION_MS = 600;
const easeOut = (t: number): number => 1 - Math.pow(1 - t, 3);

function prefersReducedMotion(): boolean {
    return typeof window !== "undefined" && Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
}

/**
 * The number to draw while `target` changes: eases from the last drawn value to the new one over 600 ms when
 * `enabled`. Jumps straight to the target when disabled, under prefers-reduced-motion, or without
 * requestAnimationFrame, and when `unit` changes (a count must not ease from a percentage). Only for what is drawn:
 * ARIA values use the real target.
 */
export function useEasedNumber(target: number, enabled: boolean, unit?: string): number {
    const [shown, setShown] = React.useState(target);
    const shownRef = React.useRef(target);
    const unitRef = React.useRef(unit);
    React.useEffect(() => {
        const from = shownRef.current;
        const unitChanged = unitRef.current !== unit;
        unitRef.current = unit;
        if (!enabled || unitChanged || from === target || prefersReducedMotion() || typeof requestAnimationFrame === "undefined") {
            shownRef.current = target;
            setShown(target);
            return undefined;
        }
        let frame = 0;
        const start = performance.now();
        const tick = (now: number): void => {
            const t = Math.min(1, (now - start) / DURATION_MS);
            const v = Math.round(from + (target - from) * easeOut(t));
            shownRef.current = v;
            setShown(v);
            if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [target, enabled, unit]);
    return enabled ? shown : target;
}
