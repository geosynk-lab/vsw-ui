import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DropIndicator, ListRow } from "../../src/lib";
import { ColorField, ColorSwatchBar } from "../../src/lib/color";
import { renderUi } from "./render";

type WithEyeDropper = { EyeDropper?: unknown };
const win = window as unknown as WithEyeDropper;
const PICK = "Pick a colour from the screen";

afterEach(() => {
    delete win.EyeDropper;
});

function mockEyeDropper(open: () => Promise<{ sRGBHex: string }>): void {
    win.EyeDropper = class {
        open = open;
    };
}

describe("ColorSwatchBar size xs", () => {
    it.each(["circle", "square"] as const)("applies the xs class to the %s bar", variant => {
        const { container } = renderUi(<ColorSwatchBar value="#eb6834ff" onChange={() => undefined} size="xs" variant={variant} />);
        const bar = container.querySelector(".vsui-color-bar");
        expect(bar?.classList.contains("vsui-color-bar-xs")).toBe(true);
        expect(bar?.classList.contains("vsui-color-bar-sm")).toBe(false);
    });

    it("keeps xs with trigger=swatch and leaves md without a size class", () => {
        const { container, rerender } = renderUi(<ColorSwatchBar value="#3a7d8c99" onChange={() => undefined} size="xs" trigger="swatch" />);
        expect(container.querySelector(".vsui-color-bar-xs .vsui-color-plus")).not.toBeNull();
        rerender(<ColorSwatchBar value="#3a7d8c99" onChange={() => undefined} />);
        expect(container.querySelector(".vsui-color-bar-xs, .vsui-color-bar-sm")).toBeNull();
    });
});

describe("Eyedropper", () => {
    it("is hidden without window.EyeDropper", async () => {
        const user = userEvent.setup();
        renderUi(<ColorSwatchBar value="#eb6834ff" onChange={() => undefined} />);
        await user.click(screen.getByRole("button", { name: /Custom colour and opacity/ }));
        await screen.findByText("Palette");
        expect(screen.queryByRole("button", { name: PICK })).toBeNull();
    });

    it("is hidden when eyeDropper is false", async () => {
        const user = userEvent.setup();
        mockEyeDropper(() => Promise.resolve({ sRGBHex: "#112233" }));
        renderUi(<ColorSwatchBar value="#eb6834ff" onChange={() => undefined} eyeDropper={false} />);
        await user.click(screen.getByRole("button", { name: /Custom colour and opacity/ }));
        await screen.findByText("Palette");
        expect(screen.queryByRole("button", { name: PICK })).toBeNull();
    });

    it("applies the picked colour with the current alpha (ColorSwatchBar)", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        mockEyeDropper(() => Promise.resolve({ sRGBHex: "#112233" }));
        renderUi(<ColorSwatchBar value="#eb683480" onChange={onChange} />);
        await user.click(screen.getByRole("button", { name: /Custom colour and opacity/ }));
        await user.click(await screen.findByRole("button", { name: PICK }));
        await waitFor(() => expect(onChange).toHaveBeenCalledWith("#11223380"));
    });

    it("applies the picked colour with the current alpha (ColorField)", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        mockEyeDropper(() => Promise.resolve({ sRGBHex: "#112233" }));
        renderUi(<ColorField value="#eb683440" onChange={onChange} />);
        await user.click(screen.getByRole("button", { name: /Pick colour, current/ }));
        await user.click(await screen.findByRole("button", { name: PICK }));
        await waitFor(() => expect(onChange).toHaveBeenCalledWith("#11223340"));
    });

    it("stays silent when the user cancels (AbortError)", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        const open = vi.fn(() => Promise.reject(new DOMException("cancelled", "AbortError")));
        mockEyeDropper(open);
        renderUi(<ColorSwatchBar value="#eb6834ff" onChange={onChange} />);
        await user.click(screen.getByRole("button", { name: /Custom colour and opacity/ }));
        await user.click(await screen.findByRole("button", { name: PICK }));
        await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
        await Promise.resolve();
        expect(onChange).not.toHaveBeenCalled();
    });
});

describe("DropIndicator", () => {
    it.each(["before", "after"] as const)("renders the %s line, decorative and edge-placed", placement => {
        const { container } = renderUi(
            <div style={{ position: "relative" }}>
                <ListRow title="Area A" />
                <DropIndicator placement={placement} inset={3} className="x" />
            </div>
        );
        const line = container.querySelector(".vsui-drop-indicator") as HTMLElement;
        expect(line.classList.contains(`vsui-drop-${placement}`)).toBe(true);
        expect(line.classList.contains("x")).toBe(true);
        expect(line.getAttribute("aria-hidden")).toBe("true");
        expect(line.style.getPropertyValue("--vsui-drop-inset")).toBe("3");
    });
});
