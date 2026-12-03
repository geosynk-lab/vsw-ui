import { Box, Stack } from "@mui/material";
import * as React from "react";

import { EmptyState, ErrorState, LoadingState } from "../components/feedback";
import type { EmptyStateProps, ErrorStateProps } from "../components/feedback";
import { PanelBanner } from "../components/headers";
import { PanelHeader } from "../components/structure";
import type { PanelHeaderProps } from "../components/structure";
import { CONTENT_PADDING, SPACE } from "../tokens";
import type { PanelContent } from "../tokens";
import { useScrollEdges } from "./useScrollEdges";

export type PanelState = "ready" | "loading" | "empty" | "error";

export interface SidebarPanelProps extends Omit<PanelHeaderProps, "title"> {
    /** Optional panel title. Omit `title`, `subtitle`, `actions`, and `onBack` to render without a header. */
    title?: string;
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
    /**
     * What the body holds, so its padding puts text on the panel gutter: `"list"` (ListRow, GroupTree),
     * `"cards"` (ItemCard), `"form"` (fields and text, default), `"table"` (a full-bleed table or map, no padding).
     */
    content?: PanelContent;
    /** @deprecated Use `content` (`dense` is "list", `normal` is "form", `none` is "table"). */
    padding?: "none" | "dense" | "normal";
    /**
     * Make the panel a size container, so vsw-ui layouts follow the panel's width (inline labels go above their
     * control in a narrow panel). Only when the panel gets its width from its parent (a host panel, a fixed column),
     * never from its content: a container cannot be sized by what is inside it.
     */
    responsive?: boolean;
    children?: React.ReactNode;
}

/**
 * The standard side panel: optional PanelHeader (or PanelBanner) → Toolbar → scrolling body → ButtonBar footer.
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
    content = "form",
    padding,
    responsive,
    children,
    className,
    ...header
}: SidebarPanelProps): React.ReactElement {
    const bodyRef = React.useRef<HTMLDivElement | null>(null);
    const { edges, onScroll } = useScrollEdges(bodyRef);
    const hasHeader = Boolean(header.title || header.subtitle || header.actions || header.onBack);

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
        <Stack
            height="100%"
            minHeight={0}
            overflow="hidden"
            data-scrolled-top={edges.top ? "true" : undefined}
            data-responsive={responsive || undefined}
            data-scrolled-bottom={edges.bottom ? "true" : undefined}
            className={["vsui-sidebar-panel", className].filter(Boolean).join(" ")}
        >
            {hasHeader &&
                (headerVariant === "banner" ? (
                    <Stack flexShrink={0} paddingX={SPACE.lg} paddingTop={SPACE.lg} paddingBottom={SPACE.sm}>
                        <PanelBanner
                            title={header.title ?? ""}
                            subtitle={header.subtitle}
                            icon={header.icon}
                            onBack={header.onBack}
                            backLabel={backLabel}
                            actions={header.actions}
                        />
                    </Stack>
                ) : (
                    <PanelHeader {...header} title={header.title ?? ""} />
                ))}
            {toolbar && <Box className="vsui-panel-toolbar">{toolbar}</Box>}
            <Stack
                ref={bodyRef}
                onScroll={onScroll}
                flex={1}
                minHeight={0}
                padding={padding === "none" ? 0 : padding === "dense" ? SPACE.sm : padding === "normal" ? SPACE.lg : CONTENT_PADDING[content]}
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
