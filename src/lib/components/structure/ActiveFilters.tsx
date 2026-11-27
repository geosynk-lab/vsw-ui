import { Stack } from "@mui/material";
import type * as React from "react";

import { SPACE } from "../../tokens";
import { Button } from "../Button";
import { Chip } from "../tags";

export interface ActiveFilterItem {
    key: string;
    label: string;
    value?: string;
}

export interface ActiveFiltersProps {
    items: readonly ActiveFilterItem[];
    onRemove: (key: string) => void;
    onClearAll?: () => void;
    clearLabel?: string;
    className?: string;
}

/** Removable active-filter chips paired with a low-emphasis "Clear all" action. Renders nothing when empty. */
export function ActiveFilters({
    items,
    onRemove,
    onClearAll,
    clearLabel = "Clear all",
    className,
}: ActiveFiltersProps): React.ReactElement | null {
    if (items.length === 0) return null;
    return (
        <Stack
            direction="row"
            spacing={SPACE.xs}
            alignItems="center"
            useFlexGap
            flexWrap="wrap"
            className={["vsui-active-filters", className].filter(Boolean).join(" ")}
        >
            {items.map(item => (
                <Chip
                    key={item.key}
                    label={item.value ? `${item.label}: ${item.value}` : item.label}
                    onRemove={() => onRemove(item.key)}
                />
            ))}
            {onClearAll && items.length > 1 && (
                <Button variant="ghost" size="sm" onClick={onClearAll}>
                    {clearLabel}
                </Button>
            )}
        </Stack>
    );
}
