import { Stack } from "@mui/material";
import * as React from "react";

import { useRailOverflow } from "./useRailOverflow";
import { useRovingTabIndex } from "./useRovingTabIndex";
import { SPACE } from "../../tokens";
import type { ControlSize } from "../../tokens";
import { IconButton } from "../IconButton";
import { PopoverPanel } from "../structure/PopoverPanel";

export interface ToolRailProps {
    /** Accessible name, e.g. "Drawing tools". */
    label: string;
    orientation?: "horizontal" | "vertical";
    /**
     * What happens when the tools do not fit:
     * - `"none"` (default): one line; the parent decides (scroll, clip).
     * - `"wrap"`: more rows (or columns).
     * - `"menu"`: tools that do not fit move into a "More tools" popover at the end.
     */
    overflow?: "none" | "wrap" | "menu";
    /** Name of the overflow button (default "More tools"). */
    moreLabel?: string;
    /** Size of the overflow button; match the tools (default "md"). */
    size?: ControlSize;
    /** IconButton, ToolGroupButton, ToggleGroup, ColorSwatchBar … and ToolRailSeparator between groups. */
    children: React.ReactNode;
    className?: string;
}

/** A thin line between groups of tools. */
export function ToolRailSeparator(): React.ReactElement {
    return <span role="separator" className="vsui-rail-separator" />;
}

/**
 * A row (or column) of tools: a drawing toolbar, a selection toolbar. One Tab stop; arrow keys, Home and End move
 * between the tools (WAI-ARIA toolbar). For a search / filter row above a list use Toolbar instead.
 */
export function ToolRail({ label, orientation = "horizontal", overflow = "none", moreLabel = "More tools", size = "md", children, className }: ToolRailProps): React.ReactElement {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const moreRef = React.useRef<HTMLButtonElement>(null);
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const vertical = orientation === "vertical";
    const roving = useRovingTabIndex(rootRef, orientation);

    const all = flatten(children);
    const isMenu = overflow === "menu";
    const fit = useRailOverflow({ rootRef, moreRef, count: all.length, vertical, enabled: isMenu });
    // A separator never ends the rail or starts the overflow.
    let shown = fit;
    while (shown > 0 && isSeparator(all[shown - 1])) shown--;
    const rest = all.slice(fit).filter((c, i) => !(i === 0 && isSeparator(c)));

    const classes = ["vsui-tool-rail", vertical && "vsui-rail-vertical", overflow !== "none" && `vsui-rail-${overflow}`, className].filter(Boolean).join(" ");

    return (
        <div ref={rootRef} role="toolbar" aria-label={label} aria-orientation={orientation} className={classes} onKeyDown={roving.onKeyDown} onFocus={roving.onFocus}>
            {isMenu
                ? all.slice(0, shown).map((child, i) => (
                      // Measured wrapper; data-index maps the size back to the child.
                      <div key={keyOf(child, i)} className="vsui-rail-item" data-index={i}>
                          {child}
                      </div>
                  ))
                : children}
            {isMenu && rest.length > 0 && (
                <>
                    <IconButton ref={moreRef} icon="more" label={moreLabel} size={size} open={Boolean(anchor)} aria-haspopup="dialog" onClick={e => setAnchor(e.currentTarget)} />
                    <PopoverPanel open={Boolean(anchor)} anchorEl={anchor} onClose={() => setAnchor(null)}>
                        <Stack direction="row" spacing={SPACE.xs} useFlexGap flexWrap="wrap" alignItems="center" role="group" aria-label={moreLabel}>
                            {rest}
                        </Stack>
                    </PopoverPanel>
                </>
            )}
        </div>
    );
}

/** Children as a flat list: Fragments (often used to group tools in a map) are unwrapped so each tool is an item. */
function flatten(children: React.ReactNode, prefix = ""): React.ReactNode[] {
    return React.Children.toArray(children).flatMap((child, i) => {
        if (React.isValidElement<{ children?: React.ReactNode }>(child) && child.type === React.Fragment) {
            return flatten(child.props.children, `${prefix}${String(child.key ?? i)}/`);
        }
        return React.isValidElement(child) && prefix ? [React.cloneElement(child, { key: `${prefix}${String(child.key ?? i)}` })] : [child];
    });
}

function isSeparator(node: React.ReactNode): boolean {
    return React.isValidElement(node) && node.type === ToolRailSeparator;
}

function keyOf(node: React.ReactNode, i: number): React.Key {
    return React.isValidElement(node) && node.key !== null ? node.key : i;
}

export default ToolRail;
