# CalcLines

<img src="public/icons/icon.svg" width="72" alt="">

*Rascunho que faz a conta.* A calculator that reads like a notepad: write
anything, one line at a time, and the answers show up next to it.

- Arithmetic, percentages, variables, functions, line references (`prev`,
  `line3`) and aggregates (`sum`, `avg`, `count`, `min`, `max`, `median`)
- Currencies with daily exchange rates (`R$ 100 in usd`)
- Units of measure (`5 km in miles`, `2 kg + 300 g`, `180 C in F`)
- A **Date & time mode** (`today + 10 business days`, `10:00 + 90 secs`)
- Suggestions while typing, dark mode and built-in help
- Links that carry the document, with an optional short version
- Export to PDF, PNG, CSV or the clipboard
- Installable, and works offline

It is a fork of [antonmedv/numbr](https://github.com/antonmedv/numbr).

Demo: https://gustavotrott.github.io/numbr/dist/

See [DOCS.md](DOCS.md) for the full language reference (also available from
the **Help** button inside the app).

## Requirements

- Node.js 18+
- npm

```bash
npm install
```

## Commands

| Command | Description |
| --- | --- |
| `npm run serve` | Development server with hot reload on `http://localhost:3000`. |
| `npm test` | Run the test suite (AVA). |
| `npm run typecheck` | Type-check the project. |
| `npm run build:runtime` | Bundle the evaluator into `public/numbr.js`. |
| `npm run update:rates` | Refresh `data/rates.json`, the exchange rates bundled for offline use. |
| `npm run build:static` | Produce a self-contained `dist/` folder that works offline. |
| `./deploy.sh` | Build `dist/` and publish it to GitHub Pages. |

## Development

`npm run serve` serves `public/`, rebuilds `public/numbr.js` with esbuild
whenever a source file changes and reloads open pages. The document you are
editing is kept in `localStorage`, so reloads never lose your work.

## Project layout

| Path | Purpose |
| --- | --- |
| `parser/`, `nodes.ts`, `operators.ts` | Lexer, parser and evaluator for the Numbers mode. |
| `datetime/` | Lexer, evaluator and formatting for the Date & time mode. |
| `runtime.ts` | Evaluates a whole document line by line for either mode. |
| `units.ts` | Units of measure and conversions. |
| `currencies.ts`, `data/` | Currency names, codes and bundled exchange rates. |
| `format.ts` | Number formats (`1,234.56` / `1.234,56`) and date order. |
| `shared.ts` | Helpers shared by both modes (descriptions, comments, `prev` / `lineN`). |
| `web/runtime-client.ts` | Browser entry point that exposes `window.NumbrRuntime`. |
| `public/` | The UI (`index.html`, `app.js`, `styles.css`), the service worker, the manifest and the icons. |
| `scripts/` | Dev server and build scripts. |

## Deploy

```bash
./deploy.sh
```

The script type-checks, runs the tests, rebuilds `dist/`, commits and pushes to
the current branch, then waits until the site actually serves that build and
prints the URL.

| Flag | Effect |
| --- | --- |
| `-m "message"` | Commit message. |
| `--only-dist` | Commit `dist/` alone, leaving source changes out. |
| `--no-push` | Build and commit without pushing. |
| `--skip-tests` | Skip the type check and the test suite. |
| `-y` | Do not ask for confirmation. |

The site is served from the repository itself, so GitHub Pages must be set to
the `master` branch with the root folder. A `build.txt` file inside `dist/`
holds a hash of the build, which is how the script tells whether the published
site is already up to date. Running the deploy twice without changing anything
creates no new commit.

## Static build

```bash
npm run build:static
```

`dist/` is self-contained. The build stamps a content hash into `index.html`
and `sw.js`, so each release gets its own offline cache. Preferences and the
documents of both modes are stored in `localStorage`.

## Network requests

Everything is evaluated in the browser. Only two things use the network:

- Exchange rates, at most twice a day, from
  [currency-api](https://github.com/fawazahmed0/exchange-api). Nothing about
  the document is sent.
- **Share → Copy short link**, only when clicked, which sends the link (and so
  the document inside it) to is.gd or, if that fails, da.gd.

## License

MIT, inherited from the original Numbr repository. The wordmark is drawn with
[Bricolage Grotesque](https://github.com/ateliertriay/bricolage) (OFL).
