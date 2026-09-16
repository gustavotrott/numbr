import {
  defaultFormatKey,
  defaultMode,
  defaultRates,
  evaluateText,
  formatPresets,
  type EvaluatedLine,
  type FormatKey,
  type Mode,
} from '../runtime'

export type RuntimeAPI = {
  evaluate: (text: string, options?: { formatKey?: FormatKey, mode?: Mode, now?: Date }) => EvaluatedLine[]
  formatPresets: typeof formatPresets
  defaultFormatKey: FormatKey
  defaultMode: Mode
}

const api: RuntimeAPI = {
  evaluate(text, options = {}) {
    return evaluateText(text, {
      formatKey: options.formatKey,
      mode: options.mode,
      now: options.now,
      rates: defaultRates,
    })
  },
  formatPresets,
  defaultFormatKey,
  defaultMode,
}

;(globalThis as any).NumbrRuntime = api
