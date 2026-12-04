import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { HighlightText, IconButton, KeyValueList, Pager, SPACE, StatCard, StatGrid, StatusBadge, SurfaceCard } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";

const LOTS = [
    { id: "LOT-101", stripe: { status: "good" } as const, result: "Pass", tone: "success" as const },
    { id: "LOT-102", stripe: { status: "critical" } as const, result: "Fail", tone: "error" as const },
    { id: "LOT-103", stripe: "warning" as const, result: "Pending", tone: "warning" as const },
];
const PAGES = ["Deviation", "Thickness", "Coverage"];

/** SurfaceCard (custom layout on the card surface), StatGrid columns, Pager and HighlightText word lists. */
export function SurfaceCardDemos(): React.ReactElement {
    const [selected, setSelected] = React.useState("LOT-102");
    const [style, setStyle] = React.useState<"tint" | "outline">("tint");
    const [page, setPage] = React.useState(0);
    return (
        <>
            <ShowcaseGroup title="SurfaceCard · custom layout · stripe (tone or DataColor) · selected tint / outline">
                <Pager count={2} active={style === "tint" ? 0 : 1} onChange={i => setStyle(i === 0 ? "tint" : "outline")} label="Selected style" labels={["Tint", "Outline"]} showCurrent />
                <Box className="vsui-grid vsui-grid-cards">
                    {LOTS.map(lot => (
                        <SurfaceCard
                            key={lot.id}
                            statusStripe={lot.stripe}
                            selected={selected === lot.id}
                            selectedStyle={style}
                            onClick={() => setSelected(lot.id)}
                            ariaLabel={`${lot.id}, ${lot.result}`}
                            actions={<IconButton icon="zoomTo" label={`Zoom to ${lot.id}`} size="sm" />}
                        >
                            <Stack spacing={SPACE.xs}>
                                <Stack direction="row" spacing={SPACE.sm} alignItems="center">
                                    <Typography variant="subtitle2" component="span">
                                        {lot.id}
                                    </Typography>
                                    <StatusBadge label={lot.result} tone={lot.tone} size="sm" />
                                </Stack>
                                <KeyValueList dense items={[{ label: "Chainage", value: "CH 1200–1450" }, { label: "Tests", value: "9" }]} />
                            </Stack>
                        </SurfaceCard>
                    ))}
                    <SurfaceCard statusStripe="neutral" padding="sm">
                        <Typography variant="caption" color="text.secondary">
                            Not clickable: a plain surface with a neutral stripe.
                        </Typography>
                    </SurfaceCard>
                </Box>
                <Note>With onClick the body is one button (named by ariaLabel); controls go in actions, outside it.</Note>
            </ShowcaseGroup>
            <ShowcaseGroup title="StatGrid columns ({ xs: 2, md: 4 })">
                <StatGrid columns={{ xs: 2, md: 4 }}>
                    <StatCard label="Lots" value="42" />
                    <StatCard label="Tested" value="36" tone="info" />
                    <StatCard label="Passed" value="31" tone="success" />
                    <StatCard label="Failed" value="5" tone="error" />
                </StatGrid>
            </ShowcaseGroup>
            <ShowcaseGroup title="Pager · dots, arrows / Home / End, clickable current label">
                <Pager count={PAGES.length} active={page} onChange={setPage} label="Chart pages" labels={PAGES} showCurrent onCurrentClick={() => setPage(0)} />
            </ShowcaseGroup>
            <ShowcaseGroup title="HighlightText · word list · subtle tone">
                <Typography variant="body2">
                    <HighlightText text="Base course, north bound, CH 1200–1450" query={["base", "north"]} />
                </Typography>
                <Typography variant="body2">
                    <HighlightText text="Base course, north bound, CH 1200–1450" query={["base", "north"]} tone="subtle" />
                </Typography>
            </ShowcaseGroup>
        </>
    );
}
