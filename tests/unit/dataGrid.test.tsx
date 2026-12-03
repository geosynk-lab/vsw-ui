import { act, fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type * as React from "react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import { Select } from "../../src/lib";
import { DataGrid, type DataGridColumn, type DataGridProps } from "../../src/lib/data-grid";
import { DATA_GRID_RULES } from "../../src/lib/data-grid/dataGrid.theme";
import { fillColumnWidths } from "../../src/lib/table-core/fillColumnWidths";

interface Markup {
    id: string;
    name: string;
    length: number | null;
    kind: string;
    date: string;
    locked?: boolean;
}

const ROWS: Markup[] = [
    { id: "MK-1", name: "Kerb line", length: 12.5, kind: "line", date: "2026-11-02" },
    { id: "MK-2", name: "Patch", length: 3, kind: "area", date: "2026-11-03", locked: true },
    { id: "MK-3", name: "Drain", length: null, kind: "point", date: "2026-11-04" },
];

const COLUMNS: DataGridColumn<Markup>[] = [
    { id: "id", header: "ID", value: r => r.id, width: 100 },
    { id: "name", header: "Name", value: r => r.name, width: 200, edit: "text", editable: r => !r.locked },
    { id: "length", header: "Length", value: r => r.length, width: 100, align: "right", edit: "number", editable: r => !r.locked },
    {
        id: "kind",
        header: "Kind",
        value: r => r.kind,
        width: 100,
        edit: "select",
        editOptions: [
            { value: "line", label: "Line" },
            { value: "area", label: "Area" },
            { value: "point", label: "Point" },
        ],
    },
    { id: "date", header: "Date", value: r => r.date, width: 120, edit: "date" },
];

// jsdom has no layout: give elements a size so the virtualiser renders rows and fill can measure.
const sizes = { offsetHeight: 420, offsetWidth: 1000, clientWidth: 1000, clientHeight: 420 };
const saved = new Map<string, PropertyDescriptor | undefined>();
beforeAll(() => {
    for (const [prop, value] of Object.entries(sizes)) {
        saved.set(prop, Object.getOwnPropertyDescriptor(HTMLElement.prototype, prop));
        Object.defineProperty(HTMLElement.prototype, prop, { configurable: true, get: () => value });
    }
});
afterAll(() => {
    for (const [prop, desc] of saved) if (desc) Object.defineProperty(HTMLElement.prototype, prop, desc);
});

function Grid(props: Partial<DataGridProps<Markup>>): React.ReactElement {
    return <DataGrid label="Mark-ups" columns={COLUMNS} rows={ROWS} rowKey={r => r.id} {...props} />;
}

const cellOf = (rowName: string, colIndex: number): HTMLElement =>
    within(screen.getByRole("row", { name: new RegExp(rowName) })).getAllByRole("cell")[colIndex];

describe("fillColumnWidths", () => {
    it("spreads the spare width in proportion to width and keeps fixed columns", () => {
        const out = fillColumnWidths(
            [
                { id: "__select", width: 40, fixed: true },
                { id: "a", width: 100, fixed: false },
                { id: "b", width: 300, fixed: false },
                { id: "c", width: 160, fixed: true },
            ],
            1000
        );
        expect(out.__select).toBe(40);
        expect(out.c).toBe(160);
        expect(out.a).toBe(200);
        expect(out.b).toBe(600);
    });
    it("sums to the container exactly (rounding goes to the last flexible column)", () => {
        const out = fillColumnWidths(
            [
                { id: "a", width: 100, fixed: false },
                { id: "b", width: 100, fixed: false },
                { id: "c", width: 100, fixed: false },
            ],
            1000
        );
        expect(Object.values(out).every(Number.isInteger)).toBe(true);
        expect(out.a + out.b + out.c).toBe(1000);
    });
    it("changes nothing without spare width or without flexible columns", () => {
        const cols = [
            { id: "a", width: 600, fixed: false },
            { id: "b", width: 600, fixed: false },
        ];
        expect(fillColumnWidths(cols, 1000)).toEqual({ a: 600, b: 600 });
        expect(fillColumnWidths([{ id: "a", width: 100, fixed: true }], 1000)).toEqual({ a: 100 });
    });
});

describe("DataGrid fill", () => {
    it("without fill the table is its columns' total width (as in 0.6)", () => {
        renderUi(<Grid />);
        expect(screen.getByRole("table").style.width).toBe("620px");
    });
    it("with fill the table and its columns stretch to the container", () => {
        renderUi(<Grid fill />);
        expect(screen.getByRole("table").style.width).toBe("1000px");
        const name = screen.getByRole("columnheader", { name: /Name/ });
        expect(parseInt(name.style.width, 10)).toBeGreaterThan(200);
    });
    it("keeps the checkbox column at 40px and a declared width under 64px (0.7.2)", () => {
        const narrow: DataGridColumn<Markup> = { id: "n", header: "#", value: r => r.id, width: 32 };
        renderUi(<Grid columns={[narrow, ...COLUMNS]} onSelectionChange={vi.fn()} />);
        expect(screen.getByRole("table").style.width).toBe("692px");
        expect(screen.getByRole("columnheader", { name: /^#/ }).style.width).toBe("32px");
    });
    it("a grow: false column keeps its width when the grid fills (0.8.0)", () => {
        const num: DataGridColumn<Markup> = { id: "n", header: "#", value: r => r.id, width: 48, grow: false };
        renderUi(<Grid fill columns={[num, ...COLUMNS]} onSelectionChange={vi.fn()} />);
        expect(screen.getByRole("table").style.width).toBe("1000px");
        expect(screen.getByRole("columnheader", { name: /^#/ }).style.width).toBe("48px");
        expect(parseInt(screen.getByRole("columnheader", { name: /Name/ }).style.width, 10)).toBeGreaterThan(200);
    });
    it("checkbox cell rule outranks MUI's two-class paddingCheckbox rule (0.7.3)", () => {
        // MUI inserts ".css-…-MuiTableCell-root.MuiTableCell-paddingCheckbox" (two classes) after the grid's rules,
        // so the grid's rule needs three classes to win. jsdom does not run that cascade, so check the rule itself.
        const key = Object.keys(DATA_GRID_RULES).find(k => k.includes("MuiTableCell-paddingCheckbox"))!;
        expect(key.match(/\./g)).toHaveLength(3);
        expect(DATA_GRID_RULES[key as keyof typeof DATA_GRID_RULES]).toMatchObject({ padding: 0, textOverflow: "clip" });
    });
});

describe("DataGrid editing", () => {
    it("is read-only without onCellEdit", () => {
        renderUi(<Grid />);
        expect(cellOf("Kerb line", 1).tabIndex).toBe(-1);
        fireEvent.doubleClick(cellOf("Kerb line", 1));
        expect(screen.queryByRole("textbox", { name: "Name" })).toBeNull();
    });

    it("double-click edits; Enter saves; Esc cancels", async () => {
        const user = userEvent.setup();
        const onCellEdit = vi.fn();
        renderUi(<Grid onCellEdit={onCellEdit} />);
        await user.dblClick(cellOf("Kerb line", 1));
        const box = screen.getByRole("textbox", { name: "Name" });
        await user.clear(box);
        await user.type(box, "Kerb edge{Enter}");
        expect(onCellEdit).toHaveBeenCalledWith(ROWS[0], "name", "Kerb edge");

        await user.dblClick(cellOf("Drain", 1));
        await user.type(screen.getByRole("textbox", { name: "Name" }), "zzz{Escape}");
        expect(screen.queryByRole("textbox", { name: "Name" })).toBeNull();
        expect(onCellEdit).toHaveBeenCalledTimes(1);
    });

    it("Enter / F2 on the focused cell edits and never calls onRowClick or changes the selection", async () => {
        const user = userEvent.setup();
        const onRowClick = vi.fn();
        const onSelectionChange = vi.fn();
        renderUi(<Grid onCellEdit={vi.fn()} onRowClick={onRowClick} onSelectionChange={onSelectionChange} />);
        const selectionCalls = onSelectionChange.mock.calls.length;
        const cell = cellOf("Kerb line", 2);
        cell.focus();
        await user.keyboard("{Enter}");
        const box = screen.getByRole("textbox", { name: "Name" });
        await user.click(box);
        await user.keyboard("{Escape}");
        cell.focus();
        await user.keyboard("{F2}");
        expect(screen.getByRole("textbox", { name: "Name" })).toBeTruthy();
        expect(onRowClick).not.toHaveBeenCalled();
        expect(onSelectionChange).toHaveBeenCalledTimes(selectionCalls);
    });

    it("Tab saves and moves to the next editable cell, skipping locked cells", async () => {
        const user = userEvent.setup();
        const onCellEdit = vi.fn();
        renderUi(<Grid onCellEdit={onCellEdit} />);
        await user.dblClick(cellOf("Kerb line", 4));
        await user.keyboard("{Tab}");
        expect(onCellEdit).not.toHaveBeenCalled(); // unchanged value: no save
        // Next row (MK-2) is locked for Name and Length, so the next editable cell is its Kind (a select, opened).
        await user.click(await screen.findByRole("option", { name: "Point" }));
        expect(onCellEdit).toHaveBeenCalledWith(ROWS[1], "kind", "point");
    });

    it("number: parses, empty is null, text shows an error without saving", async () => {
        const user = userEvent.setup();
        const onCellEdit = vi.fn();
        renderUi(<Grid onCellEdit={onCellEdit} />);
        await user.dblClick(cellOf("Kerb line", 2));
        await user.clear(screen.getByRole("textbox", { name: "Length" }));
        await user.keyboard("7.25{Enter}");
        expect(onCellEdit).toHaveBeenLastCalledWith(ROWS[0], "length", 7.25);

        await user.dblClick(cellOf("Kerb line", 2));
        await user.clear(screen.getByRole("textbox", { name: "Length" }));
        await user.keyboard("{Enter}");
        expect(onCellEdit).toHaveBeenLastCalledWith(ROWS[0], "length", null);

        await user.dblClick(cellOf("Drain", 2));
        await user.keyboard("abc{Enter}");
        expect(onCellEdit).toHaveBeenCalledTimes(2);
        expect(cellOf("Drain", 2).dataset.status).toBe("error");
        expect(screen.getByRole("status").textContent).toMatch(/enter a number/i);
    });

    it("select saves the option value", async () => {
        const user = userEvent.setup();
        const onCellEdit = vi.fn();
        renderUi(<Grid onCellEdit={onCellEdit} />);
        await user.dblClick(cellOf("Kerb line", 3));
        await user.click(await screen.findByRole("option", { name: "Area" }));
        expect(onCellEdit).toHaveBeenCalledWith(ROWS[0], "kind", "area");
    });

    it("a rejected save shows the error and puts the old value back", async () => {
        const user = userEvent.setup();
        const onCellEdit = vi.fn(() => Promise.reject(new Error("Server said no")));
        renderUi(<Grid onCellEdit={onCellEdit} />);
        await user.dblClick(cellOf("Kerb line", 1));
        await user.clear(screen.getByRole("textbox", { name: "Name" }));
        await user.keyboard("Nope{Enter}");
        await act(async () => Promise.resolve());
        const cell = cellOf("Kerb line", 1);
        expect(cell.dataset.status).toBe("error");
        expect(cell.textContent).toContain("Kerb line");
        expect(within(cell).getByRole("img", { name: "Not saved: Server said no" })).toBeTruthy();
        expect(screen.getByRole("status").textContent).toContain("Server said no");
    });

    it("has no axe violations with an editor open", async () => {
        const user = userEvent.setup();
        renderUi(<Grid onCellEdit={vi.fn()} />);
        await user.dblClick(cellOf("Kerb line", 1));
        await expectNoAxeViolations();
    });
});

describe("DataGrid slots", () => {
    it("settingsExtra sits between Banded rows and the reset actions; toolbarStart follows the count", async () => {
        const user = userEvent.setup();
        renderUi(
            <Grid
                toolbarStart={<span>Isolated: 3</span>}
                settingsExtra={<Select<"m" | "ft"> label="Length units" size="sm" value="m" onChange={() => undefined} options={[{ value: "m", label: "Metres" }, { value: "ft", label: "Feet" }]} />}
            />
        );
        const count = screen.getByText("3 rows");
        expect(count.nextElementSibling?.textContent).toBe("Isolated: 3");

        await user.click(screen.getByRole("button", { name: "Table settings" }));
        const dialog = await screen.findByText("Table settings");
        const popover = dialog.closest<HTMLElement>(".MuiPopover-paper");
        const text = popover?.textContent ?? "";
        expect(text.indexOf("Banded rows")).toBeLessThan(text.indexOf("Length units"));
        expect(text.indexOf("Length units")).toBeLessThan(text.indexOf("Reset column order"));
        expect(screen.getByRole("combobox", { name: /Length units/ })).toBeTruthy();
        await expectNoAxeViolations();
    });
});
