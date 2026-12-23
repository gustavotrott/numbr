import {currencySigns} from '../currencies'
import {allOperators, constants, functions, operators} from '../operators'
import {findCommentStart, findDescriptionColon, isReferenceWord} from '../shared'
import {compoundUnitLength, findUnit} from '../units'
import {findVars, Varname} from './variables'

const EOF = ''

export type Kind = 'number'
  | 'percentage'
  | 'variable'
  | 'reference'
  | 'function'
  | 'word'
  | 'operator'
  | 'bracket'
  | 'eof'

export type Token = { kind: Kind, value: string, start: number, end: number }

export function lex(code: string, vars: Varname[] = []) {
  let chars = [...code]
  let comment = findCommentStart(chars)
  if (comment != -1) {
    chars = chars.slice(0, comment)
  }

  let l = new Lexer(chars, findVars(chars.join(''), vars))

  let colon = findDescriptionColon(l.code)
  if (colon != -1) {
    l.start = l.end = colon + 1
  }

  let e = l.code.indexOf('=', l.end)
  if (e != -1) {
    let s = l.end
    while (l.code[s] == ' ') {
      s++
    }
    while (l.code[e - 1] == ' ') {
      e--
    }

    let value = l.code.slice(s, e).join('')
    if (/^\p{L}[_ \p{L}\p{N}]*$/ui.test(value)) {
      l.tokens.push({kind: 'variable', value, start: s, end: e})
      l.start = l.end = e
    }
  }

  let state: State | null = root
  while (state) {
    state = state(l)
  }
  l.tokens.push({kind: 'eof', value: '', start: l.start, end: l.end})
  return l.tokens
}

class Lexer {
  start = 0
  end = 0
  tokens: Token[] = []

  constructor(
    public code: string[],
    public vars: Map<number, number>,
  ) {
  }

  next() {
    let ch = this.end < this.code.length ? this.code[this.end] : EOF
    this.end++
    return ch
  }

  backup() {
    this.end--
  }

  peek() {
    let ch = this.next()
    this.backup()
    return ch
  }

  word() {
    return this.code.slice(this.start, this.end).join('')
  }

  emit(tag: Kind) {
    let word = this.word()
    let lower = word.toLowerCase()
    if (tag == 'word') {
      if (operators.aggregate.has(lower)) {
        // Aggregates only make sense at the start of an expression
        // (or right after `name =`), otherwise `min` / `count` are plain words.
        if (this.onlyWordsSoFar()) {
          tag = 'operator'
          word = lower
        }
      } else if (allOperators.has(lower)) {
        tag = 'operator'
        word = lower
      } else if (isReferenceWord(lower)) {
        tag = 'reference'
        word = lower
      } else if (constants[lower] != undefined) {
        tag = 'number'
        word = lower
      } else if (functions.has(lower) && this.peekNonSpace() == '(') {
        tag = 'function'
        word = lower
      }
    }
    this.tokens.push({kind: tag, value: word, start: this.start, end: this.end})
    this.start = this.end
  }

  onlyWordsSoFar() {
    let t = this.tokens
    if (t.length >= 2 && t[0].kind == 'variable' && t[1].kind == 'operator' && t[1].value == '=') {
      t = t.slice(2)
    }
    return t.every(token => token.kind == 'word')
  }

  peekNonSpace() {
    let i = this.end
    while (i < this.code.length && this.code[i] == ' ') i++
    return i < this.code.length ? this.code[i] : EOF
  }

  drop() {
    this.start = this.end
  }

  accept(valid: RegExp) {
    if (valid.test(this.next())) {
      return true
    }
    this.backup()
    return false
  }

  acceptRun(valid: RegExp) {
    while (valid.test(this.next())) {
    }
    this.backup()
  }
}

type State = (l: Lexer) => State | null

function root(l: Lexer) {
  let ch = l.next()

  if (ch == EOF) {
    return null
  }

  let varEnd = l.vars.get(l.start)
  if (varEnd != undefined) {
    l.end = varEnd
    l.emit('variable')
    return root
  }

  if ((ch == 'R' || ch == 'r') && l.peek() == '$') {
    l.next()
    l.emit('word')
    return root
  }

  if ('0' <= ch && ch <= '9') {
    l.backup()
    return number
  }

  if (ch == '💯') {
    l.emit('number')
    return root
  }

  if (ch == '.') {
    if (/[0-9]/.test(l.peek())) {
      l.backup()
      return number
    }
    l.emit('word')
    return root
  }

  if ('()'.includes(ch)) {
    l.emit('bracket')
    return root
  }

  if ('+-−*/%^='.includes(ch)) {
    l.emit('operator')
    return root
  }

  if ('×'.includes(ch)) {
    l.emit('operator')
    return root
  }

  if (ch == 'ƒ') {
    if (l.accept(/ы/)) {
      scanNumber(l)
      l.emit('variable')
      return root
    }
    l.emit('word')
    return root
  }

  if (ch == '⟦') {
    let ch: string
    while ((ch = l.next()) != EOF) {
      if (ch == '⟧') {
        l.emit('reference')
        return root
      }
    }
    l.emit('word')
    return root
  }

  if (currencySigns.has(ch)) {
    l.emit('word')
    return root
  }

  if (isAlphabetic(ch)) {
    l.backup()
    return word
  }

  l.drop() // Spaces and other symbols.
  return root
}

function number(l: Lexer) {
  scanNumber(l)
  if (l.accept(/%/)) {
    l.emit('percentage')
  } else {
    l.emit('number')
  }
  return root
}

function word(l: Lexer) {
  let compound = compoundUnitLength(l.code.slice(l.start, l.start + 6).join(''))
  if (compound > 0) {
    l.end = l.start + compound
    l.emit('word')
    return root
  }
  while (isAlphabetic(l.next())) {
  }
  l.backup()
  // `prev2`, `line10`: references may end with digits.
  if (/^(prev|previous|line)$/i.test(l.word()) && /[0-9]/.test(l.peek())) {
    l.acceptRun(/[0-9]/)
  }
  l.emit('word')
  return root
}

function scanNumber(l: Lexer) {
  let digits = /[0-9]/
  l.acceptRun(digits)
  while (l.accept(/[\s,'_]/)) {
    if (l.accept(digits)) {
      l.acceptRun(digits)
    } else {
      l.backup()
      break
    }
  }
  if (l.accept(/\./)) {
    l.acceptRun(digits)
  }
  // `5k` is five thousand, but `5km` and `5kg` are units.
  let suffix = l.code.slice(l.end).join('').match(/^\p{L}+/u)
  if (suffix && suffix[0].length > 1 && findUnit(suffix[0])) return
  l.accept(/[kM]/)
}

function isAlphabetic(r: string) {
  return r === '_' || /\p{Alphabetic}/u.test(r)
}
