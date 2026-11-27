import { Stack, Typography } from "@mui/material";
import type * as React from "react";

import { SPACE } from "../../tokens";
import { IconButton } from "../IconButton";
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
        <Stack direction="row" alignItems="center" spacing={SPACE.sm} paddingX={SPACE.lg} paddingY={SPACE.md} className={["vsui-panel-header", className].filter(Boolean).join(" ")}>
            {onBack && <IconButton icon="previous" label="Back" onClick={onBack} />}
            {icon && !iconEnd && <PanelIcon icon={icon} size="sm" />}
            <Stack flex={1} minWidth={0}>
                <Typography variant="subtitle1" component="h2" noWrap title={title}>
                    {title}
                </Typography>
                {subtitle && (
                    <Typography variant="caption" className="vsui-panel-subtitle" noWrap title={subtitle}>
                        {subtitle}
                    </Typography>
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
