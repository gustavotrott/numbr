import {FormatConfig, formatNumber, pad2} from '../format'
import {
  DateTimeValue,
  DateValue,
  Duration,
  DurationUnit,
  SECONDS_PER_DAY,
  SECONDS_PER_HOUR,
  SECONDS_PER_MINUTE,
  TimeValue,
} from './values'

const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export function formatDate(d: DateValue, format: FormatConfig, withWeekday = true): string {
  let parts = format.dateOrder == 'mdy'
    ? [pad2(d.month), pad2(d.day), d.year]
    : [pad2(d.day), pad2(d.month), d.year]
  let text = parts.join('/')
  return withWeekday ? `${text} (${weekdayNames[d.weekday].slice(0, 3)})` : text
}

export function formatTime(t: TimeValue): string {
  let h = Math.floor(t.seconds / SECONDS_PER_HOUR)
  let m = Math.floor((t.seconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE)
  let s = Math.round(t.seconds % SECONDS_PER_MINUTE)
  let text = `${pad2(h)}:${pad2(m)}` + (s != 0 ? `:${pad2(s)}` : '')
  if (t.dayOffset != 0) {
    let n = Math.abs(t.dayOffset)
    text += ` (${t.dayOffset > 0 ? '+' : '-'}${n} day${n == 1 ? '' : 's'})`
  }
  return text
}

export function formatDateTime(dt: DateTimeValue, format: FormatConfig): string {
  return `${formatDate(dt.date, format, false)} ${formatTime(dt.time)} (${weekdayNames[dt.date.weekday].slice(0, 3)})`
}

function plural(n: number, unit: DurationUnit): string {
  let name = unit == 'workday' ? 'business day' : unit
  return Math.abs(n) == 1 ? name : `${name}s`
}

export function formatDuration(d: Duration, format: FormatConfig): string {
  if (d.unit != undefined) {
    let amount = d.amountIn(d.unit)
    return `${formatNumber(amount, format, {maxDecimals: 2})} ${plural(amount, d.unit)}`
  }

  if (d.isZero) return '0 seconds'

  if (d.workdays != 0) {
    let text = `${formatNumber(d.workdays, format, {maxDecimals: 2})} ${plural(d.workdays, 'workday')}`
    let rest = new Duration(d.months, d.seconds)
    return rest.isZero ? text : `${formatDuration(rest, format)} ${text}`
  }

  let negative = d.months < 0 || (d.months == 0 && d.seconds < 0)
  let months = Math.abs(d.months)
  let seconds = Math.abs(d.seconds)
  // Mixed signs (1 month - 3 days) are shown as-is, component by component.
  let mixed = (d.months > 0 && d.seconds < 0) || (d.months < 0 && d.seconds > 0)

  let parts: string[] = []
  let push = (n: number, unit: DurationUnit) => {
    if (n != 0) parts.push(`${formatNumber(n, format, {maxDecimals: 2})} ${plural(n, unit)}`)
  }

  let years = Math.trunc(months / 12)
  push(years, 'year')
  push(months - years * 12, 'month')

  if (mixed) {
    seconds = d.seconds
  }
  let sign = mixed && seconds < 0 ? -1 : 1
  seconds = Math.abs(seconds)
  let days = Math.floor(seconds / SECONDS_PER_DAY)
  seconds -= days * SECONDS_PER_DAY
  let hours = Math.floor(seconds / SECONDS_PER_HOUR)
  seconds -= hours * SECONDS_PER_HOUR
  let minutes = Math.floor(seconds / SECONDS_PER_MINUTE)
  seconds -= minutes * SECONDS_PER_MINUTE
  push(days * sign, 'day')
  push(hours * sign, 'hour')
  push(minutes * sign, 'minute')
  push(Math.round(seconds * 1000) / 1000 * sign, 'second')

  let text = parts.join(' ')
  return negative && !mixed ? `-${text}` : text
}
