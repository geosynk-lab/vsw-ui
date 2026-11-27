import { CircularProgress, LinearProgress, Skeleton, Stack, Typography } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import { SPACE, SPACE_ROLE } from "../../tokens";
import { Button } from "../Button";

export interface LoadingStateProps {
    /** spinner (default, whole panel) · skeleton (a list that is loading) · linear (refreshing above content). */
    variant?: "spinner" | "skeleton" | "linear";
    /** What is loading: "Loading lots…". Read by screen readers. */
    label?: string;
    /** Skeleton rows. */
    rows?: number;
    className?: string;
}

/** The one loading view. */
export function LoadingState({ variant = "spinner", label = "Loading…", rows = 4, className }: LoadingStateProps): React.ReactElement {
    const classes = ["vsui-state-view", "vsui-loading", className].filter(Boolean).join(" ");
    if (variant === "linear") return <LinearProgress aria-label={label} className={classes} />;
    if (variant === "skeleton") {
        return (
            <Stack spacing={SPACE.sm} role="status" aria-label={label} className={classes}>
                {Array.from({ length: rows }, (_v, i) => (
                    <Stack key={i} direction="row" spacing={SPACE.md} alignItems="center">
                        <Skeleton variant="rounded" width={32} height={32} />
                        <Stack flex={1} spacing={SPACE.xs}>
                            <Skeleton variant="text" width="60%" />
                            <Skeleton variant="text" width="35%" />
                        </Stack>
                    </Stack>
                ))}
            </Stack>
        );
    }
    return (
        <Stack role="status" alignItems="center" spacing={SPACE.sm} padding={SPACE_ROLE.emptyStatePadding} className={classes}>
            <CircularProgress size={24} />
            <Typography variant="body2" className="vsui-state-description">
                {label}
            </Typography>
        </Stack>
    );
}

interface MessageViewProps {
    icon: IconName;
    title: string;
    description?: string;
    action?: React.ReactNode;
    tone?: "error";
    className?: string;
}

function MessageView({ icon, title, description, action, tone, className }: MessageViewProps): React.ReactElement {
    return (
        <Stack
            alignItems="center"
            spacing={SPACE.sm}
            padding={SPACE_ROLE.emptyStatePadding}
            role={tone === "error" ? "alert" : undefined}
            className={["vsui-state-view", tone && `vsui-tone-${tone}`, className].filter(Boolean).join(" ")}
        >
            <span className="vsui-state-icon">
                <Icon name={icon} size="lg" />
            </span>
            <Typography variant="subtitle2">{title}</Typography>
            {description && (
                <Typography variant="body2" className="vsui-state-description">
                    {description}
                </Typography>
            )}
            {action && <Stack paddingTop={SPACE.sm}>{action}</Stack>}
        </Stack>
    );
}

export interface EmptyStateProps {
    /** Default `empty`. Use `search` for "no results". */
    icon?: IconName;
    /** What is empty, plainly: "No lots yet", "No results for “base”". */
    title: string;
    /** What to do next. */
    description?: string;
    /** One button that fixes it ("Create lot", "Clear filters"). */
    action?: React.ReactNode;
    className?: string;
}

/** Nothing to show: no data yet, or no results for a search / filter. */
export function EmptyState({ icon = "empty", ...rest }: EmptyStateProps): React.ReactElement {
    return <MessageView icon={icon} {...rest} />;
}

export interface ErrorStateProps {
    title?: string;
    /** What failed, in plain words. No stack traces. */
    description?: string;
    /** Shows a Retry button. */
    onRetry?: () => void;
    className?: string;
}

/** A panel or list could not load. For a problem inside a form use InlineMessage. */
export function ErrorState({ title = "Could not load", description, onRetry, className }: ErrorStateProps): React.ReactElement {
    return (
        <MessageView
            icon="error"
            tone="error"
            title={title}
            description={description}
            className={className}
            action={
                onRetry && (
                    <Button icon="refresh" onClick={onRetry}>
                        Retry
                    </Button>
                )
            }
        />
    );
}
