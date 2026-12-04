import { registerPalettes } from "../../lib";
import type { ChainageSegment } from "../../lib";

/** Sample data for the chainage demos. An app registers its palettes once at bootstrap, like this. */
registerPalettes({
    layer: { WC: "#2a78d6", AC: "#6250d6", BC: "#eda100", SB: "#8c6d3f", SG: "#1baf7a" },
});

export const LAYER_ROWS: { title: string; subtitle: string; segments: ChainageSegment[] }[] = [
    {
        title: "Wearing course",
        subtitle: "WC · 30 mm",
        segments: [
            { id: "wc1", start: 0, end: 900, color: { palette: "layer", key: "WC" }, label: "WC10", sublabel: "30 mm", ariaLabel: "Wearing course WC10, CH 0 to 900" },
            { id: "wc2", start: 900, end: 1150, color: { palette: "layer", key: "WC" }, fill: "hatched", label: "Gap", ariaLabel: "Wearing course gap, CH 900 to 1150" },
            { id: "wc3", start: 1150, end: 2400, color: { palette: "layer", key: "WC" }, fill: "empty", label: "Not commenced", ariaLabel: "Wearing course not commenced, CH 1150 to 2400" },
        ],
    },
    {
        title: "Asphalt base",
        subtitle: "AC · 2 × 50 mm",
        segments: [
            { id: "ac1", start: 0, end: 1400, color: { palette: "layer", key: "AC" }, label: "AC14", sublabel: "100 mm", ariaLabel: "Asphalt AC14, CH 0 to 1400" },
            { id: "ac2", start: 1400, end: 1420, color: { palette: "layer", key: "AC" }, ariaLabel: "Asphalt patch, CH 1400 to 1420" },
            { id: "ac3", start: 1420, end: 2400, color: { palette: "layer", key: "AC" }, fill: "dashed", label: "Level error", ariaLabel: "Asphalt level error, CH 1420 to 2400" },
        ],
    },
    {
        title: "Base course",
        subtitle: "BC · 200 mm",
        segments: [{ id: "bc1", start: 0, end: 2400, color: { palette: "layer", key: "BC" }, label: "DGB20", sublabel: "200 mm", ariaLabel: "Base course DGB20, CH 0 to 2400" }],
    },
    {
        title: "Unknown layer",
        subtitle: "Key not in palette",
        segments: [{ id: "x1", start: 300, end: 2000, color: { palette: "layer", key: "ZZ" }, label: "Neutral fallback", ariaLabel: "Unknown layer, CH 300 to 2000" }],
    },
];

export const CONFORMANCE: ChainageSegment[] = [
    { id: "c1", start: 0, end: 600, color: { status: "good" }, label: "Pass", ariaLabel: "Lot 101 pass, CH 0 to 600", tooltip: "Lot 101 · 12 tests · all pass" },
    { id: "c2", start: 600, end: 900, color: { status: "warning" }, label: "Marginal", ariaLabel: "Lot 102 marginal, CH 600 to 900", tooltip: "Lot 102 · 1 test within tolerance" },
    { id: "c3", start: 900, end: 1150, color: { status: "critical" }, label: "Fail", ariaLabel: "Lot 103 fail, CH 900 to 1150", tooltip: "Lot 103 · compaction failed" },
    { id: "c4", start: 1150, end: 1500, color: { tone: "neutral" }, fill: "hatched", label: "No tests", ariaLabel: "No tests, CH 1150 to 1500" },
    { id: "c5", start: 1500, end: 2400, color: { status: "serious" }, fill: "dashed", label: "Disputed", ariaLabel: "Lot 104 disputed, CH 1500 to 2400" },
];

export const BOUNDARIES = [600, 900, 1150, 1500];
export const TICKS = [0, 400, 800, 1200, 1600, 2000, 2400];
export const LABEL_WIDTH = 150;
export const ch = (n: number): string => `CH ${n}`;
