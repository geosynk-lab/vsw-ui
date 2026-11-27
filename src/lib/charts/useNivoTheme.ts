import type { PartialTheme } from "@nivo/theming";
import * as React from "react";

import { useIsDarkTheme } from "../theme";
import { COLOR, FONT_FAMILY, RADIUS_ROLE, SHADOW } from "../tokens";

/** The one Nivo theme: host text colours, 11–12px text, recessive dashed grid, vsw-ui tooltip. Pass to `theme`. */
export function useNivoTheme(): PartialTheme {
    const isDark = useIsDarkTheme();
    return React.useMemo<PartialTheme>(
        () => ({
            background: "transparent",
            text: { fontFamily: FONT_FAMILY, fontSize: 11, fill: COLOR.text.secondary, outlineWidth: 0, outlineColor: "transparent" },
            axis: {
                domain: { line: { stroke: COLOR.border.primary, strokeWidth: 1 } },
                legend: { text: { fill: COLOR.text.secondary, fontSize: 12, fontWeight: 600 } },
                ticks: { line: { stroke: COLOR.border.primary, strokeWidth: 1 }, text: { fill: COLOR.text.secondary, fontSize: 11 } },
            },
            grid: { line: { stroke: COLOR.border.secondary, strokeWidth: 1, strokeDasharray: "2 2" } },
            legends: { text: { fill: COLOR.text.secondary, fontSize: 11 } },
            labels: { text: { fill: COLOR.text.primary, fontSize: 11, fontWeight: 600 } },
            crosshair: { line: { stroke: COLOR.text.secondary, strokeWidth: 1, strokeOpacity: 0.6, strokeDasharray: "4 4" } },
            tooltip: {
                container: {
                    background: COLOR.surface.primary,
                    color: COLOR.text.primary,
                    fontSize: 12,
                    borderRadius: RADIUS_ROLE.surface,
                    boxShadow: SHADOW.overlay,
                    border: `1px solid ${COLOR.border.primary}`,
                    padding: "6px 10px",
                },
            },
        }),
        // The tokens are CSS variables, so the theme follows the host; isDark re-renders charts on a switch.
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [isDark]
    );
}
