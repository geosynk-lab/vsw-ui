import { Box, Divider, Paper, Stack, Typography } from "@mui/material";
import * as React from "react";

import { useIsDarkTheme } from "../../theme/useIsDarkTheme";
import { SPACE, dataColorVars, type DataColor, type DataFill } from "../../tokens";
import { Button } from "../Button";
import { LoadingSteps } from "./LoadingSteps";
import { bucketStripSegments, type SegmentFold } from "./loadingStrip";
import { useEasedNumber } from "./useEasedNumber";
import { FormFooter } from "../ButtonBar/FormFooter";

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
     * More than 40 items are folded into 40 drawn segments (see `segmentFold`).
     */
    segments?: readonly { color?: DataColor; fill?: DataFill }[];
    /**
     * How a run of items becomes one drawn segment when there are more than 40: majority (default) takes the most
     * common colour; worst takes the most severe (critical > warning > good > neutral), so one failure still shows.
     */
    segmentFold?: SegmentFold;
    /** The figure when loading failed: count (default) shows received / total sources; percent shows the percentage. */
    failureFigure?: "count" | "percent";
    /** eased: the big figure counts up smoothly to each new value (instant under prefers-reduced-motion). Default instant. */
    figureMotion?: "instant" | "eased";
    /**
     * Where Retry sits when loading fails: figure (default) under the big figure (count or percent), centred to it;
     * actions under the text; heading beside the title. Exit always sits in the footer row, bottom left.
     */
    retryPlacement?: "figure" | "actions" | "heading";
    /**
     * 0–100: drives the big figure, the strip and `aria-valuenow` in place of the share of received steps (a batched
     * download after every source has answered, for example). Omit it to follow the steps.
     */
    progress?: number;
    /** Shows a Retry button when any step has status "error" and none are loading. */
    onRetry?: () => void;
    retryLabel?: string;
    /**
     * Shows an Exit button when loading fails, in a footer row at the bottom left. The screen fills its container's
     * height (a SidebarPanel body, a flex column, or a parent with a set height), so Exit sits at the very bottom.
     */
    onExit?: () => void;
    exitLabel?: string;
    className?: string;
}

const SEGMENTS = 40;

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
    segmentFold = "majority",
    failureFigure = "count",
    figureMotion = "instant",
    retryPlacement = "figure",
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
    const strip = React.useMemo(() => (segments ? bucketStripSegments(segments, SEGMENTS, segmentFold) : undefined), [segments, segmentFold]);
    const segmentCount = strip?.length || SEGMENTS;
    const filledSegments = Math.round((pct / 100) * segmentCount);
    const isDark = useIsDarkTheme();
    const countFigure = failed && failureFigure === "count";
    const figure = useEasedNumber(countFigure ? received : pct, figureMotion === "eased", countFigure ? "count" : "percent");

    const heading = title ?? (failed ? "Failed to load" : done ? "All data received" : "Loading data sources…");
    const sub =
        subtitle ??
        (failed
            ? "One or more data sources did not answer. Retry to reconnect."
            : done
              ? "Opening your workspace…"
              : "Connecting to layers and project services…");

    const retry = failed && onRetry && (
        <Box flex="none">
            <Button icon="refresh" size="sm" onClick={onRetry}>
                {retryLabel}
            </Button>
        </Box>
    );

    return (
        <Stack spacing={SPACE.lg} justifyContent="space-between" className={["vsui-loading-screen", className].filter(Boolean).join(" ")}>
            <Paper variant="outlined" className="vsui-ls-card">
                <Stack spacing={SPACE.lg} padding={SPACE.lg}>
                    <Stack direction="row" spacing={SPACE.md} alignItems="flex-start" justifyContent="space-between">
                        <Stack spacing={SPACE.xs} flex={1} minWidth={0} alignItems="flex-start">
                            <Stack direction="row" alignItems="flex-start" spacing={SPACE.md} width="100%" minWidth={0}>
                                <Box role="status" aria-live="polite" flex={1} minWidth={0}>
                                    <Typography variant="h6" component="h2">
                                        {heading}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {sub}
                                    </Typography>
                                </Box>
                                {retryPlacement === "heading" && retry}
                            </Stack>
                            {retryPlacement === "actions" && retry && <Box paddingTop={SPACE.xs}>{retry}</Box>}
                        </Stack>
                        <Stack spacing={SPACE.sm} alignItems="center" flex="none">
                            <Stack direction="row" alignItems="baseline" spacing={SPACE.xs} className={["vsui-ls-figure", failed && "vsui-ls-figure-err"].filter(Boolean).join(" ")}>
                                <Typography variant="h5" component="span" className="vsui-ls-num">
                                    {`${figure}`}
                                </Typography>
                                <Typography variant="body2" component="span" className="vsui-ls-unit">
                                    {countFigure ? `/${steps.length}` : "%"}
                                </Typography>
                            </Stack>
                            {retryPlacement === "figure" && retry}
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

                    <LoadingSteps steps={steps} />
                </Stack>
            </Paper>
            {failed && onExit && <FormFooter size="sm" onExit={onExit} exitLabel={exitLabel} />}
        </Stack>
    );
}
