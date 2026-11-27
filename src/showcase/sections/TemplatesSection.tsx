import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { LOT_ROWS, STATUS_TONE } from "./sampleData";
import {
    Button,
    ButtonBar,
    Chip,
    DetailPanel,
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

export function TemplatesSection(): React.ReactElement {
    const [state, setState] = React.useState<PanelState>("ready");
    const [q, setQ] = React.useState("");
    const [open, setOpen] = React.useState<string | null>(null);
    const [tab, setTab] = React.useState<"details" | "tests">("details");
    const rows = LOT_ROWS.filter(r => `${r.id} ${r.title}`.toLowerCase().includes(q.toLowerCase()));
    const lot = LOT_ROWS.find(r => r.id === open);

    return (
        <ShowcaseSection
            id="templates"
            title="Templates"
            description="Whole panels. Start every new panel from one of these, so header, toolbar, states and footer are the same in every app."
        >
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
                <ShowcaseGroup title="SidebarPanel">
                    <Box className="vsui-panel-frame">
                        <SidebarPanel
                            title="Pavement lots"
                            subtitle={`${rows.length} of ${LOT_ROWS.length} lots`}
                            actions={<IconButton icon="refresh" label="Refresh" />}
                            state={state === "ready" && rows.length === 0 ? "empty" : state}
                            loadingLabel="Loading lots…"
                            empty={{ icon: "search", title: q ? `No results for “${q}”` : "No lots yet", action: q ? <Button onClick={() => setQ("")}>Clear search</Button> : undefined }}
                            error={{ description: "The lot service did not answer.", onRetry: () => setState("ready") }}
                            padding="dense"
                            toolbar={
                                <Toolbar divided>
                                    <SearchField value={q} onChange={setQ} placeholder="Search lots" onFilterClick={() => undefined} />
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
                                <Chip label="Open" selected onClick={() => undefined} />
                                <Chip label="Failed" onClick={() => undefined} />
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
                    </Box>
                </ShowcaseGroup>

                <ShowcaseGroup title="DetailPanel">
                    <Box className="vsui-panel-frame">
                        <DetailPanel
                            title={lot?.id ?? "LOT-117"}
                            subtitle={lot?.title ?? "Subgrade — south bound"}
                            onBack={() => setOpen(null)}
                            actions={<IconButton icon="openExternal" label="Open in TeamBinder" />}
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
                            <InlineMessage tone="warning" title="2 tests failed">
                                Compaction below 95% at CH 2210 and CH 2290.
                            </InlineMessage>
                            <Section title="Location" defaultOpen>
                                <Typography variant="body2">{lot?.chainage ?? "CH 2100–2400"}</Typography>
                            </Section>
                            <Section title="Tests" count={lot?.tests ?? 9} defaultOpen={false}>
                                <ListRow title="Compaction" meta="CH 2210 · 93%" density="sm" badges={<StatusBadge tone="error" label="Fail" />} />
                            </Section>
                        </DetailPanel>
                    </Box>
                </ShowcaseGroup>
            </Stack>
        </ShowcaseSection>
    );
}
