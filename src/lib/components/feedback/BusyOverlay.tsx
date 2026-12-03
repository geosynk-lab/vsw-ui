import { Box, CircularProgress, LinearProgress, Paper, Stack, Typography } from "@mui/material";
import * as React from "react";

import { ProgressBar } from "./ProgressBar";
import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import { SPACE } from "../../tokens";
import { Button } from "../Button";
import { TruncatedText } from "../blocks/TruncatedText";

export interface BusyFact {
    label: string;
    value: string;
}

export interface BusyOverlayProps {
    /** Locks the container in place with a frosted card while saving, printing PDF, or running a blocking job. */
    open: boolean;
    label?: string;
    /** Optional secondary status line (e.g. "Capturing sheet 4 of 6…"). */
    description?: string;
    /** Optional icon (e.g. "save", "print", "upload") shown with an animated fill-sweep instead of a plain spinner. */
    icon?: IconName;
    /** Optional 0–100 progress; renders a determinate ProgressBar + % readout. */
    progress?: number;
    detail?: string;
    /** Optional metadata facts (e.g. Document, Pages) for PDF/export jobs. */
    facts?: readonly BusyFact[];
    /** Optional cancel handler for long-running jobs like PDF generation. */
    onCancel?: () => void;
    cancelLabel?: string;
    cancelling?: boolean;
    className?: string;
}

/**
 * Standardized blocking wait overlay (replaces custom SavingOverlay & PrintProgressOverlay).
 * Locks an existing panel/form in place with a frosted scrim and elevated task card so users
 * clearly see what is running and cannot double-submit. Place inside a `position="relative"` container.
 */
export function BusyOverlay({
    open,
    label = "Saving…",
    description,
    icon,
    progress,
    detail,
    facts,
    onCancel,
    cancelLabel = "Cancel",
    cancelling = false,
    className,
}: BusyOverlayProps): React.ReactElement | null {
    const overlayRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (!open) return;
        const overlay = overlayRef.current;
        const parent = overlay?.parentElement;
        if (!parent) return;

        const prevFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        const wasInsideParent = Boolean(prevFocused && parent.contains(prevFocused));
        const siblings = Array.from(parent.children).filter(
            (el): el is HTMLElement => el !== overlay && el instanceof HTMLElement
        );
        const prevInert = siblings.map(el => el.inert);
        siblings.forEach(el => {
            el.inert = true;
        });
        if (wasInsideParent) overlay.focus();

        return () => {
            siblings.forEach((el, idx) => {
                el.inert = prevInert[idx];
            });
            if (wasInsideParent && prevFocused?.isConnected) prevFocused.focus();
        };
    }, [open]);

    if (!open) return null;
    const isRich = Boolean(progress !== undefined || description || facts?.length || onCancel);

    return (
        <Stack
            ref={overlayRef}
            tabIndex={-1}
            role="status"
            aria-live="polite"
            aria-busy="true"
            aria-label={label}
            alignItems="center"
            justifyContent="center"
            padding={SPACE.lg}
            className={["vsui-busy-overlay", className].filter(Boolean).join(" ")}
        >
            <Paper elevation={0} className={["vsui-busy-card", isRich && "vsui-busy-card-wide"].filter(Boolean).join(" ")}>
                <Stack spacing={SPACE.md} padding={SPACE.lg} alignItems={isRich ? "stretch" : "center"}>
                    <Stack direction={isRich ? "row" : "column"} spacing={SPACE.md} alignItems="center">
                        {icon ? (
                            <span className="vsui-busy-icon-badge" aria-hidden="true">
                                <span className="vsui-busy-icon-base">
                                    <Icon name={icon} size="lg" />
                                </span>
                                <span className="vsui-busy-icon-fill">
                                    <Icon name={icon} size="lg" />
                                </span>
                            </span>
                        ) : (
                            <CircularProgress size={24} />
                        )}
                        <Stack spacing={0} flex={isRich ? 1 : undefined} minWidth={0} alignItems={isRich ? "flex-start" : "center"}>
                            <Typography variant="subtitle2">{label}</Typography>
                            {description && (
                                <Typography variant="caption" color="text.secondary">
                                    {description}
                                </Typography>
                            )}
                        </Stack>
                        {progress !== undefined && (
                            <Typography variant="h6" component="span" className="vsui-busy-pct">
                                {Math.round(progress)}%
                            </Typography>
                        )}
                    </Stack>

                    {progress !== undefined && (
                        <ProgressBar value={progress} detail={detail} />
                    )}

                    {facts && facts.length > 0 && (
                        <Stack direction="row" spacing={SPACE.lg} useFlexGap flexWrap="wrap">
                            {facts.map(f => (
                                <Box key={f.label} minWidth={0} flex={1}>
                                    <Typography variant="caption" color="text.secondary" display="block">
                                        {f.label}
                                    </Typography>
                                    <TruncatedText text={f.value} variant="body2">
                                        {f.value}
                                    </TruncatedText>
                                </Box>
                            ))}
                        </Stack>
                    )}

                    {onCancel && (
                        <Stack direction="row" justifyContent="flex-end">
                            <Button size="sm" onClick={onCancel} disabled={cancelling}>
                                {cancelling ? "Cancelling…" : cancelLabel}
                            </Button>
                        </Stack>
                    )}
                </Stack>
            </Paper>
        </Stack>
    );
}

export interface BusyLineProps {
    open: boolean;
    label?: string;
    className?: string;
}

/** Thin indeterminate bar pinned at the top of a panel/section during background refresh without hiding content. */
export function BusyLine({ open, label = "Refreshing…", className }: BusyLineProps): React.ReactElement | null {
    if (!open) return null;
    return <LinearProgress aria-label={label} className={["vsui-busy-line", className].filter(Boolean).join(" ")} />;
}
