import { COLOR, FONT_WEIGHT, RADIUS_ROLE } from "../../tokens";

const onBrandHover = `color-mix(in srgb, ${COLOR.brand.bannerText} 12%, transparent)`;

export const headerClassRules = {
    ".vsui-banner": {
        height: 48,
        minHeight: 48,
        flexShrink: 0,
        boxSizing: "border-box",
        userSelect: "none",
        borderRadius: RADIUS_ROLE.surface,
        backgroundColor: COLOR.brand.banner,
        color: COLOR.brand.bannerText,
        "&.vsui-banner-tall": { height: 56, minHeight: 56 },
        "& .vsui-banner-title": { fontWeight: FONT_WEIGHT.semibold, lineHeight: 1.2 },
        "&.vsui-banner-xtall": { height: 68, minHeight: 68 },
        "& .vsui-banner-subtitle": { opacity: 0.8 },
        "& .vsui-banner-overline": { opacity: 0.8, lineHeight: 1.2, fontVariantNumeric: "tabular-nums" },
        "& .vsui-icon-btn.vsui-on-brand, & .vsui-on-brand-group .vsui-icon-btn": {
            color: COLOR.brand.bannerText,
            "&:hover, &.vsui-force-hover": { backgroundColor: onBrandHover },
        },
        "& .vsui-panel-icon.MuiPaper-root": { backgroundColor: "transparent", color: COLOR.brand.bannerText, "& img": { width: "100%", height: "100%" } },
    },
    ".vsui-panel-icon.MuiPaper-root": {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
        borderRadius: RADIUS_ROLE.control,
        backgroundColor: COLOR.surface.secondary,
        color: COLOR.text.primary,
        overflow: "hidden",
        "&.vsui-panel-icon-md": { width: 36, height: 36 },
        "&.vsui-panel-icon-sm": { width: 28, height: 28 },
        "&.vsui-panel-icon-strong": { backgroundColor: COLOR.text.primary, color: COLOR.surface.primary },
        "& img": { width: "70%", height: "70%", objectFit: "contain" },
    },
} as const;
