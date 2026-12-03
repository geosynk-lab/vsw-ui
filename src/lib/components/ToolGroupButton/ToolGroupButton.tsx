import { IconButton as MuiIconButton, ListItemIcon, ListItemText, Menu, MenuItem, Tooltip, Typography } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import type { IconProp } from "../../icons";
import type { ControlSize } from "../../tokens";
import { IconButton } from "../IconButton";

export interface ToolGroupItem {
    id: string;
    label: string;
    icon: IconProp;
    /** Keyboard shortcut shown in the tooltip and on the right of the menu row. */
    shortcut?: string;
}

export interface ToolGroupButtonProps {
    /** Name of the group (e.g. "Lines"). Used for the menu button's accessible name. */
    label: string;
    items: ToolGroupItem[];
    /** Id of the active tool, or null. The group is selected when it belongs to this group. */
    value: string | null;
    /** Called with the tool to activate: from a click on the main button or a pick in the menu. */
    onSelect: (id: string) => void;
    /** Tool shown before any tool of the group was used (default: the first item). */
    defaultItem?: string;
    size?: ControlSize;
    disabled?: boolean;
    /**
     * How the other tools are reached. "split" (default): a narrow caret beside the button. "corner": one button with
     * a small corner mark, for touch and for narrow vertical rails; a press on the active tool, or a long press on
     * any, opens the list.
     */
    caret?: "split" | "corner";
    /** Where the list opens: "below" (default), or "side" for a vertical rail. */
    menuPlacement?: "below" | "side";
}

/** How long a press must last to open the list of a "corner" group. */
const LONG_PRESS_MS = 450;

const tooltipOf = (item: ToolGroupItem): string => (item.shortcut ? `${item.label} (${item.shortcut})` : item.label);

/**
 * One toolbar slot for a family of tools. The main button runs the last tool used from the group; the caret opens
 * the other tools, and the one picked becomes the button. With a single item it is a plain toggle IconButton.
 * `caret="corner"` drops the caret for a small mark in the button's corner (see the prop).
 */
export function ToolGroupButton({
    label,
    items,
    value,
    onSelect,
    defaultItem,
    size = "md",
    disabled,
    caret = "split",
    menuPlacement = "below",
}: ToolGroupButtonProps): React.ReactElement | null {
    const [lastId, setLastId] = React.useState(defaultItem ?? items[0]?.id);
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const activeInGroup = items.find(i => i.id === value);
    const groupRef = React.useRef<HTMLSpanElement | null>(null);
    const pressTimer = React.useRef<number | null>(null);
    const longPressed = React.useRef(false);
    const endPress = (): void => {
        if (pressTimer.current !== null) window.clearTimeout(pressTimer.current);
        pressTimer.current = null;
    };
    React.useEffect(() => endPress, []);

    React.useEffect(() => {
        if (activeInGroup) setLastId(activeInGroup.id);
    }, [activeInGroup]);

    const current = activeInGroup ?? items.find(i => i.id === lastId) ?? items[0];
    if (!current) return null;

    const pick = (id: string): void => {
        setAnchor(null);
        setLastId(id);
        onSelect(id);
    };

    const menuOpen = Boolean(anchor);
    const corner = caret === "corner" && items.length > 1;
    const startPress = (): void => {
        longPressed.current = false;
        endPress();
        pressTimer.current = window.setTimeout(() => {
            longPressed.current = true;
            setAnchor(groupRef.current);
        }, LONG_PRESS_MS);
    };
    // Corner: the first press runs the tool; a press on the tool that is already on lists the others
    const onMainClick = (): void => {
        if (corner && longPressed.current) return;
        if (corner && activeInGroup) setAnchor(groupRef.current);
        else onSelect(current.id);
    };

    const main = (
        <IconButton
            icon={current.icon}
            label={tooltipOf(current)}
            size={size}
            selected={Boolean(activeInGroup)}
            disabled={disabled}
            menuMark={corner && items.length > 1}
            onClick={onMainClick}
            {...(corner ? { "aria-haspopup": "menu" as const, "aria-expanded": menuOpen, onPointerDown: startPress, onPointerUp: endPress, onPointerLeave: endPress, onPointerCancel: endPress } : {})}
        />
    );
    if (items.length === 1) return main;

    return (
        <span ref={groupRef} className={["vsui-tool-group", `vsui-size-${size}`].filter(Boolean).join(" ")} role="group" aria-label={label}>
            {main}
            {!corner && (
                <Tooltip title={`More ${label.toLowerCase()} tools`} placement="top">
                    <span className="vsui-tooltip-anchor">
                        <MuiIconButton
                            className={["vsui-tool-group-caret", menuOpen && "vsui-open"].filter(Boolean).join(" ")}
                            aria-label={`More ${label.toLowerCase()} tools`}
                            aria-haspopup="menu"
                            aria-expanded={menuOpen}
                            disabled={disabled}
                            disableRipple
                            onClick={e => setAnchor(e.currentTarget)}
                        >
                            <Icon name="expand" size="sm" />
                        </MuiIconButton>
                    </span>
                </Tooltip>
            )}
            <Menu
                anchorEl={anchor}
                open={menuOpen}
                onClose={() => setAnchor(null)}
                anchorOrigin={menuPlacement === "side" ? { vertical: "top", horizontal: "right" } : { vertical: "bottom", horizontal: "left" }}
                transformOrigin={{ vertical: "top", horizontal: "left" }}
            >
                {items.map(item => (
                    <MenuItem key={item.id} selected={item.id === value} onClick={() => pick(item.id)}>
                        <ListItemIcon>
                            <Icon name={item.icon} size="sm" />
                        </ListItemIcon>
                        <ListItemText>{item.label}</ListItemText>
                        {item.shortcut && (
                            <Typography variant="caption" color="text.secondary">
                                {item.shortcut}
                            </Typography>
                        )}
                    </MenuItem>
                ))}
            </Menu>
        </span>
    );
}

export default ToolGroupButton;
