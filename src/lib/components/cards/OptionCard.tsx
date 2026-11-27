import { ButtonBase, Stack, Typography } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import { SPACE } from "../../tokens";

export interface OptionCardProps {
    title: string;
    description?: string;
    icon?: IconName;
    selected: boolean;
    onClick: () => void;
    disabled?: boolean;
    className?: string;
}

/** Radio-style selectable card for picking a mode, export format, or data source. */
export function OptionCard({
    title,
    description,
    icon,
    selected,
    onClick,
    disabled,
    className,
}: OptionCardProps): React.ReactElement {
    return (
        <ButtonBase
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            onClick={onClick}
            disableRipple
            className={["vsui-option-card", selected && "vsui-selected", disabled && "vsui-disabled", className]
                .filter(Boolean)
                .join(" ")}
        >
            <Stack direction="row" spacing={SPACE.sm} alignItems="flex-start" width="100%" padding={SPACE.md}>
                {icon && (
                    <span className="vsui-option-icon">
                        <Icon name={icon} size="md" />
                    </span>
                )}
                <Stack spacing={0} flex={1} minWidth={0}>
                    <Typography variant="subtitle2" noWrap>
                        {title}
                    </Typography>
                    {description && (
                        <Typography variant="caption" color="text.secondary">
                            {description}
                        </Typography>
                    )}
                </Stack>
            </Stack>
        </ButtonBase>
    );
}
