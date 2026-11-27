import { Paper } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";
import type { IconName } from "../../icons";

/** A panel's icon: a registry icon name, or an image (`{ src }`) for product / module logos. */
export type PanelIconSource = IconName | { src: string };

/** The square tile that holds a panel or group icon. */
export function PanelIcon({ icon, size = "md" }: { icon: PanelIconSource; size?: "sm" | "md" }): React.ReactElement {
    return (
        <Paper component="span" elevation={0} className={`vsui-panel-icon vsui-panel-icon-${size}`} aria-hidden>
            {typeof icon === "string" ? <Icon name={icon} size={size === "md" ? "md" : "sm"} /> : <img src={icon.src} alt="" />}
        </Paper>
    );
}
