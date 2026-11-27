import { ListItemIcon, ListItemText, Menu, MenuItem } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import { Button } from "../Button";
import { IconButton } from "../IconButton";

export interface MenuAction {
    label: string;
    icon?: IconName;
    onClick: () => void;
    disabled?: boolean;
    /** Destructive: shown last, in the error colour. */
    danger?: boolean;
}

export interface MenuButtonProps {
    items: MenuAction[];
    /** Label of the trigger. Without it the trigger is a "more" IconButton. */
    label?: string;
    /** Tooltip / accessible name of the icon trigger. */
    tooltip?: string;
    size?: "sm" | "md";
}

/** A button that opens a list of actions. Use for secondary actions that do not fit in the toolbar. */
export function MenuButton({ items, label, tooltip = "More actions", size = "md" }: MenuButtonProps): React.ReactElement {
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    const open = (e: React.MouseEvent<HTMLElement>): void => setAnchor(e.currentTarget);
    const close = (): void => setAnchor(null);
    const ordered = [...items.filter(i => !i.danger), ...items.filter(i => i.danger)];

    return (
        <>
            {label ? (
                <Button endIcon="expand" size={size} onClick={open} aria-haspopup="menu" aria-expanded={Boolean(anchor)}>
                    {label}
                </Button>
            ) : (
                <IconButton icon="more" label={tooltip} size={size} onClick={open} aria-haspopup="menu" aria-expanded={Boolean(anchor)} />
            )}
            <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={close} anchorOrigin={{ vertical: "bottom", horizontal: "right" }} transformOrigin={{ vertical: "top", horizontal: "right" }}>
                {ordered.map(i => (
                    <MenuItem
                        key={i.label}
                        disabled={i.disabled}
                        className={i.danger ? "vsui-menu-danger" : undefined}
                        onClick={() => {
                            close();
                            i.onClick();
                        }}
                    >
                        {i.icon && (
                            <ListItemIcon>
                                <Icon name={i.icon} size="sm" />
                            </ListItemIcon>
                        )}
                        <ListItemText>{i.label}</ListItemText>
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
}
