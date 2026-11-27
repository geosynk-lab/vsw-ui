export const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

export const MONTH_NAMES = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
] as const;

export const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

export interface ParsedIsoDate {
    date: string;
    year: number;
    month: number; // 0-11
    day: number;
    hour: string;
    minute: string;
}

export interface CalendarCell {
    iso: string;
    day: number;
    inMonth: boolean;
    isToday: boolean;
}

const pad = (n: number): string => String(n).padStart(2, "0");

export function isoLocalDate(d: Date): string {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function isoLocalDateTime(d: Date): string {
    return `${isoLocalDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function formatIsoDate(year: number, month: number, day: number): string {
    return `${year}-${pad(month + 1)}-${pad(day)}`;
}

export function parseIso(value: string): ParsedIsoDate | null {
    if (!value) return null;
    const [datePart, timePart = ""] = value.split("T");
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(datePart);
    if (!m) return null;
    const year = Number(m[1]);
    const month = Number(m[2]) - 1;
    const day = Number(m[3]);
    if (month < 0 || month > 11 || day < 1 || day > 31) return null;
    const tm = /^(\d{2}):(\d{2})/.exec(timePart);
    return {
        date: datePart,
        year,
        month,
        day,
        hour: tm ? tm[1] : "09",
        minute: tm ? tm[2] : "00",
    };
}

export function formatDisplayDate(value: string, withTime: boolean): string {
    const parsed = parseIso(value);
    if (!parsed) return value;
    const base = `${pad(parsed.day)} ${MONTH_SHORT[parsed.month]} ${parsed.year}`;
    return withTime ? `${base}, ${parsed.hour}:${parsed.minute}` : base;
}

export function isDateDisabled(dateIso: string, min?: string, max?: string): boolean {
    const minDay = min?.slice(0, 10);
    const maxDay = max?.slice(0, 10);
    if (minDay && dateIso < minDay) return true;
    if (maxDay && dateIso > maxDay) return true;
    return false;
}

export function addMonths(year: number, month: number, delta: number): { year: number; month: number } {
    const total = year * 12 + month + delta;
    return { year: Math.floor(total / 12), month: ((total % 12) + 12) % 12 };
}

export function buildMonthCells(year: number, month: number): CalendarCell[] {
    const todayIso = isoLocalDate(new Date());
    const firstDow = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prev = addMonths(year, month, -1);
    const daysInPrev = new Date(prev.year, prev.month + 1, 0).getDate();
    const next = addMonths(year, month, 1);

    const cells: CalendarCell[] = [];
    for (let i = firstDow - 1; i >= 0; i -= 1) {
        const day = daysInPrev - i;
        const iso = formatIsoDate(prev.year, prev.month, day);
        cells.push({ iso, day, inMonth: false, isToday: iso === todayIso });
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
        const iso = formatIsoDate(year, month, day);
        cells.push({ iso, day, inMonth: true, isToday: iso === todayIso });
    }
    let nextDay = 1;
    while (cells.length < 42) {
        const iso = formatIsoDate(next.year, next.month, nextDay);
        cells.push({ iso, day: nextDay, inMonth: false, isToday: iso === todayIso });
        nextDay += 1;
    }
    return cells;
}

export function daysAgoRange(days: number, withTime: boolean): { from: string; to: string } {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - days);
    return withTime
        ? { from: isoLocalDateTime(start), to: isoLocalDateTime(end) }
        : { from: isoLocalDate(start), to: isoLocalDate(end) };
}

export function thisMonthRange(withTime: boolean): { from: string; to: string } {
    const end = new Date();
    const start = new Date(end.getFullYear(), end.getMonth(), 1, 0, 0);
    return withTime
        ? { from: isoLocalDateTime(start), to: isoLocalDateTime(end) }
        : { from: isoLocalDate(start), to: isoLocalDate(end) };
}

export const HOURS = Array.from({ length: 24 }, (_v, i) => pad(i));
export const MINUTES = Array.from({ length: 60 }, (_v, i) => pad(i));
