# Contributing

Contributions of data corrections, new sources and code are welcome. The project's value depends on traceable data, so data changes follow stricter rules than code changes.

## Data rules

1. **One documented source per value.** Record the source in `sources` (with a DOI where one exists) and the specific record in `composition.source_record` (for example, a table code or FDC ID). Values taken from memory, from secondary websites without a primary record, or from product labels are not accepted as sourced values.
2. **Describe the food as the source describes it.** Set `food.description`, `food.condition` (`dry`, `dried` or `fresh`) and `edible_part`. Do not convert values between states before entry; the explorer converts them. Set `region` to `andes` or `amazonia`, and `origin` to `native`, `introduced` or `unresolved` by the rule in the methodology (Section 2). Give the Spanish common name in `names.es`, other English names in `names.alternative_en` and local names (Spanish, Quechua, Aymara and others) in `names.alternative`; the Spanish page shows only `names.es` and the local names.
3. **Keep values from one sample or table entry together.** Do not combine water from one source with protein from another. The one exception is a component the main record does not report at all: it may come from a second source, under the rule in the methodology ([Section 6.1](docs/methodology.md#61-verification-levels-per-value), version 0.157.0). Give that value its own `source`, `source_record` and `note`. Never use a second source to replace a value the main record gives.
4. **Set the verification level honestly.** Use `verified` only after checking the primary record yourself, `corroborated` for agreement with a secondary copy, and `unverified` otherwise.
5. **Use proxies explicitly.** If the source food differs from the crop (for example, the species is not specified), set `match` to `proxy` and add a `proxy-match` flag.
6. **Cite every note.** Notes on bioactive compounds and antinutrients must cite at least one source. Set `checked` to `true` only after comparing the statement with the source (at least its abstract). Describe composition, not health effects; where evidence comes from cell or animal studies, say so.
7. **Write in British English.** Use SI units per 100 g edible portion.
8. **Translate what you add.** Every dataset text the page shows (notes, methods, flags, food descriptions, pending notes, photo alt text) needs a Spanish entry in `data/translations/es.json`, keyed by the exact English text; use a decimal comma in Spanish numbers. `npm test` fails if a string is missing or an entry is no longer used. Do not translate titles of works or record names.

## Workflow

```bash
npm ci
```

Edit `data/andean-crops.json`, then:

```bash
npm run validate
```

```bash
npm run export
```

```bash
npm run check
```

Commit the JSON and the regenerated CSV together. Describe each source and verification step in the pull request, and add an entry to `CHANGELOG.md`.

Dataset versions follow semantic versioning: **major** for schema changes that break consumers, **minor** for new crops, components or sources, and **patch** for corrections.

## Code conventions

- ES modules without a build step. Calculations live in pure modules (`nutrition.js`, `catalogue.js`, `citations.js`, `i18n.js`); only `app.js`, `dom.js` and `main.js` touch the DOM.
- Interface text lives in `assets/js/i18n.js`. Add every new string in English and Spanish; tests check that both catalogues have the same keys and placeholders. Dataset text (notes, methods, flags) is curated in English.
- Build DOM nodes with `h()` from `dom.js`; never assign dataset content to `innerHTML`.
- Add or update `node:test` tests for every behaviour change, and keep `npm run check` passing.
- Keep the page usable by keyboard and screen reader, with text contrast of at least 4.5:1.
