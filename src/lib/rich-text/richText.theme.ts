import { DISABLED_OPACITY } from "../theme/states";
import { COLOR, FONT_SIZE, LINE_HEIGHT, RADIUS_ROLE, SPACE_PX } from "../tokens";

/** Paragraph and list spacing shared by the editor and the read-only view, so a note looks the same in both. */
const flow = {
    fontSize: FONT_SIZE.body2,
    lineHeight: LINE_HEIGHT.normal,
    overflowWrap: "anywhere",
    "& p": { margin: 0 },
    "& p + p, & p + ul, & p + ol, & ul + p, & ol + p": { marginTop: SPACE_PX.xs },
    "& ul, & ol": { margin: 0, paddingInlineStart: SPACE_PX.xl },
    "& li > p": { margin: 0 },
} as const;

export const richTextClassRules = {
    ".vsui-richtext": { ...flow, color: COLOR.text.primary },
    ".vsui-rte": {
        width: "100%",
        boxSizing: "border-box",
        border: `1px solid ${COLOR.input.border}`,
        borderRadius: RADIUS_ROLE.control,
        backgroundColor: COLOR.input.bg,
        color: COLOR.input.fg,
        "&:hover": { borderColor: COLOR.text.primary },
        // Two pixels like the other inputs, drawn inside so the text does not move.
        "&:focus-within": { borderColor: COLOR.border.focus, boxShadow: `inset 0 0 0 1px ${COLOR.border.focus}` },
        "&.vsui-error": { borderColor: COLOR.status.error.text },
        "&.vsui-disabled": { opacity: DISABLED_OPACITY, borderColor: COLOR.input.borderDisabled },
    },
    ".vsui-rte-toolbar": {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "2px",
        padding: SPACE_PX.xs,
        borderBottom: `1px solid ${COLOR.border.primary}`,
        "& .MuiDivider-root": { marginInline: SPACE_PX.xs },
    },
    ".vsui-rte-content": {
        ...flow,
        padding: `${SPACE_PX.sm} ${SPACE_PX.md}`,
        minHeight: `calc(var(--vsui-rte-rows, 3) * ${LINE_HEIGHT.normal}em)`,
        outline: "none",
        "& p.is-editor-empty:first-of-type::before": {
            content: "attr(data-placeholder)",
            color: COLOR.input.placeholder,
            float: "left",
            height: 0,
            pointerEvents: "none",
        },
    },
};
