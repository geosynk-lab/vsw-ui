import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { Avatar, Chip, Dialog, FloatingPanel, IconButton, ListBox, MenuButton, PickerSelect, Section } from "../../src/lib";
import { expectNoAxeViolations, renderUi } from "./render";

describe("Section", () => {
    it("a collapsible section is marked as a group and toggles its body", async () => {
        const user = userEvent.setup();
        const { container } = renderUi(
            <Section title="Review" defaultOpen>
                <p>Status</p>
            </Section>
        );
        expect(container.querySelector(".vsui-section")?.classList.contains("vsui-section-collapsible")).toBe(true);
        const header = screen.getByRole("button", { name: "Review" });
        await user.click(header);
        expect(header.getAttribute("aria-expanded")).toBe("false");
    });
});

describe("Section disabled", () => {
    it("does not toggle, stays collapsed, keeps the action live and shows the hint", async () => {
        const user = userEvent.setup();
        const onToggle = vi.fn();
        const onAction = vi.fn();
        renderUi(
            <Section title="Leaders" open disabled disabledHint="Turn on with the eye to edit" onToggle={onToggle} action={<IconButton icon="show" label="Turn on" onClick={onAction} />}>
                <p>Body</p>
            </Section>
        );
        const header = screen.getByRole("button", { name: "Leaders" });
        expect(header.getAttribute("aria-disabled")).toBe("true");
        expect(header.getAttribute("aria-expanded")).toBe("false");
        await user.click(header);
        expect(onToggle).not.toHaveBeenCalled();
        expect(header.getAttribute("aria-expanded")).toBe("false");
        await user.click(screen.getByRole("button", { name: "Turn on" }));
        expect(onAction).toHaveBeenCalledTimes(1);
        await user.hover(header);
        expect((await screen.findByRole("tooltip")).textContent).toBe("Turn on with the eye to edit");
    });
});

describe("Chip sm", () => {
    it("renders a compact chip that stays clickable and disableable", async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        const { rerender } = renderUi(<Chip label="99+" size="sm" onClick={onClick} />);
        const chip = screen.getByRole("button", { name: "99+" });
        expect(chip.classList.contains("vsui-chip-sm")).toBe(true);
        await user.click(chip);
        expect(onClick).toHaveBeenCalledTimes(1);
        rerender(<Chip label="99+" size="sm" onClick={onClick} disabled />);
        expect(screen.getByText("99+").closest(".MuiChip-root")?.classList.contains("Mui-disabled")).toBe(true);
    });
});

describe("FloatingPanel", () => {
    it("takes a role, a free position, a layer, a ref and event handlers", () => {
        const ref = React.createRef<HTMLDivElement>();
        const onKeyDown = vi.fn();
        renderUi(
            <FloatingPanel ref={ref} role="toolbar" label="Selection" position={{ top: 40, left: 80 }} layer="topbar" onKeyDown={onKeyDown}>
                x
            </FloatingPanel>
        );
        const panel = screen.getByRole("toolbar", { name: "Selection" });
        expect(ref.current).toBe(panel);
        expect(panel.getAttribute("data-placement")).toBe("free");
        expect(panel.getAttribute("data-layer")).toBe("topbar");
        expect(panel.style.top).toBe("40px");
        panel.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
        expect(onKeyDown).toHaveBeenCalled();
    });
});

describe("Avatar", () => {
    it("label overrides the name; interactive={false} is not a Tab stop", () => {
        renderUi(<Avatar name="Kim Lee" label="Assigned to Kim Lee" interactive={false} />);
        const avatar = screen.getByRole("img", { name: "Assigned to Kim Lee" });
        expect(avatar.textContent).toBe("KL");
        expect(avatar.hasAttribute("tabindex")).toBe(false);
    });
});

describe("PickerSelect and ListBox", () => {
    it("PickerSelect without a visible label is named by aria-label, and so are its search box and list", async () => {
        const user = userEvent.setup();
        renderUi(
            <PickerSelect
                aria-label="Font"
                searchable
                value=""
                onChange={() => undefined}
                options={[
                    { value: "arial", label: "Arial" },
                    { value: "serif", label: "Serif" },
                ]}
            />
        );
        await user.click(screen.getByRole("button", { name: "Font" }));
        expect(await screen.findByRole("combobox", { name: "Search font" })).toBeTruthy();
        expect(screen.getByRole("listbox", { name: "Font" })).toBeTruthy();
    });

    it("ListBox shows a loading state and an empty slot", async () => {
        const { rerender } = renderUi(<ListBox label="Symbols" options={[]} value="" onChange={() => undefined} loading />);
        expect(screen.getByText("Loading symbols…")).toBeTruthy();
        rerender(<ListBox label="Symbols" options={[]} value="" onChange={() => undefined} empty={<p>No symbols yet</p>} />);
        expect(screen.getByText("No symbols yet")).toBeTruthy();
        await expectNoAxeViolations();
    });
});

describe("MenuButton confirm", () => {
    it("asks at the trigger before running a confirmed item", async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        renderUi(<MenuButton items={[{ label: "Delete", danger: true, onClick, confirm: { title: "Delete this mark-up?" } }]} />);
        const trigger = screen.getByRole("button", { name: "More actions" });
        await user.click(trigger);
        await user.click(screen.getByRole("menuitem", { name: "Delete" }));
        const dialog = await screen.findByRole("alertdialog", { name: "Delete this mark-up?" });
        expect(onClick).not.toHaveBeenCalled();
        await user.click(screen.getByRole("button", { name: "Delete" }));
        expect(onClick).toHaveBeenCalledTimes(1);
        await waitFor(() => expect(dialog.isConnected).toBe(false));
    });
});

describe("Dialog", () => {
    it("shows the title row and close button by default", async () => {
        const user = userEvent.setup();
        const onClose = vi.fn();
        renderUi(
            <Dialog open onClose={onClose} title="Edit lot">
                body
            </Dialog>
        );
        expect(screen.getByRole("dialog", { name: "Edit lot" })).toBeTruthy();
        await user.click(screen.getByRole("button", { name: "Close" }));
        expect(onClose).toHaveBeenCalled();
    });

    it("headerless drops the title row and close button, keeps content, actions, aria-label and Escape", async () => {
        const user = userEvent.setup();
        const onClose = vi.fn();
        renderUi(
            <Dialog open onClose={onClose} headerless title="Lot summary" actions={<button type="button">Done</button>}>
                body
            </Dialog>
        );
        const dialog = screen.getByRole("dialog", { name: "Lot summary" });
        expect(dialog.getAttribute("aria-label")).toBe("Lot summary");
        expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
        expect(screen.queryByRole("heading")).toBeNull();
        expect(screen.getByText("body")).toBeTruthy();
        expect(screen.getByText("body").closest(".MuiDialogContent-root")?.classList.contains("vsui-dialog-headerless")).toBe(true);
        expect(screen.getByRole("button", { name: "Done" })).toBeTruthy();
        await user.keyboard("{Escape}");
        expect(onClose).toHaveBeenCalled();
    });

    it("a dialog with a header keeps the default content padding", () => {
        renderUi(
            <Dialog open onClose={vi.fn()} title="Edit lot">
                body
            </Dialog>
        );
        expect(screen.getByText("body").closest(".MuiDialogContent-root")?.classList.contains("vsui-dialog-headerless")).toBe(false);
    });
});
