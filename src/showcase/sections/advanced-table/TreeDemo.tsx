import * as React from "react";

import { makeTree, metres } from "./sampleMarkups";
import type { TreeNode } from "./sampleMarkups";
import { AdvancedTable, createColumnHelper, getExpandedRowModel, useAdvancedTable } from "../../../lib/advanced-table";
import type { ColumnDef, ExpandedState } from "../../../lib/advanced-table";

const DATA = makeTree();
const col = createColumnHelper<TreeNode>();
const COLUMNS = [
    col.accessor("name", { header: "Name", size: 260, enableColumnFilter: false }),
    col.accessor("kind", { header: "Kind", size: 120, enableColumnFilter: false }),
    col.accessor("lengthM", { header: "Length", size: 120, meta: { align: "right" }, enableColumnFilter: false, cell: c => metres(c.getValue()) }),
] as ColumnDef<TreeNode>[];

/** Nested records (layer → mark-up → vertex) from `getSubRows`, indented with an expander per level. */
export function TreeDemo(): React.ReactElement {
    const [expanded, setExpanded] = React.useState<ExpandedState>({ Cables: true, "MK-0001": true });
    const table = useAdvancedTable({
        data: DATA,
        columns: COLUMNS,
        getRowId: r => r.id,
        getSubRows: r => r.children,
        state: { expanded },
        onExpandedChange: setExpanded,
        getExpandedRowModel: getExpandedRowModel(),
        enableSorting: false,
    });
    return <AdvancedTable table={table} label="Layers and mark-ups" height={300} density="sm" fill />;
}
