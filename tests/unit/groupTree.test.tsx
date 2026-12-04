import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { GroupTree } from "../../src/lib";
import type { TreeGroup } from "../../src/lib";
import { renderUi } from "./render";

interface Leaf {
    id: string;
}

const GROUPS: TreeGroup<Leaf>[] = [
    {
        id: "status:open",
        label: "Open",
        groups: [{ id: "pkg:a", label: "Package A", items: [{ id: "lot-1" }] }],
    },
    { id: "status:closed", label: "Closed", items: [{ id: "lot-2" }] },
];

function header(name: string): HTMLElement {
    return screen.getByRole("button", { name: new RegExp(name) });
}

function tree(props: Partial<React.ComponentProps<typeof GroupTree<Leaf>>> = {}): React.ReactElement {
    return <GroupTree label="Lots" groups={GROUPS} itemKey={i => i.id} renderItem={i => <span>{i.id}</span>} {...props} />;
}

describe("GroupTree", () => {
    it("uncontrolled: defaultOpen sets the start state and clicks toggle it", async () => {
        const user = userEvent.setup();
        renderUi(tree());
        expect(header("Open").getAttribute("aria-expanded")).toBe("true");
        expect(header("Closed").getAttribute("aria-expanded")).toBe("true");
        expect(header("Package A").getAttribute("aria-expanded")).toBe("false");

        await user.click(header("Closed"));
        expect(header("Closed").getAttribute("aria-expanded")).toBe("false");
        await user.click(header("Package A"));
        expect(header("Package A").getAttribute("aria-expanded")).toBe("true");
    });

    it("controlled: opens exactly the ids passed, ignoring defaultOpen", () => {
        renderUi(tree({ expanded: ["status:closed"], defaultOpen: "all" }));
        expect(header("Open").getAttribute("aria-expanded")).toBe("false");
        expect(header("Closed").getAttribute("aria-expanded")).toBe("true");
        expect(screen.getByText("lot-2")).toBeTruthy();
        expect(screen.queryByText("lot-1")).toBeNull();
    });

    it("controlled: a click calls onToggle(id, !open) and does not change state alone", async () => {
        const user = userEvent.setup();
        const onToggle = vi.fn();
        renderUi(tree({ expanded: new Set(["status:closed"]), onToggle }));

        await user.click(header("Closed"));
        expect(onToggle).toHaveBeenLastCalledWith("status:closed", false);
        expect(header("Closed").getAttribute("aria-expanded")).toBe("true");

        await user.click(header("Open"));
        expect(onToggle).toHaveBeenLastCalledWith("status:open", true);
        expect(header("Open").getAttribute("aria-expanded")).toBe("false");
    });

    it("controlled: nested ids open nested groups and the parent re-renders from the store", async () => {
        const user = userEvent.setup();
        function Host(): React.ReactElement {
            const [open, setOpen] = React.useState<ReadonlySet<string>>(new Set(["status:open", "pkg:a"]));
            return tree({
                expanded: open,
                onToggle: (id, next) =>
                    setOpen(prev => {
                        const s = new Set(prev);
                        if (next) s.add(id);
                        else s.delete(id);
                        return s;
                    }),
            });
        }
        renderUi(<Host />);
        expect(header("Package A").getAttribute("aria-expanded")).toBe("true");
        expect(screen.getByText("lot-1")).toBeTruthy();

        await user.click(header("Package A"));
        expect(header("Package A").getAttribute("aria-expanded")).toBe("false");
    });

    it("uncontrolled: onToggle still reports clicks", async () => {
        const user = userEvent.setup();
        const onToggle = vi.fn();
        renderUi(tree({ onToggle }));
        await user.click(header("Closed"));
        expect(onToggle).toHaveBeenCalledWith("status:closed", false);
        expect(header("Closed").getAttribute("aria-expanded")).toBe("false");
    });
});
