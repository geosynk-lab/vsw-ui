import { Box, ButtonBase, Collapse, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import type { IconProp } from "../../icons";
import { CONTROL_HEIGHT, SPACE, SPACE_ROLE } from "../../tokens";

export interface SectionProps {
    title: string;
    /** An icon before the title (registry name or a lucide element). */
    icon?: IconProp;
    /** Number of items, shown after the title. */
    count?: number;
    /** Controls on the right of the header (an IconButton or a ghost Button). */
    action?: React.ReactNode;
    /** Collapsible when given. */
    defaultOpen?: boolean;
    /** Controlled open state. */
    open?: boolean;
    onToggle?: (open: boolean) => void;
    /** Collapsible only: keep the body at the header's left edge instead of indenting it under the title (lists, full-width tables). */
    flush?: boolean;
    children: React.ReactNode;
    className?: string;
}

/** A titled, optionally collapsible group inside a panel. Replaces hand-built ButtonBase group headers. */
export function Section({ title, icon, count, action, defaultOpen, open, onToggle, flush, children, className }: SectionProps): React.ReactElement {
    const collapsible = defaultOpen !== undefined || open !== undefined;
    const [inner, setInner] = React.useState(defaultOpen ?? true);
    const isOpen = open ?? inner;
    const id = React.useId();
    const toggle = (): void => {
        setInner(!isOpen);
        onToggle?.(!isOpen);
    };

    const heading = (
        <>
            {collapsible && (
                <span className="vsui-section-chevron">
                    <Icon name="expand" size="sm" />
                </span>
            )}
            {icon && (
                <span className="vsui-section-icon" aria-hidden>
                    <Icon name={icon} size="sm" />
                </span>
            )}
            <Typography variant="subtitle1" component="span" flex={1}>
                {title}
                {count !== undefined && <span className="vsui-section-count"> · {count}</span>}
            </Typography>
        </>
    );

    const body = (
        <Box paddingTop={SPACE.xs} className="vsui-section-body">
            {children}
        </Box>
    );

    return (
        <Stack className={["vsui-section", collapsible && "vsui-section-collapsible", collapsible && flush && "vsui-section-flush", className].filter(Boolean).join(" ")}>
            <Stack direction="row" alignItems="center" spacing={SPACE.xs} minHeight={CONTROL_HEIGHT.md}>
                {collapsible ? (
                    <ButtonBase
                        className="vsui-section-header vsui-clickable"
                        aria-expanded={isOpen}
                        aria-controls={id}
                        onClick={toggle}
                        disableRipple
                    >
                        <Stack direction="row" alignItems="center" spacing={SPACE.xs} flex={1} paddingX={SPACE_ROLE.rowInset} minHeight={CONTROL_HEIGHT.md}>
                            {heading}
                        </Stack>
                    </ButtonBase>
                ) : (
                    <Stack direction="row" alignItems="center" spacing={SPACE.xs} flex={1} paddingX={SPACE_ROLE.rowInset} className="vsui-section-header">
                        {heading}
                    </Stack>
                )}
                {action}
            </Stack>
            {collapsible ? (
                <Collapse in={isOpen} id={id}>
                    {body}
                </Collapse>
            ) : (
                body
            )}
        </Stack>
    );
}
