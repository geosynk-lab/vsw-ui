import { ButtonBase, Collapse, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import { SPACE } from "../../tokens";
import { PanelIcon } from "../headers/PanelIcon";
import type { PanelIconSource } from "../headers/PanelIcon";
import type { BadgeTone } from "../tags";
import { HighlightText } from "./HighlightText";

export interface ItemCardProps {
    /** Main line. */
    title: string;
    /** Bold code before the title (lot / package id). */
    code?: string;
    /** Second line (caption). */
    subtitle?: string;
    /** Third line (caption, muted): chainage, dates, counts. */
    meta?: string;
    /** Status line above the title: a coloured dot and text. */
    status?: { label: string; tone: BadgeTone };
    /** Icon tile on the left. */
    icon?: PanelIconSource;
    /** Colour swatch on the left (layer / lot colour). */
    swatch?: string;
    /** StatusBadges at the top right. */
    badges?: React.ReactNode;
    /** IconButtons at the right. They never trigger the card's click. */
    actions?: React.ReactNode;
    /** A small indicator icon at the far right (e.g. has geometry). */
    indicator?: IconName;
    /** Search text to highlight in code, title and subtitle. */
    highlight?: string;
    onClick?: () => void;
    selected?: boolean;
    disabled?: boolean;
    /** Content shown when the card is expanded. With children and no onClick, a click toggles it. */
    children?: React.ReactNode;
    expanded?: boolean;
    defaultExpanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    /** compact: tighter padding, one line of text max per row. */
    density?: "compact" | "normal";
    className?: string;
}

/**
 * A card in a list (lots, packages, files, punch items). Lines follow the props:
 * title → 1 line; + subtitle → 2; + status or meta → 3.
 */
export function ItemCard(props: ItemCardProps): React.ReactElement {
    const { title, code, subtitle, meta, status, icon, swatch, badges, actions, indicator, highlight, onClick, selected, disabled, children, density = "normal", className } = props;
    const [innerOpen, setInnerOpen] = React.useState(props.defaultExpanded ?? false);
    const expandable = children !== undefined;
    const open = props.expanded ?? innerOpen;
    const toggle = (): void => {
        setInnerOpen(!open);
        props.onExpandedChange?.(!open);
    };
    const handleClick = onClick ?? (expandable ? toggle : undefined);
    const bodyId = React.useId();

    const classes = [
        "vsui-item-card",
        `vsui-density-${density}`,
        handleClick && "vsui-clickable",
        selected && "vsui-selected",
        disabled && "vsui-disabled",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const head = (
        <Stack direction="row" spacing={SPACE.md} alignItems="flex-start" flex={1} minWidth={0} padding={density === "compact" ? SPACE.sm : SPACE.md}>
            {swatch && <span className="vsui-swatch-dot" aria-hidden style={{ "--vsui-swatch": swatch } as React.CSSProperties} />}
            {icon && <PanelIcon icon={icon} size="sm" />}
            <Stack flex={1} minWidth={0} spacing={0}>
                {status && (
                    <span className={`vsui-card-status vsui-tone-${status.tone}`}>
                        <span className="vsui-status-dot" aria-hidden />
                        {status.label}
                    </span>
                )}
                <Typography variant="body2" component="div" noWrap title={code ? `${code} ${title}` : title} className="vsui-card-title">
                    {code && (
                        <span className="vsui-card-code">
                            <HighlightText text={code} query={highlight} />{" "}
                        </span>
                    )}
                    <HighlightText text={title} query={highlight} />
                </Typography>
                {subtitle && (
                    <Typography variant="caption" component="div" noWrap={density === "compact"} title={density === "compact" ? subtitle : undefined} className="vsui-card-subtitle">
                        <HighlightText text={subtitle} query={highlight} />
                    </Typography>
                )}
                {meta && (
                    <Typography variant="caption" component="div" noWrap title={meta} className="vsui-card-meta">
                        {meta}
                    </Typography>
                )}
            </Stack>
            {(badges ?? indicator ?? expandable) && (
                <Stack direction="row" spacing={SPACE.xs} alignItems="center">
                    {badges}
                    {indicator && (
                        <span className="vsui-card-indicator">
                            <Icon name={indicator} size="sm" />
                        </span>
                    )}
                    {expandable && !onClick && (
                        <span className={`vsui-card-chevron${open ? " vsui-open" : ""}`}>
                            <Icon name="expand" size="sm" />
                        </span>
                    )}
                </Stack>
            )}
        </Stack>
    );

    return (
        <div className={classes}>
            <Stack direction="row" alignItems="flex-start">
                {handleClick ? (
                    <ButtonBase
                        disableRipple
                        disabled={disabled}
                        onClick={handleClick}
                        className="vsui-card-hit"
                        aria-expanded={expandable ? open : undefined}
                        aria-controls={expandable ? bodyId : undefined}
                    >
                        {head}
                    </ButtonBase>
                ) : (
                    head
                )}
                {actions && (
                    <Stack direction="row" spacing={SPACE.xs} padding={SPACE.xs} paddingTop={density === "compact" ? SPACE.xs : SPACE.sm}>
                        {actions}
                    </Stack>
                )}
            </Stack>
            {expandable && (
                <Collapse in={open} unmountOnExit id={bodyId}>
                    <div className="vsui-card-body">{children}</div>
                </Collapse>
            )}
        </div>
    );
}
