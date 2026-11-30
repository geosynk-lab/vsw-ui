import { CONTROL_ACTIVE, CONTROL_HOVER, DISABLED, FOCUS, HOVER, focusRing } from "../../theme/states";
import { COLOR, CONTROL_HEIGHT, RADIUS_ROLE } from "../../tokens";

/** Split tool button: the main IconButton keeps its own look; the narrow caret beside it opens the group menu. */
export const toolGroupButtonClassRules = {
    ".vsui-tool-group": { display: "inline-flex", alignItems: "center", flex: "none" },
    ".vsui-tool-group .vsui-tool-group-caret": {
        width: 14,
        minWidth: 14,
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
    ".vsui-tool-group.vsui-size-md .vsui-tool-group-caret": { height: CONTROL_HEIGHT.md },
    ".vsui-tool-group.vsui-size-sm .vsui-tool-group-caret": { height: CONTROL_HEIGHT.sm },
} as const;
