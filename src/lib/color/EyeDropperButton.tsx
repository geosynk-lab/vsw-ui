import type * as React from "react";

import { IconButton } from "../components/IconButton";

/** The browser EyeDropper API (Chromium, Edge). Not in every TypeScript lib, so it is typed here and read off `window`. */
interface EyeDropperApi {
    open: () => Promise<{ sRGBHex: string }>;
}
type EyeDropperCtor = new () => EyeDropperApi;

function eyeDropperCtor(): EyeDropperCtor | undefined {
    if (typeof window === "undefined" || !("EyeDropper" in window)) return undefined;
    return (window as unknown as { EyeDropper: EyeDropperCtor }).EyeDropper;
}

export interface EyeDropperButtonProps {
    /** Receives the picked colour as #rrggbb. */
    onPick: (hex: string) => void;
    disabled?: boolean;
}

/** Picks a colour from anywhere on screen. Renders nothing where the browser has no EyeDropper (Firefox, Safari). */
export function EyeDropperButton({ onPick, disabled }: EyeDropperButtonProps): React.ReactElement | null {
    const Ctor = eyeDropperCtor();
    if (!Ctor) return null;
    // Cancelling (Escape, AbortError) rejects; it is not an error, so every rejection is ignored.
    const pick = (): Promise<void> =>
        new Ctor()
            .open()
            .then(({ sRGBHex }) => onPick(sRGBHex))
            .catch((): void => undefined);
    const onClick = (): void => {
        pick().catch((): void => undefined);
    };
    return <IconButton icon="eyedropper" label="Pick a colour from the screen" size="sm" disabled={disabled} onClick={onClick} />;
}
