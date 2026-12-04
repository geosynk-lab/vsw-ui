import * as React from "react";

export interface HighlightTextProps {
    text: string;
    /** A phrase, or several words: every case-insensitive match of any of them is marked. */
    query?: string | readonly string[];
    /** brand (default): the emphasized-button colours. subtle: a neutral grey mark that keeps the text colour. */
    tone?: "brand" | "subtle";
}

const escape = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Marks every case-insensitive match of `query` (one phrase or a list of words) in `text`. */
export function HighlightText({ text, query, tone = "brand" }: HighlightTextProps): React.ReactElement {
    const words = (typeof query === "string" ? [query] : (query ?? [])).map(w => w.trim()).filter(Boolean);
    if (!words.length) return <>{text}</>;
    // Longest first, so "base course" wins over "base" where both match.
    const sorted = [...new Set(words.map(w => w.toLowerCase()))].sort((a, b) => b.length - a.length);
    const parts = text.split(new RegExp(`(${sorted.map(escape).join("|")})`, "ig"));
    const hits = new Set(sorted);
    return (
        <>
            {parts.map((part, i) =>
                hits.has(part.toLowerCase()) ? (
                    <mark key={i} className={tone === "subtle" ? "vsui-mark vsui-mark-subtle" : "vsui-mark"}>
                        {part}
                    </mark>
                ) : (
                    <React.Fragment key={i}>{part}</React.Fragment>
                )
            )}
        </>
    );
}
