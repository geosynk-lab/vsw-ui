import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import { IconButton, ItemCard, Legend, LoadingScreen, ProgressBar, RichTooltip, Slider, StatusBadge } from "../../src/lib";
import type { LegendItem } from "../../src/lib";

describe("0.15.0 extensions", () => {
    it("StatusBadge takes a DataColor and a fill, and keeps the ThemeColor path", () => {
        const { container } = renderUi(
            <>
                <StatusBadge label="Fail" color={{ status: "critical" }} fill="hatched" />
                <StatusBadge label="Old" color="primaryAccent" />
            </>
        );
        const [data, theme] = Array.from(container.querySelectorAll<HTMLElement>(".vsui-status-badge"));
        expect(data.dataset.fill).toBe("hatched");
        expect(data.style.getPropertyValue("--vsui-badge-color")).toBe("#d03b3b");
        expect(data.style.getPropertyValue("--vsui-badge-on")).toBe("#ffffff");
        expect(theme.style.getPropertyValue("--vsui-badge-color")).toBe("var(--primaryAccent, #007ac2)");
        expect(theme.dataset.fill).toBeUndefined();
    });

    it("Legend: DataColor marks, fills, dashed lines, off state, per-item labels and onToggle", async () => {
        const onToggle = vi.fn();
        const items: LegendItem[] = [
            { id: "pass", label: "Pass", color: { status: "good" }, fill: "solid", variant: "swatch" },
            { id: "target", label: "Target", color: { series: 0 }, line: "dashed", off: true, ariaLabel: "Show target line" },
            { id: "old", label: "Legacy", color: "#123456" },
        ];
        const { container } = renderUi(<Legend items={items} onToggle={onToggle} />);
        const marks = container.querySelectorAll<HTMLElement>(".vsui-legend-mark");
        expect(marks[0].dataset.fill).toBe("solid");
        expect(marks[1].className).toContain("vsui-legend-line");
        expect(marks[1].dataset.line).toBe("dashed");
        expect(marks[2].style.getPropertyValue("--vsui-legend-color")).toBe("#123456");
        const target = screen.getByRole("button", { name: "Show target line" });
        expect(target.getAttribute("aria-pressed")).toBe("false");
        expect(target.className).toContain("vsui-legend-inactive");
        await userEvent.click(target);
        expect(onToggle).toHaveBeenCalledWith(items[1]);
        await expectNoAxeViolations();
    });

    it("Legend item onToggle wins over the Legend's", async () => {
        const own = vi.fn();
        const shared = vi.fn();
        renderUi(<Legend items={[{ label: "A", color: { tone: "info" }, onToggle: own }]} onToggle={shared} />);
        await userEvent.click(screen.getByRole("button", { name: "A" }));
        expect(own).toHaveBeenCalled();
        expect(shared).not.toHaveBeenCalled();
    });

    it("ProgressBar segments draw a stacked bar with readable parts", () => {
        const { container } = renderUi(
            <ProgressBar label="Lots" segments={[{ value: 60, color: { status: "good" }, label: "Pass" }, { value: 15, color: { status: "critical" }, label: "Fail" }]} />
        );
        const parts = container.querySelectorAll<HTMLElement>(".vsui-progress-part");
        expect(parts).toHaveLength(2);
        expect(parts[0].style.width).toBe("60%");
        const bar = screen.getByRole("progressbar");
        expect(bar.getAttribute("aria-valuenow")).toBe("75");
        expect(bar.getAttribute("aria-valuetext")).toBe("75%, Pass 60%, Fail 15%");
    });

    it("ProgressBar segments take counts, normalised to their sum or to total", () => {
        const { container, unmount } = renderUi(<ProgressBar label="Lots" segments={[{ count: 3, color: { status: "good" }, label: "Pass" }, { count: 1, color: { status: "critical" }, label: "Fail" }]} />);
        const parts = container.querySelectorAll<HTMLElement>(".vsui-progress-part");
        expect(parts[0].style.width).toBe("75%");
        expect(parts[1].style.width).toBe("25%");
        expect(screen.getByRole("progressbar").getAttribute("aria-valuetext")).toBe("100%, Pass 3, Fail 1");
        unmount();
        const again = renderUi(<ProgressBar label="Lots" total={8} segments={[{ count: 2, color: { status: "good" } }]} />);
        expect(again.container.querySelector<HTMLElement>(".vsui-progress-part")?.style.width).toBe("25%");
    });

    it("Legend item with a tooltip and no click is a named, focusable group (axe clean)", async () => {
        renderUi(<Legend items={[{ label: "IRI", color: { series: 0 }, tooltip: "Roughness index" }]} />);
        const item = screen.getByRole("group", { name: "IRI" });
        expect(item.tabIndex).toBe(0);
        await expectNoAxeViolations();
    });

    it("ProgressBar value / tone still works", () => {
        renderUi(<ProgressBar value={40} label="Upload" />);
        expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("40");
    });

    it("IconButton expanded sets aria-expanded only", () => {
        renderUi(<IconButton icon="expand" label="Collapse dock" expanded />);
        const btn = screen.getByRole("button", { name: "Collapse dock" });
        expect(btn.getAttribute("aria-expanded")).toBe("true");
        expect(btn.getAttribute("aria-haspopup")).toBeNull();
        expect(btn.className).not.toContain("vsui-open");
    });

    it("Slider: reversed maps values back, aria-valuetext uses format or valueText, ariaLabel names the thumb in header mode", () => {
        const onChange = vi.fn();
        renderUi(<Slider label="Chainage" ariaLabel="Chainage window" value={200} onChange={onChange} min={0} max={1000} reversed format={n => `CH ${n}`} />);
        const input = screen.getByRole("slider", { name: "Chainage window" });
        expect(input.getAttribute("aria-valuetext")).toBe("CH 200");
        expect(input.getAttribute("aria-valuenow")).toBe("200");
        expect([input.getAttribute("aria-valuemin"), input.getAttribute("aria-valuemax")]).toEqual(["0", "1000"]);
        fireEvent.change(input, { target: { value: 700 } });
        expect(onChange).toHaveBeenCalledWith(300);
        expect(screen.getByText("Chainage")).toBeTruthy();
    });

    it("Slider valueText overrides format for screen readers", () => {
        renderUi(<Slider label="Width" value={10} onChange={vi.fn()} min={0} max={20} valueText={n => `${n} metres`} />);
        expect(screen.getByRole("slider").getAttribute("aria-valuetext")).toBe("10 metres");
    });

    it("ItemCard onClick receives the event (modifier keys) and body is always visible outside the expandable part", async () => {
        const onClick = vi.fn();
        renderUi(
            <ItemCard title="Lot 12" onClick={onClick} body={<span>Grid</span>} />
        );
        expect(screen.getByText("Grid")).toBeTruthy();
        const hit = screen.getByRole("button", { name: /Lot 12/ });
        expect(hit.getAttribute("aria-expanded")).toBeNull();
        fireEvent.click(hit, { ctrlKey: true });
        expect(onClick.mock.calls[0][0].ctrlKey).toBe(true);
        expect(hit.contains(screen.getByText("Grid"))).toBe(false);
    });

    it("ItemCard body does not count as expanded", async () => {
        renderUi(
            <ItemCard title="Lot 13" body={<span>Grid</span>}>
                <span>Details</span>
            </ItemCard>
        );
        const hit = screen.getByRole("button", { name: /Lot 13/ });
        expect(hit.getAttribute("aria-expanded")).toBe("false");
        expect(screen.queryByText("Details")).toBeNull();
        await userEvent.click(hit);
        expect(hit.getAttribute("aria-expanded")).toBe("true");
    });

    it("LoadingScreen segments colour the revealed strip segments; progress drives the figure", () => {
        const steps = [
            { id: "a", label: "Lots", status: "received" as const },
            { id: "b", label: "Tests", status: "received" as const },
        ];
        const { container } = renderUi(
            <LoadingScreen steps={steps} progress={85} segments={[{ color: { status: "good" } }, { color: { status: "critical" }, fill: "hatched" }, {}, {}]} />
        );
        expect(container.querySelectorAll(".vsui-ls-seg")).toHaveLength(4);
        const data = container.querySelectorAll<HTMLElement>(".vsui-ls-seg-data");
        expect(data).toHaveLength(3);
        expect(data[1].dataset.fill).toBe("hatched");
        expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("85");
        expect(screen.getByText("85")).toBeTruthy();
    });

    it("LoadingScreen folds more than 40 segments into 40, by the most common colour of each run", () => {
        const many = Array.from({ length: 120 }, (_v, i) => ({ color: { status: (i % 3 === 0 ? "critical" : "good") as "critical" | "good" } }));
        const { container } = renderUi(<LoadingScreen steps={[{ id: "a", label: "Lots", status: "received" }]} segments={many} />);
        const drawn = container.querySelectorAll<HTMLElement>(".vsui-ls-seg");
        expect(drawn).toHaveLength(40);
        expect(drawn[0].style.getPropertyValue("--vsui-data-fill")).toBe("#0ca30c");
    });

    it("LoadingScreen without segments or progress keeps 40 neutral segments and the step share", () => {
        const { container } = renderUi(<LoadingScreen steps={[{ id: "a", label: "Lots", status: "received" }, { id: "b", label: "Tests", status: "loading" }]} />);
        expect(container.querySelectorAll(".vsui-ls-seg")).toHaveLength(40);
        expect(container.querySelectorAll(".vsui-ls-seg-data")).toHaveLength(0);
        expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("50");
    });

    it("RichTooltip shows a light card with title and content on focus", async () => {
        renderUi(
            <RichTooltip title="Layer AC14" content="40 mm asphalt">
                <button type="button">AC14</button>
            </RichTooltip>
        );
        await userEvent.hover(screen.getByRole("button", { name: "AC14" }));
        expect(await screen.findByText("40 mm asphalt")).toBeTruthy();
        expect(document.querySelector(".vsui-rich-tooltip")).toBeTruthy();
    });
});

void React;

describe("IconButton tooltip (0.15.0)", () => {
    it("keeps label as the name and shows longer tooltip text as a description, at the given placement", async () => {
        const { default: userEventLib } = await import("@testing-library/user-event");
        renderUi(<IconButton icon="zoomTo" label="Zoom to" tooltip="Zoom to the selected lots on the map" tooltipPlacement="right" />);
        const btn = screen.getByRole("button", { name: "Zoom to" });
        await userEventLib.hover(btn);
        const tip = await screen.findByRole("tooltip");
        expect(tip.textContent).toContain("Zoom to the selected lots on the map");
        expect(tip.getAttribute("data-popper-placement") ?? tip.className).toContain("right");
        expect(btn.getAttribute("aria-describedby")).toBeTruthy();
    });

    it("tooltip false still hides it, and the default shows the label with the shortcut", async () => {
        const { default: userEventLib } = await import("@testing-library/user-event");
        renderUi(
            <>
                <IconButton icon="undo" label="Undo" shortcut="Ctrl+Z" />
                <IconButton icon="redo" label="Redo" tooltip={false} />
            </>
        );
        await userEventLib.hover(screen.getByRole("button", { name: "Redo" }));
        expect(screen.queryByRole("tooltip")).toBeNull();
        await userEventLib.hover(screen.getByRole("button", { name: "Undo" }));
        expect((await screen.findByRole("tooltip")).textContent).toContain("Undo (Ctrl+Z)");
    });
});

describe("DataTable rowHeader and cellColor (0.15.0)", () => {
    it("renders row header cells as th scope=row and fills coloured cells", async () => {
        const { DataTable } = await import("../../src/lib");
        type Row = { lot: string; rate: number };
        const { container } = renderUi(
            <DataTable<Row>
                label="Pass rate"
                rows={[{ lot: "Lot 1", rate: 95 }, { lot: "Lot 2", rate: 40 }]}
                rowKey={r => r.lot}
                columns={[
                    { key: "lot", header: "Lot", rowHeader: true },
                    { key: "rate", header: "Rate", align: "right", cellColor: r => (r.rate >= 90 ? { status: "good" } : r.rate < 50 ? { status: "critical" } : undefined) },
                ]}
            />
        );
        expect(screen.getByRole("rowheader", { name: "Lot 1" }).getAttribute("scope")).toBe("row");
        const cells = container.querySelectorAll<HTMLElement>(".vsui-data-cell");
        expect(cells).toHaveLength(2);
        expect(cells[0].dataset.fill).toBe("solid");
        expect(cells[0].style.getPropertyValue("--vsui-data-fill")).toBe("#0ca30c");
        expect(cells[1].style.getPropertyValue("--vsui-data-text")).toBe("#ffffff");
        await expectNoAxeViolations();
    });
});
