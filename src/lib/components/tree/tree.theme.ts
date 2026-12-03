import { CONTROL_HOVER, SURFACE_HOVER, focusRingInset } from "../../theme/states";
import { COLOR, FONT_WEIGHT, MOTION, RADIUS_ROLE, ROW_HEIGHT_PX, SPACE_PX, rowHeight } from "../../tokens";

const branchGuide = `color-mix(in srgb, ${COLOR.text.primary} 22%, transparent)`;
const leafGuide = `color-mix(in srgb, ${COLOR.text.primary} 12%, transparent)`;

export const treeClassRules = {
    ".vsui-tree, .vsui-tree-group, .vsui-tree-item": {
        listStyle: "none",
        margin: 0,
        padding: 0,
    },
    ".vsui-tree-header": {
        position: "relative",
        borderRadius: RADIUS_ROLE.control,
        transition: `background-color ${MOTION.fast} ${MOTION.ease}`,
        "&:hover": { backgroundColor: SURFACE_HOVER },
    },
    ".vsui-tree-hit": {
        flex: 1,
        minWidth: 0,
        justifyContent: "flex-start",
        textAlign: "left",
        color: COLOR.text.primary,
        borderRadius: RADIUS_ROLE.control,
        minHeight: rowHeight(ROW_HEIGHT_PX.treeHeader),
        "&.Mui-focusVisible": focusRingInset,
    },
    ".vsui-tree-label": { fontWeight: FONT_WEIGHT.semibold },
    ".vsui-tree-group[data-depth='1'] > .vsui-tree-header .vsui-tree-label, .vsui-tree-group[data-depth='2'] > .vsui-tree-header .vsui-tree-label, .vsui-tree-group[data-depth='3'] > .vsui-tree-header .vsui-tree-label, .vsui-tree-group[data-depth='4'] > .vsui-tree-header .vsui-tree-label": {
        fontWeight: FONT_WEIGHT.medium,
    },
    ".vsui-tree-kind": { color: COLOR.text.secondary },
    ".vsui-tree-chevron": { display: "inline-flex", color: COLOR.text.secondary, transition: `transform ${MOTION.fast} ${MOTION.ease}` },
    ".vsui-tree-chevron.vsui-open": { transform: "rotate(90deg)" },
    ".vsui-tree-chevron.vsui-hidden": { visibility: "hidden" },
    ".vsui-tree-end": {
        display: "inline-flex",
        alignItems: "center",
        gap: SPACE_PX.xs,
        padding: `2px ${SPACE_PX.sm} 2px ${SPACE_PX.xs}`,
        color: COLOR.text.secondary,
        borderRadius: RADIUS_ROLE.control,
        flexShrink: 0,
    },
    ".vsui-tree-count": {
        minWidth: "calc(var(--vsui-tree-count-ch, 3) * 1ch)",
        textAlign: "right",
        fontVariantNumeric: "tabular-nums",
        color: COLOR.text.secondary,
    },
    // Children sit under the group with a guide line, indented one step per level.
    ".vsui-tree-children": {
        listStyle: "none",
        margin: 0,
        marginInlineStart: SPACE_PX.md,
        padding: 0,
        paddingInlineStart: SPACE_PX.sm,
        paddingTop: SPACE_PX.xs,
        paddingBottom: SPACE_PX.xs,
        borderInlineStart: `1px solid ${COLOR.border.secondary}`,
    },
    // Category variant (Add Design discipline → sub-category → files tree).
    ".vsui-tree-category": {
        "& .vsui-tree-header[data-top='true']": {
            backgroundColor: COLOR.surface.secondary,
            padding: `2px 0 2px ${SPACE_PX.xs}`,
            "&:hover": { backgroundColor: CONTROL_HOVER },
        },
        "& .vsui-tree-header[data-branched='true']::before": {
            content: '""',
            position: "absolute",
            insetInlineStart: `-${SPACE_PX.sm}`,
            top: "50%",
            width: SPACE_PX.sm,
            height: 2,
            backgroundColor: branchGuide,
        },
        "& .vsui-tree-header[data-branched='true'] .vsui-panel-icon": {
            backgroundColor: `color-mix(in srgb, ${COLOR.text.primary} 11%, ${COLOR.surface.primary})`,
        },
        "& .vsui-tree-children": {
            marginInlineStart: SPACE_PX.sm,
            paddingInlineStart: SPACE_PX.sm,
            borderInlineStart: `2px solid ${branchGuide}`,
        },
        "& .vsui-tree-children.vsui-tree-leaves": {
            borderInlineStartColor: leafGuide,
        },
    },
} as const;
