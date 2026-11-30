import { Autocomplete, Chip, TextField as MuiTextField } from "@mui/material";
import * as React from "react";

import { Field } from "./Field";
import type { FieldLayout } from "./Field";
import type { SelectOption } from "./Select";
import type { ControlSize } from "../../tokens";

interface BaseProps {
    label?: string;
    layout?: FieldLayout;
    labelWidth?: number | string;
    options: SelectOption[];
    placeholder?: string;
    helperText?: string;
    error?: string;
    size?: ControlSize;
    disabled?: boolean;
    loading?: boolean;
    /** Text when nothing matches. */
    noOptionsText?: string;
    className?: string;
}

export interface SingleSearchableSelectProps extends BaseProps {
    multiple?: false;
    value: string | null;
    onChange: (value: string | null) => void;
}

export interface MultiSearchableSelectProps extends BaseProps {
    multiple: true;
    value: string[];
    onChange: (value: string[]) => void;
    /** Max visible chips before collapsing the rest into a "+N" counter chip (e.g. 1). */
    limitTags?: number;
}

export type SearchableSelectProps = SingleSearchableSelectProps | MultiSearchableSelectProps;

/** A select you can type into. Use for long lists (lots, packages, users) and multi-select with chips. */
export function SearchableSelect(props: SearchableSelectProps): React.ReactElement {
    const { label, layout, labelWidth, options, placeholder = "Search…", helperText, error, size = "md", disabled, loading, noOptionsText = "No matches", className } = props;
    const id = React.useId();
    const messageId = React.useId();
    const hasMessage = Boolean(error ?? helperText);
    const byValue = (v: string): SelectOption | undefined => options.find(o => o.value === v);

    const common = {
        id,
        options,
        disabled,
        loading,
        noOptionsText,
        size: "small" as const,
        fullWidth: true,
        className: [`vsui-size-${size}`, className].filter(Boolean).join(" "),
        getOptionLabel: (o: SelectOption) => o.label,
        getOptionDisabled: (o: SelectOption) => Boolean(o.disabled),
        isOptionEqualToValue: (a: SelectOption, b: SelectOption) => a.value === b.value,
        renderInput: (params: React.ComponentProps<typeof MuiTextField>) => (
            <MuiTextField
                {...params}
                hiddenLabel
                placeholder={placeholder}
                error={Boolean(error)}
                slotProps={{
                    htmlInput: {
                        ...params.inputProps,
                        "aria-describedby": hasMessage ? messageId : undefined,
                    },
                }}
                className={`vsui-size-${size}`}
            />
        ),
    };

    const control = isMulti(props) ? (
        <MultiAutocomplete common={common} value={props.value} onChange={props.onChange} byValue={byValue} limitTags={props.limitTags} />
    ) : (
        <SingleAutocomplete common={common} props={props} byValue={byValue} />
    );

    return (
        <Field label={label} layout={layout} labelWidth={labelWidth} htmlFor={id} messageId={messageId} helperText={helperText} error={error} disabled={disabled}>
            {control}
        </Field>
    );
}

function isMulti(p: SearchableSelectProps): p is MultiSearchableSelectProps {
    return p.multiple === true;
}

function SingleAutocomplete({
    common,
    props,
    byValue,
}: {
    common: Omit<React.ComponentProps<typeof Autocomplete<SelectOption>>, "value" | "onChange">;
    props: SingleSearchableSelectProps;
    byValue: (v: string) => SelectOption | undefined;
}): React.ReactElement {
    const { value, onChange } = props;
    return <Autocomplete {...common} value={value === null ? null : (byValue(value) ?? null)} onChange={(_e, next) => onChange(next?.value ?? null)} />;
}

interface MultiProps {
    common: Omit<React.ComponentProps<typeof Autocomplete<SelectOption, true>>, "value" | "onChange" | "multiple">;
    value: string[];
    onChange: (value: string[]) => void;
    byValue: (v: string) => SelectOption | undefined;
    limitTags?: number;
}

function MultiAutocomplete({ common, value, onChange, byValue, limitTags }: MultiProps): React.ReactElement {
    const compact = limitTags !== undefined;
    return (
        <Autocomplete
            {...common}
            className={[common.className, compact && "vsui-compact-multi"].filter(Boolean).join(" ")}
            multiple
            disableCloseOnSelect
            value={value.map(byValue).filter((o): o is SelectOption => Boolean(o))}
            onChange={(_e, next) => onChange(next.map(o => o.value))}
            renderValue={(selected, getItemProps) => {
                const visible = compact && selected.length > limitTags ? selected.slice(0, limitTags) : selected;
                const extra = selected.length - visible.length;
                return (
                    <>
                        {visible.map((o, index) => (
                            <Chip
                                {...getItemProps({ index })}
                                key={o.value}
                                size="small"
                                label={o.label}
                                className={compact ? "vsui-chip vsui-chip-trunc" : "vsui-chip"}
                            />
                        ))}
                        {extra > 0 && (
                            <Chip
                                size="small"
                                label={`+${extra}`}
                                title={selected.slice(visible.length).map(o => o.label).join(", ")}
                                className="vsui-chip vsui-chip-selected vsui-chip-count"
                            />
                        )}
                    </>
                );
            }}
        />
    );
}
