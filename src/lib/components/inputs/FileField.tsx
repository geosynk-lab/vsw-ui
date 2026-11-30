import { Box, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Field } from "./Field";
import type { FieldLayout } from "./Field";
import { Icon } from "../../icons";
import { SPACE } from "../../tokens";
import { IconButton } from "../IconButton";

export interface FileFieldProps {
    label?: string;
    layout?: FieldLayout;
    labelWidth?: number | string;
    files: readonly File[];
    onChange: (files: File[]) => void;
    /** Accepted file types (e.g. ".csv,.geojson,.xml" or "image/*"). */
    accept?: string;
    multiple?: boolean;
    placeholder?: string;
    helperText?: string;
    error?: string;
    required?: boolean;
    disabled?: boolean;
    className?: string;
}

function formatBytes(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Drag-and-drop file picker wrapped in Field chrome with selected file list and remove actions. */
export function FileField({
    label,
    layout,
    labelWidth,
    files,
    onChange,
    accept,
    multiple = false,
    placeholder = "Drop files here or click to browse",
    helperText,
    error,
    required,
    disabled,
    className,
}: FileFieldProps): React.ReactElement {
    const id = React.useId();
    const labelId = React.useId();
    const messageId = React.useId();
    const hasMessage = Boolean(error ?? helperText);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [dragging, setDragging] = React.useState(false);

    const addFiles = (list: FileList | null): void => {
        if (!list || list.length === 0) return;
        const incoming = Array.from(list);
        onChange(multiple ? [...files, ...incoming] : [incoming[0]]);
    };

    const removeAt = (index: number): void => {
        onChange(files.filter((_f, i) => i !== index));
    };

    return (
        <Field label={label} layout={layout} labelWidth={labelWidth} labelId={labelId} messageId={messageId} required={required} helperText={helperText} error={error} disabled={disabled} className={className}>
            <Stack spacing={SPACE.xs}>
                <Box
                    component="button"
                    type="button"
                    disabled={disabled}
                    aria-labelledby={label ? labelId : undefined}
                    aria-describedby={hasMessage ? messageId : undefined}
                    aria-invalid={Boolean(error) || undefined}
                    onClick={() => inputRef.current?.click()}
                    onDragOver={e => {
                        e.preventDefault();
                        if (!disabled) setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={e => {
                        e.preventDefault();
                        setDragging(false);
                        if (!disabled) addFiles(e.dataTransfer.files);
                    }}
                    className={["vsui-file-drop", dragging && "vsui-dragging", error && "vsui-error", disabled && "vsui-disabled"]
                        .filter(Boolean)
                        .join(" ")}
                >
                    <Stack direction="row" spacing={SPACE.sm} alignItems="center" justifyContent="center">
                        <Icon name="upload" size="md" />
                        <Typography variant="body2">{placeholder}</Typography>
                    </Stack>
                    {accept && (
                        <Typography variant="caption" color="text.secondary">
                            {accept}
                        </Typography>
                    )}
                </Box>
                <input
                    ref={inputRef}
                    id={id}
                    type="file"
                    accept={accept}
                    multiple={multiple}
                    disabled={disabled}
                    onChange={e => {
                        addFiles(e.target.files);
                        e.target.value = "";
                    }}
                    className="vsui-sr-input"
                />
                {files.length > 0 && (
                    <Stack spacing={SPACE.xs}>
                        {files.map((file, idx) => (
                            <Stack
                                key={`${file.name}-${idx}`}
                                direction="row"
                                spacing={SPACE.sm}
                                alignItems="center"
                                className="vsui-file-row"
                            >
                                <Typography variant="caption" noWrap flex={1} minWidth={0}>
                                    {file.name}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" className="vsui-file-size">
                                    {formatBytes(file.size)}
                                </Typography>
                                {!disabled && (
                                    <IconButton
                                        icon="close"
                                        label={`Remove ${file.name}`}
                                        size="sm"
                                        onClick={() => removeAt(idx)}
                                    />
                                )}
                            </Stack>
                        ))}
                    </Stack>
                )}
            </Stack>
        </Field>
    );
}
