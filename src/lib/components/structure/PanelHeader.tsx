import { Stack } from "@mui/material";
import type * as React from "react";

import { SPACE, SPACE_ROLE } from "../../tokens";
import { IconButton } from "../IconButton";
import { TruncatedText } from "../blocks/TruncatedText";
import { PanelIcon } from "../headers/PanelIcon";
import type { PanelIconSource } from "../headers/PanelIcon";

export interface PanelHeaderProps {
    title: string;
    subtitle?: string;
    /** Icon tile before the title (or after it with `iconEnd`). */
    icon?: PanelIconSource;
    iconEnd?: boolean;
    /** Shows a back button (drill-down views). */
    onBack?: () => void;
    /** IconButtons (ghost) on the right: refresh, more, close. At most three. */
    actions?: React.ReactNode;
    className?: string;
}

/** The top of every side panel and drill-down view. */
export function PanelHeader({ title, subtitle, icon, iconEnd, onBack, actions, className }: PanelHeaderProps): React.ReactElement {
    return (
        <Stack direction="row" alignItems="center" spacing={SPACE.sm} paddingX={SPACE_ROLE.gutter} paddingY={SPACE.md} className={["vsui-panel-header", className].filter(Boolean).join(" ")}>
            {onBack && <IconButton icon="previous" label="Back" onClick={onBack} />}
            {icon && !iconEnd && <PanelIcon icon={icon} size="sm" />}
            <Stack flex={1} minWidth={0}>
                <TruncatedText text={title} variant="subtitle1" component="h2">
                    {title}
                </TruncatedText>
                {subtitle && (
                    <TruncatedText text={subtitle} variant="caption" className="vsui-panel-subtitle">
                        {subtitle}
                    </TruncatedText>
                )}
            </Stack>
            {actions && (
                <Stack direction="row" spacing={SPACE.xs}>
                    {actions}
                </Stack>
            )}
            {icon && iconEnd && <PanelIcon icon={icon} size="sm" />}
        </Stack>
    );
}
