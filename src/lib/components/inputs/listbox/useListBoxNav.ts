import * as React from "react";

export interface ListBoxOption<T extends string = string> {
    value: T;
    label: string;
    /** Second line in a list, small text under the tile in a grid. */
    description?: string;
    /** Swatch, symbol, icon or thumbnail before the label (the tile picture in a grid). */
    leading?: React.ReactNode;
    /** Options with the same group are shown together under that heading, in first-seen order. */
    group?: string;
    disabled?: boolean;
}

export interface ListBoxNav {
    /** Index into `ordered` of the highlighted option, or -1. */
    active: number;
    setActive: (index: number) => void;
    /** Options in display order (grouped). */
    ordered: ListBoxOption[];
    /** Id of the listbox element and of each option (for aria-controls / aria-activedescendant). */
    listId: string;
    optionId: (index: number) => string;
    /** Arrow keys, Home / End, Enter / Space, and type-ahead. Returns true when it handled the key. */
    handleKey: (e: React.KeyboardEvent) => boolean;
}

/** Groups keep first-seen order; ungrouped options come first. */
export function orderOptions<T extends string>(options: readonly ListBoxOption<T>[]): ListBoxOption<T>[] {
    const groups: string[] = [];
    for (const o of options) if (o.group !== undefined && !groups.includes(o.group)) groups.push(o.group);
    return [...options.filter(o => o.group === undefined), ...groups.flatMap(g => options.filter(o => o.group === g))];
}

/**
 * Keyboard model shared by ListBox and PickerSelect's search box. `columns` > 1 makes Up / Down jump a row;
 * "auto" reads the rendered grid's column count at each key press (an auto-fill grid).
 * `typeAhead` is off when a search input already takes the typed characters.
 */
export function useListBoxNav<T extends string>(
    options: readonly ListBoxOption<T>[],
    value: T | "" | null,
    onPick: (value: T) => void,
    { columns: columnsOpt = 1, typeAhead = true }: { columns?: number | "auto"; typeAhead?: boolean } = {}
): ListBoxNav {
    const listId = React.useId();
    const ordered = React.useMemo(() => orderOptions(options), [options]);
    const selectedIndex = ordered.findIndex(o => o.value === value);
    const [active, setActive] = React.useState(selectedIndex);

    // The list changed (search): keep the highlight on a real, enabled option.
    React.useEffect(() => {
        setActive(prev => (prev >= 0 && prev < ordered.length && !ordered[prev]?.disabled ? prev : firstEnabled(ordered, selectedIndex)));
    }, [ordered, selectedIndex]);

    /** Steps from `from` by `step`, skipping disabled options; stays put at either end. */
    const move = (from: number, step: number): number => {
        if (ordered.length === 0) return -1;
        let i = from;
        for (;;) {
            const next = Math.min(Math.max(i + step, 0), ordered.length - 1);
            if (next === i) return from;
            i = next;
            if (!ordered[i]?.disabled) return i;
        }
    };

    const handleKey = (e: React.KeyboardEvent): boolean => {
        const columns = columnsOpt === "auto" ? renderedColumns(listId) : columnsOpt;
        const start = active < 0 ? -1 : active;
        let to: number | null = null;
        if (e.key === "ArrowDown") to = start < 0 ? firstEnabled(ordered, -1) : move(start, columns);
        else if (e.key === "ArrowUp") to = start < 0 ? firstEnabled(ordered, -1) : move(start, -columns);
        else if (columns > 1 && e.key === "ArrowRight") to = move(start, 1);
        else if (columns > 1 && e.key === "ArrowLeft") to = move(start, -1);
        else if (e.key === "Home" && typeAhead) to = move(-1, 1);
        else if (e.key === "End" && typeAhead) to = move(ordered.length, -1);
        else if (e.key === "Enter" || (e.key === " " && typeAhead)) {
            const o = ordered[start];
            if (!o || o.disabled) return false;
            e.preventDefault();
            onPick(o.value);
            return true;
        } else if (typeAhead && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const ch = e.key.toLowerCase();
            for (let n = 1; n <= ordered.length; n++) {
                const i = (start + n) % ordered.length;
                const o = ordered[i];
                if (o && !o.disabled && o.label.toLowerCase().startsWith(ch)) {
                    to = i;
                    break;
                }
            }
        }
        if (to === null) return false;
        e.preventDefault();
        setActive(to);
        return true;
    };

    return { active, setActive, ordered, listId, optionId: i => `${listId}-opt-${i}`, handleKey };
}

function firstEnabled(ordered: readonly ListBoxOption[], preferred: number): number {
    if (preferred >= 0 && !ordered[preferred]?.disabled) return preferred;
    return ordered.findIndex(o => !o.disabled);
}

/** Columns of an auto-fill grid as laid out now (1 when it is not rendered, e.g. in tests). */
function renderedColumns(listId: string): number {
    const items = document.getElementById(listId)?.querySelector(".vsui-lb-items");
    const template = items ? getComputedStyle(items).gridTemplateColumns : "";
    return Math.max(1, template.split(" ").filter(t => t && t !== "none").length);
}
