import { ButtonBase, CircularProgress, InputAdornment, Tooltip } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";
import type { ControlSize } from "../../tokens";
import { IconButton } from "../IconButton";
import { TextField } from "./TextField";

export interface SearchFieldProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    /** Accessible name; defaults to the placeholder. */
    label?: string;
    size?: ControlSize;
    loading?: boolean;
    disabled?: boolean;
    /** Shows a filter button at the end. */
    onFilterClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
    /** Number of active filters, shown inside the filter button. */
    activeFilters?: number;
    /** Clears all filters. With it, hovering the count turns it into ×. */
    onClearFilters?: () => void;
    onSubmit?: (value: string) => void;
    /** Extra key handling (runs before Enter submits). */
    onKeyDown?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
    /** The box filters a listbox and keeps the focus (combobox pattern): sets role, aria-controls, aria-activedescendant. */
    combobox?: { listboxId: string; activeId?: string; expanded?: boolean };
    autoFocus?: boolean;
    className?: string;
}

/**
 * The one search box: search icon, clear button once there is text, optional filter button.
 * With active filters the filter button becomes a pill [filter | count]; the count turns into × on hover to clear them.
 */
export function SearchField({
    value,
    onChange,
    placeholder = "Search",
    label,
    size = "md",
    loading,
    disabled,
    onFilterClick,
    activeFilters = 0,
    onClearFilters,
    onSubmit,
    onKeyDown,
    combobox,
    autoFocus,
    className,
}: SearchFieldProps): React.ReactElement {
    const filters =
        onFilterClick &&
        (activeFilters > 0 ? (
            <span className="vsui-filter-pill">
                <Tooltip title={`Filters (${activeFilters} active)`}>
                    <ButtonBase disableRipple disabled={disabled} onClick={onFilterClick} className="vsui-filter-pill-main" aria-label={`Filters, ${activeFilters} active`}>
                        <Icon name="filter" size="sm" />
                    </ButtonBase>
                </Tooltip>
                {onClearFilters ? (
                    <Tooltip title="Clear filters">
                        <ButtonBase disableRipple disabled={disabled} onClick={onClearFilters} className="vsui-filter-pill-count vsui-clearable" aria-label={`Clear ${activeFilters} filters`}>
                            <span className="vsui-count-num">{activeFilters}</span>
                            <span className="vsui-count-x">
                                <Icon name="close" size="sm" />
                            </span>
                        </ButtonBase>
                    </Tooltip>
                ) : (
                    <span className="vsui-filter-pill-count" aria-hidden>
                        <span className="vsui-count-num">{activeFilters}</span>
                    </span>
                )}
            </span>
        ) : (
            <IconButton icon="filter" label="Filters" size="sm" onClick={onFilterClick} disabled={disabled} className="vsui-in-field" />
        ));

    const hasEnd = Boolean(loading || value || filters);

    return (
        <TextField
            type="search"
            value={value}
            onChange={v => onChange(v)}
            placeholder={placeholder}
            size={size}
            disabled={disabled}
            className={["vsui-search", className].filter(Boolean).join(" ")}
            autoFocus={autoFocus}
            onKeyDown={e => {
                onKeyDown?.(e);
                if (!e.defaultPrevented && e.key === "Enter") onSubmit?.(value);
            }}
            slotProps={{
                htmlInput: {
                    "aria-label": label ?? placeholder,
                    ...(combobox && {
                        role: "combobox",
                        "aria-controls": combobox.listboxId,
                        "aria-activedescendant": combobox.activeId,
                        "aria-expanded": combobox.expanded ?? true,
                        "aria-autocomplete": "list" as const,
                    }),
                },
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <Icon name="search" size="sm" />
                        </InputAdornment>
                    ),
                    endAdornment: hasEnd ? (
                        <InputAdornment position="end">
                            {loading && <CircularProgress size={14} color="inherit" aria-label="Searching" />}
                            {value && !loading && (
                                <IconButton icon="clear" label="Clear search" size="sm" disabled={disabled} onClick={() => onChange("")} className="vsui-in-field" />
                            )}
                            {filters}
                        </InputAdornment>
                    ) : undefined,
                },
            }}
        />
    );
}
