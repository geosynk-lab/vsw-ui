import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { LoadingScreen } from "../../src/lib";
import { expectNoAxeViolations, renderUi } from "./render";

const failedSteps = [
    { id: "a", label: "Lots", status: "received" as const },
    { id: "b", label: "Tests", status: "error" as const },
    { id: "c", label: "Layers", status: "waiting" as const },
];

const figureColumn = (container: HTMLElement) => container.querySelector(".vsui-ls-figure")?.parentElement as HTMLElement;
const footer = (container: HTMLElement) => container.querySelector(".vsui-loading-screen > .vsui-form-footer") as HTMLElement | null;

describe("LoadingScreen failure layout (0.25.0)", () => {
    it("puts Retry under the count figure and Exit in the footer row by default (axe clean)", async () => {
        const onRetry = vi.fn();
        const onExit = vi.fn();
        const { container } = renderUi(<LoadingScreen steps={failedSteps} onRetry={onRetry} onExit={onExit} />);
        expect(container.querySelector(".vsui-ls-unit")?.textContent).toBe("/3");
        const retry = screen.getByRole("button", { name: "Retry" });
        const exit = screen.getByRole("button", { name: "Exit" });
        expect(figureColumn(container).contains(retry)).toBe(true);
        expect(figureColumn(container).contains(exit)).toBe(false);
        expect(footer(container)?.contains(exit)).toBe(true);
        // Exit sits outside the card, last in the screen's column, so it lands at the bottom of the host panel.
        expect(container.querySelector(".vsui-ls-card")?.contains(exit)).toBe(false);
        expect(container.querySelector(".vsui-loading-screen")?.lastElementChild).toBe(footer(container));
        await userEvent.click(retry);
        await userEvent.click(exit);
        expect(onRetry).toHaveBeenCalledOnce();
        expect(onExit).toHaveBeenCalledOnce();
        await expectNoAxeViolations();
    });

    it("puts Retry under the percent figure too; Exit stays in the footer", () => {
        const { container } = renderUi(<LoadingScreen steps={failedSteps} failureFigure="percent" onRetry={vi.fn()} onExit={vi.fn()} />);
        expect(container.querySelector(".vsui-ls-unit")?.textContent).toBe("%");
        const retry = screen.getByRole("button", { name: "Retry" });
        expect(figureColumn(container).contains(retry)).toBe(true);
        expect(footer(container)?.contains(screen.getByRole("button", { name: "Exit" }))).toBe(true);
    });

    it("actions placement puts Retry under the text", () => {
        const { container } = renderUi(<LoadingScreen steps={failedSteps} failureFigure="percent" retryPlacement="actions" onRetry={vi.fn()} />);
        expect(figureColumn(container).contains(screen.getByRole("button", { name: "Retry" }))).toBe(false);
    });

    it("explicit heading placement moves Retry only", () => {
        const { container } = renderUi(<LoadingScreen steps={failedSteps} retryPlacement="heading" onRetry={vi.fn()} onExit={vi.fn()} />);
        const retry = screen.getByRole("button", { name: "Retry" });
        expect(retry.closest("div")?.parentElement?.contains(screen.getByRole("heading", { name: "Failed to load" }))).toBe(true);
        expect(footer(container)?.contains(screen.getByRole("button", { name: "Exit" }))).toBe(true);
    });

    it("shows no footer while loading or without onExit", () => {
        const loading = renderUi(<LoadingScreen steps={[{ id: "a", label: "Lots", status: "loading" }]} onRetry={vi.fn()} onExit={vi.fn()} />);
        expect(footer(loading.container)).toBeNull();
        expect(screen.queryByRole("button")).toBeNull();
        loading.unmount();
        const noExit = renderUi(<LoadingScreen steps={failedSteps} onRetry={vi.fn()} />);
        expect(footer(noExit.container)).toBeNull();
    });
});
