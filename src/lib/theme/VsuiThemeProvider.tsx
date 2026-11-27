import { GlobalStyles } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import * as React from "react";
 

import { globalClassRules } from "../components/themeOverrides";
import { createVsuiTheme } from "./createVsuiTheme";
import { useIsDarkTheme } from "./useIsDarkTheme";

/** Wrap each widget's view in this. Follows the shell's light / dark mode. */
export function VsuiThemeProvider({ children }: { children: React.ReactNode }): React.ReactElement {
    const isDark = useIsDarkTheme();
    const theme = React.useMemo(() => createVsuiTheme(isDark), [isDark]);
    return (
        <ThemeProvider theme={theme}>
            <GlobalStyles styles={globalClassRules} />
            {children}
        </ThemeProvider>
    );
}

export default VsuiThemeProvider;
