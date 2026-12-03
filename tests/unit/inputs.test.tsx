import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { DrawerPanel, FONT_SIZE, Icon, IconButton, NumberField, Select, Slider, ToggleGroup } from "../../src/lib";
import { ColorSwatchBar } from "../../src/lib/color";
import { expectNoAxeViolations, renderUi } from "./render";

describe("NumberField", () => {
    it("nullable: clearing gives null; + from empty gives the minimum", async () => {
        const user = userEvent.setup();
        const seen: (number | null)[] = [];
        function Field(): React.ReactElement {
            const [v, setV] = React.useState<number | null>(5);
            return (
                <NumberField
                    nullable
                    label="Limit"
                    value={v}
                    min={1}
                    onChange={next => {
                        seen.push(next);
                        setV(next);
                    }}
                    placeholder="No limit"
                />
            );
        }
        renderUi(<Field />);
        const input = screen.getByRole("spinbutton");
        await user.clear(input);
        fireEvent.blur(input);
        expect(seen.at(-1)).toBeNull();
        expect((input as HTMLInputElement).placeholder).toBe("No limit");
        await user.click(screen.getByRole("button", { name: "Increase Limit" }));
        expect(seen.at(-1)).toBe(1);
        await expectNoAxeViolations();
    });

    it("precision: rounds, accepts a decimal comma, shows fixed decimals", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        renderUi(<NumberField label="Opacity" value={0.5} onChange={onChange} precision={2} />);
        const input = screen.getByRole("spinbutton");
        expect((input as HTMLInputElement).value).toBe("0.50");
        await user.clear(input);
        await user.type(input, "0,333{Enter}");
        expect(onChange).toHaveBeenLastCalledWith(0.33);
    });
});

describe("ColorSwatchBar", () => {
    it("offers None and names swatches", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        renderUi(<ColorSwatchBar label="Fill" value="#eb6834" onChange={onChange} allowNone colors={[{ name: "Safety orange", value: "#eb6834" }]} />);
        expect(screen.getByRole("button", { name: "Colour Safety orange" }).getAttribute("aria-pressed")).toBe("true");
        await user.click(screen.getByRole("button", { name: "No colour" }));
        expect(onChange).toHaveBeenCalledWith("transparent");
        await expectNoAxeViolations();
    });
});

describe("DrawerPanel", () => {
    it("keeps Tab inside while open (aria-modal holds)", async () => {
        const user = userEvent.setup();
        renderUi(
            <div>
                <button type="button">Outside</button>
                <DrawerPanel open onClose={() => undefined} title="Filters">
                    <IconButton icon="refresh" label="First" />
                    <IconButton icon="filter" label="Last" />
                </DrawerPanel>
            </div>
        );
        const dialog = screen.getByRole("dialog", { name: "Filters" });
        expect(dialog.getAttribute("aria-modal")).toBe("true");
        screen.getByRole("button", { name: "Last" }).focus();
        await user.tab();
        expect(dialog.contains(document.activeElement)).toBe(true);
        await user.tab({ shift: true });
        expect(dialog.contains(document.activeElement)).toBe(true);
    });
});

describe("Select", () => {
    it("names its combobox from the visible label", async () => {
        renderUi(
            <Select<"m" | "ft">
                label="Length unit"
                value="m"
                onChange={() => undefined}
                options={[
                    { value: "m", label: "Metres" },
                    { value: "ft", label: "Feet" },
                ]}
            />
        );
        expect(screen.getByRole("combobox", { name: /Length unit/ })).toBeTruthy();
        await expectNoAxeViolations();
    });

    it("names its combobox from ariaLabel when there is no visible label", async () => {
        const { container } = renderUi(
            <Select<"m" | "ft">
                ariaLabel="Length unit"
                value="m"
                onChange={() => undefined}
                options={[
                    { value: "m", label: "Metres" },
                    { value: "ft", label: "Feet" },
                ]}
            />
        );
        expect(screen.getByRole("combobox", { name: "Length unit" })).toBeTruthy();
        expect(container.querySelector(".vsui-field-label, label")).toBeNull();
        await expectNoAxeViolations();
    });
});

describe("Icon", () => {
    it("exposes title on a MUI-sourced icon and hides it without one", () => {
        const { container } = renderUi(
            <>
                <Icon name="error" title="Save failed" />
                <Icon name="error" />
            </>
        );
        expect(screen.getByRole("img", { name: "Save failed" })).toBeTruthy();
        expect(container.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(1);
    });
});

describe("ToggleGroup size sm", () => {
    it("uses small regular text", () => {
        renderUi(
            <ToggleGroup<"raw" | "delta">
                size="sm"
                label="Mode"
                value="raw"
                onChange={() => undefined}
                options={[
                    { value: "raw", label: "Raw" },
                    { value: "delta", label: "Delta" },
                ]}
            />
        );
        const style = getComputedStyle(screen.getByRole("button", { name: "Raw" }));
        expect(style.fontWeight).toBe("400");
        expect(style.fontSize).toBe(FONT_SIZE.caption); // var(--vsui-fs-caption, 12px)
    });
});

describe("Slider", () => {
    it('valueDisplay="ends": names the thumbs from label and shows from/to under the track in micro text', async () => {
        const { container } = renderUi(
            <Slider label="Chart date range" valueDisplay="ends" value={[10, 90]} onChange={() => undefined} min={0} max={100} format={n => `D${n}`} />
        );
        expect(screen.getAllByRole("slider", { name: "Chart date range" })).toHaveLength(2);
        expect(container.querySelector(".vsui-field-label")).toBeNull();
        const ends = container.querySelectorAll(".vsui-slider-ends .MuiTypography-micro");
        expect(Array.from(ends, e => e.textContent)).toEqual(["D10", "D90"]);
        await expectNoAxeViolations();
    });

    it("keeps the label and value header by default", () => {
        const { container } = renderUi(<Slider label="Opacity" value={40} onChange={() => undefined} min={0} max={100} />);
        expect(screen.getByRole("slider", { name: "Opacity" })).toBeTruthy();
        expect(container.querySelector(".vsui-slider-ends")).toBeNull();
    });
});
