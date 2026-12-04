import { afterEach, describe, expect, it, vi } from "vitest";

import { clearPalettes, dataColorVars, isDataColor, paletteColor, registerPalettes, resolveDataColor } from "../../src/lib";
import { CHART_COLORS, CHART_STATUS, chartContrastText } from "../../src/lib/charts";

describe("data colours (0.15.0)", () => {
    afterEach(() => clearPalettes());

    it("resolves palette entries to a palette variable with the hex as fallback and a contrasting text", () => {
        registerPalettes({ layer: { AC: "#2a78d6", "Base course": "#ffd" } });
        const ac = resolveDataColor({ palette: "layer", key: "AC" }, false);
        expect(ac.fill).toBe("#2a78d6");
        expect(ac.cssFill).toBe("var(--vsuiPalette-layer-AC, #2a78d6)");
        expect(ac.text).toBe(chartContrastText("#2a78d6"));
        const base = resolveDataColor({ palette: "layer", key: "Base course" }, false);
        expect(base.fill).toBe("#ffffdd");
        expect(base.cssFill).toBe("var(--vsuiPalette-layer-Base_20_course, #ffffdd)");
        expect(base.text).toBe("#000000");
        expect(base.cssText).toBe("var(--vsuiPalette-layer-Base_20_course-text, #000000)");
        expect(paletteColor("layer", "AC")).toBe("#2a78d6");
    });

    it("takes an explicit text colour per entry and escapes names so they never collide", () => {
        registerPalettes({ "a-b": { c: { fill: "#ffd54f", text: "#123" } }, a: { "b-c": "#ffd54f" } });
        const one = resolveDataColor({ palette: "a-b", key: "c" }, false);
        const two = resolveDataColor({ palette: "a", key: "b-c" }, false);
        expect(one.text).toBe("#112233");
        expect(one.cssText).toBe("var(--vsuiPalette-a_2d_b-c-text, #112233)");
        expect(one.cssFill).not.toBe(two.cssFill);
        expect(two.cssFill).toBe("var(--vsuiPalette-a-b_2d_c, #ffd54f)");
    });

    it("ignores non-object input without throwing", () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
        expect(() => registerPalettes(null as unknown as Record<string, Record<string, string>>)).not.toThrow();
        expect(() => registerPalettes({ layer: "nope" as unknown as Record<string, string>, ok: { A: "#000" } })).not.toThrow();
        expect(paletteColor("ok", "A")).toBe("#000000");
        expect(warn).toHaveBeenCalledTimes(2);
        warn.mockRestore();
    });

    it("pairs theme colours with the host foreground variable", () => {
        expect(resolveDataColor({ theme: "emphasizedButtonBackground" }, false).cssText).toContain("--emphasizedButtonForeground");
        expect(resolveDataColor({ theme: "alertRedBackground" }, false).cssText).toContain("--alertRedForeground");
    });

    it("falls back to neutral for unknown palettes, keys and non-hex entries, and never throws", () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
        registerPalettes({ layer: { bad: "red" } });
        expect(warn).toHaveBeenCalled();
        const neutral = resolveDataColor({ tone: "neutral" }, false);
        expect(resolveDataColor({ palette: "layer", key: "bad" }, false)).toEqual(neutral);
        expect(resolveDataColor({ palette: "nope", key: "x" }, false)).toEqual(neutral);
        expect(resolveDataColor({ series: 9 as 0 }, false)).toEqual(neutral);
        expect(resolveDataColor({ status: "nope" as "good" }, true)).toEqual(resolveDataColor({ tone: "neutral" }, true));
        warn.mockRestore();
    });

    it("resolves tones, chart statuses, series slots and theme colours per mode", () => {
        expect(resolveDataColor({ status: "critical" }, false).fill).toBe(CHART_STATUS.critical);
        expect(resolveDataColor({ series: 2 }, false).fill).toBe(CHART_COLORS.light[2]);
        expect(resolveDataColor({ series: 2 }, true).fill).toBe(CHART_COLORS.dark[2]);
        const error = resolveDataColor({ tone: "error" }, false);
        expect(error.cssFill).toContain("--alertRedBackground");
        expect(error.fill).toBe("#b22222");
        expect(resolveDataColor({ tone: "error" }, true).fill).toBe("#ff7b7b");
        expect(resolveDataColor({ theme: "primaryAccent" }, false).cssFill).toBe("var(--primaryAccent, #007ac2)");
        expect(dataColorVars({ status: "good" }, false)["--vsui-data-fill"]).toBe(CHART_STATUS.good);
    });

    it("tells data colours from theme colour names and strings", () => {
        expect(isDataColor({ tone: "info" })).toBe(true);
        expect(isDataColor({ palette: "a", key: "b" })).toBe(true);
        expect(isDataColor("primaryAccent")).toBe(false);
        expect(isDataColor({ palette: "a" })).toBe(false);
        expect(isDataColor(null)).toBe(false);
    });
});
