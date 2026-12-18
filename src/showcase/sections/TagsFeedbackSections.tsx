import { Box, Stack } from "@mui/material";
import * as React from "react";

import { LoadingInPanelDemo, LoadingOptionsDemo } from "./DockAndLoadingDemos";
import { BusyLine, BusyOverlay, Button, Chip, EmptyState, ErrorState, InlineMessage, LoadingScreen, LoadingState, ProgressBar, SPACE, StatusBadge, TextField, Toast, ToggleGroup } from "../../lib";
import type { BadgeTone, LoadingScreenStep, StatusTone, ToastPosition } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note, ShowcaseSection } from "../parts/ShowcaseSection";

const TONES: readonly BadgeTone[] = ["neutral", "info", "success", "warning", "error"];

export function TagsSection(): React.ReactElement {
    const [filters, setFilters] = React.useState<Record<string, boolean>>({ Open: true, "In progress": false, Closed: false });
    const [picked, setPicked] = React.useState(["LOT-101", "LOT-104", "LOT-117"]);
    return (
        <ShowcaseSection id="tags" title="Chips and badges" description="Chip is clickable (filters, picked items). StatusBadge is read-only (status, count).">
            <ShowcaseGroup title="Chip · filter (selected / not)">
                <Stack direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap">
                    {Object.entries(filters).map(([k, on]) => (
                        <Chip key={k} label={k} selected={on} onClick={() => setFilters(f => ({ ...f, [k]: !on }))} />
                    ))}
                    <Chip label="Hover" onClick={() => undefined} className="vsui-force-hover" />
                    <Chip label="Focus" onClick={() => undefined} className="vsui-force-focus" />
                    <Chip label="Disabled" onClick={() => undefined} disabled />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="Chip · size sm (dense counts)">
                <Stack direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap" alignItems="center">
                    {["7", "42", "99+"].map(n => (
                        <Chip key={n} label={n} size="sm" />
                    ))}
                    <Chip label="42" size="sm" onClick={() => undefined} />
                    <Chip label="99+" size="sm" selected onClick={() => undefined} />
                    <Chip label="7" size="sm" onClick={() => undefined} disabled />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="Chip · removable · with icon">
                <Stack direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap">
                    {picked.map(p => (
                        <Chip key={p} label={p} onRemove={() => setPicked(x => x.filter(y => y !== p))} />
                    ))}
                    <Chip label="Map extent" icon="map" onRemove={() => undefined} />
                    <Chip label="Layers" icon="layers" />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="StatusBadge · tone (tint / solid / dot)">
                <Stack spacing={SPACE.sm}>
                    {[false, true].map(solid => (
                        <Stack key={String(solid)} direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap">
                            {TONES.map(t => (
                                <StatusBadge key={t} tone={t} solid={solid} label={t} />
                            ))}
                        </Stack>
                    ))}
                    <Stack direction="row" spacing={SPACE.sm}>
                        <StatusBadge tone="success" dot label="Online" />
                        <StatusBadge tone="warning" dot label="Syncing" />
                        <StatusBadge label="12" />
                        <StatusBadge tone="error" solid label="Overdue" />
                    </Stack>
                    <Stack direction="row" spacing={SPACE.sm}>
                        <StatusBadge color="primaryAccent" dot label="In review" />
                        <StatusBadge color="alertGreenBackground" dot label="Approved" />
                        <StatusBadge color="emphasizedButtonBackground" dot label="On hold" />
                    </Stack>
                </Stack>
                <Note>Tint by default. Solid only for the one thing that must stand out. Use the status meaning, never a colour for decoration. A status colour set in config uses `color` with a host theme token from `THEME_COLORS` (last row), never a hex value.</Note>
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}

export function FeedbackSection(): React.ReactElement {
    const [busyMode, setBusyMode] = React.useState<"idle" | "saving" | "printing" | "refreshing">("saving");
    const [screenMode, setScreenMode] = React.useState<"loading" | "done" | "error">("loading");
    const [toast, setToast] = React.useState<{ open: boolean; tone: StatusTone; title: string; message: string }>({
        open: false,
        tone: "success",
        title: "Saved",
        message: "LOT-104 changes were saved.",
    });

    const [toastPosition, setToastPosition] = React.useState<ToastPosition>("bottom-right");

    const showToast = (tone: StatusTone, title: string, message: string): void => {
        setToast({ open: true, tone, title, message });
    };

    const loadingSteps: LoadingScreenStep[] =
        screenMode === "done"
            ? [
                  { id: "portal", label: "Portal user & groups", status: "received" },
                  { id: "lots", label: "Pavement lots layer", status: "received" },
                  { id: "tests", label: "Compaction test results", status: "received" },
              ]
            : screenMode === "error"
              ? [
                    { id: "portal", label: "Portal user & groups", status: "received" },
                    { id: "lots", label: "Pavement lots layer", status: "error" },
                    { id: "tests", label: "Compaction test results", status: "waiting" },
                ]
              : [
                    { id: "portal", label: "Portal user & groups", status: "received" },
                    { id: "lots", label: "Pavement lots layer", status: "loading" },
                    { id: "tests", label: "Compaction test results", status: "waiting" },
                ];

    return (
        <ShowcaseSection id="feedback" title="Feedback" description="Messages inside a panel, transient toasts, progress bars, and the loading / empty / error views that replace a panel's content.">
            <ShowcaseGroup title="InlineMessage · tone">
                <Stack spacing={SPACE.sm} className="vsui-narrow-wide">
                    <InlineMessage tone="info">Chainage is measured from the start of the alignment.</InlineMessage>
                    <InlineMessage tone="success" title="Saved">3 lots were updated.</InlineMessage>
                    <InlineMessage tone="warning" title="12d report missing" action={<Button size="sm">Upload</Button>}>
                        Detailed charts need a survey report.
                    </InlineMessage>
                    <InlineMessage tone="error" title="Could not save" onClose={() => undefined}>
                        The server did not answer. Your changes are kept.
                    </InlineMessage>
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="Toast (transient feedback)">
                <Stack direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap">
                    <Button onClick={() => showToast("success", "Saved", "LOT-104 changes were saved.")}>Success toast</Button>
                    <Button onClick={() => showToast("info", "Copied", "Chainage CH 1450–1600 copied to clipboard.")}>Info toast</Button>
                    <Button onClick={() => showToast("warning", "Offline", "Changes queued until connection returns.")}>Warning toast</Button>
                    <Button onClick={() => showToast("error", "Export failed", "Could not reach the report service.")}>Error toast</Button>
                </Stack>
                <ToggleGroup
                    label="Toast position"
                    size="sm"
                    value={toastPosition}
                    onChange={setToastPosition}
                    options={(["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"] as const).map(p => ({ value: p, label: p }))}
                />
                <Note>Auto-dismissing confirmation for completed actions, bottom-right unless position says otherwise (ToastProvider takes position too). For persistent notices, use InlineMessage.</Note>
                <Toast
                    open={toast.open}
                    onClose={() => setToast(t => ({ ...t, open: false }))}
                    tone={toast.tone}
                    title={toast.title}
                    message={toast.message}
                    position={toastPosition}
                    action={toast.tone === "success" ? <Button variant="ghost" size="sm" onClick={() => setToast(t => ({ ...t, open: false }))}>Undo</Button> : undefined}
                />
            </ShowcaseGroup>
            <ShowcaseGroup title="ProgressBar (determinate)">
                <Stack spacing={SPACE.md} className="vsui-narrow-wide">
                    <ProgressBar label="QA conformance" value={70} detail="42 / 60 lots" />
                    <ProgressBar label="Passed tests" value={92} detail="92%" tone="success" />
                    <ProgressBar label="Pending review" value={45} detail="9 / 20 lots" tone="warning" />
                    <ProgressBar label="Failed compaction" value={18} detail="3 lots" tone="error" />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="LoadingScreen (animated data-source startup)">
                <Stack spacing={SPACE.sm} className="vsui-narrow-wide">
                    <ToggleGroup
                        label="Loading screen state"
                        size="sm"
                        value={screenMode}
                        onChange={setScreenMode}
                        options={[
                            { value: "loading", label: "Loading (33%)" },
                            { value: "done", label: "Received (100%)" },
                            { value: "error", label: "Failed (Retry)" },
                        ]}
                    />
                    <LoadingScreen
                        steps={loadingSteps}
                        stripStartLabel="CH 0"
                        stripEndLabel="CH 4000"
                        onRetry={() => setScreenMode("loading")}
                        onExit={() => setScreenMode("loading")}
                    />
                </Stack>
                <Note>Standardized animated startup screen (replaces PavementLoading / DataLoadingCard across Pavement, ITP, Design, and Annotator). On failure, Retry sits under the figure and Exit in the footer row at the bottom left of the container.</Note>
            </ShowcaseGroup>
            <LoadingOptionsDemo />
            <LoadingInPanelDemo />
            <ShowcaseGroup title="BusyOverlay &amp; BusyLine (saving / PDF wait overlay)">
                <Stack spacing={SPACE.sm} className="vsui-narrow-wide">
                    <ToggleGroup
                        label="Busy overlay mode"
                        size="sm"
                        value={busyMode}
                        onChange={setBusyMode}
                        options={[
                            { value: "idle", label: "Idle" },
                            { value: "saving", label: "Saving (animated)" },
                            { value: "printing", label: "Generating PDF (64%)" },
                            { value: "refreshing", label: "BusyLine" },
                        ]}
                    />
                    <Box position="relative" overflow="hidden" minHeight={220} className="vsui-frame">
                        <BusyLine open={busyMode === "refreshing"} label="Refreshing lot list…" />
                        <Stack spacing={SPACE.sm}>
                            <TextField label="Lot title" value="Wearing course — ramp A" />
                            <TextField label="Chainage" value="CH 1450–1600" />
                            <TextField label="Package" value="P-04 · Southbound" />
                        </Stack>
                        <BusyOverlay
                            open={busyMode === "saving" || busyMode === "printing"}
                            icon={busyMode === "printing" ? "print" : "save"}
                            label={busyMode === "printing" ? "Generating PDF…" : "Saving project…"}
                            description={busyMode === "printing" ? "Capturing map sheet 4 of 6…" : undefined}
                            progress={busyMode === "printing" ? 64 : undefined}
                            facts={
                                busyMode === "printing"
                                    ? [
                                          { label: "Document", value: "LOT-104_Package_P04.pdf" },
                                          { label: "Pages", value: "4 of 6" },
                                      ]
                                    : undefined
                            }
                            onCancel={busyMode === "printing" ? () => setBusyMode("idle") : undefined}
                            cancelLabel="Cancel print"
                        />
                    </Box>
                </Stack>
                <Note>Use BusyOverlay with an animated icon (save/print) and optional progress/facts/cancel whenever the user must wait rather than a tiny button spinner.</Note>
            </ShowcaseGroup>
            <Box className="vsui-grid vsui-grid-state">
                <ShowcaseGroup title="LoadingState · spinner">
                    <Box className="vsui-frame">
                        <LoadingState label="Loading lots…" />
                    </Box>
                </ShowcaseGroup>
                <ShowcaseGroup title="LoadingState · skeleton">
                    <Box className="vsui-frame">
                        <LoadingState variant="skeleton" rows={3} label="Loading lots…" />
                    </Box>
                </ShowcaseGroup>
                <ShowcaseGroup title="EmptyState · no data">
                    <Box className="vsui-frame">
                        <EmptyState title="No lots yet" description="Lots appear here once they are created in TeamBinder." />
                    </Box>
                </ShowcaseGroup>
                <ShowcaseGroup title="EmptyState · no results">
                    <Box className="vsui-frame">
                        <EmptyState icon="search" title="No results for “base”" description="Try another word or clear the filters." action={<Button>Clear filters</Button>} />
                    </Box>
                </ShowcaseGroup>
                <ShowcaseGroup title="ErrorState">
                    <Box className="vsui-frame">
                        <ErrorState description="The lot service did not answer." onRetry={() => undefined} />
                    </Box>
                </ShowcaseGroup>
                <ShowcaseGroup title="LoadingState · linear (refresh)">
                    <Box className="vsui-frame">
                        <LoadingState variant="linear" label="Refreshing" />
                    </Box>
                </ShowcaseGroup>
            </Box>
        </ShowcaseSection>
    );
}
