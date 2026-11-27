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

/** Wrap each widget's view in this. Follows the shell's light / dark mode. */
export function VsuiThemeProvider({ children, mode }: VsuiThemeProviderProps): React.ReactElement {
    const detectedDark = useIsDarkTheme();
    const isDark = mode ? mode === "dark" : detectedDark;
    const theme = React.useMemo(() => createVsuiTheme(isDark), [isDark]);
    return (
        <ThemeProvider theme={theme}>
            <GlobalStyles styles={globalClassRules} />
            {children}
        </ThemeProvider>
    );
}

export default VsuiThemeProvider;
