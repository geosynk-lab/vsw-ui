import { ButtonBase, Stack, Typography } from "@mui/material";
import * as React from "react";

import { SPACE } from "../../tokens";

export interface PagerProps {
    /** Number of pages (dots). */
    count: number;
    /** The current page, 0-based. */
    active: number;
    /** A dot was clicked, or an arrow key / Home / End moved to another page. */
    onChange: (index: number) => void;
    /** Names the dots as a group ("Chart pages"). */
    label: string;
    /** A name per page ("Deviation", "Thickness"): read by screen readers and shown as the current label. */
    labels?: readonly string[];
    /** Shows the current page's name (or "2 of 5") beside the dots. */
    showCurrent?: boolean;
    /** Makes the current label a button (open a page menu, jump to the page's section). */
    onCurrentClick?: () => void;
    className?: string;
}

/**
 * Dots for a few pages of one view (chart pages, onboarding steps). One Tab stop: arrow keys move to the previous or
 * next page, Home / End to the ends, and focus follows. Optionally shows the current page's name, as text or a button.
 */
export function Pager({ count, active, onChange, label, labels, showCurrent, onCurrentClick, className }: PagerProps): React.ReactElement | null {
    const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
    if (count < 1) return null;
    const current = Math.min(Math.max(active, 0), count - 1);
    const nameOf = (i: number): string => labels?.[i] ?? `Page ${i + 1} of ${count}`;
    const go = (i: number): void => {
        const next = Math.min(Math.max(i, 0), count - 1);
        if (next !== current) onChange(next);
        refs.current[next]?.focus();
    };
    const onKeyDown = (e: React.KeyboardEvent): void => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (step !== undefined) go(current + step);
        else if (e.key === "Home") go(0);
        else if (e.key === "End") go(count - 1);
        else return;
        e.preventDefault();
    };
    const currentText = labels?.[current] ?? `${current + 1} of ${count}`;
    return (
        <Stack direction="row" alignItems="center" spacing={SPACE.sm} className={["vsui-pager", className].filter(Boolean).join(" ")}>
            <Stack direction="row" alignItems="center" role="group" aria-label={label} onKeyDown={onKeyDown} className="vsui-pager-dots">
                {Array.from({ length: count }, (_v, i) => (
                    <ButtonBase
                        key={i}
                        ref={el => {
                            refs.current[i] = el;
                        }}
                        disableRipple
                        tabIndex={i === current ? 0 : -1}
                        aria-label={nameOf(i)}
                        aria-current={i === current ? "page" : undefined}
                        onClick={() => go(i)}
                        className="vsui-pager-dot"
                    >
                        <span className="vsui-pager-dot-mark" aria-hidden />
                    </ButtonBase>
                ))}
            </Stack>
            {showCurrent &&
                (onCurrentClick ? (
                    // The live region wraps the button, so the new page name is announced in both modes.
                    <span aria-live="polite" className="vsui-pager-live">
                        <ButtonBase disableRipple onClick={onCurrentClick} className="vsui-pager-current vsui-clickable">
                            <Typography variant="captionStrong" noWrap>
                                {currentText}
                            </Typography>
                        </ButtonBase>
                    </span>
                ) : (
                    <Typography variant="captionStrong" noWrap aria-live="polite" className="vsui-pager-current">
                        {currentText}
                    </Typography>
                ))}
        </Stack>
    );
}
