import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";
import type { IconName } from "../../icons";
import { SPACE } from "../../tokens";
import { TruncatedText } from "../blocks/TruncatedText";

interface OptionGroupContextValue {
    value: string;
    onChange: (value: string) => void;
    hasMatchingSelection: boolean;
}

const OptionCardGroupContext = React.createContext<OptionGroupContextValue | null>(null);

export interface OptionCardGroupProps<T extends string> {
    /** Accessible name of the radio group (e.g. "Export format"). */
    label: string;
    value: T;
    onChange: (value: NoInfer<T>) => void;
    children: React.ReactNode;
    className?: string;
}

/** Accessible `radiogroup` wrapper for OptionCard with Left/Right/Up/Down arrow-key navigation. */
export function OptionCardGroup<T extends string>({
    label,
    value,
    onChange,
    children,
    className,
}: OptionCardGroupProps<T>): React.ReactElement {
    const groupRef = React.useRef<HTMLDivElement>(null);
    const values = React.Children.toArray(children)
        .map(c => (React.isValidElement<{ value?: string }>(c) ? c.props.value : undefined))
        .filter((v): v is string => typeof v === "string");
    const hasMatchingSelection = values.includes(value);

    const ctx = React.useMemo<OptionGroupContextValue>(
        () => ({
            value,
            onChange: next => onChange(next as NoInfer<T>),
            hasMatchingSelection,
        }),
        [value, onChange, hasMatchingSelection]
    );

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
        if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(e.key)) return;
        const container = groupRef.current;
        if (!container) return;
        const radios = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)'));
        if (radios.length === 0) return;
        const currentIndex = radios.indexOf(document.activeElement as HTMLButtonElement);
        if (currentIndex < 0 && e.key !== "Home" && e.key !== "End") return;

        e.preventDefault();
        let nextIndex = 0;
        if (e.key === "Home") nextIndex = 0;
        else if (e.key === "End") nextIndex = radios.length - 1;
        else if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIndex = (currentIndex + 1) % radios.length;
        else nextIndex = (currentIndex - 1 + radios.length) % radios.length;

        const target = radios[nextIndex];
        target.focus();
        target.click();
    };

    return (
        <OptionCardGroupContext.Provider value={ctx}>
            <Box
                ref={groupRef}
                role="radiogroup"
                aria-label={label}
                onKeyDown={handleKeyDown}
                className={["vsui-option-group", className].filter(Boolean).join(" ")}
            >
                {children}
            </Box>
        </OptionCardGroupContext.Provider>
    );
}

export interface OptionCardProps {
    /** Value used when nested inside OptionCardGroup. */
    value?: string;
    title: string;
    description?: string;
    icon?: IconName;
    /** Controlled selected state when used standalone outside OptionCardGroup. */
    selected?: boolean;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
}

/** Selectable card for picking a mode, export format, or data source. Wrap in OptionCardGroup for radio semantics. */
export function OptionCard({
    value,
    title,
    description,
    icon,
    selected,
    onClick,
    disabled,
    className,
}: OptionCardProps): React.ReactElement {
    const groupCtx = React.useContext(OptionCardGroupContext);
    const activeGroup = value !== undefined ? groupCtx : null;
    const isSelected = activeGroup && value !== undefined ? activeGroup.value === value : Boolean(selected);

    const handleClick = (): void => {
        if (activeGroup && value !== undefined) activeGroup.onChange(value);
        onClick?.();
    };

    const tabIndex = activeGroup ? (isSelected || !activeGroup.hasMatchingSelection ? 0 : -1) : undefined;

    return (
        <ButtonBase
            role={activeGroup ? "radio" : undefined}
            aria-checked={activeGroup ? isSelected : undefined}
            aria-pressed={activeGroup ? undefined : isSelected}
            tabIndex={tabIndex}
            disabled={disabled}
            onClick={handleClick}
            disableRipple
            className={["vsui-option-card", isSelected && "vsui-selected", disabled && "vsui-disabled", className]
                .filter(Boolean)
                .join(" ")}
        >
            <Stack direction="row" spacing={SPACE.sm} alignItems="flex-start" width="100%" padding={SPACE.md}>
                {icon && (
                    <span className="vsui-option-icon">
                        <Icon name={icon} size="md" />
                    </span>
                )}
                <Stack spacing={0} flex={1} minWidth={0}>
                    <TruncatedText text={title} variant="subtitle2" focusable={false}>
                        {title}
                    </TruncatedText>
                    {description && (
                        <Typography variant="caption" color="text.secondary">
                            {description}
                        </Typography>
                    )}
                </Stack>
            </Stack>
        </ButtonBase>
    );
}
