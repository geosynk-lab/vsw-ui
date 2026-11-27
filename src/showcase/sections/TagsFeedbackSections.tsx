import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Button, Chip, EmptyState, ErrorState, InlineMessage, LoadingState, SPACE, StatusBadge } from "../../lib";
import type { BadgeTone } from "../../lib";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

const TONES: readonly BadgeTone[] = ["neutral", "info", "success", "warning", "error"];

function Note({ children }: { children: React.ReactNode }): React.ReactElement {
    return (
        <Typography variant="caption" className="vsui-muted">
            {children}
        </Typography>
    );
}

export function TagsSection(): React.ReactElement {
    const [filters, setFilters] = React.useState<Record<string, boolean>>({ Open: true, "In progress": false, Closed: false });
    const [picked, setPicked] = React.useState(["LOT-101", "LOT-104", "LOT-117"]);
    return (
        <ShowcaseSection id="tags" title="Chips and badges" description="Chip is clickable (filters, picked items). StatusBadge is read-only (status, count).">
            <ShowcaseGroup title="Chip · filter (selected / not)">
                <Stack direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap">
                    {Object.entries(filters).map(([k, on]) => (
                        <Chip key={k} label={k} selected={on} onClick={() => setFilters(f => ({ ...f, [k]: !on }))} />
                    ))}
                    <Chip label="Hover" onClick={() => undefined} className="vsui-force-hover" />
                    <Chip label="Focus" onClick={() => undefined} className="vsui-force-focus" />
                    <Chip label="Disabled" onClick={() => undefined} disabled />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="Chip · removable · with icon">
                <Stack direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap">
                    {picked.map(p => (
                        <Chip key={p} label={p} onRemove={() => setPicked(x => x.filter(y => y !== p))} />
                    ))}
                    <Chip label="Map extent" icon="map" onRemove={() => undefined} />
                    <Chip label="Layers" icon="layers" />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="StatusBadge · tone (tint / solid / dot)">
                <Stack spacing={SPACE.sm}>
                    {[false, true].map(solid => (
                        <Stack key={String(solid)} direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap">
                            {TONES.map(t => (
                                <StatusBadge key={t} tone={t} solid={solid} label={t} />
                            ))}
                        </Stack>
                    ))}
                    <Stack direction="row" spacing={SPACE.sm}>
                        <StatusBadge tone="success" dot label="Online" />
                        <StatusBadge tone="warning" dot label="Syncing" />
                        <StatusBadge label="12" />
                        <StatusBadge tone="error" solid label="Overdue" />
                    </Stack>
                </Stack>
                <Note>Tint by default. Solid only for the one thing that must stand out. Use the status meaning, never a colour for decoration.</Note>
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}

export function FeedbackSection(): React.ReactElement {
    return (
        <ShowcaseSection id="feedback" title="Feedback" description="Messages inside a panel, and the loading / empty / error views that replace a panel's content.">
            <ShowcaseGroup title="InlineMessage · tone">
                <Stack spacing={SPACE.sm} className="vsui-narrow-wide">
                    <InlineMessage tone="info">Chainage is measured from the start of the alignment.</InlineMessage>
                    <InlineMessage tone="success" title="Saved">3 lots were updated.</InlineMessage>
                    <InlineMessage tone="warning" title="12d report missing" action={<Button size="sm">Upload</Button>}>
                        Detailed charts need a survey report.
                    </InlineMessage>
                    <InlineMessage tone="error" title="Could not save" onClose={() => undefined}>
                        The server did not answer. Your changes are kept.
                    </InlineMessage>
                </Stack>
            </ShowcaseGroup>
            <Box className="vsui-grid vsui-grid-state">
                <ShowcaseGroup title="LoadingState · spinner">
                    <Box className="vsui-frame">
                        <LoadingState label="Loading lots…" />
                    </Box>
                </ShowcaseGroup>
                <ShowcaseGroup title="LoadingState · skeleton">
                    <Box className="vsui-frame">
                        <LoadingState variant="skeleton" rows={3} label="Loading lots…" />
                    </Box>
                </ShowcaseGroup>
                <ShowcaseGroup title="EmptyState · no data">
                    <Box className="vsui-frame">
                        <EmptyState title="No lots yet" description="Lots appear here once they are created in TeamBinder." />
                    </Box>
                </ShowcaseGroup>
                <ShowcaseGroup title="EmptyState · no results">
                    <Box className="vsui-frame">
                        <EmptyState icon="search" title="No results for “base”" description="Try another word or clear the filters." action={<Button>Clear filters</Button>} />
                    </Box>
                </ShowcaseGroup>
                <ShowcaseGroup title="ErrorState">
                    <Box className="vsui-frame">
                        <ErrorState description="The lot service did not answer." onRetry={() => undefined} />
                    </Box>
                </ShowcaseGroup>
                <ShowcaseGroup title="LoadingState · linear (refresh)">
                    <Box className="vsui-frame">
                        <LoadingState variant="linear" label="Refreshing" />
                    </Box>
                </ShowcaseGroup>
            </Box>
        </ShowcaseSection>
    );
}
