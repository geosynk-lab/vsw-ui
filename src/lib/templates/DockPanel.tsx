import { Box, Stack } from "@mui/material";
import * as React from "react";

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
    /** Shows a minimise toggle in the header (one name, `aria-expanded` says whether the body shows). */
    onMinimisedChange?: (minimised: boolean) => void;
    /** Name of the minimise toggle; it stays the same in both states. Default "Minimise" (say what: "Minimise charts"). */
    minimiseLabel?: string;
    /**
     * Shows a close button in the header. The dock unmounts when the app closes it, so the app must move focus back
     * to the control that opened it (keep a ref to that button and call `focus()` here).
     */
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
 * ErrorBoundary, so a failing chart does not take the map down. Minimising switches the height at once (no animation
 * to or from `auto`). On close the app returns focus to the control that opened the dock.
 */
export function DockPanel({
    label,
    header,
    actions,
    height,
    minimised = false,
    onMinimisedChange,
    minimiseLabel = "Minimise",
    onClose,
    closeLabel = "Close",
    position = "fixed",
    offset,
    children,
    className,
}: DockPanelProps): React.ReactElement {
    const bodyId = React.useId();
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
                        label={minimiseLabel}
                        size="sm"
                        expanded={!minimised}
                        aria-controls={bodyId}
                        onClick={() => onMinimisedChange(!minimised)}
                    />
                )}
                {onClose && <IconButton icon="close" label={closeLabel} size="sm" onClick={onClose} />}
            </Stack>
            <Box id={bodyId} flex={1} minHeight={0} overflow="auto" hidden={minimised} className="vsui-dock-body">
                <ErrorBoundary>{children}</ErrorBoundary>
            </Box>
        </Box>
    );
}
