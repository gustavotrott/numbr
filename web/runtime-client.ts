import {cryptoCurrencies, currencies, type CurrencyCode} from '../currencies'
import {
  defaultFormatKey,
  defaultMode,
  defaultRates,
  defaultRatesDate,
  evaluateText,
  formatPresets,
  ratesFromUsdQuotes,
  type EvaluatedLine,
  type FormatKey,
  type Mode,
} from '../runtime'
import {units} from '../units'

let rates = defaultRates

const api = {
  evaluate(text: string, options: { formatKey?: FormatKey, mode?: Mode, now?: Date } = {}): EvaluatedLine[] {
    return evaluateText(text, {
      formatKey: options.formatKey,
      mode: options.mode,
      now: options.now,
      rates,
    })
  },
  /** Replaces the bundled exchange rates with quotes in units per US dollar. */
  setRates(perUsd: Record<string, number>) {
    rates = {...defaultRates, ...ratesFromUsdQuotes(perUsd)}
  },
  isCurrency(code: string): boolean {
    return code in currencies || code in cryptoCurrencies
  },
  /** `[code, name]` of every currency that can be converted. */
  currencies(): [string, string][] {
    return Object.entries({...currencies, ...cryptoCurrencies})
      .filter(([code]) => rates[code as CurrencyCode] != undefined)
      .map(([code, info]) => [code, info.name])
  },
  /** `[symbol, name]` of every unit of measure. */
  units: [...units.values()].map((unit): [string, string] => [unit.id, unit.name]),
  defaultRatesDate,
  formatPresets,
  defaultFormatKey,
  defaultMode,
}

export type RuntimeAPI = typeof api

;(globalThis as any).NumbrRuntime = api
