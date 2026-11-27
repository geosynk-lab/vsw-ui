import type { BadgeTone } from "../../lib";

export interface SampleLot {
    id: string;
    title: string;
    chainage: string;
    status: "Open" | "In progress" | "Closed" | "Failed";
    tests: number;
}

export const LOT_ROWS: SampleLot[] = [
    { id: "LOT-101", title: "Base course — north bound", chainage: "CH 1200–1450", status: "In progress", tests: 12 },
    { id: "LOT-104", title: "Wearing course — ramp A", chainage: "CH 1450–1600", status: "Open", tests: 4 },
    { id: "LOT-117", title: "Subgrade — south bound", chainage: "CH 2100–2400", status: "Failed", tests: 9 },
    { id: "LOT-122", title: "Kerb and channel", chainage: "CH 2400–2550", status: "Closed", tests: 15 },
    { id: "LOT-130", title: "Asphalt patching", chainage: "CH 3000–3050", status: "Open", tests: 1 },
];

export const STATUS_TONE: Record<SampleLot["status"], BadgeTone> = {
    Open: "info",
    "In progress": "warning",
    Closed: "success",
    Failed: "error",
};
