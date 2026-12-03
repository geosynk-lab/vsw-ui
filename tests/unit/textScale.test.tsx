import { Typography } from "@mui/material";
import { describe, expect, it } from "vitest";

import { renderUi } from "./render";
import { FONT_SIZE, FONT_SIZE_PX, VsuiThemeProvider, createVsuiTheme, fontSizePx, textScaleRules } from "../../src/lib";

describe("text scale", () => {
    it("every size reads its CSS variable and falls back to the default px size", () => {
        expect(FONT_SIZE.body2).toBe("var(--vsui-fs-body2, 13px)");
        expect(FONT_SIZE.micro).toBe("var(--vsui-fs-micro, 11px)");
        for (const step of Object.keys(FONT_SIZE_PX) as (keyof typeof FONT_SIZE_PX)[]) expect(FONT_SIZE[step]).toContain(`${FONT_SIZE_PX[step]}px`);
    });

    it("default sets nothing; compact sets every variable one step down and never below 11px", () => {
        expect(textScaleRules("default")).toEqual({});
        const vars = (textScaleRules("compact") as { ":root": Record<string, string> })[":root"];
        expect(vars["--vsui-fs-body2"]).toBe("12px");
        expect(vars["--vsui-fs-h5"]).toBe("18px");
        for (const step of Object.keys(FONT_SIZE_PX) as (keyof typeof FONT_SIZE_PX)[]) {
            expect(fontSizePx(step, "compact")).toBeLessThanOrEqual(FONT_SIZE_PX[step]);
            expect(fontSizePx(step, "compact")).toBeGreaterThanOrEqual(11);
        }
    });

    it("the provider writes the compact variables on :root", () => {
        renderUi(
            <VsuiThemeProvider textScale="compact">
                <Typography variant="body2">Text</Typography>
            </VsuiThemeProvider>
        );
        const css = [...document.querySelectorAll("style")].map(s => s.textContent).join("");
        expect(css).toContain("--vsui-fs-body2:12px");
    });

    it("h1–h4 are off the scale: they draw at the panel-title size, not MUI's display sizes", () => {
        const theme = createVsuiTheme(false, 10);
        for (const v of ["h1", "h2", "h3", "h4"] as const) expect(theme.typography[v].fontSize).toBe(FONT_SIZE.h5);
    });
});
