import { fireEvent, screen, waitFor } from "@testing-library/react";
import * as React from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import { RichText, RichTextField, richTextToPlain, sanitizeRichHtml, toRichHtml } from "../../src/lib/rich-text";

// jsdom has no layout; ProseMirror asks for rectangles when it scrolls the cursor into view.
beforeAll(() => {
    const none = (): DOMRectList => ({ length: 0, item: (): null => null, [Symbol.iterator]: [][Symbol.iterator] });
    const rect = () => new DOMRect(0, 0, 0, 0);
    for (const proto of [Range.prototype, Element.prototype] as { getClientRects?: unknown; getBoundingClientRect?: unknown }[]) {
        proto.getClientRects ??= none;
        proto.getBoundingClientRect ??= rect;
    }
    document.elementFromPoint ??= () => null;
});

describe("rich-text HTML helpers", () => {
    it("keeps text formatting and lists and drops scripts, handlers, links, styles and images", () => {
        const dirty = '<p style="color:red" onclick="x()">Hi <strong>there</strong> <u>u</u></p><script>alert(1)</script><img src=x onerror="alert(1)"><a href="javascript:x">link</a><ul><li>one</li></ul>';
        expect(sanitizeRichHtml(dirty)).toBe("<p>Hi <strong>there</strong> <u>u</u></p>link<ul><li>one</li></ul>");
    });

    it("shows old plain text as paragraphs with its line breaks, escaped", () => {
        expect(toRichHtml("Line 1\nLine 2\n\nNext a < b & c")).toBe("<p>Line 1<br>Line 2</p><p>Next a &lt; b &amp; c</p>");
        expect(toRichHtml("   ")).toBe("");
        expect(toRichHtml(undefined)).toBe("");
    });

    it("gives one line per paragraph or list item as plain text", () => {
        expect(richTextToPlain("<p>Scope <strong>A</strong></p><ul><li>one</li><li>two</li></ul>")).toBe("Scope A\none\ntwo");
    });
});

describe("RichText", () => {
    it("shows the formatted value in full and nothing when empty", () => {
        const { container } = renderUi(<RichText value="<p>Note</p><ol><li>First</li></ol>" />);
        expect(screen.getByText("First").tagName).toBe("LI");
        expect(container.querySelector(".vsui-richtext ol")).toBeTruthy();
        const empty = renderUi(<RichText value="" />);
        expect(empty.container.querySelector(".vsui-richtext")).toBeNull();
    });
});

describe("RichTextField", () => {
    it("is a named textbox with a formatting toolbar; a list button turns on a list", async () => {
        const onChange = vi.fn();
        function Harness(): React.ReactElement {
            const [v, setV] = React.useState("<p>Hello</p>");
            return <RichTextField label="Note" value={v} onChange={h => { onChange(h); setV(h); }} />;
        }
        renderUi(<Harness />);
        const box = await screen.findByRole("textbox", { name: "Note" });
        expect(box.textContent).toBe("Hello");
        for (const name of ["Bold", "Italic", "Underline", "Bulleted list", "Numbered list", "Clear formatting"]) {
            expect(screen.getByRole("button", { name })).toBeTruthy();
        }
        fireEvent.click(screen.getByRole("button", { name: "Bulleted list" }));
        await waitFor(() => expect(onChange).toHaveBeenLastCalledWith("<ul><li><p>Hello</p></li></ul>"));
        expect(screen.getByRole("button", { name: "Bulleted list" }).getAttribute("aria-pressed")).toBe("true");
        await expectNoAxeViolations();
    });

    it("refuses an edit that would make the HTML longer than maxLength", async () => {
        const onChange = vi.fn();
        renderUi(<RichTextField label="Note" value="<p>Hello</p>" onChange={onChange} maxLength={14} />);
        await screen.findByRole("textbox", { name: "Note" });
        fireEvent.click(screen.getByRole("button", { name: "Bulleted list" }));
        expect(onChange).not.toHaveBeenCalled();
        expect(screen.getByText("12 / 14 characters")).toBeTruthy();
    });

    it("shows a new value from outside", async () => {
        const { rerender } = renderUi(<RichTextField label="Note" value="<p>One</p>" onChange={() => undefined} />);
        expect((await screen.findByRole("textbox", { name: "Note" })).textContent).toBe("One");
        rerender(<RichTextField label="Note" value="Two" onChange={() => undefined} />);
        await waitFor(() => expect(screen.getByRole("textbox", { name: "Note" }).textContent).toBe("Two"));
    });
});
