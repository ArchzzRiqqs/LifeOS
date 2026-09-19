export function toISODate(date: Date): string {
    return date.toISOString().slice(0, 10)
}

export function addDays(date: Date, days: number): Date {
    const result = new Date(date)
    result.setDate(result.getDate() + days)
    return result
}

export function isSameDay(a: Date, b: Date): boolean {
    return toISODate(a) === toISODate(b)
}

export function isSameMonth(a: Date, b: Date): boolean {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
}

function startOfWeek(date: Date, weekStartsOn: 0 | 1 = 1): Date {
    const day = date.getDay()
    const diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn
    return addDays(date, -diff)
}

export function getMonthMatrix(year: number, month: number): Date[] {
    const first = new Date(year, month, 1)
    const gridStart = startOfWeek(first, 1)
    return Array.from({ length: 42 }, (_, i) => addDays(gridStart, i))
}

export function getWeekDates(date: Date): Date[] {
    const start = startOfWeek(date, 1)
    return Array.from({ length: 7 }, (_, i) => addDays(start, i))
}

export const WEEKDAY_LABELS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

export const MONTH_LABELS = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]