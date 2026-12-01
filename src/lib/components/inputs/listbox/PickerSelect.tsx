import { ButtonBase, Stack, Typography } from "@mui/material";
import * as React from "react";

import { ListBox } from "./ListBox";
import { useListBoxNav } from "./useListBoxNav";
import type { ListBoxOption } from "./useListBoxNav";
import { Icon } from "../../../icons";
import { SPACE } from "../../../tokens";
import type { ControlSize } from "../../../tokens";
import { PopoverPanel } from "../../structure/PopoverPanel";
import { Field } from "../Field";
import type { FieldLayout } from "../Field";
import { SearchField } from "../SearchField";

export interface PickerSelectProps<T extends string> {
    label?: string;
    /** Accessible name when there is no visible `label` (e.g. "Font"). */
    "aria-label"?: string;
    /** Name of the search box (default "Search <label>"). */
    searchLabel?: string;
    /** Name of the option list (default the label). */
    listLabel?: string;
    layout?: FieldLayout;
    labelWidth?: number | string;
    /** The value type comes from the options, so `value` and `onChange` are checked against them. */
    options: ListBoxOption<T>[];
    /** "" shows the placeholder. */
    value: NoInfer<T> | "";
    onChange: (value: NoInfer<T>) => void;
    placeholder?: string;
    /** What the closed field shows. Default: the option's leading element and label. */
    renderValue?: (option: ListBoxOption<NoInfer<T>>) => React.ReactNode;
    /** Custom option content inside the popover (see ListBox). */
    renderOption?: (option: ListBoxOption<NoInfer<T>>, state: { selected: boolean }) => React.ReactNode;
    /** Search box above the options. Default: on when there are more than 10 options. */
    searchable?: boolean;
    searchPlaceholder?: string;
    /** `"list"` (default) or `"grid"` of tiles. */
    listLayout?: "list" | "grid";
    columns?: number | "auto";
    /** Smallest tile width with `columns="auto"`. */
    minTileWidth?: number;
    /** Options are still loading. */
    loading?: boolean;
    /** Shown in the popover when nothing matches (default "No matches"). */
    empty?: React.ReactNode;
    /** Popover width in px (default: the field's width, at least 240). */
    panelWidth?: number;
    helperText?: string;
    error?: string;
    size?: ControlSize;
    disabled?: boolean;
    required?: boolean;
    className?: string;
}

const matches = (o: ListBoxOption, q: string): boolean =>
    [o.label, o.description, o.group].some(t => t?.toLowerCase().includes(q));

/**
 * A field that opens a richer list than Select: options with a picture (swatch, symbol, icon), a second line,
 * groups, a grid of tiles, and search. Use Select for a short plain list.
 */
export function PickerSelect<T extends string>({
    label,
    "aria-label": ariaLabel,
    searchLabel,
    listLabel,
    layout,
    labelWidth,
    options,
    value,
    onChange,
    placeholder = "Select…",
    renderValue,
    renderOption,
    searchable,
    searchPlaceholder = "Search",
    listLayout = "list",
    columns = 4,
    minTileWidth,
    loading,
    empty,
    panelWidth,
    helperText,
    error,
    size = "md",
    disabled,
    required,
    className,
}: PickerSelectProps<T>): React.ReactElement {
    const id = React.useId();
    const messageId = React.useId();
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const [query, setQuery] = React.useState("");
    const open = Boolean(anchor);
    const withSearch = searchable ?? options.length > 10;
    const q = query.trim().toLowerCase();
    const shown = React.useMemo(() => (q ? options.filter(o => matches(o, q)) : options), [options, q]);
    const current = options.find(o => o.value === value);

    const close = (): void => {
        setAnchor(null);
        setQuery("");
    };
    const pick = (v: T): void => {
        close();
        onChange(v);
    };
    // With search the focus stays in the box, which drives the list (combobox); without it the list takes focus.
    const nav = useListBoxNav<T>(shown, value, pick, { columns: listLayout === "grid" ? columns : 1, typeAhead: !withSearch });

    return (
        <Field label={label} layout={layout} labelWidth={labelWidth} htmlFor={id} messageId={messageId} required={required} helperText={helperText} error={error} disabled={disabled}>
            <ButtonBase
                id={id}
                disabled={disabled}
                disableRipple
                aria-label={label ? undefined : ariaLabel}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-describedby={helperText ?? error ? messageId : undefined}
                aria-invalid={Boolean(error)}
                onClick={e => setAnchor(e.currentTarget)}
                className={["vsui-picker-trigger", `vsui-size-${size}`, open && "vsui-open", error && "vsui-error", className].filter(Boolean).join(" ")}
            >
                <Stack direction="row" alignItems="center" spacing={SPACE.sm} flex={1} minWidth={0}>
                    {current ? (
                        renderValue ? (
                            renderValue(current)
                        ) : (
                            <>
                                {current.leading !== undefined && (
                                    <Stack component="span" direction="row" alignItems="center" className="vsui-lb-leading">
                                        {current.leading}
                                    </Stack>
                                )}
                                <Typography variant="body2" noWrap>
                                    {current.label}
                                </Typography>
                            </>
                        )
                    ) : (
                        <Typography variant="body2" noWrap className="vsui-placeholder">
                            {placeholder}
                        </Typography>
                    )}
                </Stack>
                <Icon name="expand" size="sm" />
            </ButtonBase>
            <PopoverPanel open={open} anchorEl={anchor} onClose={close} width={panelWidth ?? Math.max(240, anchor?.offsetWidth ?? 0)}>
                <Stack spacing={SPACE.sm}>
                    {withSearch && (
                        <SearchField
                            value={query}
                            onChange={setQuery}
                            placeholder={searchPlaceholder}
                            label={searchLabel ?? `Search ${(label ?? ariaLabel ?? "options").toLowerCase()}`}
                            size="sm"
                            autoFocus
                            combobox={{ listboxId: nav.listId, activeId: nav.active >= 0 ? nav.optionId(nav.active) : undefined }}
                            onKeyDown={e => nav.handleKey(e)}
                        />
                    )}
                    <ListBox
                        options={shown}
                        value={value}
                        onChange={pick}
                        label={listLabel ?? label ?? ariaLabel ?? "Options"}
                        layout={listLayout}
                        columns={columns}
                        minTileWidth={minTileWidth}
                        loading={loading}
                        empty={empty}
                        renderOption={renderOption}
                        autoFocus={!withSearch}
                        nav={withSearch ? nav : undefined}
                    />
                </Stack>
            </PopoverPanel>
        </Field>
    );
}

export default PickerSelect;
