import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import { CONTENT_PADDING, DataTable, FormPanel, GroupTree, ItemCard, KeyValueList, ListRow, Select, SidebarPanel, SPACE_ROLE, TablePanel, TextField, TruncatedText } from "../../src/lib";
import type { Column } from "../../src/lib";
import { DataGrid } from "../../src/lib/data-grid";

interface Lot {
    id: string;
    name: string;
}
const LOTS: Lot[] = [
    { id: "a", name: "Kerb" },
    { id: "b", name: "Pit" },
];
const COLUMNS: Column<Lot>[] = [
    { key: "id", header: "Id" },
    { key: "name", header: "Name" },
];

describe("one size vocabulary", () => {
    it("size and the old names give the same result", () => {
        const { container: a } = renderUi(<ListRow title="Row" size="sm" />);
        const { container: b } = renderUi(<ListRow title="Row" density="sm" />);
        const { container: c } = renderUi(<ListRow title="Row" />);
        expect(a.innerHTML).toBe(b.innerHTML); // same generated classes: the same row height
        expect(a.innerHTML).not.toBe(c.innerHTML);

        const card = (el: React.ReactElement): string => (renderUi(el).container.querySelector(".vsui-item-card, [class*='vsui-density-']") as HTMLElement).className;
        expect(card(<ItemCard title="Lot" size="sm" />)).toContain("vsui-density-compact");
        expect(card(<ItemCard title="Lot" density="compact" />)).toContain("vsui-density-compact");
        expect(card(<ItemCard title="Lot" />)).toContain("vsui-density-normal");

        const kv = (el: React.ReactElement): boolean => Boolean(renderUi(el).container.querySelector(".vsui-kv-dense"));
        expect(kv(<KeyValueList size="sm" items={[{ label: "A", value: "1" }]} />)).toBe(true);
        expect(kv(<KeyValueList dense items={[{ label: "A", value: "1" }]} />)).toBe(true);

        const small = (el: React.ReactElement): boolean => Boolean(renderUi(el).container.querySelector(".MuiTableCell-sizeSmall"));
        expect(small(<DataTable label="T" size="sm" columns={COLUMNS} rows={LOTS} rowKey={r => r.id} />)).toBe(true);
        expect(small(<DataTable label="T" dense columns={COLUMNS} rows={LOTS} rowKey={r => r.id} />)).toBe(true);
    });

    it("Select takes aria-label and the older ariaLabel", () => {
        const options = [{ value: "a" as const, label: "A" }];
        renderUi(<Select aria-label="Layer" value="a" onChange={() => undefined} options={options} />);
        renderUi(<Select ariaLabel="Type" value="a" onChange={() => undefined} options={options} />);
        expect(screen.getByRole("combobox", { name: "Layer" })).toBeTruthy();
        expect(screen.getByRole("combobox", { name: "Type" })).toBeTruthy();
    });
});

describe("table states", () => {
    it("DataTable: error wins, then loading, then empty; activeKey and selectedKey both highlight", async () => {
        const onRetry = vi.fn();
        const { rerender } = renderUi(<DataTable label="T" columns={COLUMNS} rows={[]} rowKey={r => r.id} loading error={{ description: "Service down", onRetry }} />);
        expect(screen.getByText("Service down")).toBeTruthy();
        await userEvent.click(screen.getByRole("button", { name: /retry/i }));
        expect(onRetry).toHaveBeenCalled();

        rerender(<DataTable label="T" columns={COLUMNS} rows={[]} rowKey={r => r.id} loading />);
        expect(screen.queryByText("Service down")).toBeNull();
        expect(document.querySelector(".vsui-loading")).toBeTruthy();

        rerender(<DataTable label="T" columns={COLUMNS} rows={[]} rowKey={r => r.id} empty={{ title: "No lots yet", description: "Add one" }} />);
        expect(screen.getByText("No lots yet")).toBeTruthy();

        rerender(<DataTable label="T" columns={COLUMNS} rows={LOTS} rowKey={r => r.id} activeKey="a" loading />);
        expect(screen.getByRole("table").getAttribute("aria-busy")).toBe("true");
        expect(screen.getByText("Kerb").closest("tr")?.className).toContain("Mui-selected");
        rerender(<DataTable label="T" columns={COLUMNS} rows={LOTS} rowKey={r => r.id} selectedKey="b" />);
        expect(screen.getByText("Pit").closest("tr")?.className).toContain("Mui-selected");
    });

    it("DataGrid: loading with no rows, error with retry, empty props", () => {
        const columns = [{ id: "name", header: "Name", value: (r: Lot) => r.name }];
        const { rerender } = renderUi(<DataGrid label="G" columns={columns} rows={[]} rowKey={r => r.id} loading />);
        expect(document.querySelector(".vsui-loading")).toBeTruthy();
        rerender(<DataGrid label="G" columns={columns} rows={LOTS} rowKey={r => r.id} error={{ description: "Could not reach the server" }} />);
        expect(screen.getByText("Could not reach the server")).toBeTruthy();
        rerender(<DataGrid label="G" columns={columns} rows={[]} rowKey={r => r.id} empty={{ title: "Nothing imported" }} />);
        expect(screen.getByText("Nothing imported")).toBeTruthy();
    });
});

describe("templates own the layout", () => {
    it("content picks the body padding so text lands on the gutter", () => {
        expect(CONTENT_PADDING.list + SPACE_ROLE.rowInset).toBe(SPACE_ROLE.gutter);
        expect(CONTENT_PADDING.form).toBe(SPACE_ROLE.gutter);
        expect(CONTENT_PADDING.table).toBe(0);
        const pad = (el: React.ReactElement): string => getComputedStyle(renderUi(el).container.querySelector(".vsui-panel-body") as HTMLElement).paddingLeft;
        expect(pad(<SidebarPanel title="L" content="list" />)).toBe("8px");
        expect(pad(<SidebarPanel title="L" padding="dense" />)).toBe("8px");
        expect(pad(<SidebarPanel title="L" />)).toBe("16px");
        expect(pad(<TablePanel title="T" />)).toBe("0px");
    });

    it("FormPanel: Save follows dirty, valid and saving; Enter submits; a failed save shows above the fields", async () => {
        const onSave = vi.fn();
        function Form({ dirty = true, valid = true, saveError }: { dirty?: boolean; valid?: boolean; saveError?: string }): React.ReactElement {
            const [v, setV] = React.useState("x");
            return (
                <FormPanel title="Edit" onSave={onSave} onCancel={() => undefined} dirty={dirty} valid={valid} saveError={saveError}>
                    <TextField label="Name" value={v} onChange={setV} />
                </FormPanel>
            );
        }
        const { rerender, container } = renderUi(<Form dirty={false} />);
        const save = (): HTMLButtonElement => screen.getByRole("button", { name: /save/i });
        expect(save().disabled).toBe(true);
        rerender(<Form valid={false} />);
        expect(save().disabled).toBe(true);
        rerender(<Form saveError="The server did not answer." />);
        expect(save().disabled).toBe(false);
        expect(screen.getByText("Unsaved changes")).toBeTruthy();
        expect(screen.getByText("The server did not answer.")).toBeTruthy();
        await userEvent.type(screen.getByLabelText("Name"), "{Enter}");
        expect(onSave).toHaveBeenCalledTimes(1);
        await expectNoAxeViolations(container);
    });

    it("GroupTree sizes its count column from the largest count", () => {
        const { container } = renderUi(
            <GroupTree label="Tree" itemKey={(i: string) => i} renderItem={i => <ListRow title={i} />} groups={[{ id: "a", label: "A", count: 7, groups: [{ id: "b", label: "B", count: 12345 }] }]} />
        );
        expect(container.querySelector<HTMLElement>(".vsui-tree")?.style.getPropertyValue("--vsui-tree-count-ch")).toBe("5");
    });
});

describe("TruncatedText", () => {
    it("has no native title; a cut line is focusable unless it sits in a focusable parent", () => {
        const width = vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(500);
        const { container } = renderUi(
            <>
                <TruncatedText text="A long name" />
                <TruncatedText text="In a row" focusable={false} />
                <ListRow title="Clipped row title" meta="meta" onClick={() => undefined} />
            </>
        );
        expect(container.querySelector("[title]")).toBeNull();
        expect(screen.getByText("A long name").getAttribute("tabindex")).toBe("0");
        expect(screen.getByText("In a row").hasAttribute("tabindex")).toBe(false);
        expect(screen.getByText("Clipped row title").hasAttribute("tabindex")).toBe(false);
        width.mockRestore();
    });
});
