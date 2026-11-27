import { Box, Stack, Typography } from "@mui/material";
import type * as React from "react";

import { Icon } from "../../icons";
import { SPACE } from "../../tokens";

export interface StepItem {
    id: string;
    label: string;
}

export interface StepperProps {
    steps: readonly StepItem[];
    /** 0-based active step index. */
    activeStep: number;
    /** Optional click handler to jump to completed/previous steps. */
    onStepClick?: (index: number) => void;
    className?: string;
}

/** Compact step bar sized for 360px side panels (creation, print, and import wizards). */
export function Stepper({ steps, activeStep, onStepClick, className }: StepperProps): React.ReactElement {
    return (
        <Stack
            component="ol"
            direction="row"
            spacing={SPACE.xs}
            alignItems="center"
            className={["vsui-stepper", className].filter(Boolean).join(" ")}
        >
            {steps.map((step, index) => {
                const done = index < activeStep;
                const active = index === activeStep;
                const clickable = Boolean(onStepClick && index <= activeStep);
                return (
                    <Stack
                        key={step.id}
                        component="li"
                        direction="row"
                        alignItems="center"
                        spacing={SPACE.xs}
                        flex={index < steps.length - 1 ? 1 : "none"}
                        minWidth={0}
                        className="vsui-step-li"
                    >
                        <Box
                            component={clickable ? "button" : "div"}
                            type={clickable ? "button" : undefined}
                            onClick={clickable ? () => onStepClick?.(index) : undefined}
                            aria-current={active ? "step" : undefined}
                            className={[
                                "vsui-step-btn",
                                active && "vsui-step-active",
                                done && "vsui-step-done",
                                clickable && "vsui-clickable",
                            ]
                                .filter(Boolean)
                                .join(" ")}
                        >
                            <span className="vsui-step-num">
                                {done ? <Icon name="check" size="sm" /> : index + 1}
                            </span>
                            <Typography variant="caption" noWrap className="vsui-step-label">
                                {step.label}
                            </Typography>
                        </Box>
                        {index < steps.length - 1 && <span className={["vsui-step-line", done && "vsui-step-done"].filter(Boolean).join(" ")} />}
                    </Stack>
                );
            })}
        </Stack>
    );
}
