import { Stack, Typography } from "@mui/material";
import type * as React from "react";

import type { StatusTone } from "../../tokens";
import { SPACE } from "../../tokens";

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
            <Typography variant="overline" noWrap title={label} className="vsui-stat-label">
                {label}
            </Typography>
            <Typography variant="h6" component="div" noWrap title={valueTitle} className="vsui-stat-value">
                {value}
            </Typography>
            {detail && (
                <Typography variant="caption" noWrap title={detail} className="vsui-stat-detail">
                    {detail}
                </Typography>
            )}
        </Stack>
    );
}

/** A responsive grid of StatCards (fills the width, min 140px each). */
export function StatGrid({ children, className }: { children: React.ReactNode; className?: string }): React.ReactElement {
    return <div className={["vsui-stat-grid", className].filter(Boolean).join(" ")}>{children}</div>;
}
