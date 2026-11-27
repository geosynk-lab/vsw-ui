import { Stack } from "@mui/material";
import type * as React from "react";

import { SPACE, SPACE_ROLE } from "../../tokens";

export interface ToolbarProps {
    /** Usually a SearchField; it takes the free space. */
    children: React.ReactNode;
    /** Controls on the right: filter / sort / view IconButtons or a ToggleGroup. */
    end?: React.ReactNode;
    /** A line under the toolbar (when a list follows directly). */
    divided?: boolean;
    className?: string;
}

/** The row under a PanelHeader: search on the left, view controls on the right. */
export function Toolbar({ children, end, divided, className }: ToolbarProps): React.ReactElement {
    return (
        <Stack
            direction="row"
            alignItems="center"
            spacing={SPACE_ROLE.controlGap}
            useFlexGap
            flexWrap="wrap"
            paddingX={SPACE.lg}
            paddingY={SPACE.sm}
            className={["vsui-toolbar", divided && "vsui-toolbar-divided", className].filter(Boolean).join(" ")}
        >
            <Stack flex={1} minWidth={140} direction="row" spacing={SPACE_ROLE.controlGap} alignItems="center">
                {children}
            </Stack>
            {end && (
                <Stack direction="row" spacing={SPACE.xs} alignItems="center">
                    {end}
                </Stack>
            )}
        </Stack>
    );
}
