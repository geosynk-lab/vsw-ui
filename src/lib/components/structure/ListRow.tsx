import { ButtonBase, Stack, Typography } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";
import type { IconProp } from "../../icons";
import { SPACE } from "../../tokens";

export interface ListRowProps {
    title: string;
    /** Second line: ids, dates, counts. */
    meta?: string;
    /** Icon on the left (registry name or custom ReactElement). */
    icon?: IconProp;
    /** Any element on the left instead of an icon (avatar, swatch). */
    leading?: React.ReactNode;
    /** Badges on the right (StatusBadge). */
    badges?: React.ReactNode;
    /** IconButtons on the right. They do not trigger onClick. */
    actions?: React.ReactNode;
    onClick?: () => void;
    selected?: boolean;
    disabled?: boolean;
    /** sm (36px, dense) · md (48px, default). */
    density?: "sm" | "md";
    className?: string;
}

/** One item in a list. Clickable when onClick is given. Replaces hand-built ButtonBase rows. */
export function ListRow({ title, meta, icon, leading, badges, actions, onClick, selected, disabled, density = "md", className }: ListRowProps): React.ReactElement {
    const classes = ["vsui-list-row", onClick && "vsui-clickable", selected && "vsui-selected", disabled && "vsui-disabled", className]
        .filter(Boolean)
        .join(" ");
    const body = (
        <Stack direction="row" alignItems="center" spacing={SPACE.md} flex={1} minWidth={0} paddingX={SPACE.sm} minHeight={density === "md" ? 48 : 36}>
            {(leading ?? icon) && <span className="vsui-row-leading">{leading ?? (icon && <Icon name={icon} size="md" />)}</span>}
            <Stack flex={1} minWidth={0}>
                <Typography variant="body2" noWrap title={title}>
                    {title}
                </Typography>
                {meta && (
                    <Typography variant="caption" className="vsui-row-meta" noWrap title={meta}>
                        {meta}
                    </Typography>
                )}
            </Stack>
            {badges && (
                <Stack direction="row" spacing={SPACE.xs}>
                    {badges}
                </Stack>
            )}
        </Stack>
    );
    return (
        <Stack direction="row" alignItems="center" className={classes} aria-selected={onClick ? selected : undefined}>
            {onClick ? (
                <ButtonBase onClick={onClick} disabled={disabled} disableRipple className="vsui-row-hit">
                    {body}
                </ButtonBase>
            ) : (
                body
            )}
            {actions && (
                <Stack direction="row" spacing={SPACE.xs} paddingRight={SPACE.xs}>
                    {actions}
                </Stack>
            )}
        </Stack>
    );
}
