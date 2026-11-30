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
}

const tooltipOf = (item: ToolGroupItem): string => (item.shortcut ? `${item.label} (${item.shortcut})` : item.label);

/**
 * One toolbar slot for a family of tools. The main button runs the last tool used from the group; the caret opens
 * the other tools, and the one picked becomes the button. With a single item it is a plain toggle IconButton.
 */
export function ToolGroupButton({
    label,
    items,
    value,
    onSelect,
    defaultItem,
    size = "md",
    disabled,
}: ToolGroupButtonProps): React.ReactElement | null {
    const [lastId, setLastId] = React.useState(defaultItem ?? items[0]?.id);
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const activeInGroup = items.find(i => i.id === value);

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

    const main = (
        <IconButton
            icon={current.icon}
            label={tooltipOf(current)}
            size={size}
            selected={Boolean(activeInGroup)}
            disabled={disabled}
            onClick={() => onSelect(current.id)}
        />
    );
    if (items.length === 1) return main;

    const menuOpen = Boolean(anchor);
    return (
        <span className={`vsui-tool-group vsui-size-${size}`} role="group" aria-label={label}>
            {main}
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
            <Menu
                anchorEl={anchor}
                open={menuOpen}
                onClose={() => setAnchor(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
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
