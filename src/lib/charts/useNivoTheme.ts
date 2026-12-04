import type { PartialTheme } from "@nivo/theming";
import * as React from "react";

import { useIsDarkTheme } from "../theme";
import { COLOR, FONT_SIZE_PX } from "../tokens";
import { chartTooltipSurface } from "./charts.theme";

/** Chart text in px, from the same tokens as `Typography` `micro` / `caption`, so labels beside a chart match it. */
const TEXT_PX = FONT_SIZE_PX.micro;
const CAPTION_PX = FONT_SIZE_PX.caption;

/** The one Nivo theme: host text colours, 11–12px text, recessive dashed grid, vsw-ui tooltip. Pass to `theme`. */
export function useNivoTheme(): PartialTheme {
    const isDark = useIsDarkTheme();
    return React.useMemo<PartialTheme>(
        () => ({
            background: "transparent",
            text: { fontFamily: "inherit", fontSize: TEXT_PX, fill: COLOR.text.secondary, outlineWidth: 0, outlineColor: "transparent" },
            axis: {
                domain: { line: { stroke: COLOR.border.primary, strokeWidth: 1 } },
                legend: { text: { fill: COLOR.text.secondary, fontSize: CAPTION_PX, fontWeight: 600 } },
                ticks: { line: { stroke: COLOR.border.primary, strokeWidth: 1 }, text: { fill: COLOR.text.secondary, fontSize: TEXT_PX } },
            },
            grid: { line: { stroke: COLOR.border.secondary, strokeWidth: 1, strokeDasharray: "2 2" } },
            legends: { text: { fill: COLOR.text.secondary, fontSize: TEXT_PX } },
            labels: { text: { fill: COLOR.text.primary, fontSize: TEXT_PX, fontWeight: 600 } },
            crosshair: { line: { stroke: COLOR.text.secondary, strokeWidth: 1, strokeOpacity: 0.6, strokeDasharray: "4 4" } },
            tooltip: { container: { ...chartTooltipSurface } },
        }),
        // The tokens are CSS variables, so the theme follows the host; isDark re-renders charts on a switch.
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [isDark]
    );
}
