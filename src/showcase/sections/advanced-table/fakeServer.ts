import type { MarkupRecord } from "./sampleMarkups";
import type { ColumnFiltersState, SortingState } from "../../../lib/advanced-table";

/** What the table asks the "server" for: one page, sorted and filtered (as a feature-service query would). */
export interface PageQuery {
    pageIndex: number;
    pageSize: number;
    sorting: SortingState;
    filters: ColumnFiltersState;
    search: string;
}

export interface PageResult {
    rows: MarkupRecord[];
    /** Matching rows on the server, for `rowCount` (pagination and the row count). */
    total: number;
}

/** The records that match the query's search and column filters, in its sort order. */
export function matchAndSort(all: MarkupRecord[], q: PageQuery): MarkupRecord[] {
    const text = (r: MarkupRecord, id: string): string => String(r[id as keyof MarkupRecord] ?? "").toLowerCase();
    const search = q.search.trim().toLowerCase();
    // filter returns a new array, so sorting below never reorders the shared sample data.
    const matched = all.filter(
        r =>
            (!search || SEARCH_FIELDS.some(f => text(r, f).includes(search))) &&
            q.filters.every(f => text(r, f.id).includes(typeof f.value === "string" ? f.value.toLowerCase() : ""))
    );
    return matched.sort((a, b) => {
        for (const { id, desc } of q.sorting) {
            const x = a[id as keyof MarkupRecord];
            const y = b[id as keyof MarkupRecord];
            const diff = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
            if (diff) return desc ? -diff : diff;
        }
        return 0;
    });
}

/** The fields the server's free-text search looks in. */
const SEARCH_FIELDS: (keyof MarkupRecord)[] = ["id", "name", "layer", "author"];

/** One page of the matching records, as the server would return it. */
export function queryPage(all: MarkupRecord[], q: PageQuery): PageResult {
    const matched = matchAndSort(all, q);
    const start = q.pageIndex * q.pageSize;
    return { rows: matched.slice(start, start + q.pageSize), total: matched.length };
}

/** queryPage after a network-like delay, so the table's loading state shows. */
export function fetchPage(all: MarkupRecord[], q: PageQuery, delayMs = 800): Promise<PageResult> {
    return new Promise(resolve => {
        setTimeout(() => resolve(queryPage(all, q)), delayMs);
    });
}
