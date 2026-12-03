import type { Row } from "@tanstack/react-table";
import type * as React from "react";

import { IconButton } from "../index";

export interface AdvancedTableExpanderProps<R> {
    row: Row<R>;
}

/** The chevron that opens and closes a group or tree row. Rows that cannot expand keep the same space, so text lines up. */
export function AdvancedTableExpander<R>({ row }: AdvancedTableExpanderProps<R>): React.ReactElement {
    if (!row.getCanExpand()) return <span className="vsui-adv-expander-space" aria-hidden />;
    const open = row.getIsExpanded();
    return (
        <IconButton
            icon={open ? "expand" : "next"}
            size="sm"
            label={open ? "Collapse row" : "Expand row"}
            aria-expanded={open}
            onClick={e => {
                e.stopPropagation();
                row.toggleExpanded();
            }}
        />
    );
}
