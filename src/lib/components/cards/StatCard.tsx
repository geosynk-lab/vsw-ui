import { Box, Stack } from "@mui/material";
import type * as React from "react";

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
    className?: string;
}

/** A KPI tile. Put several in a StatGrid. */
export function StatCard({ label, value, detail, tone, className }: StatCardProps): React.ReactElement {
    const valueTitle = typeof value === "string" || typeof value === "number" ? String(value) : undefined;
    return (
        <Stack justifyContent="space-between" paddingX={SPACE.md} paddingY={SPACE.sm} className={["vsui-stat-card", tone && `vsui-tone-${tone}`, className].filter(Boolean).join(" ")}>
            <TruncatedText text={label} variant="overline" className="vsui-stat-label" focusable={false}>
                {label}
            </TruncatedText>
            <TruncatedText text={valueTitle} variant="h6" component="div" className="vsui-stat-value" focusable={false}>
                {value}
            </TruncatedText>
            {detail && (
                <TruncatedText text={detail} variant="caption" className="vsui-stat-detail" focusable={false}>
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
    className?: string;
}

const track = (n: number | undefined): string | undefined => (n && n > 0 ? `repeat(${Math.floor(n)}, minmax(0, 1fr))` : undefined);

/** A responsive grid of StatCards (fills the width, min 140px each, or `columns`). */
export function StatGrid({ children, columns, gap, className }: StatGridProps): React.ReactElement {
    const template =
        columns === undefined
            ? undefined
            : typeof columns === "number"
              ? track(columns)
              : { xs: track(columns.xs), sm: track(columns.sm), md: track(columns.md), lg: track(columns.lg) };
    return (
        <Box className={["vsui-stat-grid", className].filter(Boolean).join(" ")} gridTemplateColumns={template} gap={gap ? SPACE[gap] : undefined}>
            {children}
        </Box>
    );
}
