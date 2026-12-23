(function () {
  'use strict'

  const input = document.getElementById('input')
  const highlight = document.getElementById('highlight')
  const gutter = document.getElementById('gutter')
  const results = document.getElementById('results')
  const status = document.getElementById('status')
  const statusRight = document.getElementById('status-right')
  const modeSelect = document.getElementById('mode')
  const formatSelect = document.getElementById('number-format')
  const themeButton = document.getElementById('theme')
  const shareButton = document.getElementById('share')
  const shareOptions = document.getElementById('share-options')
  const shareResult = document.getElementById('share-result')
  const shareUrl = document.getElementById('share-url')
  const shareSend = document.getElementById('share-send')
  const exportButton = document.getElementById('export')
  const exportOptions = document.getElementById('export-options')
  const printSheet = document.getElementById('print-sheet')
  const suggestions = document.getElementById('suggestions')
  const installButton = document.getElementById('install')
  const ratesInfo = document.getElementById('rates-info')
  const helpButton = document.getElementById('help')
  const helpDialog = document.getElementById('help-dialog')
  const helpClose = document.getElementById('help-close')
  const editorHint = document.getElementById('editor-hint')
  const workspace = document.getElementById('workspace')
  const divider = document.getElementById('divider')
  const modeSwitch = document.getElementById('mode-switch')
  const dockResult = document.getElementById('dock-result')
  const dockLabel = document.getElementById('dock-label')
  const dockValue = document.getElementById('dock-value')
  const dockKeys = document.getElementById('dock-keys')
  const toast = document.getElementById('toast')
  const themeMeta = document.querySelector('meta[name="theme-color"]')

  const STORAGE = {
    mode: 'numbr-mode',
    format: 'numbr-format',
    theme: 'numbr-theme',
    resultWidth: 'numbr-result-width',
    rates: 'numbr-rates',
    doc: (mode) => `numbr-document-${mode}`,
    legacyDoc: 'numbr-document',
  }

  const SAMPLES = {
    numbers: [
      '# Trip budget',
      'Flights: $450 * 2 people',
      'Hotel: 5 nights x $120',
      'Food: $60 per day * 5 days',
      'Total',
      'Per person: prev / 2',
      '',
      '# Salary',
      'gross = 8500',
      'tax = 25%',
      'net = gross - tax',
      'net * 12 // yearly',
      '',
      '# Stats',
      '12',
      '18',
      '30',
      'avg',
      'max',
      'sqrt(line17) + line15',
      '',
      '# Conversions',
      '$100 in brl',
      '5 km in miles',
      '180 C in F',
    ].join('\n'),
    datetime: [
      '# Meeting',
      'start = 10:00',
      'end = start + 90 min',
      'end - start in minutes',
      '',
      '# Dates',
      'today',
      'tomorrow at 9am',
      'today + 45 days',
      'today - 1988-10-20',
      'prev in years',
      'next friday',
      'today + 10 business days',
      '3 weeks ago',
      '',
      '# Work day',
      '17:45 - 09:15 - 1 hour lunch',
      'prev * 5',
    ].join('\n'),
  }

  const PLACEHOLDER = {
    numbers: 'Type calculations, e.g. $120 * 3 + 15%',
    datetime: 'Type dates and times, e.g. today + 3 weeks',
  }

  let debounceHandle = null
  let lastLines = []
  let activeLine = -1

  // --- Helpers ----------------------------------------------------------------

  function getRuntime() {
    return (typeof window.NumbrRuntime !== 'undefined' && window.NumbrRuntime) || null
  }

  function read(key) {
    try {
      return window.localStorage.getItem(key)
    } catch (e) {
      return null
    }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(key, value)
    } catch (e) {
      // ignore
    }
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[ch]))
  }

  function currentMode() {
    return modeSelect.value === 'datetime' ? 'datetime' : 'numbers'
  }

  let toastHandle = null
  function flash(message) {
    toast.textContent = message
    toast.classList.add('show')
    clearTimeout(toastHandle)
    toastHandle = setTimeout(() => toast.classList.remove('show'), 1800)
  }

  // --- Rendering --------------------------------------------------------------

  function buildLineHtml(text, segments, kind, index) {
    const classes = ['hl-line']
    if (kind) classes.push(`line-${kind}`)
    if (index === activeLine) classes.push('active')
    const className = classes.join(' ')
    if (!segments || segments.length === 0) {
      const safe = text.length === 0 ? '&#8203;' : escapeHtml(text)
      return `<span class="${className}" data-line="${index}">${safe}</span>`
    }
    let html = ''
    let cursor = 0
    const sorted = segments.slice().sort((a, b) => a.start - b.start || a.end - b.end)
    for (const seg of sorted) {
      const start = Math.max(cursor, Math.min(text.length, seg.start))
      const end = Math.max(start, Math.min(text.length, seg.end))
      if (start > cursor) html += escapeHtml(text.slice(cursor, start))
      if (end > start) {
        const hint = seg.hint ? ` data-hint="${escapeHtml(seg.hint)}"` : ''
        html += `<span class="token-${seg.tag}"${hint}>${escapeHtml(text.slice(start, end))}</span>`
      }
      cursor = Math.max(cursor, end)
    }
    if (cursor < text.length) html += escapeHtml(text.slice(cursor))
    if (html.length === 0) html = '&#8203;'
    return `<span class="${className}" data-line="${index}">${html}</span>`
  }

  function renderHighlight(text, lineInfo) {
    const lines = text.split(/\r?\n/)
    const lineKinds = new Set(['header', 'description', 'total', 'comment'])
    const htmlLines = lines.map((line, index) => {
      const info = lineInfo[index]
      const segments = info && info.expression === line ? info.highlight : []
      const kind = info && lineKinds.has(info.kind) ? info.kind : undefined
      return buildLineHtml(line, segments, kind, index)
    })
    highlight.innerHTML = htmlLines.join('')

    let gutterHtml = ''
    for (let i = 0; i < lines.length; i++) {
      gutterHtml += `<span class="gutter-row${i === activeLine ? ' active' : ''}" data-line="${i}">${i + 1}</span>`
    }
    gutter.innerHTML = gutterHtml
  }

  function renderResults(lineInfo) {
    results.innerHTML = ''
    lineInfo.forEach((line, index) => {
      const row = document.createElement('div')
      row.className = 'result-row'
      row.dataset.line = String(index)
      if (line.kind === 'total') row.classList.add('total')
      if (index === activeLine) row.classList.add('active')

      const value = document.createElement('div')
      value.className = `row-value ${line.kind || 'nothing'}`
      value.textContent = line.result || ''
      value.title = line.raw && line.raw !== line.result ? line.raw : (line.result || '')

      row.appendChild(value)
      results.appendChild(row)
    })
  }

  /** Editor lines can wrap; gutter and result rows follow their heights. */
  function syncRowHeights() {
    const hlLines = highlight.children
    const gutterRows = gutter.children
    const resultRows = results.children
    // Measure everything first: alternating reads and writes makes the browser
    // lay the page out again for every line.
    const heights = Array.from(hlLines, (row) => row.getBoundingClientRect().height)
    let total = 0
    heights.forEach((h, i) => {
      total += h
      if (gutterRows[i]) gutterRows[i].style.height = `${h}px`
      if (resultRows[i]) resultRows[i].style.height = `${h}px`
    })
    // A minimum, not a height: the editor still stretches to fill the workspace.
    highlight.parentElement.style.minHeight = `${total}px`
  }

  function render(text, lineInfo) {
    renderHighlight(text, lineInfo)
    renderResults(lineInfo)
    syncRowHeights()
  }

  // --- Active line ------------------------------------------------------------

  function computeActiveLine() {
    const pos = input.selectionStart || 0
    return input.value.slice(0, pos).split('\n').length - 1
  }

  function updateActiveLine(force) {
    const line = document.activeElement === input ? computeActiveLine() : activeLine
    if (line === activeLine && !force) return
    const previous = activeLine
    activeLine = line
    for (const container of [highlight, gutter, results]) {
      if (previous >= 0 && container.children[previous]) container.children[previous].classList.remove('active')
      if (line >= 0 && container.children[line]) container.children[line].classList.add('active')
    }
    updateDock()
  }

  /** Scrolls the workspace just enough to show the line being edited. */
  function revealActiveLine() {
    const row = highlight.children[activeLine]
    if (!row) return
    const box = workspace.getBoundingClientRect()
    const header = workspace.querySelector('.column-header')
    const top = box.top + (header ? header.offsetHeight : 0)
    const rect = row.getBoundingClientRect()
    if (rect.top < top) workspace.scrollTop -= top - rect.top + 8
    else if (rect.bottom > box.bottom) workspace.scrollTop += rect.bottom - box.bottom + 8
  }

  // --- Dock: the current answer, always in view on touch devices ----------------

  const SILENT_KINDS = ['nothing', 'header', 'description', 'error', 'comment']

  function updateDock() {
    const index = Math.max(activeLine, 0)
    const line = lastLines[index]
    const kind = line && line.kind ? line.kind : 'nothing'
    const shown = line && line.result && (kind === 'error' || !SILENT_KINDS.includes(kind))
    dockLabel.textContent = `Line ${index + 1}`
    dockValue.textContent = shown ? line.result : '—'
    dockValue.className = `dock-value ${shown ? kind : 'nothing'}`
  }

  // --- Evaluation -------------------------------------------------------------

  function evaluateNow(text) {
    const runtime = getRuntime()
    if (!runtime) {
      status.dataset.state = 'error'
      status.textContent = 'Runtime bundle missing. Run `npm run build:runtime`.'
      return
    }
    try {
      lastLines = runtime.evaluate(text, {formatKey: formatSelect.value, mode: currentMode()}) || []
      status.dataset.state = 'idle'
      const errors = lastLines.filter(l => l.kind === 'error').length
      status.textContent = errors > 0
        ? `${errors} line${errors === 1 ? '' : 's'} with errors.`
        : currentMode() === 'numbers' && ratesDate ? `Exchange rates: ${formatRatesDate()}` : 'Ready.'
      render(text, lastLines)
      updateDock()
    } catch (error) {
      status.dataset.state = 'error'
      status.textContent = error instanceof Error ? error.message : 'Evaluation failed.'
    }
  }

  function scheduleEvaluation() {
    const text = input.value
    renderHighlight(text, lastLines)
    syncRowHeights()
    updateActiveLine(true)
    revealActiveLine()
    if (debounceHandle) clearTimeout(debounceHandle)
    debounceHandle = setTimeout(() => evaluateNow(text), 120)
  }

  // --- Persistence ------------------------------------------------------------

  function loadDocument(mode) {
    const stored = read(STORAGE.doc(mode))
    if (stored != null) return stored
    if (mode === 'numbers') {
      const legacy = read(STORAGE.legacyDoc)
      if (legacy != null && legacy.trim() !== '') return legacy
    }
    return SAMPLES[mode]
  }

  function persistDocument() {
    write(STORAGE.doc(currentMode()), input.value)
  }

  function applyMode(mode, keepText) {
    modeSelect.value = mode
    write(STORAGE.mode, mode)
    input.placeholder = PLACEHOLDER[mode]
    editorHint.textContent = mode === 'datetime' ? 'Date & time mode' : 'Numbers mode'
    for (const button of modeSwitch.children) {
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode))
    }
    renderDockKeys(mode)
    if (!keepText) input.value = loadDocument(mode)
    previousValue = input.value
    resetHistory()
    lastLines = []
    evaluateNow(input.value)
    updateActiveLine(true)
  }

  // --- Theme ------------------------------------------------------------------

  function systemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  function applyTheme(theme) {
    const effective = theme === 'auto' ? systemTheme() : theme
    document.documentElement.dataset.theme = effective
    const [icon, label] = theme === 'auto' ? ['◐', 'Auto'] : effective === 'dark' ? ['☾', 'Dark'] : ['☀', 'Light']
    themeButton.innerHTML = `${icon}<span class="wide"> ${label}</span>`
    themeButton.setAttribute('aria-label', `Theme: ${theme}`)
    themeButton.title = 'Theme: ' + theme + ' (click to change)'
    write(STORAGE.theme, theme)
    if (themeMeta) themeMeta.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
  }

  themeButton.addEventListener('click', () => {
    const order = ['auto', 'light', 'dark']
    const current = read(STORAGE.theme) || 'auto'
    applyTheme(order[(order.indexOf(current) + 1) % order.length])
  })

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if ((read(STORAGE.theme) || 'auto') === 'auto') applyTheme('auto')
    })
  }

  // --- Sharing ----------------------------------------------------------------

  // `#d=` holds plain JSON and `#z=` the same JSON compressed.

  function toBase64Url(bytes) {
    let binary = ''
    bytes.forEach(b => { binary += String.fromCharCode(b) })
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  }

  function fromBase64Url(encoded) {
    let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/')
    while (base64.length % 4) base64 += '='
    return Uint8Array.from(atob(base64), (ch) => ch.charCodeAt(0))
  }

  const MAX_SHARED_BYTES = 5e6

  async function pipeBytes(bytes, transform) {
    const reader = new Blob([bytes]).stream().pipeThrough(transform).getReader()
    const chunks = []
    let size = 0
    for (;;) {
      const {done, value} = await reader.read()
      if (done) break
      size += value.length
      if (size > MAX_SHARED_BYTES) throw new Error('The shared document is too large.')
      chunks.push(value)
    }
    return new Uint8Array(await new Blob(chunks).arrayBuffer())
  }

  function sharePayload() {
    return new TextEncoder().encode(JSON.stringify({m: currentMode(), f: formatSelect.value, t: input.value}))
  }

  function plainShareHash() {
    return `d=${toBase64Url(sharePayload())}`
  }

  async function shareLink() {
    const bytes = sharePayload()
    let hash = plainShareHash()
    try {
      const packed = `z=${toBase64Url(await pipeBytes(bytes, new CompressionStream('deflate-raw')))}`
      if (packed.length < hash.length) hash = packed
    } catch (e) {
      // No compression in this browser: the longer link works everywhere.
    }
    return `${location.origin}${location.pathname}#${hash}`
  }

  async function decodeShare(kind, encoded) {
    let bytes = fromBase64Url(encoded)
    if (kind === 'z') bytes = await pipeBytes(bytes, new DecompressionStream('deflate-raw'))
    return JSON.parse(new TextDecoder().decode(bytes))
  }

  async function fetchWithTimeout(url, ms) {
    const abort = new AbortController()
    const timer = setTimeout(() => abort.abort(), ms)
    try {
      const response = await fetch(url, {signal: abort.signal, referrerPolicy: 'no-referrer'})
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return await response.text()
    } finally {
      clearTimeout(timer)
    }
  }

  // is.gd only allows browser calls in JSON. da.gd is second because it shows a
  // confirmation page for links created recently.
  const SHORTENERS = [
    ['https://is.gd/create.php?format=json&url=', /https:\/\/is\.gd\/\w+/],
    ['https://da.gd/s?url=', /https:\/\/da\.gd\/\w+/],
  ]

  async function shorten(url) {
    for (const [endpoint, valid] of SHORTENERS) {
      try {
        const match = valid.exec(await fetchWithTimeout(endpoint + encodeURIComponent(url), 8000))
        if (match) return match[0]
      } catch (e) {
        console.warn('Shortener failed', endpoint, e)
      }
    }
    return null
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch (e) {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      let ok = false
      try { ok = document.execCommand('copy') } catch (err) { ok = false }
      area.remove()
      return ok
    }
  }

  /**
   * Copies text that is still being produced. Safari only allows it when the
   * clipboard is asked for during the click, with a promise for the content.
   */
  async function copyPending(promise) {
    try {
      const blob = promise.then((text) => {
        if (!text) throw new Error('Nothing to copy.')
        return new Blob([text], {type: 'text/plain'})
      })
      blob.catch(() => {})
      await navigator.clipboard.write([new ClipboardItem({'text/plain': blob})])
      return true
    } catch (e) {
      const text = await promise
      return text ? copyText(text) : false
    }
  }

  // --- Menus --------------------------------------------------------------------

  function setMenu(button, open) {
    const options = document.getElementById(button.getAttribute('aria-controls'))
    options.hidden = !open
    button.setAttribute('aria-expanded', String(open))
    if (!open) return
    // The toolbar wraps on narrow windows: keep the menu inside the screen.
    options.style.transform = ''
    const {left} = options.getBoundingClientRect()
    if (left < 8) options.style.transform = `translateX(${8 - left}px)`
  }

  for (const button of [shareButton, exportButton]) {
    const menu = button.parentElement
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true'
      if (button === shareButton && open) shareResult.hidden = true
      setMenu(button, open)
    })
    document.addEventListener('pointerdown', (event) => {
      if (!menu.contains(event.target)) setMenu(button, false)
    })
    menu.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || button.getAttribute('aria-expanded') !== 'true') return
      setMenu(button, false)
      button.focus()
    })
    menu.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !menu.contains(event.relatedTarget)) setMenu(button, false)
    })
  }

  shareOptions.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-share]')
    if (!button) return
    const short = button.dataset.share === 'short'
    if (short && location.protocol !== 'https:') return flash('Short links only work on the published site')
    if (short) flash('Creating a short link…')
    button.disabled = true
    const pending = short ? shareLink().then(shorten) : shareLink()
    const ok = await copyPending(pending)
    const url = await pending
    button.disabled = false
    if (!url) return flash('Could not create a short link. Try “Copy link”.')
    shareUrl.value = url
    shareSend.hidden = !navigator.share
    shareResult.hidden = false
    flash(ok ? (short ? 'Short link copied' : 'Link copied') : 'Copy the link from the menu')
  })

  shareUrl.addEventListener('focus', () => shareUrl.select())

  shareSend.addEventListener('click', () => {
    navigator.share({title: exportTitle(lastLines), url: shareUrl.value}).catch(() => {})
  })

  // --- Export -------------------------------------------------------------------

  /** Freshly evaluated lines, without the blank ones at the end. */
  function exportLines() {
    clearTimeout(debounceHandle)
    evaluateNow(input.value)
    let end = lastLines.length
    while (end > 0 && lastLines[end - 1].expression.trim() === '') end--
    return lastLines.slice(0, end)
  }

  /** Headers and notes repeat their own text as the result; it is left out. */
  function exportAnswer(line) {
    return line.kind === 'header' || line.kind === 'description' ? '' : line.result
  }

  /** The first header names the exported file. */
  function exportTitle(lines) {
    const header = lines.find((line) => line.kind === 'header' && line.result.trim() !== '')
    return header ? header.result.trim() : 'CalcLines'
  }

  /** `8,500` for `gross`: the values behind the names used on a line. */
  function valuesUsed(line) {
    const values = new Map()
    for (const segment of line.highlight) {
      if (segment.hint) values.set(line.expression.slice(segment.start, segment.end).toLowerCase(), segment.hint)
    }
    return [...values].map(([name, value]) => `${name} = ${value}`)
  }

  /** `from 3 values` next to a total, so it is clear where it came from. */
  function combinedNote(line) {
    if (line.combined === undefined) return ''
    return `from ${line.combined} value${line.combined === 1 ? '' : 's'}`
  }

  const MARK_LINE = 'M11 33c7 0 13-7 13-14 0-5-6-5-6 1 0 7 3 13 8 13 7 0 12-7 12-14 0-5-6-5-6 1 0 7 3 13 8 13 5 0 9-3 13-8'
  const MARK_BAR = 'M12 47h40'
  const REPORT_NOTE = 'Results calculated automatically by CalcLines'

  function formatDay(year, month, day) {
    return formatSelect.value === 'comma-decimal' ? `${day}/${month}/${year}` : `${month}/${day}/${year}`
  }

  /** What the PDF and the image have in common. */
  function buildReport(lines) {
    const two = (n) => String(n).padStart(2, '0')
    const now = new Date()
    const headers = lines.filter((line) => line.kind === 'header')
    const first = lines.findIndex((line) => line.expression.trim() !== '')
    // A single header on top is the title of the document; more than one are sections.
    const titled = headers.length === 1 && lines[first] === headers[0] && headers[0].result.trim() !== ''
    const rows = lines.map((line, index) => ({line, number: index + 1})).slice(titled ? first + 1 : 0)
    while (rows.length && rows[0].line.expression.trim() === '') rows.shift()
    const usesRates = currentMode() === 'numbers' && ratesDate
      && lines.some((line) => line.highlight.some((segment) => segment.tag === 'currency'))
    return {
      title: titled ? headers[0].result.trim() : currentMode() === 'datetime' ? 'Date & time calculation' : 'Calculation',
      stamp: `${formatDay(now.getFullYear(), two(now.getMonth() + 1), two(now.getDate()))} ${two(now.getHours())}:${two(now.getMinutes())}`,
      rates: usesRates ? `Exchange rates of ${formatRatesDate()}` : '',
      rows,
    }
  }

  function renderPrintSheet(lines) {
    const report = buildReport(lines)
    const rows = report.rows.map(({line, number}) => {
      const kind = ['header', 'description', 'total', 'comment'].includes(line.kind) ? line.kind : undefined
      const header = line.kind === 'header'
      const text = buildLineHtml(header ? line.result : line.expression, header ? [] : line.highlight, kind, -1)
      const note = combinedNote(line)
      const answer = exportAnswer(line)
      return `<tr class="print-${line.kind}"><td class="print-number">${line.kind === 'nothing' ? '' : number}</td>`
        + `<td>${text}${note ? `<span class="print-note">${note}</span>` : ''}</td>`
        + `<td class="print-answer">${answer && line.kind !== 'error' ? '<span class="print-equals">=</span>' : ''}${escapeHtml(answer)}</td></tr>`
    })
    // Opens the live document, so whoever gets the PDF can check the numbers.
    const link = `${location.origin}${location.pathname}#${plainShareHash()}`
    const check = location.protocol === 'https:' && link.length < 30000
      ? `<a href="${link}">Open this calculation and check it</a>` : ''
    // The results column is as wide as the longest answer, so notes get the rest.
    // Error messages and very long answers wrap.
    const longest = Math.max(...report.rows.map(({line}) => line.kind === 'error' ? 0 : exportAnswer(line).length), 0)
    printSheet.style.setProperty('--answer-chars', Math.min(26, Math.max(10, longest)))
    printSheet.innerHTML = `
      <div class="print-top">
        <svg viewBox="0 0 64 64" width="40" height="40"><rect width="64" height="64" rx="15"/><path d="${MARK_LINE}"/><path class="bar" d="${MARK_BAR}"/></svg>
        <div><strong>${escapeHtml(report.title)}</strong><span>Calculated with CalcLines</span></div>
        <div class="print-stamp">${report.stamp}</div>
      </div>
      <table>
        <thead><tr><th class="print-number">#</th><th>Calculation</th><th class="print-answer">Result</th></tr></thead>
        <tbody>${rows.join('')}</tbody>
      </table>
      <div class="print-foot">
        <span>${[REPORT_NOTE, report.rates].filter(Boolean).join(' · ')}</span>${check}
      </div>`
  }

  // Hooked to the print events so that the browser's own Ctrl/⌘+P works too.
  const pageTitle = document.title
  window.addEventListener('beforeprint', () => {
    const lines = exportLines()
    renderPrintSheet(lines)
    document.title = exportTitle(lines) // the suggested PDF file name
  })
  window.addEventListener('afterprint', () => {
    document.title = pageTitle
  })

  async function copyDocument(lines) {
    const text = lines.map((line) => {
      const answer = exportAnswer(line)
      const values = valuesUsed(line)
      const used = values.length ? ` (${values.join(', ')})` : ''
      return answer ? `${line.expression.trimEnd()}${used} → ${answer}` : line.expression.trimEnd()
    }).join('\n')
    const html = '<table>' + lines.map((line) => {
      const bold = line.kind === 'header' || line.kind === 'total' ? 'font-weight:bold;' : ''
      const expression = line.kind === 'header' ? line.result : line.expression
      // mso-number-format keeps Excel from reading the expression as a formula.
      return `<tr><td style="${bold}mso-number-format:'\\@'">${escapeHtml(expression)}</td>`
        + `<td style="color:#687a70">${escapeHtml(valuesUsed(line).join(', '))}</td>`
        + `<td style="${bold}text-align:right">${escapeHtml(exportAnswer(line))}</td></tr>`
    }).join('') + '</table>'
    try {
      await navigator.clipboard.write([new ClipboardItem({
        'text/plain': new Blob([text], {type: 'text/plain'}),
        'text/html': new Blob([html], {type: 'text/html'}),
      })])
      return true
    } catch (e) {
      return copyText(text)
    }
  }

  function buildCsv(lines) {
    // Spreadsheets in 1.234,56 locales expect `;` between cells and a decimal comma.
    const comma = formatSelect.value === 'comma-decimal'
    const cell = (value) => /[",;\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value
    const rows = lines.map((line, index) => {
      // A leading apostrophe keeps spreadsheets from running the note as a formula.
      const expression = line.expression.replace(/^(?=\s*[=+\-@])/, "'")
      const raw = line.kind === 'error' ? '' : line.raw
      const isNumber = /^-?\d+(\.\d+)?(e[+-]?\d+)?%?$/i.test(raw)
      return [String(index + 1), expression, valuesUsed(line).join(' | '), exportAnswer(line), comma && isNumber ? raw.replace('.', ',') : raw]
    })
    // The BOM is how Excel recognises UTF-8.
    return '\uFEFF' + [['Line', 'Expression', 'Values used', 'Result', 'Value'], ...rows]
      .map((row) => row.map(cell).join(comma ? ';' : ',')).join('\r\n') + '\r\n'
  }

  function download(name, content, type) {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([content], {type}))
    link.download = name
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(link.href), 10000)
  }

  /**
   * Places styled pieces ({text, color, bold, italic, hint}) in rows of the given
   * width. A piece with a hint is as wide as the longer of the two, so hints
   * never run into each other.
   */
  function layoutPieces(ctx, pieces, width, font) {
    const rows = [{items: [], width: 0, hinted: false}]
    const place = (piece, text) => {
      ctx.font = font(piece)
      let size = ctx.measureText(text).width
      if (piece.hint) {
        ctx.font = font({hint: true})
        size = Math.max(size, ctx.measureText(piece.hint).width)
      }
      let row = rows[rows.length - 1]
      if (row.width + size > width && row.items.length) {
        if (/^\s+$/.test(text)) return
        row = {items: [], width: 0, hinted: false}
        rows.push(row)
      }
      if (size > width && !piece.hint && [...text].length > 1) {
        for (const ch of text) place(piece, ch)
        return
      }
      row.items.push({...piece, text, x: row.width})
      row.width += size
      if (piece.hint) row.hinted = true
    }
    for (const piece of pieces) {
      if (piece.hint) place(piece, piece.text)
      else for (const word of piece.text.match(/\s+|\S+/g) || []) place(piece, word)
    }
    return rows
  }

  /** Draws the document as a picture, always with the light palette. */
  function renderImage(lines) {
    const report = buildReport(lines)
    const palette = getComputedStyle(printSheet)
    const color = (name) => palette.getPropertyValue(name).trim()
    const tokenColor = (tag) => color(`--c-${tag}`) || color('--text')
    const mono = getComputedStyle(document.body).fontFamily
    const ui = getComputedStyle(exportButton).fontFamily
    const font = (piece) => piece.hint === true ? `10.5px ${mono}`
      : `${piece.italic ? 'italic ' : ''}${piece.bold ? '600 ' : ''}15px ${mono}`
    const pad = 28, numberWidth = 34, gap = 24, inner = 18
    const rowHeight = 28, hintHeight = 11, topHeight = 84, headHeight = 34, footHeight = 52

    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')

    const rows = report.rows.map(({line, number}) => {
      const kind = line.kind
      const bold = kind === 'header' || kind === 'total'
      const italic = kind === 'description' || kind === 'comment'
      const base = bold || italic ? tokenColor(kind) : color('--text')
      const text = kind === 'header' ? line.result : line.expression.trimEnd()
      const pieces = []
      let at = 0
      const push = (end, fill, hint) => {
        if (end > at) pieces.push({text: text.slice(at, end), color: fill, bold, italic, hint})
        at = Math.max(at, end)
      }
      const segments = kind === 'header' ? [] : line.highlight.slice().sort((a, b) => a.start - b.start)
      for (const segment of segments) {
        push(Math.min(segment.start, text.length), base)
        push(Math.min(segment.end, text.length), kind === 'total' ? base : tokenColor(segment.tag), segment.hint)
      }
      push(text.length, base)
      const note = combinedNote(line)
      if (note) pieces.push({text: `  ${note}`, color: color('--muted')})
      const answer = exportAnswer(line)
      const answerPieces = answer ? [{
        text: answer, bold: kind !== 'error',
        color: kind === 'error' ? color('--c-error') : kind === 'total' ? color('--accent') : color('--text'),
      }] : []
      return {kind, number, pieces, answerPieces}
    })

    const widest = (key, max) => Math.min(max, Math.ceil(Math.max(0, ...rows.map((row) => layoutPieces(ctx, row[key], Infinity, font)[0].width))))
    const textWidth = Math.max(250, widest('pieces', 480))
    const answerWidth = Math.max(90, widest('answerPieces', 300))
    const answerLeft = pad + numberWidth + textWidth + gap
    const width = answerLeft + inner * 2 + 24 + answerWidth

    let height = topHeight + headHeight
    for (const row of rows) {
      row.left = layoutPieces(ctx, row.pieces, textWidth, font)
      row.right = layoutPieces(ctx, row.answerPieces, answerWidth, font)
      row.top = height
      const leftHeight = row.left.reduce((sum, r) => sum + rowHeight + (r.hinted ? hintHeight : 0), 0)
      row.height = Math.max(leftHeight, row.right.length * rowHeight)
      height += row.height
    }
    const bottom = height
    height += footHeight

    // Phones refuse very large canvases: long documents get fewer pixels, down to
    // the point where the text would be hard to read.
    const scale = Math.min(2, 16000 / height, Math.sqrt(16e6 / (width * height)))
    if (scale < 1) return Promise.reject(new Error('Too long for an image. Export it as PDF instead.'))
    canvas.width = Math.floor(width * scale)
    canvas.height = Math.floor(height * scale)
    ctx.scale(scale, scale)
    ctx.textBaseline = 'middle'

    const fill = (name, x, y, w, h) => {
      ctx.fillStyle = color(name)
      ctx.fillRect(x, y, w, h)
    }
    const write = (text, x, y, style, name, align = 'left', max) => {
      ctx.font = style
      ctx.fillStyle = name.startsWith('--') ? color(name) : name
      ctx.textAlign = align
      ctx.fillText(text, x, y, max)
    }

    fill('--panel', 0, 0, width, height)

    // Top band
    fill('--accent', 0, 0, width, topHeight)
    ctx.save()
    ctx.translate(pad - 8, topHeight / 2 - 28)
    ctx.scale(0.88, 0.88)
    ctx.lineWidth = 5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#ffffff'
    ctx.stroke(new Path2D(MARK_LINE))
    ctx.strokeStyle = color('--marker')
    ctx.stroke(new Path2D(MARK_BAR))
    ctx.restore()
    const titleLeft = pad + 54
    write(report.stamp, width - pad, topHeight / 2 + 12, `12px ${ui}`, '#d5e9e0', 'right')
    write(report.title, titleLeft, topHeight / 2 - 11, `600 19px ${ui}`, '#ffffff', 'left', width - pad - titleLeft)
    write('Calculated with CalcLines', titleLeft, topHeight / 2 + 12, `12px ${ui}`, '#d5e9e0')

    // Columns
    fill('--result-tint', answerLeft, topHeight, width - answerLeft, bottom - topHeight)
    const headY = topHeight + headHeight / 2 + 1
    write('CALCULATION', pad + numberWidth, headY, `600 10.5px ${ui}`, '--muted')
    write('RESULT', width - pad + 6, headY, `600 10.5px ${ui}`, '--muted', 'right')
    fill('--border', 0, topHeight + headHeight - 1, width, 1)

    for (const row of rows) {
      const total = row.kind === 'total'
      if (total) {
        fill('--total-tint', 0, row.top, width, row.height)
        fill('--accent', 0, row.top, width, 1.5)
      } else if (row.kind !== 'nothing') {
        fill('--border', pad, row.top + row.height - 1, width - pad, 1)
      }
      let y = row.top
      row.left.forEach((r, index) => {
        if (r.hinted) y += hintHeight
        const middle = y + rowHeight / 2
        if (index === 0 && row.kind !== 'nothing') write(String(row.number), pad + 14, middle, `11px ${mono}`, '--muted', 'right')
        for (const item of r.items) {
          write(item.text, pad + numberWidth + item.x, middle, font(item), item.color)
          if (item.hint) write(item.hint, pad + numberWidth + item.x, middle - 14, font({hint: true}), '--accent')
        }
        y += rowHeight
      })
      // The answer sits on the last row of its expression.
      const answerTop = row.top + row.height - row.right.length * rowHeight
      row.right.forEach((r, index) => {
        const middle = answerTop + rowHeight * (index + 0.5)
        for (const item of r.items) write(item.text, width - pad + 6 - r.width + item.x, middle, font(item), item.color)
        if (index === 0 && r.items.length && row.kind !== 'error') write('=', answerLeft + inner - 4, middle, `15px ${mono}`, '--accent')
      })
    }

    fill('--accent', 0, bottom, width, 1.5)
    const note = [REPORT_NOTE, report.rates].filter(Boolean).join(' · ')
    write(note, pad, bottom + footHeight / 2, `11.5px ${ui}`, '--muted', 'left', width - pad * 2)

    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Could not draw the image.')), 'image/png')
    })
  }

  /** On touch devices the picture goes straight to the share sheet. */
  async function exportImage(lines, name) {
    const blob = await renderImage(lines)
    const file = new File([blob], `${name}.png`, {type: 'image/png'})
    const touch = window.matchMedia('(pointer: coarse)').matches
    if (touch && navigator.canShare && navigator.canShare({files: [file]})) {
      try {
        await navigator.share({files: [file]})
        return
      } catch (e) {
        if (e.name === 'AbortError') return
      }
    }
    download(file.name, blob, 'image/png')
  }

  exportOptions.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-export]')
    if (!button) return
    setMenu(exportButton, false)
    const lines = exportLines()
    if (lines.length === 0) return flash('Nothing to export yet')
    const name = exportTitle(lines).replace(/[\\/:*?"<>|\x00-\x1f]+/g, '-').slice(0, 80)
    if (button.dataset.export === 'pdf') {
      window.print()
    } else if (button.dataset.export === 'png') {
      exportImage(lines, name).catch((e) => flash(e.message))
    } else if (button.dataset.export === 'copy') {
      flash(await copyDocument(lines) ? 'Document copied with its answers' : 'Could not copy the document')
    } else {
      download(`${name}.csv`, buildCsv(lines), 'text/csv;charset=utf-8')
    }
  })

  // --- New pad ------------------------------------------------------------------
  // Clearing is a normal edit, so one undo brings the previous text back.

  document.getElementById('new').addEventListener('click', () => {
    input.focus()
    if (input.value.length === 0) return
    insertText('', 0, input.value.length)
    workspace.scrollTop = 0
    flash('New pad · undo restores the previous one')
  })

  /** What was in the editor before a shared link replaced it. */
  let replacedDocument = null

  async function importFromHash() {
    const match = /[#&]([dz])=([A-Za-z0-9_-]+)/.exec(location.hash)
    if (!match) return false
    try {
      const data = await decodeShare(match[1], match[2])
      if (data.f && formatSelect.querySelector(`option[value="${data.f}"]`)) formatSelect.value = data.f
      const mode = data.m === 'datetime' ? 'datetime' : 'numbers'
      modeSelect.value = mode
      const text = typeof data.t === 'string' ? data.t : ''
      const own = read(STORAGE.doc(mode))
      if (own && own.trim() !== '' && own !== text) replacedDocument = own
      input.value = text
      write(STORAGE.format, formatSelect.value)
      write(STORAGE.mode, mode)
      persistDocument()
      history.replaceState(null, '', location.pathname + location.search)
      return true
    } catch (e) {
      console.warn('Invalid share link', e)
      flash('This link could not be opened')
      return false
    }
  }

  // --- Results interaction ----------------------------------------------------

  // What was last copied from the results column: pasting it back into the
  // editor inserts a live `lineN` reference instead of the raw value.
  let lastCopied = null

  results.addEventListener('mousedown', (event) => {
    // Keep the caret where it is in the editor.
    event.preventDefault()
  })

  async function copyLine(index, host) {
    const line = lastLines[index]
    if (!line || !line.result || SILENT_KINDS.includes(line.kind)) return
    const value = line.raw || line.result
    const ok = await copyText(value)
    if (ok) {
      lastCopied = {value, line: index}
      const badge = document.createElement('span')
      badge.className = 'copied'
      badge.textContent = 'Copied'
      host.appendChild(badge)
      setTimeout(() => badge.remove(), 1300)
    }
  }

  results.addEventListener('click', (event) => {
    const row = event.target.closest('.result-row')
    if (row) copyLine(Number(row.dataset.line), row)
  })

  // Pointing at an answer lights up the line it belongs to.
  let hoveredLine = null
  function setHoveredLine(row) {
    const target = row ? highlight.children[Number(row.dataset.line)] : null
    if (target === hoveredLine) return
    if (hoveredLine) hoveredLine.classList.remove('hover')
    if (target) target.classList.add('hover')
    hoveredLine = target || null
  }
  results.addEventListener('mouseover', (event) => setHoveredLine(event.target.closest('.result-row')))
  results.addEventListener('mouseleave', () => setHoveredLine(null))

  dockResult.addEventListener('mousedown', (event) => event.preventDefault())
  dockResult.addEventListener('click', () => copyLine(Math.max(activeLine, 0), dockResult))

  // --- Dock keys ----------------------------------------------------------------
  // Operators and words that phone keyboards bury two layers deep, plus undo and
  // redo, which have no gesture on touch because the editor keeps its own history.

  const DOCK_KEYS = {
    numbers: ['+', '-', '*', '/', '(', ')', '%', '^', '=', '$', ':', 'prev', 'sum', 'avg', 'in', 'of'],
    datetime: ['+', '-', ':', '/', '(', ')', '=', 'today', 'now', 'days', 'hours', 'min', 'weeks', 'prev', 'in', 'ago'],
  }
  const KEY_LABELS = {'*': '×', '/': '÷', '-': '−'}

  function renderDockKeys(mode) {
    const actions = [
      ['undo', '↶', 'Undo'],
      ['redo', '↷', 'Redo'],
      ['prevline', '↵ prev', 'New line starting with prev'],
    ]
    let html = ''
    for (const [action, label, title] of actions) {
      html += `<button type="button" class="action" data-action="${action}" title="${title}" aria-label="${title}">${label}</button>`
    }
    html += '<span class="sep"></span>'
    for (const key of DOCK_KEYS[mode]) {
      const word = /^[a-z]/.test(key)
      const label = mode === 'numbers' && KEY_LABELS[key] ? KEY_LABELS[key] : key
      html += `<button type="button"${word ? ' class="word"' : ''} data-key="${escapeHtml(key)}">${escapeHtml(label)}</button>`
    }
    html += '<span class="sep"></span>'
    html += '<button type="button" class="action" data-action="hide" title="Hide keyboard" aria-label="Hide keyboard">⌄</button>'
    dockKeys.innerHTML = html
    dockKeys.scrollLeft = 0
    updateHistoryButtons()
  }

  function updateHistoryButtons() {
    const undo = dockKeys.querySelector('[data-action="undo"]')
    const redo = dockKeys.querySelector('[data-action="redo"]')
    if (undo) undo.disabled = undoIndex <= 0
    if (redo) redo.disabled = undoIndex >= undoStack.length - 1
  }

  /** Words get the spaces they need around them; symbols go in as they are. */
  function insertKey(key) {
    if (!/^[a-z]/.test(key)) return insertText(key)
    const before = input.value.slice(0, input.selectionStart)
    const lead = before.length === 0 || /[\s(]$/.test(before) ? '' : ' '
    insertText(lead + key + ' ')
  }

  // Keeps the focus (and so the on-screen keyboard) on the editor.
  dockKeys.addEventListener('mousedown', (event) => event.preventDefault())

  dockKeys.addEventListener('click', (event) => {
    const button = event.target.closest('button')
    if (!button) return
    const action = button.dataset.action
    if (action === 'hide') return input.blur()
    if (document.activeElement !== input) input.focus()
    if (action === 'undo') travelHistory(-1)
    else if (action === 'redo') travelHistory(1)
    else if (action === 'prevline') insertAtCursorLineEnd('\nprev ')
    else insertKey(button.dataset.key)
  })

  input.addEventListener('paste', (event) => {
    if (!lastCopied || !event.clipboardData) return
    const pasted = event.clipboardData.getData('text/plain')
    if (pasted !== lastCopied.value) return
    event.preventDefault()
    insertText(`line${lastCopied.line + 1}`)
  })

  gutter.addEventListener('click', (event) => {
    const row = event.target.closest('.gutter-row')
    if (row) focusLine(Number(row.dataset.line))
  })

  function focusLine(index) {
    const lines = input.value.split('\n')
    let pos = 0
    for (let i = 0; i < index && i < lines.length; i++) pos += lines[i].length + 1
    const end = pos + (lines[index] ? lines[index].length : 0)
    input.focus()
    input.setSelectionRange(end, end)
    updateActiveLine(true)
  }

  // --- Editor events ----------------------------------------------------------

  // --- Keeping lineN references in sync -----------------------------------------

  let previousValue = ''

  function diffText(oldText, newText) {
    const max = Math.min(oldText.length, newText.length)
    let prefix = 0
    while (prefix < max && oldText[prefix] === newText[prefix]) prefix++
    let suffix = 0
    const maxSuffix = max - prefix
    while (suffix < maxSuffix && oldText[oldText.length - 1 - suffix] === newText[newText.length - 1 - suffix]) suffix++
    return {
      prefix,
      removed: oldText.slice(prefix, oldText.length - suffix),
      added: newText.slice(prefix, newText.length - suffix),
    }
  }

  function countLines(text) {
    let n = 0
    for (let i = 0; i < text.length; i++) if (text[i] === '\n') n++
    return n
  }

  /**
   * When lines are inserted or removed, every `lineN` reference pointing to a
   * line that moved is renumbered so it keeps pointing at the same content.
   * Returns true when something was rewritten.
   */
  function renumberReferences(oldText, newText) {
    if (oldText === newText || !/line\d+/i.test(newText)) return false
    const {prefix, removed, added} = diffText(oldText, newText)
    const removedLines = countLines(removed)
    const addedLines = countLines(added)
    if (removedLines === addedLines) return false
    // Replacing several lines with several others (select all, then paste) is ambiguous: leave references alone.
    if (removedLines > 0 && addedLines > 0) return false

    const head = newText.slice(0, prefix)
    const line = countLines(head)                   // 0-based line where the change starts
    const atLineStart = /(^|\n)[ \t]*$/.test(head)  // only whitespace before the change on that line

    let mapLine
    if (addedLines > removedLines) {
      const k = addedLines - removedLines
      const lineEnd = oldText.indexOf('\n', prefix)
      const restOfLine = oldText.slice(prefix, lineEnd === -1 ? oldText.length : lineEnd)
      const contentMovesDown = atLineStart && restOfLine.trim().length > 0
      mapLine = (i) => (i > line || (i === line && contentMovesDown)) ? i + k : i
    } else {
      const k = removedLines - addedLines
      mapLine = (i) => i >= line + k ? i - k : (i > line ? line : i)
    }

    const pattern = /\bline(\d+)\b/gi
    const edits = []
    let m
    while ((m = pattern.exec(newText))) {
      const n = parseInt(m[1], 10)
      if (n < 1) continue
      const mapped = mapLine(n - 1) + 1
      if (mapped !== n) edits.push({start: m.index, end: m.index + m[0].length, text: `line${mapped}`})
    }
    if (edits.length === 0) return false

    let selStart = input.selectionStart
    let selEnd = input.selectionEnd
    for (let i = edits.length - 1; i >= 0; i--) {
      const e = edits[i]
      input.setRangeText(e.text, e.start, e.end, 'preserve')
      const delta = e.text.length - (e.end - e.start)
      if (e.end <= selStart) selStart += delta
      if (e.end <= selEnd) selEnd += delta
    }
    input.setSelectionRange(selStart, selEnd)
    return true
  }

  // --- Undo history -------------------------------------------------------------
  // The editor keeps its own history so that renumbering a reference is undone
  // together with the edit that caused it, instead of counting as a step of its
  // own. The browser's native history is bypassed entirely.

  const COALESCE_MS = 700
  let undoStack = []
  let undoIndex = -1
  let lastEditKind = 'other'
  let lastEditTime = 0
  let restoringHistory = false

  function snapshot() {
    return {value: input.value, start: input.selectionStart, end: input.selectionEnd}
  }

  function resetHistory() {
    undoStack = [snapshot()]
    undoIndex = 0
    lastEditKind = 'other'
    updateHistoryButtons()
  }

  /** Single characters typed or deleted in a row collapse into one history step. */
  function editKind(before, after) {
    const {removed, added} = diffText(before, after)
    if (removed.length === 0 && added.length === 1 && added !== '\n') return 'typing'
    if (added.length === 0 && removed.length === 1 && removed !== '\n') return 'deleting'
    return 'other'
  }

  function recordHistory(before, afterUserEdit, renumbered) {
    const kind = renumbered ? 'other' : editKind(before, afterUserEdit)
    const now = Date.now()
    // Remember where this edit started, so undoing back to the previous state
    // leaves the caret where the user was working.
    if (undoIndex >= 0) {
      const at = diffText(before, afterUserEdit).prefix
      undoStack[undoIndex].start = at
      undoStack[undoIndex].end = at
    }
    const coalesce = kind !== 'other' && kind === lastEditKind && now - lastEditTime < COALESCE_MS && undoIndex >= 0
    if (coalesce) {
      undoStack[undoIndex] = snapshot()
    } else {
      undoStack.length = undoIndex + 1
      undoStack.push(snapshot())
      undoIndex = undoStack.length - 1
    }
    lastEditKind = kind
    lastEditTime = now
    updateHistoryButtons()
  }

  function travelHistory(step) {
    const target = undoIndex + step
    if (target < 0 || target >= undoStack.length) return
    undoIndex = target
    const state = undoStack[undoIndex]
    const start = Math.min(state.start, state.value.length)
    const end = Math.min(state.end, state.value.length)
    restoringHistory = true
    input.value = state.value
    input.setSelectionRange(start, end)
    restoringHistory = false
    previousValue = state.value
    lastEditKind = 'other'
    updateHistoryButtons()
    persistDocument()
    scheduleEvaluation()
  }

  input.addEventListener('beforeinput', (event) => {
    // Undo from the context menu, where there is no keystroke to intercept.
    if (event.inputType === 'historyUndo') {
      event.preventDefault()
      travelHistory(-1)
    } else if (event.inputType === 'historyRedo') {
      event.preventDefault()
      travelHistory(1)
    }
  })

  input.addEventListener('input', () => {
    if (restoringHistory) return
    const before = previousValue
    const afterUserEdit = input.value
    const renumbered = renumberReferences(before, afterUserEdit)
    previousValue = input.value
    recordHistory(before, afterUserEdit, renumbered)
    persistDocument()
    scheduleEvaluation()
  })

  input.addEventListener('keydown', (event) => {
    const meta = event.metaKey || event.ctrlKey
    // Undo and redo are handled here so that a reference renumbering never
    // becomes a step of its own.
    if (meta && (event.key === 'z' || event.key === 'Z')) {
      event.preventDefault()
      travelHistory(event.shiftKey ? 1 : -1)
      return
    }
    if (meta && (event.key === 'y' || event.key === 'Y')) {
      event.preventDefault()
      travelHistory(1)
      return
    }
    // Alt+Enter: start the next line with a reference to this line's answer.
    if (event.key === 'Enter' && event.altKey) {
      event.preventDefault()
      insertAtCursorLineEnd('\nprev')
    }
    // Tab inserts two spaces instead of leaving the editor.
    if (event.key === 'Tab' && !event.shiftKey) {
      event.preventDefault()
      insertText('  ')
    }
  })

  function insertAtCursorLineEnd(text) {
    const pos = input.selectionStart
    const lineEnd = input.value.indexOf('\n', pos)
    const at = lineEnd === -1 ? input.value.length : lineEnd
    insertText(text, at, at)
  }

  /** Inserts text at the caret, or over a range, as one history step. */
  function insertText(text, start, end) {
    const from = start === undefined ? input.selectionStart : start
    const to = end === undefined ? input.selectionEnd : end
    input.setRangeText(text, from, to, 'end')
    input.dispatchEvent(new Event('input'))
  }

  // --- Suggestions --------------------------------------------------------------

  const WORDS = {
    numbers: [
      ['prev', 'the answer above'],
      ['sum', 'sum of the lines above'], ['total', 'sum of the lines above'],
      ['avg', 'average of the lines above'], ['median', 'middle value of the lines above'],
      ['count', 'how many values above'], ['min', 'smallest value above'], ['max', 'largest value above'],
      ['sqrt(', 'square root'], ['abs(', 'without the sign'], ['round(', 'nearest integer'],
      ['floor(', 'round down'], ['ceil(', 'round up'], ['trunc(', 'drop the decimals'],
      ['pi', '3.14159…'],
    ],
    datetime: [
      ['prev', 'the answer above'],
      ['today', 'current date'], ['tomorrow', 'the day after today'], ['yesterday', 'the day before today'],
      ['now', 'current date and time'], ['noon', '12:00'], ['midnight', '00:00'],
      ['next', 'next friday, next month'], ['last', 'last monday, last year'],
      ...['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map((day) => [day, 'next one, or today']),
      ['ago', '3 days ago'],
    ],
  }
  const DATE_UNITS = ['seconds', 'minutes', 'hours', 'days', 'business days', 'weeks', 'months', 'years'].map((unit) => [unit, 'duration'])
  const MAX_SUGGESTIONS = 6

  let suggested = []      // [{text, detail, from}]
  let suggestedIndex = -1 // -1 until the arrows are used

  /** Variables assigned above the given line, with their values. */
  function variablesAbove(line) {
    const found = new Map()
    const lines = input.value.split('\n')
    for (let i = 0; i < line; i++) {
      const match = /^(?:[^:]*:)?\s*(\p{L}[_ \p{L}\p{N}]*?)\s*=/u.exec(lines[i])
      if (!match || /^\s*(#|:|\/\/)/.test(lines[i])) continue
      const info = lastLines[i] && lastLines[i].expression === lines[i] ? lastLines[i] : null
      if (info && info.kind === 'error') continue
      found.set(match[1].toLowerCase(), [match[1], (info && info.result) || 'variable'])
    }
    return [...found.values()]
  }

  function findSuggestions() {
    const caret = input.selectionStart
    if (caret !== input.selectionEnd) return []
    const text = input.value
    const lineStart = text.lastIndexOf('\n', caret - 1) + 1
    const before = text.slice(lineStart, caret)
    if (/^\s*[#:]/.test(before) || before.includes('//')) return []
    if (/[\p{L}\p{N}_]/u.test(text[caret] || '')) return []

    const runtime = getRuntime()
    const mode = currentMode()
    const variables = variablesAbove(countLines(text.slice(0, lineStart)))
    const list = []
    const seen = new Set()

    // Names may have spaces: try every word start, the longest text first.
    const starts = [...before.matchAll(/(?<![\p{L}\p{N}_])\p{L}/gu)].map((match) => match.index)
    if (starts.length === 0) return []
    const last = starts[starts.length - 1]
    if (!/^[\p{L}\p{N}_]+$/u.test(before.slice(last))) {
      if (/\s$/.test(before)) return []
    }

    const add = (items, start, minimum) => {
      const prefix = before.slice(start).toLowerCase()
      if (prefix.length < minimum) return
      for (const [name, detail] of items) {
        const lower = name.toLowerCase()
        if (!lower.startsWith(prefix) || seen.has(lower)) continue
        // Already complete: nothing to offer, and nothing longer to push either.
        if (lower === prefix) return list.splice(0, list.length, null)
        seen.add(lower)
        list.push({text: name, detail, from: lineStart + start})
      }
    }

    for (const start of starts) add(variables, start, 2)
    const lead = before.slice(0, last)
    const converting = /(^|\s)(in|to)\s+$/i.test(lead)
    if (converting || /\d\s*$/.test(lead)) {
      const minimum = converting ? 1 : 2
      add(mode === 'datetime' ? DATE_UNITS : runtime ? runtime.units : [], last, minimum)
      if (mode === 'numbers' && runtime) add(runtime.currencies(), last, minimum)
    }
    if (!converting) add(WORDS[mode], last, 2)
    return list.includes(null) ? [] : list.slice(0, MAX_SUGGESTIONS)
  }

  /** Where a position of the active line is on the screen, measured on the highlighted copy. */
  function positionRect(position) {
    const lineStart = input.value.lastIndexOf('\n', position - 1) + 1
    const row = highlight.children[countLines(input.value.slice(0, lineStart))]
    if (!row) return null
    let column = position - lineStart
    const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (column < node.length) {
        const range = document.createRange()
        range.setStart(node, column)
        range.setEnd(node, column + 1)
        return range.getBoundingClientRect()
      }
      column -= node.length
    }
    return row.getBoundingClientRect()
  }

  function hideSuggestions() {
    if (suggestions.hidden) return
    suggested = []
    suggestedIndex = -1
    suggestions.hidden = true
    input.removeAttribute('aria-activedescendant')
  }

  function renderSuggestions() {
    suggestions.innerHTML = suggested.map((item, index) =>
      `<div class="suggestion" role="option" id="suggestion-${index}" data-index="${index}" aria-selected="${index === suggestedIndex}">`
      + `<span>${escapeHtml(item.text.replace('(', '()'))}</span><small>${escapeHtml(item.detail)}</small></div>`).join('')
      + '<div class="suggestion-hint"><kbd>Tab</kbd> to accept</div>'
    if (suggestedIndex >= 0) input.setAttribute('aria-activedescendant', `suggestion-${suggestedIndex}`)
  }

  function showSuggestions() {
    suggested = findSuggestions()
    suggestedIndex = -1
    if (suggested.length === 0) {
      suggestions.hidden = true
      return
    }
    renderSuggestions()
    suggestions.hidden = false
    const rect = positionRect(suggested[0].from)
    if (!rect) return hideSuggestions()
    const box = suggestions.getBoundingClientRect()
    const bottom = workspace.getBoundingClientRect().bottom
    const below = rect.bottom + 4
    const top = below + box.height > bottom && rect.top - box.height - 4 > 0 ? rect.top - box.height - 4 : below
    suggestions.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - box.width - 8))}px`
    suggestions.style.top = `${top}px`
  }

  function acceptSuggestion(index) {
    const item = suggested[index]
    if (!item) return
    const end = input.selectionStart
    hideSuggestions()
    insertText(item.text, item.from, end)
  }

  input.addEventListener('input', (event) => {
    // Only typing asks for suggestions, not pasting, undoing or inserting from the dock.
    const typed = ['insertText', 'insertCompositionText', 'deleteContentBackward'].includes(event.inputType)
    if (typed) showSuggestions()
    else hideSuggestions()
  })

  // Runs before the editor's own shortcuts.
  input.addEventListener('keydown', (event) => {
    if (suggestions.hidden || event.isComposing) return
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const step = event.key === 'ArrowDown' ? 1 : -1
      suggestedIndex = suggestedIndex < 0
        ? (step > 0 ? 0 : suggested.length - 1)
        : (suggestedIndex + step + suggested.length) % suggested.length
      renderSuggestions()
    } else if (event.key === 'Tab') {
      acceptSuggestion(Math.max(suggestedIndex, 0))
    } else if (event.key === 'Enter' && suggestedIndex >= 0) {
      // Enter is a new line unless a suggestion was picked with the arrows.
      acceptSuggestion(suggestedIndex)
    } else if (event.key === 'Escape') {
      hideSuggestions()
    } else {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Enter'].includes(event.key)) hideSuggestions()
      return
    }
    event.preventDefault()
    event.stopImmediatePropagation()
  }, true)

  suggestions.addEventListener('mousedown', (event) => event.preventDefault())
  suggestions.addEventListener('click', (event) => {
    const item = event.target.closest('.suggestion')
    if (item) acceptSuggestion(Number(item.dataset.index))
  })
  input.addEventListener('blur', hideSuggestions)
  input.addEventListener('mousedown', hideSuggestions)
  workspace.addEventListener('scroll', hideSuggestions)
  window.addEventListener('resize', hideSuggestions)

  for (const eventName of ['click', 'keyup', 'focus', 'select']) {
    input.addEventListener(eventName, () => updateActiveLine())
  }
  document.addEventListener('selectionchange', () => {
    if (document.activeElement === input) updateActiveLine()
  })

  input.addEventListener('scroll', () => {
    highlight.scrollTop = input.scrollTop
  })

  function switchMode(mode) {
    if (mode === currentMode()) return
    persistDocumentFor(previousMode)
    previousMode = mode
    applyMode(mode)
    workspace.scrollTop = 0
  }

  modeSwitch.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-mode]')
    if (button) switchMode(button.dataset.mode)
  })

  let previousMode = 'numbers'
  function persistDocumentFor(mode) {
    // The textarea still holds the previous mode's document at this point.
    write(STORAGE.doc(mode), input.value)
  }

  formatSelect.addEventListener('change', () => {
    write(STORAGE.format, formatSelect.value)
    evaluateNow(input.value)
  })

  window.addEventListener('resize', () => {
    syncRowHeights()
  })

  // Web fonts and the answers column settling can change where lines wrap.
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => syncRowHeights()).observe(highlight)
  }

  // --- Viewport: stay above the on-screen keyboard ------------------------------

  const viewport = window.visualViewport
  let tallest = 0
  let tallestWidth = 0

  function syncViewport() {
    if (!viewport || Math.abs(viewport.scale - 1) > 0.01) return // pinch-zoomed: leave the layout alone
    const root = document.documentElement
    root.style.setProperty('--app-height', `${viewport.height}px`)
    // A rotation starts a new baseline for telling whether the keyboard is up.
    if (viewport.width !== tallestWidth) {
      tallestWidth = viewport.width
      tallest = 0
    }
    tallest = Math.max(tallest, viewport.height)
    root.classList.toggle('kb-open', tallest - viewport.height > 120)
    // iOS pans the page under the keyboard instead of resizing it.
    if (viewport.offsetTop > 0 || window.scrollY > 0) window.scrollTo(0, 0)
    syncRowHeights()
    if (document.activeElement === input) revealActiveLine()
  }

  if (viewport) {
    viewport.addEventListener('resize', syncViewport)
    viewport.addEventListener('scroll', syncViewport)
    syncViewport()
  }

  // iOS zooms the page when a field with text under 16px gets the focus.
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  if (isIOS) {
    const meta = document.querySelector('meta[name="viewport"]')
    if (meta) meta.content += ', maximum-scale=1'
  }

  // --- Resizable answers column ------------------------------------------------

  function setResultWidth(px) {
    if (px) workspace.style.setProperty('--result-width', `${px}px`)
    else workspace.style.removeProperty('--result-width')
    syncRowHeights()
  }

  divider.addEventListener('pointerdown', (event) => {
    event.preventDefault()
    divider.setPointerCapture(event.pointerId)
    divider.classList.add('dragging')
  })

  divider.addEventListener('pointermove', (event) => {
    if (!divider.hasPointerCapture(event.pointerId)) return
    setResultWidth(Math.round(workspace.getBoundingClientRect().right - event.clientX))
  })

  for (const eventName of ['pointerup', 'pointercancel']) {
    divider.addEventListener(eventName, () => {
      if (!divider.classList.contains('dragging')) return
      divider.classList.remove('dragging')
      write(STORAGE.resultWidth, workspace.style.getPropertyValue('--result-width').replace('px', ''))
    })
  }

  divider.addEventListener('dblclick', () => {
    setResultWidth(0)
    write(STORAGE.resultWidth, '')
  })

  const storedWidth = parseInt(read(STORAGE.resultWidth) || '', 10)
  if (storedWidth > 0) setResultWidth(storedWidth)

  // --- Help -------------------------------------------------------------------

  function toggleHelp() {
    if (helpDialog.open) return helpDialog.close()
    ratesInfo.textContent = ratesDate ? `Current rates: ${formatRatesDate()}.` : ''
    helpDialog.showModal()
  }

  helpButton.addEventListener('click', toggleHelp)
  helpClose.addEventListener('click', () => helpDialog.close())
  helpDialog.addEventListener('click', (event) => {
    if (event.target === helpDialog) helpDialog.close()
  })

  helpDialog.addEventListener('click', (event) => {
    const button = event.target.closest('.try')
    if (!button) return
    const mode = button.dataset.mode
    const example = button.dataset.example
    if (mode) switchMode(mode)
    helpDialog.close()
    const separator = input.value.length === 0 || input.value.endsWith('\n') ? '' : '\n'
    input.setRangeText(separator + example, input.value.length, input.value.length, 'end')
    input.dispatchEvent(new Event('input'))
    input.focus()
  })

  document.addEventListener('keydown', (event) => {
    const meta = event.ctrlKey || event.metaKey
    if (event.key === 'F1' || (meta && event.key === '/')) {
      event.preventDefault()
      toggleHelp()
    }
    if (meta && event.shiftKey && (event.key === 'M' || event.key === 'm')) {
      event.preventDefault()
      switchMode(currentMode() === 'numbers' ? 'datetime' : 'numbers')
    }
    if (event.key === 'Escape' && helpDialog.open) helpDialog.close()
  })

  // --- Exchange rates -----------------------------------------------------------
  // Quotes per US dollar, refreshed at most twice a day and kept for offline use.

  const RATES_URLS = [
    'https://latest.currency-api.pages.dev/v1/currencies/usd.min.json',
    'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json',
  ]
  const RATES_MAX_AGE = 12 * 60 * 60 * 1000
  let ratesDate = ''
  let ratesFetched = 0

  function formatRatesDate() {
    const [year, month, day] = ratesDate.split('-')
    return formatDay(year, month, day)
  }

  function useRates(date, perUsd) {
    ratesDate = date
    if (perUsd) getRuntime().setRates(perUsd)
  }

  function loadStoredRates() {
    useRates(getRuntime().defaultRatesDate)
    try {
      const stored = JSON.parse(read(STORAGE.rates) || 'null')
      // A newer version of the app may bundle fresher rates than the stored ones.
      if (!stored || !(stored.date >= ratesDate) || !(stored.perUsd.EUR > 0)) return
      ratesFetched = stored.fetched
      useRates(stored.date, stored.perUsd)
    } catch (e) {
      // Unreadable: keep the bundled rates.
    }
  }

  async function refreshRates() {
    const age = Date.now() - ratesFetched
    if (navigator.onLine === false || (age >= 0 && age < RATES_MAX_AGE)) return
    for (const url of RATES_URLS) {
      try {
        const {date, usd} = JSON.parse(await fetchWithTimeout(url, 10000))
        const perUsd = {}
        for (const [code, value] of Object.entries(usd)) {
          const upper = code.toUpperCase()
          if (value > 0 && getRuntime().isCurrency(upper)) perUsd[upper] = value
        }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !(perUsd.EUR > 0)) throw new Error('Unexpected response.')
        ratesFetched = Date.now()
        if (date < ratesDate) return
        useRates(date, perUsd)
        write(STORAGE.rates, JSON.stringify({date, fetched: ratesFetched, perUsd}))
        evaluateNow(input.value)
        return
      } catch (e) {
        console.warn('Could not update the exchange rates', url, e)
      }
    }
  }

  window.addEventListener('online', refreshRates)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && getRuntime()) refreshRates()
  })

  // --- Installable app ------------------------------------------------------------

  if ('serviceWorker' in navigator && document.documentElement.dataset.build !== 'dev' && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch((e) => console.warn('No offline support', e))
  }

  let installPrompt = null
  window.addEventListener('beforeinstallprompt', (event) => {
    installPrompt = event
    installButton.hidden = false
  })
  window.addEventListener('appinstalled', () => { installButton.hidden = true })
  installButton.addEventListener('click', async () => {
    if (!installPrompt) return
    installPrompt.prompt()
    await installPrompt.userChoice
    installPrompt = null
    installButton.hidden = true
  })

  // --- Hot reload (dev server) ------------------------------------------------

  const isHttp = location.protocol === 'http:' || location.protocol === 'https:'
  if (isHttp && 'EventSource' in window && (location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    try {
      const events = new EventSource('/events')
      events.addEventListener('message', (event) => {
        try {
          const payload = JSON.parse(event.data)
          if (payload.type === 'reload') location.reload()
          if (payload.type === 'error') {
            status.dataset.state = 'error'
            status.textContent = 'Build failed: ' + payload.message
          }
        } catch (e) {
          // ignore
        }
      })
    } catch (e) {
      // ignore
    }
  }

  // --- Startup ----------------------------------------------------------------

  applyTheme(read(STORAGE.theme) || 'auto')

  function detectFormat() {
    // Locales that write 1.234,56 (pt-BR, de, es, …) get the comma-decimal / dd/mm/yyyy format.
    try {
      const parts = new Intl.NumberFormat(navigator.language).formatToParts(1234.5)
      const decimal = parts.find(part => part.type === 'decimal')
      return decimal && decimal.value === ',' ? 'comma-decimal' : 'dot-thousand'
    } catch (e) {
      return 'dot-thousand'
    }
  }

  const storedFormat = read(STORAGE.format)
  if (storedFormat && formatSelect.querySelector(`option[value="${storedFormat}"]`)) {
    formatSelect.value = storedFormat
  } else {
    formatSelect.value = detectFormat()
  }

  const shortcuts = navigator.platform && /Mac/i.test(navigator.platform) ? '⌘' : 'Ctrl'
  statusRight.innerHTML = `Click a result to copy · <kbd>Alt</kbd>+<kbd>Enter</kbd> <code>prev</code> on next line · <kbd>${shortcuts}</kbd>+<kbd>/</kbd> help · <kbd>${shortcuts}</kbd>+<kbd>⇧</kbd>+<kbd>M</kbd> switch mode`

  async function start() {
    loadStoredRates()
    const imported = await importFromHash()
    const initialMode = imported ? modeSelect.value : (read(STORAGE.mode) === 'datetime' ? 'datetime' : 'numbers')
    previousMode = initialMode
    applyMode(initialMode, imported)
    if (replacedDocument != null) {
      undoStack.unshift({value: replacedDocument, start: 0, end: 0})
      undoIndex = 1
      updateHistoryButtons()
      flash('Shared document opened · undo brings yours back')
    }
    refreshRates()
    // On touch devices focusing would pop the keyboard over the document.
    if (!window.matchMedia || !window.matchMedia('(pointer: coarse)').matches) input.focus()
    updateActiveLine(true)
    // The sample is a tour: start it from the top.
    if (input.value === SAMPLES[initialMode]) workspace.scrollTop = 0
  }

  if (getRuntime()) {
    start()
  } else {
    let attempts = 0
    const poll = setInterval(() => {
      attempts++
      if (getRuntime()) {
        clearInterval(poll)
        start()
      } else if (attempts >= 80) {
        clearInterval(poll)
        status.dataset.state = 'error'
        status.textContent = 'Runtime bundle missing. Run `npm run build:runtime`.'
      }
    }, 50)
  }
})()
