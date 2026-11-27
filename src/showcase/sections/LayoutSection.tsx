import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Chip, Icon, IconButton, SPACE, SPACE_PX, SPACE_ROLE, StatusBadge, ToggleGroup } from "../../lib";
import type { SpaceStep } from "../../lib";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

type Direction = "row" | "column";
type Justify = "flex-start" | "center" | "space-between" | "flex-end";
type Align = "stretch" | "flex-start" | "center" | "flex-end";
type GridMode = "2col" | "3col" | "auto";

const GAP_STEPS: SpaceStep[] = ["xs", "sm", "md", "lg", "xl"];

const GRID_TEMPLATES: Record<GridMode, { css: string; label: string }> = {
    "2col": { css: "repeat(2, minmax(0, 1fr))", label: "repeat(2, minmax(0, 1fr))" },
    "3col": { css: "repeat(3, minmax(0, 1fr))", label: "repeat(3, minmax(0, 1fr))" },
    auto: { css: "repeat(auto-fill, minmax(min(140px, 100%), 1fr))", label: "repeat(auto-fill, minmax(min(140px, 100%), 1fr))" },
};

const ROLE_NOTES: { role: keyof typeof SPACE_ROLE; where: string }[] = [
    { role: "inlineGap", where: "Icon ↔ label inside a control" },
    { role: "controlGap", where: "Between buttons, chips, checkboxes" },
    { role: "fieldGap", where: "Between stacked form fields" },
    { role: "sectionGap", where: "Between panel sections" },
    { role: "cardPadding", where: "Inside cards" },
    { role: "panelPadding", where: "Inside panel bodies & footers" },
];

export function LayoutSection(): React.ReactElement {
    const [direction, setDirection] = React.useState<Direction>("row");
    const [gap, setGap] = React.useState<SpaceStep>("md");
    const [justify, setJustify] = React.useState<Justify>("flex-start");
    const [align, setAlign] = React.useState<Align>("center");
    const [gridMode, setGridMode] = React.useState<GridMode>("2col");

    const codeLine = `<Stack direction="${direction}" spacing={SPACE.${gap}} justifyContent="${justify}" alignItems="${align}">`;

    return (
        <ShowcaseSection
            id="layout"
            title="Layout & Display"
            description="Canonical 1D Stack, 2D CSS Grid, 8px spacing roles, flex truncation, and pinned-header scroll shells. Always space siblings with parent gap or Stack spacing — never child margin."
        >
            <ShowcaseGroup title="Stack / Flex playground (1D)">
                <Stack direction="row" spacing={SPACE.lg} useFlexGap flexWrap="wrap" alignItems="flex-start">
                    <Stack spacing={SPACE.xs}>
                        <Typography variant="caption" className="vsui-muted">
                            Direction
                        </Typography>
                        <ToggleGroup
                            label="Flex direction"
                            size="sm"
                            value={direction}
                            onChange={setDirection}
                            options={[
                                { value: "row", label: "Row" },
                                { value: "column", label: "Column" },
                            ]}
                        />
                    </Stack>
                    <Stack spacing={SPACE.xs}>
                        <Typography variant="caption" className="vsui-muted">
                            Gap (SPACE)
                        </Typography>
                        <ToggleGroup
                            label="Stack gap"
                            size="sm"
                            value={gap}
                            onChange={setGap}
                            options={GAP_STEPS.map(step => ({ value: step, label: `${step} (${SPACE_PX[step]})` }))}
                        />
                    </Stack>
                    <Stack spacing={SPACE.xs}>
                        <Typography variant="caption" className="vsui-muted">
                            Justify (main axis)
                        </Typography>
                        <ToggleGroup
                            label="Justify content"
                            size="sm"
                            value={justify}
                            onChange={setJustify}
                            options={[
                                { value: "flex-start", label: "Start" },
                                { value: "center", label: "Center" },
                                { value: "space-between", label: "Between" },
                                { value: "flex-end", label: "End" },
                            ]}
                        />
                    </Stack>
                    <Stack spacing={SPACE.xs}>
                        <Typography variant="caption" className="vsui-muted">
                            Align (cross axis)
                        </Typography>
                        <ToggleGroup
                            label="Align items"
                            size="sm"
                            value={align}
                            onChange={setAlign}
                            options={[
                                { value: "stretch", label: "Stretch" },
                                { value: "flex-start", label: "Start" },
                                { value: "center", label: "Center" },
                                { value: "flex-end", label: "End" },
                            ]}
                        />
                    </Stack>
                </Stack>

                <Stack
                    direction={direction}
                    spacing={SPACE[gap]}
                    justifyContent={justify}
                    alignItems={align}
                    className="vsui-layout-stage"
                >
                    <Box className="vsui-layout-item">
                        <Typography variant="caption">Item A</Typography>
                    </Box>
                    <Box className="vsui-layout-item vsui-layout-item-tall">
                        <Typography variant="caption">Item B (tall)</Typography>
                    </Box>
                    <Box className="vsui-layout-item">
                        <Typography variant="caption">Item C</Typography>
                    </Box>
                </Stack>
                <Typography variant="caption" component="code" className="vsui-layout-code">
                    {codeLine}
                </Typography>
            </ShowcaseGroup>

            <ShowcaseGroup title="CSS Grid (2D)">
                <ToggleGroup
                    label="Grid columns"
                    size="sm"
                    value={gridMode}
                    onChange={setGridMode}
                    options={[
                        { value: "2col", label: "2 columns" },
                        { value: "3col", label: "3 columns" },
                        { value: "auto", label: "Auto-fill (responsive)" },
                    ]}
                />
                <Box
                    className="vsui-narrow-wide vsui-frame"
                    sx={{ display: "grid", gridTemplateColumns: GRID_TEMPLATES[gridMode].css, gap: SPACE.md }}
                >
                    {["CH 1200–1350", "CH 1350–1500", "CH 1500–1650", "CH 1650–1800", "CH 1800–1950", "CH 1950–2100"].map(cell => (
                        <Box key={cell} className="vsui-layout-item">
                            <Typography variant="caption">{cell}</Typography>
                        </Box>
                    ))}
                </Box>
                <Typography variant="caption" component="code" className="vsui-layout-code">
                    {`<Box sx={{ display: "grid", gridTemplateColumns: "${GRID_TEMPLATES[gridMode].label}", gap: SPACE.md }}>`}
                </Typography>
            </ShowcaseGroup>

            <ShowcaseGroup title="Wrapping, truncation & pinned scroll">
                <Stack direction="row" spacing={SPACE.lg} useFlexGap flexWrap="wrap" alignItems="flex-start">
                    <Stack spacing={SPACE.sm} className="vsui-narrow vsui-frame">
                        <Typography variant="subtitle2">Wrap with useFlexGap</Typography>
                        <Stack direction="row" spacing={SPACE.xs} useFlexGap flexWrap="wrap">
                            {["Open", "In progress", "Failed", "Package P-04", "Wearing course", "Subgrade"].map(tag => (
                                <Chip key={tag} label={tag} />
                            ))}
                        </Stack>
                        <Typography variant="caption" className="vsui-muted">
                            Pair flexWrap=&quot;wrap&quot; with useFlexGap so wrapped rows keep both row and column gaps.
                        </Typography>
                    </Stack>

                    <Stack spacing={SPACE.sm} className="vsui-narrow vsui-frame">
                        <Typography variant="subtitle2">Flex truncation (minWidth=&#123;0&#125;)</Typography>
                        <Stack direction="row" spacing={SPACE.sm} alignItems="center" className="vsui-layout-item">
                            <Icon name="layers" size="sm" />
                            <Box flex={1} minWidth={0}>
                                <Typography variant="body2" noWrap>
                                    LOT-104 — Wearing course asphalt overlay ramp A northbound
                                </Typography>
                            </Box>
                            <StatusBadge tone="warning" label="Open" />
                            <IconButton icon="zoomTo" label="Zoom to lot" size="sm" />
                        </Stack>
                        <Typography variant="caption" className="vsui-muted">
                            Flex children default to min-width: auto. Set flex=&#123;1&#125; minWidth=&#123;0&#125; + noWrap so long text truncates instead of pushing actions off-screen.
                        </Typography>
                    </Stack>

                    <Stack spacing={SPACE.sm} className="vsui-narrow vsui-frame">
                        <Typography variant="subtitle2">Pinned header &amp; footer scroll shell</Typography>
                        <Stack className="vsui-layout-scroll-demo">
                            <Box padding={SPACE.sm} className="vsui-layout-bar">
                                <Typography variant="caption">Pinned header</Typography>
                            </Box>
                            <Stack flex={1} minHeight={0} overflow="auto" padding={SPACE.sm} spacing={SPACE.xs}>
                                {Array.from({ length: 8 }, (_v, i) => (
                                    <Box key={i} className="vsui-layout-item">
                                        <Typography variant="caption">Scrolling row {i + 1}</Typography>
                                    </Box>
                                ))}
                            </Stack>
                            <Box padding={SPACE.sm} className="vsui-layout-bar">
                                <Typography variant="caption">Pinned footer</Typography>
                            </Box>
                        </Stack>
                        <Typography variant="caption" className="vsui-muted">
                            Put flex=&#123;1&#125; minHeight=&#123;0&#125; overflow=&quot;auto&quot; on the middle region only.
                        </Typography>
                    </Stack>
                </Stack>
            </ShowcaseGroup>

            <ShowcaseGroup title="Spacing roles (SPACE_ROLE)">
                <Stack spacing={SPACE.xs} className="vsui-narrow-wide">
                    {ROLE_NOTES.map(({ role, where }) => (
                        <Stack key={role} direction="row" spacing={SPACE.md} alignItems="center" justifyContent="space-between" className="vsui-layout-item">
                            <Typography variant="caption">
                                SPACE_ROLE.{role} ({SPACE_ROLE[role] * 8}px)
                            </Typography>
                            <Typography variant="caption" className="vsui-muted">
                                {where}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}
