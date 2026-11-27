import { COLOR, FONT_SIZE, FONT_WEIGHT, RADIUS_ROLE, SPACE_PX } from "../../tokens";

const alertTone = (c: { subtle: string; text: string; border: string }) => ({
    backgroundColor: c.subtle,
    borderColor: `color-mix(in srgb, ${c.text} 35%, transparent)`,
    "& .MuiAlert-icon": { color: c.text },
});

export const feedbackThemeOverrides = {
    MuiAlert: {
        defaultProps: { variant: "outlined" },
        styleOverrides: {
            root: {
                borderRadius: RADIUS_ROLE.surface,
                padding: `${SPACE_PX.xs} ${SPACE_PX.md}`,
                fontSize: FONT_SIZE.body2,
                color: COLOR.text.primary,
                alignItems: "flex-start",
                "&.vsui-tone-info": alertTone(COLOR.status.info),
                "&.vsui-tone-success": alertTone(COLOR.status.success),
                "&.vsui-tone-warning": alertTone(COLOR.status.warning),
                "&.vsui-tone-error": alertTone(COLOR.status.error),
            },
            icon: { marginRight: SPACE_PX.sm, padding: `${SPACE_PX.sm} 0`, opacity: 1 },
            message: { padding: `${SPACE_PX.sm} 0` },
            action: { paddingTop: SPACE_PX.xs, marginRight: 0, alignItems: "center", gap: SPACE_PX.xs },
        },
    },
    MuiAlertTitle: {
        styleOverrides: { root: { fontSize: FONT_SIZE.body2, fontWeight: FONT_WEIGHT.semibold, marginBottom: 2, marginTop: 0 } },
    },
    MuiCircularProgress: {
        defaultProps: { color: "inherit", size: 20 },
    },
    MuiLinearProgress: {
        styleOverrides: {
            root: { height: 4, borderRadius: RADIUS_ROLE.chip, backgroundColor: COLOR.border.secondary },
            bar: { backgroundColor: COLOR.accent.primary },
        },
    },
    MuiSkeleton: {
        styleOverrides: { root: { backgroundColor: `color-mix(in srgb, ${COLOR.text.primary} 10%, transparent)` } },
    },
} as const;

export const stateViewRules = {
    ".vsui-state-view": { color: COLOR.text.primary, textAlign: "center" },
    ".vsui-state-view .vsui-state-icon": { color: COLOR.text.secondary },
    ".vsui-state-view.vsui-tone-error .vsui-state-icon": { color: COLOR.status.error.text },
    ".vsui-state-view .vsui-state-description": { color: COLOR.text.secondary },
} as const;
