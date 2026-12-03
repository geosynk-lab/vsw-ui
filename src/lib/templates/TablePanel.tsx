import type * as React from "react";

import { SidebarPanel } from "./SidebarPanel";
import type { SidebarPanelProps } from "./SidebarPanel";

export interface TablePanelProps extends Omit<SidebarPanelProps, "content" | "padding"> {
    /** The table: DataGrid, or AdvancedTable with `height="fill"` so it takes the panel's height. */
    children?: React.ReactNode;
}

/**
 * The standard table panel: header → optional toolbar → a table that fills the panel to its edges → optional footer
 * (pagination, totals). Loading, empty and error views for the whole panel come from SidebarPanel (`state`).
 */
export function TablePanel({ className, ...panel }: TablePanelProps): React.ReactElement {
    return <SidebarPanel {...panel} content="table" className={["vsui-table-panel", className].filter(Boolean).join(" ")} />;
}
