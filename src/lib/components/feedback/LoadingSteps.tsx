import { CircularProgress, Stack, Typography } from "@mui/material";
import type * as React from "react";

import type { LoadingScreenStep, LoadingStepStatus } from "./LoadingScreen";
import { Icon } from "../../icons";
import { SPACE } from "../../tokens";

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

/** The per-source checklist of LoadingScreen: a glyph, the source name and its state. */
export function LoadingSteps({ steps }: { steps: readonly LoadingScreenStep[] }): React.ReactElement {
    return (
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
    );
}
