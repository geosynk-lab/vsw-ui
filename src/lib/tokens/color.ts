/**
 * Colour tokens. Each one reads a VertiGIS host CSS variable and falls back to a light-theme value,
 * so it follows the app's branding and light / dark theme. Ported from pim (generic tokens only).
 */
/** The host's alert colour set for one status (Red, Amber, Green, Gray). */
function status(host: string, base: string) {
    const solid = `var(--alert${host}Background, ${base})`;
    const onSolid = `var(--alert${host}Foreground, #ffffff)`;
    return {
        solid,
        onSolid,
        solidHover: `var(--alert${host}BackgroundHover, color-mix(in srgb, #000000 18%, ${solid}))`,
        onSolidHover: `var(--alert${host}ForegroundHover, ${onSolid})`,
        border: `var(--alert${host}Border, ${base})`,
        text: `var(--alert${host}BorderHover, ${base})`,
        subtle: `color-mix(in srgb, ${solid} 12%, var(--primaryBackground, #ffffff))`,
    };
}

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
    input: {
        bg: "var(--primaryBackground, #ffffff)",
        fg: "var(--primaryForeground, #212121)",
        border: "var(--inputBorder, #575757)",
        borderDisabled: "var(--inputBorderDisabled, #a1a1a1)",
        placeholder: "var(--secondaryForeground, #666666)",
    },
    interactive: {
        itemHover: "var(--itemHoverBackground, rgba(0, 0, 0, 0.04))",
        itemSelected: "var(--itemSelectedBackground, rgba(0, 122, 194, 0.12))",
    },
    /** Secondary button (outlined) — the default button. */
    button: {
        bg: "var(--buttonBackground, #ffffff)",
        bgHover: "var(--buttonBackgroundHover, #ffc709)",
        bgDisabled: "var(--buttonBackgroundDisabled, #ffffff)",
        border: "var(--buttonBorder, #000000)",
        borderHover: "var(--buttonBorderHover, #000000)",
        borderDisabled: "var(--buttonBorderDisabled, #404040)",
        fg: "var(--buttonForeground, #000000)",
        fgHover: "var(--buttonForegroundHover, #000000)",
        fgDisabled: "var(--buttonForegroundDisabled, #404040)",
    },
    /** Primary button (filled). */
    emphasizedButton: {
        bg: "var(--emphasizedButtonBackground, #ffc709)",
        bgHover: "var(--emphasizedButtonBackgroundHover, #ff721b)",
        bgDisabled: "var(--emphasizedButtonBackgroundDisabled, #808080)",
        border: "var(--emphasizedButtonBorder, #000000)",
        borderHover: "var(--emphasizedButtonBorderHover, #000000)",
        borderDisabled: "var(--emphasizedButtonBorderDisabled, #404040)",
        fg: "var(--emphasizedButtonForeground, #000000)",
        fgHover: "var(--emphasizedButtonForegroundHover, #000000)",
        fgDisabled: "var(--emphasizedButtonForegroundDisabled, #404040)",
    },
    /**
     * Status colours. In the host, --alert*Background is the STRONG colour and --alert*Foreground the text on it
     * (white). `solid` / `onSolid` are that pair; `text` is the status colour for text on the panel;
     * `subtle` is a pale tint for message backgrounds. (pim treated --alert*Background as a pale tint — wrong polarity.)
     */
    status: {
        error: status("Red", "#b22222"),
        warning: status("Amber", "#9e4300"),
        success: status("Green", "#006e36"),
        info: status("Gray", "#2c2c2c"),
    },
} as const;

export type StatusTone = keyof typeof COLOR.status;
