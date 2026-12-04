import { isDataColor, resolveDataColor, type DataColor } from "../tokens";

/**
 * The fill hex of a DataColor for the current mode, for Nivo's `colors`, `color` and `fill` props (Nivo writes
 * colours into SVG attributes, where CSS variables do not work). Unknown colours fall back to the neutral tone.
 */
export function nivoColor(color: DataColor, isDark: boolean): string {
    return resolveDataColor(color, isDark).fill;
}

/** Where `dataColorAccessor` finds a datum's colour by default: `datum.color`, else `datum.data.color` (Nivo wraps your row in `data`). */
function defaultColorOf(datum: unknown): DataColor | undefined {
    if (!datum || typeof datum !== "object") return undefined;
    const d = datum as { color?: unknown; data?: { color?: unknown } };
    if (isDataColor(d.color)) return d.color;
    return isDataColor(d.data?.color) ? d.data.color : undefined;
}

/**
 * A Nivo `colors` function: `colors={dataColorAccessor(isDark)}` colours each bar, slice or series from the DataColor
 * on it (`color` on the datum or the series, or on your row). Pass `colorOf` to pick it some other way, e.g. by key
 * for a stacked bar: `dataColorAccessor(isDark, d => STATUS_COLOR[d.id])`. A datum without a colour gets neutral.
 */
export function dataColorAccessor<D = unknown>(isDark: boolean, colorOf: (datum: D) => DataColor | undefined = defaultColorOf): (datum: D) => string {
    return datum => nivoColor(colorOf(datum) ?? { tone: "neutral" }, isDark);
}
