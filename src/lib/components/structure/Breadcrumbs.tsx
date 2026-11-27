import { Breadcrumbs as MuiBreadcrumbs, ButtonBase, Typography } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";

export interface BreadcrumbItem {
    id?: string;
    label: string;
    onClick?: () => void;
}

export interface BreadcrumbsProps {
    items: readonly BreadcrumbItem[];
    /** Accessible name for the navigation landmark. Default "Breadcrumb". */
    label?: string;
    /** Max items shown before collapsing middle crumbs into an ellipsis button. Default 4. */
    maxItems?: number;
    className?: string;
}

/** Compact hierarchical path bar for 3+ level drill-down inside panels and detail views. */
export function Breadcrumbs({ items, label = "Breadcrumb", maxItems = 4, className }: BreadcrumbsProps): React.ReactElement | null {
    if (items.length === 0) return null;
    return (
        <MuiBreadcrumbs
            aria-label={label}
            maxItems={maxItems}
            itemsBeforeCollapse={1}
            itemsAfterCollapse={2}
            separator={<Icon name="next" size="sm" />}
            className={["vsui-breadcrumbs", className].filter(Boolean).join(" ")}
        >
            {items.map((item, idx) => {
                const isLast = idx === items.length - 1;
                const key = item.id ?? `${item.label}-${idx}`;
                if (!isLast && item.onClick) {
                    return (
                        <ButtonBase key={key} disableRipple onClick={item.onClick} className="vsui-crumb-btn">
                            <Typography variant="caption" noWrap title={item.label}>
                                {item.label}
                            </Typography>
                        </ButtonBase>
                    );
                }
                return (
                    <Typography
                        key={key}
                        variant="caption"
                        noWrap
                        title={item.label}
                        aria-current={isLast ? "page" : undefined}
                        color={isLast ? undefined : "text.secondary"}
                        className={isLast ? "vsui-crumb-current" : undefined}
                    >
                        {item.label}
                    </Typography>
                );
            })}
        </MuiBreadcrumbs>
    );
}
