import { focusRing } from "../../theme/states";
import { COLOR, RADIUS_ROLE, SPACE_PX } from "../../tokens";

const hoverBg = `color-mix(in srgb, ${COLOR.text.primary} 4%, ${COLOR.surface.primary})`;
const toneText = {
    "&.vsui-tone-info": { color: COLOR.status.info.text },
    "&.vsui-tone-success": { color: COLOR.status.success.text },
    "&.vsui-tone-warning": { color: COLOR.status.warning.text },
    "&.vsui-tone-error": { color: COLOR.status.error.text },
    "&.vsui-tone-neutral": { color: COLOR.text.secondary },
};

export const cardClassRules = {
    ".vsui-item-card": {
        border: `1px solid ${COLOR.border.primary}`,
        borderRadius: RADIUS_ROLE.surface,
        backgroundColor: COLOR.surface.primary,
        color: COLOR.text.primary,
        overflow: "hidden",
        transition: "border-color 120ms, background-color 120ms",
        "&.vsui-clickable:hover, &.vsui-force-hover": { backgroundColor: hoverBg, borderColor: COLOR.text.secondary },
        "&.vsui-selected": { borderColor: COLOR.accent.primary, boxShadow: `inset 3px 0 0 ${COLOR.emphasizedButton.bg}` },
        "&.vsui-disabled": { opacity: 0.55 },
        "& .vsui-card-hit": { flex: 1, minWidth: 0, display: "flex", justifyContent: "flex-start", textAlign: "left", color: "inherit", font: "inherit" },
        "& .vsui-card-hit.Mui-focusVisible, &.vsui-force-focus .vsui-card-hit": { ...focusRing, outlineOffset: -2, borderRadius: RADIUS_ROLE.surface },
        "& .vsui-card-title": { fontWeight: 500 },
        "& .vsui-card-code": { fontWeight: 700 },
        "& .vsui-card-subtitle": { color: COLOR.text.primary },
        "& .vsui-card-meta, & .vsui-card-indicator, & .vsui-card-chevron": { color: COLOR.text.secondary },
        "& .vsui-card-chevron": { display: "inline-flex", transition: "transform 120ms" },
        "& .vsui-card-chevron.vsui-open": { transform: "rotate(180deg)" },
        "& .vsui-card-status": { display: "inline-flex", alignItems: "center", gap: SPACE_PX.xs, fontSize: 12, fontWeight: 600, ...toneText },
        "& .vsui-card-body": { borderTop: `1px solid ${COLOR.border.secondary}`, padding: SPACE_PX.md },
    },
    ".vsui-swatch-dot": {
        flex: "none",
        width: 12,
        height: 12,
        marginTop: 4,
        borderRadius: RADIUS_ROLE.badge,
        backgroundColor: "var(--vsui-swatch)",
        border: `1px solid ${COLOR.border.primary}`,
    },
    ".vsui-mark": { backgroundColor: COLOR.emphasizedButton.bg, color: COLOR.emphasizedButton.fg, borderRadius: 2, padding: "0 1px" },
    ".vsui-stat-grid": { display: "grid", gap: SPACE_PX.sm, gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))" },
    ".vsui-stat-card": {
        height: 72,
        boxSizing: "border-box",
        minWidth: 0,
        border: `1px solid ${COLOR.border.primary}`,
        borderRadius: RADIUS_ROLE.surface,
        backgroundColor: COLOR.surface.primary,
        "& .vsui-stat-label, & .vsui-stat-detail": { color: COLOR.text.secondary },
        "& .vsui-stat-value": { fontWeight: 700, lineHeight: 1.1 },
        "&.vsui-tone-info .vsui-stat-value": { color: COLOR.status.info.text },
        "&.vsui-tone-success .vsui-stat-value": { color: COLOR.status.success.text },
        "&.vsui-tone-warning .vsui-stat-value": { color: COLOR.status.warning.text },
        "&.vsui-tone-error .vsui-stat-value": { color: COLOR.status.error.text },
    },
} as const;
