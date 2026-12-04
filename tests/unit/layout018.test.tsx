import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import { DockPanel } from "../../src/lib";
import { ChartCard } from "../../src/lib/charts";
import { asideLength } from "../../src/lib/charts/chartCardLayout";

/** Every CSS rule emotion inserted, as text (jsdom does not apply @media to getComputedStyle). */
function cssText(): string {
    return Array.from(document.querySelectorAll("style"))
        .map(s => s.textContent ?? "")
        .join("\n")
        .replace(/\s+/g, "");
}

/** The rule text for the emotion class on an element, inside or outside media queries. */
function rulesFor(el: Element): string {
    const cls = Array.from(el.classList).find(c => c.startsWith("css-"));
    expect(cls).toBeTruthy();
    return cssText()
        .split("}")
        .filter(chunk => chunk.includes(`.${cls}`))
        .join("}");
}

describe("DockPanel headerPadding + headerMinHeight (0.18.0)", () => {
    it("maps per-breakpoint SPACE steps to the header's side padding and sets its least height (axe clean)", async () => {
        renderUi(
            <DockPanel
                label="Charts"
                height={300}
                headerPadding={{ xs: "sm", sm: "md", md: "lg" }}
                headerMinHeight={48}
                header={<span>Lot 12</span>}
                onMinimisedChange={vi.fn()}
                onClose={vi.fn()}
                actionSize="md"
            >
                <span>Body</span>
            </DockPanel>
        );
        const header = screen.getByRole("region", { name: "Charts" }).querySelector(".vsui-dock-header") as HTMLElement;
        expect(getComputedStyle(header).minHeight).toBe("48px");
        const rules = rulesFor(header);
        expect(rules).toMatch(/@media\(min-width:0px\)\{[^}]*padding-left:8px/);
        expect(rules).toMatch(/@media\(min-width:600px\)\{[^}]*padding-left:12px/);
        expect(rules).toMatch(/@media\(min-width:900px\)\{[^}]*padding-right:16px/);
        await expectNoAxeViolations();
    });

    it("a single step on the centred grid header", () => {
        renderUi(
            <DockPanel label="Charts" height={300} headerPadding="sm" headerCenter={<span>Page 1</span>}>
                <span>Body</span>
            </DockPanel>
        );
        const header = screen.getByRole("region", { name: "Charts" }).querySelector(".vsui-dock-header") as HTMLElement;
        expect(header.dataset.layout).toBe("grid");
        expect(getComputedStyle(header).paddingLeft).toBe("8px");
        expect(getComputedStyle(header).minHeight).toBe("40px");
    });

    it("keeps the 0.17 defaults: the panel gutter and a 40px header, also with actionSize md", () => {
        renderUi(
            <DockPanel label="Charts" height={300} header={<span>Lot 12</span>} onClose={vi.fn()} actionSize="md">
                <span>Body</span>
            </DockPanel>
        );
        const header = screen.getByRole("region", { name: "Charts" }).querySelector(".vsui-dock-header") as HTMLElement;
        expect(getComputedStyle(header).paddingLeft).toBe("16px");
        expect(getComputedStyle(header).minHeight).toBe("40px");
    });
});

describe("ChartCard footerSpan, asideWidth / asideMaxWidth, asideScroll (0.18.0)", () => {
    it('footerSpan="plot" puts the footer under the plot column, beside the aside (axe clean)', async () => {
        const { container } = renderUi(
            <ChartCard title="Deviation" header="full" aside={<span>Key figures</span>} footer={<span>Slider</span>} footerSpan="plot">
                <span>plot</span>
            </ChartCard>
        );
        const card = container.querySelector<HTMLElement>(".vsui-chart-card");
        expect(card?.dataset.footerSpan).toBe("plot");
        const footer = container.querySelector<HTMLElement>(".vsui-chart-footer") as HTMLElement;
        const column = footer.parentElement as HTMLElement;
        expect(column.className).toContain("vsui-chart-plot-column");
        expect(column.querySelector(".vsui-chart-plot")).toBeTruthy();
        expect(column.nextElementSibling?.className).toContain("vsui-chart-aside");
        await expectNoAxeViolations();
    });

    it("footerSpan defaults to card (under plot and aside) and is ignored without an aside", () => {
        const { container, unmount } = renderUi(
            <ChartCard title="Deviation" aside={<span>Key figures</span>} footer={<span>Source</span>}>
                <span>plot</span>
            </ChartCard>
        );
        const footer = container.querySelector<HTMLElement>(".vsui-chart-footer") as HTMLElement;
        expect(footer.parentElement?.className).toContain("vsui-chart-card");
        expect(footer.previousElementSibling?.querySelector(".vsui-chart-aside")).toBeTruthy();
        unmount();
        const again = renderUi(
            <ChartCard title="Deviation" footer={<span>Source</span>} footerSpan="plot">
                <span>plot</span>
            </ChartCard>
        );
        const lone = again.container.querySelector<HTMLElement>(".vsui-chart-footer") as HTMLElement;
        expect(lone.parentElement?.className).toContain("vsui-chart-card");
    });

    it("asideWidth and asideMaxWidth take CSS lengths and per-breakpoint values", () => {
        const { container } = renderUi(
            <ChartCard title="Deviation" aside={<span>Key figures</span>} asideWidth={{ md: 280, lg: 320 }} asideMaxWidth="30%">
                <span>plot</span>
            </ChartCard>
        );
        const aside = container.querySelector<HTMLElement>(".vsui-chart-aside") as HTMLElement;
        expect(getComputedStyle(aside).maxWidth).toBe("30%");
        const rules = rulesFor(aside);
        expect(rules).toMatch(/@media\(min-width:0px\)\{[^}]*width:240px/);
        expect(rules).toMatch(/@media\(min-width:900px\)\{[^}]*width:280px/);
        expect(rules).toMatch(/@media\(min-width:1200px\)\{[^}]*width:320px/);
    });

    it("a string width beside the plot, full width when stacked", () => {
        const { container } = renderUi(
            <ChartCard title="Deviation" aside={<span>Key figures</span>} asideWidth="20%" asideStackBelow="md">
                <span>plot</span>
            </ChartCard>
        );
        const rules = rulesFor(container.querySelector(".vsui-chart-aside") as HTMLElement);
        expect(rules).toMatch(/@media\(min-width:0px\)\{[^}]*width:100%/);
        expect(rules).toMatch(/@media\(min-width:900px\)\{[^}]*width:20%/);
    });

    it("asideLength resolves the value in force at the stack breakpoint", () => {
        expect(asideLength(undefined, 240)).toBe(240);
        expect(asideLength("20%", 240)).toBe("20%");
        expect(asideLength({ sm: 200, lg: 320 }, 240, "md")).toEqual({ xs: "100%", md: 200, lg: 320 });
        expect(asideLength({ lg: 320 }, 240)).toEqual({ xs: 240, lg: 320 });
    });

    it("asideScroll wraps the aside in a named ScrollArea that adds no height beside the plot (axe clean)", async () => {
        const { container } = renderUi(
            <ChartCard title="Deviation" aside={<span>Long list</span>} asideScroll asideLabel="Lot breakdown">
                <span>plot</span>
            </ChartCard>
        );
        const aside = container.querySelector<HTMLElement>(".vsui-chart-aside") as HTMLElement;
        expect(aside.dataset.scroll).toBe("true");
        expect(getComputedStyle(aside).position).toBe("relative");
        const area = screen.getByRole("region", { name: "Lot breakdown" });
        expect(area.className).toContain("vsui-scroll-area");
        expect(area.tabIndex).toBe(0);
        expect(getComputedStyle(area).maxHeight).toBe("100%");
        expect(getComputedStyle(area.parentElement as HTMLElement).position).toBe("absolute");
        await expectNoAxeViolations();
    });

    it("asideScroll flows again when stacked; the default label names the chart", () => {
        renderUi(
            <ChartCard title="Deviation" aside={<span>Long list</span>} asideScroll asideStackBelow="md">
                <span>plot</span>
            </ChartCard>
        );
        const area = screen.getByRole("region", { name: "Deviation details" });
        const rules = rulesFor(area.parentElement as HTMLElement);
        expect(rules).toMatch(/@media\(min-width:0px\)\{[^}]*position:static/);
        expect(rules).toMatch(/@media\(min-width:900px\)\{[^}]*position:absolute/);
    });

    it("without asideScroll the aside holds its content directly, as in 0.17", () => {
        const { container } = renderUi(
            <ChartCard title="Deviation" aside={<span>Key figures</span>}>
                <span>plot</span>
            </ChartCard>
        );
        const aside = container.querySelector<HTMLElement>(".vsui-chart-aside") as HTMLElement;
        expect(aside.dataset.scroll).toBeUndefined();
        expect(container.querySelector(".vsui-scroll-area")).toBeNull();
        expect(getComputedStyle(aside).width).toBe("240px");
        expect(getComputedStyle(aside).maxWidth).toBe("40%");
    });
});
