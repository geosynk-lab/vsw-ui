import { Stack, Tooltip, Typography } from "@mui/material";
import type * as React from "react";

import { SPACE } from "../../tokens";

export interface RichTooltipProps {
    /** Bold first line ("Layer AC14", "CH 1450–1600"). */
    title?: string;
    /** The body: text, a KeyValueList, a StatusBadge row. Strings are drawn as body text. */
    content: React.ReactNode;
    /** The element it describes. It must take a ref and keyboard focus (a button, a focusable segment). */
    children: React.ReactElement;
    /**
     * The pointer can move into the card to read or select its text. Default false: it closes on leave. Tooltip
     * content is never actionable, even when interactive: keyboard users cannot reach it. For buttons or links in a
     * floating card use PopoverPanel.
     */
    interactive?: boolean;
    placement?: "top" | "bottom" | "left" | "right";
    /** Controlled open state (optional). */
    open?: boolean;
    onOpen?: () => void;
    onClose?: () => void;
}

/**
 * A light card tooltip with a title and rich content, for details on hover or focus (a chainage segment, a chart
 * mark). Use the plain MUI `Tooltip` for a one-line hint; TruncatedText for cut text.
 */
export function RichTooltip({ title, content, children, interactive = false, placement = "top", open, onOpen, onClose }: RichTooltipProps): React.ReactElement {
    const card = (
        <Stack spacing={SPACE.xs}>
            {title && (
                <Typography variant="subtitle2" component="div">
                    {title}
                </Typography>
            )}
            {typeof content === "string" ? (
                <Typography variant="caption" component="div" color="text.secondary">
                    {content}
                </Typography>
            ) : (
                content
            )}
        </Stack>
    );
    return (
        <Tooltip
            title={card}
            placement={placement}
            arrow
            enterTouchDelay={0}
            disableInteractive={!interactive}
            open={open}
            onOpen={onOpen}
            onClose={onClose}
            slotProps={{ tooltip: { className: "vsui-rich-tooltip" }, arrow: { className: "vsui-rich-tooltip-arrow" } }}
        >
            {children}
        </Tooltip>
    );
}
