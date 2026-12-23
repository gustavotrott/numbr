import Big from 'big.js'
import type {FormatConfig} from '../format'
import type {Markup} from '../markup'
import {Varname} from '../parser/variables'
import {Nothing, Numbr, Result} from '../results'
import {resolveReference} from '../shared'
import {keywords, lex, Token, unitOf, weekdays} from './lex'
import {
  DateTimeValue,
  DateValue,
  Duration,
  DurationUnit,
  SECONDS_PER_DAY,
  SECONDS_PER_HOUR,
  TimeValue,
} from './values'

export type DateContext = {
  now: Date
  format: FormatConfig
  answers: Result[]
  line: number
  vars: Map<string, Result>
  knownVars: Varname[]
}

export type DateLineResult = {
  result: Result
  markup: Markup
  assignedVariable?: string
}

/** Evaluates one line of the date & time mode. Throws on invalid expressions. */
export function evaluateDateLine(text: string, ctx: DateContext): DateLineResult {
  let {tokens, markup} = lex(text, ctx.format, ctx.knownVars)
  let p = new Parser(tokens, ctx)
  let assignedVariable: string | undefined

  if (p.is('variable') && p.peek().kind == 'operator' && p.peek().value == '=') {
    assignedVariable = p.current.value.toLowerCase()
    p.next()
    p.next()
  }

  let result = p.parseLine()
  if (assignedVariable != undefined) {
    ctx.vars.set(assignedVariable, result)
  }
  return {result, markup, assignedVariable}
}

class Parser {
  pos = 0

  constructor(
    public tokens: Token[],
    public ctx: DateContext,
  ) {
  }

  get current(): Token {
    return this.tokens[this.pos]
  }

  peek(offset = 1): Token {
    return this.tokens[Math.min(this.pos + offset, this.tokens.length - 1)]
  }

  next() {
    if (this.pos < this.tokens.length - 1) this.pos++
  }

  eof() {
    return this.current.kind == 'eof'
  }

  is(kind: Token['kind'], ...values: string[]) {
    return this.current.kind == kind && (values.length == 0 || values.includes(this.current.value))
  }

  isKeyword(...names: string[]) {
    return this.current.kind == 'word' && names.includes(keywords[this.current.value])
  }

  isUnit() {
    return this.current.kind == 'word' && unitOf(this.current.value) != undefined
  }

  /** Skips words that carry no meaning (notes around the calculation). */
  skipNoise() {
    while (this.current.kind == 'word' && this.isNoiseWord()) {
      this.next()
    }
  }

  isNoiseWord() {
    let w = this.current.value
    if (unitOf(w) != undefined) return false
    if (weekdays[w] != undefined) return false
    let k = keywords[w]
    if (k == undefined) return true
    return k == 'at' || k == 'and' || k == 'this'
  }

  parseLine(): Result {
    this.skipNoise()
    if (this.eof()) return new Nothing()
    let value = this.expression()
    return value
  }

  expression(): Result {
    let value = this.sum()
    this.skipNoise()
    if (this.isKeyword('in') && this.peekUnitAfterIn()) {
      this.next()
      let unit = unitOf(this.current.value)!
      this.next()
      value = convert(value, unit)
    }
    return value
  }

  peekUnitAfterIn(): boolean {
    let t = this.peek()
    return t.kind == 'word' && unitOf(t.value) != undefined
  }

  sum(): Result {
    let left = this.product()
    while (true) {
      this.skipNoise()
      if (this.is('operator', '+')) {
        this.next()
        left = add(left, this.product())
      } else if (this.is('operator', '-')) {
        this.next()
        left = subtract(left, this.product())
      } else {
        return left
      }
    }
  }

  product(): Result {
    let left = this.unary()
    while (true) {
      this.skipNoise()
      if (this.is('operator', '*')) {
        this.next()
        left = multiply(left, this.unary())
      } else if (this.is('operator', '/')) {
        this.next()
        left = divide(left, this.unary())
      } else {
        return left
      }
    }
  }

  unary(): Result {
    this.skipNoise()
    if (this.is('operator', '-')) {
      this.next()
      return negate(this.unary())
    }
    if (this.is('operator', '+')) {
      this.next()
      return this.unary()
    }
    return this.atom()
  }

  atom(): Result {
    this.skipNoise()
    let t = this.current

    if (this.eof()) {
      throw new Error('Expected a date, time, duration or number.')
    }

    if (t.kind == 'bracket' && t.value == '(') {
      this.next()
      let value = this.expression()
      this.skipNoise()
      if (this.is('bracket', ')')) this.next()
      return this.withTrailingTime(value)
    }

    if (t.kind == 'bracket') {
      this.next()
      return this.atom()
    }

    if (t.kind == 'date') {
      this.next()
      let {year, month, day} = t.date!
      return this.withTrailingTime(new DateValue(year, month, day))
    }

    if (t.kind == 'time') {
      this.next()
      return new TimeValue(t.seconds!)
    }

    if (t.kind == 'variable') {
      this.next()
      let value = this.ctx.vars.get(t.value.toLowerCase())
      if (value == undefined) throw new Error(`Variable "${t.value}" is not defined yet.`)
      return value
    }

    if (t.kind == 'reference') {
      this.next()
      return resolveReference(t.value, this.ctx.answers, this.ctx.line)
    }

    if (t.kind == 'number' || (this.isKeyword('a') && this.peekIsUnit())) {
      return this.durationOrNumber()
    }

    if (t.kind == 'word') {
      return this.keyword()
    }

    if (t.kind == 'operator' && t.value == '=') {
      this.next()
      return this.atom()
    }

    throw new Error(`Unexpected "${t.value}".`)
  }

  peekIsUnit(): boolean {
    let t = this.peek()
    return t.kind == 'word' && unitOf(t.value) != undefined
  }

  /** `3 days`, `1 hour 30 minutes`, `2 weeks ago`, or a plain number. */
  durationOrNumber(): Result {
    let amount = this.amount()
    this.skipNoise()
    if (!this.isUnit()) {
      return new Numbr(Big(amount))
    }
    let duration = Duration.of(amount, unitOf(this.current.value)!)
    this.next()

    // Juxtaposed durations: `1 hour 30 minutes`, `1h 30m`.
    while (true) {
      this.skipNoise()
      let isAmount = this.current.kind == 'number' || (this.isKeyword('a') && this.peekIsUnit())
      if (!isAmount) break
      let next = this.peek()
      if (this.current.kind == 'number' && !(next.kind == 'word' && unitOf(next.value) != undefined)) break
      let more = this.amount()
      this.skipNoise()
      duration = duration.add(Duration.of(more, unitOf(this.current.value)!))
      this.next()
    }

    this.skipNoise()
    if (this.isKeyword('ago')) {
      this.next()
      return subtract(this.anchorFor(duration), duration)
    }
    return duration
  }

  amount(): number {
    let t = this.current
    this.next()
    if (t.kind == 'number') return t.number!
    return 1 // `a day`, `an hour`
  }

  /** `today` for whole-day durations, `now` otherwise. */
  anchorFor(duration: Duration): DateValue | DateTimeValue {
    return duration.isWholeDays ? this.today() : this.now()
  }

  today(): DateValue {
    return DateValue.fromDate(this.ctx.now)
  }

  now(): DateTimeValue {
    return DateTimeValue.fromDate(this.ctx.now)
  }

  keyword(): Result {
    let t = this.current
    let k = keywords[t.value]

    if (weekdays[t.value] != undefined) {
      this.next()
      return this.withTrailingTime(this.weekday(weekdays[t.value], 0))
    }

    switch (k) {
      case 'today':
        this.next()
        return this.withTrailingTime(this.today())
      case 'now':
        this.next()
        return this.now()
      case 'tomorrow':
        this.next()
        return this.withTrailingTime(this.today().addDays(1))
      case 'yesterday':
        this.next()
        return this.withTrailingTime(this.today().addDays(-1))
      case 'noon':
        this.next()
        return new TimeValue(12 * SECONDS_PER_HOUR)
      case 'midnight':
        this.next()
        return new TimeValue(0)
      case 'next':
      case 'last': {
        this.next()
        this.skipNoise()
        let direction: 1 | -1 = k == 'next' ? 1 : -1
        let w = this.current.value
        if (weekdays[w] != undefined) {
          this.next()
          return this.withTrailingTime(this.weekday(weekdays[w], direction))
        }
        let unit = unitOf(w)
        if (unit != undefined) {
          this.next()
          return this.withTrailingTime(add(this.today(), Duration.of(direction, unit)) as DateValue)
        }
        throw new Error(`Expected a weekday or unit after "${t.value}".`)
      }
      case 'in': {
        // `in 3 days` → today + 3 days
        this.next()
        let value = this.durationOrNumber()
        if (value instanceof Duration) {
          return add(this.anchorFor(value), value)
        }
        return value
      }
    }

    // Unknown word in operand position: ignore it and keep going.
    this.next()
    return this.atom()
  }

  /** Nearest weekday: direction 0 = today or later, 1 = strictly after today, -1 = strictly before. */
  weekday(target: number, direction: -1 | 0 | 1): DateValue {
    let today = this.today()
    let delta = (target - today.weekday + 7) % 7
    if (direction == 1 && delta == 0) delta = 7
    if (direction == -1) delta = delta == 0 ? -7 : delta - 7
    return today.addDays(delta)
  }

  /** `20/10/1988 10:00`, `tomorrow at 9am`: a date followed by a time becomes a datetime. */
  withTrailingTime(value: Result): Result {
    this.skipNoise()
    if (value instanceof DateValue && this.current.kind == 'time') {
      let seconds = this.current.seconds!
      this.next()
      return value.withTime(seconds)
    }
    if (value instanceof DateValue && this.isKeyword('noon', 'midnight')) {
      let seconds = keywords[this.current.value] == 'noon' ? 12 * SECONDS_PER_HOUR : 0
      this.next()
      return value.withTime(seconds)
    }
    return value
  }
}

// --- Arithmetic -------------------------------------------------------------

function describe(v: Result): string {
  let kind = (v as any).kind
  switch (kind) {
    case 'date': return 'a date'
    case 'time': return 'a time'
    case 'datetime': return 'a date and time'
    case 'duration': return 'a duration'
    case 'numbr': return 'a number'
  }
  return 'a value'
}

function toNumber(v: Result): number | undefined {
  return v instanceof Numbr ? +v.value : undefined
}

function addDurationToDate(date: DateValue, d: Duration): DateValue | DateTimeValue {
  let shifted = date.addMonths(d.months).addWorkdays(d.workdays)
  if (d.seconds % SECONDS_PER_DAY == 0) {
    return shifted.addDays(d.seconds / SECONDS_PER_DAY)
  }
  return shifted.withTime(0).addSeconds(d.seconds)
}

function addDurationToDateTime(dt: DateTimeValue, d: Duration): DateTimeValue {
  let date = dt.date.addMonths(d.months).addWorkdays(d.workdays)
  return date.withTime(dt.seconds).addSeconds(d.seconds)
}

function addDurationToTime(t: TimeValue, d: Duration): TimeValue {
  if (d.months != 0) throw new Error('Cannot add months or years to a time of day.')
  if (d.workdays != 0) throw new Error('Cannot add business days to a time of day.')
  return TimeValue.normalized(t.seconds + t.dayOffset * SECONDS_PER_DAY + d.seconds)
}

export function add(a: Result, b: Result): Result {
  if (a instanceof Nothing) return b
  if (b instanceof Nothing) return a

  if (a instanceof Duration && b instanceof Duration) return a.add(b)
  if (a instanceof DateValue && b instanceof Duration) return addDurationToDate(a, b)
  if (a instanceof Duration && b instanceof DateValue) return addDurationToDate(b, a)
  if (a instanceof DateTimeValue && b instanceof Duration) return addDurationToDateTime(a, b)
  if (a instanceof Duration && b instanceof DateTimeValue) return addDurationToDateTime(b, a)
  if (a instanceof TimeValue && b instanceof Duration) return addDurationToTime(a, b)
  if (a instanceof Duration && b instanceof TimeValue) return addDurationToTime(b, a)

  // A time added to a time is treated as adding a duration (10:00 + 1:30).
  if (a instanceof TimeValue && b instanceof TimeValue) return addDurationToTime(a, new Duration(0, b.seconds))
  if (a instanceof DateValue && b instanceof TimeValue) return a.withTime(0).addSeconds(b.seconds)
  if (a instanceof TimeValue && b instanceof DateValue) return b.withTime(0).addSeconds(a.seconds)
  if (a instanceof DateTimeValue && b instanceof TimeValue) return a.addSeconds(b.seconds)
  if (a instanceof TimeValue && b instanceof DateTimeValue) return b.addSeconds(a.seconds)

  if (a instanceof Numbr && b instanceof Numbr) return new Numbr(a.value.add(b.value))

  // A bare number next to a duration is read as days (today + 3).
  if (a instanceof Numbr && !(b instanceof Numbr)) return add(Duration.of(+a.value, 'day'), b)
  if (b instanceof Numbr && !(a instanceof Numbr)) return add(a, Duration.of(+b.value, 'day'))

  throw new Error(`Cannot add ${describe(a)} and ${describe(b)}.`)
}

export function subtract(a: Result, b: Result): Result {
  if (a instanceof Nothing) return negate(b)
  if (b instanceof Nothing) return a

  if (a instanceof Duration && b instanceof Duration) return a.add(b.negate())
  if (b instanceof Duration) return add(a, b.negate())

  if (a instanceof DateValue && b instanceof DateValue) {
    return new Duration(0, (a.epochDays - b.epochDays) * SECONDS_PER_DAY, undefined, 0,
      {from: b.epochDays, to: a.epochDays})
  }
  if ((a instanceof DateValue || a instanceof DateTimeValue) && (b instanceof DateValue || b instanceof DateTimeValue)) {
    let as = a instanceof DateValue ? a.withTime(0).epochSeconds : a.epochSeconds
    let bs = b instanceof DateValue ? b.withTime(0).epochSeconds : b.epochSeconds
    let days = (seconds: number) => Math.floor(seconds / SECONDS_PER_DAY)
    return new Duration(0, as - bs, undefined, 0, {from: days(bs), to: days(as)})
  }
  if (a instanceof TimeValue && b instanceof TimeValue) {
    return new Duration(0, (a.seconds + a.dayOffset * SECONDS_PER_DAY) - (b.seconds + b.dayOffset * SECONDS_PER_DAY))
  }
  if (a instanceof DateTimeValue && b instanceof TimeValue) return a.addSeconds(-b.seconds)

  if (a instanceof Numbr && b instanceof Numbr) return new Numbr(a.value.minus(b.value))
  if (b instanceof Numbr && !(a instanceof Numbr)) return subtract(a, Duration.of(+b.value, 'day'))

  throw new Error(`Cannot subtract ${describe(b)} from ${describe(a)}.`)
}

export function multiply(a: Result, b: Result): Result {
  let na = toNumber(a), nb = toNumber(b)
  if (a instanceof Duration && nb != undefined) return a.scale(nb)
  if (b instanceof Duration && na != undefined) return b.scale(na)
  if (na != undefined && nb != undefined) return new Numbr((a as Numbr).value.mul((b as Numbr).value))
  throw new Error(`Cannot multiply ${describe(a)} by ${describe(b)}.`)
}

export function divide(a: Result, b: Result): Result {
  let na = toNumber(a), nb = toNumber(b)
  if (nb === 0) throw new Error('Division by zero.')
  if (a instanceof Duration && nb != undefined) return a.scale(1 / nb)
  if (a instanceof Duration && b instanceof Duration) {
    if (a.workdays != 0 || b.workdays != 0) throw new Error('Cannot divide by business days.')
    if (b.approximateSeconds == 0) throw new Error('Division by zero.')
    return new Numbr(Big(a.approximateSeconds / b.approximateSeconds))
  }
  if (na != undefined && nb != undefined) return new Numbr((a as Numbr).value.div((b as Numbr).value))
  throw new Error(`Cannot divide ${describe(a)} by ${describe(b)}.`)
}

export function negate(a: Result): Result {
  if (a instanceof Duration) return a.negate()
  if (a instanceof Numbr) return new Numbr(a.value.mul(-1))
  if (a instanceof Nothing) return a
  throw new Error(`Cannot negate ${describe(a)}.`)
}

export function convert(a: Result, unit: DurationUnit): Result {
  if (a instanceof Duration) {
    let converted = a.withUnit(unit)
    converted.amountIn(unit) // Throws when the conversion makes no sense.
    return converted
  }
  if (a instanceof TimeValue) return new Duration(0, a.seconds + a.dayOffset * SECONDS_PER_DAY).withUnit(unit)
  if (a instanceof Numbr) return Duration.of(+a.value, unit)
  throw new Error(`Cannot convert ${describe(a)} to ${unit}s.`)
}
