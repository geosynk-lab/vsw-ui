import { Box, Stack } from "@mui/material";
import * as React from "react";

import { PanelHeader } from "./PanelHeader";
import { SPACE } from "../../tokens";
import { IconButton } from "../IconButton";

export interface DrawerPanelProps {
    open: boolean;
    onClose: () => void;
    title: string;
    subtitle?: string;
    /**
     * - `"full"` (default) — full-width in-panel sheet (filters, sort, grouping).
     * - `"left"` / `"right"` — slide-out drawer menu with dimmed backdrop that closes on outside click.
     */
    side?: "full" | "left" | "right";
    actions?: React.ReactNode;
    footer?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * In-panel slide-over sheet or slide-out navigation drawer menu inside a side panel.
 * Place inside a `position="relative"` container (such as SidebarPanel's wrapper).
 */
export function DrawerPanel({
    open,
    onClose,
    title,
    subtitle,
    side = "full",
    actions,
    footer,
    children,
    className,
}: DrawerPanelProps): React.ReactElement | null {
    const drawerRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (!open) return;
        const drawer = drawerRef.current;
        const parent = drawer?.parentElement;
        const prevFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;

        const siblings = parent
            ? Array.from(parent.children).filter((el): el is HTMLElement => el !== drawer && el instanceof HTMLElement)
            : [];
        const prevInert = siblings.map(el => el.inert);
        siblings.forEach(el => {
            el.inert = true;
        });

        drawer?.focus();

        // aria-modal promises that nothing outside the drawer is reachable, so Tab wraps inside it.
        const handleKeyDown = (e: KeyboardEvent): void => {
            if (e.key === "Escape") {
                e.stopPropagation();
                onClose();
                return;
            }
            if (e.key !== "Tab" || !drawer) return;
            const focusables = Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(el => !el.closest("[inert]"));
            if (focusables.length === 0) {
                e.preventDefault();
                drawer.focus();
                return;
            }
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            const active = document.activeElement;
            const outside = !(active instanceof Node) || !drawer.contains(active);
            if (e.shiftKey && (active === first || active === drawer || outside)) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && (active === last || outside)) {
                e.preventDefault();
                first.focus();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            siblings.forEach((el, idx) => {
                el.inert = prevInert[idx];
            });
            if (prevFocused?.isConnected) prevFocused.focus();
        };
    }, [open, onClose]);

    if (!open) return null;

    const isSide = side !== "full";
    const header = isSide ? (
        <PanelHeader
            title={title}
            subtitle={subtitle}
            actions={
                <>
                    {actions}
                    <IconButton icon="close" label="Close menu" onClick={onClose} />
                </>
            }
        />
    ) : (
        <PanelHeader title={title} subtitle={subtitle} onBack={onClose} actions={actions} />
    );

    const sheet = (
        <Stack
            ref={isSide ? undefined : drawerRef}
            tabIndex={isSide ? undefined : -1}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            height="100%"
            minHeight={0}
            className={["vsui-drawer-panel", isSide && `vsui-drawer-side vsui-drawer-${side}`, className].filter(Boolean).join(" ")}
        >
            {header}
            <Stack flex={1} minHeight={0} overflow="auto" padding={isSide ? SPACE.sm : SPACE.lg} spacing={isSide ? SPACE.xs : SPACE.md} className="vsui-panel-body">
                {children}
            </Stack>
            {footer && (
                <Stack paddingX={SPACE.lg} paddingY={SPACE.md} className="vsui-panel-footer">
                    {footer}
                </Stack>
            )}
        </Stack>
    );

    if (!isSide) return sheet;

    return (
        <Box ref={drawerRef} tabIndex={-1} className={`vsui-drawer-backdrop vsui-drawer-align-${side}`}>
            <Box className="vsui-drawer-scrim" aria-hidden onClick={onClose} />
            {sheet}
        </Box>
    );
}
