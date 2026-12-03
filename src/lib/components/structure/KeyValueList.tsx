import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { SPACE } from "../../tokens";
import type { ControlSize } from "../../tokens";
import { IconButton } from "../IconButton";
import { TruncatedText } from "../blocks/TruncatedText";

export interface KeyValueItem {
    label: string;
    value: React.ReactNode;
    /** When set, shows a compact copy button next to the value. */
    copyValue?: string;
}

export interface KeyValueListProps {
    items: readonly KeyValueItem[];
    /** sm: tighter rows. Default md. */
    size?: ControlSize;
    /** @deprecated Use `size="sm"`. */
    dense?: boolean;
    className?: string;
}

/** Read-only label/value attribute rows for DetailPanel and expanded ItemCards. */
export function KeyValueList({ items, size, dense: denseProp = false, className }: KeyValueListProps): React.ReactElement {
    const dense = size ? size === "sm" : denseProp;
    const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

    const handleCopy = (label: string, text: string): void => {
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(text).catch((): void => undefined);
        }
        setCopiedKey(label);
        window.setTimeout(() => setCopiedKey(prev => (prev === label ? null : prev)), 1400);
    };

    return (
        <Box component="dl" className={["vsui-kv-list", dense && "vsui-kv-dense", className].filter(Boolean).join(" ")}>
            {items.map(item => (
                <Stack
                    key={item.label}
                    direction="row"
                    spacing={SPACE.md}
                    alignItems="center"
                    justifyContent="space-between"
                    className="vsui-kv-row"
                >
                    <Typography component="dt" variant="caption" color="text.secondary" className="vsui-kv-label">
                        {item.label}
                    </Typography>
                    <Stack component="dd" direction="row" spacing={SPACE.xs} alignItems="center" minWidth={0} className="vsui-kv-value">
                        {typeof item.value === "string" || typeof item.value === "number" ? (
                            <TruncatedText text={String(item.value)} variant="body2" />
                        ) : (
                            <Typography variant="body2" noWrap>
                                {item.value}
                            </Typography>
                        )}
                        {item.copyValue && (
                            <IconButton
                                icon={copiedKey === item.label ? "check" : "copy"}
                                label={copiedKey === item.label ? `Copied ${item.label}` : `Copy ${item.label}`}
                                size="sm"
                                onClick={() => handleCopy(item.label, item.copyValue ?? "")}
                            />
                        )}
                    </Stack>
                </Stack>
            ))}
        </Box>
    );
}
