# Andean Crops Nutrient Composition Explorer

A curated, machine-readable dataset and a static web explorer for the proximate composition, energy, selected minerals and vitamins (vitamin A, thiamine, riboflavin, niacin and vitamin C) of 142 crops: crops of the Andes and neighbouring regions of Peru, important crops of the Bolivian Yungas and inter-Andean valleys, and Amazonian foods eaten in Bolivia. Every value records the state of the food, its source and how far it has been verified. Plausibility checks run in the browser and in continuous integration. The interface is available in English and Spanish.

**Live:** <https://anniececy.com/andean-crops/> (a copy made with `npm run site:copy`; `SOURCE.txt` there records the source commit).

The project follows food-composition conventions (FAO/INFOODS component identifiers and data-checking practice). It reports gaps openly: values whose source is undocumented are kept, labelled and excluded on request, never presented as established.

## What the explorer does

- **Compares on a valid basis.** Values can be shown per 100 g of the food as described, per 100 g dry matter (where water is reported) or per 100 kcal (nutrient density, where fibre is reported). Energy is recalculated in the same way for every crop for the per-100 kcal view, because sources count it differently. The page warns when per-100 g comparisons mix dry seeds, a dried hypocotyl and fresh tubers.
- **Shows provenance for every value**: the source record, whether the source food matches the crop directly or is a proxy, and the verification level.
- **Runs quality checks per crop**: energy recalculated from macronutrients, the sum of proximates, and logical bounds.
- **Cites its evidence.** Statements on bioactive compounds and antinutrients carry Harvard citations. Each crop card has an expandable list of its sources, with DOIs where they exist. Statements not yet checked against the source are marked.
- **Supports search, filters (crop group, region, origin and source status), sorting, card and table views, and shareable URLs.** The region filter separates Andean crops from Amazonian foods. The origin filter separates native crops from introduced ones; with the fruit group (`?group=fruit&origin=native`) it lists the native Andean and Amazonian fruits. Search ignores diacritics, so "canihua" finds Cañihua.
- **Maps the evidence of occurrence in Bolivia** on a separate page (`map.html`): 131 crops at the places, regions or departments that a cited source names, with the cultivated area by department (Instituto Nacional de Estadística, 2024–2025) for 58 of them.
- **Works in English and Spanish, one language at a time.** The EN/ES switch (or `?lang=es` in the URL) gives a complete Spanish version: interface, crop names, notes, methods, flags, food descriptions and photo descriptions. Each version shows only its own language, apart from names that are cited as published (titles of works, authors, file names) and local crop names, which are labelled as such. The choice is remembered.

## Data status (version 0.158.0)

The dataset covers 142 crops: 123 listed under the Andes and 19 under Amazonia. Composition data are entered only where a named source record could be traced; nothing is estimated to fill gaps. Three foods take their fibre from a second measured source, which the page names.

| Status | Crops | Values |
|---|---|---|
| **Peruvian national food composition tables** (Instituto Nacional de Salud, 11th edn, 2023; each record cites its table code) | Cañihua, kiwicha, tarwi, maca, purple corn, mashua, oca, ulluco, yacón, arracacha, achira, chuño, sweet potato, ñuña, sacha inchi, lúcuma, cape gooseberry, tree tomato, pepino dulce, sweet granadilla, banana passionfruit, camu-camu, prickly pear, pacay, Andean blackberry (proxy), ají amarillo, rocoto, caigua, huacatay, paico, mountain papaya, loche squash, sanky, cushuro; crops of the Yungas and valleys introduced after 1492, domesticated outside the Andes or of unknown origin: broad bean, mandarin, sweet orange, papaya, pea, grape, tomato, onion, garlic, carrot, mango, barley, taro, fig, quince, strawberry, chickpea, fig-leaf gourd, giant granadilla, lettuce, watermelon, oats, cowpea, cucumber, carambola, tamarind, celery, parsley, basil, rice, ginger, turmeric, melon, soybean, coriander, coffee (proxy); Amazonian foods eaten in Bolivia: Brazil nut, cacao, cassava, aguaje, majo, peach palm, soursop, pineapple, caimito, huito, guava, cashew apple, cocona, annatto | 1167 |
| **USDA SR Legacy** (checked against the primary FoodData Central records) | Quinoa, potato, lima bean, common bean, peanut, cherimoya, naranjilla, passion fruit, Andean elderberry (proxy), zapallo (hubbard squash), walusa, cumbaro chilli; introduced crops (scope decision of version 0.14.0): banana, plantain, lemon, peach, wheat, grapefruit, apple, pear, apricot, beetroot, chia, sesame, Swiss chard, spinach, bell pepper, leek, anise, lime, pomelo, peppermint, cabbage, broccoli, radish, coconut, cauliflower, pomegranate, linseed, kale, rocket, thyme, oregano, courgette, aubergine, lentil, turnip, spearmint, loquat, cumin, rosemary, artichoke, rye, pigeon pea, Java plum, avocado | 835 |
| **Published analysis, quoted by a second article** (Pimentel, 2012, in Virgolin et al., 2017) | Achachairú | 7 |
| **Published analysis, original article read** (Yuyama et al., 2011) | Asaí (juice) | 10 |
| **Fibre from a second source**, because the main record gives none; marked † on the page | Tree tomato, cocona, rice | 3 |

2015 of the 2022 values are `verified` against their primary source record; the seven for achachairú are `corroborated`.

Since version 0.36.0 the site shows the names used in Bolivia for eight crops, such as *achojcha* for caigua and *locoto* for rocoto; this document keeps the names used when each crop was added.

Components a source does not report are left empty. The [methodology](docs/methodology.md) (Section 6.1) explains how each source was used, and the [data audit](docs/data-audit.md) lists the remaining curation backlog. The energy check flags several foods from the Peruvian tables for review because the tables count no energy from fibre; this is a difference in convention, not an error.

Version 0.4.0 merged a second dataset (`data/crops.json`, from pull request 2) into the explorer. None of its values could be traced to a source record, so none were imported; its five extra crops were added, and their values now come from the Peruvian tables. Camu-camu and sacha inchi are Amazonian crops and cushuro is a wild-harvested cyanobacterium, so the dataset is not strictly Andean. The [data audit](docs/data-audit.md#audit-of-the-pull-request-2-dataset) gives the details. Zinc and vitamin C were added from the same primary records; the values in `data/crops.json` were not used.

Photographs come from Wikimedia Commons (CC0, public domain, CC BY or CC BY-SA). Each was checked visually against the species and is credited on its card and in the page's photo-credits section. Since version 0.11.0 every crop has a photograph.

### Amazonian foods eaten in Bolivia (version 0.7.0)

Eight foods of the Amazon lowlands that are eaten in Bolivia were added, each with a photograph: Brazil nut (*castaña*, *almendra*), cacao, cassava (*yuca*), aguaje (*palma real*), majo, peach palm (*tembé*), asaí and achachairú. No Bolivian food composition table could be accessed, so the six records with values come from the Peruvian tables, which describe Peruvian samples of the same species; asaí and achachairú were pending until published analyses were found (versions 0.38.0 and 0.36.0). Where a source could be checked, a cited note documents the food's occurrence or use in Bolivia. The [data audit](docs/data-audit.md#curation-of-amazonian-foods-eaten-in-bolivia) records the evidence and the gaps. Every record now states its region (`andes` or `amazonia`); the explorer's title still names Andean crops.

### Passion fruit (version 0.8.0)

Passion fruit (*maracuyá*) was added and listed under Amazonia. The Peruvian tables give it only as juice, so its values come from the USDA SR Legacy record for purple passion fruit, raw. It has no photograph yet, and no source on its use in Bolivia is cited ([data audit](docs/data-audit.md#curation-of-passion-fruit)).

### Sweet potato, soursop, pineapple, caimito and huito (version 0.9.0)

Five foods were added from the Peruvian tables: sweet potato (*camote*), listed under the Andes, and soursop (*guanábana*), pineapple (*piña*), caimito and huito, listed under Amazonia. They have no photographs yet, and no source on the use of the four Amazonian foods in Bolivia is cited ([data audit](docs/data-audit.md#curation-of-sweet-potato-soursop-pineapple-caimito-and-huito)).

### Guava and cashew apple (version 0.10.0)

Guava (*guayaba*) and cashew apple (*marañón*) were added from the Peruvian tables and listed under Amazonia as lowland fruits, each with a photograph. No source on their use in Bolivia is cited ([data audit](docs/data-audit.md#curation-of-guava-and-cashew-apple)).

### Photographs for the remaining crops (version 0.11.0)

Photographs were added for the eleven crops that had none: ñuña, sacha inchi, sweet potato, soursop, camu-camu, caimito, huito, passion fruit, pineapple, prickly pear and cushuro. No composition values changed ([data audit](docs/data-audit.md#curation-of-photographs-for-eleven-crops)).

### Yungas and inter-Andean valleys (version 0.12.0)

The scope now names native crops of the Bolivian Yungas and inter-Andean valleys, listed under the Andes. Crops introduced after 1492 remain outside it. The passion-fruit record is named *maracuyá morado* in Spanish, because its values describe the purple form, whereas *maracuyá* in Bolivia usually means the yellow form; it has a clearer photograph ([data audit](docs/data-audit.md#scope-extension-to-the-yungas-and-inter-andean-valleys)).

### Caigua (version 0.13.0)

Caigua (*Cyclanthera pedata*, also *achocha*), a vegetable of the Andean valleys grown as far south as Bolivia, was added from the Peruvian tables with a photograph and listed under the Andes ([data audit](docs/data-audit.md#curation-of-caigua)).

### Important crops of the Yungas and valleys (version 0.14.0)

At the maintainer's request, the scope now admits important crops of the Bolivian Yungas and inter-Andean valleys that are not native, once no native candidate qualifies; each record's taxonomy note says so. Broad bean (*haba*), mandarin (*mandarina*), sweet orange (*naranja*), avocado (*palta*) and papaya were added from the Peruvian tables and listed under the Andes, each with a photograph ([data audit](docs/data-audit.md#curation-of-broad-bean-mandarin-sweet-orange-avocado-and-papaya)).

### Huacatay, paico, mountain papaya, pea and grape (version 0.16.0)

Three native foods, huacatay, paico and mountain papaya (*papaya arequipeña*), and two Old World crops of the inter-Andean valleys, pea (*arveja*) and grape (*uva*), were added from the Peruvian tables and listed under the Andes, each with a photograph. No source on their use in Bolivia could be opened, so none is cited ([data audit](docs/data-audit.md#curation-of-huacatay-paico-mountain-papaya-pea-and-grape)).

### Tomato, onion, garlic, carrot and mango (version 0.17.0)

Five introduced crops of the inter-Andean valleys and the Yungas were added from the Peruvian tables, each with a photograph. None is an Andean domesticate, and each record says so. No source on their cultivation in Bolivia could be opened, so none is cited ([data audit](docs/data-audit.md#curation-of-tomato-onion-garlic-carrot-and-mango)).

### Barley, taro, fig and quince (version 0.18.0)

Four more introduced crops were added from the Peruvian tables, each with a photograph and a note that it is not an Andean domesticate. Wheat, banana, grapefruit and beetroot were checked and not added ([data audit](docs/data-audit.md#curation-of-barley-taro-fig-and-quince)).

### Zapallo, loche squash, walusa, strawberry and chickpea (version 0.19.0)

Three native crops (zapallo and walusa from USDA SR Legacy, loche squash from the Peruvian tables) and two introduced ones (strawberry and chickpea, Peruvian tables) were added, each with a photograph. The zapallo values describe hubbard squash sold in the United States, not an Andean variety. Pitanga was checked and not added ([data audit](docs/data-audit.md#curation-of-zapallo-loche-squash-walusa-strawberry-and-chickpea)).

### Sanky, fig-leaf gourd, giant granadilla, lettuce and watermelon (version 0.20.0)

One native Andean cactus fruit (sanky) and four crops included under the 0.14.0 scope decision were added from the Peruvian tables, each with a photograph. Sanky, fig-leaf gourd and giant granadilla had been rejected earlier for reasons that no longer apply. White cabbage was checked and not added ([data audit](docs/data-audit.md#curation-of-sanky-fig-leaf-gourd-giant-granadilla-lettuce-and-watermelon)).

### Annatto, cocona, oats, cowpea and cucumber (version 0.21.0)

Two native Amazonian foods (annatto and cocona) and three crops included under the 0.14.0 scope decision were added from the Peruvian tables, each with a photograph and a source naming Bolivia. Annatto and cocona had been rejected earlier for reasons that no longer apply ([data audit](docs/data-audit.md#curation-of-annatto-cocona-oats-cowpea-and-cucumber)).

### Carambola, tamarind, celery, parsley and basil (version 0.22.0)

Five introduced crops were added from the Peruvian tables under the 0.14.0 scope decision, each with a photograph and a source naming Bolivia. No further native candidate qualified in this run ([data audit](docs/data-audit.md#curation-of-carambola-tamarind-celery-parsley-and-basil)).

### Rice, ginger and turmeric (version 0.23.0)

Three introduced crops were added from the Peruvian tables under the 0.14.0 scope decision, each with a photograph and a source naming Bolivia. Coconut, plantain, lentil and others were checked and not added ([data audit](docs/data-audit.md#curation-of-rice-ginger-and-turmeric)).

### Banana, plantain, lemon, peach and wheat (version 0.24.0)

Five introduced crops were added from USDA SR Legacy under the 0.14.0 scope decision, because the USDA records name the species and the Peruvian rows do not, or have doubtful values. They describe foods sold in the United States, not Bolivian samples ([data audit](docs/data-audit.md#curation-of-banana-plantain-lemon-peach-and-wheat)).

### Grapefruit, apple, pear, apricot and beetroot (version 0.25.0)

Five introduced crops were added from USDA SR Legacy under the 0.14.0 scope decision, each with a photograph and a page of Fundación AGRECOL Andes that names it as grown in Bolivia (the news pages were removed in version 0.35.0). No native candidate qualified. Chia was left for version 0.26.0 ([data audit](docs/data-audit.md#curation-of-grapefruit-apple-pear-apricot-and-beetroot)).

### Chia and sesame (version 0.26.0)

Two introduced oilseeds were added from USDA SR Legacy under the 0.14.0 scope decision, each with a photograph and a source showing certified organic production in Bolivia. That production is mostly in the eastern lowlands, not the Yungas or valleys ([data audit](docs/data-audit.md#curation-of-chia-and-sesame)).

### Swiss chard and spinach (version 0.27.0)

Two introduced leaf vegetables were added from USDA SR Legacy under the 0.14.0 scope decision, each with a photograph and a source showing that they are grown in Cochabamba. No native candidate qualified. Carambola, lemon, orange, papaya and guava gained a source for the Bolivian Yungas ([data audit](docs/data-audit.md#curation-of-swiss-chard-and-spinach)).

### Bell pepper, melon, leek and anise (version 0.28.0)

Four introduced crops were added under the 0.14.0 scope decision, melon from the Peruvian tables and the others from USDA SR Legacy, each with a photograph and a source showing that producers around Cochabamba grow or sell it. No native candidate qualified. Tomato, onion, grape, mango and watermelon gained a Bolivian source ([data audit](docs/data-audit.md#curation-of-bell-pepper-melon-leek-and-anise)).

### Lime, pomelo and peppermint (version 0.29.0)

Three introduced crops were added from USDA SR Legacy under the 0.14.0 scope decision, each with a photograph and a Bolivian source that names the species. No new native candidate qualified, but four crops counted as native (caigua, sweet potato, ulluco and cherimoya) and avocado gained a Bolivian source ([data audit](docs/data-audit.md#curation-of-lime-pomelo-and-peppermint)).

### Cabbage, broccoli and radish (version 0.30.0)

Three introduced crops of the cabbage family were added from USDA SR Legacy under the 0.14.0 scope decision, after the maintainer agreed to rewrite the search test that had blocked them. Turnip was checked and not added, because no Bolivian source names its species ([data audit](docs/data-audit.md#curation-of-cabbage-broccoli-and-radish)).

### Soybean, coconut, cauliflower and pomegranate (version 0.31.0)

Four introduced crops were added under the 0.14.0 scope decision, soybean from the Peruvian tables and the others from USDA SR Legacy. No new native candidate qualified, but cassava, pineapple, walusa, zapallo and pea gained a Bolivian source ([data audit](docs/data-audit.md#curation-of-soybean-coconut-cauliflower-and-pomegranate)).

### Linseed, kale, rocket and thyme (version 0.32.0)

Four introduced crops were added from USDA SR Legacy under the 0.14.0 scope decision. No new native candidate qualified, but sweet granadilla, barley, fig, quince and carrot gained a Bolivian source ([data audit](docs/data-audit.md#curation-of-linseed-kale-rocket-and-thyme)).

### Oregano (version 0.33.0)

Oregano was added from USDA SR Legacy under the 0.14.0 scope decision, and tarwi, oca, cañihua, broad bean and lettuce gained a Bolivian source ([data audit](docs/data-audit.md#curation-of-oregano)).

### Courgette (version 0.34.0)

Courgette was added from USDA SR Legacy under the 0.14.0 scope decision, and majo, peach palm, caimito, genipap and cashew apple gained a Bolivian source ([data audit](docs/data-audit.md#curation-of-courgette)).

### Map of Bolivia and removal of news pages (version 0.35.0)

Fifteen news pages of Fundación AGRECOL Andes, cited only to show that a crop occurs in Bolivia, were removed with the 38 notes that relied on them. No composition value used them. A map page was added, drawn from the remaining sources and the official area statistics ([data audit](docs/data-audit.md#removal-of-news-pages-and-the-map-of-bolivia)).

### Census and trial evidence (version 0.37.0)

Fourteen crops gained a Bolivian source: the 2013 agricultural census, the national report on plant genetic resources, or a trial of the Universidad Mayor de San Andrés. Five of them are recorded only for the country as a whole, so the map page lists them without marking a place ([data audit](docs/data-audit.md#census-and-trial-evidence-for-fourteen-crops)).

## Quick start

Requirements: Node.js 22 or later.

```bash
npm ci
```

```bash
npm start
```

Then open <http://127.0.0.1:8000/>. Browsers block module scripts and `fetch()` on `file://` pages, so serve the folder over HTTP rather than opening `index.html` directly. Any static server works, for example `python3 -m http.server`.

## Hosting

The site is static and needs no build step.

- **GitHub Pages for this repository:** in Settings → Pages, deploy from branch `main`, folder `/ (root)`.
- **Inside another static site:** copy the runtime files into a subfolder of that site, then commit them there. For example:

```bash
npm run site:copy -- ../anniececy-web/andean-crops
```

The copy includes `SOURCE.txt`, which records the source commit. Edit the data in this repository, never in the copy, and re-run the command to update it. The script refuses any non-empty directory that is not a previous copy, so it cannot overwrite the host site's own files.

## Quality assurance

| Command | What it does |
|---|---|
| `npm run validate` | Validates the dataset against its JSON Schema, then checks cross-references, provenance rules and plausibility. Prints a per-crop report. |
| `npm test` | Runs the unit and dataset tests with the Node test runner (`node:test`), including mutation tests that confirm the validator rejects defective data. |
| `npm run lint` | Lints with ESLint. |
| `npm run check` | Runs all three. |
| `npm run export` | Regenerates the long-format CSV from the JSON. A test fails if the CSV is out of date. |
| `npm run check:references` | Checks every DOI against Crossref (needs internet access; optional `CROSSREF_MAILTO`; behind a proxy, set `NODE_USE_ENV_PROXY=1`). |

GitHub Actions runs `lint`, `validate` and `test` on pushes to `main` and on pull requests, and checks that the CSV is current. A separate manual workflow runs the reference check.

## Repository layout

```text
index.html                     Page markup (static; content rendered from the dataset)
map.html                       Map of Bolivia, opened in a separate tab
assets/css/styles.css          Styles (WCAG AA contrast, responsive, print)
assets/css/map.css             Styles of the map page
assets/js/
  nutrition.js                 Pure domain logic: bases, energy, quality checks
  catalogue.js                 Pure search, filter, sort and URL state
  citations.js                 Harvard citation formatting
  dom.js                       Safe element construction (no innerHTML)
  i18n.js                      Interface text in English and Spanish; language choice
  app.js                       Browser controller and rendering
  main.js                      Entry point: loads the dataset
  locations.js                 Pure logic of the map: grouping, projection, checks
  map.js                       Entry point of the map page
assets/img/crops/              Product photographs (WebP, Wikimedia Commons; see credits)
data/
  andean-crops.json            Canonical dataset (metadata, components, sources, crops), curated in English
  crop-locations.json          Department outlines, places, occurrence records and area statistics
  translations/es.json         Spanish translations of the dataset text shown on the page
  andean-crops.schema.json     JSON Schema (draft 2020-12)
  derived/andean-crops-long.csv  Generated long-format table (one row per crop × component)
docs/
  methodology.md               Data model, formulas, checks, verification, limitations
  data-audit.md                Audit of version 0.1 and curation backlog
scripts/                       Validation, export, reference check, local server
tests/                         node:test suites
```

## Data model in brief

Each crop record holds its English and Spanish common names, other English names and local names, the taxon (with authority and family), crop group, region (`andes` or `amazonia`), origin (`native`, `introduced` or `unresolved`), edible part, a food description and its condition (`dry`, `dried` or `fresh`), and the composition. Each composition value has a number, an optional per-value source and a verification level (`verified`, `corroborated` or `unverified`). Components use FAO/INFOODS tagnames (for example `CHOCDF` for total carbohydrate by difference). Notes are typed (`bioactive`, `antinutrient`, `processing` or `context`), cite sources by identifier and state whether they were checked against those sources. See [docs/methodology.md](docs/methodology.md) for the full specification, and [CONTRIBUTING.md](CONTRIBUTING.md) for how to add or correct data.

## Limitations

- Three records are proxies (Andean blackberry, Andean elderberry and coffee), tarwi and peach palm are given cooked and purple corn as flour, as their sources describe them.
- The Amazonian foods eaten in Bolivia are described by Peruvian samples; Bolivian samples may differ.
- Values are single figures per 100 g edible portion. They do not show variation between genotypes, growing environments or analytical methods, or changes from processing and cooking.
- Iron, calcium and zinc are totals; bioavailability (affected by phytate, oxalate and other factors) is not represented. Vitamin losses in storage, processing and cooking are not represented. Vitamin A is given as retinol equivalents (RE) for records from the Peruvian tables and as retinol activity equivalents (RAE) for USDA records; for plant foods RE = 2 × RAE, so the two cannot be compared directly.
- Fibre methods differ between sources: undocumented values may be crude fibre, which is not comparable with total dietary fibre.
- The explorer is for research and teaching, not dietary or medical advice.

## Licensing

No licence has been chosen yet. Until one is added, default copyright applies and others may not reuse the code or curated data. Third-party data keep their own terms; check each source's terms before redistribution. The Peruvian national food composition tables are published by the Instituto Nacional de Salud under CC BY-NC-ND 3.0 US; values taken from them are cited with their table codes.

## Key references

- FAO (2003) *Food energy – methods of analysis and conversion factors*. FAO Food and Nutrition Paper 77. Rome: FAO. Available at: <https://www.fao.org/3/Y5022E/y5022e00.htm>
- Reyes García, M.M., Gómez Sánchez Prieto, V.I. and Espinoza Barrientos, C.M. (2023) *Tablas peruanas de composición de alimentos*. 11th edn (digital version). Lima: Instituto Nacional de Salud. Available at: <https://hdl.handle.net/20.500.14196/1773>
- Greenfield, H. and Southgate, D.A.T. (2003) *Food composition data: production, management and use*. 2nd edn. Rome: FAO. Available at: <https://www.fao.org/3/y4705e/y4705e.pdf>
- U.S. Department of Agriculture, Agricultural Research Service (2018) *USDA National Nutrient Database for Standard Reference, Legacy Release*. Available at: <https://fdc.nal.usda.gov/>

The full references of each crop are generated in its card from `data/andean-crops.json`; those of the methods appear in the methods section.
