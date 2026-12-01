import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ItemCard, PanelBanner } from "../../src/lib";
import { renderUi } from "./render";

const REF = "ETSA-WEMP-20261201-00001";

/** True when `a` comes before `b` in document order. */
function isBefore(a: Element, b: Element): boolean {
    return Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
}

describe("ItemCard overline", () => {
    it("renders between the status line and the title", () => {
        const { container } = renderUi(<ItemCard status={{ label: "Draft", tone: "info" }} overline={REF} title="Western Main" />);
        const status = container.querySelector(".vsui-card-status")!;
        const overline = container.querySelector(".vsui-card-overline")!;
        const title = container.querySelector(".vsui-card-title")!;
        expect(overline.textContent).toBe(REF);
        expect(isBefore(status, overline)).toBe(true);
        expect(isBefore(overline, title)).toBe(true);
    });

    it("is left out when not set", () => {
        const { container } = renderUi(<ItemCard title="Western Main" />);
        expect(container.querySelector(".vsui-card-overline")).toBeNull();
    });

    it("highlights search matches", () => {
        const { container } = renderUi(<ItemCard overline={REF} title="Western Main" highlight="00001" />);
        expect(container.querySelector(".vsui-card-overline .vsui-mark")?.textContent).toBe("00001");
    });
});

describe("PanelBanner overline", () => {
    it("renders above the title, with or without a back button and actions", () => {
        for (const extra of [{}, { onBack: (): void => undefined, actions: <button type="button">x</button> }]) {
            const { container, unmount } = renderUi(<PanelBanner overline={REF} title="Western Main" {...extra} />);
            const overline = container.querySelector(".vsui-banner-overline")!;
            expect(overline.textContent).toBe(REF);
            expect(isBefore(overline, screen.getByRole("heading", { name: "Western Main" }))).toBe(true);
            expect(container.querySelector(".vsui-banner")?.classList.contains("vsui-banner-tall")).toBe(true);
            unmount();
        }
    });

    it("keeps the plain layout when not set", () => {
        const { container } = renderUi(<PanelBanner title="Western Main" />);
        expect(container.querySelector(".vsui-banner-overline")).toBeNull();
        expect(container.querySelector(".vsui-banner")?.className).not.toMatch(/vsui-banner-(x)?tall/);
    });
});
