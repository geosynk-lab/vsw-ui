import { Tooltip, Typography } from "@mui/material";
import * as React from "react";

export interface TruncatedTextProps {
    text: string;
    variant?: "body1" | "body2" | "caption" | "subtitle1" | "subtitle2";
    color?: "text.secondary";
    className?: string;
}

/**
 * One line of text cut with "…". Only when it is cut, it shows the full text in a tooltip and can take keyboard
 * focus, so touch and keyboard users can read it (a native title= tooltip is mouse-only).
 */
export function TruncatedText({ text, variant = "body2", color, className }: TruncatedTextProps): React.ReactElement {
    const ref = React.useRef<HTMLElement>(null);
    const [clipped, setClipped] = React.useState(false);

    React.useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        const measure = (): void => setClipped(el.scrollWidth > el.clientWidth + 1);
        measure();
        if (typeof ResizeObserver === "undefined") return undefined;
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => observer.disconnect();
    }, [text]);

    return (
        <Tooltip title={clipped ? text : ""} placement="top" enterTouchDelay={0}>
            <Typography ref={ref} variant={variant} color={color} noWrap tabIndex={clipped ? 0 : undefined} className={className}>
                {text}
            </Typography>
        </Tooltip>
    );
}
