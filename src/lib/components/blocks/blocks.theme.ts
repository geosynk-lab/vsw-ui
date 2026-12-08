import { CONTROL_HOVER, FOCUS, HOVER, focusRing, focusRingInset } from "../../theme/states";
import { COLOR, FONT_SIZE, FONT_WEIGHT, RADIUS, RADIUS_ROLE, SHADOW, SPACE_PX, Z_INDEX, inlineTarget } from "../../tokens";

const edge = `color-mix(in srgb, ${COLOR.text.primary} 22%, transparent)`;
const halo = COLOR.surface.primary;

/** FloatingPanel, ScrollArea, Thumbnail, Avatar, DragHandle and MapLabel. */
export const blockClassRules = {
    ".vsui-floating-panel": {
        position: "absolute",
        zIndex: Z_INDEX.overlay,
        "--vsui-fp-inset": SPACE_PX.md,
        maxWidth: "calc(100% - 2 * var(--vsui-fp-inset))",
        maxHeight: "calc(100% - 2 * var(--vsui-fp-inset))",
        overflow: "auto",
        "&[data-inset='sm']": { "--vsui-fp-inset": SPACE_PX.sm },
        "&[data-inset='lg']": { "--vsui-fp-inset": SPACE_PX.lg },
        "&[data-placement^='top']": { top: "var(--vsui-fp-inset)" },
        "&[data-placement^='bottom']": { bottom: "var(--vsui-fp-inset)" },
        "&[data-placement$='left']": { left: "var(--vsui-fp-inset)" },
        "&[data-placement$='right']": { right: "var(--vsui-fp-inset)" },
        "&[data-placement='top'], &[data-placement='bottom']": { left: "50%", transform: "translateX(-50%)" },
        "&[data-layer='drawer']": { zIndex: Z_INDEX.drawer },
        "&[data-layer='topbar']": { zIndex: Z_INDEX.topbar },
    },
    ".vsui-scroll-area": {
        outline: "none",
        "&:focus-visible": focusRingInset,
        "&[data-scrolled-top='true']": { boxShadow: `inset 0 8px 8px -8px ${edge}` },
        "&[data-scrolled-bottom='true']": { boxShadow: `inset 0 -8px 8px -8px ${edge}` },
        "&[data-scrolled-top='true'][data-scrolled-bottom='true']": { boxShadow: `inset 0 8px 8px -8px ${edge}, inset 0 -8px 8px -8px ${edge}` },
    },
    ".vsui-thumbnail": { flex: "none", overflow: "hidden", borderRadius: RADIUS_ROLE.control },
    // xs: the bare image; Paper only contains it, so it paints no surface.
    ".MuiPaper-root.vsui-thumbnail-xs": { display: "block", background: "transparent", backgroundImage: "none", boxShadow: "none" },
    // Doubled with the MUI class so the circle wins over Paper's rounded corners and outline.
    ".MuiPaper-root.vsui-avatar": {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
        width: 32,
        height: 32,
        overflow: "hidden",
        borderRadius: "50%",
        borderWidth: 0,
        color: COLOR.text.primary,
        backgroundColor: COLOR.surface.secondary,
        // The ring tells people apart; the text keeps the normal text colour on a neutral fill.
        boxShadow: "inset 0 0 0 2px var(--vsui-avatar-ring)",
        userSelect: "none",
        "& .MuiTypography-root": { fontWeight: FONT_WEIGHT.semibold, lineHeight: 1 },
        "&[data-size='sm']": { width: 24, height: 24, "& .MuiTypography-root": { fontSize: FONT_SIZE.micro } },
        "&:focus-visible": focusRing,
    },
    ".vsui-drag-handle": {
        width: inlineTarget(20),
        height: inlineTarget(24),
        flex: "none",
        borderRadius: RADIUS_ROLE.control,
        color: COLOR.text.secondary,
        cursor: "grab",
        // Touch drags the handle instead of scrolling the list.
        touchAction: "none",
        [HOVER]: { backgroundColor: CONTROL_HOVER, color: COLOR.text.primary },
        "&:active": { cursor: "grabbing" },
        [FOCUS]: focusRing,
    },
    // Doubled with the MUI class: the caption variant style would otherwise win at equal specificity.
    ".MuiTypography-root.vsui-map-label": {
        position: "absolute",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        fontSize: `calc(${FONT_SIZE.caption} * var(--vsui-map-label-scale, 1))`,
        fontWeight: FONT_WEIGHT.semibold,
        lineHeight: 1.2,
        color: COLOR.text.primary,
        // A halo in the panel colour keeps the label readable on imagery and busy basemaps.
        textShadow: `0 0 2px ${halo}, 0 0 2px ${halo}, 0 0 3px ${halo}, 0 0 4px ${halo}`,
        "&[data-tone='accent']": { color: COLOR.accent.primary },
    },
    // RichTooltip: a light card (the plain tooltip is dark). Doubled with the MUI class to win over its override.
    ".MuiTooltip-tooltip.vsui-rich-tooltip": {
        maxWidth: 320,
        padding: `${SPACE_PX.sm} ${SPACE_PX.md}`,
        borderRadius: RADIUS.md,
        border: `1px solid ${COLOR.border.primary}`,
        boxShadow: SHADOW.overlay,
        backgroundColor: COLOR.surface.primary,
        color: COLOR.text.primary,
        fontSize: FONT_SIZE.caption,
        fontWeight: FONT_WEIGHT.regular,
    },
    // ChartTooltip (charts entry) rows: here so they apply with or without a ChartCard around the chart.
    ".vsui-chart-tooltip-key": { flex: "none", width: 8, height: 8, borderRadius: "50%", backgroundColor: "var(--vsui-key)" },
    ".vsui-chart-tooltip-value": { fontVariantNumeric: "tabular-nums", fontWeight: FONT_WEIGHT.semibold },
    ".MuiTooltip-arrow.vsui-rich-tooltip-arrow": {
        color: COLOR.surface.primary,
        "&::before": { border: `1px solid ${COLOR.border.primary}` },
    },
} as const;
