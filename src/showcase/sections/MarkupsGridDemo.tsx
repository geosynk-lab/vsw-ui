import { Box, Typography } from "@mui/material";
import * as React from "react";

import { Select, StatusBadge } from "../../lib";
import { DataGrid } from "../../lib/data-grid";
import type { CellEditValue, DataGridColumn } from "../../lib/data-grid";
import { ShowcaseGroup } from "../parts/ShowcaseSection";

type LengthUnit = "m" | "ft";
type AreaUnit = "m2" | "ft2";

interface Markup {
    id: string;
    name: string;
    type: "line" | "area" | "point";
    /** Stored in metres / square metres; shown in the chosen unit. */
    lengthM: number | null;
    areaM2: number | null;
    created: string;
    locked: boolean;
}

const TYPES = [
    { value: "line", label: "Line" },
    { value: "area", label: "Area" },
    { value: "point", label: "Point" },
];
const FT = 3.28084;

const START: Markup[] = Array.from({ length: 24 }, (_v, i) => {
    const type = TYPES[i % 3].value as Markup["type"];
    return {
        id: `MK-${String(i + 1).padStart(3, "0")}`,
        name: ["Kerb edge", "Pothole patch", "Drain inlet", "Crack seal", "Line marking", "Sign post"][i % 6],
        type,
        lengthM: type === "point" ? null : 4 + ((i * 7.3) % 60),
        areaM2: type === "area" ? 2 + ((i * 3.1) % 40) : null,
        created: `2026-11-${String((i % 27) + 1).padStart(2, "0")}`,
        locked: i % 5 === 1,
    };
});

const round = (n: number | null, k: number): number | null => (n === null ? null : Math.round(n * k * 100) / 100);

/** DataGrid with editable cells: the GIS Annotator's Mark-ups table. */
export function MarkupsGridDemo(): React.ReactElement {
    const [rows, setRows] = React.useState(START);
    const [lengthUnit, setLengthUnit] = React.useState<LengthUnit>("m");
    const [areaUnit, setAreaUnit] = React.useState<AreaUnit>("m2");
    const lk = lengthUnit === "ft" ? FT : 1;
    const ak = areaUnit === "ft2" ? FT * FT : 1;

    const columns = React.useMemo<DataGridColumn<Markup>[]>(
        () => [
            { id: "id", header: "ID", value: r => r.id, width: 90, hideable: false, grow: false },
            { id: "name", header: "Name", value: r => r.name, width: 200, edit: "text", editable: r => !r.locked },
            { id: "type", header: "Type", value: r => r.type, width: 110, filter: "select", edit: "select", editOptions: TYPES, editable: r => !r.locked, cell: r => TYPES.find(t => t.value === r.type)?.label },
            { id: "length", header: `Length (${lengthUnit})`, value: r => round(r.lengthM, lk), width: 120, align: "right", filter: "none", edit: "number", editable: r => !r.locked && r.type !== "point" },
            { id: "area", header: `Area (${areaUnit === "m2" ? "m²" : "ft²"})`, value: r => round(r.areaM2, ak), width: 120, align: "right", filter: "none", edit: "number", editable: r => !r.locked && r.type === "area" },
            { id: "created", header: "Created", value: r => r.created, width: 130, edit: "date", editable: r => !r.locked },
            { id: "locked", header: "Locked", value: r => (r.locked ? "Locked" : "—"), width: 100, filter: "select" },
        ],
        [lengthUnit, areaUnit, lk, ak]
    );

    const onCellEdit = React.useCallback(
        async (row: Markup, columnId: string, value: CellEditValue): Promise<void> => {
            await new Promise<void>(resolve => {
                setTimeout(resolve, 400);
            });
            if (columnId === "name" && !String(value ?? "").trim()) throw new Error("A mark-up needs a name");
            const patch: Partial<Markup> =
                columnId === "length" ? { lengthM: value === null ? null : Number(value) / lk }
                : columnId === "area" ? { areaM2: value === null ? null : Number(value) / ak }
                : columnId === "type" ? { type: value as Markup["type"] }
                : { [columnId]: value };
            setRows(prev => prev.map(r => (r.id === row.id ? { ...r, ...patch } : r)));
        },
        [lk, ak]
    );

    return (
        <ShowcaseGroup title="Editable cells (Mark-ups)">
            <Box className="vsui-table-scroll">
                <DataGrid
                    label="Mark-ups"
                    columns={columns}
                    rows={rows}
                    rowKey={r => r.id}
                    fill
                    size="sm"
                    height={300}
                    onCellEdit={onCellEdit}
                    toolbarStart={<StatusBadge tone="info" label="Isolated: 3" />}
                    settingsExtra={
                        <>
                            <Select<LengthUnit> label="Length unit" size="sm" value={lengthUnit} onChange={setLengthUnit} options={[{ value: "m", label: "Metres (m)" }, { value: "ft", label: "Feet (ft)" }]} />
                            <Select<AreaUnit> label="Area unit" size="sm" value={areaUnit} onChange={setAreaUnit} options={[{ value: "m2", label: "Square metres (m²)" }, { value: "ft2", label: "Square feet (ft²)" }]} />
                        </>
                    }
                />
            </Box>
            <Typography variant="caption" className="vsui-muted">
                Double-click a cell, or focus it and press Enter or F2. Enter saves, Esc cancels, Tab saves and moves to the next
                editable cell. Locked rows are read-only. Clear a name and save to see a failed save. Units are in Table settings.
            </Typography>
        </ShowcaseGroup>
    );
}
