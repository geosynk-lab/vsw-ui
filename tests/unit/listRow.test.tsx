import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { ListRow } from "../../src/lib";
import { expectNoAxeViolations, renderUi } from "./render";

describe("ListRow", () => {
    it("passes the click event, so callers can read modifier keys", () => {
        const onClick = vi.fn();
        renderUi(<ListRow title="LOT-104" onClick={onClick} />);
        fireEvent.click(screen.getByRole("button", { name: /LOT-104/ }), { ctrlKey: true });
        expect(onClick).toHaveBeenCalledTimes(1);
        expect((onClick.mock.calls[0]?.[0] as MouseEvent).ctrlKey).toBe(true);
    });

    it("marks the selected row with aria-current, not aria-selected", async () => {
        renderUi(<ListRow title="LOT-104" selected onClick={() => undefined} />);
        expect(screen.getByRole("button", { name: /LOT-104/ }).getAttribute("aria-current")).toBe("true");
        expect(document.querySelector("[aria-selected]")).toBeNull();
        await expectNoAxeViolations();
    });

    it("renames inline: Enter saves the trimmed name, Escape cancels, clearing reports \"\"", async () => {
        const user = userEvent.setup();
        const onRename = vi.fn();
        function Row(): React.ReactElement {
            const [editing, setEditing] = React.useState(true);
            return <ListRow title="Old name" editing={editing} onRename={onRename} onEditEnd={() => setEditing(false)} onClick={() => setEditing(true)} />;
        }
        renderUi(<Row />);
        const box = screen.getByRole("textbox", { name: "Rename Old name" });
        expect(document.activeElement).toBe(box);
        await user.keyboard("  New name  {Enter}");
        expect(onRename).toHaveBeenCalledWith("New name");
        expect(screen.queryByRole("textbox")).toBeNull();

        await user.click(screen.getByRole("button", { name: /Old name/ }));
        await user.keyboard("{Escape}");
        await user.click(screen.getByRole("button", { name: /Old name/ }));
        await user.keyboard("{Control>}a{/Control}{Backspace}{Enter}");
        expect(onRename).toHaveBeenCalledTimes(2);
        expect(onRename).toHaveBeenLastCalledWith("");
    });
});
