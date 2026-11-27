import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import * as React from "react";

import {
    addMonths,
    buildMonthCells,
    isDateDisabled,
    MONTH_NAMES,
    MONTH_SHORT,
    WEEKDAYS,
} from "./calendarUtils";
import { Icon } from "../../icons";
import { SPACE } from "../../tokens";
import { IconButton } from "../IconButton";

type CalendarView = "day" | "month" | "year";

export interface CalendarGridProps {
    viewYear: number;
    viewMonth: number;
    onViewChange: (year: number, month: number) => void;
    /** Single selected ISO date (`YYYY-MM-DD`). */
    selectedDate?: string;
    /** Range start/end (`YYYY-MM-DD`). */
    rangeStart?: string;
    rangeEnd?: string;
    hoverDate?: string;
    minDate?: string;
    maxDate?: string;
    onSelectDate: (dateIso: string) => void;
    onHoverDate?: (dateIso: string | undefined) => void;
}

/** MUI-X-style month/year/day calendar grid supporting single dates and continuous range bands. */
export function CalendarGrid({
    viewYear,
    viewMonth,
    onViewChange,
    selectedDate,
    rangeStart,
    rangeEnd,
    hoverDate,
    minDate,
    maxDate,
    onSelectDate,
    onHoverDate,
}: CalendarGridProps): React.ReactElement {
    const [view, setView] = React.useState<CalendarView>("day");
    const gridRef = React.useRef<HTMLDivElement>(null);

    const cells = React.useMemo(() => buildMonthCells(viewYear, viewMonth), [viewYear, viewMonth]);
    const currentYear = new Date().getFullYear();
    const years = React.useMemo(() => {
        const minY = Math.min(currentYear - 25, viewYear - 5);
        const maxY = Math.max(currentYear + 10, viewYear + 5);
        return Array.from({ length: maxY - minY + 1 }, (_v, i) => minY + i);
    }, [currentYear, viewYear]);

    const stepMonth = (delta: number): void => {
        const next = addMonths(viewYear, viewMonth, delta);
        onViewChange(next.year, next.month);
    };

    const previewing = Boolean(rangeStart && !rangeEnd && hoverDate);
    let bandStart: string | undefined;
    let bandEnd: string | undefined;
    if (rangeStart && rangeEnd) {
        [bandStart, bandEnd] = rangeStart <= rangeEnd ? [rangeStart, rangeEnd] : [rangeEnd, rangeStart];
    } else if (rangeStart && hoverDate) {
        [bandStart, bandEnd] = rangeStart <= hoverDate ? [rangeStart, hoverDate] : [hoverDate, rangeStart];
    } else if (rangeStart) {
        bandStart = rangeStart;
        bandEnd = rangeStart;
    }

    const handleGridKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
        const stepMap: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
        const step = stepMap[e.key];
        if (!step || !gridRef.current) return;
        const buttons = Array.from(gridRef.current.querySelectorAll<HTMLButtonElement>(".vsui-cal-day:not(:disabled)"));
        const idx = buttons.indexOf(document.activeElement as HTMLButtonElement);
        if (idx < 0) return;
        e.preventDefault();
        const target = buttons[idx + step];
        if (target) target.focus();
        else stepMonth(step > 0 ? 1 : -1);
    };

    return (
        <Stack spacing={SPACE.sm} className="vsui-cal">
            <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={SPACE.xs}>
                <ButtonBase
                    disableRipple
                    onClick={() => setView(v => (v === "day" ? "year" : "day"))}
                    aria-label={view === "day" ? "Switch to year and month view" : "Switch to day view"}
                    className="vsui-cal-ym-btn"
                >
                    <Typography variant="subtitle2">
                        {`${MONTH_NAMES[viewMonth]} ${viewYear}`}
                    </Typography>
                    <Icon name={view === "day" ? "expand" : "collapse"} size="sm" />
                </ButtonBase>
                <Stack direction="row" spacing={SPACE.xs}>
                    <IconButton icon="previous" label="Previous month" size="sm" onClick={() => stepMonth(-1)} />
                    <IconButton icon="next" label="Next month" size="sm" onClick={() => stepMonth(1)} />
                </Stack>
            </Stack>

            {view === "year" && (
                <Box className="vsui-cal-ym-grid" role="listbox" aria-label="Year">
                    {years.map(y => (
                        <ButtonBase
                            key={y}
                            disableRipple
                            role="option"
                            aria-selected={y === viewYear}
                            onClick={() => {
                                onViewChange(y, viewMonth);
                                setView("month");
                            }}
                            className={["vsui-cal-ym-opt", y === viewYear && "vsui-selected"].filter(Boolean).join(" ")}
                        >
                            {y}
                        </ButtonBase>
                    ))}
                </Box>
            )}

            {view === "month" && (
                <Box className="vsui-cal-ym-grid" role="listbox" aria-label="Month">
                    {MONTH_SHORT.map((m, idx) => (
                        <ButtonBase
                            key={m}
                            disableRipple
                            role="option"
                            aria-selected={idx === viewMonth}
                            onClick={() => {
                                onViewChange(viewYear, idx);
                                setView("day");
                            }}
                            className={["vsui-cal-ym-opt", idx === viewMonth && "vsui-selected"].filter(Boolean).join(" ")}
                        >
                            {m}
                        </ButtonBase>
                    ))}
                </Box>
            )}

            {view === "day" && (
                <Box
                    ref={gridRef}
                    role="grid"
                    aria-label={`${MONTH_NAMES[viewMonth]} ${viewYear}`}
                    onKeyDown={handleGridKeyDown}
                    onMouseLeave={() => onHoverDate?.(undefined)}
                >
                    <div className="vsui-cal-weekdays" role="row">
                        {WEEKDAYS.map(d => (
                            <Typography key={d} variant="caption" color="text.secondary" role="columnheader" className="vsui-cal-wd">
                                {d}
                            </Typography>
                        ))}
                    </div>
                    <div className="vsui-cal-days" role="rowgroup">
                        {cells.map(c => {
                            const disabled = isDateDisabled(c.iso, minDate, maxDate);
                            const isSingleSelected = selectedDate === c.iso;
                            const isStart = Boolean(bandStart && c.iso === bandStart);
                            const isEnd = Boolean(bandEnd && c.iso === bandEnd);
                            const inBand = Boolean(bandStart && bandEnd && c.iso >= bandStart && c.iso <= bandEnd);
                            const isEndpoint = isSingleSelected || isStart || isEnd;

                            const cellClasses = [
                                "vsui-cal-cell",
                                inBand && "vsui-cal-in-range",
                                previewing && inBand && "vsui-cal-range-preview",
                                isStart && "vsui-cal-range-start",
                                isEnd && "vsui-cal-range-end",
                            ]
                                .filter(Boolean)
                                .join(" ");

                            const dayClasses = [
                                "vsui-cal-day",
                                !c.inMonth && "vsui-cal-outside",
                                c.isToday && "vsui-cal-today",
                                isEndpoint && "vsui-selected",
                            ]
                                .filter(Boolean)
                                .join(" ");

                            return (
                                <div key={c.iso} role="gridcell" aria-selected={isEndpoint} className={cellClasses}>
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        aria-label={c.iso}
                                        aria-current={c.isToday ? "date" : undefined}
                                        onClick={() => onSelectDate(c.iso)}
                                        onMouseEnter={() => onHoverDate?.(c.iso)}
                                        className={dayClasses}
                                    >
                                        {c.day}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </Box>
            )}
        </Stack>
    );
}
