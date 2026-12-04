import { ButtonBase, Stack } from "@mui/material";
import type * as React from "react";

import { RowRenameInput } from "./RowRenameInput";
import { Icon } from "../../icons";
import type { IconProp } from "../../icons";
import { ROW_HEIGHT_PX, SPACE, SPACE_ROLE, rowHeight } from "../../tokens";
import type { ControlSize } from "../../tokens";
import { TruncatedText } from "../blocks/TruncatedText";

export interface ListRowProps {
    title: string;
    /** Second line: ids, dates, counts. */
    meta?: string;
    /** Icon on the left (registry name or custom ReactElement). */
    icon?: IconProp;
    /** Any element on the left instead of an icon (avatar, swatch). */
    leading?: React.ReactNode;
    /** Badges on the right (StatusBadge). */
    badges?: React.ReactNode;
    /** Non-interactive element at the end of the row, after the badges (initials, count, timestamp). */
    trailing?: React.ReactNode;
    /** IconButtons on the right. They do not trigger onClick. */
    actions?: React.ReactNode;
    /** Receives the event, so callers can read modifier keys (Ctrl/Shift for multi-select). */
    onClick?: (event: React.MouseEvent<HTMLElement>) => void;
    onDoubleClick?: (event: React.MouseEvent<HTMLElement>) => void;
    selected?: boolean;
    disabled?: boolean;
    /** xs (28px, one line in a dense tool list) · sm (36px, dense) · md (48px, default). */
    size?: ControlSize | "xs";
    /** @deprecated Use `size`. */
    density?: ControlSize;
    /** Shows a text box in place of the title (inline rename). The row is not clickable while editing. */
    editing?: boolean;
    /** Called with the new, trimmed title when it changed; "" when the user cleared it (reset to an automatic name, or ignore it). */
    onRename?: (title: string) => void;
    /** Called whenever editing ends (saved, cancelled with Escape, or focus left); set `editing` false here. */
    onEditEnd?: () => void;
    className?: string;
}

/** One item in a list. Clickable when onClick is given. Replaces hand-built ButtonBase rows. */
export function ListRow({
    title,
    meta,
    icon,
    leading,
    badges,
    trailing,
    actions,
    onClick,
    onDoubleClick,
    selected,
    disabled,
    size,
    density,
    editing,
    onRename,
    onEditEnd,
    className,
}: ListRowProps): React.ReactElement {
    const clickable = Boolean(onClick ?? onDoubleClick) && !editing;
    const classes = ["vsui-list-row", clickable && "vsui-clickable", selected && "vsui-selected", disabled && "vsui-disabled", className]
        .filter(Boolean)
        .join(" ");
    const rowSize = size ?? density ?? "md";
    const body = (
        <Stack
            direction="row"
            alignItems="center"
            spacing={rowSize === "xs" ? SPACE.sm : SPACE.md}
            flex={1}
            minWidth={0}
            paddingX={SPACE_ROLE.rowInset}
            minHeight={rowHeight(ROW_HEIGHT_PX.list[rowSize])}
            data-size={rowSize}
        >
            {(leading ?? icon) && <span className="vsui-row-leading">{leading ?? (icon && <Icon name={icon} size={rowSize === "xs" ? "sm" : "md"} />)}</span>}
            <Stack flex={1} minWidth={0}>
                {editing ? (
                    <RowRenameInput title={title} onRename={onRename} onEditEnd={onEditEnd} label={`Rename ${title}`} />
                ) : (
                    <TruncatedText text={title} variant="body2" focusable={false}>
                        {title}
                    </TruncatedText>
                )}
                {meta && (
                    <TruncatedText text={meta} variant="caption" className="vsui-row-meta" focusable={false}>
                        {meta}
                    </TruncatedText>
                )}
            </Stack>
            {badges && (
                <Stack direction="row" spacing={SPACE.xs}>
                    {badges}
                </Stack>
            )}
            {trailing && (
                <Stack direction="row" alignItems="center" flex="none">
                    {trailing}
                </Stack>
            )}
        </Stack>
    );
    return (
        <Stack direction="row" alignItems="center" className={classes}>
            {clickable ? (
                <ButtonBase
                    onClick={onClick}
                    onDoubleClick={onDoubleClick}
                    disabled={disabled}
                    disableRipple
                    className="vsui-row-hit"
                    aria-current={selected ? "true" : undefined}
                >
                    {body}
                </ButtonBase>
            ) : (
                body
            )}
            {actions && (
                // xs, not sm: an IconButton already pads its glyph by 6px, so the last glyph sits 10px from the edge, near the leading icon's 8px.
                <Stack direction="row" spacing={SPACE.xs} paddingRight={SPACE.xs}>
                    {actions}
                </Stack>
            )}
        </Stack>
    );
}
