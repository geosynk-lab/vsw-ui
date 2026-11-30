import { Stack } from "@mui/material";
import type * as React from "react";

import { SPACE, SPACE_ROLE } from "../../tokens";

export interface ButtonBarProps {
    /** Actions on the right: secondary first, then the one primary last. */
    children: React.ReactNode;
    /** Optional action on the left, set apart (e.g. a danger "Delete" in a dialog footer). */
    start?: React.ReactNode;
    /** Adds opaque panel surface, `flex-shrink: 0`, footer padding (`16px` × `12px`), and top hairline border for standalone footers. */
    inset?: boolean;
    className?: string;
}

/** The row of actions at the bottom of a dialog, form or panel. Order: [start] … [secondary] [primary]. */
export function ButtonBar({ children, start, inset = false, className }: ButtonBarProps): React.ReactElement {
    return (
        <Stack
            direction="row"
            alignItems="center"
            spacing={SPACE_ROLE.controlGap}
            useFlexGap
            flexWrap="wrap"
            paddingX={inset ? SPACE.lg : 0}
            paddingY={inset ? SPACE.md : 0}
            className={["vsui-button-bar", inset && "vsui-panel-footer", className].filter(Boolean).join(" ")}
        >
            {start}
            <Stack direction="row" spacing={SPACE_ROLE.controlGap} useFlexGap flexWrap="wrap" marginInlineStart="auto">
                {children}
            </Stack>
        </Stack>
    );
}

export default ButtonBar;
