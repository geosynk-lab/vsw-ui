import { focusRing } from "../../theme/states";
import { COLOR, FONT_WEIGHT, RADIUS_ROLE, SPACE_PX } from "../../tokens";

export const treeClassRules = {
    ".vsui-tree-header": {
        borderRadius: RADIUS_ROLE.control,
        "&:hover": { backgroundColor: `color-mix(in srgb, ${COLOR.text.primary} 5%, transparent)` },
    },
    ".vsui-tree-hit": {
        flex: 1,
        minWidth: 0,
        justifyContent: "flex-start",
        textAlign: "left",
        color: COLOR.text.primary,
        font: "inherit",
        borderRadius: RADIUS_ROLE.control,
        "&.Mui-focusVisible": { ...focusRing, outlineOffset: -2 },
    },
    ".vsui-tree-label": { fontWeight: FONT_WEIGHT.semibold },
    ".vsui-tree-group[data-depth='1'] .vsui-tree-label, .vsui-tree-group[data-depth='2'] .vsui-tree-label": { fontWeight: FONT_WEIGHT.medium },
    ".vsui-tree-kind": { color: COLOR.text.secondary },
    ".vsui-tree-chevron": { display: "inline-flex", color: COLOR.text.secondary, transition: "transform 120ms" },
    ".vsui-tree-chevron.vsui-open": { transform: "rotate(90deg)" },
    ".vsui-tree-chevron.vsui-hidden": { visibility: "hidden" },
    // Children sit under the group with a guide line, indented one step per level.
    ".vsui-tree-children": {
        marginLeft: SPACE_PX.md,
        paddingLeft: SPACE_PX.sm,
        paddingTop: SPACE_PX.xs,
        paddingBottom: SPACE_PX.xs,
        borderLeft: `1px solid ${COLOR.border.secondary}`,
    },
} as const;
