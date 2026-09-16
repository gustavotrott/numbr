export const operators = {
  addition: new Set(['+', '-', '−']),
  multiplication: new Set(['*', 'x', 'х', '×', '/', '%']),
  into: new Set(['in', 'to', 'в']),
  of: new Set(['of', 'от']),
  aggregate: new Set([
    'sum', 'total',
    'avg', 'average', 'mean',
    'count',
    'min', 'minimum',
    'max', 'maximum',
    'median',
  ]),
}

/** Canonical name for every aggregate alias. */
export const aggregateKinds: Record<string, 'sum' | 'avg' | 'count' | 'min' | 'max' | 'median'> = {
  sum: 'sum', total: 'sum',
  avg: 'avg', average: 'avg', mean: 'avg',
  count: 'count',
  min: 'min', minimum: 'min',
  max: 'max', maximum: 'max',
  median: 'median',
}

/** Single-argument math functions: `sqrt(16)`, `round(2.5)`. */
export const functions = new Set(['sqrt', 'abs', 'round', 'floor', 'ceil', 'trunc'])

/** Named constants that behave like numbers. */
export const constants: Record<string, string> = {
  pi: '3.141592653589793',
}

export const allOperators: Set<string> = new Set()
for (let s of Object.values(operators))
  for (let op of s)
    allOperators.add(op)

/** Matches `prev`, `prev2`, `line12`. Group 1 is the base, group 2 the number. */
export const referencePattern = /^(prev|previous|line)(\d*)$/i
