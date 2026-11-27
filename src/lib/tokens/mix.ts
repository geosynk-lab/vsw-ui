/** color-mix() helpers, so derived states (hover tints, muted borders) follow light and dark themes. */
const clamp = (n: number): number => Math.max(0, Math.min(100, n));

/** `token` at `percent` opacity. */
export function alphaMix(token: string, percent: number): string {
    return `color-mix(in srgb, ${token} ${clamp(percent)}%, transparent)`;
}

/** `fg` mixed into `bg` at `percent`. */
export function surfaceMix(fg: string, bg: string, percent: number): string {
    return `color-mix(in srgb, ${fg} ${clamp(percent)}%, ${bg})`;
}
