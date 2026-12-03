import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { IconButton, ListBox, PickerSelect, ToolGroupButton, ToolRail, ToolRailSeparator } from "../../src/lib";
import type { ListBoxOption } from "../../src/lib";
import { expectNoAxeViolations, renderUi } from "./render";

describe("ToolRail", () => {
    it("is one Tab stop; arrows, Home and End move between tools (Fragments are unwrapped)", async () => {
        const user = userEvent.setup();
        renderUi(
            <>
                <button type="button">Before</button>
                <ToolRail label="Drawing tools">
                    <>
                        <IconButton icon="line" label="Line" />
                        <IconButton icon="polygon" label="Area" selected />
                    </>
                    <ToolRailSeparator />
                    <IconButton icon="undo" label="Undo" />
                </ToolRail>
            </>
        );
        const rail = screen.getByRole("toolbar", { name: "Drawing tools" });
        const tabbable = Array.from(rail.querySelectorAll("button")).filter(b => b.tabIndex === 0);
        expect(tabbable.map(b => b.getAttribute("aria-label"))).toEqual(["Area"]);

        await user.click(screen.getByRole("button", { name: "Before" }));
        await user.tab();
        expect(document.activeElement?.getAttribute("aria-label")).toBe("Area");
        await user.keyboard("{ArrowRight}");
        expect(document.activeElement?.getAttribute("aria-label")).toBe("Undo");
        await user.keyboard("{ArrowRight}");
        expect(document.activeElement?.getAttribute("aria-label")).toBe("Line");
        await user.keyboard("{End}");
        expect(document.activeElement?.getAttribute("aria-label")).toBe("Undo");
        await expectNoAxeViolations();
    });
});

type Sym = "pin" | "line" | "cloud" | "text";
const OPTIONS: ListBoxOption<Sym>[] = [
    { value: "pin", label: "Pin", group: "Points" },
    { value: "text", label: "Text", group: "Points", disabled: true },
    { value: "line", label: "Line", group: "Lines" },
    { value: "cloud", label: "Cloud", group: "Areas", description: "Revision cloud" },
];

describe("ListBox", () => {
    it("moves with arrows (skipping disabled), picks with Enter, and jumps by type-ahead", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        renderUi(<ListBox label="Symbols" options={OPTIONS} value="pin" onChange={onChange} />);
        const list = screen.getByRole("listbox", { name: "Symbols" });
        list.focus();
        const active = (): string | undefined => document.getElementById(list.getAttribute("aria-activedescendant") ?? "")?.textContent ?? undefined;
        expect(active()).toBe("Pin");
        await user.keyboard("{ArrowDown}");
        expect(active()).toBe("Line");
        await user.keyboard("c");
        expect(active()).toContain("Cloud");
        await user.keyboard("{Enter}");
        expect(onChange).toHaveBeenCalledWith("cloud");
        expect(screen.getAllByRole("group").map(g => document.getElementById(g.getAttribute("aria-labelledby") ?? "")?.textContent)).toEqual(["Points", "Lines", "Areas"]);
        await expectNoAxeViolations();
    });
});

describe("PickerSelect", () => {
    it("filters with the search box and picks with ArrowDown + Enter (combobox)", async () => {
        const user = userEvent.setup();
        function Picker(): React.ReactElement {
            const [v, setV] = React.useState<Sym | "">("");
            return <PickerSelect label="Symbol" options={OPTIONS} value={v} onChange={setV} searchable />;
        }
        renderUi(<Picker />);
        const trigger = screen.getByRole("button", { name: /Symbol/ });
        expect(trigger.getAttribute("aria-haspopup")).toBe("listbox");
        await user.click(trigger);
        const box = await screen.findByRole("combobox");
        expect(document.activeElement).toBe(box);
        await user.keyboard("cl");
        await waitFor(() => expect(screen.getAllByRole("option").map(o => o.textContent)).toEqual(["CloudRevision cloud"]));
        await user.keyboard("{ArrowDown}{Enter}");
        await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
        expect(trigger.textContent).toContain("Cloud");
    });
});

describe("IconButton menuMark", () => {
    it("adds the menu-mark class, and a corner ToolGroupButton uses it", () => {
        renderUi(
            <>
                <IconButton icon="line" label="Plain" />
                <IconButton icon="line" label="Picker" menuMark />
                <ToolGroupButton label="Lines" caret="corner" value={null} onSelect={() => undefined} items={[{ id: "a", label: "A", icon: "line" }, { id: "b", label: "B", icon: "polygon" }]} />
                <ToolGroupButton label="Split" value={null} onSelect={() => undefined} items={[{ id: "a", label: "A", icon: "line" }, { id: "b", label: "B", icon: "polygon" }]} />
            </>
        );
        expect(screen.getByRole("button", { name: "Plain" }).classList.contains("vsui-icon-button--menu-mark")).toBe(false);
        expect(screen.getByRole("button", { name: "Picker" }).classList.contains("vsui-icon-button--menu-mark")).toBe(true);
        const [corner, split] = screen.getAllByRole("button", { name: "A" });
        expect(corner?.classList.contains("vsui-icon-button--menu-mark")).toBe(true);
        expect(split?.classList.contains("vsui-icon-button--menu-mark")).toBe(false);
    });
});
