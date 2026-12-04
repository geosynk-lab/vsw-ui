import { ButtonBase, Collapse, Stack, Tooltip, Typography } from "@mui/material";
import * as React from "react";

import { HighlightText } from "./HighlightText";
import { Icon } from "../../icons";
import type { IconProp } from "../../icons";
import { SPACE, themeColorVar, type BadgeTone, type ControlSize, type ThemeColor } from "../../tokens";
import { TruncatedText } from "../blocks/TruncatedText";
import { PanelIcon } from "../headers/PanelIcon";
import type { PanelIconSource } from "../headers/PanelIcon";

export interface ItemCardProps {
    /** Main line. */
    title: string;
    /** Bold code before the title (lot / package id). */
    code?: string;
    /** Bold code suffix appended directly to the title (e.g. `ETSA-6100-` + `000003`). */
    codeSuffix?: string;
    /** Second line (caption). */
    subtitle?: string;
    /** Third line (caption, muted): chainage, dates, counts. */
    meta?: string;
    /** Small muted line above the title (record ID, reference number). */
    overline?: string;
    /** Status line above the title: a coloured dot and text. */
    status?: { label: string; tone?: BadgeTone; /** A host theme colour (from `THEME_COLORS`) in place of `tone`. */ color?: ThemeColor };
    /** Coloured left stripe matching `status.tone` (or an explicit tone); `status.color` when set. */
    statusStripe?: boolean | BadgeTone;
    /** Icon tile on the left. */
    icon?: PanelIconSource;
    /** Colour swatch on the left (layer / lot colour). */
    swatch?: string;
    /** Softly tint the card surface with a lot/layer colour (AA-safe via color-mix). */
    tintColor?: string;
    /** StatusBadges at the top right. */
    badges?: React.ReactNode;
    /** IconButtons at the right. They never trigger the card's click. */
    actions?: React.ReactNode;
    /** A small indicator icon at the far right (e.g. has geometry). */
    indicator?: IconProp;
    /** Renders `indicator` inside a tinted square status tile (e.g. mapped vs unmapped). */
    indicatorTone?: BadgeTone;
    /** Accessible tooltip/label for the trailing indicator. */
    indicatorLabel?: string;
    /** Hide the automatic expand chevron (e.g. when a trailing tile replaces it). */
    hideChevron?: boolean;
    /** Search text to highlight in overline, code, title and subtitle: a phrase or a list of words. */
    highlight?: string | readonly string[];
    /**
     * Click or Enter / Space on the card (the browser turns both keys into a click). The event carries
     * Ctrl / Cmd / Shift, so a list can do multi-select (`event.ctrlKey || event.metaKey` toggles, `event.shiftKey` extends).
     */
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    selected?: boolean;
    disabled?: boolean;
    /**
     * Always-visible content under the header (a metadata grid, a mini track). Not part of the expandable area,
     * so it does not change `aria-expanded`, and it is outside the card's click target (it may hold controls).
     */
    body?: React.ReactNode;
    /** Content shown when the card is expanded. With children and no onClick, a click toggles it. */
    children?: React.ReactNode;
    expanded?: boolean;
    defaultExpanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    /** sm: tighter padding, one line of text max per row. Default md. */
    size?: ControlSize;
    /** @deprecated Use `size` ("compact" is `sm`, "normal" is `md`). */
    density?: "compact" | "normal";
    className?: string;
}

/**
 * A card in a list (lots, packages, files, punch items). Lines follow the props:
 * title → 1 line; + subtitle → 2; + status or meta → 3. An `overline` sits between the status line and the title.
 */
export function ItemCard(props: ItemCardProps): React.ReactElement {
    const {
        title, code, codeSuffix, subtitle, meta, overline, status, statusStripe, icon, swatch, tintColor,
        badges, actions, indicator, indicatorTone, indicatorLabel, hideChevron, highlight,
        onClick, selected, disabled, body, children, className,
    } = props;
    const density = (props.size ?? (props.density === "compact" ? "sm" : "md")) === "sm" ? "compact" : "normal";
    const [innerOpen, setInnerOpen] = React.useState(props.defaultExpanded ?? false);
    const expandable = children !== undefined;
    const open = props.expanded ?? innerOpen;
    const toggle = (): void => {
        setInnerOpen(!open);
        props.onExpandedChange?.(!open);
    };
    const handleClick = onClick ?? (expandable ? toggle : undefined);
    const bodyId = React.useId();
    const statusColor = status?.color;
    const stripeTone: BadgeTone | undefined = statusStripe === true ? (statusColor ? undefined : (status?.tone ?? "neutral")) : (statusStripe || undefined);
    const colorStripe = statusStripe === true && statusColor ? themeColorVar(statusColor) : undefined;
    const fullTitle = [code, `${title}${codeSuffix ?? ""}`].filter(Boolean).join(" ");

    const classes = [
        "vsui-item-card",
        `vsui-density-${density}`,
        handleClick && "vsui-clickable",
        selected && "vsui-selected",
        open && expandable && "vsui-expanded",
        stripeTone && `vsui-status-stripe vsui-stripe-${stripeTone}`,
        colorStripe && "vsui-status-stripe vsui-stripe-theme",
        tintColor && "vsui-tinted",
        disabled && "vsui-disabled",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const showChevron = expandable && !onClick && !hideChevron;

    const pad = density === "compact" ? SPACE.sm : SPACE.md;
    const head = (
        <Stack
            direction="row"
            spacing={SPACE.sm}
            alignItems="flex-start"
            flex={1}
            minWidth={0}
            padding={pad}
            paddingRight={actions ? SPACE.xs : pad}
        >
            {swatch && <span className="vsui-swatch-dot" aria-hidden style={{ "--vsui-swatch": swatch } as React.CSSProperties} />}
            {icon && <PanelIcon icon={icon} size="sm" />}
            <Stack flex={1} minWidth={0} spacing={0}>
                {status && (
                    <span
                        className={`vsui-card-status ${statusColor ? "vsui-theme-color" : `vsui-tone-${status.tone ?? "neutral"}`}`}
                        style={statusColor ? ({ "--vsui-card-status-color": themeColorVar(statusColor) } as React.CSSProperties) : undefined}
                    >
                        <span className="vsui-status-dot" aria-hidden />
                        {status.label}
                    </span>
                )}
                {overline && (
                    <TruncatedText text={overline} variant="caption" component="div" className="vsui-card-overline" focusable={false}>
                        <HighlightText text={overline} query={highlight} />
                    </TruncatedText>
                )}
                <TruncatedText text={fullTitle} variant="body2" component="div" className="vsui-card-title" focusable={false}>
                    {code && (
                        <span className="vsui-card-code">
                            <HighlightText text={code} query={highlight} />{" "}
                        </span>
                    )}
                    {codeSuffix ? (
                        <>
                            <span className="vsui-card-prefix">
                                <HighlightText text={title} query={highlight} />
                            </span>
                            <span className="vsui-card-code">
                                <HighlightText text={codeSuffix} query={highlight} />
                            </span>
                        </>
                    ) : (
                        <HighlightText text={title} query={highlight} />
                    )}
                </TruncatedText>
                {subtitle &&
                    (density === "compact" ? (
                        <TruncatedText text={subtitle} variant="caption" component="div" className="vsui-card-subtitle" focusable={false}>
                            <HighlightText text={subtitle} query={highlight} />
                        </TruncatedText>
                    ) : (
                        <Typography variant="caption" component="div" className="vsui-card-subtitle">
                            <HighlightText text={subtitle} query={highlight} />
                        </Typography>
                    ))}
                {meta && (
                    <TruncatedText text={meta} variant="caption" component="div" className="vsui-card-meta" focusable={false}>
                        {meta}
                    </TruncatedText>
                )}
            </Stack>
            {(badges ?? indicator ?? showChevron) && (
                <Stack direction="row" spacing={SPACE.xs} alignItems="center">
                    {badges}
                    {indicator && (
                        <Tooltip title={indicatorLabel ?? ""} placement="top">
                            <span className={indicatorTone ? `vsui-card-indicator-tile vsui-tone-${indicatorTone}` : "vsui-card-indicator"} aria-label={indicatorLabel}>
                                <Icon name={indicator} size="sm" />
                            </span>
                        </Tooltip>
                    )}
                    {showChevron && (
                        <span className={`vsui-card-chevron${open ? " vsui-open" : ""}`}>
                            <Icon name="expand" size="sm" />
                        </span>
                    )}
                </Stack>
            )}
        </Stack>
    );

    return (
        <div className={classes} style={tintColor || colorStripe ? ({ "--vsui-card-tint": tintColor, "--vsui-card-stripe": colorStripe } as React.CSSProperties) : undefined}>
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
                    <Stack direction="row" spacing={SPACE.xs} alignItems="center" paddingRight={SPACE.sm} paddingY={density === "compact" ? SPACE.xs : SPACE.sm}>
                        {actions}
                    </Stack>
                )}
            </Stack>
            {body !== undefined && body !== null && (
                <Stack paddingX={pad} paddingBottom={pad} minWidth={0} className="vsui-card-fixed-body">
                    {body}
                </Stack>
            )}
            {expandable && (
                <Collapse in={open} unmountOnExit id={bodyId}>
                    <div className="vsui-card-body">{children}</div>
                </Collapse>
            )}
        </div>
    );
}
