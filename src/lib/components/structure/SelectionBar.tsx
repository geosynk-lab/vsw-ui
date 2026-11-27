import { Stack, Typography } from "@mui/material";
import type * as React from "react";

import { SPACE } from "../../tokens";
import { IconButton } from "../IconButton";

export interface SelectionBarProps {
    /** Number of selected items. Renders nothing when <= 0. */
    count: number;
    /** Label after the count. Default "selected". */
    label?: string;
    onClear?: () => void;
    clearLabel?: string;
    /** Bulk actions rendered on the trailing side (Zoom, Export, Delete). */
    children?: React.ReactNode;
    className?: string;
}

/** Compact contextual bulk-action bar shown when rows or cards are selected. */
export function SelectionBar({
    count,
    label = "selected",
    onClear,
    clearLabel = "Clear selection",
    children,
    className,
}: SelectionBarProps): React.ReactElement | null {
    if (count <= 0) return null;
    return (
        <Stack
            role="region"
            aria-label="Selection actions"
            direction="row"
            alignItems="center"
            spacing={SPACE.sm}
            useFlexGap
            flexWrap="wrap"
            className={["vsui-selection-bar", className].filter(Boolean).join(" ")}
        >
            <Stack direction="row" alignItems="center" spacing={SPACE.xs} flex={1} minWidth={0}>
                {onClear && <IconButton icon="close" label={clearLabel} size="sm" onClick={onClear} />}
                <Typography variant="body2" noWrap className="vsui-selection-count">
                    {`${count} ${label}`}
                </Typography>
            </Stack>
            {children && (
                <Stack direction="row" alignItems="center" spacing={SPACE.xs} useFlexGap flexWrap="wrap">
                    {children}
                </Stack>
            )}
        </Stack>
    );
}
