import { Box, Paper, Stack, Typography, type TypographyProps } from "@mui/material";
import type * as React from "react";

import { COLOR, CONTROL_HEIGHT, RADIUS_ROLE, SHADOW, SPACE, SPACE_PX, SPACE_ROLE } from "../../lib";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";
import { cssVars } from "../parts/cssVars";

interface Tree { readonly [key: string]: string | Tree }

function flatten(tree: Tree, prefix = ""): [string, string][] {
    return Object.entries(tree).flatMap(([k, v]) => (typeof v === "string" ? [[`${prefix}${k}`, v] as [string, string]] : flatten(v, `${prefix}${k}.`)));
}

const TYPE_VARIANTS: TypographyProps["variant"][] = ["h5", "h6", "subtitle1", "subtitle2", "body1", "body2", "caption", "overline"];

function Swatches(): React.ReactElement {
    return (
        <Stack spacing={SPACE.lg}>
            {Object.entries(COLOR).map(([group, tree]) => (
                <ShowcaseGroup key={group} title={group}>
                    <Box className="vsui-grid vsui-grid-swatch">
                        {flatten(tree as Tree).map(([name, value]) => (
                            <Stack key={name} direction="row" spacing={SPACE.sm} alignItems="center">
                                <span className="vsui-swatch" style={cssVars({ swatch: value })} />
                                <Typography variant="caption">{name}</Typography>
                            </Stack>
                        ))}
                    </Box>
                </ShowcaseGroup>
            ))}
        </Stack>
    );
}

export function FoundationsSection(): React.ReactElement {
    return (
        <ShowcaseSection id="foundations" title="Foundations" description="Tokens from src/lib/tokens. Everything else in the showcase is built from these.">
            <ShowcaseGroup title="Spacing (8px grid)">
                <Stack spacing={SPACE.xs}>
                    {Object.entries(SPACE_PX).map(([name, px]) => (
                        <Stack key={name} direction="row" spacing={SPACE.md} alignItems="center">
                            <Typography variant="caption" className="vsui-label">
                                {name} · {px}
                            </Typography>
                            <span className="vsui-bar" style={cssVars({ size: px })} />
                        </Stack>
                    ))}
                </Stack>
                <Typography variant="caption" className="vsui-muted">
                    Roles: {Object.entries(SPACE_ROLE).map(([k, v]) => `${k} ${v * 8}px`).join(" · ")}
                </Typography>
            </ShowcaseGroup>

            <ShowcaseGroup title="Radius by role">
                <Stack direction="row" spacing={SPACE.lg} flexWrap="wrap" useFlexGap>
                    {Object.entries(RADIUS_ROLE).map(([role, value]) => (
                        <Stack key={role} spacing={SPACE.xs} alignItems="center">
                            <span className="vsui-radius" style={cssVars({ radius: value })} />
                            <Typography variant="caption">{role}</Typography>
                        </Stack>
                    ))}
                </Stack>
            </ShowcaseGroup>

            <ShowcaseGroup title="Control height">
                <Stack direction="row" spacing={SPACE.lg} alignItems="flex-end">
                    {Object.entries(CONTROL_HEIGHT).map(([size, h]) => (
                        <Stack key={size} spacing={SPACE.xs} alignItems="center">
                            <span className="vsui-control" style={cssVars({ height: h })} />
                            <Typography variant="caption">
                                {size} · {/(\d+px)\)?$/.exec(h)?.[1] ?? h}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </ShowcaseGroup>

            <ShowcaseGroup title="Typography">
                <Stack spacing={SPACE.sm}>
                    {TYPE_VARIANTS.map(v => (
                        <Typography key={v} variant={v}>
                            {v} — The quick brown fox jumps over the lazy dog
                        </Typography>
                    ))}
                </Stack>
            </ShowcaseGroup>

            <ShowcaseGroup title="Elevation">
                <Stack direction="row" spacing={SPACE.lg}>
                    {Object.entries(SHADOW).map(([name, value]) => (
                        <Paper key={name} className="vsui-elevation" style={cssVars({ shadow: value })}>
                            <Typography variant="caption">{name}</Typography>
                        </Paper>
                    ))}
                </Stack>
            </ShowcaseGroup>

            <ShowcaseGroup title="Colour">
                <Swatches />
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}
