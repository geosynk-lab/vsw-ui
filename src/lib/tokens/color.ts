/**
 * Colour tokens. Each one reads a VertiGIS host CSS variable and falls back to a light-theme value,
 * so it follows the app's branding and light / dark theme. Ported from pim (generic tokens only).
 */
/**
 * The host's alert colour set for one status (Red, Amber, Green, Gray).
 * `text` must read on the panel and on `subtle`. Host alert colours are tuned for fills, not text, so:
 * in dark, VsuiThemeProvider's `--vsui-status-*` wins over the host; then the colour is mixed 15% toward
 * the panel text colour, which darkens it in light and lightens it in dark (>= 4.5:1 on both).
 */
function status(host: string, base: string, darkKey: string) {
    const solid = `var(--alert${host}Background, ${base})`;
    const onSolid = `var(--alert${host}Foreground, #ffffff)`;
    const hue = `var(--vsui-status-${darkKey}, var(--alert${host}BorderHover, ${base}))`;
    const text = `color-mix(in srgb, ${hue} 85%, var(--primaryForeground, #212121))`;
    return {
        solid,
        onSolid,
        solidHover: `var(--alert${host}BackgroundHover, color-mix(in srgb, #000000 18%, ${solid}))`,
        onSolidHover: `var(--alert${host}ForegroundHover, ${onSolid})`,
        border: `var(--alert${host}Border, var(--vsui-status-${darkKey}, ${base}))`,
        text,
        subtle: `color-mix(in srgb, ${text} 14%, var(--primaryBackground, #ffffff))`,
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
        secondary: "var(--secondaryForeground, var(--vsui-fg-2, #595959))",
        disabled: "var(--disabledForeground, var(--vsui-fg-dis, #8c8c8c))",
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
        placeholder: "var(--secondaryForeground, var(--vsui-fg-2, #595959))",
    },
    interactive: {
        itemHover: "var(--itemHoverBackground, color-mix(in srgb, var(--primaryForeground, #212121) 6%, transparent))",
        itemSelected: "var(--itemSelectedBackground, rgba(0, 122, 194, 0.12))",
    },
    /**
     * Selected (on) toggles, tool buttons and rows. A pale tint with the normal text and an accent edge,
     * so "selected" never shares a fill with hover or the primary button.
     */
    selected: {
        bg: "var(--itemSelectedBackground, rgba(0, 122, 194, 0.12))",
        bgHover: "color-mix(in srgb, var(--itemSelectedBackground, rgba(0, 122, 194, 0.12)), var(--primaryForeground, #212121) 8%)",
        fg: "var(--primaryForeground, #212121)",
        border: "var(--primaryAccent, #007ac2)",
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
        error: status("Red", "#b22222", "error"),
        warning: status("Amber", "#9e4300", "warning"),
        success: status("Green", "#006e36", "success"),
        info: status("Gray", "#2c2c2c", "info"),
    },
} as const;

export type StatusTone = keyof typeof COLOR.status;
