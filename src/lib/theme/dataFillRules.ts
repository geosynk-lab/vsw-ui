import { COLOR } from "../tokens";

/**
 * How a data colour fills a shape, as `&[data-fill='…']` rules. `fill` and `text` are CSS values (usually
 * `var(--vsui-data-fill)` / `var(--vsui-data-text)`, set on the element from resolveDataColor). Shared by
 * ChainageTrack segments, StatusBadge and Legend so "hatched = gap" looks the same everywhere.
 *  - solid: the colour with its contrast text.
 *  - hatched: diagonal stripes of the colour over a pale tint (a gap, missing data); text in the panel text colour.
 *  - dashed: a pale tint with a dashed edge in the colour (an error, an unconfirmed value).
 *  - empty: the panel colour with a solid edge in the colour (planned, not commenced).
 */
export function dataFillRules(fill: string, text: string, edge = "1px"): Record<string, Record<string, string>> {
    const tint = (pct: number): string => `color-mix(in srgb, ${fill} ${pct}%, ${COLOR.surface.primary})`;
    return {
        "&[data-fill='solid']": { backgroundColor: fill, borderColor: fill, color: text },
        "&[data-fill='hatched']": {
            backgroundColor: tint(12),
            backgroundImage: `repeating-linear-gradient(135deg, ${tint(45)} 0 2px, transparent 2px 7px)`,
            borderColor: fill,
            borderStyle: "solid",
            borderWidth: edge,
            color: COLOR.text.primary,
        },
        "&[data-fill='dashed']": { backgroundColor: tint(12), borderColor: fill, borderStyle: "dashed", borderWidth: edge, color: COLOR.text.primary },
        "&[data-fill='empty']": { backgroundColor: COLOR.surface.primary, borderColor: fill, borderStyle: "solid", borderWidth: edge, color: COLOR.text.secondary },
    };
}
