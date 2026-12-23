import type {FormatConfig} from '../format'
import type {Markup, Tag} from '../markup'
import {findVars, Varname} from '../parser/variables'
import {findCommentStart, findDescriptionColon, isReferenceWord} from '../shared'
import {DurationUnit, isValidDate} from './values'

export type Kind = 'number' | 'date' | 'time' | 'word' | 'operator' | 'bracket' | 'variable' | 'reference' | 'eof'

export type Token = {
  kind: Kind
  value: string
  start: number
  end: number
  /** Parsed date parts for `date` tokens. */
  date?: { year: number, month: number, day: number }
  /** Seconds since midnight for `time` tokens. */
  seconds?: number
  /** Numeric value for `number` tokens. */
  number?: number
}

const unitAliases: Record<string, DurationUnit> = {}
function unit(unit: DurationUnit, ...aliases: string[]) {
  for (let a of aliases) unitAliases[a] = unit
}
unit('second', 's', 'sec', 'secs', 'second', 'seconds', 'seg', 'segs', 'segundo', 'segundos')
unit('minute', 'm', 'min', 'mins', 'minute', 'minutes', 'minuto', 'minutos')
unit('hour', 'h', 'hr', 'hrs', 'hour', 'hours', 'hora', 'horas')
unit('day', 'd', 'day', 'days', 'dia', 'dias')
unit('workday', 'workday', 'workdays', 'weekdays')
unit('week', 'w', 'wk', 'wks', 'week', 'weeks', 'semana', 'semanas')
unit('month', 'mo', 'mos', 'month', 'months', 'mes', 'mês', 'meses')
unit('year', 'y', 'yr', 'yrs', 'year', 'years', 'ano', 'anos')

export function unitOf(word: string): DurationUnit | undefined {
  return unitAliases[word.toLowerCase()]
}

const monthNames: Record<string, number> = {}
function month(n: number, ...names: string[]) {
  for (let name of names) monthNames[name] = n
}
month(1, 'jan', 'january', 'janeiro')
month(2, 'feb', 'february', 'fev', 'fevereiro')
month(3, 'mar', 'march', 'março', 'marco')
month(4, 'apr', 'april', 'abr', 'abril')
month(5, 'may', 'mai', 'maio')
month(6, 'jun', 'june', 'junho')
month(7, 'jul', 'july', 'julho')
month(8, 'aug', 'august', 'ago', 'agosto')
month(9, 'sep', 'sept', 'september', 'set', 'setembro')
month(10, 'oct', 'october', 'out', 'outubro')
month(11, 'nov', 'november', 'novembro')
month(12, 'dec', 'december', 'dez', 'dezembro')

/** Month names that are also ordinary words; they need an explicit year to count as a date. */
const ambiguousMonths = new Set(['ago', 'set', 'out', 'may', 'mar'])

export const keywords: Record<string, string> = {
  now: 'now', agora: 'now',
  today: 'today', hoje: 'today',
  tomorrow: 'tomorrow', amanhã: 'tomorrow', amanha: 'tomorrow',
  yesterday: 'yesterday', ontem: 'yesterday',
  noon: 'noon', 'meio-dia': 'noon',
  midnight: 'midnight', 'meia-noite': 'midnight',
  next: 'next', próximo: 'next', proximo: 'next', próxima: 'next', proxima: 'next',
  last: 'last', último: 'last', ultimo: 'last', última: 'last', ultima: 'last', passado: 'last', passada: 'last',
  this: 'this', este: 'this', esta: 'this',
  ago: 'ago', atrás: 'ago', atras: 'ago',
  in: 'in', em: 'in', daqui: 'in',
  to: 'in', as: 'in',
  at: 'at', às: 'at',
  and: 'and', e: 'and',
  a: 'a', an: 'a', one: 'a', um: 'a', uma: 'a',
  x: 'x',
}

export const weekdays: Record<string, number> = {
  sunday: 0, sun: 0, domingo: 0, dom: 0,
  monday: 1, mon: 1, segunda: 1, 'segunda-feira': 1, seg: 1,
  tuesday: 2, tue: 2, tues: 2, terça: 2, terca: 2, 'terça-feira': 2, 'terca-feira': 2, ter: 2,
  wednesday: 3, wed: 3, quarta: 3, 'quarta-feira': 3, qua: 3,
  thursday: 4, thu: 4, thurs: 4, quinta: 4, 'quinta-feira': 4, qui: 4,
  friday: 5, fri: 5, sexta: 5, 'sexta-feira': 5, sex: 5,
  saturday: 6, sat: 6, sábado: 6, sabado: 6, sab: 6,
}

export type LexResult = {
  tokens: Token[]
  markup: Markup
}

const monthPattern = Object.keys(monthNames).sort((a, b) => b.length - a.length).join('|')

export function lex(code: string, format: FormatConfig, vars: Varname[] = []): LexResult {
  let chars = [...code]
  let comment = findCommentStart(chars)
  let text = comment == -1 ? code : chars.slice(0, comment).join('')

  let tokens: Token[] = []
  let markup: Markup = []
  let pos = 0

  let colon = findDescriptionColon([...text])
  if (colon != -1) {
    pos = [...text].slice(0, colon + 1).join('').length
  }

  // `name = expression`
  let eq = text.indexOf('=', pos)
  if (eq != -1) {
    let name = text.slice(pos, eq).trim()
    if (/^\p{L}[_ \p{L}\p{N}]*$/ui.test(name)) {
      let start = text.indexOf(name, pos)
      push({kind: 'variable', value: name, start, end: start + name.length}, 'variable')
      push({kind: 'operator', value: '=', start: eq, end: eq + 1}, 'operator')
      pos = eq + 1
    }
  }

  let knownVars = findVars(text, vars)
  let numberRe = buildNumberRegex(format)

  function push(token: Token, tag?: Tag) {
    tokens.push(token)
    if (tag) markup.push([token.start, token.end, tag])
  }

  while (pos < text.length) {
    let rest = text.slice(pos)
    let m: RegExpExecArray | null

    if (/^\s/.test(rest)) {
      pos++
      continue
    }

    let varEnd = knownVars.get(pos)
    if (varEnd != undefined && varEnd > pos) {
      push({kind: 'variable', value: text.slice(pos, varEnd), start: pos, end: varEnd}, 'variable')
      pos = varEnd
      continue
    }

    // ISO date: 1988-10-20
    if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?!\d)/.exec(rest))) {
      if (pushDate(+m[1], +m[2], +m[3], m[0])) continue
    }

    // Numeric dates: 20/10/1988, 10/20/88, 20.10.1988, 20-10-1988, 20/10
    if ((m = /^(\d{1,2})([\/.\-])(\d{1,2})(?:\2(\d{4}|\d{2}))?(?![\d:])/.exec(rest))) {
      let sep = m[2]
      let hasYear = m[4] != undefined
      // Dots and dashes are only dates when a year is present (1.5 is a number, 10-12 a subtraction).
      if (sep == '/' || hasYear) {
        let a = +m[1], b = +m[3]
        let [dd, mm] = format.dateOrder == 'mdy' ? [b, a] : [a, b]
        let year = hasYear ? expandYear(m[4]) : undefined
        if (pushDate(year, mm, dd, m[0])) continue
      }
    }

    // 20 oct 1988, 20th of October 1988, oct 20 1988, October 20th, 1988
    if ((m = new RegExp(`^(\\d{1,2})(?:st|nd|rd|th|º|°)?\\s+(?:of\\s+|de\\s+)?(${monthPattern})\\.?(?:\\s+(?:of\\s+|de\\s+)?(\\d{4}))?(?![\\p{L}\\d])`, 'iu').exec(rest))) {
      let mon = monthNames[m[2].toLowerCase()]
      if (m[3] != undefined || !ambiguousMonths.has(m[2].toLowerCase())) {
        if (pushDate(m[3] != undefined ? +m[3] : undefined, mon, +m[1], m[0])) continue
      }
    }
    if ((m = new RegExp(`^(${monthPattern})\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(\\d{4}))?(?![\\p{L}\\d:])`, 'iu').exec(rest))) {
      let mon = monthNames[m[1].toLowerCase()]
      if (m[3] != undefined || !ambiguousMonths.has(m[1].toLowerCase())) {
        if (pushDate(m[3] != undefined ? +m[3] : undefined, mon, +m[2], m[0])) continue
      }
    }

    // Times: 10:00, 10:00:30, 10:30pm, 10am, 10h30
    if ((m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\s*(am|pm|a\.m\.|p\.m\.))?(?![\d\p{L}])/iu.exec(rest))) {
      let seconds = clock(+m[1], +m[2], m[3] != undefined ? +m[3] : 0, m[4])
      if (seconds != undefined) {
        push({kind: 'time', value: m[0], start: pos, end: pos + m[0].length, seconds}, 'date')
        pos += m[0].length
        continue
      }
    }
    if ((m = /^(\d{1,2})h(\d{2})(?![\d\p{L}])/iu.exec(rest))) {
      let seconds = clock(+m[1], +m[2], 0)
      if (seconds != undefined) {
        push({kind: 'time', value: m[0], start: pos, end: pos + m[0].length, seconds}, 'date')
        pos += m[0].length
        continue
      }
    }
    if ((m = /^(\d{1,2})\s*(am|pm|a\.m\.|p\.m\.)(?![\p{L}])/iu.exec(rest))) {
      let seconds = clock(+m[1], 0, 0, m[2])
      if (seconds != undefined) {
        push({kind: 'time', value: m[0], start: pos, end: pos + m[0].length, seconds}, 'date')
        pos += m[0].length
        continue
      }
    }

    // Numbers
    if ((m = numberRe.exec(rest))) {
      let raw = m[0]
      push({kind: 'number', value: raw, start: pos, end: pos + raw.length, number: parseNumber(raw, format)}, 'number')
      pos += raw.length
      continue
    }

    let ch = rest[0]
    if ('()'.includes(ch)) {
      push({kind: 'bracket', value: ch, start: pos, end: pos + 1}, 'operator')
      pos++
      continue
    }
    if ('+-−*×/='.includes(ch)) {
      push({kind: 'operator', value: ch == '−' ? '-' : ch == '×' ? '*' : ch, start: pos, end: pos + 1}, 'operator')
      pos++
      continue
    }

    // Business days, the only unit written as two words.
    if ((m = /^(?:(?:business|working|work|week)[ -]days?|dias?[ ]+[úu]te?is|dia[ ]+[úu]til)(?![\p{L}\d])/iu.exec(rest))) {
      push({kind: 'word', value: 'workday', start: pos, end: pos + m[0].length}, 'unit')
      pos += m[0].length
      continue
    }

    // Words (letters, optional inner hyphens: segunda-feira, meio-dia)
    if ((m = /^[\p{L}_][\p{L}\p{N}_]*(?:-[\p{L}]+)*\.?/u.exec(rest))) {
      let raw = m[0]
      let word = raw.replace(/\.$/, '')
      let lower = word.toLowerCase()
      let end = pos + word.length
      if (isReferenceWord(lower)) {
        push({kind: 'reference', value: lower, start: pos, end}, 'reference')
      } else if (lower == 'x') {
        push({kind: 'operator', value: '*', start: pos, end}, 'operator')
      } else {
        let tag: Tag | undefined
        if (unitAliases[lower] != undefined) tag = 'unit'
        else if (keywords[lower] != undefined && !['at', 'and', 'a', 'this'].includes(keywords[lower])) tag = 'keyword'
        else if (weekdays[lower] != undefined) tag = 'keyword'
        push({kind: 'word', value: lower, start: pos, end}, tag)
      }
      pos += raw.length
      continue
    }

    pos++ // Anything else is ignored.
  }

  tokens.push({kind: 'eof', value: '', start: text.length, end: text.length})
  return {tokens, markup}

  function pushDate(year: number | undefined, month: number, day: number, raw: string): boolean {
    let y = year ?? new Date().getFullYear()
    if (!isValidDate(y, month, day)) return false
    push({kind: 'date', value: raw, start: pos, end: pos + raw.length, date: {year: y, month, day}}, 'date')
    pos += raw.length
    return true
  }
}

function expandYear(s: string): number {
  if (s.length == 4) return +s
  let n = +s
  return n < 70 ? 2000 + n : 1900 + n
}

function clock(hours: number, minutes: number, seconds: number, meridiem?: string): number | undefined {
  if (meridiem) {
    let pm = meridiem.toLowerCase().startsWith('p')
    if (hours < 1 || hours > 12) return undefined
    if (hours == 12) hours = 0
    if (pm) hours += 12
  }
  if (hours > 23 || minutes > 59 || seconds > 59) return undefined
  return hours * 3600 + minutes * 60 + seconds
}

/**
 * Numbers follow the selected format (`1,000.5` or `1.000,5`). The "other"
 * separator followed by one or two digits is still read as a decimal point,
 * so `1.5 hours` works in both formats.
 */
function buildNumberRegex(format: FormatConfig): RegExp {
  let t = escape(format.thousand)
  let d = escape(format.decimal)
  return new RegExp(`^(?:\\d{1,3}(?:${t}\\d{3})+|\\d+)(?:${d}\\d+|${t}\\d{1,2}(?!\\d))?(?![\\d])`)
}

function parseNumber(raw: string, format: FormatConfig): number {
  let dec = raw.lastIndexOf(format.decimal)
  if (dec == -1) {
    let alt = raw.lastIndexOf(format.thousand)
    if (alt != -1 && raw.length - alt - 1 <= 2) dec = alt
  }
  let integer = (dec == -1 ? raw : raw.slice(0, dec)).replace(/\D/g, '')
  let fraction = dec == -1 ? '' : raw.slice(dec + 1)
  return parseFloat(fraction ? `${integer}.${fraction}` : integer)
}

function escape(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
