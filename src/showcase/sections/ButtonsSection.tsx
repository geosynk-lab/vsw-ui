import { Box, Stack } from "@mui/material";
import * as React from "react";

import { ToolGroupDemo } from "./ToolGroupDemo";
import { ToolRailDemo } from "./ToolRailDemo";
import { Button, ButtonBar, FormFooter, IconButton, SPACE, ToggleGroup } from "../../lib";
import type { ButtonVariant, IconButtonVariant } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note, ShowcaseSection } from "../parts/ShowcaseSection";
import { STATES, StateMatrix, stateProps } from "../parts/StateMatrix";
import type { ShowState } from "../parts/StateMatrix";

const BUTTON_VARIANTS: readonly ButtonVariant[] = ["primary", "secondary", "ghost", "danger"];
const BUTTON_STATES: readonly ShowState[] = [...STATES, "loading"];
const ICON_VARIANTS: readonly IconButtonVariant[] = ["ghost", "ghost-danger", "outlined", "primary", "danger"];
const ICON_STATES: readonly ShowState[] = [...STATES, "selected", "selected hover"];

export function ButtonsSection(): React.ReactElement {
    const [view, setView] = React.useState<"list" | "map" | "table">("list");
    const [unit, setUnit] = React.useState<"m" | "km">("m");
    const [filters, setFilters] = React.useState(3);
    const [period, setPeriod] = React.useState<"day" | "week" | "month">("week");
    const [saving, setSaving] = React.useState(false);

    return (
        <ShowcaseSection
            id="buttons"
            title="Buttons"
            description="Secondary (outlined) is the default button. Use one primary per view. Hover and focus are forced here with vsui-force-* classes, styled exactly like the real states."
        >
            <ShowcaseGroup title="Button · variant × state">
                <StateMatrix
                    rows={BUTTON_VARIANTS}
                    columns={BUTTON_STATES}
                    render={(variant, state) => (
                        <Button variant={variant} icon={state === "loading" ? "save" : undefined} {...stateProps(state)}>
                            {state === "loading" ? "Saving" : "Save"}
                        </Button>
                    )}
                />
            </ShowcaseGroup>

            <ShowcaseGroup title="Button · size">
                <Stack direction="row" spacing={SPACE.sm} alignItems="center" useFlexGap flexWrap="wrap">
                    <Button variant="primary">Medium 32</Button>
                    <Button variant="primary" size="sm">
                        Small 28
                    </Button>
                    <Button>Medium 32</Button>
                    <Button size="sm">Small 28</Button>
                </Stack>
                <Note>md (32px) is the default. sm (28px) only in dense rows: table rows, compact toolbars.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="Button · content">
                <Stack direction="row" spacing={SPACE.sm} alignItems="center" useFlexGap flexWrap="wrap">
                    <Button>Text only</Button>
                    <Button icon="add">Icon + text</Button>
                    <Button endIcon="expand">Menu</Button>
                    <Button variant="ghost" endIcon="openExternal">
                        Open in TeamBinder
                    </Button>
                    <Button variant="danger" icon="delete">
                        Delete
                    </Button>
                </Stack>
                <Box className="vsui-narrow">
                    <Button variant="primary" fullWidth icon="search">
                        Full width
                    </Button>
                </Box>
                <Note>Icon before the label for the action (add, save, delete). Icon after the label only for “opens something”: expand, openExternal.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="IconButton · variant × state">
                <StateMatrix
                    rows={ICON_VARIANTS}
                    columns={ICON_STATES}
                    render={(variant, state) =>
                        state.startsWith("selected") && (variant === "primary" || variant === "danger" || variant === "ghost-danger") ? (
                            <Note>n/a</Note>
                        ) : (
                        <IconButton
                            icon={variant === "danger" || variant === "ghost-danger" ? "delete" : "filter"}
                            label={variant === "danger" || variant === "ghost-danger" ? "Delete" : "Filter"}
                            variant={variant}
                            selected={state.startsWith("selected")}
                            {...stateProps(state)}
                        />
                        )
                    }
                />
                <Stack direction="row" spacing={SPACE.sm} alignItems="center" useFlexGap flexWrap="wrap">
                    <IconButton icon="refresh" label="Refresh (md 32)" />
                    <IconButton icon="refresh" label="Refresh (sm 28)" size="sm" />
                    <IconButton icon="filter" label="Pick a preset (menuMark)" menuMark />
                    <IconButton icon="filter" label="Pick a preset (menuMark, sm)" menuMark size="sm" />
                    <IconButton icon="filter" label="Pick a preset (menuMark, disabled)" menuMark disabled />
                    <IconButton icon="more" label="More actions" variant="outlined" />
                    <IconButton icon="more" label="More actions" variant="outlined" size="sm" />
                    <IconButton icon="filter" label="Active filters" variant="outlined" badge={filters} onBadgeClear={() => setFilters(0)} onClick={() => setFilters(n => n + 1)} />
                    <IconButton icon="layers" label="Queued changes" variant="outlined" badge={120} />
                </Stack>
                <Note>
                  Every IconButton has a label: it becomes the tooltip (top) and the accessible name. ghost in toolbars and rows;
                  outlined when it stands alone. selected is for on/off toggles (ghost or outlined only). The count badge sits on the
                  button corner; with onBadgeClear it turns into a red close on hover or focus and clears the count (try the filter one).
                </Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="ButtonBar">
                <Stack spacing={SPACE.md} className="vsui-narrow vsui-frame">
                    <ButtonBar>
                        <Button>Cancel</Button>
                        <Button variant="primary">Save</Button>
                    </ButtonBar>
                    <ButtonBar
                        start={
                            <Button variant="danger" icon="delete">
                                Delete
                            </Button>
                        }
                    >
                        <Button>Cancel</Button>
                        <Button variant="primary">Save</Button>
                    </ButtonBar>
                    <ButtonBar start={<Button variant="ghost">Reset</Button>}>
                        <Button variant="primary" icon="filter">
                            Apply filters
                        </Button>
                    </ButtonBar>
                </Stack>
                <Note>Right aligned: secondary, then the one primary last. A destructive or reset action sits apart on the left.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="FormFooter (standard form / editor actions)">
                <Stack spacing={SPACE.md} className="vsui-narrow-wide vsui-frame">
                    <FormFooter status="Unsaved changes" onCancel={() => undefined} onSave={() => setSaving(s => !s)} saving={saving} />
                    <FormFooter onExit={() => undefined} onPrint={() => undefined} onSave={() => undefined} saveLabel="Apply" />
                    <FormFooter onDelete={() => undefined} onCancel={() => undefined} onSave={() => undefined} canSave={false} />
                    <FormFooter inset size="sm" status="Saved · v8 (standalone inset footer)" onExit={() => undefined} onSave={() => undefined} />
                </Stack>
                <Note>Standardizes Cancel, Exit, Print, Delete, and Save (with loading &amp; dirty state) across every editor and form panel.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="ToggleGroup (segmented)">
                <Stack spacing={SPACE.md} alignItems="flex-start">
                    <ToggleGroup
                        label="View"
                        value={view}
                        onChange={setView}
                        options={[
                            { value: "list", label: "List", icon: "menu" },
                            { value: "map", label: "Map", icon: "map" },
                            { value: "table", label: "Table", icon: "layers" },
                        ]}
                    />
                    <ToggleGroup
                        label="View (icons)"
                        value={view}
                        onChange={setView}
                        options={[
                            { value: "list", icon: "menu", tooltip: "List" },
                            { value: "map", icon: "map", tooltip: "Map" },
                            { value: "table", icon: "layers", tooltip: "Table" },
                        ]}
                    />
                    <ToggleGroup
                        label="Unit"
                        size="sm"
                        value={unit}
                        onChange={setUnit}
                        options={[
                            { value: "m", label: "m" },
                            { value: "km", label: "km" },
                        ]}
                    />
                    <Box className="vsui-narrow">
                        <ToggleGroup
                            label="Period"
                            fullWidth
                            value={period}
                            onChange={setPeriod}
                            options={[
                                { value: "day", label: "Day" },
                                { value: "week", label: "Week" },
                                { value: "month", label: "Month", disabled: true },
                            ]}
                        />
                    </Box>
                </Stack>
                <Note>Pick exactly one of 2–4 options. More options or a long list → Select.</Note>
            </ShowcaseGroup>

            <ToolGroupDemo />
            <ToolRailDemo />
        </ShowcaseSection>
    );
}
