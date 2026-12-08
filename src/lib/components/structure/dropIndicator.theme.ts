import { COLOR, SPACE_PX } from "../../tokens";

const LINE = 2;
const DOT = 8;

/** The drop line of a drag-to-reorder list: a 2px accent line with a small circle at its start, laid on a parent's top or bottom edge. */
export const dropIndicatorClassRules = {
    ".vsui-drop-indicator": {
        position: "absolute",
        left: `calc(${SPACE_PX.sm} * var(--vsui-drop-inset, 0))`,
        right: 0,
        height: LINE,
        backgroundColor: COLOR.accent.primary,
        pointerEvents: "none",
        zIndex: 1,
        "&::before": {
            content: '""',
            position: "absolute",
            left: 0,
            top: "50%",
            width: DOT,
            height: DOT,
            transform: "translate(-50%, -50%)",
            borderRadius: "50%",
            backgroundColor: COLOR.accent.primary,
        },
    },
    ".vsui-drop-indicator.vsui-drop-before": { top: -LINE / 2 },
    ".vsui-drop-indicator.vsui-drop-after": { bottom: -LINE / 2 },
} as const;
