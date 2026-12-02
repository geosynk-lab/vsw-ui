import { Box, GlobalStyles } from "@mui/material";
import * as React from "react";

import { toRichHtml } from "./richHtml";
import { richTextClassRules } from "./richText.theme";

export interface RichTextProps {
    /** HTML from a RichTextField, or plain text (shown as paragraphs). */
    value: string | null | undefined;
    className?: string;
}

/** A read-only rich-text value, shown in full (no inner scroll). Renders nothing when the value is empty. */
export function RichText({ value, className }: RichTextProps): React.ReactElement | null {
    const html = React.useMemo(() => toRichHtml(value), [value]);
    if (!html) return null;
    return (
        <>
            <GlobalStyles styles={richTextClassRules} />
            {/* toRichHtml sanitises with DOMPurify and an allow-list of text tags, so this cannot run script. */}
            <Box className={["vsui-richtext", className].filter(Boolean).join(" ")} dangerouslySetInnerHTML={{ __html: html }} />
        </>
    );
}
