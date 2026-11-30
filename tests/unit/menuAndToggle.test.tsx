import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { MenuButton, ToggleGroup } from "../../src/lib";
import { expectNoAxeViolations, renderUi } from "./render";

describe("MenuButton", () => {
    it("runs the item action after the menu has closed and focus is back on the trigger", async () => {
        const user = userEvent.setup();
        let focusAtRun: Element | null = null;
        let menuOpenAtRun = true;
        const onClick = vi.fn(() => {
            focusAtRun = document.activeElement;
            menuOpenAtRun = screen.queryByRole("menu") !== null;
        });
        renderUi(<MenuButton items={[{ label: "Rename", onClick }]} />);
        const trigger = screen.getByRole("button", { name: "More actions" });
        await user.click(trigger);
        await user.click(screen.getByRole("menuitem", { name: "Rename" }));
        await waitFor(() => expect(onClick).toHaveBeenCalledTimes(1));
        expect(focusAtRun).toBe(trigger);
        expect(menuOpenAtRun).toBe(false);
    });

    it("renders checkable items and shortcuts", async () => {
        const user = userEvent.setup();
        renderUi(
            <MenuButton
                items={[
                    { label: "Show grid", checked: true, onClick: () => undefined },
                    { label: "Duplicate", shortcut: "Ctrl+D", onClick: () => undefined },
                ]}
            />
        );
        await user.click(screen.getByRole("button", { name: "More actions" }));
        expect(screen.getByRole("menuitemcheckbox", { name: "Show grid" }).getAttribute("aria-checked")).toBe("true");
        expect(screen.getByRole("menuitem", { name: /Duplicate/ }).textContent).toContain("Ctrl+D");
        await expectNoAxeViolations();
    });
});

describe("ToggleGroup", () => {
    it("multiple: toggles values in an array", async () => {
        const user = userEvent.setup();
        const seen: string[][] = [];
        function Multi(): React.ReactElement {
            const [v, setV] = React.useState<("a" | "b")[]>(["a"]);
            return (
                <ToggleGroup
                    multiple
                    label="Show"
                    value={v}
                    onChange={next => {
                        seen.push(next);
                        setV(next);
                    }}
                    options={[
                        { value: "a", label: "Length" },
                        { value: "b", label: "Area" },
                    ]}
                />
            );
        }
        renderUi(<Multi />);
        await user.click(screen.getByRole("button", { name: "Area" }));
        await user.click(screen.getByRole("button", { name: "Length" }));
        expect(seen).toEqual([["a", "b"], ["b"]]);
        expect(screen.getByRole("button", { name: "Area" }).getAttribute("aria-pressed")).toBe("true");
        await expectNoAxeViolations();
    });

    it("single: clicking the pressed option keeps it pressed", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        renderUi(
            <ToggleGroup<"m" | "km">
                label="Unit"
                value="m"
                onChange={onChange}
                options={[
                    { value: "m", label: "m" },
                    { value: "km", label: "km" },
                ]}
            />
        );
        await user.click(screen.getByRole("button", { name: "m" }));
        expect(onChange).not.toHaveBeenCalled();
    });

    it("names an icon-only or preview option from its tooltip", () => {
        renderUi(
            <ToggleGroup label="Line style" value="solid" onChange={() => undefined} options={[{ value: "solid", tooltip: "Solid", preview: <svg /> }]} />
        );
        expect(screen.getByRole("button", { name: "Solid" })).toBeTruthy();
    });
});
