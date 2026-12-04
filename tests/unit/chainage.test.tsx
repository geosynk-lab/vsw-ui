import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import { ChainageMarker, ChainageRow, ChainageRuler, ChainageTrack, chainageBox, chainagePct, clearPalettes, registerPalettes } from "../../src/lib";
import type { ChainageSegment } from "../../src/lib";

const SEGMENTS: ChainageSegment[] = [
    { id: "a", start: 0, end: 500, color: { palette: "layer", key: "AC" }, label: "AC14", sublabel: "40 mm", ariaLabel: "AC14, CH 0 to 500" },
    { id: "gap", start: 500, end: 600, fill: "hatched", ariaLabel: "Gap, CH 500 to 600" },
    { id: "b", start: 600, end: 1000, color: { status: "critical" }, fill: "dashed", ariaLabel: "Fail, CH 600 to 1000" },
];

describe("chainage scale", () => {
    it("maps chainage to percent, clamped, and mirrors when reversed", () => {
        expect(chainagePct(250, 0, 1000)).toBe(25);
        expect(chainagePct(250, 0, 1000, true)).toBe(75);
        expect(chainagePct(-5, 0, 1000)).toBe(0);
        expect(chainagePct(5000, 0, 1000)).toBe(100);
        expect(chainagePct(5, 10, 10)).toBe(0);
        expect(chainageBox(600, 1000, { min: 0, max: 1000, reversed: true })).toEqual({ left: 0, width: 40 });
        expect(chainageBox(1000, 600, { min: 0, max: 1000 })).toEqual({ left: 60, width: 40 });
    });
});

describe("ChainageTrack", () => {
    afterEach(() => {
        clearPalettes();
        vi.restoreAllMocks();
    });

    it("positions segments, sets data-fill and the data colour variable, and draws boundaries", () => {
        registerPalettes({ layer: { AC: "#2a78d6" } });
        const { container } = renderUi(<ChainageTrack min={0} max={1000} segments={SEGMENTS} boundaries={[500]} ariaLabel="Layers" />);
        const segs = container.querySelectorAll<HTMLElement>(".vsui-chainage-seg");
        expect(segs).toHaveLength(3);
        expect(segs[0].style.left).toBe("0%");
        expect(segs[0].style.width).toBe("50%");
        expect(segs[0].style.getPropertyValue("--vsui-data-fill")).toBe("var(--vsuiPalette-layer-AC, #2a78d6)");
        expect(segs[1].dataset.fill).toBe("hatched");
        expect(segs[2].dataset.fill).toBe("dashed");
        expect(container.querySelectorAll(".vsui-chainage-gridline")).toHaveLength(1);
        expect(screen.getByRole("group", { name: "Layers" })).toBeTruthy();
        expect(screen.getByRole("img", { name: "AC14, CH 0 to 500" })).toBeTruthy();
    });

    it("mirrors positions when reversed", () => {
        const { container } = renderUi(<ChainageTrack min={0} max={1000} reversed segments={SEGMENTS} ariaLabel="Layers" />);
        const first = container.querySelector<HTMLElement>("[data-id='a']");
        expect(first?.style.left).toBe("50%");
    });

    it("shows labels only when they fit", () => {
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ width: 400 } as DOMRect);
        renderUi(<ChainageTrack min={0} max={1000} segments={SEGMENTS} ariaLabel="Layers" />);
        expect(screen.getByText("AC14")).toBeTruthy();
        expect(screen.getByText("40 mm")).toBeTruthy();
    });

    it("hides labels on a narrow track", () => {
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ width: 40 } as DOMRect);
        renderUi(<ChainageTrack min={0} max={1000} segments={SEGMENTS} ariaLabel="Layers" />);
        expect(screen.queryByText("AC14")).toBeNull();
    });

    it("makes segments buttons with onSegmentClick: click, Enter and Space, with the element", async () => {
        const onClick = vi.fn();
        renderUi(<ChainageTrack min={0} max={1000} segments={SEGMENTS} activeId="b" onSegmentClick={onClick} ariaLabel="Layers" />);
        const btn = screen.getByRole("button", { name: "AC14, CH 0 to 500" });
        await userEvent.click(btn);
        expect(onClick).toHaveBeenCalledWith(SEGMENTS[0], btn);
        btn.focus();
        await userEvent.keyboard("{Enter}");
        await userEvent.keyboard(" ");
        expect(onClick).toHaveBeenCalledTimes(3);
        expect(screen.getByRole("button", { name: "Fail, CH 600 to 1000" }).getAttribute("aria-current")).toBe("true");
        await expectNoAxeViolations();
    });

    it("is one Tab stop; arrows move in screen order (also reversed), Home / End jump", async () => {
        const onClick = vi.fn();
        renderUi(
            <>
                <ChainageTrack min={0} max={1000} reversed segments={SEGMENTS} activeId="b" onSegmentClick={onClick} ariaLabel="Layers" />
                <button type="button">after</button>
            </>
        );
        const [a, gap, b] = ["AC14, CH 0 to 500", "Gap, CH 500 to 600", "Fail, CH 600 to 1000"].map(n => screen.getByRole("button", { name: n }));
        expect([a.tabIndex, gap.tabIndex, b.tabIndex]).toEqual([-1, -1, 0]);
        await userEvent.tab();
        expect(document.activeElement).toBe(b);
        await userEvent.keyboard("{ArrowRight}");
        expect(document.activeElement).toBe(gap);
        await userEvent.keyboard("{End}");
        expect(document.activeElement).toBe(a);
        await userEvent.keyboard("{Home}");
        expect(document.activeElement).toBe(b);
        await userEvent.tab();
        expect(screen.getByRole("button", { name: "after" })).toBe(document.activeElement);
    });

    it("keeps a segment with interactive=false out of the tab order", () => {
        renderUi(<ChainageTrack min={0} max={1000} segments={[{ ...SEGMENTS[0], interactive: false }]} onSegmentClick={vi.fn()} ariaLabel="Layers" />);
        expect(screen.queryByRole("button")).toBeNull();
    });
});

describe("ChainageRow, ChainageRuler, ChainageMarker", () => {
    it("lays a row out with the label width and collapses a group", async () => {
        const onToggle = vi.fn();
        const { container } = renderUi(
            <ChainageRow title="Layers" variant="group" labelWidth={140} onToggle={onToggle}>
                <ChainageRow title="AC14" subtitle="40 mm" variant="subgroup" labelWidth={140}>
                    <ChainageTrack min={0} max={1000} segments={SEGMENTS} ariaLabel="AC14 track" />
                </ChainageRow>
            </ChainageRow>
        );
        const row = container.querySelector<HTMLElement>(".vsui-chainage-row");
        expect(row?.style.getPropertyValue("--vsui-chainage-label-w")).toBe("140px");
        expect(container.querySelector(".vsui-chainage-row-rule")).toBeTruthy();
        const toggle = screen.getByRole("button", { name: /Layers/ });
        expect(toggle.getAttribute("aria-expanded")).toBe("true");
        await userEvent.click(toggle);
        expect(onToggle).toHaveBeenCalledWith(false);
        expect(toggle.getAttribute("aria-expanded")).toBe("false");
    });

    it("draws ruler ticks with formatted labels, pinned at the edges", () => {
        const { container } = renderUi(<ChainageRuler min={0} max={1000} ticks={[0, 500, 1000]} format={n => `CH ${n}`} labelWidth={140} startLabel="Start" endLabel="End" />);
        expect(screen.getByText("CH 500")).toBeTruthy();
        const ticks = container.querySelectorAll<HTMLElement>(".vsui-chainage-tick");
        expect(ticks[0].dataset.edge).toBe("start");
        expect(ticks[2].dataset.edge).toBe("end");
        expect(ticks[1].style.left).toBe("50%");
        expect(screen.getByText("Start")).toBeTruthy();
    });

    it("places a marker in the track area by chainage or by px", async () => {
        const { container } = renderUi(
            <>
                <ChainageMarker variant="cursor" at={250} min={0} max={1000} labelWidth={100} label="CH 250" />
                <ChainageMarker variant="boundary" px={40} badge={{ label: "Lot 12", color: { status: "good" } }} tooltip="Lot 12" />
            </>
        );
        const markers = container.querySelectorAll<HTMLElement>(".vsui-chainage-marker");
        expect(markers[0].style.left).toBe("calc(100px + 0.25 * (100% - 100px))");
        expect(markers[1].style.left).toBe("40px");
        expect(markers[1].dataset.variant).toBe("boundary");
        expect(screen.getByRole("img", { name: "Lot 12" })).toBeTruthy();
        fireEvent.focus(screen.getByRole("img", { name: "Lot 12" }));
        await expectNoAxeViolations();
    });

    it("a track with tooltip-only segments has no axe violations", async () => {
        renderUi(<ChainageTrack min={0} max={1000} segments={[{ ...SEGMENTS[0], tooltip: "AC14 · 40 mm" }, SEGMENTS[1]]} ariaLabel="Layers" />);
        expect(screen.getByRole("img", { name: "AC14, CH 0 to 500" }).tabIndex).toBe(0);
        await expectNoAxeViolations();
    });
});
