import { render, type RenderResult } from "@testing-library/react";
import axe from "axe-core";
import type * as React from "react";
import { expect } from "vitest";

import { VsuiThemeProvider } from "../../src/lib";

/** Renders inside the vsw-ui theme, as an app would. */
export function renderUi(ui: React.ReactElement): RenderResult {
    return render(<VsuiThemeProvider density="compact">{ui}</VsuiThemeProvider>);
}

/**
 * Fails with the rule ids and the offending markup when axe finds a violation. Colour contrast needs real layout
 * and host colours, so it is checked in the showcase instead; "region" only applies to whole pages.
 */
export async function expectNoAxeViolations(container: Element = document.body): Promise<void> {
    const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } });
    expect(result.violations.map(v => `${v.id}: ${v.help} → ${v.nodes.map(n => n.html).join(" | ")}`)).toEqual([]);
}
