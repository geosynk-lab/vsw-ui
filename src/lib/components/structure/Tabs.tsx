import { Tab, Tabs as MuiTabs } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";
import type { IconName } from "../../icons";

export interface TabItem<T extends string> {
    value: T;
    label: string;
    icon?: IconName;
    /** Count after the label, e.g. open issues. */
    count?: number;
    disabled?: boolean;
}

export interface TabsProps<T extends string> {
    tabs: TabItem<NoInfer<T>>[];
    value: T;
    onChange: (value: NoInfer<T>) => void;
    /** Accessible name of the tab list. */
    label: string;
    /** Tabs share the width equally (2–4 tabs in a narrow panel). */
    fullWidth?: boolean;
    className?: string;
}

/** Switch between views of the same thing (Details / History / Files). For a mode or filter use ToggleGroup. */
export function Tabs<T extends string>({ tabs, value, onChange, label, fullWidth, className }: TabsProps<T>): React.ReactElement {
    return (
        <MuiTabs
            value={value}
            onChange={(_e, v: T) => onChange(v)}
            aria-label={label}
            variant={fullWidth ? "fullWidth" : "scrollable"}
            scrollButtons={false}
            className={["vsui-tabs", className].filter(Boolean).join(" ")}
        >
            {tabs.map(t => (
                <Tab
                    key={t.value}
                    value={t.value}
                    disabled={t.disabled}
                    iconPosition="start"
                    icon={t.icon ? <Icon name={t.icon} size="sm" /> : undefined}
                    label={t.count === undefined ? t.label : `${t.label} (${t.count})`}
                />
            ))}
        </MuiTabs>
    );
}
