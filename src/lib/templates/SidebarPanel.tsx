import { Stack } from "@mui/material";
import type * as React from "react";

import { EmptyState, ErrorState, LoadingState } from "../components/feedback";
import type { EmptyStateProps, ErrorStateProps } from "../components/feedback";
import { PanelBanner } from "../components/headers";
import { PanelHeader } from "../components/structure";
import type { PanelHeaderProps } from "../components/structure";
import { SPACE } from "../tokens";

export type PanelState = "ready" | "loading" | "empty" | "error";

export interface SidebarPanelProps extends PanelHeaderProps {
    /** Use `"banner"` to render a branded yellow PanelBanner instead of PanelHeader. Default `"header"`. */
    headerVariant?: "header" | "banner";
    /** Accessible label for the back button when `headerVariant="banner"` and `onBack` is set. */
    backLabel?: string;
    /** A Toolbar (search + filters) under the header. */
    toolbar?: React.ReactNode;
    /** Which view the body shows. `ready` shows children. */
    state?: PanelState;
    loadingLabel?: string;
    empty?: EmptyStateProps;
    error?: ErrorStateProps;
    /** A ButtonBar pinned to the bottom. */
    footer?: React.ReactNode;
    /** Body padding; `dense` (8px) for ListRow, `normal` (16px, default), `none` (0) when outer shell pads. */
    padding?: "none" | "dense" | "normal";
    children?: React.ReactNode;
}

/**
 * The standard side panel: PanelHeader (or PanelBanner) → Toolbar → scrolling body → ButtonBar footer.
 * Loading, empty and error views are built in, so every panel shows them the same way.
 */
export function SidebarPanel({
    headerVariant = "header",
    backLabel,
    toolbar,
    state = "ready",
    loadingLabel,
    empty = { title: "Nothing here yet" },
    error = {},
    footer,
    padding = "normal",
    children,
    className,
    ...header
}: SidebarPanelProps): React.ReactElement {
    const body =
        state === "loading" ? (
            <LoadingState variant="skeleton" label={loadingLabel} />
        ) : state === "empty" ? (
            <EmptyState {...empty} />
        ) : state === "error" ? (
            <ErrorState {...error} />
        ) : (
            children
        );
    return (
        <Stack height="100%" minHeight={0} className={["vsui-sidebar-panel", className].filter(Boolean).join(" ")}>
            {headerVariant === "banner" ? (
                <Stack paddingX={SPACE.lg} paddingTop={SPACE.lg} paddingBottom={SPACE.sm}>
                    <PanelBanner
                        title={header.title}
                        subtitle={header.subtitle}
                        icon={header.icon}
                        onBack={header.onBack}
                        backLabel={backLabel}
                        actions={header.actions}
                    />
                </Stack>
            ) : (
                <PanelHeader {...header} />
            )}
            {toolbar}
            <Stack
                flex={1}
                minHeight={0}
                overflow="auto"
                padding={padding === "none" ? 0 : padding === "dense" ? SPACE.sm : SPACE.lg}
                spacing={SPACE.lg}
                className="vsui-panel-body"
            >
                {body}
            </Stack>
            {footer && (
                <Stack paddingX={SPACE.lg} paddingY={SPACE.md} className="vsui-panel-footer">
                    {footer}
                </Stack>
            )}
        </Stack>
    );
}
