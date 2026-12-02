import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { ICONS, Icon, SPACE } from "../../lib";
import type { IconName } from "../../lib";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

const ICON_GROUPS: { title: string; names: IconName[] }[] = [
    {
        title: "Actions & editor",
        names: ["add", "remove", "edit", "delete", "save", "print", "copy", "download", "upload", "share", "refresh", "reset", "undo", "redo", "exit", "openExternal"],
    },
    { title: "Search and filter", names: ["search", "filter", "adjust", "sort", "groupBy", "clear", "close"] },
    { title: "Navigation", names: ["menu", "more", "expand", "collapse", "next", "previous"] },
    { title: "Status", names: ["check", "success", "info", "warning", "error"] },
    { title: "Objects", names: ["settings", "calendar", "empty", "show", "hide", "lock", "unlock", "photo", "lightMode", "darkMode"] },
    { title: "Map & GIS", names: ["map", "layers", "basemap", "legend", "splitView", "zoomTo", "pan", "gps", "compass", "measure", "measureArea", "measureAngle", "selectArea", "selectBox"] },
    {
        title: "Annotation & markup",
        names: ["cursor", "line", "drawLine", "polyline", "arrow", "freehand", "polygon", "rectangle", "circle", "pin", "stamp", "text", "callout", "calloutLeader", "cloud", "cloudCallout", "revisionCloud", "photo", "snap", "continuous"],
    },
    {
        title: "Editing & arrangement",
        names: ["none", "reshape", "split", "buffer", "union", "subtract", "intersect", "bringToFront", "sendToBack", "align", "rotate", "eyedropper", "dragHandle", "user"],
    },
];

export function IconsSection(): React.ReactElement {
    const [copied, setCopied] = React.useState<string | null>(null);

    const copyName = (name: IconName): void => {
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(name).catch((): void => undefined);
        }
        setCopied(name);
        window.setTimeout(() => setCopied(prev => (prev === name ? null : prev)), 1400);
    };

    return (
        <ShowcaseSection
            id="icons"
            title="Icons"
            description="Every registry icon at sm 16 · md 20 · lg 24. Click any icon to copy its name. MUI Outlined by default; lucide (marked) only where MUI has no fitting icon."
        >
            {ICON_GROUPS.map(group => (
                <ShowcaseGroup key={group.title} title={group.title}>
                    <Box className="vsui-grid vsui-grid-icon">
                        {group.names.map(name => (
                            <Box
                                key={name}
                                component="button"
                                type="button"
                                className="vsui-icon-cell"
                                onClick={() => copyName(name)}
                                aria-label={`Copy icon name ${name}`}
                            >
                                <Stack spacing={SPACE.xs} alignItems="center">
                                    <Stack direction="row" spacing={SPACE.sm} alignItems="flex-end">
                                        <Icon name={name} size="sm" />
                                        <Icon name={name} size="md" />
                                        <Icon name={name} size="lg" />
                                    </Stack>
                                    <Typography variant="caption">{copied === name ? "Copied!" : name}</Typography>
                                    {ICONS[name].kind === "lucide" && (
                                        <Typography variant="caption" className="vsui-muted">
                                            lucide
                                        </Typography>
                                    )}
                                </Stack>
                            </Box>
                        ))}
                    </Box>
                </ShowcaseGroup>
            ))}
        </ShowcaseSection>
    );
}
