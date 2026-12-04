/**
 * Resolving CSS colour values to plain numbers, for maps, canvas and other renderers that cannot read CSS variables.
 * DOM code never needs this: it passes the `var(...)` token straight to CSS.
 */

/** Splits `var(--name, fallback)` into its parts, keeping nested parentheses in the fallback. Undefined when not a var(). */
function parseVar(value: string): { name: string; fallback?: string } | undefined {
    const v = value.trim();
    if (!v.startsWith("var(") || !v.endsWith(")")) return undefined;
    const inner = v.slice(4, -1);
    let depth = 0;
    for (let i = 0; i < inner.length; i++) {
        const ch = inner[i];
        if (ch === "(") depth++;
        else if (ch === ")") depth--;
        else if (ch === "," && depth === 0) return { name: inner.slice(0, i).trim(), fallback: inner.slice(i + 1).trim() };
    }
    return { name: inner.trim() };
}

/** The element whose custom properties count: the VertiGIS shell when present, else the document root. */
function hostElement(): Element | undefined {
    if (typeof document === "undefined") return undefined;
    return document.querySelector(".vsw-app") ?? document.documentElement;
}

/**
 * Replaces every `var(--x, fallback)` in a CSS value with the variable's value on the host (the `.vsw-app` shell, or
 * the document root), or with its fallback when the variable is not set, at any depth of nesting
 * (`var(--a, var(--b, #fff))`). Plain values come back unchanged; "" when nothing resolves.
 */
export function resolveCssValue(value: string, host: Element | undefined = hostElement(), depth = 0): string {
    const parsed = parseVar(value);
    if (!parsed) return value.trim();
    if (depth > 16) return "";
    let own = "";
    try {
        own = host && typeof window !== "undefined" ? window.getComputedStyle(host).getPropertyValue(parsed.name).trim() : "";
    } catch {
        own = "";
    }
    if (own) return resolveCssValue(own, host, depth + 1);
    return parsed.fallback ? resolveCssValue(parsed.fallback, host, depth + 1) : "";
}

type Rgba = [number, number, number, number];

const clamp = (n: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, n));

function parseHex(hex: string): Rgba | undefined {
    const h = hex.slice(1);
    if (!/^([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(h)) return undefined;
    const full = h.length <= 4 ? [...h].map(c => c + c).join("") : h;
    const n = (i: number): number => parseInt(full.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), full.length === 8 ? n(6) / 255 : 1];
}

/** rgb() / rgba() in comma or space syntax, with optional percentages. */
function parseRgbFunction(value: string): Rgba | undefined {
    const m = value.match(/^rgba?\(\s*([^)]*)\)$/i);
    if (!m) return undefined;
    const parts = m[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3) return undefined;
    const channel = (p: string): number => (p.endsWith("%") ? (parseFloat(p) / 100) * 255 : parseFloat(p));
    const [r, g, b] = parts.slice(0, 3).map(channel);
    const a = parts[3] === undefined ? 1 : parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
    if (![r, g, b, a].every(Number.isFinite)) return undefined;
    return [clamp(Math.round(r), 0, 255), clamp(Math.round(g), 0, 255), clamp(Math.round(b), 0, 255), clamp(a, 0, 1)];
}

/** Lets the browser parse anything else (named colours, hsl(), color-mix()) through a hidden probe element. */
function parseWithBrowser(value: string, host: Element | undefined): Rgba | undefined {
    if (typeof document === "undefined" || !host) return undefined;
    const probe = document.createElement("span");
    probe.style.color = value;
    if (!probe.style.color) return undefined;
    probe.hidden = true;
    host.appendChild(probe);
    try {
        return parseRgbFunction(window.getComputedStyle(probe).color.trim());
    } catch {
        return undefined;
    } finally {
        probe.remove();
    }
}

/**
 * Resolves a colour, or a CSS variable token such as vsw-ui `COLOR.*` or a DataColor's `cssFill`
 * (`var(--x, var(--y, #hex))`), against the document and returns `rgba(r, g, b, a)` for a map symbol, a canvas or
 * a third-party renderer. Host and palette overrides win, then the fallbacks in order. `alpha` (0–1, default 1)
 * multiplies the colour's own alpha. Never throws: a value that does not resolve gives transparent `rgba(0, 0, 0, 0)`.
 */
export function resolveColorToRgba(colorOrCssVar: string, alpha = 1): string {
    const host = hostElement();
    const resolved = resolveCssValue(colorOrCssVar ?? "", host);
    const rgba = resolved.startsWith("#") ? parseHex(resolved) : (parseRgbFunction(resolved) ?? (resolved ? parseWithBrowser(resolved, host) : undefined));
    if (!rgba) return "rgba(0, 0, 0, 0)";
    const a = clamp(rgba[3] * (Number.isFinite(alpha) ? alpha : 1), 0, 1);
    return `rgba(${rgba[0]}, ${rgba[1]}, ${rgba[2]}, ${Math.round(a * 1000) / 1000})`;
}
