import { CONTROL_ACTIVE, CONTROL_HOVER, DISABLED, FOCUS, HOVER, focusRing } from "../../theme/states";
import { COLOR, CONTROL_HEIGHT, RADIUS_ROLE, inlineTarget } from "../../tokens";

/** Split tool button: the main IconButton keeps its own look; the narrow caret beside it opens the group menu. */
// The corner form has one button and a corner mark instead of the caret.
export const toolGroupButtonClassRules = {
    ".vsui-tool-group": { display: "inline-flex", alignItems: "center", flex: "none" },
    ".vsui-tool-group .vsui-tool-group-caret": {
        width: inlineTarget(14),
        minWidth: inlineTarget(14),
        padding: 0,
        flex: "none",
        borderRadius: RADIUS_ROLE.control,
        border: "1px solid transparent",
        color: COLOR.text.secondary,
        [HOVER]: { backgroundColor: CONTROL_HOVER, color: COLOR.text.primary },
        [DISABLED]: { color: COLOR.text.disabled },
        "&:active, &.vsui-force-active": { backgroundColor: CONTROL_ACTIVE },
        [FOCUS]: focusRing,
        "&.vsui-open": { backgroundColor: CONTROL_HOVER, color: COLOR.text.primary },
        "& svg": { width: 14, height: 14 },
    },
    // Corner form: no caret; a small triangle in the bottom-right corner says "more tools here"
    ".vsui-tool-group.vsui-tool-group--corner": { position: "relative" },
    ".vsui-tool-group.vsui-tool-group--corner::after": {
        content: '""',
        position: "absolute",
        right: 3,
        bottom: 3,
        width: 0,
        height: 0,
        borderStyle: "solid",
        borderWidth: "0 0 5px 5px",
        borderColor: `transparent transparent ${COLOR.text.secondary} transparent`,
        pointerEvents: "none",
    },
    ".vsui-tool-group.vsui-size-md .vsui-tool-group-caret": { height: CONTROL_HEIGHT.md },
    ".vsui-tool-group.vsui-size-sm .vsui-tool-group-caret": { height: CONTROL_HEIGHT.sm },
} as const;
