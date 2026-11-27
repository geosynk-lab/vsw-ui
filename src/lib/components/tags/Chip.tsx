import { Chip as MuiChip } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";
import type { IconName } from "../../icons";

export interface ChipProps {
    label: string;
    icon?: IconName;
    /** Filter chips: on / off. Makes the chip clickable. */
    selected?: boolean;
    onClick?: () => void;
    /** Removable chips (active filters, picked items) show an × that calls this. */
    onRemove?: () => void;
    disabled?: boolean;
    className?: string;
}

/** A pill for a filter, a picked value or an active filter. For a status or count use StatusBadge. */
export function Chip({ label, icon, selected, onClick, onRemove, disabled, className }: ChipProps): React.ReactElement {
    return (
        <MuiChip
            label={label}
            icon={icon ? <Icon name={icon} size="sm" /> : undefined}
            onClick={onClick}
            onDelete={onRemove}
            deleteIcon={onRemove ? <Icon name="close" size="sm" title={`Remove ${label}`} /> : undefined}
            disabled={disabled}
            aria-pressed={onClick && selected !== undefined ? selected : undefined}
            className={["vsui-chip", selected && "vsui-chip-selected", className].filter(Boolean).join(" ")}
        />
    );
}
