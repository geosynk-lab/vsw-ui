import { dataFillRules } from "../../theme/dataFillRules";
import { CONTROL_HOVER, DISABLED_OPACITY, FOCUS, HOVER, focusRing } from "../../theme/states";
import { COLOR, FONT_SIZE, FONT_WEIGHT, RADIUS_ROLE, SPACE_PX, inlineTarget } from "../../tokens";

const tint = (c: string, pct: number): string => `color-mix(in srgb, ${c} ${pct}%, ${COLOR.surface.primary})`;

/** Tone colours for StatusBadge: a pale tint of the status colour with the status colour as text. */
const tone = (c: { text: string; subtle: string }) => ({ backgroundColor: c.subtle, color: c.text, borderColor: tint(c.text, 35) });

export const tagThemeOverrides = {
    MuiChip: {
        defaultProps: { size: "small" },
        styleOverrides: {
            root: {
                height: 24,
                // Clickable and removable chips are targets: at least 32px tall on touch.
                "&.MuiChip-clickable, &.MuiChip-deletable": { height: inlineTarget(24) },
                borderRadius: RADIUS_ROLE.chip,
                fontSize: FONT_SIZE.caption,
                fontWeight: FONT_WEIGHT.medium,
                color: COLOR.text.primary,
                backgroundColor: COLOR.surface.secondary,
                border: `1px solid ${COLOR.border.primary}`,
                "& .MuiChip-label": { paddingLeft: SPACE_PX.sm, paddingRight: SPACE_PX.sm },
                "& .MuiChip-icon": { marginLeft: SPACE_PX.xs, marginRight: `-${SPACE_PX.xs}`, color: "inherit" },
                "& .MuiChip-deleteIcon": { fontSize: 16, marginRight: SPACE_PX.xs, color: COLOR.text.secondary, "&:hover": { color: COLOR.text.primary } },
                "&.MuiChip-clickable": {
                    [HOVER]: { backgroundColor: CONTROL_HOVER },
                    [FOCUS]: focusRing,
                },
                "&.vsui-chip-selected": {
                    backgroundColor: COLOR.emphasizedButton.bg,
                    color: COLOR.emphasizedButton.fg,
                    borderColor: COLOR.emphasizedButton.border,
                    "&.MuiChip-clickable:hover, &.MuiChip-clickable.vsui-force-hover": { backgroundColor: COLOR.emphasizedButton.bgHover },
                },
                "&.Mui-disabled": { opacity: DISABLED_OPACITY },
            },
        },
    },
    MuiBadge: {
        styleOverrides: {
            badge: {
                // Count badge (e.g. active filters on a button).
                minWidth: 16,
                height: 16,
                padding: "0 4px",
                borderRadius: RADIUS_ROLE.chip,
                fontSize: FONT_SIZE.caption,
                fontWeight: FONT_WEIGHT.bold,
                backgroundColor: COLOR.text.primary,
                color: COLOR.surface.primary,
            },
        },
    },
    // Links read as text with an accent underline: the host accent is tuned for fills and may not read as text.
    MuiLink: {
        defaultProps: { underline: "always" },
        styleOverrides: {
            root: {
                color: COLOR.text.primary,
                textDecorationColor: COLOR.accent.primary,
                textUnderlineOffset: "0.2em",
                borderRadius: RADIUS_ROLE.badge,
                [HOVER]: { textDecorationThickness: "2px" },
                [FOCUS]: focusRing,
            },
        },
    },
    MuiTooltip: {
        defaultProps: { placement: "top", arrow: true },
        styleOverrides: {
            tooltip: { fontSize: FONT_SIZE.caption, borderRadius: RADIUS_ROLE.badge, backgroundColor: COLOR.text.primary, color: COLOR.surface.primary },
            arrow: { color: COLOR.text.primary },
        },
    },
} as const;

/** StatusBadge rules (plain CSS class, not an MUI component). */
export const statusBadgeRules = {
    ".vsui-status-badge": {
        display: "inline-flex",
        alignItems: "center",
        gap: SPACE_PX.xs,
        height: 20,
        padding: `0 ${SPACE_PX.sm}`,
        borderRadius: RADIUS_ROLE.badge,
        border: "1px solid transparent",
        fontSize: FONT_SIZE.caption,
        fontWeight: FONT_WEIGHT.semibold,
        lineHeight: 1,
        whiteSpace: "nowrap",
        "&.vsui-size-sm": { height: 16, padding: `0 ${SPACE_PX.xs}`, fontSize: FONT_SIZE.micro, fontWeight: FONT_WEIGHT.medium },
        "&.vsui-tone-neutral": { backgroundColor: COLOR.surface.secondary, color: COLOR.text.secondary, borderColor: COLOR.border.primary },
        "&.vsui-tone-info": tone(COLOR.status.info),
        "&.vsui-tone-success": tone(COLOR.status.success),
        "&.vsui-tone-warning": tone(COLOR.status.warning),
        "&.vsui-tone-error": tone(COLOR.status.error),
        "&.vsui-solid.vsui-tone-info": { backgroundColor: COLOR.status.info.solid, color: COLOR.status.info.onSolid },
        "&.vsui-solid.vsui-tone-success": { backgroundColor: COLOR.status.success.solid, color: COLOR.status.success.onSolid },
        "&.vsui-solid.vsui-tone-warning": { backgroundColor: COLOR.status.warning.solid, color: COLOR.status.warning.onSolid },
        "&.vsui-solid.vsui-tone-error": { backgroundColor: COLOR.status.error.solid, color: COLOR.status.error.onSolid },
        "&.vsui-solid.vsui-tone-neutral": { backgroundColor: COLOR.text.secondary, color: COLOR.surface.primary },
        "& .vsui-status-dot": { width: 6, height: 6, borderRadius: "50%", backgroundColor: "currentColor" },
        // A theme colour from config: tinted fill and border, the dot in the colour, text stays readable in any theme.
        "&.vsui-theme-color": {
            backgroundColor: tint("var(--vsui-badge-color)", 14),
            borderColor: tint("var(--vsui-badge-color)", 45),
            color: COLOR.text.primary,
            "& .vsui-status-dot": { backgroundColor: "var(--vsui-badge-color)" },
            "&.vsui-solid": { backgroundColor: "var(--vsui-badge-color)", borderColor: "var(--vsui-badge-color)", color: `var(--vsui-badge-on, ${COLOR.surface.primary})` },
            // A data colour with a fill (StatusBadge `fill`): the same look as a ChainageTrack segment.
            ...dataFillRules("var(--vsui-badge-color)", `var(--vsui-badge-on, ${COLOR.surface.primary})`),
        },
    },
} as const;
