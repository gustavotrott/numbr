import Big from 'big.js'

export type Dimension = 'length' | 'area' | 'volume' | 'mass' | 'temperature' | 'speed' | 'data'

export type UnitInfo = {
  /** Canonical symbol, also used to display results. */
  id: string
  name: string
  dimension: Dimension
  /** How many base units (m, m², L, kg, °C, m/s, byte) one of this unit is. */
  factor: Big
  /** Zero point in base units; only temperatures need one. */
  offset: Big
}

export const units: Map<string, UnitInfo> = new Map()
const aliases: Map<string, UnitInfo> = new Map()

function define(dimension: Dimension, id: string, name: string, factor: string | Big, words: string, offset: string | Big = '0') {
  let info: UnitInfo = {id, name, dimension, factor: Big(factor), offset: Big(offset)}
  units.set(id, info)
  for (let word of [id, ...words.split(' ')]) {
    if (word) aliases.set(word, info)
  }
}

define('length', 'mm', 'millimeters', '0.001', 'millimeter millimeters millimetre millimetres milímetro milímetros milimetro milimetros')
define('length', 'cm', 'centimeters', '0.01', 'centimeter centimeters centimetre centimetres centímetro centímetros centimetro centimetros')
define('length', 'm', 'meters', '1', 'meter meters metre metres metro metros')
define('length', 'km', 'kilometers', '1000', 'kilometer kilometers kilometre kilometres quilômetro quilômetros quilometro quilometros')
define('length', 'inch', 'inches', '0.0254', 'inches polegada polegadas')
define('length', 'ft', 'feet', '0.3048', 'foot feet pés')
define('length', 'yd', 'yards', '0.9144', 'yard yards jarda jardas')
define('length', 'mi', 'miles', '1609.344', 'mile miles milha milhas')

define('area', 'cm²', 'square centimeters', '0.0001', 'cm2')
define('area', 'm²', 'square meters', '1', 'm2 sqm')
define('area', 'km²', 'square kilometers', '1000000', 'km2')
define('area', 'ft²', 'square feet', '0.09290304', 'ft2 sqft')
define('area', 'ha', 'hectares', '10000', 'hectare hectares')
define('area', 'acre', 'acres', '4046.8564224', 'acres')

define('volume', 'mL', 'milliliters', '0.001', 'ml milliliter milliliters millilitre millilitres mililitro mililitros')
define('volume', 'L', 'liters', '1', 'l liter liters litre litres litro litros')
define('volume', 'm³', 'cubic meters', '1000', 'm3')
define('volume', 'tsp', 'teaspoons', '0.00492892159375', 'teaspoon teaspoons')
define('volume', 'tbsp', 'tablespoons', '0.01478676478125', 'tablespoon tablespoons')
define('volume', 'cup', 'cups', '0.2365882365', 'cups xícara xícaras xicara xicaras')
define('volume', 'pint', 'pints', '0.473176473', 'pints')
define('volume', 'gal', 'gallons', '3.785411784', 'gallon gallons galão galões')

define('mass', 'mg', 'milligrams', '0.000001', 'milligram milligrams miligrama miligramas')
define('mass', 'g', 'grams', '0.001', 'gram grams grama gramas')
define('mass', 'kg', 'kilograms', '1', 'kilo kilos kilogram kilograms quilo quilos quilograma quilogramas')
define('mass', 't', 'tonnes', '1000', 'tonne tonnes tonelada toneladas')
define('mass', 'oz', 'ounces', '0.028349523125', 'ounce ounces onça onças')
define('mass', 'lb', 'pounds', '0.45359237', 'lbs pound pounds libra libras')

define('temperature', '°C', 'Celsius', '1', 'C c celsius')
define('temperature', '°F', 'Fahrenheit', Big(5).div(9), 'F f fahrenheit', Big(-160).div(9))
define('temperature', 'K', 'kelvin', '1', 'kelvin', '-273.15')

define('speed', 'km/h', 'kilometers per hour', Big(1).div('3.6'), 'kmh kph')
define('speed', 'm/s', 'meters per second', '1', 'mps')
define('speed', 'mph', 'miles per hour', '0.44704', 'mi/h')
define('speed', 'knot', 'knots', Big(1852).div(3600), 'knots nó nós')

define('data', 'B', 'bytes', '1', 'byte bytes')
define('data', 'KB', 'kilobytes', '1000', 'kilobyte kilobytes')
define('data', 'MB', 'megabytes', '1000000', 'megabyte megabytes')
define('data', 'GB', 'gigabytes', '1000000000', 'gigabyte gigabytes')
define('data', 'TB', 'terabytes', '1000000000000', 'terabyte terabytes')
define('data', 'KiB', 'kibibytes', '1024', '')
define('data', 'MiB', 'mebibytes', '1048576', '')
define('data', 'GiB', 'gibibytes', '1073741824', '')

const lowercase = new Map<string, UnitInfo>()
for (let [word, info] of aliases) {
  // Single letters are too common to match in any case: `K` is kelvin, `k` is not.
  if (word.length > 1 && !lowercase.has(word.toLowerCase())) lowercase.set(word.toLowerCase(), info)
}

export function findUnit(word: string): UnitInfo | undefined {
  return aliases.get(word) || lowercase.get(word.toLowerCase())
}

/** Spellings the word lexer would cut short: `km/h`, `m²`, `ft2`, `m^3`. */
const compound = /^(?:(?:km|mi)\/h|m\/s|(?:cm|km|m|ft)\^?[2²]|m\^?[3³])(?![\p{L}\p{N}^])/iu

/** Length of the compound unit at the start of `text`, or 0. */
export function compoundUnitLength(text: string): number {
  let m = compound.exec(text)
  return m ? m[0].length : 0
}

export function normalizeUnitWord(word: string): string {
  return word.replace(/\^/, '').replace('²', '2').replace('³', '3')
}

export function convertUnit(value: Big, from: UnitInfo, to: UnitInfo): Big {
  if (from == to) return value
  if (from.dimension != to.dimension) {
    throw new Error(`Cannot convert ${from.name} to ${to.name}.`)
  }
  let converted = value.mul(from.factor).add(from.offset).minus(to.offset).div(to.factor)
  // Factors such as 5/9 are not exact; drop the noise they leave in the last digits.
  return converted.round(15)
}

/** Unit and scale of length × length: `3 m * 4 m` is `12 m²`. */
export function squareOf(a: UnitInfo, b: UnitInfo): { unit: UnitInfo, scale: Big } | undefined {
  if (a.dimension != 'length' || b.dimension != 'length') return undefined
  let unit = (a == b && units.get(`${a.id}²`)) || units.get('m²')!
  return {unit, scale: a.factor.mul(b.factor).div(unit.factor)}
}
