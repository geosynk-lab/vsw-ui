import { Stack, Typography } from "@mui/material";
import * as React from "react";

import { useListBoxNav } from "./useListBoxNav";
import type { ListBoxNav, ListBoxOption } from "./useListBoxNav";
import { Icon } from "../../../icons";
import { LoadingState } from "../../feedback/StateViews";

export type { ListBoxOption } from "./useListBoxNav";

export interface ListBoxProps<T extends string> {
    /** The value type comes from the options, so `value` and `onChange` are checked against them. */
    options: ListBoxOption<T>[];
    /** The chosen value; "" or null for none. */
    value: NoInfer<T> | "" | null;
    onChange: (value: NoInfer<T>) => void;
    /** Accessible name, e.g. "Symbols". */
    label: string;
    /** `"list"` (default): rows with an optional second line. `"grid"`: tiles (symbols, styles, colours). */
    layout?: "list" | "grid";
    /** Tiles per row in a grid (default 4), or "auto" to fit as many tiles of `minTileWidth` as the width allows. */
    columns?: number | "auto";
    /** Smallest tile width with `columns="auto"` (default 72px). */
    minTileWidth?: number;
    /** Custom content of an option (keep `label` for the accessible name and type-ahead). */
    renderOption?: (option: ListBoxOption<NoInfer<T>>, state: { selected: boolean }) => React.ReactNode;
    /** Shown when there are no options (default "No matches"). */
    emptyText?: string;
    /** Replaces the empty text, e.g. an `<EmptyState>` with an action. */
    empty?: React.ReactNode;
    /** Options are still loading: shows a spinner in place of the list. */
    loading?: boolean;
    /** Scrolls past this height (default 320px). */
    maxHeight?: number | string;
    autoFocus?: boolean;
    /** Keyboard state from useListBoxNav, when another element (a search box) keeps the focus. Internal use. */
    nav?: ListBoxNav;
    className?: string;
}

/**
 * Pick one option from a visible list or grid: symbols, line styles, templates. Arrow keys move, Enter or Space
 * picks, typing jumps to a label. In a field that opens a popover, use PickerSelect.
 */
export function ListBox<T extends string>({
    options,
    value,
    onChange,
    label,
    layout = "list",
    columns = 4,
    minTileWidth = 72,
    renderOption,
    emptyText = "No matches",
    empty,
    loading,
    maxHeight = 320,
    autoFocus,
    nav: external,
    className,
}: ListBoxProps<T>): React.ReactElement {
    const own = useListBoxNav<T>(options, value, onChange, { columns: layout === "grid" ? columns : 1 });
    const nav = external ?? own;
    const listRef = React.useRef<HTMLDivElement>(null);
    const grid = layout === "grid";

    React.useEffect(() => {
        if (autoFocus && !external) listRef.current?.focus();
    }, [autoFocus, external]);
    const { active, optionId } = nav;
    // Keep the highlighted option visible by scrolling the list only (scrollIntoView would also scroll the page).
    React.useEffect(() => {
        const list = listRef.current;
        const el = active >= 0 ? document.getElementById(optionId(active)) : null;
        if (!list || !el) return;
        const top = el.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop;
        if (top < list.scrollTop) list.scrollTop = top;
        else if (top + el.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = top + el.offsetHeight - list.clientHeight;
    }, [active, optionId]);

    if (loading) return <LoadingState label={`Loading ${label.toLowerCase()}…`} className="vsui-lb-empty" />;
    if (nav.ordered.length === 0) {
        if (empty !== undefined) return <>{empty}</>;
        return (
            <Typography variant="body2" color="text.secondary" role="status" className="vsui-lb-empty">
                {emptyText}
            </Typography>
        );
    }

    const option = (o: ListBoxOption, i: number): React.ReactElement => {
        const selected = o.value === value;
        return (
            <div
                key={o.value}
                id={nav.optionId(i)}
                role="option"
                aria-selected={selected}
                aria-disabled={o.disabled || undefined}
                className={["vsui-lb-option", i === nav.active && "vsui-active", selected && "vsui-selected", o.disabled && "vsui-disabled"].filter(Boolean).join(" ")}
                onMouseDown={e => e.preventDefault()}
                onMouseMove={() => !o.disabled && i !== nav.active && nav.setActive(i)}
                onClick={() => !o.disabled && onChange(o.value as T)}
            >
                {renderOption ? (
                    renderOption(o as ListBoxOption<T>, { selected })
                ) : (
                    <>
                        {o.leading !== undefined && (
                            <Stack component="span" direction="row" alignItems="center" justifyContent="center" className="vsui-lb-leading">
                                {o.leading}
                            </Stack>
                        )}
                        <Stack flex={1} minWidth={0} alignItems={grid ? "center" : "stretch"}>
                            <Typography variant={grid ? "caption" : "body2"} noWrap>
                                {o.label}
                            </Typography>
                            {o.description && (
                                <Typography variant="caption" color="text.secondary" noWrap>
                                    {o.description}
                                </Typography>
                            )}
                        </Stack>
                        {!grid && selected && <Icon name="check" size="sm" className="vsui-lb-check" />}
                    </>
                )}
            </div>
        );
    };

    // Runs of the same group, so each group gets a heading and a role="group".
    const runs: { group?: string; start: number; items: ListBoxOption[] }[] = [];
    nav.ordered.forEach((o, i) => {
        const sameGroup = i > 0 && nav.ordered[i - 1]?.group === o.group;
        const last = runs[runs.length - 1];
        if (sameGroup && last) last.items.push(o);
        else runs.push({ group: o.group, start: i, items: [o] });
    });

    return (
        <div
            ref={listRef}
            id={nav.listId}
            role="listbox"
            aria-label={label}
            tabIndex={external ? -1 : 0}
            aria-activedescendant={!external && nav.active >= 0 ? nav.optionId(nav.active) : undefined}
            onKeyDown={e => !external && nav.handleKey(e)}
            className={["vsui-listbox", grid ? "vsui-lb-grid" : "vsui-lb-list", grid && columns === "auto" && "vsui-lb-autofill", className].filter(Boolean).join(" ")}
            style={{ maxHeight, ...(columns === "auto" ? { "--vsui-lb-min": `${minTileWidth}px` } : { "--vsui-lb-cols": String(columns) }) }}
        >
            {runs.map(run =>
                run.group === undefined ? (
                    <div key={`run-${run.start}`} role="presentation" className="vsui-lb-items">
                        {run.items.map((o, k) => option(o, run.start + k))}
                    </div>
                ) : (
                    <div key={`run-${run.start}`} role="group" aria-labelledby={`${nav.listId}-g-${run.start}`}>
                        <Typography variant="overline" color="text.secondary" component="div" id={`${nav.listId}-g-${run.start}`} className="vsui-lb-group">
                            {run.group}
                        </Typography>
                        <div role="presentation" className="vsui-lb-items">
                            {run.items.map((o, k) => option(o, run.start + k))}
                        </div>
                    </div>
                )
            )}
        </div>
    );
}

export default ListBox;
