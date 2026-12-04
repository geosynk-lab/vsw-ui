import { COLOR } from "../tokens";

/** Icon `tone` / `color`: a wrapper that sets the colour the icon draws in (it uses currentColor). */
export const iconClassRules = {
    ".vsui-icon-colored": {
        display: "inline-flex",
        flex: "none",
        alignItems: "center",
        justifyContent: "center",
        lineHeight: 0,
        "&.vsui-icon-tone-success": { color: COLOR.status.success.text },
        "&.vsui-icon-tone-error": { color: COLOR.status.error.text },
        "&.vsui-icon-tone-warning": { color: COLOR.status.warning.text },
        "&.vsui-icon-tone-info": { color: COLOR.status.info.text },
        "&.vsui-icon-tone-neutral": { color: COLOR.text.secondary },
        "&.vsui-icon-data": { color: "var(--vsui-icon-color)" },
    },
} as const;
