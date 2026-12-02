import { Divider } from "@mui/material";
import { useEditorState, type Editor } from "@tiptap/react";
import type * as React from "react";

import { IconButton } from "../components/IconButton";
import type { IconName } from "../icons";

type Mark = "bold" | "italic" | "underline" | "bulletList" | "orderedList";

interface ToolDef {
    mark: Mark;
    icon: IconName;
    label: string;
    shortcut: string;
    run: (editor: Editor) => void;
}

const MARKS: ToolDef[] = [
    { mark: "bold", icon: "bold", label: "Bold", shortcut: "Ctrl+B", run: e => e.chain().focus().toggleBold().run() },
    { mark: "italic", icon: "italic", label: "Italic", shortcut: "Ctrl+I", run: e => e.chain().focus().toggleItalic().run() },
    { mark: "underline", icon: "underline", label: "Underline", shortcut: "Ctrl+U", run: e => e.chain().focus().toggleUnderline().run() },
];

const LISTS: ToolDef[] = [
    { mark: "bulletList", icon: "bulletList", label: "Bulleted list", shortcut: "Ctrl+Shift+8", run: e => e.chain().focus().toggleBulletList().run() },
    { mark: "orderedList", icon: "numberedList", label: "Numbered list", shortcut: "Ctrl+Shift+7", run: e => e.chain().focus().toggleOrderedList().run() },
];

/** Keeps the editor's selection when a toolbar button is pressed with the mouse. */
const keepSelection = (e: React.MouseEvent) => e.preventDefault();

/** Bold, italic, underline, bullets, numbering and clear formatting for a RichTextField. */
export function RichTextToolbar({ editor, disabled }: { editor: Editor; disabled?: boolean }): React.ReactElement {
    const active = useEditorState({
        editor,
        selector: ({ editor: e }) => ({
            bold: e.isActive("bold"),
            italic: e.isActive("italic"),
            underline: e.isActive("underline"),
            bulletList: e.isActive("bulletList"),
            orderedList: e.isActive("orderedList"),
        }),
    });
    const button = (t: ToolDef) => (
        <IconButton
            key={t.mark}
            size="sm"
            icon={t.icon}
            label={t.label}
            shortcut={t.shortcut}
            selected={active[t.mark]}
            disabled={disabled}
            onMouseDown={keepSelection}
            onClick={() => t.run(editor)}
        />
    );
    return (
        <div className="vsui-rte-toolbar" role="toolbar" aria-label="Text formatting">
            {MARKS.map(button)}
            <Divider orientation="vertical" flexItem />
            {LISTS.map(button)}
            <Divider orientation="vertical" flexItem />
            <IconButton
                size="sm"
                icon="clearFormatting"
                label="Clear formatting"
                disabled={disabled}
                onMouseDown={keepSelection}
                onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
            />
        </div>
    );
}
