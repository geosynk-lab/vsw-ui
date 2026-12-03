import type { Header } from "@tanstack/react-table";
import type * as React from "react";

/** A visible leaf column, in display order (TanStack puts left-pinned first, right-pinned last). */
export interface PinColumn {
    id: string;
    pinned: false | "left" | "right";
    /** Width the column is drawn at. */
    width: number;
}

/** Where a pinned column sticks: its side, the distance from that edge, and whether it draws the divider. */
export interface PinInfo {
    side: "left" | "right";
    offset: number;
    /** The innermost pinned column on its side: it draws the line between pinned and scrolling columns. */
    edge: boolean;
}

/**
 * Sticky offsets for pinned columns. Left columns add up from the left edge, right columns from the right edge.
 * Uses the drawn widths, so it stays right when `fill` stretches the columns.
 */
export function pinOffsets(cols: PinColumn[]): Record<string, PinInfo> {
    const out: Record<string, PinInfo> = {};
    let left = 0;
    const lefts = cols.filter(c => c.pinned === "left");
    lefts.forEach((c, i) => {
        out[c.id] = { side: "left", offset: left, edge: i === lefts.length - 1 };
        left += c.width;
    });
    let right = 0;
    const rights = cols.filter(c => c.pinned === "right");
    [...rights].reverse().forEach((c, i) => {
        out[c.id] = { side: "right", offset: right, edge: i === rights.length - 1 };
        right += c.width;
    });
    return out;
}

/**
 * A header's pin: a leaf header uses its column's; a group header is pinned only when every column under it is
 * pinned on the same side (it then sticks at its outermost column).
 */
export function headerPin<R>(h: Header<R, unknown>, pins: Record<string, PinInfo>): PinInfo | undefined {
    const leaves = h.getLeafHeaders().filter(l => l.subHeaders.length === 0);
    const infos = leaves.map(l => pins[l.column.id]);
    if (infos.length === 0 || infos.some(p => !p) || new Set(infos.map(p => p?.side)).size !== 1) return undefined;
    const list = infos;
    const outer = list[0].side === "left" ? list[0] : list[list.length - 1];
    return { side: outer.side, offset: outer.offset, edge: list.some(p => p.edge) };
}

/** The class and sticky position for a pinned cell (nothing for a scrolling one). */
export function pinProps(pin: PinInfo | undefined): { className?: string; style: React.CSSProperties } {
    if (!pin) return { style: {} };
    return {
        className: ["vsui-pinned", pin.edge && `vsui-pin-edge-${pin.side}`].filter(Boolean).join(" "),
        style: pin.side === "left" ? { left: pin.offset } : { right: pin.offset },
    };
}
