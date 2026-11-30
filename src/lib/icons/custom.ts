import type { LucideIcon } from "lucide-react";
import type * as React from "react";

/**
 * App icon names. Declare yours so `<Icon name="tower" />` type-checks, then register them once at start-up:
 *
 *   declare module "@geosynk/vsw-ui" { interface VsuiCustomIcons { tower: true } }
 *   registerIcons({ tower: <svg viewBox="0 0 24 24">…</svg> });   // or a lucide icon: { tower: RadioTower }
 */
// Empty on purpose: apps fill it through declaration merging.
export interface VsuiCustomIcons {}

export type CustomIconName = Extract<keyof VsuiCustomIcons, string>;

/** A lucide icon component, or an SVG element (drawn at the Icon size; use currentColor so it follows the text colour). */
export type CustomIconSource = LucideIcon | React.ReactElement;

const custom = new Map<string, CustomIconSource>();

/** Adds app icons by name, so domain icons get the same sizes, stroke and colour as built-in ones. Built-in names win. */
export function registerIcons(icons: Record<string, CustomIconSource>): void {
    for (const [name, source] of Object.entries(icons)) custom.set(name, source);
}

export function customIcon(name: string): CustomIconSource | undefined {
    return custom.get(name);
}
