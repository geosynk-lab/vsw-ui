import { Box, Stack, Typography } from "@mui/material";
import type * as React from "react";

import { useIsDarkTheme } from "../../theme/useIsDarkTheme";
import { SPACE, resolveDataColor, type DataColor, type DataFill } from "../../tokens";
import { RichTooltip } from "../blocks/RichTooltip";

export interface LegendItem {
    id?: string;
    label: string;
    /**
     * A data colour (`{ palette, key }`, `{ status }`, `{ series }`, `{ tone }`, `{ theme }`), so the legend matches
     * the chart, track or map it explains. The string form (any CSS colour or token) is deprecated and will be
     * removed in a later major version: pass a DataColor instead.
     */
    color: DataColor | string;
    /** dot (default), swatch or line. `line` alone implies the line mark. */
    variant?: "dot" | "swatch" | "line";
    /** Line mark style: solid (default) or dashed (a target, a limit, a forecast). */
    line?: "solid" | "dashed";
    /** How the mark is filled, as on a ChainageTrack: solid (default), hatched, dashed or empty. Best with `variant="swatch"`. */
    fill?: DataFill;
    count?: number | string;
    /** The series is hidden: the item is dimmed and struck through (and `aria-pressed="false"` when toggleable). */
    off?: boolean;
    /** @deprecated Use `off` (`active: false` is `off: true`). */
    active?: boolean;
    /** What a screen reader says, when the label alone is not enough ("Show Lot 12 pass rate"). */
    ariaLabel?: string;
    /** Rich content on hover and focus (what the series means, its source). */
    tooltip?: React.ReactNode;
    /** Click-to-toggle for this item (the Legend's `onToggle` applies when this is not set). */
    onToggle?: (item: LegendItem) => void;
    onClick?: () => void;
}

export interface LegendProps {
    items: readonly LegendItem[];
    direction?: "row" | "column";
    /** Makes every item a toggle (show / hide a series); flip the item's `off` in your state. */
    onToggle?: (item: LegendItem) => void;
    /** Names the whole legend ("Conformance legend"); it becomes a named group. */
    ariaLabel?: string;
    /** Lays the items out in this many equal columns (a grid) instead of a wrapping row. */
    columns?: number;
    /** row direction: every item takes an equal share of the width (a legend under a full-width chart or strip). */
    grow?: boolean;
    className?: string;
}

/** Compact map or chart legend with dot/swatch/line symbols, optional counts, and click-to-toggle support. */
export function Legend({
    items,
    direction = "row",
    onToggle,
    ariaLabel,
    columns,
    grow,
    className,
}: LegendProps): React.ReactElement {
    const isDark = useIsDarkTheme();
    const grid = columns !== undefined && columns > 0;
    const growItems = Boolean(grow) && direction === "row" && !grid;
    const rootProps = {
        role: ariaLabel ? "group" : undefined,
        "aria-label": ariaLabel,
        className: ["vsui-legend", className].filter(Boolean).join(" "),
    };
    const nodes = items.map((item, idx) => {
        const key = item.id ?? `${item.label}-${idx}`;
        const toggle = item.onToggle ?? onToggle;
        const interactive = Boolean(item.onClick || toggle);
        const inactive = item.off ?? item.active === false;
        const variant = item.variant ?? (item.line ? "line" : "dot");
        const color = typeof item.color === "string" ? item.color : resolveDataColor(item.color, isDark).cssFill;
        const handleClick = (): void => {
            item.onClick?.();
            toggle?.(item);
        };
        const node = (
            <Box
                key={key}
                component={interactive ? "button" : "div"}
                type={interactive ? "button" : undefined}
                role={!interactive && (item.ariaLabel || item.tooltip) ? "group" : undefined}
                tabIndex={!interactive && item.tooltip ? 0 : undefined}
                aria-label={item.ariaLabel ?? (!interactive && item.tooltip ? item.label : undefined)}
                onClick={interactive ? handleClick : undefined}
                aria-pressed={interactive ? !inactive : undefined}
                className={[
                    "vsui-legend-item",
                    interactive && "vsui-clickable",
                    inactive && "vsui-legend-inactive",
                    growItems && "vsui-legend-grow",
                ]
                    .filter(Boolean)
                    .join(" ")}
            >
                <span
                    className={`vsui-legend-mark vsui-legend-${variant}`}
                    data-fill={item.fill}
                    data-line={variant === "line" ? (item.line ?? "solid") : undefined}
                    style={{ "--vsui-legend-color": color } as React.CSSProperties}
                />
                <Typography variant="caption" noWrap>
                    {item.label}
                </Typography>
                {item.count !== undefined && (
                    <Typography variant="caption" color="text.secondary" className="vsui-legend-count">
                        {item.count}
                    </Typography>
                )}
            </Box>
        );
        return item.tooltip ? (
            <RichTooltip key={key} title={item.label} content={item.tooltip}>
                {node}
            </RichTooltip>
        ) : (
            node
        );
    });
    if (grid) {
        return (
            <Box
                {...rootProps}
                display="grid"
                gridTemplateColumns={`repeat(${Math.floor(columns ?? 1)}, minmax(0, 1fr))`}
                columnGap={SPACE.md}
                rowGap={SPACE.xs}
            >
                {nodes}
            </Box>
        );
    }
    return (
        <Stack
            {...rootProps}
            direction={direction}
            spacing={direction === "row" ? SPACE.md : SPACE.xs}
            useFlexGap
            flexWrap={direction === "row" ? "wrap" : "nowrap"}
        >
            {nodes}
        </Stack>
    );
}
