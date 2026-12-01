import { ListItemIcon, ListItemText, Menu, MenuItem, Typography } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import type { IconProp } from "../../icons";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import { Popconfirm } from "../blocks/Popconfirm";

export interface MenuAction {
    label: string;
    icon?: IconProp;
    onClick: () => void;
    disabled?: boolean;
    /** Destructive: shown last, in the error colour. */
    danger?: boolean;
    /** On/off item (menuitemcheckbox) with a check mark when true. */
    checked?: boolean;
    /** Keyboard hint shown at the end, e.g. "Ctrl+D". Display only: the app owns the key binding. */
    shortcut?: string;
    /** Draw a divider after this item. */
    divider?: boolean;
    /** Ask first: a Popconfirm opens at the menu's trigger, and `onClick` runs on Confirm. Uses `danger` for its style. */
    confirm?: { title: string; description?: string; confirmLabel?: string };
}

export interface MenuButtonProps {
    items: MenuAction[];
    /** Label of the trigger. Without it the trigger is a "more" IconButton. */
    label?: string;
    /** Tooltip / accessible name of the icon trigger. */
    tooltip?: string;
    size?: "sm" | "md";
}

/**
 * A button that opens a list of actions. Use for secondary actions that do not fit in the toolbar.
 * An item's onClick runs after the menu has closed and focus is back on the trigger, so it can move
 * focus itself (start an inline rename, open a dialog) without the menu taking it back.
 */
export function MenuButton({ items, label, tooltip = "More actions", size = "md" }: MenuButtonProps): React.ReactElement {
    const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
    // The trigger outlives the menu, so a confirm can anchor to it after the menu item is gone.
    const trigger = React.useRef<HTMLElement | null>(null);
    const [asking, setAsking] = React.useState<MenuAction | null>(null);
    const open = (e: React.MouseEvent<HTMLElement>): void => {
        trigger.current = e.currentTarget;
        setAnchor(e.currentTarget);
    };
    const close = (): void => setAnchor(null);
    const pending = React.useRef<(() => void) | null>(null);
    const runPending = (): void => {
        const run = pending.current;
        pending.current = null;
        run?.();
    };
    const hasChecks = items.some(i => i.checked !== undefined);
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
            <Menu
                anchorEl={anchor}
                open={Boolean(anchor)}
                onClose={close}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                slotProps={{ transition: { onExited: runPending } }}
            >
                {ordered.map(i => (
                    <MenuItem
                        key={i.label}
                        disabled={i.disabled}
                        divider={i.divider}
                        className={i.danger ? "vsui-menu-danger" : undefined}
                        role={i.checked !== undefined ? "menuitemcheckbox" : undefined}
                        aria-checked={i.checked}
                        onClick={() => {
                            pending.current = i.confirm ? () => setAsking(i) : i.onClick;
                            close();
                        }}
                    >
                        {(i.icon ?? hasChecks) && (
                            <ListItemIcon>
                                {i.checked ? <Icon name="check" size="sm" /> : i.icon && <Icon name={i.icon} size="sm" />}
                            </ListItemIcon>
                        )}
                        <ListItemText>{i.label}</ListItemText>
                        {i.shortcut && (
                            <Typography variant="caption" color="text.secondary" sx={{ pl: 2 }}>
                                {i.shortcut}
                            </Typography>
                        )}
                    </MenuItem>
                ))}
            </Menu>
            {asking?.confirm && (
                <Popconfirm
                    open
                    anchorEl={trigger.current}
                    onClose={() => setAsking(null)}
                    onConfirm={asking.onClick}
                    title={asking.confirm.title}
                    description={asking.confirm.description}
                    confirmLabel={asking.confirm.confirmLabel ?? asking.label}
                    danger={asking.danger}
                />
            )}
        </>
    );
}
