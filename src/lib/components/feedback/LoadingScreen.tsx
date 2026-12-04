import { Box, CircularProgress, Divider, Paper, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import { useIsDarkTheme } from "../../theme/useIsDarkTheme";
import { SPACE, dataColorVars, type DataColor, type DataFill } from "../../tokens";
import { Button } from "../Button";
import { bucketStripSegments } from "./loadingStrip";

export type LoadingStepStatus = "waiting" | "loading" | "received" | "error";

export interface LoadingScreenStep {
    id: string;
    label: string;
    status: LoadingStepStatus;
}

export interface LoadingScreenProps {
    steps: readonly LoadingScreenStep[];
    /** Override heading; defaults to automatic loading / done / failed copy. */
    title?: string;
    subtitle?: string;
    /** Optional labels above the animated progress strip. */
    stripStartLabel?: string;
    stripEndLabel?: string;
    stripCaption?: string;
    /**
     * One strip segment per item (lots by pass / fail, for example), in place of the 40 neutral segments. Segments
     * fill left to right with progress, each in its own colour and fill (`{ status: "good" }`, `fill: "hatched"`).
     * More than 40 items are folded into 40 drawn segments, each in the most common colour of its run.
     */
    segments?: readonly { color?: DataColor; fill?: DataFill }[];
    /**
     * 0–100: drives the big figure, the strip and `aria-valuenow` in place of the share of received steps (a batched
     * download after every source has answered, for example). Omit it to follow the steps.
     */
    progress?: number;
    /** Shows a Retry button when any step has status "error" and none are loading. */
    onRetry?: () => void;
    retryLabel?: string;
    /** Shows an Exit button next to Retry when loading fails. */
    onExit?: () => void;
    exitLabel?: string;
    className?: string;
}

const SEGMENTS = 40;

const STEP_TEXT: Record<LoadingStepStatus, string> = {
    waiting: "Waiting…",
    loading: "Loading…",
    received: "Received",
    error: "Failed",
};

function StepGlyph({ status }: { status: LoadingStepStatus }): React.ReactElement {
    if (status === "received") {
        return (
            <span className="vsui-ls-glyph vsui-ls-glyph-ok" aria-hidden="true">
                <Icon name="check" size="sm" />
            </span>
        );
    }
    if (status === "error") {
        return (
            <span className="vsui-ls-glyph vsui-ls-glyph-err" aria-hidden="true">
                <Icon name="error" size="sm" />
            </span>
        );
    }
    if (status === "loading") {
        return (
            <span className="vsui-ls-glyph vsui-ls-glyph-spin" aria-hidden="true">
                <CircularProgress size={16} />
            </span>
        );
    }
    return <span className="vsui-ls-glyph vsui-ls-glyph-wait" aria-hidden="true" />;
}

/**
 * Standardized animated startup / data-source loading screen (ported from Pavement / ITP / Design / Annotator).
 * Displays a hero percentage, animated segmented strip, and per-source status checklist with Retry on failure.
 */
export function LoadingScreen({
    steps,
    title,
    subtitle,
    stripStartLabel = "Start",
    stripEndLabel = "Ready",
    stripCaption,
    segments,
    progress,
    onRetry,
    retryLabel = "Retry",
    onExit,
    exitLabel = "Exit",
    className,
}: LoadingScreenProps): React.ReactElement {
    const received = steps.filter(s => s.status === "received").length;
    const anyLoading = steps.some(s => s.status === "loading");
    const failed = steps.some(s => s.status === "error") && !anyLoading;
    const done = steps.length > 0 && received === steps.length;
    const stepPct = steps.length ? Math.round((received / steps.length) * 100) : 0;
    const pct = progress !== undefined && Number.isFinite(progress) ? Math.round(Math.max(0, Math.min(100, progress))) : stepPct;
    const strip = React.useMemo(() => (segments ? bucketStripSegments(segments, SEGMENTS) : undefined), [segments]);
    const segmentCount = strip?.length || SEGMENTS;
    const filledSegments = Math.round((pct / 100) * segmentCount);
    const isDark = useIsDarkTheme();

    const heading = title ?? (failed ? "Failed to load" : done ? "All data received" : "Loading data sources…");
    const sub =
        subtitle ??
        (failed
            ? "One or more data sources did not answer. Retry to reconnect."
            : done
              ? "Opening your workspace…"
              : "Connecting to layers and project services…");

    return (
        <Paper
            variant="outlined"
            className={["vsui-loading-screen", className].filter(Boolean).join(" ")}
        >
            <Stack spacing={SPACE.lg} padding={SPACE.lg}>
                <Stack direction="row" spacing={SPACE.md} alignItems="flex-start" justifyContent="space-between">
                    <Stack spacing={SPACE.xs} flex={1} minWidth={0} alignItems="flex-start">
                        <Box role="status" aria-live="polite">
                            <Typography variant="h6" component="h2">
                                {heading}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {sub}
                            </Typography>
                        </Box>
                        {failed && (onRetry || onExit) && (
                            <Stack direction="row" spacing={SPACE.sm} paddingTop={SPACE.xs}>
                                {onRetry && (
                                    <Button icon="refresh" size="sm" onClick={onRetry}>
                                        {retryLabel}
                                    </Button>
                                )}
                                {onExit && (
                                    <Button icon="exit" size="sm" onClick={onExit}>
                                        {exitLabel}
                                    </Button>
                                )}
                            </Stack>
                        )}
                    </Stack>
                    <Stack direction="row" alignItems="baseline" spacing={SPACE.xs} className={["vsui-ls-figure", failed && "vsui-ls-figure-err"].filter(Boolean).join(" ")}>
                        <Typography variant="h5" component="span" className="vsui-ls-num">
                            {failed ? `${received}` : `${pct}`}
                        </Typography>
                        <Typography variant="body2" component="span" className="vsui-ls-unit">
                            {failed ? `/${steps.length}` : "%"}
                        </Typography>
                    </Stack>
                </Stack>

                <Stack spacing={SPACE.xs}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="caption" color="text.secondary">
                            {stripStartLabel}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" className="vsui-ls-caption">
                            {stripCaption ?? (failed ? "Indexing stopped" : `${received} of ${steps.length} sources received`)}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {stripEndLabel}
                        </Typography>
                    </Stack>
                    <Box
                        role="progressbar"
                        aria-label={heading}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={pct}
                        className="vsui-ls-strip"
                    >
                        <Box className="vsui-ls-lots">
                            {Array.from({ length: segmentCount }, (_v, i) => {
                                const segState =
                                    i < filledSegments
                                        ? failed && i === filledSegments - 1
                                            ? "error"
                                            : "done"
                                        : i === filledSegments && !done && !failed
                                          ? "next"
                                          : "idle";
                                const data = segState === "done" ? strip?.[i] : undefined;
                                if (data) {
                                    const style = dataColorVars(data.color ?? { tone: "neutral" }, isDark);
                                    return <span key={i} className="vsui-ls-seg vsui-ls-seg-data" data-fill={data.fill ?? "solid"} style={style} />;
                                }
                                return <span key={i} className={`vsui-ls-seg vsui-ls-seg-${segState}`} />;
                            })}
                        </Box>
                        <span className="vsui-ls-centre" aria-hidden="true" />
                        {!done && !failed && <span className="vsui-ls-centre-move" aria-hidden="true" />}
                        {!done && !failed && <span className="vsui-ls-sweep" aria-hidden="true" />}
                    </Box>
                </Stack>

                <Divider />

                <Stack spacing={SPACE.sm}>
                    {steps.map(step => (
                        <Stack key={step.id} direction="row" spacing={SPACE.sm} alignItems="center">
                            <StepGlyph status={step.status} />
                            <Typography
                                variant="body2"
                                flex={1}
                                minWidth={0}
                                noWrap
                                color={step.status === "waiting" ? "text.secondary" : undefined}
                            >
                                {step.label}
                            </Typography>
                            <Typography
                                variant="caption"
                                className={`vsui-ls-state vsui-ls-state-${step.status}`}
                            >
                                {STEP_TEXT[step.status]}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </Stack>
        </Paper>
    );
}
