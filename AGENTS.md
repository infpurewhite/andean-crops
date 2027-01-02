# AGENTS.md

Project conventions for any coding agent (Antigravity, Claude Code, Codex,
Gemini CLI) working in this repository. Read this before making changes.

## What this project is

**Andean Crops Nutrient Composition Explorer** — a curated, FAO/INFOODS-aligned
JSON dataset (`data/andean-crops.json`, 142 crops) and zero-build bilingual
(**English / Español**) static web explorer (`index.html`) plus Bolivia
occurrence map (`map.html`). It also serves as the verified upstream nutrition
dataset for downstream apps (such as `pachamama-bros`) and is deployed to
`anniececy-web/andean-crops/`.

Read `CONTRIBUTING.md`, `docs/methodology.md`, and `docs/data-audit.md` before
editing dataset records or validation rules.

## Commands

Requires **Node.js 22+**.

```bash
npm ci                                 # pinned install from package-lock.json
npm start                              # local HTTP server at http://127.0.0.1:8000/
npm run lint                           # ESLint (eslint.config.js)
npm run validate                       # JSON Schema + provenance & plausibility checks
npm test                               # node:test suites (domain, dataset, mutations, i18n)
npm run export                         # regenerate data/derived/andean-crops-long.csv
npm run check                          # full CI gate: lint && validate && test
npm run check:references               # verify DOIs against Crossref (online)
npm run site:copy -- <target-dir>      # copy static runtime files + SOURCE.txt to host site
```

Always serve over HTTP (`npm start`) when testing in a browser—ES modules and
`fetch()` are blocked on `file://`.

## Codebase map

```
index.html, map.html           static pages (rendered from JSON datasets, no build step)
assets/css/                    styles.css (WCAG AA, responsive, print), map.css
assets/js/
  nutrition.js, catalogue.js,  pure domain modules (no DOM access)
  citations.js, i18n.js,
  locations.js
  app.js, dom.js, main.js,     DOM rendering and page controllers
  map.js
assets/img/crops/              crop photographs (WebP, Wikimedia Commons with credits)
data/
  andean-crops.json            canonical dataset (curated in British English)
  crop-locations.json          Bolivia department outlines, occurrences, area stats
  translations/es.json         Spanish translations keyed by exact English text
  andean-crops.schema.json     JSON Schema (draft 2020-12)
  derived/andean-crops-long.csv  generated long-format CSV (do not edit by hand)
docs/                          methodology.md, data-audit.md
scripts/                       validate-dataset.mjs, export-csv.mjs, copy-site.mjs, lib/
tests/                         node:test suites
```

## Scientific and data invariants

- **One documented primary source per value; never estimate gaps.** Every
  composition number must cite an entry in `sources` (with DOI where available)
  and a specific `source_record` (table code or FDC ID). Values from memory,
  secondary blogs, or product labels are not accepted. Unreported components
  stay empty.
- **Keep values from one sample/record together.** Do not mix nutrients across
  sources for the same crop. The sole exception is a component the primary
  record omits entirely, added from a second measured source with its own
  `source`, `source_record`, and `note` (see `docs/methodology.md` §6.1).
- **Honest verification levels and explicit proxies.** Use `verified` only after
  checking the primary record directly, `corroborated` for secondary agreement,
  and `unverified` otherwise. Mark proxy records with `match: "proxy"` and a
  `proxy-match` flag.
- **Describe foods as published.** Set `food.description`, `food.condition`
  (`dry`, `dried`, or `fresh`), `edible_part`, `region` (`andes` or
  `amazonia`), and `origin` (`native`, `introduced`, or `unresolved`). Never
  pre-convert values between dry/fresh states—the explorer computes per-100 g
  dry-matter and per-100 kcal views.
- **British English + complete Spanish translations.** Curate dataset text in
  British English (SI units per 100 g edible portion). Every user-visible
  dataset string must have an exact-key Spanish entry in
  `data/translations/es.json` (decimal commas in Spanish numbers), and every UI
  key must exist in both languages in `assets/js/i18n.js` (`npm test` fails on
  missing or stale entries). Never translate publication titles or original
  source record names.
- **Derived CSV must stay in sync.** After any edit to `data/andean-crops.json`,
  run `npm run export` and commit `data/derived/andean-crops-long.csv` together
  (CI runs `npm run export && git diff --exit-code -- data/derived`).
- **Cited notes, no health claims.** Bioactive/antinutrient notes must cite a
  source, describe composition rather than medical/health effects, and set
  `checked: true` only after verifying against the source.

## Code invariants

- **Zero-build ES modules with strict pure/DOM separation.** Keep calculations
  and state logic in pure modules (`nutrition.js`, `catalogue.js`,
  `citations.js`, `i18n.js`, `locations.js`); only `app.js`, `dom.js`,
  `main.js`, and `map.js` may touch the DOM.
- **No `innerHTML` with dataset content.** Build DOM nodes with `h()` from
  `assets/js/dom.js` so untrusted/dataset strings stay safe text.
- **Accessibility.** Preserve keyboard navigation, screen-reader landmarks/labels,
  and ≥ 4.5:1 text contrast (WCAG AA).

## Protected files and boundaries

- `data/derived/andean-crops-long.csv` — generated only via `npm run export`.
- `data/andean-crops.schema.json` — breaking schema changes require a major
  version bump and downstream coordination (e.g., `pachamama-bros`).
- Edit data here, never in deployed copies (`anniececy-web/andean-crops/`).
- Update `CHANGELOG.md` and semantic version (`package.json` / dataset metadata)
  for dataset changes.

## Working and verification checklist

- Work on a feature branch; never push directly to `main`.
- Add or update `node:test` tests in `tests/` for every behaviour or schema
  validation change.
- Before opening a PR, run:
  1. `npm run export` (if dataset changed) and verify `git diff -- data/derived`
  2. `npm run check` (`lint`, `validate`, and `test`)
  and report the exact commands and results in the PR.
