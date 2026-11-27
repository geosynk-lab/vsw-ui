import { Stack } from "@mui/material";
import type * as React from "react";

import { PanelHeader } from "./PanelHeader";
import { SPACE } from "../../tokens";

export interface DrawerPanelProps {
    open: boolean;
    onClose: () => void;
    title: string;
    subtitle?: string;
    actions?: React.ReactNode;
    footer?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}

/**
 * In-panel slide-over sheet for filters, sorting, and grouping inside a 360px side panel.
 * Place inside a `position="relative"` container (such as SidebarPanel's wrapper).
 */
export function DrawerPanel({
    open,
    onClose,
    title,
    subtitle,
    actions,
    footer,
    children,
    className,
}: DrawerPanelProps): React.ReactElement | null {
    if (!open) return null;
    return (
        <Stack
            role="dialog"
            aria-label={title}
            height="100%"
            minHeight={0}
            className={["vsui-drawer-panel", className].filter(Boolean).join(" ")}
        >
            <PanelHeader title={title} subtitle={subtitle} onBack={onClose} actions={actions} />
            <Stack flex={1} minHeight={0} overflow="auto" padding={SPACE.lg} spacing={SPACE.md} className="vsui-panel-body">
                {children}
            </Stack>
            {footer && (
                <Stack paddingX={SPACE.lg} paddingY={SPACE.md} className="vsui-panel-footer">
                    {footer}
                </Stack>
            )}
        </Stack>
    );
}
