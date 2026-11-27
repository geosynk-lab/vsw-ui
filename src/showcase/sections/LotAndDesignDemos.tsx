import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Button, ButtonBar, GroupTree, IconButton, ItemCard, KeyValueList, ProgressBar, SPACE, StatusBadge } from "../../lib";
import type { TreeGroup } from "../../lib";
import { ShowcaseGroup } from "../parts/ShowcaseSection";

interface DesignFileItem {
    id: string;
    name: string;
    subtitle: string;
    state: string;
    stateTone: "info" | "warning" | "success";
    meta: string;
}

const DESIGN_FILES: DesignFileItem[] = [
    {
        id: "f1",
        name: "NEL-EST-NEA-6100-CBR-MD3-0001.ifc",
        subtitle: "A01.01 - 6100 - 3D Model",
        state: "Shared",
        stateTone: "info",
        meta: "6100-201 · updated 29 Oct 2026 by Lucinda.Cash",
    },
    {
        id: "f2",
        name: "NEL-EST-NEA-6200-CBR-MD3-0001.ifc",
        subtitle: "A01.01 - 6200 - 3D Model",
        state: "QA Published",
        stateTone: "warning",
        meta: "6200-201 · updated 29 Aug 2026 by Tim.Wright",
    },
    {
        id: "f3",
        name: "NEL-EST-NEA-6200-CBR-MD3-0011.ifc",
        subtitle: "A01.01 - 6200 - 3D Precast TL Barrier",
        state: "Published",
        stateTone: "success",
        meta: "6200-201 · updated 16 Nov 2026 by Cess.Montano",
    },
];

const DESIGN_TREE: TreeGroup<DesignFileItem>[] = [
    {
        id: "civil",
        label: "Civil",
        icon: "layers",
        count: 150,
        actions: <IconButton icon="circle" label="Select all in Civil" size="sm" />,
        groups: [
            {
                id: "civil-barriers",
                label: "Barriers",
                icon: "polygon",
                count: 7,
                actions: <IconButton icon="circle" label="Select all in Barriers" size="sm" />,
                items: DESIGN_FILES,
            },
            {
                id: "civil-drainage",
                label: "Drainage",
                icon: "polyline",
                count: 3,
                actions: <IconButton icon="circle" label="Select all in Drainage" size="sm" />,
                items: DESIGN_FILES.slice(0, 1),
            },
            {
                id: "civil-pavement",
                label: "Pavement",
                icon: "map",
                count: 9,
                actions: <IconButton icon="circle" label="Select all in Pavement" size="sm" />,
                items: DESIGN_FILES.slice(1, 3),
            },
        ],
    },
    {
        id: "its",
        label: "Motorway Operations Systems (ITS)",
        icon: "settings",
        count: 18,
        actions: <IconButton icon="circle" label="Select all in ITS" size="sm" />,
        items: DESIGN_FILES.slice(0, 1),
    },
];

export function LotMappingCardDemo(): React.ReactElement {
    const [selectedFile, setSelectedFile] = React.useState<string>("f1");
    return (
        <Stack direction="row" spacing={SPACE.xl} useFlexGap flexWrap="wrap" alignItems="flex-start">
            <ShowcaseGroup title="Lot Mapping cards (statusStripe · codeSuffix · indicatorTone · tintColor)">
                <Box className="vsui-panel-frame">
                    <Stack spacing={SPACE.sm}>
                        <ProgressBar label="Lot Mapping Progress" value={8} detail="79 of 1027 · 8%" tone="success" />
                        <ItemCard
                            status={{ label: "Open Lot", tone: "success" }}
                            title="ETSA-6100-200-EWK-EMS1-6100-"
                            codeSuffix="000003"
                            subtitle="6100 - Type A Fill Placement - MCF2: CH4500 - CH4715 - Layer 01"
                            indicator="polygon"
                            indicatorTone="success"
                            indicatorLabel="Has geometry"
                            hideChevron
                            defaultExpanded
                        >
                            <Stack spacing={SPACE.md}>
                                <Stack spacing={0}>
                                    <Typography variant="subtitle2">NEL-EST-TSA-6900-PQA-ITP-0028</Typography>
                                    <Typography variant="caption" color="text.secondary">ITP - Type A Fill Placement</Typography>
                                </Stack>
                                <KeyValueList
                                    dense
                                    items={[
                                        { label: "Workpack", value: "NEL-EST-TSA-6200-CRW-WPK-0002" },
                                        { label: "Design Package", value: "6100-200" },
                                        { label: "Area Plan", value: "05 — 6100 North Verge Stage 1" },
                                        { label: "Revision", value: "Rev 020 · 2026-06-17" },
                                    ]}
                                />
                                <ButtonBar>
                                    <Button size="sm">Alter geometry</Button>
                                    <Button size="sm">TeamBinder</Button>
                                    <Stack direction="row" spacing={SPACE.xs} marginLeft="auto">
                                        <IconButton icon="zoomTo" label="Zoom to lot" size="sm" variant="outlined" />
                                        <IconButton icon="show" label="Toggle visibility" size="sm" variant="outlined" />
                                        <IconButton icon="print" label="Print lot" size="sm" variant="outlined" />
                                    </Stack>
                                </ButtonBar>
                            </Stack>
                        </ItemCard>
                        <ItemCard
                            status={{ label: "Open Lot", tone: "success" }}
                            statusStripe
                            tintColor="#7c4dff"
                            title="ETSA-6100-200-EWK-SGCM-6100-"
                            codeSuffix="000001"
                            subtitle="Zone 6100 - Subgrade - Tram Road EB Entry (MCF2: CH4270 to CH4370)"
                            indicator="polygon"
                            indicatorTone="success"
                            indicatorLabel="Has geometry"
                            onClick={() => undefined}
                        />
                        <ItemCard
                            status={{ label: "Lot Incomplete or Does not Conform", tone: "error" }}
                            statusStripe
                            title="ETSA-6100-200-EWK-SGCM-6100-"
                            codeSuffix="000002"
                            subtitle="Zone 6100 - Subgrade - Tram Road EB Entry (MCF2: CH4350 to CH4450)"
                            indicator="polygon"
                            indicatorTone="success"
                            indicatorLabel="Has geometry"
                            onClick={() => undefined}
                        />
                        <ItemCard
                            status={{ label: "Open Lot", tone: "success" }}
                            statusStripe
                            title="ETSA-6100-200-EWK-SGCM-6100-"
                            codeSuffix="000006"
                            subtitle="Zone 6100 - Subgrade - Middleborough Road EB Collector/Distributor Exit"
                            indicator="circle"
                            indicatorTone="neutral"
                            indicatorLabel="No geometry mapped"
                            onClick={() => undefined}
                        />
                    </Stack>
                </Box>
            </ShowcaseGroup>

            <ShowcaseGroup title="GroupTree · category variant (Add Design style)">
                <Box className="vsui-panel-frame vsui-panel-frame-scroll">
                    <GroupTree
                        label="Design files by discipline"
                        variant="category"
                        groups={DESIGN_TREE}
                        defaultOpen="all"
                        itemKey={f => f.id}
                        renderItem={f => (
                            <ItemCard
                                density="compact"
                                title={f.name}
                                subtitle={f.subtitle}
                                meta={f.meta}
                                selected={selectedFile === f.id}
                                badges={<StatusBadge tone={f.stateTone} label={f.state} />}
                                actions={<IconButton icon="info" label={`Details for ${f.name}`} size="sm" />}
                                onClick={() => setSelectedFile(f.id)}
                            />
                        )}
                    />
                </Box>
            </ShowcaseGroup>
        </Stack>
    );
}
