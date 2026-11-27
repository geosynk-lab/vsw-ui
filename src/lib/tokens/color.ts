/**
 * Colour tokens. Each one reads a VertiGIS host CSS variable and falls back to a light-theme value,
 * so it follows the app's branding and light / dark theme. Ported from pim (generic tokens only).
 */
export const COLOR = {
    surface: {
        primary: "var(--primaryBackground, #ffffff)",
        secondary: "var(--secondaryBackground, #f5f5f5)",
        disabled: "var(--primaryBackgroundDisabled, #f5f5f5)",
        overlay: "var(--overlayBackground, rgba(0, 0, 0, 0.5))",
    },
    text: {
        primary: "var(--primaryForeground, #212121)",
        secondary: "var(--secondaryForeground, #666666)",
        disabled: "var(--disabledForeground, #9e9e9e)",
        inverse: "var(--primaryBackground, #ffffff)",
    },
    border: {
        primary: "var(--primaryBorder, #e0e0e0)",
        secondary: "var(--secondaryBorder, #eeeeee)",
        separator: "color-mix(in srgb, var(--primaryForeground, #212121) 18%, transparent)",
        focus: "var(--focusBorder, var(--primaryAccent, #007ac2))",
    },
    accent: {
        primary: "var(--primaryAccent, #007ac2)",
        hover: "var(--primaryAccentHover, #005a91)",
        /** Selected surface; the fallback tints the accent on the panel so it darkens with the theme. */
        light: "var(--primaryAccentLight, color-mix(in srgb, var(--primaryAccent, #007ac2) 16%, var(--primaryBackground, #ffffff)))",
        contrastText: "var(--primaryBackground, #ffffff)",
    },
    brand: {
        banner: "var(--etsaBrandBackground, #ffc709)",
        bannerText: "var(--etsaBrandForeground, #000000)",
    },
    interactive: {
        itemHover: "var(--itemHoverBackground, rgba(0, 0, 0, 0.04))",
        itemSelected: "var(--itemSelectedBackground, rgba(0, 122, 194, 0.12))",
    },
    /** Secondary button (outlined). */
    button: {
        bg: "var(--buttonBackground, #ffffff)",
        bgHover: "var(--buttonBackgroundHover, #ffc709)",
        border: "var(--buttonBorder, #000000)",
        fg: "var(--buttonForeground, #000000)",
        fgHover: "var(--buttonForegroundHover, #000000)",
    },
    /** Primary button (filled). */
    emphasizedButton: {
        bg: "var(--emphasizedButtonBackground, #ffc709)",
        bgHover: "var(--emphasizedButtonBackgroundHover, #ff721b)",
        border: "var(--emphasizedButtonBorder, #000000)",
        fg: "var(--emphasizedButtonForeground, #000000)",
        fgHover: "var(--emphasizedButtonForegroundHover, #000000)",
    },
    status: {
        error: { bg: "var(--alertRedBackground, #fdecea)", fg: "var(--alertRedForeground, #c62828)", border: "var(--alertRedBorder, #f5c2c7)" },
        success: { bg: "var(--alertGreenBackground, #edf7ed)", fg: "var(--alertGreenForeground, #2e7d32)", border: "var(--alertGreenBorder, #c3e6cb)" },
        warning: { bg: "var(--alertAmberBackground, #fff4e5)", fg: "var(--alertAmberForeground, #b24100)", border: "var(--alertAmberBorder, #ffeeba)" },
        info: { bg: "var(--alertGrayBackground, #e8f4fd)", fg: "var(--alertGrayForeground, #01579b)", border: "var(--alertGrayBorder, #bee5eb)" },
    },
} as const;

export type StatusTone = keyof typeof COLOR.status;
