import { GlobalStyles } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import * as React from "react";
 

import { createVsuiTheme } from "./createVsuiTheme";
import { useIsDarkTheme } from "./useIsDarkTheme";
import { globalClassRules } from "../components/themeOverrides";

export interface VsuiThemeProviderProps {
    children: React.ReactNode;
    /** Optional explicit theme mode override; omit to follow the VertiGIS host shell. */
    mode?: "light" | "dark";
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
export function VsuiThemeProvider({ children, mode }: VsuiThemeProviderProps): React.ReactElement {
    const detectedDark = useIsDarkTheme();
    const isDark = mode ? mode === "dark" : detectedDark;
    const theme = React.useMemo(() => createVsuiTheme(isDark), [isDark]);
    return (
        <ThemeProvider theme={theme}>
            <GlobalStyles styles={globalClassRules} />
            {isDark && <GlobalStyles styles={DARK_FALLBACK_VARS} />}
            {children}
        </ThemeProvider>
    );
}

export default VsuiThemeProvider;
