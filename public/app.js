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
    let total = 0
    for (let i = 0; i < hlLines.length; i++) {
      const h = hlLines[i].getBoundingClientRect().height
      total += h
      if (gutterRows[i]) gutterRows[i].style.height = `${h}px`
      if (resultRows[i]) resultRows[i].style.height = `${h}px`
    }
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
        : 'Ready.'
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
    themeButton.textContent = theme === 'auto' ? '◐ Auto' : effective === 'dark' ? '☾ Dark' : '☀ Light'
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

  function encodeShare() {
    const payload = JSON.stringify({m: currentMode(), f: formatSelect.value, t: input.value})
    const bytes = new TextEncoder().encode(payload)
    let binary = ''
    bytes.forEach(b => { binary += String.fromCharCode(b) })
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  }

  function decodeShare(encoded) {
    let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/')
    while (base64.length % 4) base64 += '='
    const binary = atob(base64)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
    return JSON.parse(new TextDecoder().decode(bytes))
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

  shareButton.addEventListener('click', async () => {
    const url = `${location.origin}${location.pathname}#d=${encodeShare()}`
    const ok = await copyText(url)
    status.dataset.state = 'idle'
    status.textContent = ok ? 'Share link copied to clipboard.' : 'Could not copy. Link: ' + url
    flash(ok ? 'Share link copied' : 'Could not copy the link')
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

  function importFromHash() {
    const match = /[#&]d=([A-Za-z0-9_-]+)/.exec(location.hash)
    if (!match) return false
    try {
      const data = decodeShare(match[1])
      if (data.f && formatSelect.querySelector(`option[value="${data.f}"]`)) formatSelect.value = data.f
      const mode = data.m === 'datetime' ? 'datetime' : 'numbers'
      modeSelect.value = mode
      input.value = typeof data.t === 'string' ? data.t : ''
      write(STORAGE.format, formatSelect.value)
      write(STORAGE.mode, mode)
      persistDocument()
      history.replaceState(null, '', location.pathname + location.search)
      return true
    } catch (e) {
      console.warn('Invalid share link', e)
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
    if (helpDialog.open) helpDialog.close()
    else helpDialog.showModal()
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

  const imported = importFromHash()
  const initialMode = imported ? modeSelect.value : (read(STORAGE.mode) === 'datetime' ? 'datetime' : 'numbers')
  previousMode = initialMode

  const shortcuts = navigator.platform && /Mac/i.test(navigator.platform) ? '⌘' : 'Ctrl'
  statusRight.innerHTML = `Click a result to copy · <kbd>Alt</kbd>+<kbd>Enter</kbd> <code>prev</code> on next line · <kbd>${shortcuts}</kbd>+<kbd>/</kbd> help · <kbd>${shortcuts}</kbd>+<kbd>⇧</kbd>+<kbd>M</kbd> switch mode`

  function start() {
    applyMode(initialMode, imported)
    // On touch devices focusing would pop the keyboard over the document.
    if (!window.matchMedia || !window.matchMedia('(pointer: coarse)').matches) input.focus()
    updateActiveLine(true)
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
