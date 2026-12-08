import { Box, ButtonBase, Collapse, Stack, Tooltip, Typography } from "@mui/material";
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
    /** The header reads as disabled and does not toggle; the body stays collapsed. `action` stays interactive (put the on / off control there). */
    disabled?: boolean;
    /** With `disabled`: a tooltip on the header saying why or how to enable it ("Turn on with the eye to edit"). */
    disabledHint?: string;
    children: React.ReactNode;
    className?: string;
}

/** A titled, optionally collapsible group inside a panel. Replaces hand-built ButtonBase group headers. */
export function Section({ title, icon, count, action, defaultOpen, open, onToggle, flush, disabled, disabledHint, children, className }: SectionProps): React.ReactElement {
    const collapsible = defaultOpen !== undefined || open !== undefined || !!disabled;
    const [inner, setInner] = React.useState(defaultOpen ?? true);
    const isOpen = !disabled && (open ?? inner);
    const id = React.useId();
    const toggle = (): void => {
        if (disabled) return;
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

    const header = collapsible ? (
        <ButtonBase
            className={disabled ? "vsui-section-header" : "vsui-section-header vsui-clickable"}
            aria-expanded={isOpen}
            aria-controls={id}
            aria-disabled={disabled || undefined}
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
    );

    const body = (
        <Box paddingTop={SPACE.xs} className="vsui-section-body">
            {children}
        </Box>
    );

    return (
        <Stack className={["vsui-section", disabled && "vsui-section-disabled", collapsible && "vsui-section-collapsible", collapsible && flush && "vsui-section-flush", className].filter(Boolean).join(" ")}>
            <Stack direction="row" alignItems="center" spacing={SPACE.xs} minHeight={CONTROL_HEIGHT.md}>
                {disabled && disabledHint ? (
                    <Tooltip title={disabledHint} placement="top" arrow>
                        <Box display="flex" flex={1} minWidth={0}>
                            {header}
                        </Box>
                    </Tooltip>
                ) : (
                    header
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
