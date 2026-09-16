import Big from 'big.js'

export type FormatKey = 'dot-thousand' | 'comma-decimal'

export type FormatConfig = {
  decimal: string
  thousand: string
  /** Order of the numeric date parts: `mdy` → 10/20/1988, `dmy` → 20/10/1988. */
  dateOrder: 'mdy' | 'dmy'
}

export const formatPresets: Record<FormatKey, FormatConfig> = {
  'dot-thousand': {decimal: '.', thousand: ',', dateOrder: 'mdy'},
  'comma-decimal': {decimal: ',', thousand: '.', dateOrder: 'dmy'},
}

export const defaultFormatKey: FormatKey = 'dot-thousand'

export type NumberFormatOptions = {
  /** Always show at least this many decimals. */
  minDecimals?: number
  /** Never show more than this many decimals (rounded half up). */
  maxDecimals?: number
}

/**
 * Formats a number with thousands grouping and the configured decimal separator.
 * Trailing zeros beyond `minDecimals` are trimmed.
 */
export function formatNumber(value: Big | number, format: FormatConfig, options: NumberFormatOptions = {}): string {
  const minDecimals = options.minDecimals ?? 0
  const maxDecimals = Math.max(minDecimals, options.maxDecimals ?? 6)
  const big = value instanceof Big ? value : Big(value)
  const fixed = big.round(maxDecimals, Big.roundHalfUp).toFixed(maxDecimals)
  const negative = fixed.startsWith('-') && !/^-0\.?0*$/.test(fixed)
  const unsigned = fixed.replace(/^-/, '')
  let [integer, fraction = ''] = unsigned.split('.')
  fraction = fraction.replace(/0+$/, '')
  while (fraction.length < minDecimals) fraction += '0'
  const groupedInteger = addThousands(integer, format.thousand)
  const text = fraction.length > 0 ? `${groupedInteger}${format.decimal}${fraction}` : groupedInteger
  return negative ? `-${text}` : text
}

function addThousands(integer: string, separator: string): string {
  if (!separator || integer.length <= 3) return integer
  return integer.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
}

export function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`
}
