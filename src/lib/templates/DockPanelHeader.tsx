import { Box, Stack } from "@mui/material";
import type * as React from "react";

import { IconButton } from "../components/IconButton";
import { SPACE, SPACE_ROLE, type ControlSize } from "../tokens";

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
}

/**
 * The DockPanel header row. Without `center` it is a flex row (start fills, the rest sits right). With `center` it is
 * a three-column grid with equal outer columns, so the middle stays centred on the dock whatever the sides hold.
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
}: DockPanelHeaderProps): React.ReactElement {
    const hasCenter = center !== undefined && center !== null && center !== false;
    const right = (
        <Stack direction="row" alignItems="center" justifyContent="flex-end" spacing={SPACE.sm} minWidth={0} className="vsui-dock-header-end">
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
        <Stack direction="row" alignItems="center" spacing={SPACE.sm} flex={1} minWidth={0} className="vsui-dock-header-start">
            {start}
        </Stack>
    );
    if (!hasCenter) {
        return (
            <Stack direction="row" alignItems="center" spacing={SPACE.sm} minHeight={40} paddingX={SPACE_ROLE.gutter} paddingY={SPACE.xs} className="vsui-dock-header">
                {left}
                {right}
            </Stack>
        );
    }
    return (
        <Box
            display="grid"
            gridTemplateColumns="minmax(0, 1fr) auto minmax(0, 1fr)"
            alignItems="center"
            columnGap={SPACE.sm}
            minHeight={40}
            paddingX={SPACE_ROLE.gutter}
            paddingY={SPACE.xs}
            className="vsui-dock-header"
            data-layout="grid"
        >
            {left}
            <Stack direction="row" alignItems="center" justifyContent="center" spacing={SPACE.sm} minWidth={0} className="vsui-dock-header-center">
                {center}
            </Stack>
            {right}
        </Box>
    );
}
