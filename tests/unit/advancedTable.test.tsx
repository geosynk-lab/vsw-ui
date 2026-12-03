import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import {
    AdvancedTable,
    AdvancedTablePagination,
    createColumnHelper,
    getExpandedRowModel,
    getGroupedRowModel,
    getPaginationRowModel,
    pageRangeLabel,
    rowNumberColumn,
    selectColumn,
    useAdvancedTable,
} from "../../src/lib/advanced-table";
import type { AdvancedTableOptions, ColumnDef, RowSelectionState } from "../../src/lib/advanced-table";
import { headerPin, pinOffsets } from "../../src/lib/advanced-table/pinning";

interface Item {
    id: string;
    name: string;
    layer: string;
    length: number;
    children?: Item[];
}

const ITEMS: Item[] = [
    { id: "a", name: "Kerb", layer: "Cables", length: 10 },
    { id: "b", name: "Pit", layer: "Pits", length: 4 },
    { id: "c", name: "Joint", layer: "Cables", length: 5.5 },
];

const col = createColumnHelper<Item>();
const COLUMNS = [
    col.accessor("name", { header: "Name", size: 160 }),
    col.accessor("layer", { header: "Layer", size: 120 }),
    col.accessor("length", { header: "Length", size: 100, meta: { align: "right" }, aggregationFn: "sum" }),
] as ColumnDef<Item>[];

function Harness({ options }: { options: Partial<AdvancedTableOptions<Item>> }): React.ReactElement {
    const table = useAdvancedTable<Item>({ data: ITEMS, columns: COLUMNS, getRowId: r => r.id, ...options });
    return <AdvancedTable table={table} label="Items" virtual={false} footer={options.getPaginationRowModel ? <AdvancedTablePagination table={table} pageSizes={[2, 4]} /> : undefined} />;
}

describe("pinOffsets", () => {
    it("adds left offsets from the left edge and right offsets from the right edge, marking the inner edges", () => {
        const pins = pinOffsets([
            { id: "sel", pinned: "left", width: 40 },
            { id: "name", pinned: "left", width: 160 },
            { id: "mid", pinned: false, width: 300 },
            { id: "status", pinned: "right", width: 120 },
            { id: "menu", pinned: "right", width: 48 },
        ]);
        expect(pins.sel).toEqual({ side: "left", offset: 0, edge: false });
        expect(pins.name).toEqual({ side: "left", offset: 40, edge: true });
        expect(pins.mid).toBeUndefined();
        expect(pins.menu).toEqual({ side: "right", offset: 0, edge: false });
        expect(pins.status).toEqual({ side: "right", offset: 48, edge: true });
    });
});

describe("pageRangeLabel", () => {
    it("shows the range of the page and the total", () => {
        expect(pageRangeLabel(0, 50, 1240)).toBe("1–50 of 1,240");
        expect(pageRangeLabel(24, 50, 1240)).toBe("1,201–1,240 of 1,240");
        expect(pageRangeLabel(0, 25, 0)).toBe("0 of 0");
    });
});

describe("AdvancedTable", () => {
    it("draws a group row with its count and the summed value, and opens it on click", async () => {
        renderUi(<Harness options={{ initialState: { grouping: ["layer"] }, getGroupedRowModel: getGroupedRowModel(), getExpandedRowModel: getExpandedRowModel() }} />);
        const cables = screen.getByText("Cables").closest("tr") as HTMLElement;
        expect(within(cables).getByText("(2)")).toBeTruthy();
        expect(within(cables).getByText("15.5")).toBeTruthy();
        expect(cables.getAttribute("aria-expanded")).toBe("false");
        expect(screen.queryByText("Kerb")).toBeNull();
        await userEvent.click(cables);
        expect(screen.getByText("Kerb")).toBeTruthy();
        expect(screen.getByText("Joint")).toBeTruthy();
        // One label column: the grouped Layer column is not drawn, and its rows sit indented under the group.
        expect(screen.queryByRole("columnheader", { name: /Layer/ })).toBeNull();
        const col = (text: string): number | undefined => screen.getAllByText(text)[0].closest<HTMLTableCellElement>("td")?.cellIndex;
        expect(col("Cables")).toBe(col("Kerb"));
        expect(screen.getByText("Kerb").closest<HTMLElement>(".vsui-adv-indent")?.style.getPropertyValue("--vsui-depth")).toBe("1");
    });

    it("indents tree rows and shows their own values, not aggregates", async () => {
        const tree: Item[] = [{ id: "L", name: "Layer", layer: "Cables", length: 99, children: [{ id: "L1", name: "Child", layer: "Cables", length: 1 }] }];
        function Tree(): React.ReactElement {
            const table = useAdvancedTable<Item>({ data: tree, columns: COLUMNS, getRowId: r => r.id, getSubRows: r => r.children, getExpandedRowModel: getExpandedRowModel() });
            return <AdvancedTable table={table} label="Tree" virtual={false} />;
        }
        renderUi(<Tree />);
        expect(screen.getByText("99")).toBeTruthy();
        await userEvent.click(screen.getByRole("button", { name: "Expand row" }));
        const child = screen.getByText("Child").closest<HTMLElement>(".vsui-adv-indent");
        expect(child?.style.getPropertyValue("--vsui-depth")).toBe("1");
    });

    it("renders header groups with colSpan and pins sticky columns", () => {
        const grouped = [
            selectColumn<Item>(),
            col.accessor("name", { header: "Name", size: 160 }),
            col.group({ id: "where", header: "Where", columns: [col.accessor("layer", { header: "Layer" }), col.accessor("length", { header: "Length" })] }),
        ] as ColumnDef<Item>[];
        let pinnedLeft = 0;
        function Grouped(): React.ReactElement {
            const table = useAdvancedTable<Item>({ data: ITEMS, columns: grouped, getRowId: r => r.id, initialState: { columnPinning: { left: ["__select", "name"] } } });
            const pins = pinOffsets(table.getVisibleLeafColumns().map(c => ({ id: c.id, pinned: c.getIsPinned(), width: c.getSize() })));
            pinnedLeft = pins.name.offset;
            expect(headerPin(table.getHeaderGroups()[0].headers.find(h => h.column.id === "where"), pins)).toBeUndefined();
            return <AdvancedTable table={table} label="Grouped" virtual={false} />;
        }
        renderUi(<Grouped />);
        expect(pinnedLeft).toBe(40);
        const where = screen.getByText("Where").closest("th") as HTMLElement;
        expect(where.getAttribute("colspan")).toBe("2");
        const name = screen.getAllByText("Kerb")[0].closest("td") as HTMLElement;
        expect(name.classList.contains("vsui-pin-edge-left")).toBe(true);
        expect(name.style.left).toBe("40px");
    });

    it("keeps column widths in cell order with a pinned checkbox while grouping, leaving out the grouped column", () => {
        function GroupedSelect(): React.ReactElement {
            const table = useAdvancedTable<Item>({
                data: ITEMS,
                columns: [selectColumn<Item>(), ...COLUMNS],
                getRowId: r => r.id,
                initialState: { grouping: ["layer"] },
                getGroupedRowModel: getGroupedRowModel(),
                getExpandedRowModel: getExpandedRowModel(),
            });
            return <AdvancedTable table={table} label="Grouped select" virtual={false} />;
        }
        const { container } = renderUi(<GroupedSelect />);
        const widths = [...container.querySelectorAll("col")].map(c => (c as HTMLElement).style.width);
        expect(widths).toEqual(["40px", "160px", "100px"]);
        expect(container.querySelector("thead th")?.classList.contains("vsui-pinned")).toBe(true);
    });

    it("never reports a selection on mount, and select-all ticks every row", async () => {
        const onChange = vi.fn();
        function Selectable(): React.ReactElement {
            const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
            const table = useAdvancedTable<Item>({
                data: ITEMS,
                columns: [selectColumn<Item>(), rowNumberColumn<Item>(), ...COLUMNS],
                getRowId: r => r.id,
                state: { rowSelection },
                onRowSelectionChange: u => {
                    onChange();
                    setRowSelection(u);
                },
            });
            return <AdvancedTable table={table} label="Selectable" virtual={false} />;
        }
        renderUi(<Selectable />);
        expect(onChange).not.toHaveBeenCalled();
        expect(screen.getByText("3")).toBeTruthy(); // row numbers
        await userEvent.click(screen.getByLabelText("Select all rows"));
        expect(screen.getAllByRole("checkbox").filter(c => (c as HTMLInputElement).checked)).toHaveLength(4);
    });

    it("pages client rows and shows the range", async () => {
        renderUi(<Harness options={{ getPaginationRowModel: getPaginationRowModel(), initialState: { pagination: { pageIndex: 0, pageSize: 2 } } }} />);
        expect(screen.getByText("1–2 of 3")).toBeTruthy();
        expect(screen.queryByText("Joint")).toBeNull();
        await userEvent.click(screen.getByRole("button", { name: "Next page" }));
        expect(screen.getByText("3–3 of 3")).toBeTruthy();
        expect(screen.getByText("Joint")).toBeTruthy();
    });

    it("shows the empty state, and has no axe violations", async () => {
        function Empty(): React.ReactElement {
            const table = useAdvancedTable<Item>({ data: [], columns: COLUMNS });
            return <AdvancedTable table={table} label="Empty" emptyTitle="No items yet" virtual={false} />;
        }
        const { container } = renderUi(<Empty />);
        expect(screen.getByText("No items yet")).toBeTruthy();
        await expectNoAxeViolations(container);
    });
});
