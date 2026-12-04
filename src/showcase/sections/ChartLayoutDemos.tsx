import { Stack, Typography } from "@mui/material";
import type * as React from "react";

import { ListRow, SPACE, StatusBadge, type DataColor } from "../../lib";
import { BarHistogram, ChartCard, type HistogramBin } from "../../lib/charts";
import { ShowcaseGroup } from "../parts/ShowcaseSection";

const PASS: DataColor = { status: "good" };
const FAIL: DataColor = { status: "critical" };

// One tall bin beside tiny ones: without minBarFraction the 1s and 2s are slivers.
const SKEWED: HistogramBin[] = [1, 2, 480, 36, 1].map((n, i) => ({
    label: ["−20", "−10", "0", "+10", "+20"][i],
    segments: [{ value: n, color: i === 0 || i === 4 ? FAIL : PASS, label: i === 0 || i === 4 ? "Fail" : "Pass" }],
}));

const LOTS = Array.from({ length: 14 }, (_, i) => ({ id: `LOT-${101 + i}`, fail: (i * 7) % 4 }));

/** ChartCard asideStackBelow + footer, BarHistogram minBarFraction; 0.18: footerSpan, responsive asideWidth, asideScroll. */
export function ChartLayoutDemos(): React.ReactElement {
    return (
        <ShowcaseGroup title='ChartCard header="full" · asideStackBelow="md" · footer · footerSpan · asideScroll · BarHistogram minBarFraction={0.06}'>
            <ChartCard
                title="Elevation deviation"
                subtitle="The side panel stacks under the plot below md"
                header="full"
                height={150}
                asideWidth={180}
                asideStackBelow="md"
                aside={
                    <Stack spacing={SPACE.sm}>
                        <Typography variant="captionStrong">520 points</Typography>
                        <StatusBadge label="Fail" value="2" tone="error" />
                    </Stack>
                }
                footer={
                    <Typography variant="caption" color="text.secondary">
                        Source: survey of 3 Dec. Bins of 1 still show at 6% of the plot height.
                    </Typography>
                }
            >
                <BarHistogram bins={SKEWED} height={130} minBarFraction={0.06} ariaLabel="Elevation deviation, ΔZ mm, small bins raised" />
            </ChartCard>
            <ChartCard
                title="Deviation by lot"
                subtitle='footerSpan="plot" · asideWidth={{ xs: "20%", md: 220, lg: 260 }} · asideMaxWidth="45%" · asideScroll'
                header="full"
                height={150}
                asideWidth={{ xs: "20%", md: 220, lg: 260 }}
                asideMaxWidth="45%"
                asideScroll
                asideLabel="Failed points by lot"
                aside={
                    <Stack>
                        {LOTS.map(l => (
                            <ListRow key={l.id} title={l.id} size="sm" trailing={<StatusBadge label="Fail" value={String(l.fail)} tone={l.fail ? "error" : "neutral"} size="sm" />} />
                        ))}
                    </Stack>
                }
                footerSpan="plot"
                footer={
                    <Typography variant="caption" color="text.secondary">
                        Under the plot only; the list beside it scrolls within the plot row.
                    </Typography>
                }
            >
                <BarHistogram bins={SKEWED} height={130} minBarFraction={0.06} ariaLabel="Elevation deviation by lot, ΔZ mm" />
            </ChartCard>
        </ShowcaseGroup>
    );
}
