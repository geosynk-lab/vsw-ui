import type * as React from "react";

import { ICON_SIZE, ICON_STROKE, type IconSize } from "../tokens";
import { ICONS, type IconName } from "./registry";

export interface IconProps {
    /** Registry name. Add a new name to registry.ts instead of importing an icon library in an app. */
    name: IconName;
    /** sm 16px (in controls, default) · md 20px (icon button) · lg 24px (empty / error states). */
    size?: IconSize;
    /** Accessible label. Without it the icon is decorative and hidden from screen readers. */
    title?: string;
    className?: string;
    /** Forwarded so MUI slots like Chip deleteIcon receive click handlers. */
    onClick?: React.MouseEventHandler<SVGSVGElement>;
}

/** The only way an app shows an icon. Size and colour (currentColor) are fixed here. */
export function Icon({ name, size = "sm", title, className, onClick }: IconProps): React.ReactElement {
    const px = ICON_SIZE[size];
    const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true };
    const source = ICONS[name];

    if (source.kind === "lucide") {
        const Lucide = source.component;
        return <Lucide size={px} strokeWidth={ICON_STROKE} color="currentColor" className={className} onClick={onClick} {...a11y} />;
    }
    const Mui = source.component;
    // vertigis-rule-disable NO_COSMETIC_SX -- the icon wrapper is the one place icon size is set
    return <Mui sx={{ fontSize: px }} htmlColor="currentColor" className={className} onClick={onClick} {...a11y} />;
}

export default Icon;
