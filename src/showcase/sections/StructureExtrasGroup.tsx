import { Box, Stack } from "@mui/material";
import * as React from "react";

import {
    ActiveFilters,
    Breadcrumbs,
    Button,
    COLOR,
    ConfirmDialog,
    Dialog,
    KeyValueList,
    Legend,
    PanelBanner,
    PopoverPanel,
    SelectionBar,
    Slider,
    SPACE,
    StatusBadge,
    Stepper,
    Switch,
    TextField,
} from "../../lib";
import type { ActiveFilterItem } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";

const INITIAL_FILTERS: ActiveFilterItem[] = [
    { key: "status", label: "Status", value: "Open" },
    { key: "package", label: "Package", value: "P-04" },
    { key: "layer", label: "Layer", value: "Wearing course" },
];

/** Dialogs, active filters, breadcrumbs, popover panel, selection bar, key-value list, stepper, and legend demos. */
export function StructureExtrasGroup(): React.ReactElement {
    const [dialog, setDialog] = React.useState(false);
    const [headerlessOpen, setHeaderlessOpen] = React.useState(false);
    const [confirmOpen, setConfirmOpen] = React.useState(false);
    const [activeFilters, setActiveFilters] = React.useState<ActiveFilterItem[]>(INITIAL_FILTERS);
    const [step, setStep] = React.useState(1);
    const [hiddenLayers, setHiddenLayers] = React.useState<Record<string, boolean>>({});
    const [dialogTitle, setDialogTitle] = React.useState("Wearing course — ramp A");
    const [dialogChainage, setDialogChainage] = React.useState("CH 1450–1600");
    const [crumbLevel, setCrumbLevel] = React.useState(3);
    const [popoverAnchor, setPopoverAnchor] = React.useState<HTMLElement | null>(null);
    const [opacity, setOpacity] = React.useState(80);
    const [labelsOn, setLabelsOn] = React.useState(true);
    const [selectedCount, setSelectedCount] = React.useState(4);

    const crumbItems = [
        { id: "proj", label: "M1 Upgrade", onClick: () => setCrumbLevel(1) },
        { id: "pkg", label: "Package P-04", onClick: () => setCrumbLevel(2) },
        { id: "align", label: "Northbound", onClick: () => setCrumbLevel(3) },
        { id: "lot", label: "LOT-104" },
    ].slice(0, crumbLevel + 1);

    return (
        <>
            <ShowcaseGroup title="Dialog · ConfirmDialog · PopoverPanel">
                <Stack direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap">
                    <Button onClick={() => setDialog(true)}>Open form dialog</Button>
                    <Button onClick={() => setHeaderlessOpen(true)}>Open headerless dialog (even padding)</Button>
                    <Button variant="danger" icon="delete" onClick={() => setConfirmOpen(true)}>
                        Open confirm dialog
                    </Button>
                    <Button icon="adjust" onClick={e => setPopoverAnchor(e.currentTarget)}>
                        Open PopoverPanel
                    </Button>
                </Stack>
                <PopoverPanel
                    open={Boolean(popoverAnchor)}
                    anchorEl={popoverAnchor}
                    onClose={() => setPopoverAnchor(null)}
                    title="Layer options"
                    subtitle="Pavement lots"
                    footer={
                        <Stack direction="row" justifyContent="flex-end">
                            <Button size="sm" variant="primary" onClick={() => setPopoverAnchor(null)}>
                                Done
                            </Button>
                        </Stack>
                    }
                >
                    <Slider label="Opacity" value={opacity} onChange={setOpacity} min={0} max={100} format={n => `${n}%`} />
                    <Switch label="Show lot labels" checked={labelsOn} onChange={setLabelsOn} />
                </PopoverPanel>
                <Dialog
                    open={dialog}
                    onClose={() => setDialog(false)}
                    title="Edit lot LOT-104"
                    startAction={
                        <Button variant="danger" icon="delete" onClick={() => { setDialog(false); setConfirmOpen(true); }}>
                            Delete
                        </Button>
                    }
                    actions={
                        <>
                            <Button onClick={() => setDialog(false)}>Cancel</Button>
                            <Button variant="primary" onClick={() => setDialog(false)}>
                                Save
                            </Button>
                        </>
                    }
                >
                    <Stack spacing={SPACE.md}>
                        <TextField label="Title" value={dialogTitle} onChange={setDialogTitle} />
                        <TextField label="Chainage" value={dialogChainage} onChange={setDialogChainage} helperText="From – to, in metres" />
                    </Stack>
                </Dialog>
                <Dialog
                    open={headerlessOpen}
                    onClose={() => setHeaderlessOpen(false)}
                    headerless
                    title="Lot summary"
                    actions={<Button variant="primary" onClick={() => setHeaderlessOpen(false)}>Close</Button>}
                >
                    <Stack spacing={SPACE.md}>
                        <PanelBanner title="Lot summary" subtitle="Package P-04" icon="map" />
                        LOT-104 · CH 1450–1600
                    </Stack>
                </Dialog>
                <ConfirmDialog
                    open={confirmOpen}
                    onClose={() => setConfirmOpen(false)}
                    onConfirm={() => setConfirmOpen(false)}
                    title="Delete LOT-104?"
                    description="This removes LOT-104 and its 6 linked compaction test records. This action cannot be undone."
                    confirmLabel="Delete lot"
                    danger
                />
            </ShowcaseGroup>

            <ShowcaseGroup title="Breadcrumbs · SelectionBar · ActiveFilters">
                <Stack spacing={SPACE.md} className="vsui-narrow-wide">
                    <Box className="vsui-frame">
                        <Breadcrumbs items={crumbItems} />
                    </Box>
                    <SelectionBar count={selectedCount} label="lots selected" onClear={() => setSelectedCount(0)}>
                        <Button size="sm" icon="zoomTo">
                            Zoom
                        </Button>
                        <Button size="sm" icon="download">
                            Export
                        </Button>
                    </SelectionBar>
                    {selectedCount === 0 && (
                        <Box>
                            <Button size="sm" onClick={() => setSelectedCount(4)}>
                                Restore 4 selected
                            </Button>
                        </Box>
                    )}
                    <ActiveFilters
                        items={activeFilters}
                        onRemove={key => setActiveFilters(prev => prev.filter(f => f.key !== key))}
                        onClearAll={() => setActiveFilters([])}
                    />
                    {activeFilters.length === 0 && (
                        <Box>
                            <Button size="sm" onClick={() => setActiveFilters(INITIAL_FILTERS)}>
                                Restore sample filters
                            </Button>
                        </Box>
                    )}
                </Stack>
                <Note>Breadcrumbs keep 3+ level drill-downs oriented; SelectionBar presents bulk actions when items are checked.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="KeyValueList (attribute details)">
                <Box className="vsui-narrow vsui-frame">
                    <KeyValueList
                        items={[
                            { label: "Lot ID", value: "LOT-104", copyValue: "LOT-104" },
                            { label: "Chainage", value: "CH 1450–1600", copyValue: "CH 1450–1600" },
                            { label: "Package", value: "P-04 · Southbound" },
                            { label: "Area", value: "1,420 m²" },
                            { label: "Status", value: <StatusBadge tone="warning" label="Open" /> },
                        ]}
                    />
                </Box>
                <Note>Read-only 2-column attribute rows for DetailPanel and expanded ItemCards, with optional click-to-copy.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="Stepper (multi-step wizard)">
                <Stack spacing={SPACE.sm} className="vsui-narrow vsui-frame">
                    <Stepper
                        activeStep={step}
                        onStepClick={setStep}
                        steps={[
                            { id: "area", label: "Area" },
                            { id: "options", label: "Options" },
                            { id: "review", label: "Review" },
                        ]}
                    />
                    <Stack direction="row" spacing={SPACE.sm} justifyContent="space-between">
                        <Button size="sm" disabled={step === 0} onClick={() => setStep(s => Math.max(0, s - 1))}>
                            Back
                        </Button>
                        <Button size="sm" variant="primary" onClick={() => setStep(s => (s < 2 ? s + 1 : 0))}>
                            {step < 2 ? "Next" : "Restart"}
                        </Button>
                    </Stack>
                </Stack>
                <Note>Compact 360px-ready step bar. Completed steps are clickable to jump back.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="Legend (map &amp; chart layers)">
                <Stack spacing={SPACE.sm} className="vsui-narrow-wide vsui-frame">
                    <Legend
                        items={[
                            { id: "pass", label: "Passed", color: COLOR.status.success.solid, count: 42, active: !hiddenLayers.pass, onClick: () => setHiddenLayers(h => ({ ...h, pass: !h.pass })) },
                            { id: "open", label: "Open", color: COLOR.status.warning.solid, count: 14, active: !hiddenLayers.open, onClick: () => setHiddenLayers(h => ({ ...h, open: !h.open })) },
                            { id: "fail", label: "Failed", color: COLOR.status.error.solid, count: 4, active: !hiddenLayers.fail, onClick: () => setHiddenLayers(h => ({ ...h, fail: !h.fail })) },
                            { id: "align", label: "Alignment", color: COLOR.accent.primary, variant: "line" },
                            { id: "lot", label: "Lot boundary", color: COLOR.brand.banner, variant: "swatch" },
                        ]}
                    />
                </Stack>
                <Note>Click items with onClick to toggle visibility. Supports dot, swatch, and line symbols.</Note>
            </ShowcaseGroup>
        </>
    );
}
