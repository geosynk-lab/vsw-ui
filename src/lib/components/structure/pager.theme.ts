import { FOCUS, HOVER, focusRing } from "../../theme/states";
import { COLOR, MOTION, RADIUS_ROLE, SPACE_PX, inlineTarget } from "../../tokens";

/** Pager dots: a small mark in a larger hit target; the current dot is wider and in the accent colour. */
export const pagerClassRules = {
    ".vsui-pager-dot": {
        width: inlineTarget(16),
        height: inlineTarget(16),
        borderRadius: RADIUS_ROLE.badge,
        "& .vsui-pager-dot-mark": {
            width: 6,
            height: 6,
            borderRadius: 9999,
            backgroundColor: COLOR.text.secondary,
            opacity: 0.55,
            transition: `width ${MOTION.fast} ${MOTION.ease}, background-color ${MOTION.fast} ${MOTION.ease}`,
        },
        [HOVER]: { "& .vsui-pager-dot-mark": { opacity: 1 } },
        "&[aria-current='page'] .vsui-pager-dot-mark": { width: 14, opacity: 1, backgroundColor: COLOR.accent.primary },
        [FOCUS]: focusRing,
    },
    ".vsui-pager-current": {
        color: COLOR.text.primary,
        borderRadius: RADIUS_ROLE.control,
        padding: `0 ${SPACE_PX.xs}`,
        "&.vsui-clickable": { textDecoration: "underline", textDecorationColor: COLOR.text.secondary, textUnderlineOffset: "0.2em" },
        [FOCUS]: focusRing,
    },
} as const;
