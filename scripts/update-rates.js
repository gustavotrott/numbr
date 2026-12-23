#!/usr/bin/env node
// Refreshes data/rates.json, the exchange rates the app falls back to when it
// has never been online. Values are units of each currency per US dollar.
const {writeFileSync} = require('fs')
const {resolve} = require('path')

const known = new Set([
  ...Object.keys(require('../data/currencies.json')),
  ...Object.keys(require('../data/crypto.json')),
])

async function main() {
  const response = await fetch('https://latest.currency-api.pages.dev/v1/currencies/usd.min.json')
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const {date, usd} = await response.json()
  const rates = {}
  for (const [code, value] of Object.entries(usd)) {
    if (known.has(code.toUpperCase()) && value > 0) rates[code.toUpperCase()] = value
  }
  if (!rates.BRL || !rates.EUR) throw new Error('Unexpected response.')
  writeFileSync(resolve(__dirname, '../data/rates.json'), JSON.stringify({date, perUsd: rates}, null, 2) + '\n')
  console.log(`${Object.keys(rates).length} rates from ${date}`)
}

main().catch((error) => {
  console.error(error.message)
  process.exit(1)
})
