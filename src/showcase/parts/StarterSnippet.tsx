import { Box, Typography } from "@mui/material";
import * as React from "react";

import { ShowcaseGroup } from "./ShowcaseSection";
import { Button, Section } from "../../lib";

const STARTER_SNIPPET = `import { LayoutElement, type LayoutElementProperties } from "@vertigis/web/components";
import { Button, ErrorBoundary, SidebarPanel, VsuiThemeProvider } from "@geosynk/vsw-ui";

export default function MyWidget(props: LayoutElementProperties<MyModel>) {
    return (
        <LayoutElement {...props}>
            <VsuiThemeProvider>
                <ErrorBoundary title="My widget failed">
                    <SidebarPanel title="Lots" state="ready" footer={<Button variant="primary">Save</Button>}>
                        {/* Panel body */}
                    </SidebarPanel>
                </ErrorBoundary>
            </VsuiThemeProvider>
        </LayoutElement>
    );
}`;

/** Collapsible starter boilerplate snippet for new VertiGIS Web widget panels. */
export function StarterSnippet(): React.ReactElement {
    const [copied, setCopied] = React.useState(false);
    const copy = (): void => {
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(STARTER_SNIPPET).catch((): void => undefined);
        }
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1400);
    };

    return (
        <ShowcaseGroup title="Quick start (widget shell)">
            <Box maxWidth={760} width="100%">
                <Section
                    title="Starter boilerplate (LayoutElement + VsuiThemeProvider + ErrorBoundary)"
                    defaultOpen={false}
                    action={
                        <Button size="sm" variant="ghost" icon={copied ? "check" : "copy"} onClick={copy}>
                            {copied ? "Copied" : "Copy"}
                        </Button>
                    }
                >
                    <Typography variant="caption" component="pre" className="vsui-code-block">
                        {STARTER_SNIPPET}
                    </Typography>
                </Section>
            </Box>
        </ShowcaseGroup>
    );
}
