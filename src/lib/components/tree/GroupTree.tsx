import { ButtonBase, Collapse, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import { SPACE, SPACE_ROLE } from "../../tokens";
import { Button } from "../Button";
import { TruncatedText } from "../blocks/TruncatedText";
import { PanelIcon } from "../headers/PanelIcon";
import type { PanelIconSource } from "../headers/PanelIcon";
import { StatusBadge } from "../tags";

export interface TreeGroup<T> {
    /** Stable id of the group. Unique across the whole tree (all depths): it is the key in `expanded` and `onToggle`. */
    id: string;
    label: string;
    /** Small caption above the label: what kind of group this is ("Package", "Alignment"). */
    kind?: string;
    description?: string;
    icon?: PanelIconSource;
    /** Shown as a neutral count badge. */
    count?: number;
    /** Controls at the right of the group header (never toggle the group). */
    actions?: React.ReactNode;
    groups?: TreeGroup<T>[];
    items?: T[];
}

export interface GroupTreeProps<T> {
    groups: TreeGroup<T>[];
    renderItem: (item: T) => React.ReactNode;
    itemKey: (item: T) => string;
    /**
     * Visual layout:
     * - `"default"` — compact tree with left chevron and pill count badge.
     * - `"category"` — discipline/category tree (like Add Design): shaded top-level headers with
     *   strong icon tiles, branch connector ticks on sub-groups, aligned tabular counts, and trailing chevron.
     */
    variant?: "default" | "category";
    /** Which groups start open: all, only top-level, or none. Default "top". Ignored when `expanded` is passed. */
    defaultOpen?: "all" | "top" | "none";
    /**
     * Ids of the open groups, at any depth. Passing it makes the tree controlled: open state comes only from this,
     * and a header click calls `onToggle` instead of opening or closing the group. Omit it to let the tree keep its
     * own open state (`defaultOpen`).
     */
    expanded?: ReadonlySet<string> | readonly string[];
    /** Called when a group header is clicked, with the group's id and the open state it asks for. Also called when uncontrolled. */
    onToggle?: (id: string, open: boolean) => void;
    /** Items shown per group before "Show more". Default 20. */
    pageSize?: number;
    /** Accessible name of the tree. */
    label: string;
    className?: string;
}

/** The largest count in the tree, at any depth. */
function maxCount<T>(groups: TreeGroup<T>[]): number {
    return groups.reduce((max, g) => Math.max(max, g.count ?? 0, maxCount(g.groups ?? [])), 0);
}

/** Groups inside groups (packages → lots, disciplines → folders → files). Items are ListRow or ItemCard. */
export function GroupTree<T>({
    groups,
    renderItem,
    itemKey,
    variant = "category",
    defaultOpen = "top",
    expanded,
    onToggle,
    pageSize = 20,
    label,
    className,
}: GroupTreeProps<T>): React.ReactElement {
    const expandedSet = React.useMemo(() => (expanded === undefined ? undefined : new Set(expanded)), [expanded]);
    const classes = ["vsui-tree", variant === "category" && "vsui-tree-category", className].filter(Boolean).join(" ");
    return (
        <Stack
            component="ul"
            aria-label={label}
            spacing={variant === "category" ? SPACE.xs : 0}
            className={classes}
            // Counts share one column as wide as the largest, so they line up without a per-app width.
            style={{ "--vsui-tree-count-ch": Math.max(3, String(maxCount(groups)).length) } as React.CSSProperties}
        >
            {groups.map(g => (
                <GroupNode
                    key={g.id}
                    group={g}
                    depth={0}
                    variant={variant}
                    renderItem={renderItem}
                    itemKey={itemKey}
                    defaultOpen={defaultOpen}
                    expanded={expandedSet}
                    onToggle={onToggle}
                    pageSize={pageSize}
                />
            ))}
        </Stack>
    );
}

interface NodeProps<T> extends Pick<GroupTreeProps<T>, "renderItem" | "itemKey" | "pageSize" | "onToggle"> {
    group: TreeGroup<T>;
    depth: number;
    variant: NonNullable<GroupTreeProps<T>["variant"]>;
    defaultOpen: NonNullable<GroupTreeProps<T>["defaultOpen"]>;
    /** Set when the tree is controlled. */
    expanded?: ReadonlySet<string>;
}

function GroupNode<T>({ group, depth, variant, renderItem, itemKey, defaultOpen, expanded, onToggle, pageSize = 20 }: NodeProps<T>): React.ReactElement {
    const [ownOpen, setOwnOpen] = React.useState(defaultOpen === "all" || (defaultOpen === "top" && depth === 0));
    const open = expanded ? expanded.has(group.id) : ownOpen;
    const toggle = (): void => {
        if (!expanded) setOwnOpen(!open);
        onToggle?.(group.id, !open);
    };
    const [limit, setLimit] = React.useState(pageSize);
    const id = React.useId();
    const items = group.items ?? [];
    const hidden = items.length - limit;
    const empty = !group.groups?.length && !items.length;
    const isCategory = variant === "category";
    const isTop = depth === 0;

    const chevron = (
        <span className={`vsui-tree-chevron${open ? " vsui-open" : ""}${empty ? " vsui-hidden" : ""}`}>
            <Icon name="next" size="sm" />
        </span>
    );

    return (
        <Stack component="li" className="vsui-tree-group" data-depth={Math.min(depth, 4)}>
            <Stack
                direction="row"
                alignItems="center"
                className="vsui-tree-header"
                data-top={isCategory && isTop ? "true" : undefined}
                data-branched={isCategory && !isTop ? "true" : undefined}
                data-expanded={open ? "true" : undefined}
            >
                <ButtonBase
                    disableRipple
                    disabled={empty}
                    onClick={toggle}
                    aria-expanded={empty ? undefined : open}
                    aria-controls={empty ? undefined : id}
                    className="vsui-tree-hit"
                >
                    <Stack direction="row" alignItems="center" spacing={SPACE.sm} flex={1} minWidth={0} paddingX={SPACE_ROLE.rowInset} paddingY={SPACE.xs}>
                        {!isCategory && chevron}
                        {group.icon && <PanelIcon icon={group.icon} size="sm" emphasis={isCategory && isTop ? "strong" : "subtle"} />}
                        <Stack flex={1} minWidth={0}>
                            {group.kind && (
                                <TruncatedText text={group.kind} variant="caption" className="vsui-tree-kind" focusable={false}>
                                    {group.kind}
                                </TruncatedText>
                            )}
                            <TruncatedText text={group.label} variant="body2" className="vsui-tree-label" focusable={false}>
                                {group.label}
                            </TruncatedText>
                            {group.description && (
                                <TruncatedText text={group.description} variant="caption" className="vsui-tree-kind" focusable={false}>
                                    {group.description}
                                </TruncatedText>
                            )}
                        </Stack>
                        {!isCategory && group.count !== undefined && <StatusBadge label={String(group.count)} />}
                    </Stack>
                </ButtonBase>
                {group.actions && (
                    <Stack direction="row" spacing={SPACE.xs} paddingRight={SPACE.xs} alignItems="center">
                        {group.actions}
                    </Stack>
                )}
                {isCategory && (
                    <ButtonBase
                        disableRipple
                        disabled={empty}
                        tabIndex={-1}
                        aria-hidden
                        onClick={toggle}
                        className="vsui-tree-end"
                    >
                        {group.count !== undefined && (
                            <Typography variant="caption" className="vsui-tree-count">
                                {group.count}
                            </Typography>
                        )}
                        {chevron}
                    </ButtonBase>
                )}
            </Stack>
            {!empty && (
                <Collapse in={open} unmountOnExit id={id}>
                    <Stack
                        component="ul"
                        className={isCategory && !group.groups?.length ? "vsui-tree-children vsui-tree-leaves" : "vsui-tree-children"}
                        spacing={SPACE.xs}
                    >
                        {group.groups?.map(g => (
                            <GroupNode
                                key={g.id}
                                group={g}
                                depth={depth + 1}
                                variant={variant}
                                renderItem={renderItem}
                                itemKey={itemKey}
                                defaultOpen={defaultOpen}
                                expanded={expanded}
                                onToggle={onToggle}
                                pageSize={pageSize}
                            />
                        ))}
                        {items.slice(0, limit).map(item => (
                            <li key={itemKey(item)} className="vsui-tree-item">
                                {renderItem(item)}
                            </li>
                        ))}
                        {hidden > 0 && (
                            <li className="vsui-tree-item">
                                <Button variant="ghost" size="sm" onClick={() => setLimit(limit + pageSize)}>
                                    {`Show ${Math.min(hidden, pageSize)} more`}
                                </Button>
                            </li>
                        )}
                    </Stack>
                </Collapse>
            )}
        </Stack>
    );
}
