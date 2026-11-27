import { Stack, Typography } from "@mui/material";
import type * as React from "react";

import { ShowcaseErrorBoundary } from "./ShowcaseErrorBoundary";
import { SPACE } from "../../lib";

export interface ShowcaseSectionProps {
    id: string;
    title: string;
    description?: string;
    children: React.ReactNode;
}

/** A titled block of the showcase. Each section has its own ErrorBoundary. */
export function ShowcaseSection({ id, title, description, children }: ShowcaseSectionProps): React.ReactElement {
    return (
        <ShowcaseErrorBoundary>
            <Stack component="section" id={id} spacing={SPACE.md} className="vsui-showcase-section">
                <Stack spacing={SPACE.xs}>
                    <Typography variant="h6" component="h2">
                        {title}
                    </Typography>
                    {description && (
                        <Typography variant="body2" className="vsui-muted">
                            {description}
                        </Typography>
                    )}
                </Stack>
                {children}
            </Stack>
        </ShowcaseErrorBoundary>
    );
}

/** A labelled group inside a section. */
export function ShowcaseGroup({ title, children }: { title: string; children: React.ReactNode }): React.ReactElement {
    return (
        <Stack spacing={SPACE.sm}>
            <Typography variant="overline" component="h3" className="vsui-muted">
                {title}
            </Typography>
            {children}
        </Stack>
    );
}

/** Shared muted caption helper for usage notes inside showcase groups. */
export function ShowcaseNote({ children }: { children: React.ReactNode }): React.ReactElement {
    return (
        <Typography variant="caption" className="vsui-muted">
            {children}
        </Typography>
    );
}
