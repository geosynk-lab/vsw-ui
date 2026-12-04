import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import { ChainageRow, DockPanel, Slider, StatCard, StatGrid, StatusBadge } from "../../src/lib";
import { BarHistogram, ChartCard } from "../../src/lib/charts";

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
    const all = cssText();
    return all
        .split("}")
        .filter(chunk => chunk.includes(`.${cls}`))
        .join("}");
}

describe("DockPanel (0.17.0)", () => {
    it("static sits in the flow without drawer zIndex; responsive height and offset; centred grid header (axe clean)", async () => {
        renderUi(
            <DockPanel
                label="Charts"
                position="static"
                height={{ xs: "75vh", md: 420 }}
                offset={{ left: { xs: 0, md: 360 } }}
                header={<span>Lot 12</span>}
                headerCenter={<span>Page 1 of 3</span>}
                headerEnd={<span>Fail 3</span>}
                actions={<button type="button">Export</button>}
                onMinimisedChange={vi.fn()}
                onClose={vi.fn()}
                actionSize="md"
                minimiseLabel="Minimise charts"
                closeLabel="Close charts"
                bodyOverflow="hidden"
            >
                <span>Chart body</span>
            </DockPanel>
        );
        const region = screen.getByRole("region", { name: "Charts" });
        expect(getComputedStyle(region).position).toBe("static");
        expect(region.dataset.position).toBe("static");
        expect(getComputedStyle(region).zIndex).not.toBe("1200");
        const rules = rulesFor(region);
        expect(rules).toContain("height:75vh");
        expect(rules).toMatch(/@media\(min-width:900px\)\{[^}]*height:420px/);
        // static ignores offset: no left / right at all.
        expect(rules).not.toContain("left:");
        const header = region.querySelector<HTMLElement>(".vsui-dock-header");
        expect(header?.dataset.layout).toBe("grid");
        // The right column grows rather than clip; below sm the header is a flex row.
        expect(getComputedStyle(header as HTMLElement).gridTemplateColumns).toBe("minmax(0, 1fr) auto minmax(min-content, 1fr)");
        expect(rulesFor(header as HTMLElement)).toMatch(/@media\(min-width:0px\)\{[^}]*display:flex/);
        expect(rulesFor(header as HTMLElement)).toMatch(/@media\(min-width:600px\)\{[^}]*display:grid/);
        expect(rulesFor(header?.querySelector(".vsui-dock-header-start") as HTMLElement)).toContain("overflow:clip");
        expect(header?.querySelector(".vsui-dock-header-center")?.textContent).toBe("Page 1 of 3");
        const end = header?.querySelector(".vsui-dock-header-end");
        expect(end?.textContent).toContain("Fail 3");
        expect(end?.textContent).toContain("Export");
        const minimise = screen.getByRole("button", { name: "Minimise charts" });
        expect(minimise.className).not.toContain("sizeSmall");
        expect(screen.getByRole("button", { name: "Close charts" })).toBeTruthy();
        expect(getComputedStyle(region.querySelector(".vsui-dock-body") as HTMLElement).overflow).toBe("hidden");
        await expectNoAxeViolations();
    });

    it("fixed keeps the 0.16 defaults; a responsive offset reaches left; the flex header without headerCenter", () => {
        renderUi(
            <DockPanel label="Charts" height={320} offset={{ left: { xs: 0, md: 360 }, right: 16 }} header={<span>Lot 12</span>}>
                <span>Body</span>
            </DockPanel>
        );
        const region = screen.getByRole("region", { name: "Charts" });
        expect(getComputedStyle(region).position).toBe("fixed");
        expect(getComputedStyle(region).height).toBe("320px");
        expect(getComputedStyle(region).right).toBe("16px");
        expect(rulesFor(region)).toMatch(/@media\(min-width:900px\)\{[^}]*left:360px/);
        expect(region.querySelector<HTMLElement>(".vsui-dock-header")?.dataset.layout).toBeUndefined();
        // Nothing on the right: no empty end group.
        expect(region.querySelector(".vsui-dock-header-end")).toBeNull();
        expect(getComputedStyle(region.querySelector(".vsui-dock-body") as HTMLElement).overflow).toBe("auto");
    });

    it("unmountWhenMinimised drops the children but keeps the controlled body; stable name, aria-expanded", async () => {
        function Demo(): React.ReactElement {
            const [min, setMin] = React.useState(false);
            return (
                <DockPanel label="Charts" height={300} minimised={min} onMinimisedChange={setMin} unmountWhenMinimised minimiseLabel="Minimise charts">
                    <span>Chart body</span>
                </DockPanel>
            );
        }
        renderUi(<Demo />);
        const toggle = screen.getByRole("button", { name: "Minimise charts" });
        const body = document.getElementById(toggle.getAttribute("aria-controls") ?? "");
        expect(body?.textContent).toBe("Chart body");
        await userEvent.click(toggle);
        expect(screen.queryByText("Chart body")).toBeNull();
        expect(body?.isConnected && body.hasAttribute("hidden")).toBe(true);
        expect(screen.getByRole("button", { name: "Minimise charts" }).getAttribute("aria-expanded")).toBe("false");
        await userEvent.click(screen.getByRole("button", { name: "Minimise charts" }));
        expect(screen.getByText("Chart body")).toBeTruthy();
    });
});

describe("Slider hideLabel (0.17.0)", () => {
    it("header: the hidden label leaves the value row, so the value stays right", () => {
        const { container } = renderUi(<Slider label="Opacity" value={40} onChange={vi.fn()} min={0} max={100} hideLabel format={n => `${n}%`} />);
        const row = container.querySelector<HTMLElement>(".vsui-slider-header");
        expect(row?.children).toHaveLength(1);
        expect(row?.textContent).toBe("40%");
        expect(getComputedStyle(row as HTMLElement).justifyContent).toBe("flex-end");
        expect(row?.querySelector(".vsui-field-label")).toBeNull();
        expect(container.querySelector(".vsui-field-label.vsui-visually-hidden")).toBeTruthy();
        expect(screen.getByRole("slider", { name: "Opacity" })).toBeTruthy();
    });

    it("inline: the row holds only track and value, so the track starts at the edge (axe clean)", async () => {
        const { container } = renderUi(<Slider label="Opacity" value={40} onChange={vi.fn()} min={0} max={100} valueDisplay="inline" labelWidth={80} hideLabel format={n => `${n}%`} />);
        const row = container.querySelector<HTMLElement>(".vsui-slider-inline");
        expect(row?.children).toHaveLength(2);
        expect(row?.querySelector(".vsui-field-label")).toBeNull();
        expect(row?.querySelector(".vsui-slider-inline-value")?.textContent).toBe("40%");
        expect(screen.getByRole("slider", { name: "Opacity" })).toBeTruthy();
        await expectNoAxeViolations();
    });

    it("hides the label visually but keeps it as the thumb's name; with none only the slider shows (axe clean)", async () => {
        const { container } = renderUi(<Slider label="Chainage window" value={[400, 1600] as [number, number]} onChange={vi.fn()} min={0} max={2400} valueDisplay="none" hideLabel />);
        const label = container.querySelector(".vsui-field-label");
        expect(label?.className).toContain("vsui-visually-hidden");
        expect(screen.getAllByRole("slider", { name: "Chainage window" })).toHaveLength(2);
        await expectNoAxeViolations();
    });

    it("without hideLabel the label is drawn as before", () => {
        const { container } = renderUi(<Slider label="Width" value={4} onChange={vi.fn()} min={0} max={10} valueDisplay="none" />);
        expect(container.querySelector(".vsui-field-label")?.className).not.toContain("vsui-visually-hidden");
    });
});

describe("StatGrid gap (0.17.0)", () => {
    it("maps xs / md to SPACE steps and keeps the theme gap by default", () => {
        const { container } = renderUi(
            <>
                <StatGrid gap="xs">
                    <StatCard label="A" value="1" />
                </StatGrid>
                <StatGrid gap="md">
                    <StatCard label="B" value="2" />
                </StatGrid>
                <StatGrid>
                    <StatCard label="C" value="3" />
                </StatGrid>
            </>
        );
        const [xs, md, plain] = Array.from(container.querySelectorAll<HTMLElement>(".vsui-stat-grid"));
        expect(getComputedStyle(xs).gap).toBe("4px");
        expect(getComputedStyle(md).gap).toBe("12px");
        expect(getComputedStyle(plain).gap).toBe("8px");
    });
});

describe("BarHistogram minBarFraction (0.17.0)", () => {
    const bins = [
        { label: "a", segments: [{ value: 1, color: { status: "good" as const } }] },
        { label: "b", segments: [{ value: 500, color: { status: "good" as const } }] },
        { label: "c", segments: [{ value: 0, color: { status: "good" as const } }] },
    ];
    const heights = (container: HTMLElement): string[] =>
        Array.from(container.querySelectorAll<HTMLElement>(".vsui-histogram-bar")).map(b => getComputedStyle(b).height);

    it("raises small non-empty bins to the fraction, leaves empty ones flat and the summary real", () => {
        const { container } = renderUi(<BarHistogram bins={bins} ariaLabel="Deviation" minBarFraction={0.06} />);
        expect(heights(container)).toEqual(["6%", "100%", "0%"]);
        expect(container.querySelector(".vsui-visually-hidden")?.textContent).toContain("a: 1");
    });

    it("defaults to the true proportion and clamps out-of-range values", () => {
        const { container, unmount } = renderUi(<BarHistogram bins={bins} ariaLabel="Deviation" />);
        expect(heights(container)[0]).toBe("0.2%");
        unmount();
        const again = renderUi(<BarHistogram bins={bins} ariaLabel="Deviation" minBarFraction={5} />);
        expect(heights(again.container)).toEqual(["100%", "100%", "0%"]);
    });
});

describe("ChainageRow titleAlign center (0.17.0)", () => {
    it("centres a group title between two dashed rules in the track column (axe clean)", async () => {
        const { container } = renderUi(
            <ChainageRow title="Northbound" variant="group" titleAlign="center" labelWidth={120}>
                <span>row</span>
            </ChainageRow>
        );
        const row = container.querySelector<HTMLElement>(".vsui-chainage-row");
        expect(row?.dataset.titleAlign).toBe("center");
        expect(row?.querySelector(".vsui-chainage-row-label")?.textContent).toBe("");
        const title = row?.querySelector<HTMLElement>(".vsui-chainage-row-track-title");
        expect(getComputedStyle(title as HTMLElement).justifyContent).toBe("center");
        const kids = Array.from(title?.children ?? []);
        expect(kids).toHaveLength(3);
        expect(kids[0].className).toContain("vsui-chainage-row-rule");
        expect(kids[1].textContent).toBe("Northbound");
        expect(kids[2].className).toContain("vsui-chainage-row-rule");
        expect(screen.getByRole("group", { name: "Northbound" })).toBeTruthy();
        await expectNoAxeViolations();
    });
});

describe("ChartCard asideStackBelow + footer (0.17.0)", () => {
    it("stacks the aside below the breakpoint and puts the footer under plot and aside", () => {
        const { container } = renderUi(
            <ChartCard title="Deviation" header="full" aside={<span>Key figures</span>} asideStackBelow="md" footer={<span>Source: survey</span>}>
                <span>plot</span>
            </ChartCard>
        );
        const card = container.querySelector<HTMLElement>(".vsui-chart-card");
        expect(card?.dataset.asideStack).toBe("md");
        const aside = container.querySelector<HTMLElement>(".vsui-chart-aside");
        const row = aside?.parentElement as HTMLElement;
        expect(getComputedStyle(row).flexDirection).toBe("column");
        expect(rulesFor(row)).toMatch(/@media\(min-width:900px\)\{[^}]*flex-direction:row/);
        // Full width when stacked, its own width beside the plot (MUI writes both as min-width media rules).
        expect(rulesFor(aside as HTMLElement)).toMatch(/@media\(min-width:0px\)\{[^}]*width:100%/);
        expect(rulesFor(aside as HTMLElement)).toMatch(/@media\(min-width:900px\)\{[^}]*width:240px/);
        const footer = container.querySelector<HTMLElement>(".vsui-chart-footer");
        expect(footer?.textContent).toBe("Source: survey");
        expect(footer?.previousElementSibling).toBe(row);
    });

    it("without asideStackBelow the aside stays beside the plot as in 0.16", () => {
        const { container } = renderUi(
            <ChartCard title="Deviation" header="full" aside={<span>Key figures</span>}>
                <span>plot</span>
            </ChartCard>
        );
        const aside = container.querySelector<HTMLElement>(".vsui-chart-aside");
        expect(getComputedStyle(aside?.parentElement as HTMLElement).flexDirection).toBe("row");
        expect(getComputedStyle(aside as HTMLElement).width).toBe("240px");
        expect(container.querySelector(".vsui-chart-footer")).toBeNull();
    });
});

describe("StatusBadge size xs (0.17.0)", () => {
    it("adds the xs class, read-only and as a button (axe clean)", async () => {
        renderUi(
            <>
                <StatusBadge label="DGB" size="xs" />
                <StatusBadge label="Fail" value="2" size="xs" tone="error" onClick={vi.fn()} ariaLabel="Fail 2, show failed lots" />
            </>
        );
        expect(screen.getByText("DGB").className).toContain("vsui-size-xs");
        const button = screen.getByRole("button", { name: "Fail 2, show failed lots" });
        expect(button.className).toContain("vsui-size-xs");
        expect(getComputedStyle(screen.getByText("DGB")).height).toBe("14px");
        // WCAG 2.5.8: the clickable xs badge has a 24 x 24px hit area around it.
        expect(cssText()).toMatch(/\.MuiButtonBase-root\.vsui-status-badge\.vsui-size-xs::before\{[^}]*width:max\(100%,24px\);height:max\(100%,24px\)/);
        expect(getComputedStyle(button).position).toBe("relative");
        await expectNoAxeViolations();
    });
});
