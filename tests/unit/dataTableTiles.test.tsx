import { describe, expect, it } from "vitest";
import { renderUi } from "./render";
import { DataTable, type Column } from "../../src/lib";

interface Row { id: string; rate: number }
const rows: Row[] = [{ id: "A", rate: 100 }, { id: "B", rate: 0 }];
const columns: Column<Row>[] = [
    { key: "id", header: "Lot", rowHeader: true },
    { key: "rate", header: "Rate", cellColor: r => ({ status: r.rate === 100 ? "good" : "critical" }) },
];

const draw = (props: { cellGap?: boolean; columnLines?: boolean }) =>
    renderUi(<DataTable label="Rates" columns={columns} rows={rows} rowKey={r => r.id} {...props} />).container.querySelector(".vsui-table");

describe("DataTable cellGap and columnLines", () => {
    it("are off by default", () => {
        const table = draw({});
        expect(table?.classList.contains("vsui-table-cell-gap")).toBe(false);
        expect(table?.classList.contains("vsui-table-column-lines")).toBe(false);
    });

    it("mark the table so filled cells sit apart and columns get a rule", () => {
        const table = draw({ cellGap: true, columnLines: true });
        expect(table?.classList.contains("vsui-table-cell-gap")).toBe(true);
        expect(table?.classList.contains("vsui-table-column-lines")).toBe(true);
        expect(table?.querySelectorAll(".vsui-data-cell")).toHaveLength(2);
    });
});
