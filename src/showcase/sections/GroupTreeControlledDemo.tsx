import { Box, Stack } from "@mui/material";
import * as React from "react";

import { LOT_ROWS } from "./sampleData";
import type { SampleLot } from "./sampleData";
import { Button, ButtonBar, GroupTree, ListRow, SPACE } from "../../lib";
import type { TreeGroup } from "../../lib";
import { ShowcaseGroup } from "../parts/ShowcaseSection";

const STATUSES: SampleLot["status"][] = ["Open", "In progress", "Failed", "Closed"];

const LOTS_BY_STATUS: TreeGroup<SampleLot>[] = STATUSES.map(status => {
    const items = LOT_ROWS.filter(r => r.status === status);
    return { id: `status:${status}`, label: status, count: items.length, items };
});

/** GroupTree with `expanded` + `onToggle`: the open groups live in the app (a store), so they survive remounts. */
export function GroupTreeControlledDemo(): React.ReactElement {
    const [expanded, setExpanded] = React.useState<ReadonlySet<string>>(new Set(["status:Open"]));
    const toggle = (id: string, open: boolean): void =>
        setExpanded(prev => {
            const next = new Set(prev);
            if (open) next.add(id);
            else next.delete(id);
            return next;
        });
    return (
        <ShowcaseGroup title="GroupTree · controlled (expanded + onToggle)">
            <Stack spacing={SPACE.sm}>
                <ButtonBar>
                    <Button variant="ghost" size="sm" onClick={() => setExpanded(new Set(LOTS_BY_STATUS.map(g => g.id)))}>
                        Expand all
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setExpanded(new Set(["status:Failed"]))}>
                        Only Failed
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setExpanded(new Set())}>
                        Collapse all
                    </Button>
                </ButtonBar>
                <Box className="vsui-panel-frame">
                    <GroupTree
                        label="Lots by status"
                        groups={LOTS_BY_STATUS}
                        expanded={expanded}
                        onToggle={toggle}
                        itemKey={r => r.id}
                        renderItem={r => <ListRow title={r.title} meta={`${r.id} · ${r.chainage}`} size="sm" />}
                    />
                </Box>
            </Stack>
        </ShowcaseGroup>
    );
}
