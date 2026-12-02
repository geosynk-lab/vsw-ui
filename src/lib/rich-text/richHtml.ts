import DOMPurify from "dompurify";

/** The only tags a rich-text value may hold: paragraphs, line breaks, bold, italic, underline and lists. */
export const RICH_TEXT_TAGS = ["p", "br", "strong", "b", "em", "i", "u", "ul", "ol", "li"] as const;

const RICH_TAG = /<\/?(p|br|strong|b|em|i|u|ul|ol|li)\b[^>]*>/i;

/** True when the value is HTML from a rich-text field, false for plain text (such as an old description). */
export function isRichHtml(value: string): boolean {
    return RICH_TAG.test(value);
}

/** Keeps the allowed tags and drops everything else (scripts, styles, attributes, links, images). */
export function sanitizeRichHtml(html: string): string {
    return DOMPurify.sanitize(html, { ALLOWED_TAGS: [...RICH_TEXT_TAGS], ALLOWED_ATTR: [] });
}

function escapeHtml(text: string): string {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Any stored value as safe rich-text HTML. Plain text becomes paragraphs: a blank line starts a new paragraph and a
 * single line break stays a line break. An empty or blank value gives "".
 */
export function toRichHtml(value: string | null | undefined): string {
    const v = (value ?? "").trim();
    if (!v) return "";
    if (isRichHtml(v)) return sanitizeRichHtml(v);
    return v
        .split(/\r?\n\s*\r?\n/)
        .map(block => `<p>${escapeHtml(block.trim()).replace(/\r?\n/g, "<br>")}</p>`)
        .join("");
}

/** The text of a rich-text value, one line per paragraph or list item; for search, exports and tooltips. */
export function richTextToPlain(value: string | null | undefined): string {
    const html = toRichHtml(value);
    if (!html) return "";
    const doc = new DOMParser().parseFromString(html.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|li)>/gi, "\n$&"), "text/html");
    return (doc.body.textContent ?? "").replace(/\n{2,}/g, "\n").trim();
}
