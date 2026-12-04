import { renderHook, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import { Legend, resolveColorToRgba, resolveCssValue } from "../../src/lib";
import { BarHistogram, ChartCard, dataColorAccessor, nivoColor } from "../../src/lib/charts";
import type { HistogramBin } from "../../src/lib/charts";
import { useEasedNumber } from "../../src/lib/components/feedback/useEasedNumber";

const BINS: HistogramBin[] = [
    { label: "-10", segments: [{ value: 6, color: { status: "good" }, label: "Pass" }, { value: 2, color: { status: "critical" }, label: "Fail" }] },
    { label: "0", segments: [{ value: 4, color: { status: "good" }, label: "Pass" }] },
    { label: "10", segments: [] },
];

describe("BarHistogram (0.16.0)", () => {
    it("draws stacked bars scaled to the largest bin, as one image with a summary (axe clean)", async () => {
        const { container } = renderUi(
            <BarHistogram bins={BINS} height={100} ariaLabel="Deviation, mm" legend={[{ label: "Pass", color: { status: "good" }, variant: "swatch" }]} />
        );
        const img = screen.getByRole("img", { name: "Deviation, mm" });
        const summary = document.getElementById(img.getAttribute("aria-describedby") ?? "");
        expect(summary?.textContent).toBe("-10: 8 (Pass 6, Fail 2); 0: 4 (Pass 4); 10: 0");
        const bars = container.querySelectorAll<HTMLElement>(".vsui-histogram-bar");
        expect(getComputedStyle(bars[0]).height).toBe("100%");
        expect(getComputedStyle(bars[1]).height).toBe("50%");
        const segs = bars[0].querySelectorAll<HTMLElement>(".vsui-histogram-seg");
        expect(segs).toHaveLength(2);
        // Top to bottom: the last segment is drawn first.
        expect(segs[0].style.getPropertyValue("--vsui-data-fill")).toBe("#d03b3b");
        expect(segs[1].style.flexGrow).toBe("6");
        expect(container.querySelector(".vsui-legend")).toBeTruthy();
        await expectNoAxeViolations();
    });

    it("with per-bin tooltips each bar is a focusable image in a named group (axe clean)", async () => {
        renderUi(<BarHistogram bins={BINS.map(b => ({ ...b, tooltip: `${b.label} mm` }))} ariaLabel="Deviation" />);
        expect(screen.getByRole("group", { name: "Deviation" })).toBeTruthy();
        const bar = screen.getByRole("img", { name: "-10: 8 (Pass 6, Fail 2)" });
        expect(bar.tabIndex).toBe(0);
        // An empty bin is still named but takes no focus (nothing drawn to ring).
        expect(screen.getByRole("img", { name: "10: 0" }).hasAttribute("tabindex")).toBe(false);
        await expectNoAxeViolations();
    });
});

describe("ChartCard options (0.16.0)", () => {
    it("legend takes DataColors, a single item with showSingleLegend, and center alignment", () => {
        const { container } = renderUi(
            <ChartCard title="Pass rate" legend={[{ label: "Pass rate", color: { series: 0 } }]} showSingleLegend legendAlign="center">
                <div />
            </ChartCard>
        );
        const legend = screen.getByRole("list", { name: "Legend" });
        expect(getComputedStyle(legend).justifyContent).toBe("center");
        expect(container.querySelector<HTMLElement>(".vsui-legend-key")?.style.getPropertyValue("--vsui-key")).toBe("#2a78d6");
    });

    it("hides a single legend by default, as before", () => {
        renderUi(
            <ChartCard title="One" legend={[{ label: "A", color: "#123456" }]}>
                <div />
            </ChartCard>
        );
        expect(screen.queryByRole("list", { name: "Legend" })).toBeNull();
    });

    it("header full puts the title above plot and aside; plot keeps it in the plot column", () => {
        const aside = <span>Key figures</span>;
        const { container, unmount } = renderUi(
            <ChartCard title="Full" header="full" aside={aside}>
                <div />
            </ChartCard>
        );
        const card = container.querySelector<HTMLElement>(".vsui-chart-card");
        expect(card?.dataset.header).toBe("full");
        const title = screen.getByRole("heading", { name: "Full" });
        expect(title.closest(".vsui-chart-card > *")?.contains(screen.getByText("Key figures"))).toBe(false);
        unmount();
        renderUi(
            <ChartCard title="Plot" aside={aside}>
                <div />
            </ChartCard>
        );
        const asideEl = screen.getByText("Key figures").closest(".vsui-chart-aside") as HTMLElement;
        const row = asideEl.parentElement as HTMLElement;
        expect(row.contains(screen.getByRole("heading", { name: "Plot" }))).toBe(true);
    });
});

describe("nivoColor / dataColorAccessor (0.16.0)", () => {
    it("returns the fill hex for a DataColor and reads datum colours", () => {
        expect(nivoColor({ status: "good" }, false)).toBe("#0ca30c");
        expect(nivoColor({ series: 0 }, true)).toBe("#3987e5");
        const byDatum = dataColorAccessor(false);
        expect(byDatum({ color: { status: "critical" } })).toBe("#d03b3b");
        expect(byDatum({ data: { color: { series: 1 } } })).toBe("#eb6834");
        expect(byDatum({})).toBe("#595959");
        const byKey = dataColorAccessor<{ id: string }>(false, d => (d.id === "Fail" ? { status: "critical" } : undefined));
        expect(byKey({ id: "Fail" })).toBe("#d03b3b");
    });
});

describe("resolveColorToRgba (0.16.0)", () => {
    afterEach(() => {
        document.documentElement.style.removeProperty("--vsuiTestA");
        document.documentElement.style.removeProperty("--vsuiTestB");
    });

    it("resolves hex, rgb() and nested var() fallbacks; the document's variables win", () => {
        expect(resolveColorToRgba("#ff0000")).toBe("rgba(255, 0, 0, 1)");
        expect(resolveColorToRgba("#0f08", 0.5)).toBe("rgba(0, 255, 0, 0.267)");
        expect(resolveColorToRgba("rgb(10 20 30 / 50%)")).toBe("rgba(10, 20, 30, 0.5)");
        expect(resolveColorToRgba("var(--vsuiTestA, var(--vsuiTestB, #0000ff))", 0.25)).toBe("rgba(0, 0, 255, 0.25)");
        document.documentElement.style.setProperty("--vsuiTestB", "#00ff00");
        expect(resolveColorToRgba("var(--vsuiTestA, var(--vsuiTestB, #0000ff))")).toBe("rgba(0, 255, 0, 1)");
        document.documentElement.style.setProperty("--vsuiTestA", "var(--vsuiTestB)");
        expect(resolveCssValue("var(--vsuiTestA, red)")).toBe("#00ff00");
    });

    it("never throws: an unknown value is transparent", () => {
        expect(resolveColorToRgba("var(--vsuiNope)")).toBe("rgba(0, 0, 0, 0)");
        expect(resolveColorToRgba("not a colour")).toBe("rgba(0, 0, 0, 0)");
        expect(resolveColorToRgba(undefined as unknown as string)).toBe("rgba(0, 0, 0, 0)");
    });

    it("parses color(srgb …), the computed form of color-mix()", () => {
        expect(resolveColorToRgba("color(srgb 1 0.5 0)")).toBe("rgba(255, 128, 0, 1)");
        expect(resolveColorToRgba("color(srgb 0 0 100% / 0.5)", 0.5)).toBe("rgba(0, 0, 255, 0.25)");
    });

    it("resolves a color-mix() token (COLOR.border.separator form) by painting it on a canvas", () => {
        const painted = { style: "#000000" };
        const ctx = {
            get fillStyle() {
                return painted.style;
            },
            set fillStyle(v: string) {
                // A browser canvas accepts color-mix() and keeps the sentinel for junk.
                if (v.startsWith("#") || v.startsWith("color-mix(")) painted.style = v;
            },
            clearRect: (): void => undefined,
            fillRect: (): void => undefined,
            getImageData: () => ({ data: new Uint8ClampedArray([33, 33, 33, 46]) }),
        };
        const spy = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(ctx as unknown as CanvasRenderingContext2D);
        expect(resolveColorToRgba("color-mix(in srgb, var(--vsuiNope, #212121) 18%, transparent)")).toBe("rgba(33, 33, 33, 0.18)");
        spy.mockRestore();
    });
});

describe("Legend ariaLabel / columns / grow (0.16.0)", () => {
    it("names the legend, lays out columns, and grows items (axe clean)", async () => {
        const items = [
            { label: "Pass", color: { status: "good" as const } },
            { label: "Fail", color: { status: "critical" as const } },
        ];
        const { container } = renderUi(
            <>
                <Legend items={items} ariaLabel="Conformance legend" columns={2} />
                <Legend items={items} grow />
            </>
        );
        const grid = screen.getByRole("group", { name: "Conformance legend" });
        expect(getComputedStyle(grid).display).toBe("grid");
        expect(getComputedStyle(grid).gridTemplateColumns).toBe("repeat(2, minmax(0, 1fr))");
        const grown = container.querySelectorAll(".vsui-legend-grow");
        expect(grown).toHaveLength(2);
        await expectNoAxeViolations();
    });
});

describe("useEasedNumber (0.16.0)", () => {
    it("jumps without easing when the unit changes (percent to count)", () => {
        const { result, rerender } = renderHook(({ v, unit }: { v: number; unit: string }) => useEasedNumber(v, true, unit), { initialProps: { v: 50, unit: "percent" } });
        expect(result.current).toBe(50);
        rerender({ v: 1, unit: "count" });
        expect(result.current).toBe(1);
    });
});
