import { Box, Stack, Typography } from "@mui/material";
import type * as React from "react";

import { SPACE } from "../../tokens";

export interface LegendItem {
    id?: string;
    label: string;
    /** Any CSS colour or token string. */
    color: string;
    variant?: "dot" | "swatch" | "line";
    count?: number | string;
    /** When false, dims the item (useful for toggleable map/chart layers). */
    active?: boolean;
    onClick?: () => void;
}

export interface LegendProps {
    items: readonly LegendItem[];
    direction?: "row" | "column";
    className?: string;
}

/** Compact map or chart legend with dot/swatch/line symbols, optional counts, and click-to-toggle support. */
export function Legend({ items, direction = "row", className }: LegendProps): React.ReactElement {
    return (
        <Stack
            direction={direction}
            spacing={direction === "row" ? SPACE.md : SPACE.xs}
            useFlexGap
            flexWrap={direction === "row" ? "wrap" : "nowrap"}
            className={["vsui-legend", className].filter(Boolean).join(" ")}
        >
            {items.map((item, idx) => {
                const interactive = Boolean(item.onClick);
                const inactive = item.active === false;
                return (
                    <Box
                        key={item.id ?? `${item.label}-${idx}`}
                        component={interactive ? "button" : "div"}
                        type={interactive ? "button" : undefined}
                        onClick={item.onClick}
                        aria-pressed={interactive ? !inactive : undefined}
                        className={["vsui-legend-item", interactive && "vsui-clickable", inactive && "vsui-legend-inactive"]
                            .filter(Boolean)
                            .join(" ")}
                    >
                        <span
                            className={`vsui-legend-mark vsui-legend-${item.variant ?? "dot"}`}
                            style={{ "--vsui-legend-color": item.color } as React.CSSProperties}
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
            })}
        </Stack>
    );
}
