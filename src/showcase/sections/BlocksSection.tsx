import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import {
    Avatar,
    Button,
    DragHandle,
    DropIndicator,
    FloatingPanel,
    IconButton,
    ListRow,
    MapLabel,
    MenuButton,
    Popconfirm,
    SPACE,
    ScrollArea,
    SidebarPanel,
    StrokePicker,
    TextField,
    Thumbnail,
    ToastProvider,
    ToolRail,
    TruncatedText,
    useToast,
} from "../../lib";
import type { StrokeValue } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note, ShowcaseSection } from "../parts/ShowcaseSection";

/** A plan-page thumbnail drawn inline, so the showcase needs no network (sample data). */
const PLAN = `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#eef3f8"/><path d="M8 60 30 20l18 26 10-12 14 26Z" fill="#9ec5f4"/><path d="M8 66h64" stroke="#2a78d6" stroke-width="3"/></svg>'
)}`;

function ToastButtons(): React.ReactElement {
    const toast = useToast();
    return (
        <Stack direction="row" spacing={SPACE.sm}>
            <Button onClick={() => toast.show({ message: "Mark-up saved", tone: "success" })}>Show toast</Button>
            <Button
                onClick={() => {
                    toast.show({ message: "Exported 12 mark-ups", tone: "info" });
                    toast.show({ message: "Link copied", tone: "success" });
                }}
            >
                Queue two
            </Button>
        </Stack>
    );
}

export function BlocksSection(): React.ReactElement {
    const [confirmAnchor, setConfirmAnchor] = React.useState<HTMLElement | null>(null);
    const [stroke, setStroke] = React.useState<StrokeValue>({ width: 3, dash: "dash", arrow: "end" });

    return (
        <ShowcaseSection id="blocks" title="Blocks" description="Small building blocks for map widgets: floating panels and labels over the map, toasts, a quick confirm, people, pictures, long text, drag handles and line styles.">
            <ShowcaseGroup title="FloatingPanel · MapLabel (over a map)">
                <Box className="vsui-map-mock">
                    <FloatingPanel placement="top-right" label="Selection tools" inset="sm">
                        <Box padding={SPACE.xs}>
                            <ToolRail label="Selection tools">
                                <IconButton icon="union" label="Union" size="sm" />
                                <IconButton icon="split" label="Split" size="sm" />
                                <IconButton icon="bringToFront" label="Bring to front" size="sm" />
                                <IconButton icon="delete" label="Delete" variant="ghost-danger" size="sm" />
                            </ToolRail>
                        </Box>
                    </FloatingPanel>
                    <FloatingPanel placement="bottom-left" label="Measurement" inset="sm">
                        <Stack padding={SPACE.sm}>
                            <Typography variant="caption" color="text.secondary">
                                Length
                            </Typography>
                            <Typography variant="subtitle2">128.4 m</Typography>
                        </Stack>
                    </FloatingPanel>
                    <MapLabel scale={0.8} style={{ left: 40, top: 40 }}>
                        CH 4500
                    </MapLabel>
                    <MapLabel style={{ left: 150, top: 90 }}>42.6 m</MapLabel>
                    <MapLabel scale={1.5} tone="accent" style={{ left: 260, top: 130 }}>
                        LOT-104
                    </MapLabel>
                </Box>
            </ShowcaseGroup>

            <ShowcaseGroup title="ToastProvider · useToast · Popconfirm (also from a menu item)">
                <ToastProvider>
                    <Stack direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap">
                        <ToastButtons />
                        <Button variant="ghost" icon="delete" onClick={e => setConfirmAnchor(e.currentTarget)}>
                            Delete all
                        </Button>
                        <Popconfirm
                            open={Boolean(confirmAnchor)}
                            anchorEl={confirmAnchor}
                            onClose={() => setConfirmAnchor(null)}
                            onConfirm={() => undefined}
                            title="Delete all 12 mark-ups?"
                            description="This cannot be undone."
                            confirmLabel="Delete"
                            danger
                        />
                        <MenuButton
                            tooltip="Mark-up actions"
                            items={[
                                { label: "Rename", icon: "edit", onClick: () => undefined },
                                { label: "Delete", icon: "delete", danger: true, confirm: { title: "Delete this mark-up?", description: "This cannot be undone." }, onClick: () => undefined },
                            ]}
                        />
                    </Stack>
                </ToastProvider>
            </ShowcaseGroup>

            <ShowcaseGroup title="Avatar · Thumbnail · TruncatedText · DragHandle · ScrollArea">
                <Stack direction="row" spacing={SPACE.sm} alignItems="center">
                    <Avatar name="Davood Kazemi" />
                    <Avatar name="Kim Lee" />
                    <Avatar name="Site Engineering" />
                    <Avatar name="Ana Ruiz" size="sm" />
                    <Thumbnail src={PLAN} alt="Plan page 3" size="sm" />
                    <Thumbnail src={PLAN} alt="Plan page 3" />
                </Stack>
                <Box maxWidth={220}>
                    <TruncatedText text="6100 - Type A Fill Placement - MCF2: CH4500 - CH4715 - Layer 01" />
                </Box>
                <Box maxWidth={360}>
                    <ScrollArea label="Mark-ups" maxHeight={120}>
                        {["Revision cloud", "Arrow to kerb", "Area A", "Note at pit 3", "Dimension"].map(t => (
                            <ListRow key={t} title={t} size="sm" leading={<DragHandle label={`Reorder ${t}`} />} trailing={<Avatar name="Kim Lee" label="Assigned to Kim Lee" size="sm" interactive={false} />} onClick={() => undefined} />
                        ))}
                    </ScrollArea>
                </Box>
            </ShowcaseGroup>

            <ShowcaseGroup title="Thumbnail · size xs beside a title (20px, no frame)">
                <Box maxWidth={360}>
                    <ListRow title="Revision cloud" size="sm" leading={<Thumbnail src={PLAN} alt="" size="xs" />} />
                    <ListRow title="Arrow to kerb" meta="Symbol" size="sm" leading={<Thumbnail src={PLAN} alt="Arrow symbol" size="xs" fit="contain" />} />
                </Box>
            </ShowcaseGroup>

            <ShowcaseGroup title="DropIndicator (drag-to-reorder: before and after)">
                <Box maxWidth={360}>
                    {["Revision cloud", "Arrow to kerb", "Area A"].map((t, i) => (
                        <Box key={t} position="relative">
                            <ListRow title={t} size="sm" leading={<DragHandle label={`Reorder ${t}`} />} />
                            {i === 0 && <DropIndicator placement="before" />}
                            {i === 1 && <DropIndicator placement="after" inset={3} />}
                        </Box>
                    ))}
                </Box>
            </ShowcaseGroup>

            <ShowcaseGroup title="Panel width (SidebarPanel responsive)">
                <Stack direction="row" spacing={SPACE.lg} useFlexGap flexWrap="wrap" alignItems="flex-start">
                    {[260, 400].map(w => (
                        <Box key={w} width={w} height={150} className="vsui-panel-frame">
                            <SidebarPanel title={`${w}px panel`} state="ready" responsive>
                                <Stack spacing={SPACE.sm}>
                                    <TextField layout="inline" labelWidth={88} label="Lot code" value="LOT-104" onChange={() => undefined} size="sm" />
                                    <TextField layout="inline" labelWidth={88} label="Chainage" value="CH 1450" onChange={() => undefined} size="sm" />
                                </Stack>
                            </SidebarPanel>
                        </Box>
                    ))}
                </Stack>
                <Note>With responsive, layouts follow the panel, not the screen: under 320px inline labels move above their control.</Note>
            </ShowcaseGroup>

            <ShowcaseGroup title="StrokePicker">
                <Box maxWidth={260}>
                    <StrokePicker label="Line" value={stroke} onChange={setStroke} arrows />
                </Box>
                <Note>Width, pattern and arrowheads, each shown as a sample of the line. StrokePreview draws the same samples for legends and buttons.</Note>
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}
