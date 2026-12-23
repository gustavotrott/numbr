import {findCurrencyCode} from '../currencies'
import {findUnit, normalizeUnitWord} from '../units'
import {
  Assignment,
  Binary,
  Conversion,
  Currency,
  Fraction,
  Nil,
  Node,
  Percentage,
  Reference,
  Aggregate,
  FunctionCall,
  Unary,
  Unit,
  Value,
  Variable
} from '../nodes'
import {operators} from '../operators'
import {Kind, Token} from './lex'

export type Warning = {
  start: number
  end: number
  message: string
}

class Parser {
  pos = 0
  current: Token
  previous: Token | undefined
  words: Token[] = []

  warnings: Warning[] = []

  constructor(public stream: Token[]) {
    this.current = stream[0]
  }

  next(): void {
    if (this.pos < this.stream.length - 1) {
      this.pos++
    } else {
      return
    }
    this.previous = this.current
    this.current = this.stream[this.pos]
    if (this.previous.kind == 'word') {
      this.words.push(this.previous)
    } else {
      this.words = []
    }
  }

  skip(): void {
    while (this.stream[this.pos].kind == 'word') {
      this.words.push(this.stream[this.pos])
      this.pos++
    }
    this.current = this.stream[this.pos]
  }

  eof(): boolean {
    return this.current.kind == 'eof'
  }

  is(kind: Kind, ...values: string[]): boolean {
    return this.current.kind == kind && (values.includes(this.current.value) || values.length == 0)
  }

  isNext(kind: Kind, ...values: string[]): boolean {
    let token = this.stream[this.pos + 1]
    return token.kind == kind && (values.includes(token.value) || values.length == 0)
  }
}

export function parse(tokens: Token[]): [Node, Warning[]] {
  let p = new Parser(tokens)
  return [assignment(p), p.warnings]
}

function assignment(p: Parser): Node {
  if (p.is('variable') && p.isNext('operator', '=')) {
    let variable = p.current
    p.next()
    let op = p.current
    p.next()
    let rhs = expression(p)
    return new Assignment(op, variable, rhs)
  }
  return expression(p)
}

function expression(p: Parser): Node {
  p.skip()

  let node: Node = multiplication(p)
  while (p.is('operator')) {
    let op = p.current
    let wordsBeforeOp = p.words.length

    p.next()
    if (p.eof()) return node

    if (operators.into.has(op.value)) {
      // Conversion
      if (p.is('word')) {
        let target = toUnit(p.current) || toCurrency(p.current)
        p.next()
        if (target != undefined) {
          node = new Conversion(op, node, target)
        }
        p.skip()
      }
    } else if (operators.of.has(op.value)) {
      // Fraction
      if (wordsBeforeOp > 0) {
        // Forbid words before of operator.
        p.skip()
        continue
      }
      let rhs = multiplication(p)
      node = new Fraction(op, node, rhs)
    } else if (operators.addition.has(op.value)) {
      // Addition
      p.skip()
      let rhs = multiplication(p)
      node = new Binary(op, node, rhs)
    } else if (operators.multiplication.has(op.value)) {
      // Multiplication
      p.skip()
      let rhs = power(p)
      node = new Binary(op, node, rhs)
    }
  }
  return node
}

function multiplication(p: Parser): Node {
  let node: Node = power(p)
  while (p.is('operator', ...operators.multiplication)) {
    let op = p.current
    p.next()
    p.skip()
    if (p.eof()) return node
    let rhs = power(p)
    node = new Binary(op, node, rhs)
  }
  return node
}

function power(p: Parser): Node {
  let node: Node = unary(p)
  if (p.is('operator', '^')) {
    let op = p.current
    p.next()
    p.skip()
    let rhs = power(p)
    node = new Binary(op, node, rhs)
  }
  return node
}

function unary(p: Parser): Node {
  if (p.is('operator', '-', '−', '+')) {
    let token = p.current
    p.next()
    p.skip()
    return new Unary(token, unary(p))
  }
  return primary(p)
}

function primary(p: Parser): Node {
  if (p.is('bracket', '(')) {
    p.next()
    p.skip()
    let node = expression(p)
    if (p.is('bracket', ')')) {
      p.next()
      p.skip()
      if (p.eof()) return node
    }
    return node
  }
  return number(p)
}

function toCurrency(token: Token | undefined): Currency | undefined {
  if (token == undefined) {
    return undefined
  }
  if (toUnit(token)) return undefined
  let code = findCurrencyCode(token.value)
  if (code) {
    return new Currency(token)
  }
  return undefined
}

/** `cup` is a unit; `CUP`, the Cuban peso. */
function toUnit(token: Token): Unit | undefined {
  if (token.kind != 'word' || findUnit(normalizeUnitWord(token.value)) == undefined) return undefined
  if (token.value.length > 2 && token.value == token.value.toUpperCase() && findCurrencyCode(token.value)) return undefined
  return new Unit(token)
}

function number(p: Parser): Node {
  if (p.current.kind == 'number') {
    let currency = toCurrency(p.words.length > 0 ? p.words[p.words.length - 1] : undefined)
    let node = new Value(p.current, currency)
    p.next()
    currency = toCurrency(p.current)
    if (currency) node.currency = currency
    else if (!node.currency) node.unit = toUnit(p.current)
    p.skip()
    return node
  }
  if (p.is('variable')) {
    let currency = toCurrency(p.words.length > 0 ? p.words[p.words.length - 1] : undefined)
    let node: Node = new Variable(p.current)
    p.next()
    let target = toCurrency(p.current) || currency || toUnit(p.current)
    if (target) node = new Conversion(undefined, node, target)
    p.skip()
    return node
  }
  if (p.is('percentage')) {
    let node = new Percentage(p.current)
    p.next()
    p.skip()
    return node
  }
  if (p.is('reference')) {
    let currency = toCurrency(p.words.length > 0 ? p.words[p.words.length - 1] : undefined)
    let node: Node = new Reference(p.current)
    p.next()
    let target = toCurrency(p.current) || currency || toUnit(p.current)
    if (target) node = new Conversion(undefined, node, target)
    p.skip()
    return node
  }
  if (p.is('operator', ...operators.aggregate)) {
    let node = new Aggregate(p.current)
    p.next()
    p.skip()
    return node
  }
  if (p.is('function')) {
    let name = p.current
    p.next()
    if (p.is('bracket', '(')) {
      p.next()
      p.skip()
      let arg = expression(p)
      if (p.is('bracket', ')')) {
        p.next()
      }
      p.skip()
      return new FunctionCall(name, arg)
    }
    p.skip()
    return new Nil()
  }

  // Looks like unexpected token. Let's eat and ignore it.
  p.next()
  if (p.eof()) return new Nil()
  return expression(p)
}
