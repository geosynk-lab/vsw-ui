import { Stack } from "@mui/material";
import type * as React from "react";

import { SPACE } from "../../tokens";
import { IconButton } from "../IconButton";
import { PanelIcon } from "./PanelIcon";
import type { PanelIconSource } from "./PanelIcon";
import { TruncatedText } from "../blocks/TruncatedText";

export interface PanelBannerProps {
    title: string;
    /** Small muted line above the title (record ID, reference number). */
    overline?: string;
    subtitle?: string;
    /** The panel's icon. Left of the title; moves to the right end when there is a back button. */
    icon?: PanelIconSource;
    /** Shows a back button on the left (drill-down / form views). */
    onBack?: () => void;
    backLabel?: string;
    /** IconButtons on the right. */
    actions?: React.ReactNode;
    className?: string;
}

/**
 * The brand header at the top of a widget or form (the yellow banner).
 * One per widget. Inside a panel, below it, use PanelHeader.
 */
export function PanelBanner({ title, overline, subtitle, icon, onBack, backLabel = "Back", actions, className }: PanelBannerProps): React.ReactElement {
    const iconEnd = Boolean(onBack);
    return (
        <Stack
            direction="row"
            alignItems="center"
            spacing={SPACE.sm}
            paddingLeft={iconEnd ? SPACE.sm : SPACE.md}
            paddingRight={SPACE.md}
            className={["vsui-banner", (subtitle || overline) && "vsui-banner-tall", overline && subtitle && "vsui-banner-xtall", className].filter(Boolean).join(" ")}
        >
            {onBack && <IconButton icon="previous" label={backLabel} onClick={onBack} variant="ghost" className="vsui-on-brand" />}
            {icon && !iconEnd && <PanelIcon icon={icon} size="sm" />}
            <Stack flex={1} minWidth={0}>
                {overline && (
                    <TruncatedText text={overline} variant="caption" component="div" className="vsui-banner-overline">
                        {overline}
                    </TruncatedText>
                )}
                <TruncatedText text={title} variant="subtitle1" component="h2" className="vsui-banner-title">
                    {title}
                </TruncatedText>
                {subtitle && (
                    <TruncatedText text={subtitle} variant="caption" component="div" className="vsui-banner-subtitle">
                        {subtitle}
                    </TruncatedText>
                )}
            </Stack>
            {actions && (
                <Stack direction="row" spacing={SPACE.xs} className="vsui-on-brand-group">
                    {actions}
                </Stack>
            )}
            {icon && iconEnd && <PanelIcon icon={icon} size="sm" />}
        </Stack>
    );
}
