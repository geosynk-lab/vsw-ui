import { Stack } from "@mui/material";
import * as React from "react";

import { SPACE } from "../../lib";
import { RichText, RichTextField } from "../../lib/rich-text";
import { ShowcaseGroup, ShowcaseSection } from "../parts/ShowcaseSection";

const SAMPLE =
    "<p><strong>Scope:</strong> cable cut points along <u>Pit 12</u>.</p><ul><li>Check the trench depth</li><li>Photograph each joint</li></ul><ol><li>Survey</li><li>Review</li><li>Approve</li></ol>";
const OLD_PLAIN = "Old plain-text description.\nA second line.\n\nA new paragraph.";

export function RichTextSection(): React.ReactElement {
    const [note, setNote] = React.useState(SAMPLE);
    const [empty, setEmpty] = React.useState("");
    const [short, setShort] = React.useState("<p>Only 120 characters of HTML fit here.</p>");
    return (
        <ShowcaseSection
            id="rich-text"
            title="Rich text"
            description="RichTextField (bold, italic, underline, bullets, numbering; grows with its text, never scrolls) and RichText (read-only). Values are sanitised HTML. Import from @geosynk/vsw-ui/rich-text."
        >
            <ShowcaseGroup title="RichTextField">
                <Stack spacing={SPACE.lg} maxWidth={480}>
                    <RichTextField label="Note" value={note} onChange={setNote} maxLength={10000} helperText="Shown to everyone who opens the project" />
                    <RichTextField label="Empty with placeholder" value={empty} onChange={setEmpty} placeholder="Add a note" minRows={2} />
                    <RichTextField label="Near its limit (count shows)" value={short} onChange={setShort} maxLength={60} />
                    <RichTextField label="Inline label" layout="inline" labelWidth={96} value={empty} onChange={setEmpty} minRows={1} />
                    <RichTextField label="Disabled" value={SAMPLE} onChange={() => undefined} disabled />
                    <RichTextField label="Error" value={empty} onChange={setEmpty} error="Add a note before submitting" required />
                </Stack>
            </ShowcaseGroup>
            <ShowcaseGroup title="RichText (read-only)">
                <Stack spacing={SPACE.lg} maxWidth={480}>
                    <RichText value={note} />
                    <RichText value={OLD_PLAIN} />
                </Stack>
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}
