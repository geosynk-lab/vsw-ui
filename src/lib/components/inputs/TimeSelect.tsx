import { Stack, Typography } from "@mui/material";
import type * as React from "react";

import { HOURS, MINUTES } from "./calendarUtils";
import { SPACE } from "../../tokens";

export interface TimeSelectProps {
    label: string;
    hour: string;
    minute: string;
    onChange: (hour: string, minute: string) => void;
}

/** Compact HH:mm dropdown row used inside DateTimeField and DateRangeField popovers. */
export function TimeSelect({ label, hour, minute, onChange }: TimeSelectProps): React.ReactElement {
    return (
        <Stack direction="row" alignItems="center" spacing={SPACE.xs}>
            <Typography variant="caption" color="text.secondary" flex={1}>
                {label}
            </Typography>
            <select
                aria-label={`${label} hour`}
                value={hour}
                onChange={e => onChange(e.target.value, minute)}
                className="vsui-cal-time-select"
            >
                {HOURS.map(h => (
                    <option key={h} value={h}>
                        {h}
                    </option>
                ))}
            </select>
            <Typography variant="caption" color="text.secondary">
                :
            </Typography>
            <select
                aria-label={`${label} minute`}
                value={minute}
                onChange={e => onChange(hour, e.target.value)}
                className="vsui-cal-time-select"
            >
                {MINUTES.map(m => (
                    <option key={m} value={m}>
                        {m}
                    </option>
                ))}
            </select>
        </Stack>
    );
}
