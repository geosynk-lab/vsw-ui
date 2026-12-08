import type * as React from "react";

export interface DropIndicatorProps {
    /** `before` draws on the top edge of the parent, `after` on the bottom edge. */
    placement: "before" | "after";
    /** Left indent in SPACE steps (1 = 8px), to line the line up with a nested row's content. Default 0. */
    inset?: number;
    className?: string;
}

/**
 * The drop line of a drag-to-reorder list: a 2px accent line with a small circle at its start.
 * Place it inside a `position: relative` row; it is decorative, takes no pointer events and is hidden from screen readers.
 */
export function DropIndicator({ placement, inset = 0, className }: DropIndicatorProps): React.ReactElement {
    return (
        <span
            aria-hidden="true"
            data-placement={placement}
            className={["vsui-drop-indicator", `vsui-drop-${placement}`, className].filter(Boolean).join(" ")}
            style={inset ? ({ "--vsui-drop-inset": inset } as React.CSSProperties) : undefined}
        />
    );
}
