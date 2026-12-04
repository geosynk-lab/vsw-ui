import { Box, Stack } from "@mui/material";
import type * as React from "react";

import { IconButton } from "../components/IconButton";
import { ErrorBoundary } from "../components/feedback";
import { SPACE, SPACE_ROLE } from "../tokens";

export interface DockPanelProps {
    /** Names the region ("Pavement conformance charts"). */
    label: string;
    /** The left of the header: a title, tabs, a lot picker. */
    header?: React.ReactNode;
    /** Controls on the right of the header, before the minimise and close buttons. */
    actions?: React.ReactNode;
    /** Open height: px or any CSS length ("40vh"). */
    height: number | string;
    /** Only the header shows; the body stays mounted (its state survives) but hidden. */
    minimised?: boolean;
    /** Shows a minimise / restore button in the header. */
    onMinimisedChange?: (minimised: boolean) => void;
    /** Shows a close button in the header. */
    onClose?: () => void;
    closeLabel?: string;
    /** fixed (default): docked to the bottom of the window. absolute: to the bottom of the nearest positioned parent (a map container). */
    position?: "fixed" | "absolute";
    /** Room left on either side in px (a side panel next to the map). */
    offset?: { left?: number; right?: number };
    children: React.ReactNode;
    className?: string;
}

/**
 * A bottom sheet docked over the map (charts, a results table): a top divider, a header row, and a body that fills
 * the given height. It stacks at the theme's drawer level, below popovers, menus and dialogs. The body sits in an
 * ErrorBoundary, so a failing chart does not take the map down.
 */
export function DockPanel({
    label,
    header,
    actions,
    height,
    minimised = false,
    onMinimisedChange,
    onClose,
    closeLabel = "Close",
    position = "fixed",
    offset,
    children,
    className,
}: DockPanelProps): React.ReactElement {
    return (
        <Box
            component="section"
            aria-label={label}
            position={position}
            bottom={0}
            left={offset?.left ?? 0}
            right={offset?.right ?? 0}
            zIndex={theme => theme.zIndex.drawer}
            display="flex"
            flexDirection="column"
            overflow="hidden"
            height={minimised ? "auto" : height}
            data-minimised={minimised || undefined}
            className={["vsui-dock-panel", className].filter(Boolean).join(" ")}
        >
            <Stack direction="row" alignItems="center" spacing={SPACE.sm} minHeight={40} paddingX={SPACE_ROLE.gutter} paddingY={SPACE.xs} className="vsui-dock-header">
                <Stack direction="row" alignItems="center" spacing={SPACE.sm} flex={1} minWidth={0}>
                    {header}
                </Stack>
                {actions}
                {onMinimisedChange && (
                    <IconButton
                        icon={minimised ? "expand" : "collapse"}
                        label={minimised ? "Restore" : "Minimise"}
                        size="sm"
                        expanded={!minimised}
                        onClick={() => onMinimisedChange(!minimised)}
                    />
                )}
                {onClose && <IconButton icon="close" label={closeLabel} size="sm" onClick={onClose} />}
            </Stack>
            <Box flex={1} minHeight={0} overflow="auto" hidden={minimised} className="vsui-dock-body">
                <ErrorBoundary>{children}</ErrorBoundary>
            </Box>
        </Box>
    );
}
