import Big from 'big.js'
import {apply, divide, multiply} from './apply'
import {
  CurrencyCode,
  CurrencyRates,
  findCurrencyCode,
  findCurrencyInfo,
} from './currencies'
import {Markup} from './markup'
import {aggregateKinds, constants} from './operators'
import {Token} from './parser/lex'
import {tokenToVariableName} from './parser/variables'
import {Header, Nothing, Numbr, Percent, Result} from './results'
import {resolveReference} from './shared'
import {convertUnit, findUnit, normalizeUnitWord, UnitInfo} from './units'

export type Context = {
  rates: CurrencyRates
  /** Results of the previous lines, indexed by line. */
  answers: Result[]
  /** Zero-based index of the line being evaluated. */
  line: number
  /** Variables assigned on previous lines, keyed by lowercase name. */
  vars: Map<string, Result>
  /** Lines whose result came from an aggregate (`sum`, `avg`, …); they are skipped by later aggregates. */
  aggregateLines: Set<number>
}

export function createContext(partial: Partial<Context> = {}): Context {
  return {
    rates: partial.rates || {} as CurrencyRates,
    answers: partial.answers || [],
    line: partial.line || 0,
    vars: partial.vars || new Map(),
    aggregateLines: partial.aggregateLines || new Set(),
  }
}

export interface Node {
  evaluate(ctx: Context): Result

  highlight(): Markup

  toString(): string
}

export class Currency implements Node {
  kind: 'currency' = 'currency'

  constructor(
    public token: Token,
  ) {
  }

  evaluate(ctx: Context): Result {
    return new Nothing()
  }

  toCurrencyCode(): CurrencyCode | undefined {
    return findCurrencyCode(this.token.value)
  }

  highlight() {
    let name: string | undefined
    let code = this.toCurrencyCode()
    if (code) {
      name = findCurrencyInfo(code)?.name
    }
    let markup: Markup = []
    markup.push([this.token.start, this.token.end, 'currency', name])
    return markup
  }

  toString() {
    return this.toCurrencyCode() || '???'
  }
}

export class Unit implements Node {
  kind: 'unit' = 'unit'

  constructor(
    public token: Token,
  ) {
  }

  evaluate(ctx: Context): Result {
    return new Nothing()
  }

  toUnit(): UnitInfo | undefined {
    return findUnit(normalizeUnitWord(this.token.value))
  }

  highlight() {
    let markup: Markup = []
    markup.push([this.token.start, this.token.end, 'unit', this.toUnit()?.name])
    return markup
  }

  toString() {
    return this.toUnit()?.id || '???'
  }
}

export class Nil implements Node {
  kind: 'nil' = 'nil'

  evaluate(ctx: Context): Result {
    return new Nothing()
  }

  highlight() {
    return []
  }

  toString() {
    return 'nil'
  }
}

export class Value implements Node {
  kind: 'value' = 'value'

  constructor(
    public value: Token,
    public currency?: Currency,
    public unit?: Unit,
  ) {
  }

  evaluate(ctx: Context): Result {
    let s = this.value.value
    let multiplier = 1
    if (/k$/.test(s)) multiplier = 1e3
    if (/M$/.test(s)) multiplier = 1e6
    if (s == '💯') s = '100'
    if (constants[s.toLowerCase()] != undefined) s = constants[s.toLowerCase()]

    s = s.replace(/[\s,'_]/g, '')
      .replace(/k$/, '')
      .replace(/M$/, '')
    return new Numbr(Big(s).mul(multiplier), this.currency?.toCurrencyCode(), this.unit?.toUnit())
  }

  highlight() {
    let markup: Markup = []
    markup.push([this.value.start, this.value.end, 'number'])
    markup.push(...this.currency?.highlight() || [])
    markup.push(...this.unit?.highlight() || [])
    return markup
  }

  toString() {
    return this.value.value + (this.currency?.toString() || '') + (this.unit?.toString() || '')
  }
}

export class Percentage implements Node {
  kind: 'percentage' = 'percentage'

  constructor(
    public value: Token,
  ) {
  }

  evaluate(ctx: Context): Result {
    let s = this.value.value.substring(0, this.value.value.length - 1)
    return new Percent(Big(s))
  }

  highlight() {
    let markup: Markup = []
    markup.push([this.value.start, this.value.end - 1, 'number'])
    markup.push([this.value.end - 1, this.value.end, 'operator'])
    return markup
  }

  toString() {
    return this.value.value
  }
}

export class Aggregate implements Node {
  kind: 'aggregate' = 'aggregate'

  constructor(
    public token: Token,
  ) {
  }

  get name() {
    return aggregateKinds[this.token.value.toLowerCase()] || 'sum'
  }

  /** Collects the numeric results above this line, up to the nearest header. */
  collect(ctx: Context): Numbr[] {
    let values: Numbr[] = []
    for (let i = ctx.line - 1; i >= 0; i--) {
      let a = ctx.answers[i]
      if (a instanceof Header) break
      if (ctx.aggregateLines.has(i)) continue
      if (a instanceof Numbr) values.push(a)
    }
    return values.reverse()
  }

  evaluate(ctx: Context): Result {
    let values = this.collect(ctx)
    let rates = ctx.rates
    let name = this.name

    if (name == 'count') {
      return new Numbr(Big(values.length))
    }
    if (values.length == 0) {
      return new Nothing()
    }

    let sum = values.reduce((acc, v) => apply((x, y) => x.add(y), acc, v, rates), new Numbr(Big(0)))
    switch (name) {
      case 'sum':
        return sum
      case 'avg':
        return sum.with(sum.value.div(values.length))
      case 'min':
        return values.reduce((acc, v) => apply((x, y) => x.lt(y) ? x : y, acc, v, rates))
      case 'max':
        return values.reduce((acc, v) => apply((x, y) => x.gt(y) ? x : y, acc, v, rates))
      case 'median': {
        let last = values.find(v => v.unit) || values[values.length - 1]
        let converted = values
          .map(v => last.unit ? apply((_x, y) => y, last, v, rates).value : apply((x, _y) => x, v, last, rates).value)
          .sort((a, b) => a.cmp(b))
        let mid = Math.floor(converted.length / 2)
        let median = converted.length % 2 == 1
          ? converted[mid]
          : converted[mid - 1].add(converted[mid]).div(2)
        return last.with(median)
      }
    }
    return new Nothing()
  }

  highlight() {
    let markup: Markup = []
    markup.push([this.token.start, this.token.end, 'operator'])
    return markup
  }

  toString() {
    return this.token.value
  }
}

export class FunctionCall implements Node {
  kind: 'function' = 'function'

  constructor(
    public name: Token,
    public arg: Node,
  ) {
  }

  evaluate(ctx: Context): Result {
    let a = this.arg.evaluate(ctx)
    let fn = this.name.value.toLowerCase()
    let compute = (v: Big): Big => {
      switch (fn) {
        case 'sqrt':
          if (v.lt(0)) throw new Error('sqrt of a negative number.')
          return v.sqrt()
        case 'abs':
          return v.abs()
        case 'round':
          return v.round(0, Big.roundHalfUp)
        case 'floor':
          return v.round(0, Big.roundDown)
        case 'ceil':
          return v.round(0, Big.roundUp)
        case 'trunc':
          return v.round(0, 0)
      }
      throw new Error(`Unknown function ${fn}.`)
    }
    if (a instanceof Numbr) {
      return a.with(compute(a.value))
    }
    if (a instanceof Percent) {
      return new Percent(compute(a.value))
    }
    return new Nothing()
  }

  highlight() {
    let markup: Markup = []
    markup.push([this.name.start, this.name.end, 'function'])
    markup.push(...this.arg.highlight())
    return markup
  }

  toString() {
    return `${this.name.value}(${this.arg.toString()})`
  }
}

export class Unary implements Node {
  kind: 'unary' = 'unary'

  constructor(
    public op: Token,
    public node: Node,
  ) {
  }

  evaluate(ctx: Context): Result {
    let v = this.node.evaluate(ctx)

    if (this.op.value == '-' || this.op.value == '−') {
      if (v instanceof Numbr) {
        return v.with(v.value.mul(-1))
      }
      if (v instanceof Percent) {
        return new Percent(v.value.mul(-1))
      }
    }

    return v
  }

  highlight() {
    let markup: Markup = []
    markup.push([this.op.start, this.op.end, 'operator'])
    markup.push(...this.node.highlight())
    return markup
  }

  toString() {
    return `${this.op.value}(${this.node.toString()})`
  }
}

export class Binary implements Node {
  kind: 'binary' = 'binary'

  constructor(
    public op: Token,
    public left: Node,
    public right: Node,
  ) {
  }

  evaluate(ctx: Context): Result {
    let rates = ctx.rates
    let a = this.left.evaluate(ctx)
    let b = this.right.evaluate(ctx)

    if (b instanceof Nothing) {
      return a
    }

    switch (this.op.value) {
      case '+':
        if (a instanceof Numbr && b instanceof Numbr) {
          return apply((x, y) => x.add(y), a, b, rates)
        }
        if (a instanceof Numbr && b instanceof Percent) {
          return a.with(a.value.mul(Big(1).add(b.value.div(100))))
        }
        if (a instanceof Percent && b instanceof Percent) {
          return new Percent(a.value.add(b.value))
        }
        if (a instanceof Percent && b instanceof Numbr) {
          return new Nothing()
        }
        break

      case '-':
      case '−':
        if (a instanceof Numbr && b instanceof Numbr) {
          return apply((x, y) => x.minus(y), a, b, rates)
        }
        if (a instanceof Numbr && b instanceof Percent) {
          return a.with(a.value.mul(Big(1).minus(b.value.div(100))))

        }
        if (a instanceof Percent && b instanceof Numbr) {
          return new Nothing()
        }
        if (a instanceof Percent && b instanceof Percent) {
          return new Percent(a.value.minus(b.value))
        }
        break

      case '*':
      case 'x':
      case 'х':
      case '×':
        if (a instanceof Numbr && b instanceof Numbr) {
          return multiply(a, b, rates)
        }
        if (a instanceof Numbr && b instanceof Percent) {
          return a.with(a.value.mul(b.value).div(100))
        }
        if (a instanceof Percent && b instanceof Numbr) {
          return new Percent(a.value.mul(b.value))
        }
        if (a instanceof Percent && b instanceof Percent) {
          return new Percent(a.value.mul(b.value))
        }
        break

      case '/':
        if (a instanceof Numbr && b instanceof Numbr) {
          return divide(a, b, rates)
        }
        if (a instanceof Numbr && b instanceof Percent) {
          return new Nothing()
        }
        if (a instanceof Percent && b instanceof Numbr) {
          return new Percent(a.value.div(b.value))
        }
        if (a instanceof Percent && b instanceof Percent) {
          return new Percent(a.value.div(b.value))
        }
        break

      case '%':
        if (a instanceof Numbr && b instanceof Numbr) {
          return apply((x, y) => x.mod(y), a, b, rates)
        }
        if (a instanceof Numbr && b instanceof Percent) {
          return new Nothing()
        }
        if (a instanceof Percent && b instanceof Numbr) {
          return new Nothing()
        }
        if (a instanceof Percent && b instanceof Percent) {
          return new Percent(a.value.mod(b.value))
        }
        break

      case '^':
        if (a instanceof Numbr && b instanceof Numbr) {
          if (b.unit) throw new Error(`Cannot raise to ${b.unit.name}.`)
          return apply((x, y) => x.pow(+y), a, b, rates)
        }
        if (a instanceof Numbr && b instanceof Percent) {
          return new Nothing()
        }
        if (a instanceof Percent && b instanceof Numbr) {
          return new Nothing()
        }
        if (a instanceof Percent && b instanceof Percent) {
          return new Percent(a.value.pow(+b.value))
        }
        break
    }
    return new Nothing()
  }

  highlight() {
    let markup: Markup = []
    markup.push([this.op.start, this.op.end, 'operator'])
    markup.push(...this.left.highlight())
    markup.push(...this.right.highlight())
    return markup
  }

  toString() {
    return `(${this.left.toString()} ${this.op.value} ${this.right.toString()})`
  }
}

export class Conversion implements Node {
  kind: 'conversion' = 'conversion'

  constructor(
    public op: Token | undefined,
    public node: Node,
    public currency: Currency | Unit,
  ) {
  }

  evaluate(ctx: Context): Result {
    let rates = ctx.rates
    let a = this.node.evaluate(ctx)

    if (this.currency instanceof Unit) {
      let unit = this.currency.toUnit()
      if (!(a instanceof Numbr) || unit == undefined) return a
      if (a.currency) throw new Error(`Cannot convert ${a.currency} to ${unit.name}.`)
      return new Numbr(a.unit ? convertUnit(a.value, a.unit, unit) : a.value, undefined, unit)
    }

    let currencyCode = this.currency.toCurrencyCode()

    if (a instanceof Numbr) {
      if (a.unit) throw new Error(`Cannot convert ${a.unit.name} to ${currencyCode}.`)
      if (a.currency == undefined) {
        return new Numbr(a.value, currencyCode)
      }
      if (currencyCode == undefined) {
        return a
      }
      if (rates[a.currency] == undefined || rates[currencyCode] == undefined) {
        throw new Error(`No currency rates for ${a.currency}/${currencyCode}.`)
      }
      return new Numbr(a.value.mul(rates[a.currency]).div(rates[currencyCode]), currencyCode)
    }

    if (a instanceof Percent) {
      return new Percent(a.value)
    }

    return new Nothing()
  }

  highlight() {
    let markup: Markup = []
    if (this.op) markup.push([this.op.start, this.op.end, 'operator'])
    markup.push(...this.node.highlight())
    markup.push(...this.currency.highlight())
    return markup
  }

  toString() {
    return `(${this.node.toString()} ${this.op?.value} ${this.currency.toString()})`
  }
}

export class Fraction implements Node {
  kind: 'fraction' = 'fraction'

  constructor(
    public op: Token,
    public left: Node,
    public right: Node,
  ) {
  }

  evaluate(ctx: Context): Result {
    let a = this.left.evaluate(ctx)
    let b = this.right.evaluate(ctx)

    if (a instanceof Numbr && b instanceof Numbr) {
      return b.with(b.value.mul(a.value).div(100))
    }
    if (a instanceof Percent && b instanceof Numbr) {
      return b.with(b.value.mul(a.value).div(100))
    }
    if (a instanceof Percent && b instanceof Percent) {
      return new Percent(b.value.mul(a.value).div(100))
    }

    return new Nothing()
  }

  highlight() {
    let markup: Markup = []
    markup.push([this.op.start, this.op.end, 'operator'])
    markup.push(...this.left.highlight())
    markup.push(...this.right.highlight())
    return markup
  }

  toString() {
    return `(${this.left.toString()} ${this.op.value} ${this.right.toString()})`
  }
}

export class Assignment implements Node {
  kind: 'assignment' = 'assignment'

  constructor(
    public op: Token,
    public variable: Token,
    public node: Node,
  ) {
  }

  evaluate(ctx: Context): Result {
    let a = this.node.evaluate(ctx)
    ctx.vars.set(tokenToVariableName(this.variable), a)
    return a
  }

  highlight() {
    let markup: Markup = []
    markup.push([this.variable.start, this.variable.end, 'variable'])
    markup.push([this.op.start, this.op.end, 'operator'])
    markup.push(...this.node.highlight())
    return markup
  }

  toString() {
    return `(${this.variable.value} ${this.op.value} ${this.node.toString()})`
  }
}

export class Variable implements Node {
  kind: 'variable' = 'variable'

  constructor(
    public token: Token,
  ) {
  }

  evaluate(ctx: Context): Result {
    let result = ctx.vars.get(tokenToVariableName(this.token))
    if (result == undefined) {
      throw new Error(`Variable "${this.token.value}" is not defined yet.`)
    }
    return result
  }

  highlight() {
    let markup: Markup = []
    markup.push([this.token.start, this.token.end, 'variable'])
    return markup
  }

  toString() {
    return this.token.value
  }
}

export class Reference implements Node {
  kind: 'reference' = 'reference'

  constructor(
    public token: Token,
  ) {
  }

  evaluate(ctx: Context): Result {
    return resolveReference(this.token.value, ctx.answers, ctx.line)
  }

  highlight() {
    let markup: Markup = []
    markup.push([this.token.start, this.token.end, 'reference'])
    return markup
  }

  toString() {
    return this.token.value
  }
}
