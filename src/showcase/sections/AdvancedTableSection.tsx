import type * as React from "react";

import { GroupedDemo } from "./advanced-table/GroupedDemo";
import { PinnedDemo } from "./advanced-table/PinnedDemo";
import { ServerDemo } from "./advanced-table/ServerDemo";
import { TreeDemo } from "./advanced-table/TreeDemo";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

export function AdvancedTableSection(): React.ReactElement {
    return (
        <ShowcaseSection
            id="advanced-table"
            title="AdvancedTable"
            description="Any TanStack table in the vsw-ui look: build it with useAdvancedTable, draw it with AdvancedTable. Grouping with totals, tree rows, pinned columns, header groups and server data. For a plain list of records use DataGrid. Import from @geosynk/vsw-ui/advanced-table."
        >
            <ShowcaseGroup title="Grouping and totals">
                <GroupedDemo />
            </ShowcaseGroup>
            <ShowcaseGroup title="Tree rows">
                <TreeDemo />
            </ShowcaseGroup>
            <ShowcaseGroup title="Pinned columns and header groups">
                <PinnedDemo />
            </ShowcaseGroup>
            <ShowcaseGroup title="Server data (sort, filter, search and paging on the server)">
                <ServerDemo />
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}
