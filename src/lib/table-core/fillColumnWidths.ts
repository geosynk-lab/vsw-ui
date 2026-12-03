/** One visible column, in display order, as `fillColumnWidths` sees it. */
export interface FillColumn {
    id: string;
    /** The column's current width in px (its `width`, or the width the user dragged it to). */
    width: number;
    /** True for columns that must keep their width: the checkbox column, `grow: false` columns and columns the user resized. */
    fixed: boolean;
}

/**
 * Widths that stretch the columns to fill `containerWidth`.
 * The spare width (container − sum of widths) goes to the columns that are not `fixed`, in proportion to their
 * width; the sum of the result is exactly `containerWidth` (whole pixels, no 1px gap).
 * Returns the widths unchanged when there is no spare width or no column can grow.
 */
export function fillColumnWidths(cols: FillColumn[], containerWidth: number): Record<string, number> {
    const result: Record<string, number> = Object.fromEntries(cols.map(c => [c.id, c.width]));
    const flexible = cols.filter(c => !c.fixed && c.width > 0);
    const spare = Math.floor(containerWidth - cols.reduce((sum, c) => sum + c.width, 0));
    if (spare <= 0 || flexible.length === 0) return result;
    const flexTotal = flexible.reduce((sum, c) => sum + c.width, 0);
    let given = 0;
    for (const c of flexible) {
        const share = Math.floor((spare * c.width) / flexTotal);
        result[c.id] = c.width + share;
        given += share;
    }
    // Flooring leaves a few pixels; the last flexible column takes them so the row ends exactly at the edge.
    result[flexible[flexible.length - 1].id] += spare - given;
    return result;
}
