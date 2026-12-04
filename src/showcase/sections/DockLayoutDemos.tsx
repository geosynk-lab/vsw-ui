import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { DockPanel, Pager, SPACE, StatusBadge } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";

const PAGES = ["Deviation", "Thickness", "Density"];

/** DockPanel 0.17: static (in a layout slot), centred grid header, responsive height, md actions, unmount on minimise; 0.18: header padding and min height. */
export function DockLayoutDemo(): React.ReactElement {
    const [minimised, setMinimised] = React.useState(false);
    const [page, setPage] = React.useState(0);
    return (
        <ShowcaseGroup title='DockPanel · position="static" · headerCenter / headerEnd · responsive height · actionSize="md" · unmountWhenMinimised · headerPadding · headerMinHeight'>
            <Stack className="vsui-panel-frame" overflow="hidden">
                <Box height={120} padding={SPACE.md}>
                    <Typography variant="caption" color="text.secondary">
                        Map slot (the dock below is in the flow, not over it)
                    </Typography>
                </Box>
                <DockPanel
                    label="Pavement charts"
                    position="static"
                    height={{ xs: 220, md: 180 }}
                    minimised={minimised}
                    onMinimisedChange={setMinimised}
                    minimiseLabel="Minimise charts"
                    unmountWhenMinimised
                    onClose={() => setMinimised(true)}
                    closeLabel="Close charts"
                    actionSize="md"
                    bodyOverflow="hidden"
                    header={
                        <Typography variant="subtitle2" component="h3" noWrap>
                            LOT-102 · Base course
                        </Typography>
                    }
                    headerCenter={<Pager count={PAGES.length} active={page} onChange={setPage} label="Chart page" labels={PAGES} showCurrent />}
                    headerEnd={<StatusBadge label="Fail" value="3" tone="error" size="sm" />}
                >
                    <Box padding={SPACE.md} height="100%">
                        <Typography variant="body2">{PAGES[page]} chart. Unmounted while minimised; the body clips (bodyOverflow hidden).</Typography>
                    </Box>
                </DockPanel>
            </Stack>
            <Note>height {"{ xs: 220, md: 180 }"}; offset takes the same shapes for a dock beside a side panel.</Note>
            <Stack className="vsui-panel-frame" overflow="hidden">
                <DockPanel
                    label="Header padding demo"
                    position="static"
                    height={120}
                    headerPadding={{ xs: "sm", sm: "md", md: "lg" }}
                    headerMinHeight={48}
                    actionSize="md"
                    onClose={() => undefined}
                    closeLabel="Close demo"
                    header={
                        <Typography variant="subtitle2" component="h3" noWrap>
                            headerPadding {'{ xs: "sm", sm: "md", md: "lg" }'} · headerMinHeight={"{48}"}
                        </Typography>
                    }
                >
                    <Box padding={SPACE.md}>
                        <Typography variant="body2">The header gutter steps up with the viewport; the row keeps at least 48px.</Typography>
                    </Box>
                </DockPanel>
            </Stack>
        </ShowcaseGroup>
    );
}
