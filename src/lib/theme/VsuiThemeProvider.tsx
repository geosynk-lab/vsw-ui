import { GlobalStyles } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import * as React from "react";
 

import { createVsuiTheme } from "./createVsuiTheme";
import { densityRules, type Density } from "./density";
import { textScaleRules, type TextScale } from "./textScale";
import { useIsDarkTheme } from "./useIsDarkTheme";
import { globalClassRules } from "../components/themeOverrides";

export interface VsuiThemeProviderProps {
    children: React.ReactNode;
    /** Optional explicit theme mode override; omit to follow the VertiGIS host shell. */
    mode?: "light" | "dark";
    /**
     * Control size. `"auto"` (default) uses touch sizes (44px targets) on a coarse pointer such as a tablet,
     * desktop sizes otherwise. `"compact"` never enlarges; `"touch"` always does. App-wide: use one value per app.
     */
    density?: Density;
    /**
     * Text size. `"default"`, or `"compact"` for one step smaller in dense panels. App-wide: use one value per
     * app, and never step Typography variants down by hand.
     */
    textScale?: TextScale;
}

/** Dark-mode fallback tokens when the VertiGIS host omits secondary or alert text variables. */
const DARK_FALLBACK_VARS = {
    ":root, .vsw-app": {
        "--vsui-fg-2": "#a8b0bc",
        "--vsui-fg-dis": "#7c8492",
        "--vsui-status-error": "#ff7b7b",
        "--vsui-status-warning": "#ffb74d",
        "--vsui-status-success": "#6ee09c",
        "--vsui-status-info": "#c2c8d2",
    },
} as const;

/** Wrap each widget's view in this. Follows the shell's light / dark mode. */
export function VsuiThemeProvider({ children, mode, density = "auto", textScale = "default" }: VsuiThemeProviderProps): React.ReactElement {
    const detectedDark = useIsDarkTheme();
    const isDark = mode ? mode === "dark" : detectedDark;
    const theme = React.useMemo(() => createVsuiTheme(isDark), [isDark]);
    const densityStyles = React.useMemo(() => densityRules(density), [density]);
    const textStyles = React.useMemo(() => textScaleRules(textScale), [textScale]);
    return (
        <ThemeProvider theme={theme}>
            <GlobalStyles styles={globalClassRules} />
            {isDark && <GlobalStyles styles={DARK_FALLBACK_VARS} />}
            {density !== "compact" && <GlobalStyles styles={densityStyles} />}
            {textScale !== "default" && <GlobalStyles styles={textStyles} />}
            {children}
        </ThemeProvider>
    );
}

export default VsuiThemeProvider;
