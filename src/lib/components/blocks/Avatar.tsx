import { Paper, Tooltip, Typography } from "@mui/material";
import type * as React from "react";

import { CHART_COLORS } from "../../tokens/chartPalette";

export interface AvatarProps {
    /** The person's name: gives the initials and the ring colour, and by default the tooltip and accessible name. */
    name: string;
    /** Tooltip and accessible name when they should say more than the name ("Assigned to Kim Lee"). */
    label?: string;
    /** false: not a Tab stop (inside a clickable row, which already names the person); the tooltip still shows on hover. Default true. */
    interactive?: boolean;
    /** Photo; initials show when it is missing. */
    src?: string;
    /** sm 24 · md 32 (default). */
    size?: "sm" | "md";
    className?: string;
}

/** "Davood Kazemi" → "DK"; "k.lee@site" → "KL"; one word → its first two letters. */
export function initialsOf(name: string): string {
    const words = name.replace(/@.*/, "").split(/[\s._-]+/).filter(Boolean);
    const letters = words.length > 1 ? `${words[0]?.[0] ?? ""}${words[words.length - 1]?.[0] ?? ""}` : (words[0] ?? "?").slice(0, 2);
    return letters.toUpperCase();
}

/** Same name, same colour, in every session. */
function ringOf(name: string): string {
    let h = 0;
    for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return CHART_COLORS.light[h % CHART_COLORS.light.length] ?? CHART_COLORS.light[0];
}

/**
 * A person: initials (or photo) in a neutral circle with a colour ring that tells people apart (author, presence,
 * assignee). Text stays the normal text colour, so it is readable in every host theme.
 */
export function Avatar({ name, label = name, src, size = "md", interactive = true, className }: AvatarProps): React.ReactElement {
    return (
        <Tooltip title={label} placement="top">
            <Paper
                variant="outlined"
                role="img"
                aria-label={label}
                tabIndex={interactive ? 0 : undefined}
                data-size={size}
                className={["vsui-avatar", className].filter(Boolean).join(" ")}
                style={{ "--vsui-avatar-ring": ringOf(name) } as React.CSSProperties}
            >
                {src ? (
                    <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                    <Typography variant="caption" component="span" aria-hidden>
                        {initialsOf(name)}
                    </Typography>
                )}
            </Paper>
        </Tooltip>
    );
}
