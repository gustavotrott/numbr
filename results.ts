import Big from 'big.js'
import {CurrencyCode} from './currencies'
import type {UnitInfo} from './units'

export interface Result {}

export class Nothing implements Result {
  kind: 'nil' = 'nil'
}

export class Numbr implements Result {
  kind: 'numbr' = 'numbr'

  constructor(
    public value: Big,
    public currency?: CurrencyCode,
    public unit?: UnitInfo,
  ) {
    if (currency?.toUpperCase() != currency) {
      throw new Error(`The currency ${currency} is in lowercase!`)
    }
  }

  /** The same currency or unit with another amount. */
  with(value: Big): Numbr {
    return new Numbr(value, this.currency, this.unit)
  }

  get hasCurrency(): boolean {
    return this.currency != undefined
  }
}

export class Percent implements Result {
  kind: 'percent' = 'percent'

  constructor(
    public value: Big,
  ) {
  }
}

export class Header implements Result {
  kind: 'header' = 'header'

  constructor(
    public title: string,
  ) {
  }
}
