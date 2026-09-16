# Numbr Playground

A fork of [antonmedv/numbr](https://github.com/antonmedv/numbr): a calculator
that reads like a notepad. This playground adds line references (`prev`,
`line3`), aggregates (`sum`, `avg`, `count`, `min`, `max`, `median`), math
functions, comments, a **Date & time mode** (`today - 900 days`,
`10:00 + 90 secs`, `20/10/1988 - 20/11/1988`), a built-in help panel, current
line highlighting, dark mode and shareable links.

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
| `format.ts` | Number formats (`1,234.56` / `1.234,56`) and date order. |
| `shared.ts` | Helpers shared by both modes (descriptions, comments, `prev` / `lineN`). |
| `web/runtime-client.ts` | Browser entry point that exposes `window.NumbrRuntime`. |
| `public/` | The playground UI (`index.html`, `app.js`, `styles.css`). |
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

`dist/` contains `index.html`, `app.js`, `styles.css` and a minified
`numbr.js`. Open `dist/index.html` directly in a browser: everything runs
locally and no network requests are made. Preferences (mode, number format,
theme) and the documents of both modes are stored in `localStorage`.

## License

MIT, inherited from the original Numbr repository.
