import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { LOT_ROWS, STATUS_TONE } from "./sampleData";
import {
    Button,
    ButtonBar,
    Checkbox,
    Chip,
    DetailPanel,
    DrawerPanel,
    FormFooter,
    IconButton,
    InlineMessage,
    ListRow,
    SearchField,
    Section,
    SidebarPanel,
    SPACE,
    StatusBadge,
    ToggleGroup,
    Toolbar,
} from "../../lib";
import type { PanelState } from "../../lib";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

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

export function TemplatesSection(): React.ReactElement {
    const [state, setState] = React.useState<PanelState>("ready");
    const [q, setQ] = React.useState("");
    const [statusFilter, setStatusFilter] = React.useState<"Open" | "Failed" | null>(null);
    const [drawerOpen, setDrawerOpen] = React.useState(false);
    const [copiedStarter, setCopiedStarter] = React.useState(false);
    const [open, setOpen] = React.useState<string | null>(null);
    const [tab, setTab] = React.useState<"details" | "tests">("details");
    const rows = LOT_ROWS.filter(r => {
        const matchesQuery = `${r.id} ${r.title}`.toLowerCase().includes(q.toLowerCase());
        const matchesStatus = !statusFilter || r.status === statusFilter;
        return matchesQuery && matchesStatus;
    });
    const lot = LOT_ROWS.find(r => r.id === open);
    const toggleStatus = (status: "Open" | "Failed"): void => setStatusFilter(prev => (prev === status ? null : status));

    const copyStarter = (): void => {
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(STARTER_SNIPPET).catch((): void => undefined);
        }
        setCopiedStarter(true);
        window.setTimeout(() => setCopiedStarter(false), 1400);
    };

    return (
        <ShowcaseSection
            id="templates"
            title="Templates"
            description="Whole panels. Start every new panel from one of these, so header, toolbar, states and footer are the same in every app."
        >
            <ShowcaseGroup title="Quick start (widget shell)">
                <Box maxWidth={760} width="100%">
                    <Section
                        title="Starter boilerplate (LayoutElement + VsuiThemeProvider + ErrorBoundary)"
                        defaultOpen={false}
                        action={
                            <Button size="sm" variant="ghost" icon={copiedStarter ? "check" : "copy"} onClick={copyStarter}>
                                {copiedStarter ? "Copied" : "Copy"}
                            </Button>
                        }
                    >
                        <Typography variant="caption" component="pre" className="vsui-code-block">
                            {STARTER_SNIPPET}
                        </Typography>
                    </Section>
                </Box>
            </ShowcaseGroup>
            <ShowcaseGroup title="Body state">
                <ToggleGroup
                    label="Panel state"
                    size="sm"
                    value={state}
                    onChange={setState}
                    options={[
                        { value: "ready", label: "Ready" },
                        { value: "loading", label: "Loading" },
                        { value: "empty", label: "Empty" },
                        { value: "error", label: "Error" },
                    ]}
                />
            </ShowcaseGroup>
            <Stack direction="row" spacing={SPACE.xl} useFlexGap flexWrap="wrap" alignItems="flex-start">
                <ShowcaseGroup title="SidebarPanel + DrawerPanel (click filter icon)">
                    <Box position="relative" className="vsui-panel-frame">
                        <SidebarPanel
                            title="Pavement lots"
                            subtitle={`${rows.length} of ${LOT_ROWS.length} lots`}
                            actions={<IconButton icon="refresh" label="Refresh" />}
                            state={state === "ready" && rows.length === 0 ? "empty" : state}
                            loadingLabel="Loading lots…"
                            empty={{
                                icon: "search",
                                title: q || statusFilter ? "No matching lots" : "No lots yet",
                                action:
                                    q || statusFilter ? (
                                        <Button
                                            onClick={() => {
                                                setQ("");
                                                setStatusFilter(null);
                                            }}
                                        >
                                            Clear filters
                                        </Button>
                                    ) : undefined,
                            }}
                            error={{ description: "The lot service did not answer.", onRetry: () => setState("ready") }}
                            padding="dense"
                            toolbar={
                                <Toolbar divided>
                                    <SearchField
                                        value={q}
                                        onChange={setQ}
                                        placeholder="Search lots"
                                        onFilterClick={() => setDrawerOpen(true)}
                                        activeFilters={statusFilter ? 1 : 0}
                                        onClearFilters={() => setStatusFilter(null)}
                                    />
                                </Toolbar>
                            }
                            footer={
                                <ButtonBar>
                                    <Button icon="download">Export</Button>
                                    <Button variant="primary" icon="add">
                                        New lot
                                    </Button>
                                </ButtonBar>
                            }
                        >
                            <Stack direction="row" spacing={SPACE.xs} paddingX={SPACE.sm} useFlexGap flexWrap="wrap">
                                <Chip label="Open" selected={statusFilter === "Open"} onClick={() => toggleStatus("Open")} />
                                <Chip label="Failed" selected={statusFilter === "Failed"} onClick={() => toggleStatus("Failed")} />
                            </Stack>
                            <Stack>
                                {rows.map(r => (
                                    <ListRow
                                        key={r.id}
                                        title={r.id}
                                        meta={r.title}
                                        badges={<StatusBadge tone={STATUS_TONE[r.status]} label={r.status} />}
                                        actions={<IconButton icon="zoomTo" label="Zoom to lot" size="sm" />}
                                        onClick={() => setOpen(r.id)}
                                        selected={open === r.id}
                                    />
                                ))}
                            </Stack>
                        </SidebarPanel>
                        <DrawerPanel
                            open={drawerOpen}
                            onClose={() => setDrawerOpen(false)}
                            title="Filter lots"
                            subtitle="Slide-over panel drawer"
                            footer={
                                <FormFooter
                                    onCancel={() => {
                                        setStatusFilter(null);
                                        setDrawerOpen(false);
                                    }}
                                    cancelLabel="Reset"
                                    onSave={() => setDrawerOpen(false)}
                                    saveLabel="Apply"
                                />
                            }
                        >
                            <Section title="Status" defaultOpen>
                                <Stack>
                                    <Checkbox label="Open only" checked={statusFilter === "Open"} onChange={v => setStatusFilter(v ? "Open" : null)} />
                                    <Checkbox label="Failed only" checked={statusFilter === "Failed"} onChange={v => setStatusFilter(v ? "Failed" : null)} />
                                </Stack>
                            </Section>
                        </DrawerPanel>
                    </Box>
                </ShowcaseGroup>

                <ShowcaseGroup title="DetailPanel">
                    <Box className="vsui-panel-frame">
                        <DetailPanel
                            title={lot?.id ?? "LOT-117"}
                            subtitle={lot?.title ?? "Subgrade — south bound"}
                            onBack={() => setOpen(null)}
                            actions={<IconButton icon="openExternal" label="Open in TeamBinder" />}
                            state={state}
                            loadingLabel="Loading lot details…"
                            empty={{ title: "No lot selected", description: "Select a lot from the list to inspect its details." }}
                            error={{ description: "Could not load lot details.", onRetry: () => setState("ready") }}
                            badges={
                                <>
                                    <StatusBadge tone={STATUS_TONE[lot?.status ?? "Failed"]} label={lot?.status ?? "Failed"} />
                                    <StatusBadge label={`${lot?.tests ?? 9} tests`} />
                                </>
                            }
                            tabs={[
                                { value: "details", label: "Details" },
                                { value: "tests", label: "Tests", count: lot?.tests ?? 9 },
                            ]}
                            tab={tab}
                            onTabChange={setTab}
                            footer={
                                <ButtonBar start={<Button variant="ghost">Reset</Button>}>
                                    <Button variant="primary" icon="save">
                                        Save
                                    </Button>
                                </ButtonBar>
                            }
                        >
                            {tab === "details" ? (
                                <>
                                    <InlineMessage tone="warning" title="2 tests failed">
                                        Compaction below 95% at CH 2210 and CH 2290.
                                    </InlineMessage>
                                    <Section title="Location" defaultOpen>
                                        <Typography variant="body2">{lot?.chainage ?? "CH 2100–2400"}</Typography>
                                    </Section>
                                    <Section title="Summary" defaultOpen={false}>
                                        <Typography variant="body2" color="text.secondary">
                                            Package P-04 · Status: {lot?.status ?? "Failed"}
                                        </Typography>
                                    </Section>
                                </>
                            ) : (
                                <Section title="Test results" count={lot?.tests ?? 9} defaultOpen>
                                    <ListRow title="Compaction" meta="CH 2210 · 93%" density="sm" badges={<StatusBadge tone="error" label="Fail" />} />
                                    <ListRow title="Compaction" meta="CH 2290 · 94%" density="sm" badges={<StatusBadge tone="error" label="Fail" />} />
                                    <ListRow title="Moisture content" meta="CH 2310 · 11.2%" density="sm" badges={<StatusBadge tone="success" label="Pass" />} />
                                </Section>
                            )}
                        </DetailPanel>
                    </Box>
                </ShowcaseGroup>
            </Stack>
        </ShowcaseSection>
    );
}
