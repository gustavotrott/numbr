import Big from 'big.js'
import {CurrencyRates} from './currencies'
import {Numbr} from './results'
import {convertUnit, squareOf} from './units'

/**
 * Combines two amounts. Currencies end up in the last one seen, units in the
 * first one (`2 kg + 300 g` is `2.3 kg`); a bare number adopts whatever the
 * other side has.
 */
export function apply(
  op: (x: Big, y: Big) => Big,
  x: Numbr,
  y: Numbr,
  rates: CurrencyRates
): Numbr {
  if (x.unit || y.unit) {
    if (x.currency || y.currency) {
      let unit = (x.unit || y.unit)!
      throw new Error(`Cannot combine ${x.currency || y.currency} and ${unit.name}.`)
    }
    if (!x.unit || !y.unit) return new Numbr(op(x.value, y.value), undefined, x.unit || y.unit)
    return x.with(op(x.value, convertUnit(y.value, y.unit, x.unit)))
  }
  if (x.currency == undefined || y.currency == undefined) {
    return new Numbr(op(x.value, y.value), y.currency || x.currency)
  }
  if (x.currency == y.currency) {
    return new Numbr(op(x.value, y.value), y.currency)
  }
  if (rates[x.currency] == undefined || rates[y.currency] == undefined) {
    throw new Error(`No currency rates for ${x.currency}/${y.currency}.`)
  }
  return new Numbr(op(x.value.mul(rates[x.currency]).div(rates[y.currency]), y.value), y.currency)
}

/** `3 m * 4` is a length, `3 m * 4 m` an area and `$5 * 3 kg` a price. */
export function multiply(x: Numbr, y: Numbr, rates: CurrencyRates): Numbr {
  let product = x.value.mul(y.value)
  if (x.unit && y.unit) {
    let square = squareOf(x.unit, y.unit)
    if (!square) throw new Error(`Cannot multiply ${x.unit.name} by ${y.unit.name}.`)
    return new Numbr(product.mul(square.scale), undefined, square.unit)
  }
  if (x.unit || y.unit) {
    let currency = x.currency || y.currency
    return new Numbr(product, currency, currency ? undefined : x.unit || y.unit)
  }
  return apply((a, b) => a.mul(b), x, y, rates)
}

/** `6 km / 2` is a length, `6 km / 2 km` a plain ratio and `$10 / 2 kg` a price. */
export function divide(x: Numbr, y: Numbr, rates: CurrencyRates): Numbr {
  if (x.unit && y.unit) {
    if (x.unit.dimension != y.unit.dimension) {
      throw new Error(`Cannot divide ${x.unit.name} by ${y.unit.name}.`)
    }
    return new Numbr(x.value.div(convertUnit(y.value, y.unit, x.unit)))
  }
  if (x.unit || y.unit) {
    let currency = x.currency || y.currency
    return new Numbr(x.value.div(y.value), currency, currency ? undefined : x.unit)
  }
  let ratio = apply((a, b) => a.div(b), x, y, rates)
  if (x.hasCurrency && y.hasCurrency) ratio.currency = undefined
  return ratio
}
