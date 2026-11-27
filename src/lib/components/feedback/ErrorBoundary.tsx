import * as React from "react";

import { ErrorState } from "./StateViews";

export interface ErrorBoundaryProps {
    children: React.ReactNode;
    title?: string;
    description?: string;
    onReset?: () => void;
}

interface ErrorBoundaryState {
    error?: Error;
}

/** Production React ErrorBoundary for VertiGIS panels. Renders ErrorState with a Retry button. */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    override state: ErrorBoundaryState = {};

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { error };
    }

    override render(): React.ReactNode {
        if (this.state.error) {
            return (
                <ErrorState
                    title={this.props.title ?? "Something went wrong"}
                    description={this.props.description ?? this.state.error.message}
                    onRetry={this.handleReset}
                />
            );
        }
        return this.props.children;
    }

    private readonly handleReset = (): void => {
        this.setState({ error: undefined });
        this.props.onReset?.();
    };
}
