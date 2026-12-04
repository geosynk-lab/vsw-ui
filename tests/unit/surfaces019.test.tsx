import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import { Slider, SurfaceCard } from "../../src/lib";

/** The card root and its body (the first child of the row). */
function parts(container: HTMLElement): { card: HTMLElement; row: HTMLElement; body: HTMLElement } {
    const card = container.querySelector<HTMLElement>(".vsui-surface-card") as HTMLElement;
    const row = card.firstElementChild as HTMLElement;
    return { card, row, body: row.firstElementChild as HTMLElement };
}

describe("SurfaceCard padding xs + per axis (0.19.0)", () => {
    it("xs is 4px on every side; the default stays 12px", () => {
        const { container } = renderUi(
            <>
                <SurfaceCard padding="xs">
                    <span>Nav</span>
                </SurfaceCard>
                <SurfaceCard>
                    <span>Default</span>
                </SurfaceCard>
            </>
        );
        const [xs, md] = Array.from(container.querySelectorAll<HTMLElement>(".vsui-surface-card")).map(c => getComputedStyle(c.firstElementChild?.firstElementChild as HTMLElement));
        expect([xs.paddingTop, xs.paddingRight, xs.paddingBottom, xs.paddingLeft]).toEqual(["4px", "4px", "4px", "4px"]);
        expect([md.paddingTop, md.paddingLeft]).toEqual(["12px", "12px"]);
    });

    it("takes one step per axis, a missing axis is md, and actions still tighten the right side (axe clean)", async () => {
        const { container } = renderUi(
            <>
                <SurfaceCard padding={{ x: "sm", y: "xs" }}>
                    <span>Strip</span>
                </SurfaceCard>
                <SurfaceCard padding={{ y: "xs" }} actions={<button type="button">Zoom</button>}>
                    <span>Row</span>
                </SurfaceCard>
            </>
        );
        const [strip, row] = Array.from(container.querySelectorAll<HTMLElement>(".vsui-surface-card")).map(c => getComputedStyle(c.firstElementChild?.firstElementChild as HTMLElement));
        expect([strip.paddingTop, strip.paddingRight, strip.paddingBottom, strip.paddingLeft]).toEqual(["4px", "8px", "4px", "8px"]);
        expect([row.paddingTop, row.paddingLeft, row.paddingRight]).toEqual(["4px", "12px", "4px"]);
        await expectNoAxeViolations();
    });
});

describe("SurfaceCard fill (0.19.0)", () => {
    it("stretches to the parent and makes the body a filling column (axe clean)", async () => {
        const { container } = renderUi(
            <SurfaceCard fill padding="sm">
                <span>Header</span>
                <div role="img" aria-label="Map canvas" />
            </SurfaceCard>
        );
        const { card, row, body } = parts(container);
        const c = getComputedStyle(card);
        expect([c.display, c.flexDirection, c.minHeight, c.minWidth]).toEqual(["flex", "column", "100%", "0"]);
        expect(c.flexGrow).toBe("1");
        expect(getComputedStyle(row).flexGrow).toBe("1");
        expect(getComputedStyle(row).alignItems).toBe("stretch");
        expect([getComputedStyle(body).display, getComputedStyle(body).flexDirection]).toEqual(["flex", "column"]);
        await expectNoAxeViolations();
    });

    it("leaves the default card a block with top-aligned content", () => {
        const { container } = renderUi(
            <SurfaceCard>
                <span>Plain</span>
            </SurfaceCard>
        );
        const { card, row } = parts(container);
        expect(getComputedStyle(card).display).not.toBe("flex");
        expect(getComputedStyle(row).alignItems).toBe("flex-start");
    });
});

describe("SurfaceCard open (inline sheet) and details (0.19.0)", () => {
    it("open unmounts the sheet while closed and mounts it when opened (axe clean)", async () => {
        const sheet = (open: boolean) => (
            <SurfaceCard open={open}>
                <span>Filter criteria</span>
            </SurfaceCard>
        );
        const { rerender } = renderUi(sheet(false));
        expect(screen.queryByText("Filter criteria")).toBeNull();
        rerender(sheet(true));
        expect(screen.getByText("Filter criteria").closest(".MuiCollapse-root")).toBeTruthy();
        rerender(sheet(false));
        await waitFor(() => expect(screen.queryByText("Filter criteria")).toBeNull());
        rerender(sheet(true));
        await expectNoAxeViolations();
    });

    it("without open the card is not wrapped in a transition", () => {
        const { container } = renderUi(
            <SurfaceCard>
                <span>Always</span>
            </SurfaceCard>
        );
        expect(container.querySelector(".MuiCollapse-root")).toBeNull();
    });

    it("details show under a divider while detailsOpen, controlled, and are unmounted while closed (axe clean)", async () => {
        const card = (detailsOpen: boolean) => (
            <SurfaceCard padding="none" selected selectedStyle="outline" clickable detailsOpen={detailsOpen} detailsId="lot-12-details" details={<p>Lot 12 details</p>}>
                <button type="button" aria-expanded={detailsOpen} aria-controls={detailsOpen ? "lot-12-details" : undefined}>
                    Lot 12
                </button>
            </SurfaceCard>
        );
        const { container, rerender } = renderUi(card(false));
        expect(screen.queryByText("Lot 12 details")).toBeNull();
        rerender(card(true));
        const details = screen.getByText("Lot 12 details");
        const region = details.closest(".MuiCollapse-root") as HTMLElement;
        expect(region.id).toBe("lot-12-details");
        expect(region.querySelector("hr")).toBeTruthy();
        expect(region.parentElement).toBe(container.querySelector(".vsui-surface-card"));
        await expectNoAxeViolations();
    });
});

describe("SurfaceCard clip, gap and minWidth (0.19.0)", () => {
    it("clips by default; clip={false} lets a slider's label and halo spill past the padding (axe clean)", async () => {
        const { container } = renderUi(
            <>
                <SurfaceCard>
                    <span>Clipped</span>
                </SurfaceCard>
                <SurfaceCard clip={false} gap="sm">
                    <Slider label="Chainage" value={[1200, 1450]} min={1000} max={2000} onChange={() => undefined} />
                </SurfaceCard>
            </>
        );
        const [clipped, open] = Array.from(container.querySelectorAll<HTMLElement>(".vsui-surface-card"));
        expect(getComputedStyle(clipped).overflow).toBe("hidden");
        expect(open.className).toContain("vsui-no-clip");
        expect(getComputedStyle(open).overflow).toBe("visible");
        await expectNoAxeViolations();
    });

    it("gap makes the body a spaced column; with fill an mt:auto child keeps its auto margin in that column", () => {
        const { container } = renderUi(
            <SurfaceCard fill padding="sm" gap="sm">
                <span>Header</span>
                <span style={{ marginTop: "auto" }}>Footer</span>
            </SurfaceCard>
        );
        const { body } = parts(container);
        const b = getComputedStyle(body);
        expect([b.display, b.flexDirection, b.gap]).toEqual(["flex", "column", "8px"]);
        expect(getComputedStyle(screen.getByText("Footer")).marginTop).toBe("auto");
    });

    it("sets minWidth 0 only with the 0.19 layout options (xs, per axis, fill)", () => {
        const { container } = renderUi(
            <>
                <SurfaceCard>
                    <span>a</span>
                </SurfaceCard>
                <SurfaceCard padding="xs">
                    <span>b</span>
                </SurfaceCard>
                <SurfaceCard padding={{ x: "sm", y: "xs" }}>
                    <span>c</span>
                </SurfaceCard>
                <SurfaceCard fill>
                    <span>d</span>
                </SurfaceCard>
            </>
        );
        const mins = Array.from(container.querySelectorAll<HTMLElement>(".vsui-surface-card")).map(c => getComputedStyle(c).minWidth);
        expect(mins).toEqual(["", "0", "0", "0"]);
    });
});
