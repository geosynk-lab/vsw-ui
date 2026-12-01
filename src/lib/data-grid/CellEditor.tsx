import { MenuItem } from "@mui/material";
import * as React from "react";

import type { CellEditKind, DataGridEditOption } from "./types";
import type { EditMove } from "./useCellEditing";
import { TextField } from "../index";

export interface CellEditorProps {
    kind: CellEditKind;
    options?: DataGridEditOption[];
    /** Accessible name: the column header. */
    label: string;
    /** The value when editing starts. */
    initial: string;
    onCommit: (raw: string, move: EditMove) => void;
    onCancel: () => void;
}

/** Stops editor events from reaching the row, so editing never fires onRowClick or row keys. */
const stop = (e: React.SyntheticEvent): void => e.stopPropagation();

/** The control inside an editing DataGrid cell: a small TextField (text, number, date) or a select list. */
export function CellEditor({ kind, options = [], label, initial, onCommit, onCancel }: CellEditorProps): React.ReactElement {
    const [draft, setDraft] = React.useState(initial);
    // One outcome per editor: Enter, Tab, Esc and the blur that follows unmounting must not commit twice.
    const done = React.useRef(false);
    const finish = (fn: () => void): void => {
        if (done.current) return;
        done.current = true;
        fn();
    };

    const onKeyDown = (e: React.KeyboardEvent): void => {
        e.stopPropagation();
        if (e.key === "Escape") {
            e.preventDefault();
            finish(onCancel);
        } else if (e.key === "Tab") {
            e.preventDefault();
            finish(() => onCommit(draft, e.shiftKey ? -1 : 1));
        } else if (e.key === "Enter" && kind !== "select") {
            e.preventDefault();
            finish(() => onCommit(draft, 0));
        }
    };

    return (
        <div className="vsui-cell-editor" onClick={stop} onDoubleClick={stop} onMouseDown={stop} onKeyDown={onKeyDown}>
            {kind === "select" ? (
                <TextField
                    select
                    size="sm"
                    value={draft}
                    autoFocus
                    onChange={v => {
                        setDraft(v);
                        finish(() => onCommit(v, 0));
                    }}
                    slotProps={{
                        htmlInput: { "aria-label": label },
                        select: {
                            defaultOpen: true,
                            // MUI names the combobox by its own value; name it by the column instead.
                            SelectDisplayProps: { "aria-label": label, "aria-labelledby": undefined },
                            // MUI closes the menu before it reports the pick, so wait a tick: a pick commits, a plain close cancels.
                            onClose: () => setTimeout(() => finish(onCancel), 0),
                        },
                    }}
                >
                    {options.map(o => (
                        <MenuItem key={o.value} value={o.value}>
                            {o.label}
                        </MenuItem>
                    ))}
                </TextField>
            ) : (
                <TextField
                    size="sm"
                    type={kind === "date" ? "date" : "text"}
                    value={draft}
                    autoFocus
                    onChange={setDraft}
                    onFocus={e => e.target.select()}
                    onBlur={() => finish(() => onCommit(draft, 0))}
                    slotProps={{ htmlInput: { "aria-label": label, inputMode: kind === "number" ? "decimal" : undefined } }}
                />
            )}
        </div>
    );
}
