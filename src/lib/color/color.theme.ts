import { DISABLED_OPACITY, focusRing } from "../theme/states";
import { COLOR, CONTROL_HEIGHT, FONT_SIZE, RADIUS_ROLE, SPACE_PX, inlineTarget } from "../tokens";

/** A checkerboard under the colour, so transparency is visible. */
const checker = `repeating-conic-gradient(${COLOR.border.primary} 0% 25%, ${COLOR.surface.primary} 0% 50%) 50% / 8px 8px`;
const fill = {
    position: "absolute",
    inset: 0,
    backgroundColor: "var(--vsui-color)",
} as const;

export const colorClassRules = {
    ".vsui-color-swatch, .vsui-color-chip": {
        position: "relative",
        overflow: "hidden",
        background: checker,
        border: `1px solid ${COLOR.input.border}`,
        borderRadius: RADIUS_ROLE.control,
        "& > span": fill,
        "&.Mui-focusVisible": focusRing,
    },
    ".vsui-color-swatch": { width: CONTROL_HEIGHT.md, height: CONTROL_HEIGHT.md, flex: "none" },
    ".vsui-color-chip": {
        width: inlineTarget(24),
        height: inlineTarget(24),
        "&.vsui-selected": { outline: `2px solid ${COLOR.text.primary}`, outlineOffset: 1 },
        "&.vsui-color-bar-circle": { borderRadius: "50%" },
    },
    ".vsui-color-plus": {
        background: COLOR.surface.secondary,
        color: COLOR.text.primary,
        "& .vsui-color-plus-icon": { position: "relative", zIndex: 1 },
    },
    // "None": the panel colour with a diagonal strike, the usual no-fill symbol.
    ".vsui-color-chip.vsui-color-none": {
        background: `linear-gradient(to top right, transparent calc(50% - 1px), ${COLOR.status.error.text} calc(50% - 1px), ${COLOR.status.error.text} calc(50% + 1px), transparent calc(50% + 1px)), ${COLOR.surface.primary}`,
    },
    ".vsui-color-pct": { fontVariantNumeric: "tabular-nums", flex: "none" },
    ".vsui-color-bar.vsui-disabled": { opacity: DISABLED_OPACITY },
    ".vsui-color-bar.vsui-color-bar-sm .vsui-color-chip": { width: inlineTarget(20), height: inlineTarget(20) },
    ".vsui-color-grid": {
        display: "grid",
        gridTemplateColumns: "repeat(6, 1fr)",
        gap: SPACE_PX.sm,
        width: "100%",
        "& .vsui-color-chip": { width: "100%", height: "auto", aspectRatio: "1" },
    },
    ".vsui-color-input": {
        width: 110,
        height: CONTROL_HEIGHT.md,
        boxSizing: "border-box",
        padding: `0 ${SPACE_PX.sm}`,
        fontSize: FONT_SIZE.body2,
        textTransform: "uppercase",
        color: COLOR.input.fg,
        backgroundColor: COLOR.input.bg,
        border: `1px solid ${COLOR.input.border}`,
        borderRadius: RADIUS_ROLE.control,
        "&:focus": { outline: "none", borderColor: COLOR.border.focus, boxShadow: `inset 0 0 0 1px ${COLOR.border.focus}` },
    },
    ".vsui-color-field.vsui-disabled": { opacity: DISABLED_OPACITY },
    ".vsui-color-popover .react-colorful": {
        width: "100%",
        height: "auto",
        gap: SPACE_PX.sm,
        "& .react-colorful__saturation": {
            height: 132,
            borderRadius: RADIUS_ROLE.control,
            borderBottom: 0,
        },
        "& .react-colorful__hue, & .react-colorful__alpha": {
            height: 12,
            borderRadius: RADIUS_ROLE.chip,
        },
        "& .react-colorful__pointer": { width: 16, height: 16 },
        "& .react-colorful__hue-pointer, & .react-colorful__alpha-pointer": { width: 14, height: 14 },
    },
} as const;
