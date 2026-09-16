import test from 'ava'
import {evaluateText, Mode} from './runtime'

// Tuesday, 15 September 2026, 14:30:00 (local time).
const now = new Date(2026, 8, 15, 14, 30, 0)

function results(text: string, mode: Mode = 'numbers', formatKey: 'dot-thousand' | 'comma-decimal' = 'dot-thousand') {
  return evaluateText(text, {mode, formatKey, now}).map(l => l.result)
}

// --- Numbers mode -------------------------------------------------------------

test('prev references the previous result', t => {
  t.deepEqual(results('10\nprev * 2\nprev + 1'), ['10', '20', '21'])
})

test('prev skips blank lines, headers and descriptions', t => {
  t.deepEqual(results('10\n\n# Header\n: note\nprev + 5'), ['10', '', 'Header', 'note', '15'])
})

test('prev2 goes two results back', t => {
  t.deepEqual(results('10\n20\nprev2 + prev'), ['10', '20', '30'])
})

test('lineN references a specific line', t => {
  t.deepEqual(results('10\n20\nline1 * line2'), ['10', '20', '200'])
})

test('lineN cannot reference the current or a later line', t => {
  t.deepEqual(results('line1'), ['line1 must reference a line above the current one (line 1).'])
  t.deepEqual(results('line5\n1'), ['line5 must reference a line above the current one (line 1).', '1'])
})

test('prev without a previous result reports an error', t => {
  t.deepEqual(results('prev + 1'), ['There is no result 1 line above.'])
})

test('aggregates: sum, avg, count, min, max, median', t => {
  const doc = '10\n20\n60\nsum\navg\ncount\nmin\nmax\nmedian'
  t.deepEqual(results(doc), ['10', '20', '60', '90', '30', '3', '10', '60', '20'])
})

test('aggregates ignore previous aggregate lines', t => {
  t.deepEqual(results('1\n2\ntotal\navg'), ['1', '2', '3', '1.5'])
})

test('aggregates stop at a header', t => {
  t.deepEqual(results('100\n# Part 2\n1\n2\nsum'), ['100', 'Part 2', '1', '2', '3'])
})

test('aggregates work with currencies', t => {
  t.deepEqual(results('$10\n$20\nsum\navg'), ['10.00 USD', '20.00 USD', '30.00 USD', '15.00 USD'])
})

test('aggregate words in the middle of a sentence are plain words', t => {
  t.deepEqual(results('10\n5 people min 2 each'), ['10', '5'])
})

test('aggregate can be assigned to a variable', t => {
  t.deepEqual(results('1\n2\nx = sum\nx * 10'), ['1', '2', '3', '30'])
})

test('functions', t => {
  t.deepEqual(results('sqrt(16)\nround(2.5)\nabs(-3)\nfloor(2.9)\nceil(2.1)'), ['4', '3', '3', '2', '3'])
})

test('comments are ignored', t => {
  t.deepEqual(results('// just a note\n10 + 5 // plus more\n'), ['', '15', ''])
})

test('variables', t => {
  t.deepEqual(results('price = 100\ntax = 20%\nprice + tax'), ['100', '20%', '120'])
})

test('number formatting trims trailing zeros', t => {
  t.deepEqual(results('1/3\n2.50\n1000000'), ['0.333333', '2.5', '1,000,000'])
})

test('comma-decimal format', t => {
  t.deepEqual(results('1.234,5 + 0,5', 'numbers', 'comma-decimal'), ['1.235'])
})

test('variables and references carry a resolved-value hint', t => {
  const lines = evaluateText('price = 100\nprice * 2\nprev + line1', {now})
  const hints = (l: typeof lines[number]) => l.highlight.filter(h => h.hint).map(h => `${l.expression.slice(h.start, h.end)}=${h.hint}`)
  t.deepEqual(hints(lines[0]), [])
  t.deepEqual(hints(lines[1]), ['price=100'])
  t.deepEqual(hints(lines[2]), ['prev=200', 'line1=100'])
})

test('hints in date mode', t => {
  const lines = evaluateText('start = 10:00\nstart + 1 hour', {now, mode: 'datetime'})
  t.deepEqual(lines[1].highlight.filter(h => h.hint).map(h => h.hint), ['10:00'])
})

// --- Date & time mode ---------------------------------------------------------

test('today, tomorrow, yesterday', t => {
  t.deepEqual(results('today\ntomorrow\nyesterday', 'datetime'), [
    '09/15/2026 (Tue)', '09/16/2026 (Wed)', '09/14/2026 (Mon)',
  ])
})

test('date format follows the number format', t => {
  t.deepEqual(results('today', 'datetime', 'comma-decimal'), ['15/09/2026 (Tue)'])
})

test('time plus durations', t => {
  t.deepEqual(results('10:00 + 90secs + 10secs', 'datetime'), ['10:01:40'])
  t.deepEqual(results('10:00 + 1 hour 30 minutes', 'datetime'), ['11:30'])
  t.deepEqual(results('10:00 + 1:30', 'datetime'), ['11:30'])
})

test('time wraps around midnight', t => {
  t.deepEqual(results('23:00 + 2 hours', 'datetime'), ['01:00 (+1 day)'])
  t.deepEqual(results('01:00 - 2 hours', 'datetime'), ['23:00 (-1 day)'])
})

test('date minus days', t => {
  t.deepEqual(results('today - 900 days', 'datetime'), ['03/29/2024 (Fri)'])
})

test('date plus days in dmy format', t => {
  t.deepEqual(results('20/10/1988 + 10 days', 'datetime', 'comma-decimal'), ['30/10/1988 (Sun)'])
})

test('date minus date is a number of days', t => {
  t.deepEqual(results('20/10/1988 - 20/11/1988', 'datetime', 'comma-decimal'), ['-31 days'])
  t.deepEqual(results('20/11/1988 - 20/10/1988', 'datetime', 'comma-decimal'), ['31 days'])
})

test('mdy format reads 10/20/1988 as October 20', t => {
  t.deepEqual(results('10/20/1988 + 1 day', 'datetime'), ['10/21/1988 (Fri)'])
})

test('ISO and month-name dates', t => {
  t.deepEqual(results('1988-10-20\n20 oct 1988\noct 20, 1988\n20 de outubro de 1988', 'datetime', 'comma-decimal'), [
    '20/10/1988 (Thu)', '20/10/1988 (Thu)', '20/10/1988 (Thu)', '20/10/1988 (Thu)',
  ])
})

test('months and years use calendar arithmetic', t => {
  t.deepEqual(results('31/01/2026 + 1 month\n29/02/2024 + 1 year', 'datetime', 'comma-decimal'), [
    '28/02/2026 (Sat)', '28/02/2025 (Fri)',
  ])
})

test('duration conversion', t => {
  t.deepEqual(results('90 minutes in hours\n2 weeks in days\n(20/11/1988 - 20/10/1988) in weeks', 'datetime', 'comma-decimal'), [
    '1,5 hours', '14 days', '4,43 weeks',
  ])
})

test('time difference', t => {
  t.deepEqual(results('17:45 - 09:15', 'datetime'), ['8 hours 30 minutes'])
  t.deepEqual(results('17:45 - 09:15 in minutes', 'datetime'), ['510 minutes'])
})

test('ago and in', t => {
  t.deepEqual(results('3 days ago\nin 2 weeks\n2 hours ago', 'datetime'), [
    '09/12/2026 (Sat)', '09/29/2026 (Tue)', '09/15/2026 12:30 (Tue)',
  ])
})

test('weekdays', t => {
  t.deepEqual(results('friday\nnext tuesday\nlast monday\ntuesday', 'datetime'), [
    '09/18/2026 (Fri)', '09/22/2026 (Tue)', '09/14/2026 (Mon)', '09/15/2026 (Tue)',
  ])
})

test('next and last month', t => {
  t.deepEqual(results('next month\nlast year', 'datetime'), ['10/15/2026 (Thu)', '09/15/2025 (Mon)'])
})

test('date with time', t => {
  t.deepEqual(results('tomorrow at 9am\n20/10/1988 10:00 + 36 hours\nnow', 'datetime', 'comma-decimal'), [
    '16/09/2026 09:00 (Wed)', '21/10/1988 22:00 (Fri)', '15/09/2026 14:30 (Tue)',
  ])
})

test('notes around the calculation are ignored', t => {
  t.deepEqual(results('Meeting: 10:00 + 90 min lunch', 'datetime'), ['11:30'])
  t.deepEqual(results('Trip starts tomorrow + 3 days of fun', 'datetime'), ['09/19/2026 (Sat)'])
})

test('variables and references in date mode', t => {
  t.deepEqual(results('start = 09:00\nend = start + 8 hours\nend - start\nprev in minutes\nline2', 'datetime'), [
    '09:00', '17:00', '8 hours', '480 minutes', '17:00',
  ])
})

test('duration arithmetic', t => {
  t.deepEqual(results('3 x 45 min\n1 day - 1 hour\n2 hours / 4', 'datetime'), [
    '2 hours 15 minutes', '23 hours', '30 minutes',
  ])
})

test('invalid operations report an error', t => {
  t.deepEqual(results('today * 2', 'datetime'), ['Cannot multiply a date by a number.'])
  t.deepEqual(results('today + tomorrow', 'datetime'), ['Cannot add a date and a date.'])
})

test('portuguese keywords and units', t => {
  t.deepEqual(results('hoje + 2 semanas\namanhã 10h30\n10:00 + 90 segundos', 'datetime', 'comma-decimal'), [
    '29/09/2026 (Tue)', '16/09/2026 10:30 (Wed)', '10:01:30',
  ])
})
