import { describe, expect, it } from "vitest";

import { FONT_SIZE, ItemCard, StatusBadge, THEME_COLORS, isThemeColor, themeColorVar } from "../../src/lib";
import { renderUi } from "./render";

describe("theme colours (0.8.0)", () => {
    it("accepts only the listed host token names, never a raw colour", () => {
        expect(THEME_COLORS).toContain("alertGreenBackground");
        expect(isThemeColor("primaryAccent")).toBe(true);
        for (const bad of ["#ff00ff", "rgb(0,0,0)", "red", "primaryaccent", "primaryBackground", "toString", "", null, 3]) expect(isThemeColor(bad)).toBe(false);
        expect(themeColorVar("primaryAccent")).toBe("var(--primaryAccent, #007ac2)");
    });

    it("StatusBadge color replaces the tone class and sets the badge colour variable", () => {
        const { container } = renderUi(<StatusBadge label="Approved" color="alertGreenBackground" tone="error" dot />);
        const badge = container.querySelector(".vsui-status-badge") as HTMLElement;
        expect(badge.className).toContain("vsui-theme-color");
        expect(badge.className).not.toContain("vsui-tone-error");
        expect(badge.style.getPropertyValue("--vsui-badge-color")).toBe("var(--alertGreenBackground, #006e36)");
    });

    it("StatusBadge size sm is the small badge: 11px text, 16px tall", () => {
        const { container } = renderUi(<StatusBadge label="6100-361" size="sm" />);
        const badge = container.querySelector(".vsui-status-badge") as HTMLElement;
        expect(badge.className).toContain("vsui-size-sm");
        const style = getComputedStyle(badge);
        expect(style.fontSize).toBe(FONT_SIZE.micro); // var(--vsui-fs-micro, 11px)
        expect(style.height).toBe("16px");
    });

    it("ItemCard status.color colours the dot and the stripe", () => {
        const { container } = renderUi(<ItemCard title="Western Main" status={{ label: "Approved", color: "primaryAccent" }} statusStripe />);
        const root = container.querySelector(".vsui-item-card") as HTMLElement;
        expect(root.className).toContain("vsui-stripe-theme");
        expect(root.style.getPropertyValue("--vsui-card-stripe")).toBe("var(--primaryAccent, #007ac2)");
        expect((container.querySelector(".vsui-card-status") as HTMLElement).style.getPropertyValue("--vsui-card-status-color")).toBe("var(--primaryAccent, #007ac2)");
    });
});
