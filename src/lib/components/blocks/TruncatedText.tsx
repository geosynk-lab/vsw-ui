import { Tooltip, Typography } from "@mui/material";
import * as React from "react";

export interface TruncatedTextProps {
    /** The full text: shown in the tooltip when the line is cut. */
    text: string;
    /** What is drawn, when it is not the plain text (highlighted search matches). Default `text`. */
    children?: React.ReactNode;
    variant?: "h6" | "subtitle1" | "subtitle2" | "body1" | "body2" | "caption" | "captionStrong" | "overline" | "micro";
    color?: "text.secondary";
    /** The element to render (e.g. "div", "h2"). */
    component?: React.ElementType;
    /**
     * A cut line takes keyboard focus so keyboard users can read it. Pass false inside a button, row or card that
     * is itself focusable (a focusable element inside another is not allowed); its accessible name has the full text.
     */
    focusable?: boolean;
    id?: string;
    "aria-current"?: "page";
    className?: string;
}

/**
 * One line of text cut with "…". Only when it is cut, it shows the full text in a tooltip (hover, touch and
 * keyboard focus). A native title= tooltip is mouse-only, so vsw-ui never uses one.
 */
export function TruncatedText({ text, children, variant = "body2", color, component, focusable = true, className, ...rest }: TruncatedTextProps): React.ReactElement {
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
            <Typography ref={ref} variant={variant} color={color} noWrap tabIndex={clipped && focusable ? 0 : undefined} className={className} {...rest} {...(component ? { component } : {})}>
                {children ?? text}
            </Typography>
        </Tooltip>
    );
}
