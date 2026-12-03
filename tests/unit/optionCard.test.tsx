import { describe, expect, it } from "vitest";

import { cardClassRules } from "../../src/lib/components/cards/cards.theme";

describe("OptionCard theme", () => {
    // Regression: OptionCard's root is a ButtonBase, whose reset (border 0, radius 0, transparent) is inserted after
    // global rules with the same specificity. An unqualified ".vsui-option-card" rule lost and cards had no border.
    // (jsdom cannot compute the var()-based border shorthand, so this guards the selector; checked in Chromium.)
    it("qualifies the card rule with the ButtonBase class so it beats the reset", () => {
        expect(Object.keys(cardClassRules)).toContain(".MuiButtonBase-root.vsui-option-card");
        expect(Object.keys(cardClassRules)).not.toContain(".vsui-option-card");
    });
});
