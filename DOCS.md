# Documentation

CalcLines is a smart calculator combined with a notepad. Each line is evaluated on
its own and its answer appears next to it. Words around the numbers are
ignored, so notes and calculations live together:

```
$500 for tickets + $70 for a taxi        | 570.00 USD
```

The app has two **modes**, selected in the toolbar:

- **Numbers** – arithmetic, percentages, currencies, aggregates and functions.
- **Date & time** – dates, clock times and durations, in the spirit of PHP's
  `strtotime`.

Each mode keeps its own document. The **Format** selector chooses the number
format and, with it, the date order: `1,234.56` uses `mm/dd/yyyy`, `1.234,56`
uses `dd/mm/yyyy`.

## Formatting

| Syntax | Meaning |
| --- | --- |
| `# Title` | Header. Aggregates only look at the lines below the nearest header. |
| `Rent: 1200` | Everything before the first colon is a description. |
| `: note` | A line starting with a colon is only a note. |
| `// comment` | Anything after `//` is ignored. |
| `name = expression` | Assigns a variable. |

## Numbers

- `0.5 + .5` – decimals (`0,5` in the `1.234,56` format)
- `1k`, `1.5M` – thousand and million suffixes
- `1 000 000`, `1,000,000`, `1'000_000` – thousands separators
- `pi` – 3.14159…

## Operators

`+`, `-`, `*` (or `x`, `×`), `/`, `%` (modulus), `^` (power), parentheses.

## Percentages

- `100 + 25%` → 125
- `100 - 25%` → 75
- `25% of 100`, `100 * 25%` → 25
- `20% of 100%` → 20%

## Currencies

Use symbols (`R$`, `$`, `€`, `£`, `¥`, `₽`, `₩`), words (`dollars`, `euros`) or ISO
codes. Convert with `in` or `to`:

- `$100 + 50 EUR`
- `20 CAD in USD`
- `1 btc in usd`
- `R$ 100 in usd`

Exchange rates are mid-market averages, updated daily and kept for offline use.

## Units

Write the unit after the number and convert with `in` or `to`. Mixed units are
converted to the first one; different kinds cannot be combined.

| Kind | Units |
| --- | --- |
| Length | `mm`, `cm`, `m`, `km`, `inches`, `ft`, `yd`, `mi` |
| Area | `cm2`, `m2`, `km2`, `ft2`, `ha`, `acre` |
| Volume | `ml`, `l`, `m3`, `tsp`, `tbsp`, `cup`, `pint`, `gal` (US measures) |
| Weight | `mg`, `g`, `kg`, `t`, `oz`, `lb` |
| Temperature | `C`, `F`, `K` |
| Speed | `km/h`, `m/s`, `mph`, `knots` |
| Data | `B`, `KB`, `MB`, `GB`, `TB`, `KiB`, `MiB`, `GiB` |

- `5 km in miles` → 3.106856 mi
- `2 kg + 300 g` → 2.3 kg
- `3 m * 4 m` → 12 m²
- `10 km / 2 km` → 5
- `$10 / 4 kg` → 2.50 USD

Names work too, in English or Portuguese (`10 miles`, `10 milhas`).

## Variables

Variable names are case-insensitive and may contain letters, digits and spaces:

```
iPhone 15 = $998
AirPods Pro = $249
Price difference: iphone 15 - airpods pro    | 749.00 USD
```

## References to other lines

| Reference | Meaning |
| --- | --- |
| `prev` | The nearest answer above (blank lines, headers and notes are skipped). |
| `prev2`, `prev3`, … | Two, three… answers back. |
| `line5` | The answer of line 5, as numbered in the editor gutter. |

References work in both modes. Referencing the current line or a line below
it is an error.

`lineN` references follow their target: inserting or deleting lines above one
renumbers every reference to it, so it keeps pointing at the same content.
A renumbering is never a separate undo step: one undo reverts the edit and the
renumbering it caused together. If the referenced line itself is deleted, the
reference is left pointing at whatever took its place.

## Aggregates (Numbers mode)

Write one of these words on its own line (optionally followed by more
calculation, e.g. `sum * 12` or `total in eur`) to combine every numeric
answer above it, up to the nearest header. Previous aggregate lines are
skipped, so `sum` followed by `avg` gives the average of the values, not of
the values plus their sum.

| Word | Result |
| --- | --- |
| `sum`, `total` | Sum |
| `avg`, `average`, `mean` | Arithmetic mean |
| `count` | Number of values |
| `min`, `max` | Smallest / largest value |
| `median` | Middle value |

```
# Groceries
Milk $3
Eggs $2
Flour $5
total          | 10.00 USD
avg            | 3.33 USD
```

## Functions

`sqrt(x)`, `abs(x)`, `round(x)`, `floor(x)`, `ceil(x)`, `trunc(x)`.

## Date & time mode

Every line is a date, a time, a date with time, or a duration, combined with
`+`, `-`, `*` and `/`. Aggregates are not available in this mode.

### Dates

| Input | Notes |
| --- | --- |
| `20/10/1988`, `10/20/1988` | Follows the Format setting. `20/10` means the current year. |
| `1988-10-20` | ISO, always year first. |
| `20 oct 1988`, `Oct 20, 1988`, `20 de outubro de 1988` | Month names in English or Portuguese. |
| `today`, `tomorrow`, `yesterday`, `now` | Also `hoje`, `amanhã`, `ontem`, `agora`. |
| `monday` … `sunday` | Next such day (today counts). `next friday` is strictly after today, `last friday` strictly before. |
| `next week`, `last month`, `next year` | Today ± one unit. |
| `3 days ago`, `in 2 weeks` | Relative to today (or now when hours/minutes are involved). |

### Times

`10:00`, `10:00:30`, `10h30`, `9am`, `10:30 pm`, `noon`, `midnight`.
A date followed by a time is a date & time: `tomorrow at 9am`, `20/10/1988 10:00`.

### Durations

A number followed by a unit; several can be chained (`1 hour 30 minutes`,
`2h 15m`). Units in English or Portuguese: seconds (`s`, `sec`, `segundos`),
minutes (`m`, `min`), hours (`h`), days (`d`), weeks (`w`), months (`mo`),
years (`y`).

### Business days

`today + 10 business days`; also `working days`, `workdays` and `dias úteis`.
`30/09/2026 - 15/09/2026 in business days` → `11 business days` (the first date
is not counted). Only Saturdays and Sundays are skipped: holidays are counted
as business days.

### Operations

| Expression | Result |
| --- | --- |
| `10:00 + 90 secs + 10 secs` | `10:01:40` |
| `23:00 + 2 hours` | `01:00 (+1 day)` |
| `17:45 - 09:15` | `8 hours 30 minutes` |
| `20/10/1988 + 10 days` | `30/10/1988 (Sun)` |
| `20/10/1988 - 20/11/1988` | `-31 days` |
| `31/01/2026 + 1 month` | `28/02/2026 (Sat)` (calendar months) |
| `today + 36 hours` | tomorrow at 12:00 |
| `3 x 45 min`, `2 hours / 4` | `2 hours 15 minutes`, `30 minutes` |

### Converting durations

Add `in <unit>` at the end of the line: `90 minutes in hours` → `1.5 hours`,
`(20/11/1988 - 20/10/1988) in weeks` → `4.43 weeks`, `prev in years`. Months
and years are converted with average lengths (30.44 and 365.24 days).

### Variables and notes

```
start = 09:00
end = start + 8 hours       | 17:00
end - start in minutes      | 480 minutes
Meeting: 10:00 + 90 min lunch   | 11:30
```

## Shortcuts

| Keys | Action |
| --- | --- |
| Alt+Enter | Start the next line with `prev`, a live reference to this answer. |
| Ctrl/⌘+/ or F1 | Toggle the help panel. |
| Ctrl/⌘+Z, Ctrl/⌘+Shift+Z | Undo and redo. |
| Ctrl/⌘+Shift+M | Switch mode. |
| Tab, ↑ ↓, Esc | Accept, choose or hide the suggestion under the caret. Without one, Tab inserts two spaces. |
| Click an answer | Copy it. Pasting into the editor inserts a `lineN` reference; elsewhere, the plain value. |
| Share → Copy link | Copy a link containing the document, mode and format. |
| Share → Copy short link | The same link shortened by is.gd or da.gd, which store the document. Avoid it for private content. |
| Export → PDF or print | A calculation report with the answers, the value of each variable and a link to check it. Pick “Save as PDF” in the print window. Ctrl/⌘+P does the same. |
| Export → Image (PNG) | The same report as a picture, to send or download. |
| Export → Copy with answers | Copy every line and its answer: plain text in chats, a table in documents and spreadsheets. |
| Export → Spreadsheet (CSV) | Download lines, the values used, answers and plain numbers. Separators follow the Format setting. |
