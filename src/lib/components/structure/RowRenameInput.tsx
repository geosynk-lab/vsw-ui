import { InputBase } from "@mui/material";
import * as React from "react";

export interface RowRenameInputProps {
    title: string;
    /** Called with the trimmed new name when it differs from `title`; "" when the name was cleared. */
    onRename?: (title: string) => void;
    /** Always called when editing ends: Enter, Escape or leaving the field. */
    onEditEnd?: () => void;
    label: string;
}

/** The title of a ListRow while it is renamed. Enter or leaving the field saves; Escape cancels. */
export function RowRenameInput({ title, onRename, onEditEnd, label }: RowRenameInputProps): React.ReactElement {
    // Enter ends editing and unmounts the input, which can also fire blur: save once.
    const done = React.useRef(false);
    const inputRef = React.useRef<HTMLInputElement>(null);
    // Focus and select the old name, so typing replaces it.
    React.useEffect(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
    }, []);
    const finish = (value: string | null): void => {
        if (done.current) return;
        done.current = true;
        const next = value?.trim();
        if (next !== undefined && next !== title) onRename?.(next);
        onEditEnd?.();
    };
    return (
        <InputBase
            inputRef={inputRef}
            defaultValue={title}
            className="vsui-row-rename"
            onBlur={e => finish(e.target.value)}
            onKeyDown={(e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                // Keys belong to the text box, not to a surrounding list or tool rail.
                e.stopPropagation();
                if (e.key === "Enter") {
                    e.preventDefault();
                    finish(e.currentTarget.value);
                } else if (e.key === "Escape") {
                    e.preventDefault();
                    finish(null);
                }
            }}
            slotProps={{ input: { "aria-label": label } }}
        />
    );
}
