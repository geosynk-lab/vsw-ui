import { Divider, Paper, Stack } from "@mui/material";
import * as React from "react";

import { IconButton, SPACE, ToolGroupButton } from "../../lib";
import type { ToolGroupItem } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";

const SELECT: ToolGroupItem[] = [
    { id: "select", label: "Select", icon: "cursor", shortcut: "V" },
    { id: "box", label: "Select by box", icon: "selectBox", shortcut: "B" },
    { id: "lasso", label: "Select by lasso", icon: "selectArea", shortcut: "J" },
];
const LINES: ToolGroupItem[] = [
    { id: "line", label: "Line", icon: "line", shortcut: "L" },
    { id: "arrow", label: "Arrow", icon: "arrow", shortcut: "A" },
    { id: "freehand", label: "Freehand", icon: "freehand", shortcut: "P" },
];
const AREAS: ToolGroupItem[] = [
    { id: "polygon", label: "Polygon", icon: "polygon", shortcut: "G" },
    { id: "rect", label: "Rectangle", icon: "rectangle", shortcut: "R" },
    { id: "ellipse", label: "Ellipse", icon: "circle", shortcut: "E" },
];
const CLOUD: ToolGroupItem[] = [{ id: "cloud", label: "Cloud", icon: "cloud", shortcut: "C" }];

/** Toolbar of grouped tools: one slot per family, the last tool used stays on the button. */
export function ToolGroupDemo(): React.ReactElement {
    const [tool, setTool] = React.useState<string | null>("select");
    const toggle = (id: string): void => setTool(prev => (prev === id ? null : id));

    return (
        <ShowcaseGroup title="ToolGroupButton (grouped toolbar tools)">
            <Stack spacing={SPACE.md} alignItems="flex-start">
                <Paper variant="outlined">
                    <Stack direction="row" spacing={SPACE.xs} alignItems="center" padding={SPACE.xs}>
                        <ToolGroupButton label="Select" items={SELECT} value={tool} onSelect={toggle} />
                        <Divider orientation="vertical" flexItem />
                        <ToolGroupButton label="Lines" items={LINES} value={tool} onSelect={toggle} />
                        <ToolGroupButton label="Areas" items={AREAS} value={tool} onSelect={toggle} />
                        <ToolGroupButton label="Cloud" items={CLOUD} value={tool} onSelect={toggle} />
                        <Divider orientation="vertical" flexItem />
                        <IconButton icon="snap" label="Snap" selected />
                        <IconButton icon="measure" label="Measure" />
                    </Stack>
                </Paper>
                <Paper variant="outlined">
                    <Stack direction="row" spacing={SPACE.xs} alignItems="center" padding={SPACE.xs}>
                        <ToolGroupButton label="Lines" size="sm" items={LINES} value={tool} onSelect={toggle} />
                        <ToolGroupButton label="Areas" size="sm" items={AREAS} value={null} onSelect={toggle} disabled />
                    </Stack>
                </Paper>
                <Paper variant="outlined">
                    <Stack spacing={SPACE.xs} alignItems="center" padding={SPACE.xs}>
                        <ToolGroupButton label="Select" caret="corner" menuPlacement="side" items={SELECT} value={tool} onSelect={toggle} />
                        <ToolGroupButton label="Lines" caret="corner" menuPlacement="side" items={LINES} value={tool} onSelect={toggle} />
                        <ToolGroupButton label="Areas" caret="corner" menuPlacement="side" items={AREAS} value={tool} onSelect={toggle} />
                        <ToolGroupButton label="Cloud" caret="corner" menuPlacement="side" items={CLOUD} value={tool} onSelect={toggle} />
                    </Stack>
                </Paper>
            </Stack>
            <Note>
                Click runs the last tool used from the group; the caret lists the others with their shortcuts. A group with one
                tool is a plain toggle IconButton. sm size and disabled shown in the second row. Third block: caret="corner" for
                touch and vertical rails: a small corner mark; press the active tool, or long-press any, to list the others.
            </Note>
        </ShowcaseGroup>
    );
}
