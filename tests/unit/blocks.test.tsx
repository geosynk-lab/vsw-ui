import { act, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { Avatar, FloatingPanel, Icon, Popconfirm, StrokePicker, ToastProvider, TruncatedText, initialsOf, registerIcons, useToast } from "../../src/lib";
import type { StrokeValue, ToastApi } from "../../src/lib";
import { expectNoAxeViolations, renderUi } from "./render";

describe("ToastProvider", () => {
    it("shows one toast at a time and the next after the first closes", async () => {
        let api: ToastApi | null = null;
        function Grab(): null {
            api = useToast();
            return null;
        }
        renderUi(
            <ToastProvider>
                <Grab />
            </ToastProvider>
        );
        act(() => {
            api?.show({ message: "Saved", autoHideDuration: null });
            api?.show({ message: "Exported", autoHideDuration: null });
        });
        expect(await screen.findByText("Saved")).toBeTruthy();
        expect(screen.queryByText("Exported")).toBeNull();
        act(() => api?.dismiss());
        expect(await screen.findByText("Exported")).toBeTruthy();
        await waitFor(() => expect(screen.queryByText("Saved")).toBeNull());
    });

    it("places toasts at the provider's position unless a toast sets its own", async () => {
        let api: ToastApi | null = null;
        function Grab(): null {
            api = useToast();
            return null;
        }
        renderUi(
            <ToastProvider position="top-center">
                <Grab />
            </ToastProvider>
        );
        act(() => {
            api?.show({ message: "Saved", autoHideDuration: null });
            api?.show({ message: "Moved", autoHideDuration: null, position: "bottom-left" });
        });
        const saved = (await screen.findByText("Saved")).closest(".vsui-toast");
        expect(saved?.classList.contains("MuiSnackbar-anchorOriginTopCenter")).toBe(true);
        act(() => api?.dismiss());
        const moved = (await screen.findByText("Moved")).closest(".vsui-toast");
        expect(moved?.classList.contains("MuiSnackbar-anchorOriginBottomLeft")).toBe(true);
    });

    it("warns instead of crashing without a provider", () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => undefined);
        function Show(): null {
            useToast().show({ message: "x" });
            return null;
        }
        renderUi(<Show />);
        expect(warn).toHaveBeenCalled();
        warn.mockRestore();
    });
});

describe("Popconfirm", () => {
    it("is an alertdialog; danger starts on Cancel; Confirm runs onConfirm", async () => {
        const user = userEvent.setup();
        const onConfirm = vi.fn();
        function Demo(): React.ReactElement {
            const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
            return (
                <>
                    <button type="button" onClick={e => setAnchor(e.currentTarget)}>
                        Delete all
                    </button>
                    <Popconfirm open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)} onConfirm={onConfirm} title="Delete all 12 mark-ups?" description="This cannot be undone." confirmLabel="Delete" danger />
                </>
            );
        }
        renderUi(<Demo />);
        await user.click(screen.getByRole("button", { name: "Delete all" }));
        const dialog = await screen.findByRole("alertdialog", { name: "Delete all 12 mark-ups?" });
        await waitFor(() => expect(document.activeElement?.textContent).toBe("Cancel"));
        await expectNoAxeViolations(dialog);
        await user.click(screen.getByRole("button", { name: "Delete" }));
        expect(onConfirm).toHaveBeenCalledTimes(1);
    });
});

describe("small blocks", () => {
    it("Avatar: initials, name as accessible name", async () => {
        expect(initialsOf("Davood Kazemi")).toBe("DK");
        expect(initialsOf("k.lee@site.org")).toBe("KL");
        expect(initialsOf("Admin")).toBe("AD");
        renderUi(<Avatar name="Kim Lee" />);
        expect(screen.getByRole("img", { name: "Kim Lee" }).textContent).toBe("KL");
        await expectNoAxeViolations();
    });

    it("TruncatedText: focusable with a tooltip only when cut", () => {
        const width = vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(300);
        const client = vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(100);
        renderUi(<TruncatedText text="6100 - Type A Fill Placement - CH4500" />);
        expect(screen.getByText(/Type A Fill/).getAttribute("tabindex")).toBe("0");
        width.mockRestore();
        client.mockRestore();
    });

    it("FloatingPanel is a named region at its placement", () => {
        renderUi(<FloatingPanel placement="top-right" label="Selection tools">x</FloatingPanel>);
        expect(screen.getByRole("region", { name: "Selection tools" }).getAttribute("data-placement")).toBe("top-right");
    });

    it("registerIcons: an app icon renders by name", () => {
        registerIcons({ tower: <svg data-testid="tower" viewBox="0 0 24 24" /> });
        renderUi(<Icon name={"tower" as never} title="Tower" />);
        expect(screen.getByRole("img", { name: "Tower" }).querySelector("[data-testid='tower']")).toBeTruthy();
    });

    it("StrokePicker: dash and arrow toggles patch the value", async () => {
        const user = userEvent.setup();
        const seen: StrokeValue[] = [];
        function Demo(): React.ReactElement {
            const [v, setV] = React.useState<StrokeValue>({ width: 2, dash: "solid", arrow: "none" });
            return (
                <StrokePicker
                    arrows
                    value={v}
                    onChange={next => {
                        seen.push(next);
                        setV(next);
                    }}
                />
            );
        }
        renderUi(<Demo />);
        await user.click(screen.getByRole("button", { name: "Dashed" }));
        await user.click(screen.getByRole("button", { name: "Arrow at end" }));
        expect(seen.at(-1)).toEqual({ width: 2, dash: "dash", arrow: "end" });
        await expectNoAxeViolations();
    });
});
