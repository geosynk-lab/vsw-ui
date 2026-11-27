import { Box, Stack, Typography } from "@mui/material";
import type * as React from "react";

import { ICON_NAMES, ICONS, Icon, SPACE } from "../../lib";
import { ShowcaseSection } from "../parts/ShowcaseSection";

export function IconsSection(): React.ReactElement {
    return (
        <ShowcaseSection
            id="icons"
            title="Icons"
            description="Every registry icon at sm 16 · md 20 · lg 24. MUI Outlined by default; lucide (marked) only where MUI has no fitting icon."
        >
            <Box className="vsui-grid vsui-grid-icon">
                {ICON_NAMES.map(name => (
                    <Stack key={name} spacing={SPACE.xs} alignItems="center" className="vsui-icon-cell">
                        <Stack direction="row" spacing={SPACE.sm} alignItems="flex-end">
                            <Icon name={name} size="sm" />
                            <Icon name={name} size="md" />
                            <Icon name={name} size="lg" />
                        </Stack>
                        <Typography variant="caption">{name}</Typography>
                        {ICONS[name].kind === "lucide" && (
                            <Typography variant="caption" className="vsui-muted">
                                lucide
                            </Typography>
                        )}
                    </Stack>
                ))}
            </Box>
        </ShowcaseSection>
    );
}
