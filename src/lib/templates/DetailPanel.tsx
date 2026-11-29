import { Stack } from "@mui/material";
import type * as React from "react";

import { EmptyState, ErrorState, LoadingState } from "../components/feedback";
import type { EmptyStateProps, ErrorStateProps } from "../components/feedback";
import { PanelBanner } from "../components/headers";
import type { PanelIconSource } from "../components/headers";
import { PanelHeader, Tabs } from "../components/structure";
import type { TabItem } from "../components/structure";
import { SPACE } from "../tokens";
import type { PanelState } from "./SidebarPanel";

export interface DetailPanelProps<T extends string> {
    title: string;
    subtitle?: string;
    /** Optional icon for `headerVariant="banner"` (or PanelHeader). */
    icon?: PanelIconSource;
    /** Use `"banner"` to render a branded yellow PanelBanner instead of PanelHeader. Default `"header"`. */
    headerVariant?: "header" | "banner";
    onBack: () => void;
    backLabel?: string;
    actions?: React.ReactNode;
    /** Badges under the title (status, type). */
    badges?: React.ReactNode;
    tabs?: TabItem<NoInfer<T>>[];
    tab?: T;
    onTabChange?: (value: NoInfer<T>) => void;
    /** Which view the body shows. `ready` shows children. */
    state?: PanelState;
    loadingLabel?: string;
    empty?: EmptyStateProps;
    error?: ErrorStateProps;
    footer?: React.ReactNode;
    /** Usually a stack of Section. */
    children: React.ReactNode;
    className?: string;
}

/** One item's details after drilling in from a list: back, title, badges, optional tabs, sections. */
export function DetailPanel<T extends string>({
    title,
    subtitle,
    icon,
    headerVariant = "header",
    onBack,
    backLabel,
    actions,
    badges,
    tabs,
    tab,
    onTabChange,
    state = "ready",
    loadingLabel,
    empty = { title: "Nothing here yet" },
    error = {},
    footer,
    children,
    className,
}: DetailPanelProps<T>): React.ReactElement {
    const body =
        state === "loading" ? (
            <LoadingState variant="spinner" label={loadingLabel} />
        ) : state === "empty" ? (
            <EmptyState {...empty} />
        ) : state === "error" ? (
            <ErrorState {...error} />
        ) : (
            children
        );

    return (
        <Stack height="100%" minHeight={0} className={["vsui-detail-panel", className].filter(Boolean).join(" ")}>
            {headerVariant === "banner" ? (
                <Stack paddingX={SPACE.lg} paddingTop={SPACE.lg} paddingBottom={SPACE.sm}>
                    <PanelBanner title={title} subtitle={subtitle} icon={icon} onBack={onBack} backLabel={backLabel} actions={actions} />
                </Stack>
            ) : (
                <PanelHeader title={title} subtitle={subtitle} icon={icon} onBack={onBack} actions={actions} />
            )}
            {badges && (
                <Stack direction="row" spacing={SPACE.xs} paddingX={SPACE.lg} paddingTop={SPACE.sm} useFlexGap flexWrap="wrap">
                    {badges}
                </Stack>
            )}
            {tabs && tab !== undefined && onTabChange && (
                <Stack paddingX={SPACE.sm} paddingTop={SPACE.xs}>
                    <Tabs label={`${title} sections`} tabs={tabs} value={tab} onChange={onTabChange} />
                </Stack>
            )}
            <Stack flex={1} minHeight={0} overflow="auto" padding={SPACE.lg} spacing={SPACE.lg} className="vsui-panel-body">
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
