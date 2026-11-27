import { ButtonBase, Popover, Stack, Typography } from "@mui/material";
import * as React from "react";

import { CalendarGrid } from "./CalendarGrid";
import type { DateRangeValue } from "./DateRangeField";
import { TimeSelect } from "./TimeSelect";
import { formatDisplayDate, parseIso } from "./calendarUtils";
import { Icon } from "../../icons";
import { SPACE } from "../../tokens";
import { Button } from "../Button";

export interface DateRangePopoverProps {
    anchorEl: HTMLElement | null;
    onClose: () => void;
    value: DateRangeValue;
    onChange: (value: DateRangeValue) => void;
    withTime: boolean;
    presets?: React.ReactNode;
}

/** Popover content for DateRangeField: presets, interactive From/To endpoint pills, range CalendarGrid, and optional time selectors. */
export function DateRangePopover({
    anchorEl,
    onClose,
    value,
    onChange,
    withTime,
    presets,
}: DateRangePopoverProps): React.ReactElement {
    const [pickingEnd, setPickingEnd] = React.useState(Boolean(value.from && !value.to));
    const [hoverDate, setHoverDate] = React.useState<string | undefined>(undefined);
    const fromParsed = parseIso(value.from);
    const toParsed = parseIso(value.to);
    const now = new Date();
    const [viewYM, setViewYM] = React.useState({
        year: fromParsed?.year ?? toParsed?.year ?? now.getFullYear(),
        month: fromParsed?.month ?? toParsed?.month ?? now.getMonth(),
    });

    React.useEffect(() => {
        if (!anchorEl) return;
        const ref = parseIso(value.from) ?? parseIso(value.to);
        setViewYM({ year: ref?.year ?? new Date().getFullYear(), month: ref?.month ?? new Date().getMonth() });
        setPickingEnd(Boolean(value.from && !value.to));
        setHoverDate(undefined);
    }, [anchorEl]); // eslint-disable-line react-hooks/exhaustive-deps

    const hasValue = Boolean(value.from || value.to);
    const fromTime = fromParsed ? `${fromParsed.hour}:${fromParsed.minute}` : "00:00";
    const toTime = toParsed ? `${toParsed.hour}:${toParsed.minute}` : "23:59";

    const handleDayClick = (dateIso: string): void => {
        if (!pickingEnd || !value.from) {
            onChange({ from: withTime ? `${dateIso}T${fromTime}` : dateIso, to: "" });
            setPickingEnd(true);
            return;
        }
        const startDay = value.from.slice(0, 10);
        const [startIso, endIso] = dateIso < startDay ? [dateIso, startDay] : [startDay, dateIso];
        onChange({
            from: withTime ? `${startIso}T${fromTime}` : startIso,
            to: withTime ? `${endIso}T${toTime}` : endIso,
        });
        setPickingEnd(false);
        setHoverDate(undefined);
    };

    const updateEndpointTime = (endpoint: "from" | "to", hour: string, minute: string): void => {
        const cur = endpoint === "from" ? fromParsed : toParsed;
        if (!cur) return;
        onChange({ ...value, [endpoint]: `${cur.date}T${hour}:${minute}` });
    };

    return (
        <Popover
            open={Boolean(anchorEl)}
            anchorEl={anchorEl}
            onClose={onClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        >
            <Stack spacing={SPACE.sm} padding={SPACE.md} width={296} maxWidth="calc(100vw - 32px)">
                {presets}
                <Stack direction="row" spacing={SPACE.xs} alignItems="center" className="vsui-cal-range-bar">
                    <ButtonBase
                        disableRipple
                        onClick={() => {
                            setPickingEnd(false);
                            if (fromParsed) setViewYM({ year: fromParsed.year, month: fromParsed.month });
                        }}
                        className={["vsui-cal-range-pill", !pickingEnd && "vsui-active"].filter(Boolean).join(" ")}
                    >
                        <Typography variant="caption" color="text.secondary" component="span">
                            From
                        </Typography>
                        <Typography variant="caption" component="span" noWrap>
                            {fromParsed ? formatDisplayDate(value.from, false) : "Pick start"}
                        </Typography>
                    </ButtonBase>
                    <Icon name="next" size="sm" />
                    <ButtonBase
                        disableRipple
                        onClick={() => {
                            setPickingEnd(true);
                            if (toParsed) setViewYM({ year: toParsed.year, month: toParsed.month });
                        }}
                        className={["vsui-cal-range-pill", pickingEnd && "vsui-active"].filter(Boolean).join(" ")}
                    >
                        <Typography variant="caption" color="text.secondary" component="span">
                            To
                        </Typography>
                        <Typography variant="caption" component="span" noWrap>
                            {toParsed ? formatDisplayDate(value.to, false) : "Pick end"}
                        </Typography>
                    </ButtonBase>
                </Stack>

                <CalendarGrid
                    viewYear={viewYM.year}
                    viewMonth={viewYM.month}
                    onViewChange={(year, month) => setViewYM({ year, month })}
                    rangeStart={fromParsed?.date}
                    rangeEnd={toParsed?.date}
                    hoverDate={pickingEnd ? hoverDate : undefined}
                    onSelectDate={handleDayClick}
                    onHoverDate={d => pickingEnd && setHoverDate(d)}
                />

                {withTime && (fromParsed || toParsed) && (
                    <Stack spacing={SPACE.xs} className="vsui-cal-time-row">
                        {fromParsed && (
                            <TimeSelect
                                label="From time"
                                hour={fromParsed.hour}
                                minute={fromParsed.minute}
                                onChange={(h, m) => updateEndpointTime("from", h, m)}
                            />
                        )}
                        {toParsed && (
                            <TimeSelect
                                label="To time"
                                hour={toParsed.hour}
                                minute={toParsed.minute}
                                onChange={(h, m) => updateEndpointTime("to", h, m)}
                            />
                        )}
                    </Stack>
                )}

                <Stack direction="row" justifyContent="space-between" alignItems="center" className="vsui-cal-footer">
                    <Button
                        size="sm"
                        variant="ghost"
                        disabled={!hasValue}
                        onClick={() => {
                            onChange({ from: "", to: "" });
                            setPickingEnd(false);
                            setHoverDate(undefined);
                        }}
                    >
                        Clear
                    </Button>
                    <Button size="sm" variant="primary" onClick={onClose}>
                        Done
                    </Button>
                </Stack>
            </Stack>
        </Popover>
    );
}
