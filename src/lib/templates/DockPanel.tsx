import { Box } from "@mui/material";
import type { Breakpoint } from "@mui/material/styles";
import * as React from "react";

import { ErrorBoundary } from "../components/feedback";
import type { ControlSize, SpaceStep } from "../tokens";
import { DockPanelHeader } from "./DockPanelHeader";

/** A length (px number or any CSS length) or one per breakpoint (`{ xs: "75vh", md: 420 }`); a missing step keeps the one below it. */
export type DockLength = number | string | Partial<Record<Breakpoint, number | string>>;

export interface DockPanelProps {
    /** Names the region ("Pavement conformance charts"). */
    label: string;
    /** The start (left) of the header: a title, tabs, a lot picker. */
    header?: React.ReactNode;
    /**
     * The middle of the header (a lot pager, a chart switcher). The header becomes a three-column grid with equal
     * outer columns, so this stays centred on the dock whatever `header` and the right side hold.
     */
    headerCenter?: React.ReactNode;
    /** The end (right) of the header, before `actions` and the minimise and close buttons (a status, a count). */
    headerEnd?: React.ReactNode;
    /** Controls on the right of the header, before the minimise and close buttons. */
    actions?: React.ReactNode;
    /** Open height: px, any CSS length ("40vh"), or one per breakpoint (`{ xs: "75vh", md: 420 }`). */
    height: DockLength;
    /** Only the header shows; the body stays mounted (its state survives) but hidden. */
    minimised?: boolean;
    /** Shows a minimise toggle in the header (one name, `aria-expanded` says whether the body shows). */
    onMinimisedChange?: (minimised: boolean) => void;
    /** Name of the minimise toggle; it stays the same in both states. Default "Minimise" (say what: "Minimise charts"). */
    minimiseLabel?: string;
    /** With `minimised`: unmount the body's children instead of keeping them (heavy charts that need not keep state). Default false. */
    unmountWhenMinimised?: boolean;
    /**
     * Shows a close button in the header. The dock unmounts when the app closes it, so the app must move focus back
     * to the control that opened it (keep a ref to that button and call `focus()` here).
     */
    onClose?: () => void;
    /** Name of the close button. Default "Close" (say what: "Close charts"). */
    closeLabel?: string;
    /** Size of the minimise and close buttons: sm (default, 28px) or md (32px, beside md controls in `actions`). */
    actionSize?: ControlSize;
    /**
     * fixed (default): docked to the bottom of the window. absolute: to the bottom of the nearest positioned parent
     * (a map container). static: in the normal flow, full width of its parent (a layout slot or split that already
     * sits under the map); `offset` is ignored.
     */
    position?: "fixed" | "absolute" | "static";
    /** Room left on either side: px, a CSS length, or one per breakpoint (`{ xs: 0, md: 360 }` beside a side panel). */
    offset?: { left?: DockLength; right?: DockLength };
    /**
     * Side padding of the header: a SPACE step or one per breakpoint (`{ xs: "sm", sm: "md", md: "lg" }`); a missing
     * step keeps the one below it. Default "lg" (the panel gutter), as before.
     */
    headerPadding?: SpaceStep | Partial<Record<Breakpoint, SpaceStep>>;
    /** Least height of the header row in px (48 beside md controls). Default 40, as before. */
    headerMinHeight?: number;
    /** The body scrolls (auto, default) or clips (hidden: a chart that sizes itself to the body). */
    bodyOverflow?: "auto" | "hidden";
    children: React.ReactNode;
    className?: string;
}

/**
 * A bottom sheet docked over the map (charts, a results table): a top divider, a header row, and a body that fills
 * the given height. It stacks at the theme's drawer level, below popovers, menus and dialogs. The body sits in an
 * ErrorBoundary, so a failing chart does not take the map down. Minimising switches the height at once (no animation
 * to or from `auto`). On close the app returns focus to the control that opened the dock. `position="static"` puts
 * the same chrome in the layout flow (a layout slot under the map) instead of over it.
 */
export function DockPanel({
    label,
    header,
    headerCenter,
    headerEnd,
    actions,
    height,
    minimised = false,
    onMinimisedChange,
    minimiseLabel = "Minimise",
    unmountWhenMinimised = false,
    onClose,
    closeLabel = "Close",
    actionSize = "sm",
    position = "fixed",
    offset,
    headerPadding,
    headerMinHeight,
    bodyOverflow = "auto",
    children,
    className,
}: DockPanelProps): React.ReactElement {
    const bodyId = React.useId();
    const docked = position !== "static";
    return (
        <Box
            component="section"
            aria-label={label}
            position={position}
            bottom={docked ? 0 : undefined}
            left={docked ? (offset?.left ?? 0) : undefined}
            right={docked ? (offset?.right ?? 0) : undefined}
            width={docked ? undefined : "100%"}
            zIndex={docked ? theme => theme.zIndex.drawer : undefined}
            display="flex"
            flexDirection="column"
            overflow="hidden"
            height={minimised ? "auto" : height}
            data-minimised={minimised || undefined}
            data-position={position}
            className={["vsui-dock-panel", className].filter(Boolean).join(" ")}
        >
            <DockPanelHeader
                start={header}
                center={headerCenter}
                end={headerEnd}
                actions={actions}
                minimised={minimised}
                onMinimisedChange={onMinimisedChange}
                minimiseLabel={minimiseLabel}
                onClose={onClose}
                closeLabel={closeLabel}
                actionSize={actionSize}
                bodyId={bodyId}
                padding={headerPadding}
                minHeight={headerMinHeight}
            />
            <Box id={bodyId} flex={1} minHeight={0} overflow={bodyOverflow} hidden={minimised} className="vsui-dock-body">
                {minimised && unmountWhenMinimised ? null : <ErrorBoundary>{children}</ErrorBoundary>}
            </Box>
        </Box>
    );
}
