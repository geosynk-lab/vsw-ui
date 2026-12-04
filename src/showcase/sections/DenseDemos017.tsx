import { Box, Stack } from "@mui/material";
import * as React from "react";

import { SPACE, Slider, StatCard, StatGrid, StatusBadge } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";

/** 0.17 dense pieces: a thumbs-only slider, StatGrid gap steps, xs code badges. */
export function DenseDemos017(): React.ReactElement {
    const [range, setRange] = React.useState<[number, number]>([400, 1600]);
    return (
        <>
            <ShowcaseGroup title='Slider · valueDisplay="none" + hideLabel (thumbs only, label still the name)'>
                <Box className="vsui-narrow">
                    <Slider label="Chainage window" value={range} onChange={setRange} min={0} max={2400} step={50} valueDisplay="none" hideLabel format={n => `CH ${n}`} />
                </Box>
            </ShowcaseGroup>
            <ShowcaseGroup title='StatGrid gap="xs" · "sm" (default) · "md"'>
                <Stack spacing={SPACE.md}>
                    {(["xs", "sm", "md"] as const).map(gap => (
                        <StatGrid key={gap} columns={3} gap={gap}>
                            <StatCard label={`Gap ${gap}`} value="42" detail="lots tested" />
                            <StatCard label="Failed" value="5" tone="error" />
                            <StatCard label="Pass rate" value="88%" />
                        </StatGrid>
                    ))}
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title='StatusBadge size="xs" · "sm" · "md"'>
                <Stack direction="row" spacing={SPACE.sm} alignItems="center" flexWrap="wrap" useFlexGap>
                    <StatusBadge label="DGB" size="xs" color={{ palette: "layer", key: "DGB" }} />
                    <StatusBadge label="AC14" size="xs" color={{ palette: "layer", key: "AC" }} dot />
                    <StatusBadge label="Fail" value="2" size="xs" tone="error" />
                    <StatusBadge label="DGB" size="sm" color={{ palette: "layer", key: "DGB" }} />
                    <StatusBadge label="DGB" color={{ palette: "layer", key: "DGB" }} />
                </Stack>
                <Note>xs keeps micro text (never under 11px) in a 14px box, for code badges on dense cards.</Note>
            </ShowcaseGroup>
        </>
    );
}
