import { Typography } from "@mui/material";
import * as React from "react";

interface State {
    error?: Error;
}

/** Keeps one broken section from blanking the whole showcase. */
export class ShowcaseErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
    override state: State = {};

    static getDerivedStateFromError(error: Error): State {
        return { error };
    }

    override render(): React.ReactNode {
        if (this.state.error) {
            return <Typography variant="body2">Showcase error: {this.state.error.message}</Typography>;
        }
        return this.props.children;
    }
}
