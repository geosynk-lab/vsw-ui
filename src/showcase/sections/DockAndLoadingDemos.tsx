import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Button, DockPanel, LoadingScreen, SPACE, StatusBadge, ToggleGroup, type DataColor } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";

const LOTS: { color: DataColor }[] = Array.from({ length: 120 }, (_v, i) => ({ color: { status: i === 7 || i === 61 ? "critical" : "good" } }));

/** LoadingScreen 0.16 options: worst fold, percent failure figure, eased figure, Retry beside the heading; Exit in the footer (0.25). */
export function LoadingOptionsDemo(): React.ReactElement {
    const [failed, setFailed] = React.useState(false);
    const [progress, setProgress] = React.useState(35);
    return (
        <ShowcaseGroup title='LoadingScreen · segmentFold="worst" · figureMotion="eased" · failureFigure="percent" · retryPlacement="heading"'>
            <Stack spacing={SPACE.sm} className="vsui-narrow-wide">
                <Stack direction="row" spacing={SPACE.sm}>
                    <Button size="sm" onClick={() => setProgress(p => (p >= 100 ? 10 : Math.min(100, p + 30)))}>
                        Advance download
                    </Button>
                    <Button size="sm" onClick={() => setFailed(f => !f)}>
                        {failed ? "Recover" : "Fail a source"}
                    </Button>
                </Stack>
                <LoadingScreen
                    steps={[
                        { id: "lots", label: "Lots", status: "received" },
                        { id: "tests", label: "Test results", status: failed ? "error" : "received" },
                    ]}
                    segments={LOTS}
                    segmentFold="worst"
                    progress={failed ? undefined : progress}
                    figureMotion="eased"
                    failureFigure="percent"
                    retryPlacement="heading"
                    onRetry={() => setFailed(false)}
                    onExit={() => setFailed(false)}
                />
            </Stack>
            <Note>120 lots fold into 40 segments; with worst the two failed lots still show red. The figure eases to each new value (instant under reduced motion). On failure, Exit sits in the footer row at the bottom left; with a count figure (the default, see the LoadingScreen demo above) Retry sits under the figure.</Note>
        </ShowcaseGroup>
    );
}

/** DockPanel inside a stand-in map box (position="absolute"; apps use the default fixed). */
export function DockPanelDemo(): React.ReactElement {
    const [open, setOpen] = React.useState(true);
    const [minimised, setMinimised] = React.useState(false);
    const [height, setHeight] = React.useState<"s" | "l">("s");
    return (
        <ShowcaseGroup title="DockPanel (bottom sheet over the map)">
            <Box position="relative" zIndex={0} height={300} overflow="hidden" className="vsui-panel-frame">
                <Stack padding={SPACE.md} spacing={SPACE.sm} alignItems="flex-start">
                    <Typography variant="caption" color="text.secondary">
                        Map area
                    </Typography>
                    {!open && (
                        <Button size="sm" onClick={() => setOpen(true)}>
                            Open charts
                        </Button>
                    )}
                </Stack>
                {open && (
                    <DockPanel
                        label="Pavement charts"
                        position="absolute"
                        height={height === "s" ? 160 : 240}
                        minimised={minimised}
                        onMinimisedChange={setMinimised}
                        onClose={() => setOpen(false)}
                        header={
                            <>
                                <Typography variant="subtitle2" component="h3" noWrap>
                                    LOT-102 · Base course
                                </Typography>
                                <StatusBadge label="Fail" value="3" tone="error" size="sm" />
                            </>
                        }
                        actions={<ToggleGroup label="Dock height" size="sm" value={height} onChange={setHeight} options={[{ value: "s", label: "S", ariaLabel: "Small dock" }, { value: "l", label: "L", ariaLabel: "Large dock" }]} />}
                    >
                        <Box padding={SPACE.md}>
                            <Typography variant="body2">Charts go here. The body stays mounted while minimised.</Typography>
                        </Box>
                    </DockPanel>
                )}
            </Box>
        </ShowcaseGroup>
    );
}
