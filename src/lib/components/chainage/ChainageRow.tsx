import { Box, ButtonBase, Collapse, Stack } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import { SPACE, SPACE_ROLE } from "../../tokens";
import { TruncatedText } from "../blocks/TruncatedText";

export interface ChainageRowProps {
    title: string;
    /** Second line under the title ("40 mm", "6 lots"). */
    subtitle?: string;
    /**
     * track (default): a label and one ChainageTrack (the children).
     * group: a heading row with a dashed rule along the track column; the children are the rows of the group and
     * collapse when `open` / `onToggle` is given.
     * subgroup: a track row indented under a group.
     */
    variant?: "track" | "group" | "subgroup";
    /** Width of the label column in px. Use the same value on every row, the ChainageRuler and ChainageMarkers. */
    labelWidth: number;
    /** group only: open state (collapsible when `open` or `onToggle` is given; uncontrolled starts open). */
    open?: boolean;
    onToggle?: (open: boolean) => void;
    children?: React.ReactNode;
    className?: string;
}

/** One row of a chainage chart: a label column with a separator, then the track area. */
export function ChainageRow({ title, subtitle, variant = "track", labelWidth, open, onToggle, children, className }: ChainageRowProps): React.ReactElement {
    const group = variant === "group";
    const collapsible = group && (open !== undefined || onToggle !== undefined);
    const [inner, setInner] = React.useState(true);
    const isOpen = open ?? inner;
    const bodyId = React.useId();
    const toggle = (): void => {
        setInner(!isOpen);
        onToggle?.(!isOpen);
    };
    const style = { "--vsui-chainage-label-w": `${labelWidth}px` } as React.CSSProperties;

    const titles = (
        <Stack minWidth={0} flex={1}>
            <TruncatedText text={title} variant={group ? "subtitle2" : "caption"} component="div" focusable={!collapsible} />
            {subtitle && <TruncatedText text={subtitle} variant="micro" color="text.secondary" component="div" focusable={!collapsible} />}
        </Stack>
    );
    const label = collapsible ? (
        <ButtonBase disableRipple className="vsui-chainage-row-toggle" aria-expanded={isOpen} aria-controls={bodyId} onClick={toggle}>
            <Stack direction="row" alignItems="center" spacing={SPACE.xs} flex={1} minWidth={0} paddingX={SPACE_ROLE.rowInset}>
                <Box component="span" className="vsui-chainage-row-chevron" display="inline-flex">
                    <Icon name="expand" size="sm" />
                </Box>
                {titles}
            </Stack>
        </ButtonBase>
    ) : (
        <Stack direction="row" alignItems="center" minWidth={0} paddingX={SPACE_ROLE.rowInset}>
            {titles}
        </Stack>
    );

    const head = (
        <Box className="vsui-chainage-row" data-variant={variant} style={style}>
            <Box className="vsui-chainage-row-label">{label}</Box>
            <Box className="vsui-chainage-row-track">{group ? <Box className="vsui-chainage-row-rule" aria-hidden /> : children}</Box>
        </Box>
    );
    if (!group) return <Box className={className}>{head}</Box>;
    return (
        <Box className={["vsui-chainage-group", className].filter(Boolean).join(" ")} role="group" aria-label={title}>
            {head}
            {collapsible ? (
                <Collapse in={isOpen} id={bodyId}>
                    {children}
                </Collapse>
            ) : (
                children
            )}
        </Box>
    );
}
