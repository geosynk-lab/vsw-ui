import { Stack } from "@mui/material";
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

/** A responsive grid of StatCards (fills the width, min 140px each). */
export function StatGrid({ children, className }: { children: React.ReactNode; className?: string }): React.ReactElement {
    return <div className={["vsui-stat-grid", className].filter(Boolean).join(" ")}>{children}</div>;
}
