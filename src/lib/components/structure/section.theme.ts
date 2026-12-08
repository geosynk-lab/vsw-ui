import { DISABLED_OPACITY } from "../../theme/states";
import { COLOR, MOTION, SPACE_PX } from "../../tokens";

/**
 * A collapsible Section reads as one group: a hairline above it, the body indented to the title text (past the
 * chevron, 4 + 16 + 4 = 24px) and a gap below it before the next divider.
 */
export const sectionClassRules = {
    ".vsui-section-header .vsui-section-chevron": { display: "inline-flex", color: COLOR.text.secondary, transition: `transform ${MOTION.fast} ${MOTION.ease}` },
    ".vsui-section-header .vsui-section-icon": { display: "inline-flex", flex: "none", color: COLOR.text.secondary },
    ".vsui-section-header[aria-expanded='false'] .vsui-section-chevron": { transform: "rotate(-90deg)" },
    // Disabled: only the header (title, icon, chevron) is muted; the action slot sits outside it and keeps its look.
    ".vsui-section-disabled .vsui-section-header": { color: COLOR.text.disabled, opacity: DISABLED_OPACITY, cursor: "default" },
    ".vsui-section-disabled .vsui-section-header .vsui-section-chevron, .vsui-section-disabled .vsui-section-header .vsui-section-icon": { color: "inherit" },
    ".vsui-section.vsui-section-collapsible": { borderTop: `1px solid ${COLOR.border.secondary}`, paddingTop: SPACE_PX.xs },
    ".vsui-section-collapsible > .MuiCollapse-root .vsui-section-body": { paddingLeft: SPACE_PX.xl, paddingBottom: SPACE_PX.md },
    ".vsui-section-collapsible.vsui-section-flush > .MuiCollapse-root .vsui-section-body": { paddingLeft: 0 },
};
