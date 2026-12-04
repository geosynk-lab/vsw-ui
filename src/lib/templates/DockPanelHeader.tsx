import { Box, Stack } from "@mui/material";
import type { Breakpoint } from "@mui/material/styles";
import type * as React from "react";

import { IconButton } from "../components/IconButton";
import { SPACE, SPACE_PX, SPACE_ROLE, type ControlSize, type SpaceStep } from "../tokens";

const isShown = (n: React.ReactNode): boolean => n !== undefined && n !== null && n !== false;

/** A SPACE step, or one per breakpoint, as MUI spacing multipliers; undefined (or a missing xs) keeps the panel gutter. */
function headerPaddingX(padding?: SpaceStep | Partial<Record<Breakpoint, SpaceStep>>): number | Partial<Record<Breakpoint, number>> {
    if (padding === undefined) return SPACE_ROLE.gutter;
    if (typeof padding === "string") return SPACE[padding];
    const out: Partial<Record<Breakpoint, number>> = { xs: SPACE_ROLE.gutter };
    for (const [bp, step] of Object.entries(padding) as [Breakpoint, SpaceStep | undefined][]) {
        if (step !== undefined) out[bp] = SPACE[step];
    }
    return out;
}

export interface DockPanelHeaderProps {
    start?: React.ReactNode;
    center?: React.ReactNode;
    end?: React.ReactNode;
    actions?: React.ReactNode;
    minimised: boolean;
    onMinimisedChange?: (minimised: boolean) => void;
    minimiseLabel: string;
    onClose?: () => void;
    closeLabel: string;
    actionSize: ControlSize;
    bodyId: string;
    /** Side padding (SPACE step or per breakpoint). Default the panel gutter. */
    padding?: SpaceStep | Partial<Record<Breakpoint, SpaceStep>>;
    /** Least header height in px. Default 40. */
    minHeight?: number;
}

/**
 * The DockPanel header row. Without `center` it is a flex row (start fills, the rest sits right). With `center` it is
 * a three-column grid with equal outer columns, so the middle stays centred on the dock whatever the sides hold.
 * When the right side needs more than its half, its column grows (it is never clipped) and the start truncates.
 * Below the sm breakpoint the grid falls back to a flex row: start (truncating) · centre · end.
 */
export function DockPanelHeader({
    start,
    center,
    end,
    actions,
    minimised,
    onMinimisedChange,
    minimiseLabel,
    onClose,
    closeLabel,
    actionSize,
    bodyId,
    padding,
    minHeight = 40,
}: DockPanelHeaderProps): React.ReactElement {
    const paddingX = headerPaddingX(padding);
    const hasCenter = isShown(center);
    const hasEnd = isShown(end) || isShown(actions) || Boolean(onMinimisedChange) || Boolean(onClose);
    const right = hasEnd && (
        <Stack direction="row" alignItems="center" justifyContent="flex-end" spacing={SPACE.sm} minWidth={0} flexShrink={0} className="vsui-dock-header-end">
            {end}
            {actions}
            {onMinimisedChange && (
                <IconButton
                    icon={minimised ? "expand" : "collapse"}
                    label={minimiseLabel}
                    size={actionSize}
                    expanded={!minimised}
                    aria-controls={bodyId}
                    onClick={() => onMinimisedChange(!minimised)}
                />
            )}
            {onClose && <IconButton icon="close" label={closeLabel} size={actionSize} onClick={onClose} />}
        </Stack>
    );
    const left = (
        // clip with a margin: long content is cut at the column edge, focus rings just outside it still show.
        <Stack
            direction="row"
            alignItems="center"
            spacing={SPACE.sm}
            flex={1}
            minWidth={0}
            sx={{ overflow: "clip", overflowClipMargin: SPACE_PX.xs }}
            className="vsui-dock-header-start"
        >
            {start}
        </Stack>
    );
    if (!hasCenter) {
        return (
            <Stack direction="row" alignItems="center" spacing={SPACE.sm} minHeight={minHeight} paddingX={paddingX} paddingY={SPACE.xs} className="vsui-dock-header">
                {left}
                {right}
            </Stack>
        );
    }
    return (
        <Box
            display={{ xs: "flex", sm: "grid" }}
            gridTemplateColumns="minmax(0, 1fr) auto minmax(min-content, 1fr)"
            alignItems="center"
            columnGap={SPACE.sm}
            minHeight={minHeight}
            paddingX={paddingX}
            paddingY={SPACE.xs}
            className="vsui-dock-header"
            data-layout="grid"
        >
            {left}
            <Stack direction="row" alignItems="center" justifyContent="center" spacing={SPACE.sm} minWidth={0} flexShrink={0} className="vsui-dock-header-center">
                {center}
            </Stack>
            {/* An empty third column keeps the middle centred when nothing sits on the right. */}
            {right || <Box display={{ xs: "none", sm: "block" }} className="vsui-dock-header-end" />}
        </Box>
    );
}
