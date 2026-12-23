import type {CurrencyCode, CurrencyRates} from './currencies'
import {findCurrencyInfo} from './currencies'
import {evaluateDateLine} from './datetime/engine'
import {formatDate, formatDateTime, formatDuration, formatTime} from './datetime/format'
import {DateTimeValue, DateValue, Duration, TimeValue} from './datetime/values'
import {defaultFormatKey, FormatConfig, FormatKey, formatNumber, formatPresets} from './format'
import type {Markup} from './markup'
import {Aggregate, Assignment, createContext} from './nodes'
import {lex} from './parser/lex'
import {parse} from './parser/parser'
import {tokenToVariableName, Varname} from './parser/variables'
import {Header, Nothing, Numbr, Percent, Result} from './results'
import {resolveReference} from './shared'

export {formatPresets, defaultFormatKey}
export type {FormatKey, FormatConfig}

export type Mode = 'numbers' | 'datetime'

export const defaultMode: Mode = 'numbers'

export type HighlightSegment = {
  start: number
  end: number
  tag: string
  /** Resolved value for variables and references, shown next to the token. */
  hint?: string
}

export type EvaluatedLine = {
  expression: string
  /** Formatted result shown in the results column. */
  result: string
  /** Full-precision value, for copying or tooltips. Empty when there is no value. */
  raw: string
  kind: string
  warnings: { start: number, end: number, message: string }[]
  highlight: HighlightSegment[]
  /** For lines such as `total`: how many values above were combined. */
  combined?: number
}

/**
 * Turns quotes in units per US dollar, the way providers publish them (5.66 BRL),
 * into what the evaluator uses: how many dollars one unit of each is worth.
 */
export function ratesFromUsdQuotes(perUsd: Record<string, number>): CurrencyRates {
  const rates = {} as CurrencyRates
  for (const [code, value] of Object.entries(perUsd)) {
    if (typeof value === 'number' && isFinite(value) && value > 0) {
      rates[code.toUpperCase() as CurrencyCode] = 1 / value
    }
  }
  rates['USD' as CurrencyCode] = 1
  return rates
}

const snapshot: { date: string, perUsd: Record<string, number> } = require('./data/rates.json')

/** Rates bundled with the app, used until fresh ones are available. */
export const defaultRates: CurrencyRates = ratesFromUsdQuotes(snapshot.perUsd)
export const defaultRatesDate = snapshot.date

export type EvaluateOptions = {
  mode?: Mode
  formatKey?: FormatKey
  format?: FormatConfig
  rates?: CurrencyRates
  /** Reference instant for `today`, `now`, … (defaults to the current time). */
  now?: Date
}

type LineOutcome = {
  result: Result
  markup: Markup
  warnings: { start: number, end: number, message: string }[]
  isAggregate: boolean
  combined?: number
}

export function evaluateText(text: string, options: EvaluateOptions = {}): EvaluatedLine[] {
  const mode = options.mode || defaultMode
  const format = options.format || formatPresets[options.formatKey || defaultFormatKey]
  const rates = options.rates || defaultRates
  const now = options.now || new Date()

  const answers: Result[] = []
  const lines = text.split(/\r?\n/)
  const knownVars: Varname[] = []
  const vars = new Map<string, Result>()
  const aggregateLines = new Set<number>()

  return lines.map((expression, lineIndex) => {
    const trimmed = expression.trim()

    if (trimmed.startsWith('#')) {
      const title = trimmed.replace(/^#+\s*/, '')
      answers.push(new Header(title))
      return line(expression, title, '', 'header', [], wholeLine(expression, 'header'))
    }

    if (trimmed.startsWith(':')) {
      const desc = trimmed.replace(/^:\s*/, '')
      answers.push(new Nothing())
      return line(expression, desc, '', 'description', [], wholeLine(expression, 'description'))
    }

    if (trimmed.length === 0 || trimmed.startsWith('//')) {
      answers.push(new Nothing())
      const kind = trimmed.length === 0 ? 'nothing' : 'comment'
      return line(expression, '', '', kind, [], wholeLine(expression, 'comment'))
    }

    try {
      let outcome: LineOutcome
      let highlight: HighlightSegment[]
      let warnings: LineOutcome['warnings']

      if (mode === 'datetime') {
        const {result, markup, assignedVariable} = evaluateDateLine(expression, {
          now, format, answers, line: lineIndex, vars, knownVars,
        })
        if (assignedVariable != undefined) knownVars.push(assignedVariable as Varname)
        outcome = {result, markup, warnings: [], isAggregate: false}
        highlight = buildHighlightSegments(expression, markup)
        warnings = []
        addHints(highlight, expression, vars, answers, lineIndex, format, assignedVariable)
      } else {
        const {normalized, map} = normalizeLine(expression, format)
        const [node, parseWarnings] = parse(lex(normalized, knownVars))
        const context = createContext({rates, answers, line: lineIndex, vars, aggregateLines})
        const result = node.evaluate(context)
        if (node instanceof Assignment) {
          knownVars.push(tokenToVariableName(node.variable))
        }
        outcome = {result, markup: node.highlight(), warnings: parseWarnings, isAggregate: node instanceof Aggregate}
        if (node instanceof Aggregate) outcome.combined = node.collect(context).length
        highlight = mapSegmentsToOriginal(buildHighlightSegments(normalized, outcome.markup), map, expression.length)
        warnings = mapWarningsToOriginal(parseWarnings, map, expression.length)
        const assigned = node instanceof Assignment ? tokenToVariableName(node.variable) : undefined
        addHints(highlight, expression, vars, answers, lineIndex, format, assigned)
      }

      answers.push(outcome.result)
      if (outcome.isAggregate) aggregateLines.add(lineIndex)

      const formatted = formatResult(outcome.result, format)
      const kind = outcome.isAggregate ? 'total' : formatted.kind
      const comment = commentSegment(expression)
      if (comment) highlight.push(comment)
      const evaluated = line(expression, formatted.text, formatted.raw, kind, warnings, highlight)
      if (outcome.combined != undefined) evaluated.combined = outcome.combined
      return evaluated
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error'
      answers.push(new Nothing())
      return line(expression, message, '', 'error', [], [])
    }
  })
}

function line(
  expression: string,
  result: string,
  raw: string,
  kind: string,
  warnings: EvaluatedLine['warnings'],
  highlight: HighlightSegment[],
): EvaluatedLine {
  return {expression, result, raw, kind, warnings, highlight}
}

/**
 * Attaches the resolved value to variable and reference tokens so the editor
 * can show what each one stands for. The variable being assigned on this
 * line is skipped.
 */
function addHints(
  segments: HighlightSegment[],
  expression: string,
  vars: Map<string, Result>,
  answers: Result[],
  line: number,
  format: FormatConfig,
  assigned: string | undefined,
) {
  let skippedAssignment = false
  for (const segment of segments) {
    const word = expression.slice(segment.start, segment.end).toLowerCase()
    let value: Result | undefined
    if (segment.tag === 'variable') {
      if (assigned != undefined && !skippedAssignment && word === assigned) {
        skippedAssignment = true
        continue
      }
      value = vars.get(word)
    } else if (segment.tag === 'reference') {
      try {
        value = resolveReference(word, answers, line)
      } catch {
        value = undefined
      }
    }
    if (value == undefined) continue
    const text = formatResult(value, format).text
    if (text) segment.hint = text
  }
}

function wholeLine(expression: string, tag: string): HighlightSegment[] {
  return expression.length > 0 ? [{start: 0, end: expression.length, tag}] : []
}

function commentSegment(expression: string): HighlightSegment | undefined {
  const index = expression.indexOf('//')
  if (index === -1) return undefined
  return {start: index, end: expression.length, tag: 'comment'}
}

function formatResult(result: Result, format: FormatConfig): { text: string, raw: string, kind: string } {
  if (result instanceof Numbr && result.unit) {
    return {
      text: `${formatNumber(result.value, format, {maxDecimals: 6})} ${result.unit.id}`,
      raw: result.value.toString(),
      kind: 'numbr',
    }
  }
  if (result instanceof Numbr) {
    const info = result.currency ? findCurrencyInfo(result.currency) : undefined
    const decimals = info?.dp ?? 2
    const formatted = result.currency
      ? formatNumber(result.value, format, {minDecimals: Math.min(decimals, 2), maxDecimals: decimals})
      : formatNumber(result.value, format, {maxDecimals: 6})
    return {
      text: result.currency ? `${formatted} ${result.currency}` : formatted,
      raw: result.value.toString(),
      kind: 'numbr',
    }
  }
  if (result instanceof Percent) {
    return {
      text: `${formatNumber(result.value, format, {maxDecimals: 6})}%`,
      raw: `${result.value.toString()}%`,
      kind: 'percent',
    }
  }
  if (result instanceof DateValue) {
    const text = formatDate(result, format)
    return {text, raw: formatDate(result, format, false), kind: 'date'}
  }
  if (result instanceof TimeValue) {
    const text = formatTime(result)
    return {text, raw: text, kind: 'time'}
  }
  if (result instanceof DateTimeValue) {
    const text = formatDateTime(result, format)
    return {text, raw: text, kind: 'datetime'}
  }
  if (result instanceof Duration) {
    const text = formatDuration(result, format)
    return {text, raw: text, kind: 'duration'}
  }
  if (result instanceof Header) {
    return {text: result.title, raw: '', kind: 'header'}
  }
  return {text: '', raw: '', kind: 'nothing'}
}

function buildHighlightSegments(text: string, markup?: Markup): HighlightSegment[] {
  if (!markup || markup.length === 0 || text.length === 0) {
    return []
  }
  const mask: (string | undefined)[] = new Array(text.length)
  for (const [start, end, tag] of markup) {
    if (start >= end) continue
    const boundedStart = Math.max(0, Math.min(text.length, start))
    const boundedEnd = Math.max(boundedStart, Math.min(text.length, end))
    for (let i = boundedStart; i < boundedEnd; i++) {
      if (!mask[i]) mask[i] = tag
    }
  }
  const segments: HighlightSegment[] = []
  let index = 0
  while (index < text.length) {
    const tag = mask[index]
    if (!tag) {
      index++
      continue
    }
    let end = index + 1
    while (end < text.length && mask[end] === tag) {
      end++
    }
    segments.push({start: index, end, tag})
    index = end
  }
  return segments
}

/**
 * Rewrites a line written in the selected number format (`1.234,56`) into the
 * canonical `1234.56` form the number lexer expects, keeping a map from
 * normalized indexes back to the original ones for highlighting.
 */
function normalizeLine(line: string, format: FormatConfig): { normalized: string, map: number[] } {
  const map: number[] = []
  if (format.decimal === '.' && format.thousand === ',') {
    for (let i = 0; i < line.length; i++) {
      map.push(i)
    }
    return {normalized: line, map}
  }
  let normalized = ''
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === format.decimal) {
      normalized += '.'
      map.push(i)
      continue
    }
    if (ch === format.thousand) {
      const prev = line[i - 1]
      const next = line[i + 1]
      if (isDigit(prev) && isDigit(next)) {
        continue
      }
    }
    normalized += ch
    map.push(i)
  }
  return {normalized, map}
}

function isDigit(ch: string | undefined): boolean {
  return ch !== undefined && ch >= '0' && ch <= '9'
}

function mapIndexStart(index: number, map: number[], originalLength: number): number {
  if (index <= 0) return 0
  if (index >= map.length) return originalLength
  return map[index]
}

function mapIndexEnd(index: number, map: number[], originalLength: number): number {
  if (index <= 0) return 0
  if (index > map.length) return originalLength
  return map[index - 1] + 1
}

function mapSegmentsToOriginal(segments: HighlightSegment[], map: number[], originalLength: number): HighlightSegment[] {
  if (map.length === 0) return segments
  return segments.map(segment => ({
    start: mapIndexStart(segment.start, map, originalLength),
    end: mapIndexEnd(segment.end, map, originalLength),
    tag: segment.tag,
  }))
}

function mapWarningsToOriginal(
  warnings: { start: number, end: number, message: string }[],
  map: number[],
  originalLength: number,
): { start: number, end: number, message: string }[] {
  if (map.length === 0) return warnings
  return warnings.map(w => ({
    start: mapIndexStart(w.start, map, originalLength),
    end: mapIndexEnd(w.end, map, originalLength),
    message: w.message,
  }))
}
