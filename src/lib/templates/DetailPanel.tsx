import { Stack } from "@mui/material";
import type * as React from "react";

import { PanelHeader, Tabs } from "../components/structure";
import type { TabItem } from "../components/structure";
import { SPACE } from "../tokens";

export interface DetailPanelProps<T extends string> {
    title: string;
    subtitle?: string;
    onBack: () => void;
    actions?: React.ReactNode;
    /** Badges under the title (status, type). */
    badges?: React.ReactNode;
    tabs?: TabItem<NoInfer<T>>[];
    tab?: T;
    onTabChange?: (value: NoInfer<T>) => void;
    footer?: React.ReactNode;
    /** Usually a stack of Section. */
    children: React.ReactNode;
    className?: string;
}

/** One item's details after drilling in from a list: back, title, badges, optional tabs, sections. */
export function DetailPanel<T extends string>({ title, subtitle, onBack, actions, badges, tabs, tab, onTabChange, footer, children, className }: DetailPanelProps<T>): React.ReactElement {
    return (
        <Stack height="100%" minHeight={0} className={["vsui-detail-panel", className].filter(Boolean).join(" ")}>
            <PanelHeader title={title} subtitle={subtitle} onBack={onBack} actions={actions} />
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
