import * as React from "react";

import { useIsDarkTheme } from "../theme/useIsDarkTheme";
import { ICON_SIZE, ICON_STROKE, resolveDataColor, type DataColor, type IconSize, type StatusTone } from "../tokens";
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
    /** Status colour (success / error / warning / info, the panel-readable status text colours) or neutral (secondary text). Default: currentColor. */
    tone?: StatusTone | "neutral";
    /** A data colour (`{ status: "good" }`, `{ palette, key }`…) in place of `tone`, to match a chart, track or map. */
    color?: DataColor;
    className?: string;
    /** Forwarded so MUI slots like Chip deleteIcon receive click handlers. */
    onClick?: React.MouseEventHandler<SVGSVGElement>;
}

/** Draws an icon in a DataColor (its own component, so plain icons never subscribe to the theme mode). */
function DataColorIcon({ color, className, ...rest }: IconProps & { color: DataColor }): React.ReactElement {
    const fill = resolveDataColor(color, useIsDarkTheme()).cssFill;
    return (
        <span className={["vsui-icon-colored vsui-icon-data", className].filter(Boolean).join(" ")} style={{ "--vsui-icon-color": fill } as React.CSSProperties}>
            <Icon {...rest} />
        </span>
    );
}

/** Standard icon wrapper. Size is fixed here; colour is currentColor unless `tone` or `color` is given. */
export function Icon(props: IconProps): React.ReactElement {
    const { name, size = "sm", title, tone, color, className, onClick } = props;
    if (color) return <DataColorIcon {...props} color={color} tone={undefined} />;
    if (tone) {
        return (
            <span className={["vsui-icon-colored", `vsui-icon-tone-${tone}`, className].filter(Boolean).join(" ")}>
                <Icon name={name} size={size} title={title} onClick={onClick} />
            </span>
        );
    }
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
