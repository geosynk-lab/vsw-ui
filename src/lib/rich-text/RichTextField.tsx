import { GlobalStyles } from "@mui/material";
import { Placeholder } from "@tiptap/extensions";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import * as React from "react";

import { RichTextToolbar } from "./RichTextToolbar";
import { MaxHtmlLength } from "./maxHtmlLength";
import { toRichHtml } from "./richHtml";
import { richTextClassRules } from "./richText.theme";
import { Field } from "../components/inputs";
import type { FieldLayout } from "../components/inputs";

/** The count shows under the field once the value uses this share of `maxLength`. */
const COUNT_FROM = 0.8;

export interface RichTextFieldProps {
    label?: string;
    layout?: FieldLayout;
    labelWidth?: number | string;
    /** HTML from an earlier edit, or plain text (shown as paragraphs). */
    value: string;
    /** Sanitised HTML (`<p>`, `<strong>`, `<em>`, `<u>`, `<ul>`, `<ol>`, `<li>`, `<br>`), or "" when empty. */
    onChange: (html: string) => void;
    placeholder?: string;
    helperText?: string;
    error?: string;
    required?: boolean;
    disabled?: boolean;
    /** Most characters of HTML the value may hold (the size of the field it is saved to). */
    maxLength?: number;
    /** Height of the empty editor in lines (default 3). The editor grows with its text; it never scrolls. */
    minRows?: number;
    autoFocus?: boolean;
    className?: string;
}

/**
 * A text editor with bold, italic, underline, bulleted and numbered lists. It grows to show all of its text, so the
 * user never scrolls inside it. Shortcuts: Ctrl+B, Ctrl+I, Ctrl+U, Ctrl+Shift+8 and Ctrl+Shift+7.
 */
export function RichTextField({
    label,
    layout,
    labelWidth,
    value,
    onChange,
    placeholder,
    helperText,
    error,
    required,
    disabled,
    maxLength,
    minRows = 3,
    autoFocus,
    className,
}: RichTextFieldProps): React.ReactElement {
    const labelId = React.useId();
    const messageId = React.useId();
    const onChangeRef = React.useRef(onChange);
    onChangeRef.current = onChange;
    /** The HTML both the editor and the parent hold: edits that leave it as is are not sent, and our own value coming back does not reset the cursor. */
    const known = React.useRef(toRichHtml(value));

    const editor = useEditor({
        extensions: [
            StarterKit.configure({ heading: false, blockquote: false, code: false, codeBlock: false, horizontalRule: false, strike: false, link: false, trailingNode: false }),
            Placeholder.configure({ placeholder: placeholder ?? "" }),
            MaxHtmlLength.configure({ limit: maxLength }),
        ],
        content: toRichHtml(value),
        editable: !disabled,
        autofocus: autoFocus ? "end" : false,
        shouldRerenderOnTransaction: false,
        editorProps: { attributes: editorAttributes(label ? labelId : undefined, required) },
        onUpdate: ({ editor: e }) => {
            const html = e.isEmpty ? "" : e.getHTML();
            if (html === known.current) return;
            known.current = html;
            onChangeRef.current(html);
        },
    });

    // A new value from outside (Reset, another record) replaces the text; our own edits coming back are skipped.
    React.useEffect(() => {
        const next = toRichHtml(value);
        if (!editor || next === known.current) return;
        known.current = next;
        if (next !== (editor.isEmpty ? "" : editor.getHTML())) editor.commands.setContent(next, { emitUpdate: false });
    }, [editor, value]);

    React.useEffect(() => {
        editor?.setEditable(!disabled);
    }, [editor, disabled]);

    const message = error ?? helperText;
    React.useEffect(() => {
        editor?.setOptions({ editorProps: { attributes: { ...editorAttributes(label ? labelId : undefined, required), ...(message || maxLength ? { "aria-describedby": messageId } : {}) } } });
    }, [editor, label, labelId, required, message, maxLength, messageId]);

    const used = value.length;
    const count = maxLength && used >= maxLength * COUNT_FROM ? `${used.toLocaleString()} / ${maxLength.toLocaleString()} characters` : undefined;
    const classes = ["vsui-rte", error && "vsui-error", disabled && "vsui-disabled", className].filter(Boolean).join(" ");

    return (
        <Field label={label} layout={layout} labelWidth={labelWidth} labelId={labelId} messageId={messageId} required={required} helperText={count ?? helperText} error={error} disabled={disabled}>
            <GlobalStyles styles={richTextClassRules} />
            <div className={classes} style={{ "--vsui-rte-rows": minRows } as React.CSSProperties}>
                {editor && <RichTextToolbar editor={editor} disabled={disabled} />}
                <EditorContent editor={editor} />
            </div>
        </Field>
    );
}

function editorAttributes(labelledBy: string | undefined, required: boolean | undefined): Record<string, string> {
    return {
        class: "vsui-rte-content",
        role: "textbox",
        "aria-multiline": "true",
        ...(labelledBy ? { "aria-labelledby": labelledBy } : {}),
        ...(required ? { "aria-required": "true" } : {}),
    };
}
