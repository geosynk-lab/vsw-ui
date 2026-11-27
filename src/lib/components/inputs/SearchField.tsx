import { Badge, CircularProgress, InputAdornment } from "@mui/material";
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
    /** Number of active filters, shown on the filter button. */
    activeFilters?: number;
    onSubmit?: (value: string) => void;
    className?: string;
}

/** The one search box: search icon, clear button once there is text, optional filter button with a count. */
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
    onSubmit,
    className,
}: SearchFieldProps): React.ReactElement {
    return (
        <TextField
            type="search"
            value={value}
            onChange={v => onChange(v)}
            placeholder={placeholder}
            size={size}
            disabled={disabled}
            className={["vsui-search", className].filter(Boolean).join(" ")}
            onKeyDown={e => e.key === "Enter" && onSubmit?.(value)}
            slotProps={{
                htmlInput: { "aria-label": label ?? placeholder },
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <Icon name="search" size="sm" />
                        </InputAdornment>
                    ),
                    endAdornment: (
                        <InputAdornment position="end">
                            {loading && <CircularProgress size={14} color="inherit" aria-label="Searching" />}
                            {value && !loading && (
                                <IconButton icon="clear" label="Clear search" size="sm" onClick={() => onChange("")} />
                            )}
                            {onFilterClick && (
                                <Badge badgeContent={activeFilters} className="vsui-count-badge" overlap="rectangular">
                                    <IconButton
                                        icon="filter"
                                        label={activeFilters ? `Filters (${activeFilters} active)` : "Filters"}
                                        size="sm"
                                        selected={activeFilters > 0}
                                        onClick={onFilterClick}
                                    />
                                </Badge>
                            )}
                        </InputAdornment>
                    ),
                },
            }}
        />
    );
}
