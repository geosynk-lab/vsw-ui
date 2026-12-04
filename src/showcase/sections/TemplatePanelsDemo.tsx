import { Box, Stack } from "@mui/material";
import * as React from "react";

import { DockPanelDemo } from "./DockAndLoadingDemos";
import { DockLayoutDemo } from "./DockLayoutDemos";
import { LOT_ROWS, STATUS_TONE } from "./sampleData";
import type { SampleLot } from "./sampleData";
import { DataTable, FormPanel, NumberField, Select, SPACE, StatusBadge, TablePanel, TextField, ToggleGroup } from "../../lib";
import type { Column } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";

type FormMode = "clean" | "dirty" | "invalid" | "saving" | "failed";
type TableMode = "rows" | "loading" | "empty" | "error";

const COLUMNS: Column<SampleLot>[] = [
    { key: "id", header: "Lot", sortValue: r => r.id },
    { key: "status", header: "Status", render: r => <StatusBadge tone={STATUS_TONE[r.status]} label={r.status} /> },
    { key: "tests", header: "Tests", align: "right", sortValue: r => r.tests },
];

/** FormPanel and TablePanel with every state, so an app never composes a form or table page by hand. */
export function TemplatePanelsDemo(): React.ReactElement {
    const [formMode, setFormMode] = React.useState<FormMode>("dirty");
    const [tableMode, setTableMode] = React.useState<TableMode>("rows");
    const [name, setName] = React.useState("Base course — north bound");
    const [active, setActive] = React.useState("LOT-104");
    const invalid = formMode === "invalid";

    return (
        <>
            <ShowcaseGroup title="FormPanel (fields, one primary button, dirty / saving / failed)">
                <Stack spacing={SPACE.sm}>
                    <ToggleGroup
                        label="Form state"
                        size="sm"
                        value={formMode}
                        onChange={setFormMode}
                        options={[
                            { value: "clean", label: "Clean" },
                            { value: "dirty", label: "Unsaved" },
                            { value: "invalid", label: "Invalid" },
                            { value: "saving", label: "Saving" },
                            { value: "failed", label: "Save failed" },
                        ]}
                    />
                    <Box className="vsui-panel-frame">
                        <FormPanel
                            title="Edit lot"
                            subtitle="LOT-101"
                            onBack={() => undefined}
                            onSave={() => setFormMode("saving")}
                            onCancel={() => setFormMode("clean")}
                            dirty={formMode !== "clean"}
                            valid={!invalid}
                            saving={formMode === "saving"}
                            saveError={formMode === "failed" ? "The server did not answer. Your changes are kept." : undefined}
                        >
                            <TextField label="Name" required value={invalid ? "" : name} onChange={setName} error={invalid ? "Enter a name" : undefined} />
                            <Select<"Open" | "Closed">
                                label="Status"
                                value="Open"
                                onChange={() => undefined}
                                options={[
                                    { value: "Open", label: "Open" },
                                    { value: "Closed", label: "Closed" },
                                ]}
                            />
                            <NumberField label="Thickness" value={150} onChange={() => undefined} unit="mm" />
                            <TextField label="Notes" multiline minRows={3} value="" onChange={() => undefined} helperText="Shown on the lot report." />
                        </FormPanel>
                    </Box>
                    <Note>Save is disabled until the form is dirty and valid. A failed save shows above the fields; field errors stay on the field.</Note>
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="TablePanel (full-bleed table; loading, empty and error are table props)">
                <Stack spacing={SPACE.sm}>
                    <ToggleGroup
                        label="Table state"
                        size="sm"
                        value={tableMode}
                        onChange={setTableMode}
                        options={[
                            { value: "rows", label: "Rows" },
                            { value: "loading", label: "Loading" },
                            { value: "empty", label: "Empty" },
                            { value: "error", label: "Error" },
                        ]}
                    />
                    <Box className="vsui-panel-frame vsui-panel-frame-short">
                        <TablePanel title="Lots" subtitle="Package P-01">
                            <DataTable
                                label="Lots"
                                size="sm"
                                columns={COLUMNS}
                                rows={tableMode === "rows" ? LOT_ROWS : []}
                                rowKey={r => r.id}
                                activeKey={active}
                                onRowClick={r => setActive(r.id)}
                                loading={tableMode === "loading"}
                                error={tableMode === "error" ? { description: "The lots service did not answer.", onRetry: () => setTableMode("rows") } : undefined}
                                empty={{ title: "No lots in this package", description: "Add a lot to start testing." }}
                            />
                        </TablePanel>
                    </Box>
                    <Note>DataTable, DataGrid and AdvancedTable all take size, activeKey, loading, error and empty.</Note>
                </Stack>
            </ShowcaseGroup>
            <DockPanelDemo />
            <DockLayoutDemo />
        </>
    );
}
