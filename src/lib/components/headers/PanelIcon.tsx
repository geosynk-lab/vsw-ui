import { Paper } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import type { IconName } from "../../icons";

/** A panel or group icon: a registry icon name, an image (`{ src }`), or a custom icon element. */
export type PanelIconSource = IconName | { src: string } | React.ReactElement;

/** The square tile that holds a panel or group icon. */
export function PanelIcon({
    icon,
    size = "md",
    emphasis = "subtle",
}: {
    icon: PanelIconSource;
    size?: "sm" | "md";
    emphasis?: "subtle" | "strong";
}): React.ReactElement {
    return (
        <Paper
            component="span"
            elevation={0}
            className={`vsui-panel-icon vsui-panel-icon-${size}${emphasis === "strong" ? " vsui-panel-icon-strong" : ""}`}
            aria-hidden
        >
            {typeof icon === "string"
                ? <Icon name={icon} size={size === "md" ? "md" : "sm"} />
                : React.isValidElement(icon)
                    ? icon
                    : <img src={icon.src} alt="" />}
        </Paper>
    );
}
