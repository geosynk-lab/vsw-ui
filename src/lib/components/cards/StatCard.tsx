import { Box, Stack } from "@mui/material";
import * as React from "react";

import type { StatusTone } from "../../tokens";
import { SPACE } from "../../tokens";
import { TruncatedText } from "../blocks/TruncatedText";

export interface StatCardProps {
    /** What is counted, short: "Lots tested". */
    label: string;
    /** The number, formatted: "42", "96.4%". */
    value: React.ReactNode;
    /** One line of context: "of 58 lots", "+3 this week". */
    detail?: string;
    /** Colours the value by status meaning (e.g. failures in error). */
    tone?: StatusTone;
    /**
     * What may wrap instead of being cut with "…" (at most 2 lines, then cut): `"label"` the label (a long overline
     * in a narrow 2-column grid), `true` the label and the detail. The value stays on one line. Default `false`.
     * A StatGrid `wrap` sets it for all its cards.
     */
    wrap?: boolean | "label";
    className?: string;
}

/** The StatGrid's `wrap`, read by its cards (a card's own `wrap` wins). */
const StatWrapContext = React.createContext<boolean | "label" | undefined>(undefined);

/** A KPI tile. Put several in a StatGrid. */
export function StatCard({ label, value, detail, tone, wrap, className }: StatCardProps): React.ReactElement {
    const grid = React.useContext(StatWrapContext);
    const wrapMode = wrap ?? grid;
    const wrapLabel = wrapMode === true || wrapMode === "label";
    const wrapDetail = wrapMode === true;
    const valueTitle = typeof value === "string" || typeof value === "number" ? String(value) : undefined;
    return (
        <Stack justifyContent="space-between" paddingX={SPACE.md} paddingY={SPACE.sm} className={["vsui-stat-card", wrapLabel && "vsui-stat-wrap-label", wrapDetail && "vsui-stat-wrap-detail", tone && `vsui-tone-${tone}`, className].filter(Boolean).join(" ")}>
            <TruncatedText text={label} variant="overline" className="vsui-stat-label" focusable={false} wrap={wrapLabel}>
                {label}
            </TruncatedText>
            <TruncatedText text={valueTitle} variant="h6" component="div" className="vsui-stat-value" focusable={false}>
                {value}
            </TruncatedText>
            {detail && (
                <TruncatedText text={detail} variant="caption" className="vsui-stat-detail" focusable={false} wrap={wrapDetail}>
                    {detail}
                </TruncatedText>
            )}
        </Stack>
    );
}

/** Columns per breakpoint (MUI breakpoints: xs 0, sm 600, md 900, lg 1200 px). A missing step keeps the one below it. */
export type StatGridColumns = number | { xs?: number; sm?: number; md?: number; lg?: number };

export interface StatGridProps {
    children: React.ReactNode;
    /**
     * A fixed number of equal columns, or one per breakpoint (`{ xs: 2, md: 4 }`). Default: as many 140px+ columns
     * as fit the width.
     */
    columns?: StatGridColumns;
    /** Space between the cards: xs 4px, sm 8px (default), md 12px (SPACE steps). */
    gap?: "xs" | "sm" | "md";
    /** Sets `wrap` for every card in the grid (see StatCardProps `wrap`); a card's own `wrap` wins. */
    wrap?: boolean | "label";
    className?: string;
}

const track = (n: number | undefined): string | undefined => (n && n > 0 ? `repeat(${Math.floor(n)}, minmax(0, 1fr))` : undefined);

/** A responsive grid of StatCards (fills the width, min 140px each, or `columns`). */
export function StatGrid({ children, columns, gap, wrap, className }: StatGridProps): React.ReactElement {
    const template =
        columns === undefined
            ? undefined
            : typeof columns === "number"
              ? track(columns)
              : { xs: track(columns.xs), sm: track(columns.sm), md: track(columns.md), lg: track(columns.lg) };
    return (
        <Box className={["vsui-stat-grid", className].filter(Boolean).join(" ")} gridTemplateColumns={template} gap={gap ? SPACE[gap] : undefined}>
            <StatWrapContext.Provider value={wrap}>{children}</StatWrapContext.Provider>
        </Box>
    );
}
