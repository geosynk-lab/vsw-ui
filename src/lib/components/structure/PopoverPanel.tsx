import { Popover, type PopoverOrigin, Stack } from "@mui/material";
import type * as React from "react";

import { SPACE } from "../../tokens";
import { IconButton } from "../IconButton";
import { TruncatedText } from "../blocks/TruncatedText";

export interface PopoverPanelProps {
    open: boolean;
    anchorEl: HTMLElement | null;
    onClose: () => void;
    title?: string;
    subtitle?: string;
    /** Width of the popover body in px (capped to viewport width). Default 260. */
    width?: number;
    anchorOrigin?: PopoverOrigin;
    transformOrigin?: PopoverOrigin;
    footer?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}

/** Standard anchored popover shell with optional header, padded body, and footer. */
export function PopoverPanel({
    open,
    anchorEl,
    onClose,
    title,
    subtitle,
    width = 260,
    anchorOrigin = { vertical: "bottom", horizontal: "left" },
    transformOrigin = { vertical: "top", horizontal: "left" },
    footer,
    children,
    className,
}: PopoverPanelProps): React.ReactElement {
    return (
        <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={onClose}
            anchorOrigin={anchorOrigin}
            transformOrigin={transformOrigin}
            className={["vsui-popover-panel", className].filter(Boolean).join(" ")}
        >
            <Stack width={width} maxWidth="calc(100vw - 32px)">
                {title && (
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={SPACE.sm}
                        paddingX={SPACE.md}
                        paddingY={SPACE.sm}
                        className="vsui-popover-header"
                    >
                        <Stack flex={1} minWidth={0}>
                            <TruncatedText text={title} variant="subtitle2">
                                {title}
                            </TruncatedText>
                            {subtitle && (
                                <TruncatedText text={subtitle} variant="caption" color="text.secondary">
                                    {subtitle}
                                </TruncatedText>
                            )}
                        </Stack>
                        <IconButton icon="close" label="Close" size="sm" onClick={onClose} />
                    </Stack>
                )}
                <Stack padding={SPACE.md} spacing={SPACE.sm}>
                    {children}
                </Stack>
                {footer && (
                    <Stack paddingX={SPACE.md} paddingY={SPACE.sm} className="vsui-popover-footer">
                        {footer}
                    </Stack>
                )}
            </Stack>
        </Popover>
    );
}
