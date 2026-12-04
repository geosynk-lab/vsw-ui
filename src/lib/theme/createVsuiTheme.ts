import { createTheme, type Theme } from "@mui/material/styles";

import { componentThemeOverrides } from "../components/themeOverrides";
import { COLOR, FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT, RADIUS_ROLE, SHADOW } from "../tokens";

// `<Typography variant="micro">`: 11px dense metadata and chart-side labels.
// `<Typography variant="captionStrong">`: caption size, semibold (a label in a dense row, a figure beside a caption).
// h1–h4 are not on the vsw-ui type scale: they fail typecheck, so no app picks a size the others do not have.
declare module "@mui/material/styles" {
    interface TypographyVariants {
        micro: React.CSSProperties;
        captionStrong: React.CSSProperties;
    }
    interface TypographyVariantsOptions {
        micro?: React.CSSProperties;
        captionStrong?: React.CSSProperties;
    }
}
declare module "@mui/material/Typography" {
    interface TypographyPropsVariantOverrides {
        micro: true;
        captionStrong: true;
        h1: false;
        h2: false;
        h3: false;
        h4: false;
    }
}

const offScale = { fontSize: FONT_SIZE.h5, fontWeight: FONT_WEIGHT.semibold, lineHeight: LINE_HEIGHT.tight, letterSpacing: "normal" } as const;

/**
 * The one MUI theme for every app. Cosmetics live here; components keep `sx` to layout and spacing.
 * Component-specific overrides are added next to each component as it is built (step 4).
 */
export function createVsuiTheme(isDark: boolean, htmlFontSize = rootFontSize()): Theme {
    return createTheme({
        palette: {
            mode: isDark ? "dark" : "light",
            text: isDark
                ? { primary: "#f0f2f5", secondary: "#a8b0bc", disabled: "#7c8492" }
                : { primary: "#212121", secondary: "#595959", disabled: "#8c8c8c" },
        },
        spacing: 8,
        shape: { borderRadius: 4 },
        typography: {
            // MUI converts its built-in px sizes to rem with this; the host root is 10px, not 16px.
            htmlFontSize,
            // The host shell owns the font; this is the one allowed font declaration (AGENTS.md).
            fontFamily: "inherit",
            // Off the scale (see above). Untyped code that still asks for one gets the panel title, not MUI's 96px.
            h1: offScale,
            h2: offScale,
            h3: offScale,
            h4: offScale,
            h5: { fontSize: FONT_SIZE.h5, fontWeight: FONT_WEIGHT.semibold, lineHeight: LINE_HEIGHT.tight },
            h6: { fontSize: FONT_SIZE.h6, fontWeight: FONT_WEIGHT.semibold, lineHeight: LINE_HEIGHT.tight },
            subtitle1: { fontSize: FONT_SIZE.subtitle1, fontWeight: FONT_WEIGHT.semibold, lineHeight: LINE_HEIGHT.tight },
            subtitle2: { fontSize: FONT_SIZE.subtitle2, fontWeight: FONT_WEIGHT.semibold, lineHeight: LINE_HEIGHT.tight },
            body1: { fontSize: FONT_SIZE.body1, lineHeight: LINE_HEIGHT.normal },
            body2: { fontSize: FONT_SIZE.body2, lineHeight: LINE_HEIGHT.normal },
            caption: { fontSize: FONT_SIZE.caption, lineHeight: LINE_HEIGHT.normal },
            overline: { fontSize: FONT_SIZE.overline, fontWeight: FONT_WEIGHT.semibold, lineHeight: LINE_HEIGHT.tight, letterSpacing: "0.06em" },
            // Same size as chart axis text (useNivoTheme), so labels beside a chart match its ticks.
            micro: { fontSize: FONT_SIZE.micro, lineHeight: LINE_HEIGHT.normal },
            // On the scale: the caption size with weight, not a new size.
            captionStrong: { fontSize: FONT_SIZE.caption, fontWeight: FONT_WEIGHT.semibold, lineHeight: LINE_HEIGHT.normal },
            button: { fontSize: FONT_SIZE.button, fontWeight: FONT_WEIGHT.semibold, textTransform: "none" },
        },
        components: {
            MuiTypography: {
                // Subtitles are not headings; a real heading sets `component`.
                defaultProps: { variantMapping: { subtitle1: "div", subtitle2: "div", micro: "span", captionStrong: "span" } },
                styleOverrides: {
                    root: { color: "inherit" },
                },
                variants: [
                    { props: { color: "text.secondary" }, style: { color: COLOR.text.secondary } },
                    { props: { color: "text.disabled" }, style: { color: COLOR.text.disabled } },
                ],
            },
            // Portals mount inside the host shell so they get its variables and stacking (AGENTS.md).
            MuiPopover: { defaultProps: { container: hostContainer } },
            MuiPopper: { defaultProps: { container: hostContainer } },
            MuiDialog: { defaultProps: { container: hostContainer } },
            MuiPaper: {
                styleOverrides: {
                    root: {
                        backgroundImage: "none",
                        backgroundColor: COLOR.surface.primary,
                        color: COLOR.text.primary,
                        ".vsui-banner &.vsui-panel-icon": {
                            backgroundColor: "transparent",
                            borderRadius: 0,
                            color: COLOR.brand.bannerText,
                        },
                    },
                    rounded: { borderRadius: RADIUS_ROLE.surface },
                    outlined: { borderColor: COLOR.border.primary },
                    // Two host shadows instead of MUI's 24 steps: 1–2 sit on the panel (raised), 3+ float over the map (overlay).
                    elevation0: { boxShadow: "none" },
                    ...Object.fromEntries(Array.from({ length: 24 }, (_, i) => [`elevation${i + 1}`, { boxShadow: i < 2 ? SHADOW.raised : SHADOW.overlay }])),
                },
            },
            MuiCard: {
                defaultProps: { variant: "outlined" },
                styleOverrides: { root: { borderRadius: RADIUS_ROLE.surface, boxShadow: "none" } },
            },
            MuiDivider: {
                styleOverrides: { root: { borderColor: COLOR.border.separator } },
            },
            MuiInputBase: {
                styleOverrides: {
                    input: { colorScheme: isDark ? "dark" : "light" },
                },
            },
            ...componentThemeOverrides,
        },
    });
}

/** The VertiGIS shell element, so popovers / menus / dialogs render inside it; document body outside the host. */
export function hostContainer(): HTMLElement | null {
    if (typeof document === "undefined") return null;
    return document.querySelector<HTMLElement>(".vsw-app") ?? document.body;
}

/** The document's root font size in px (10 in the VertiGIS host), or 16 outside a browser. */
export function rootFontSize(): number {
    if (typeof document === "undefined") return 16;
    const px = parseFloat(window.getComputedStyle(document.documentElement).fontSize);
    return Number.isFinite(px) && px > 0 ? px : 16;
}

export default createVsuiTheme;
