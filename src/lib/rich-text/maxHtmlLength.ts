import { Extension, getHTMLFromFragment } from "@tiptap/core";
import { Plugin, PluginKey } from "@tiptap/pm/state";

/**
 * Refuses an edit that would make the stored HTML longer than `limit` characters, so the value always fits its
 * field. An edit that shortens a value already over the limit (loaded from elsewhere) is still allowed.
 */
export const MaxHtmlLength = Extension.create<{ limit?: number }>({
    name: "vsuiMaxHtmlLength",
    addOptions() {
        return { limit: undefined };
    },
    addProseMirrorPlugins() {
        const { limit } = this.options;
        const schema = this.editor.schema;
        if (!limit) return [];
        return [
            new Plugin({
                key: new PluginKey("vsuiMaxHtmlLength"),
                filterTransaction(tr, state) {
                    if (!tr.docChanged) return true;
                    const next = getHTMLFromFragment(tr.doc.content, schema).length;
                    return next <= limit || next <= getHTMLFromFragment(state.doc.content, schema).length;
                },
            }),
        ];
    },
});
