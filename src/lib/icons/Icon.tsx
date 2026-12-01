import * as React from "react";

import { ICON_SIZE, ICON_STROKE, type IconSize } from "../tokens";
import { customIcon, type CustomIconName } from "./custom";
import { ICONS, type IconName, type IconSource } from "./registry";

/** A registry icon name (preferred), an app icon added with registerIcons, or a custom ReactElement. */
export type IconProp = IconName | CustomIconName | React.ReactElement;

export interface IconProps {
    /** Registry name, or a custom icon ReactElement for domain-specific icons not in the registry. */
    name: IconProp;
    /** sm 16px (in controls, default) · md 20px (icon button) · lg 24px (empty / error states). */
    size?: IconSize;
    /** Accessible label. Without it the icon is decorative and hidden from screen readers. */
    title?: string;
    className?: string;
    /** Forwarded so MUI slots like Chip deleteIcon receive click handlers. */
    onClick?: React.MouseEventHandler<SVGSVGElement>;
}

/** Standard icon wrapper. Size and colour (currentColor) are fixed here. */
export function Icon({ name, size = "sm", title, className, onClick }: IconProps): React.ReactElement {
    const px = ICON_SIZE[size];
    const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true };

    if (React.isValidElement(name)) {
        return (
            <span className={["vsui-custom-icon", className].filter(Boolean).join(" ")} style={{ width: px, height: px }} {...a11y}>
                {name}
            </span>
        );
    }

    const source: IconSource | undefined = (ICONS as Record<string, IconSource | undefined>)[name];
    if (!source) {
        const app = customIcon(name);
        if (React.isValidElement(app)) {
            return (
                <span className={["vsui-custom-icon", className].filter(Boolean).join(" ")} style={{ width: px, height: px }} {...a11y}>
                    {app}
                </span>
            );
        }
        if (app) {
            const AppIcon = app;
            return <AppIcon size={px} strokeWidth={ICON_STROKE} color="currentColor" className={className} onClick={onClick} {...a11y} />;
        }
        // An app built against a newer vsw-ui than the one loaded: draw nothing rather than crash the whole view.
        return <span className={["vsui-custom-icon", className].filter(Boolean).join(" ")} aria-hidden data-missing-icon={String(name)} />;
    }
    if (source.kind === "svg") {
        const Svg = source.component;
        return <Svg size={px} className={className} onClick={onClick} {...a11y} />;
    }
    if (source.kind === "lucide") {
        const Lucide = source.component;
        return <Lucide size={px} strokeWidth={ICON_STROKE} color="currentColor" className={className} onClick={onClick} {...a11y} />;
    }
    const Mui = source.component;
    // SvgIcon sets aria-hidden itself unless titleAccess is given, so the title must go through titleAccess.
    // vertigis-rule-disable NO_COSMETIC_SX -- the icon wrapper is the one place icon size is set
    return <Mui sx={{ fontSize: px }} htmlColor="currentColor" className={className} onClick={onClick} titleAccess={title} {...a11y} />;
}

export default Icon;
