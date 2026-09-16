import {Result} from '../results'

export const SECONDS_PER_MINUTE = 60
export const SECONDS_PER_HOUR = 3600
export const SECONDS_PER_DAY = 86400
export const SECONDS_PER_WEEK = 7 * SECONDS_PER_DAY

/** A calendar date without a time component. */
export class DateValue implements Result {
  kind: 'date' = 'date'

  constructor(
    public year: number,
    public month: number, // 1-12
    public day: number,   // 1-31
  ) {
  }

  /** Days since the Unix epoch, computed in UTC so DST never interferes. */
  get epochDays(): number {
    return Math.round(Date.UTC(this.year, this.month - 1, this.day) / 1000 / SECONDS_PER_DAY)
  }

  /** 0 = Sunday … 6 = Saturday. */
  get weekday(): number {
    return new Date(Date.UTC(this.year, this.month - 1, this.day)).getUTCDay()
  }

  static fromEpochDays(days: number): DateValue {
    let d = new Date(days * SECONDS_PER_DAY * 1000)
    return new DateValue(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate())
  }

  static fromDate(d: Date): DateValue {
    return new DateValue(d.getFullYear(), d.getMonth() + 1, d.getDate())
  }

  addMonths(months: number): DateValue {
    let total = this.year * 12 + (this.month - 1) + months
    let year = Math.floor(total / 12)
    let month = total - year * 12 + 1
    let day = Math.min(this.day, daysInMonth(year, month))
    return new DateValue(year, month, day)
  }

  addDays(days: number): DateValue {
    return DateValue.fromEpochDays(this.epochDays + days)
  }

  withTime(seconds: number): DateTimeValue {
    return new DateTimeValue(this.year, this.month, this.day, seconds)
  }
}

/** A clock time (seconds since midnight). `dayOffset` records wrap-around, e.g. 23:00 + 2h. */
export class TimeValue implements Result {
  kind: 'time' = 'time'

  constructor(
    public seconds: number,
    public dayOffset = 0,
  ) {
  }

  static fromDate(d: Date): TimeValue {
    return new TimeValue(d.getHours() * SECONDS_PER_HOUR + d.getMinutes() * SECONDS_PER_MINUTE + d.getSeconds())
  }

  static normalized(seconds: number): TimeValue {
    let dayOffset = Math.floor(seconds / SECONDS_PER_DAY)
    return new TimeValue(seconds - dayOffset * SECONDS_PER_DAY, dayOffset)
  }
}

/** A date with a time of day. */
export class DateTimeValue implements Result {
  kind: 'datetime' = 'datetime'

  constructor(
    public year: number,
    public month: number,
    public day: number,
    public seconds: number, // seconds since midnight
  ) {
  }

  get date(): DateValue {
    return new DateValue(this.year, this.month, this.day)
  }

  get time(): TimeValue {
    return new TimeValue(this.seconds)
  }

  /** Seconds since the Unix epoch (UTC arithmetic, DST-free). */
  get epochSeconds(): number {
    return this.date.epochDays * SECONDS_PER_DAY + this.seconds
  }

  static fromEpochSeconds(seconds: number): DateTimeValue {
    let days = Math.floor(seconds / SECONDS_PER_DAY)
    let date = DateValue.fromEpochDays(days)
    return date.withTime(seconds - days * SECONDS_PER_DAY)
  }

  static fromDate(d: Date): DateTimeValue {
    return DateValue.fromDate(d).withTime(TimeValue.fromDate(d).seconds)
  }

  addMonths(months: number): DateTimeValue {
    return this.date.addMonths(months).withTime(this.seconds)
  }

  addSeconds(seconds: number): DateTimeValue {
    return DateTimeValue.fromEpochSeconds(this.epochSeconds + seconds)
  }
}

export type DurationUnit = 'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'year'

export const unitSeconds: Record<Exclude<DurationUnit, 'month' | 'year'>, number> = {
  second: 1,
  minute: SECONDS_PER_MINUTE,
  hour: SECONDS_PER_HOUR,
  day: SECONDS_PER_DAY,
  week: SECONDS_PER_WEEK,
}

/** Average lengths used only when converting month/year durations to fixed units. */
export const AVERAGE_DAYS_PER_MONTH = 30.436875
export const AVERAGE_DAYS_PER_YEAR = 365.2425

/**
 * A span of time. Months and years are kept apart from seconds because their
 * length depends on the calendar (`today + 1 month`). `unit` is set when the
 * user asked for a specific display unit (`… in hours`).
 */
export class Duration implements Result {
  kind: 'duration' = 'duration'

  constructor(
    public months: number,
    public seconds: number,
    public unit?: DurationUnit,
  ) {
  }

  static of(amount: number, unit: DurationUnit): Duration {
    if (unit == 'month') return new Duration(amount, 0)
    if (unit == 'year') return new Duration(amount * 12, 0)
    return new Duration(0, amount * unitSeconds[unit])
  }

  get isZero(): boolean {
    return this.months == 0 && this.seconds == 0
  }

  /** True when the span is a whole number of days (no hours/minutes/seconds). */
  get isWholeDays(): boolean {
    return this.seconds % SECONDS_PER_DAY == 0
  }

  add(other: Duration): Duration {
    return new Duration(this.months + other.months, this.seconds + other.seconds, this.unit || other.unit)
  }

  negate(): Duration {
    return new Duration(-this.months, -this.seconds, this.unit)
  }

  scale(factor: number): Duration {
    return new Duration(this.months * factor, this.seconds * factor, this.unit)
  }

  /** Approximate total in seconds, using average month length. */
  get approximateSeconds(): number {
    return this.months * AVERAGE_DAYS_PER_MONTH * SECONDS_PER_DAY + this.seconds
  }

  /** Amount expressed in `unit` (approximate for months/years when seconds are involved and vice versa). */
  amountIn(unit: DurationUnit): number {
    if (unit == 'month') {
      return this.months + this.seconds / (AVERAGE_DAYS_PER_MONTH * SECONDS_PER_DAY)
    }
    if (unit == 'year') {
      return this.months / 12 + this.seconds / (AVERAGE_DAYS_PER_YEAR * SECONDS_PER_DAY)
    }
    return this.approximateSeconds / unitSeconds[unit]
  }

  withUnit(unit: DurationUnit): Duration {
    return new Duration(this.months, this.seconds, unit)
  }
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

export function isValidDate(year: number, month: number, day: number): boolean {
  return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month)
}
