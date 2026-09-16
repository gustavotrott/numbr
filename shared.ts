import {referencePattern} from './operators'
import {Header, Nothing, Result} from './results'

/**
 * Finds the colon that separates a leading description from the expression,
 * e.g. `Rent: 1200`. A colon between two digits (`10:30`) is part of a time
 * and never counts as a description separator.
 */
export function findDescriptionColon(chars: string[]): number {
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] != ':') continue
    let prev = chars[i - 1]
    let next = chars[i + 1]
    if (isDigit(prev) && isDigit(next)) continue
    return i
  }
  return -1
}

/** Returns the index where a `//` comment starts, or -1. */
export function findCommentStart(chars: string[]): number {
  for (let i = 0; i < chars.length - 1; i++) {
    if (chars[i] == '/' && chars[i + 1] == '/') return i
  }
  return -1
}

function isDigit(ch: string | undefined): boolean {
  return ch != undefined && ch >= '0' && ch <= '9'
}

export function isReferenceWord(word: string): boolean {
  return referencePattern.test(word)
}

/**
 * Resolves `prev`, `prevN` and `lineN` against the answers of previous lines.
 * `prev` walks back over empty lines, headers and descriptions to the nearest
 * line that produced a value. `lineN` is 1-based, as shown in the editor gutter.
 */
export function resolveReference(word: string, answers: Result[], line: number): Result {
  let m = referencePattern.exec(word)
  if (!m) throw new Error(`Unknown reference "${word}".`)
  let base = m[1].toLowerCase()
  let n = m[2] == '' ? 1 : parseInt(m[2], 10)

  if (base == 'line') {
    if (m[2] == '') throw new Error('Use lineN, e.g. line3, to reference a line.')
    if (n < 1 || n > line) {
      throw new Error(`line${n} must reference a line above the current one (line ${line + 1}).`)
    }
    return valueOf(answers[n - 1], `line${n}`)
  }

  if (n < 1) throw new Error('prev must be followed by a positive number.')
  let remaining = n
  for (let i = line - 1; i >= 0; i--) {
    let a = answers[i]
    if (a == undefined || a instanceof Nothing || a instanceof Header) continue
    remaining--
    if (remaining == 0) return a
  }
  throw new Error(`There is no result ${n} line${n == 1 ? '' : 's'} above.`)
}

function valueOf(result: Result | undefined, name: string): Result {
  if (result == undefined || result instanceof Nothing || result instanceof Header) {
    throw new Error(`${name} has no value.`)
  }
  return result
}
