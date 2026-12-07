import { DISABLED_OPACITY, SURFACE_HOVER, focusRingInset } from "../../theme/states";
import { COLOR, FONT_SIZE, FONT_WEIGHT, MOTION, RADIUS_ROLE, SPACE_PX } from "../../tokens";

const toneText = {
    "&.vsui-tone-info": { color: COLOR.status.info.text },
    "&.vsui-tone-success": { color: COLOR.status.success.text },
    "&.vsui-tone-warning": { color: COLOR.status.warning.text },
    "&.vsui-tone-error": { color: COLOR.status.error.text },
    "&.vsui-tone-neutral": { color: COLOR.text.secondary },
    // status.color: the dot carries the theme colour, the text stays primary.
    "&.vsui-theme-color": { color: COLOR.text.primary },
};

/** The card surface shared by ItemCard and SurfaceCard: border, hover, selected, expanded. */
const surfaceRules = {
    border: `1px solid ${COLOR.border.primary}`,
    borderRadius: RADIUS_ROLE.surface,
    backgroundColor: COLOR.surface.primary,
    color: COLOR.text.primary,
    overflow: "hidden",
    transition: `border-color ${MOTION.fast} ${MOTION.ease}, background-color ${MOTION.fast} ${MOTION.ease}`,
    "&.vsui-clickable:hover, &.vsui-force-hover": { backgroundColor: SURFACE_HOVER, borderColor: COLOR.text.secondary },
    "&.vsui-selected": { borderColor: COLOR.accent.primary, backgroundColor: COLOR.interactive.itemSelected },
    "&.vsui-expanded": { borderColor: COLOR.text.primary, boxShadow: `inset 0 0 0 1px ${COLOR.text.primary}` },
} as const;

/** Stripe, disabled and hit area: after any tint rules, so the stripe colour wins over a tinted border. */
const surfaceEdgeRules = {
    "&.vsui-status-stripe": { borderInlineStartWidth: 3 },
    "&.vsui-stripe-info": { borderInlineStartColor: COLOR.status.info.solid },
    "&.vsui-stripe-success": { borderInlineStartColor: COLOR.status.success.solid },
    "&.vsui-stripe-warning": { borderInlineStartColor: COLOR.status.warning.solid },
    "&.vsui-stripe-error": { borderInlineStartColor: COLOR.status.error.solid },
    "&.vsui-stripe-neutral": { borderInlineStartColor: COLOR.border.primary },
    "&.vsui-stripe-theme": { borderInlineStartColor: "var(--vsui-card-stripe)" },
    "&.vsui-disabled": { opacity: DISABLED_OPACITY },
    "& .vsui-card-hit": { flex: 1, minWidth: 0, display: "flex", justifyContent: "flex-start", textAlign: "left", color: "inherit" },
    "& .vsui-card-hit.Mui-focusVisible, &.vsui-force-focus .vsui-card-hit": { ...focusRingInset, borderRadius: RADIUS_ROLE.surface },
} as const;

export const cardClassRules = {
    ".vsui-surface-card": {
        ...surfaceRules,
        ...surfaceEdgeRules,
        "& .vsui-card-hit": { ...surfaceEdgeRules["& .vsui-card-hit"], alignItems: "stretch" },
        // outline: the accent edge (border + 1px inset ring = 2px) without the tint, for cards that carry their own colour.
        "&.vsui-selected[data-selected-style='outline']": {
            backgroundColor: COLOR.surface.primary,
            boxShadow: `inset 0 0 0 1px ${COLOR.accent.primary}`,
            "&.vsui-clickable:hover, &.vsui-force-hover": { backgroundColor: SURFACE_HOVER },
        },
        // clip={false}: content (a slider's value label, a focus ring) may spill past the padding.
        "&.vsui-no-clip": { overflow: "visible" },
    },
    ".vsui-item-card": {
        ...surfaceRules,
        "&.vsui-tinted": {
            backgroundColor: `color-mix(in srgb, var(--vsui-card-tint) 16%, ${COLOR.surface.primary})`,
            borderColor: `color-mix(in srgb, var(--vsui-card-tint) 55%, ${COLOR.border.primary})`,
            "&.vsui-clickable:hover, &.vsui-force-hover": {
                backgroundColor: `color-mix(in srgb, var(--vsui-card-tint) 24%, ${COLOR.surface.primary})`,
                borderColor: "var(--vsui-card-tint)",
            },
        },
        ...surfaceEdgeRules,
        "& .vsui-card-title": { fontWeight: FONT_WEIGHT.semibold },
        "& .vsui-card-prefix": { fontWeight: FONT_WEIGHT.regular, color: COLOR.text.secondary },
        "& .vsui-card-code": { fontWeight: FONT_WEIGHT.bold },
        "& .vsui-card-subtitle": { color: COLOR.text.primary },
        "& .vsui-card-meta, & .vsui-card-overline, & .vsui-card-indicator, & .vsui-card-chevron": { color: COLOR.text.secondary },
        "& .vsui-card-indicator": { display: "inline-flex", alignItems: "center", justifyContent: "center", height: 20 },
        "& .vsui-card-indicator-tile": {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "none",
            width: 28,
            height: 28,
            borderRadius: RADIUS_ROLE.control,
            "&.vsui-tone-neutral": { backgroundColor: COLOR.surface.secondary, color: COLOR.text.secondary },
            "&.vsui-tone-info": { backgroundColor: COLOR.status.info.subtle, color: COLOR.status.info.text },
            "&.vsui-tone-success": { backgroundColor: COLOR.status.success.subtle, color: COLOR.status.success.text },
            "&.vsui-tone-warning": { backgroundColor: COLOR.status.warning.subtle, color: COLOR.status.warning.text },
            "&.vsui-tone-error": { backgroundColor: COLOR.status.error.subtle, color: COLOR.status.error.text },
        },
        "& .vsui-card-chevron": { display: "inline-flex", alignItems: "center", justifyContent: "center", height: 20, transition: `transform ${MOTION.fast} ${MOTION.ease}` },
        "& .vsui-card-chevron.vsui-open": { transform: "rotate(180deg)" },
        "& .vsui-card-status": { display: "inline-flex", alignItems: "center", gap: SPACE_PX.xs, fontSize: FONT_SIZE.caption, fontWeight: FONT_WEIGHT.semibold, ...toneText },
        "& .vsui-card-status .vsui-status-dot": { width: 6, height: 6, borderRadius: "50%", backgroundColor: "currentColor", flex: "none" },
        "& .vsui-card-status.vsui-theme-color .vsui-status-dot": { backgroundColor: "var(--vsui-card-status-color)" },
        "& .vsui-card-body": { borderTop: `1px solid ${COLOR.border.secondary}`, padding: SPACE_PX.md },
    },
    ".vsui-swatch-dot": {
        flex: "none",
        alignSelf: "center",
        width: 12,
        height: 12,
        borderRadius: RADIUS_ROLE.badge,
        backgroundColor: "var(--vsui-swatch)",
        border: `1px solid ${COLOR.border.primary}`,
    },
    ".vsui-mark": {
        backgroundColor: COLOR.emphasizedButton.bg,
        color: COLOR.emphasizedButton.fg,
        borderRadius: RADIUS_ROLE.badge,
        padding: "0 1px",
        // subtle: a neutral grey wash that keeps the text colour (dense results, many matches).
        "&.vsui-mark-subtle": { backgroundColor: `color-mix(in srgb, ${COLOR.text.primary} 16%, transparent)`, color: "inherit" },
    },
    ".vsui-stat-grid": { display: "grid", gap: SPACE_PX.sm, gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))" },
    ".vsui-stat-card": {
        minHeight: 72,
        boxSizing: "border-box",
        minWidth: 0,
        border: `1px solid ${COLOR.border.primary}`,
        borderRadius: RADIUS_ROLE.surface,
        backgroundColor: COLOR.surface.primary,
        "& .vsui-stat-label, & .vsui-stat-detail": { color: COLOR.text.secondary },
        // wrap: label / detail break onto at most 2 lines, then are cut with "…" (the value stays on one line).
        "&.vsui-stat-wrap-label .vsui-stat-label, &.vsui-stat-wrap-detail .vsui-stat-detail": {
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
            overflow: "hidden",
            whiteSpace: "normal",
            overflowWrap: "anywhere",
        },
        "& .vsui-stat-value": { fontWeight: FONT_WEIGHT.bold, lineHeight: 1.1, fontVariantNumeric: "tabular-nums" },
        "&.vsui-tone-info .vsui-stat-value": { color: COLOR.status.info.text },
        "&.vsui-tone-success .vsui-stat-value": { color: COLOR.status.success.text },
        "&.vsui-tone-warning .vsui-stat-value": { color: COLOR.status.warning.text },
        "&.vsui-tone-error .vsui-stat-value": { color: COLOR.status.error.text },
    },
    // Root is a ButtonBase: its reset (border 0, radius 0, transparent) has the same specificity and is inserted
    // after these global rules, so qualify with its class (as .vsui-picker-trigger does).
    ".MuiButtonBase-root.vsui-option-card": {
        width: "100%",
        textAlign: "left",
        justifyContent: "flex-start",
        border: `1px solid ${COLOR.border.primary}`,
        borderRadius: RADIUS_ROLE.surface,
        backgroundColor: COLOR.surface.primary,
        color: COLOR.text.primary,
        transition: `border-color ${MOTION.fast} ${MOTION.ease}, background-color ${MOTION.fast} ${MOTION.ease}`,
        "&:hover:not(.vsui-disabled)": { backgroundColor: SURFACE_HOVER, borderColor: COLOR.text.secondary },
        "&.Mui-focusVisible, &:focus-visible": focusRingInset,
        "&.vsui-selected": { borderColor: COLOR.accent.primary, backgroundColor: COLOR.interactive.itemSelected },
        "&.vsui-disabled": { opacity: DISABLED_OPACITY },
        "& .vsui-option-icon": { color: COLOR.text.secondary, display: "inline-flex", marginTop: 2 },
        "&.vsui-selected .vsui-option-icon": { color: COLOR.accent.primary },
    },
} as const;
