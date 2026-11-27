import { Stack, Typography } from "@mui/material";
import * as React from "react";

import { SPACE, ToggleGroup } from "../../lib";
import type { ShowcaseTheme, UiShowcaseModel } from "../UiShowcaseModel";

const isTheme = (id: string): id is ShowcaseTheme => id === "light" || id === "dark";

/** Sticky bar at the top of the showcase: title and the viewer's light / dark switch. */
export function ShowcaseBar({ model }: { model: UiShowcaseModel }): React.ReactElement {
    const [theme, setTheme] = React.useState<ShowcaseTheme>("light");
    const [busy, setBusy] = React.useState(false);

    React.useEffect(() => {
        let alive = true;
        model
            .getTheme()
            .then(id => alive && isTheme(id) && setTheme(id))
            .catch((): void => undefined);
        const off = model.onThemeChanged(id => isTheme(id) && setTheme(id));
        return () => {
            alive = false;
            off();
        };
    }, [model]);

    const change = (id: ShowcaseTheme): void => {
        setTheme(id);
        setBusy(true);
        model
            .setTheme(id)
            .catch((): void => undefined)
            .finally(() => setBusy(false));
    };

    return (
        <Stack direction="row" alignItems="center" spacing={SPACE.md} paddingX={SPACE.xl} paddingY={SPACE.sm} className="vsui-showcase-bar">
            <Stack flex={1} minWidth={0}>
                <Typography variant="subtitle1" component="h1">
                    vsw-ui
                </Typography>
                <Typography variant="caption" className="vsui-muted">
                    Every component in every state. Rules: COMPONENTS.md
                </Typography>
            </Stack>
            <ToggleGroup
                label="Viewer theme"
                size="sm"
                value={theme}
                onChange={change}
                disabled={busy}
                options={[
                    { value: "light", label: "Light", icon: "lightMode" },
                    { value: "dark", label: "Dark", icon: "darkMode" },
                ]}
            />
        </Stack>
    );
}
