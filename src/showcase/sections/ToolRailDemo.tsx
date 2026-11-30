import { Box, Paper, Stack } from "@mui/material";
import * as React from "react";

import { IconButton, SPACE, ToggleGroup, ToolGroupButton, ToolRail, ToolRailSeparator } from "../../lib";
import type { ToolGroupItem } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";

const LINES: ToolGroupItem[] = [
    { id: "line", label: "Line", icon: "line", shortcut: "L" },
    { id: "arrow", label: "Arrow", icon: "arrow", shortcut: "A" },
];
const AREAS: ToolGroupItem[] = [
    { id: "polygon", label: "Polygon", icon: "polygon", shortcut: "G" },
    { id: "rect", label: "Rectangle", icon: "rectangle", shortcut: "R" },
];

/** A line-style sample for ToggleGroup `preview` (showcase data; apps draw their own). */
const dash = (pattern: string): React.ReactElement => (
    <svg width="28" height="8" viewBox="0 0 28 8" aria-hidden>
        <line x1="1" y1="4" x2="27" y2="4" stroke="currentColor" strokeWidth="2" strokeDasharray={pattern} />
    </svg>
);

export function ToolRailDemo(): React.ReactElement {
    const [tool, setTool] = React.useState<string | null>("line");
    const [widthOpen, setWidthOpen] = React.useState(false);
    const [measure, setMeasure] = React.useState<("length" | "area" | "angle")[]>(["length"]);
    const [lineStyle, setLineStyle] = React.useState<"solid" | "dash" | "dot">("solid");
    const pick = (id: string): void => setTool(prev => (prev === id ? null : id));

    const tools = (
        <>
            <ToolGroupButton label="Lines" items={LINES} value={tool} onSelect={pick} size="sm" />
            <ToolGroupButton label="Areas" items={AREAS} value={tool} onSelect={pick} size="sm" />
            <IconButton icon="cloud" label="Cloud" shortcut="C" size="sm" selected={tool === "cloud"} onClick={() => pick("cloud")} />
            <ToolRailSeparator />
            <IconButton icon="line" label="Line width" endIcon="expand" size="sm" open={widthOpen} onClick={() => setWidthOpen(o => !o)} />
            <IconButton icon="snap" label="Snap" shortcut="S" size="sm" selected />
            <ToolRailSeparator />
            <IconButton icon="undo" label="Undo" shortcut="Ctrl+Z" size="sm" />
            <IconButton icon="redo" label="Redo" shortcut="Ctrl+Y" size="sm" />
            <IconButton icon="delete" label="Delete" variant="ghost-danger" size="sm" />
        </>
    );

    return (
        <ShowcaseGroup title="ToolRail · IconButton open / endIcon / shortcut · ToggleGroup multiple / preview">
            <Stack spacing={SPACE.md} alignItems="flex-start">
                <Paper variant="outlined">
                    <Box padding={SPACE.xs}>
                        <ToolRail label="Drawing tools">{tools}</ToolRail>
                    </Box>
                </Paper>
                <Box width={240}>
                    <Paper variant="outlined">
                        <Box padding={SPACE.xs}>
                            <ToolRail label="Drawing tools (overflow menu)" overflow="menu" size="sm">
                                {tools}
                            </ToolRail>
                        </Box>
                    </Paper>
                </Box>
                <Paper variant="outlined">
                    <Box padding={SPACE.xs}>
                        <ToolRail label="Vertical tools" orientation="vertical">
                            <IconButton icon="cursor" label="Select" shortcut="V" size="sm" selected />
                            <IconButton icon="line" label="Line" shortcut="L" size="sm" />
                            <ToolRailSeparator />
                            <IconButton icon="measure" label="Measure" shortcut="M" size="sm" />
                        </ToolRail>
                    </Box>
                </Paper>
                <Stack direction="row" spacing={SPACE.lg} useFlexGap flexWrap="wrap" alignItems="center">
                    <ToggleGroup
                        multiple
                        label="Show measurements"
                        size="sm"
                        value={measure}
                        onChange={setMeasure}
                        options={[
                            { value: "length", label: "Length" },
                            { value: "area", label: "Area" },
                            { value: "angle", label: "Angles" },
                        ]}
                    />
                    <ToggleGroup
                        label="Line style"
                        size="sm"
                        value={lineStyle}
                        onChange={setLineStyle}
                        options={[
                            { value: "solid", tooltip: "Solid", preview: dash("none") },
                            { value: "dash", tooltip: "Dashed", preview: dash("6 3") },
                            { value: "dot", tooltip: "Dotted", preview: dash("1 3") },
                        ]}
                    />
                </Stack>
                <Box className="vsui-narrow">
                    <ToggleGroup
                        multiple
                        wrap
                        label="Layers"
                        size="sm"
                        value={measure}
                        onChange={setMeasure}
                        options={[
                            { value: "length", label: "Length labels" },
                            { value: "area", label: "Area labels" },
                            { value: "angle", label: "Angle marks" },
                        ]}
                    />
                </Box>
            </Stack>
            <Note>
                ToolRail is one Tab stop: arrow keys, Home and End move between tools. overflow=&quot;menu&quot; moves tools that do not fit
                into More tools. IconButton open marks a button whose popover is showing (pressed tint, aria-expanded), separate from
                selected. ToggleGroup multiple turns several on; preview draws a sample instead of an icon; wrap breaks rows.
            </Note>
        </ShowcaseGroup>
    );
}
