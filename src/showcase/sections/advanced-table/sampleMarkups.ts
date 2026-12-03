/** Deterministic sample mark-ups for the AdvancedTable demos (no Math.random, so screenshots stay stable). */
export interface MarkupRecord {
    id: string;
    name: string;
    layer: "Cables" | "Pits" | "Trenches" | "Notes";
    type: "Line" | "Area" | "Point";
    status: "Open" | "In review" | "Done";
    lengthM: number;
    areaM2: number;
    perimeterM: number;
    author: string;
    created: string;
    modified: string;
}

const LAYERS = ["Cables", "Pits", "Trenches", "Notes"] as const;
const TYPES = ["Line", "Area", "Point"] as const;
const STATUSES = ["Open", "In review", "Done"] as const;
const NAMES = ["Kerb edge", "Pit lid", "Cable run", "Trench cut", "Joint", "Survey note", "Duct entry", "Road crossing"];
const AUTHORS = ["A. Rahimi", "J. Chen", "M. Lopez", "S. Patel"];

const day = (n: number): string => `2026-${String((n % 11) + 1).padStart(2, "0")}-${String((n % 27) + 1).padStart(2, "0")}`;

export function makeMarkups(count: number): MarkupRecord[] {
    return Array.from({ length: count }, (_v, i) => {
        const type = TYPES[(i * 7) % 3];
        const length = type === "Point" ? 0 : Math.round((3 + ((i * 13.7) % 120)) * 10) / 10;
        const area = type === "Area" ? Math.round((4 + ((i * 5.3) % 80)) * 10) / 10 : 0;
        return {
            id: `MK-${String(i + 1).padStart(4, "0")}`,
            name: `${NAMES[i % NAMES.length]} ${Math.floor(i / NAMES.length) + 1}`,
            layer: LAYERS[(i * 3) % 4],
            type,
            status: STATUSES[(i * 5) % 3],
            lengthM: length,
            areaM2: area,
            perimeterM: type === "Area" ? Math.round(area * 1.9 * 10) / 10 : 0,
            author: AUTHORS[i % 4],
            created: day(i),
            modified: day(i + 3),
        };
    });
}

/** A tree: layer → mark-up → vertex, for getSubRows. */
export interface TreeNode {
    id: string;
    name: string;
    kind: "Layer" | "Mark-up" | "Vertex";
    lengthM: number;
    children?: TreeNode[];
}

export function makeTree(): TreeNode[] {
    const markups = makeMarkups(18);
    return LAYERS.map(layer => {
        const children = markups
            .filter(m => m.layer === layer)
            .map(m => ({
                id: m.id,
                name: m.name,
                kind: "Mark-up" as const,
                lengthM: m.lengthM,
                children: m.type === "Point" ? undefined : [1, 2, 3].map(v => ({ id: `${m.id}-v${v}`, name: `Vertex ${v}`, kind: "Vertex" as const, lengthM: 0 })),
            }));
        return { id: layer, name: layer, kind: "Layer" as const, lengthM: Math.round(children.reduce((s, c) => s + c.lengthM, 0) * 10) / 10, children };
    });
}

export const metres = (v: number): string => (v ? `${v.toLocaleString(undefined, { maximumFractionDigits: 1 })} m` : "");
export const squareMetres = (v: number): string => (v ? `${v.toLocaleString(undefined, { maximumFractionDigits: 1 })} m²` : "");
