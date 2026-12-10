# Methodology

This document specifies how the dataset is structured, how values are expressed and checked, and what the verification levels mean. It applies to dataset version 0.7.0.

## 1. Scope and unit of observation

The unit of observation is a **crop record**: one crop species, represented by one food (a defined edible part in a defined state) and one set of composition values per 100 g edible portion. Version 0.7.0 covers 38 crops in eight crop groups and eleven components, and every crop has composition values: 27 from the Peruvian national food composition tables and eleven from USDA SR Legacy (Section 6.1).

The scope began as crops of the Andes. Five records added in version 0.4.0 from an earlier dataset stretch it: camu-camu and sacha inchi are Amazonian crops, prickly pear was domesticated in Mexico, and cushuro is a cyanobacterium collected from the wild (see the [data audit](data-audit.md#audit-of-the-pull-request-2-dataset)). Version 0.7.0 widens it on purpose: cassava, cacao and passion fruit are crops of the Amazon and other lowlands, added at the maintainer's request because the Pachamama Explorers game takes its nutrient values from this dataset (see the [data audit](data-audit.md#audit-of-the-version-070-additions)). The scope is therefore crops of Peru, centred on the Andes; inclusion does not mean that a crop is Andean. Açaí, requested at the same time, is not included because neither source has a record for it (Section 6.1).

A record describes the food in the state given by its source, which is not necessarily the state in which it is eaten. For example, tarwi is reported as dry seed, but it is eaten only after debittering and cooking.

## 2. Data model

The canonical file is `data/andean-crops.json`, validated by `data/andean-crops.schema.json` (JSON Schema draft 2020-12). It has four parts.

| Part | Content |
|---|---|
| `metadata` | Title, version, date, basis statement, definitions of the verification levels, and the methods shown on the page (with citations). |
| `components` | Component dictionary: identifier, label, unit, FAO/INFOODS tagname, group, display precision and a definition. |
| `sources` | Bibliography in a CSL-like structure (authors, year, title, container, volume, issue, pages, DOI or URL), plus `record_check`, which records how the bibliographic record itself was checked. |
| `crops` | Crop records (see below). |

Each crop record contains:

- `names`: the English common name, an optional Spanish common name (`es`), other English names (`alternative_en`, shown only in English) and local names (`alternative`, in Spanish, Quechua, Aymara and other languages, shown in both);
- `taxon`: genus, species, optional infraspecific rank and epithet (for example `var. mollissima`), authority and family (APG IV family names for plants), plus an optional note on name usage;
- `crop_group`: `pseudocereal`, `cereal`, `grain_legume`, `oilseed`, `root_tuber`, `fruit`, `vegetable` or `cyanobacterium`;
- `edible_part`: `seed`, `kernel`, `hypocotyl`, `tuber`, `root`, `rhizome`, `fruit` or `colony`;
- `food`: the source's food description and its `condition`. `dry` is a naturally low-moisture seed or grain; `dried` is dehydrated from fresh tissue; `fresh` is as harvested; `cooked` is cooked as described by the source (tarwi, which is eaten only after debittering);
- `composition`: either (a) the record-level `source`, the identifier of the source record (`source_record`), the food `match` (`direct`, `proxy` or `unknown`) and the `values`, where each value has a number, an optional per-value `source` that overrides the record-level source, a `verification` level and an optional note; or (b) `status: "pending"` with a `note` and no values;
- `image` (optional): a local WebP photograph with alt text, dimensions and a `credit` (Commons file title, author, licence, licence URL and Commons page);
- `notes`: typed statements (`bioactive`, `antinutrient`, `processing`, `context`), each with citation identifiers (`refs`) and a `checked` flag;
- `flags`: record-level warnings (`proxy-match`, `composite-suspected`, `not-eaten-raw`).

Cross-references (component, source and crop identifiers) and provenance rules are enforced by `scripts/lib/dataset-validation.mjs` (Section 6).

The dataset is curated in English. `data/translations/es.json` holds Spanish translations of the dataset text that the page shows, keyed by the English text; titles of works, record names and file names are not translated. Tests fail when a displayed text has no translation or an entry is no longer used. The translations were prepared during curation and have not yet been reviewed by a second translator.

## 3. Components

| Identifier | Label | Unit (per 100 g EP) | INFOODS tagname | Notes |
|---|---|---|---|---|
| `energy` | Energy | kcal | ENERC | As reported by the source. |
| `water` | Water | g | WATER | |
| `protein` | Protein | g | PROCNT | Nitrogen-to-protein factor not recorded. |
| `fat` | Fat, total | g | FAT | INFOODS distinguishes fat tagnames by method; method not recorded. |
| `carbohydrate_total` | Carbohydrate, total (by difference) | g | CHOCDF | Includes dietary fibre; not available carbohydrate. |
| `fibre` | Dietary fibre | g | FIBTG | Total dietary fibre for USDA values; method unknown otherwise (may be crude fibre, FIBC). |
| `ash` | Ash | g | ASH | |
| `calcium` | Calcium | mg | CA | Total; bioavailability not represented. |
| `iron` | Iron | mg | FE | Total; bioavailability not represented. |
| `zinc` | Zinc | mg | ZN | Total; bioavailability not represented. Added in 0.4.0. |
| `vitamin_c` | Vitamin C | mg | VITC | Total ascorbic acid as reported by the source; losses in storage, processing and cooking not represented. Added in 0.4.0. |

EP: edible portion.

## 4. Expression bases

Let *x* be a value per 100 g edible portion, *w* the water content (g/100 g) and *E* the reported energy (kcal/100 g).

- **As described**: *x*, the value for the food in the state described.
- **Dry matter (DM)**: *x*<sub>DM</sub> = *x* × 100 / (100 − *w*), defined for 0 ≤ *w* < 100. It is computed only when water is reported **in the same record**, because combining a water value from another sample would give an invalid ratio. Water itself is not expressed on a DM basis.
- **Per energy**: *x*<sub>E</sub> = *x* × 100 / *E* (per 100 kcal), defined for *E* > 0. This nutrient-density basis does not depend on water content, so dry and fresh foods can be compared directly. Energy itself cannot be expressed per 100 kcal, so it is displayed and sorted per 100 g as described.

When values are shown per 100 g as described and the displayed records differ in condition, the explorer warns that the comparison is not like-for-like. Sorting places records without a value on the active basis last.

## 5. Quality checks

All checks are implemented in `assets/js/nutrition.js` and run both in the browser (shown per crop) and in validation.

### 5.1 Energy recalculation

Energy is recalculated with general conversion factors (FAO, 2003):

*E*<sub>calc</sub> = 4 *P* + 9 *F* + 4 (*C* − *DF*) + 2 *DF*

where *P* is protein, *F* fat, *C* total carbohydrate by difference and *DF* dietary fibre (g/100 g). *C* − *DF* approximates available carbohydrate and is bounded below by zero. The relative difference δ = (*E*<sub>calc</sub> − *E*)/*E* is flagged for review (status `warn`) when |δ| > 0.10.

The 10 % tolerance is a screening heuristic chosen for this dataset, not a published limit. Moderate differences are expected because sources may use food-specific factors and because carbohydrate by difference also contains organic acids and other non-carbohydrate residues. The Peruvian tables calculate energy with food-specific Atwater factors and count no energy from dietary fibre (Reyes García, Gómez Sánchez Prieto and Espinoza Barrientos, 2023, Tables 3 and 4), so the check flags their high-fibre foods for review. With fibre counted at 0 kcal/g, their energies lie within 3–13 % of the general-factor recalculation; the flags reflect this difference in convention, not transcription errors.

### 5.2 Sum of proximates

Where water and ash are reported, *w* + *P* + *F* + *C* + ash is expected to lie between 97 and 103 g/100 g (Greenfield and Southgate, 2003). Values outside this range fail validation. Because *C* is calculated by difference, the sum equals 100 g by construction within a single analysis. The check therefore mainly detects transcription errors and records assembled from different samples or sources.

### 5.3 Logical bounds

- Dietary fibre must not exceed total carbohydrate, which includes it.
- Protein + fat + total carbohydrate must not exceed 100 g/100 g.
- Values must be non-negative and below unit-specific maxima (100 g, 100 000 mg, 900 kcal per 100 g).
- Water must be below 100 g/100 g.

## 6. Provenance and verification

### 6.1 Verification levels (per value)

| Level | Meaning |
|---|---|
| `verified` | Checked against the primary source record by a curator. |
| `corroborated` | Matches the named source record as reproduced by at least one independent secondary copy; the primary record was not accessed. |
| `unverified` | Source not identified, or value not checked against any source. |

In version 0.6.0, 25 records were entered from the *Tablas peruanas de composición de alimentos*, 11th edition (digital version 2023), retrieved from the Instituto Nacional de Salud repository (handle 20.500.14196/1773) on 28 November 2026. Each record cites its table code (for example U 17) and is a direct match, except the Andean blackberry, which the tables name only as *mora o zarzamora* (a proxy). The rows were parsed from the published PDF and checked for completeness (22 columns), for a proximate sum within 0.3 g of 100 g, and for total carbohydrate equal to available carbohydrate plus fibre; their values are `verified`. The tables' components match this dataset's: total carbohydrate by difference including fibre (`CHOCDF`) and total dietary fibre by the AOAC Prosky method (`FIBTG`). Values the tables do not report (shown there as •) are left empty; a zero means not present or below the detection limit and carries a note. Where the tables give several foods for a crop, one was chosen and the others are named in the food note (cañihua); tarwi is entered as the cooked seed and purple corn as flour, because the tables have no raw-seed or whole-kernel entry. The tables have no entry for fresh Andean elderberry, so it uses the USDA record for elderberries as a proxy.

In version 0.7.0, three records were added from the same two sources on 10 December 2026, following the 0.6.0 practice: the Peruvian tables where they list the food, USDA SR Legacy otherwise. Cassava (U 36, white yuca, fresh and peeled) and cacao (D 12, dried seeds) come from the tables, retrieved again from the same repository record. Each row was read with two PDF text extractors, which agreed on all 22 columns, and compared with the rendered page; both rows pass the proximate-sum check, and the cassava row's total carbohydrate equals available carbohydrate plus fibre. The tables give two fresh entries, white (U 36) and yellow (U 34) yuca. The white one was chosen because the tables also give it boiled (U 37), so that raw and cooked values of one type can be compared; the fresh entry is used, as for the other roots and tubers, and the other yuca entries are named in the food note. Row D 12 reports no fibre or zinc, so those values are empty. The tables list the seeds with fats, oils and oilseeds (group D), which is why cacao is in the `oilseed` crop group. Passion fruit comes from USDA SR Legacy (FDC ID 169108), because the tables list maracuyá only as juice (C 43) and in processed drinks; its values were compared one by one between the FoodData Central API record and the SR Legacy CSV release (April 2018), which agree. FoodData Central names the species (*Passiflora edulis*, purple form f. *edulis*), so the match is direct. All 31 values are `verified`. Neither source has a record for açaí (*Euterpe oleracea*): the tables have no entry, and SR Legacy lists only two manufactured drinks, a fortified açaí berry drink (FDC ID 173175) and a branded juice (FDC ID 174170), neither of which describes the fruit or its pulp.

In version 0.4.0 the nine USDA-derived records were compared value by value with the primary records retrieved from the FoodData Central API on 28 November 2026, and all their values are `verified`. All 66 values that version 0.3.0 had `corroborated` against secondary copies agreed with the primary records; five had been stored rounded (common-bean protein and fat; cherimoya water, protein and total carbohydrate) and are now given at source precision. The same records supplied 30 further values: zinc and vitamin C, and the water, ash, fat, fibre, calcium and iron values that version 0.3.0 had left out because secondary copies disagreed or did not report them. Components missing from a primary record (vitamin C for quinoa; fibre and zinc for groundcherries) are left empty. Where the source records zero vitamin C without analytical data, or assumes zero, the value carries a note saying so.

In version 0.3.0, before the API could be used, values were `corroborated` against secondary copies of the records found by web search (13 November 2026).

### 6.2 Rules enforced by validation

- `verified` or `corroborated` values must trace to an identified (non-internal) source.
- A `proxy` match must carry a `proxy-match` flag, and vice versa.
- `direct` and `proxy` matches require an identified source.
- Every cited identifier must exist in `sources`. Uncited sources produce a warning.
- A note marked `checked` must cite at least one source. Notes without citations produce a "citation needed" warning, and unchecked notes produce a warning.
- Failed quality checks are errors. Checks that need review are warnings.

### 6.3 Bibliographic records

`record_check` documents how each reference was confirmed: `crossref` (title, year, first author and volume match the Crossref record for the DOI), `indexed-record` (a bibliographic index or publisher listing, such as PubMed or AGRIS), `secondary-reference` (the reference list of another work), `not-checked` or `not-applicable`. All 15 DOIs were checked with `npm run check:references` on 28 November 2026. Behind an HTTP proxy, Node.js needs `NODE_USE_ENV_PROXY=1` for this check.

### 6.4 Pending composition

A crop is listed with `composition.status: "pending"` when no documented source could be accessed. No crop is pending in version 0.7.0. Its card shows the crop, its food state and a photograph, but no values. Validation rejects pending records that carry values. No value is ever estimated, copied from a product label or taken from memory to fill a gap.

### 6.5 Photographs

Photographs come from Wikimedia Commons and are limited to CC0, public-domain, CC BY and CC BY-SA files. Each candidate was checked visually against the species and the edible product; for example, images labelled "lúcuma" that showed canistel (*Pouteria campechiana*) were rejected. Author and licence were read from the file's description page. Images are resized to 720 px wide and converted to WebP. The original licence applies to each image, and attribution is shown on the card and in the photo-credits list.

## 7. Notes on bioactive compounds and antinutrients

Notes describe composition, not health effects. Each statement must cite at least one source. Where a source reports effects only from cell or animal studies, the note says so. Statements are marked `checked: true` only when they were compared with at least the abstract of the cited work during curation. Antinutrients and toxicants (saponins, quinolizidine alkaloids, oxalate, glucosinolates) are listed separately from bioactive compounds.

## 8. Taxonomy

Names are binomials with author abbreviations; plant families follow APG IV (for example, *Chenopodium* in Amaranthaceae). Cushuro (*Nostoc sphaericum*) is a cyanobacterium, to which APG IV does not apply; its record says so. Infraspecific names are used only when the source supports them, which is why version 0.1's "*Zea mays amylacea*" was dropped. Name usage (for example, cultivated maca treated by some authors as *Lepidium peruvianum*) is recorded in `taxon.note`. Names have not yet been checked against World Flora Online or Plants of the World Online (see the curation backlog).

## 9. Threats to validity and limitations

- **Source validity.** Every value traces to a primary source record. The Peruvian tables compile data accumulated over many editions; analytical dates, sample sizes and laboratories are not given per value. Sources can disagree widely: for dried cushuro the tables give 83.6 mg iron per 100 g, a study of colonies from Moquegua 4.8 mg (see the note on that crop).
- **Scope.** Six records (camu-camu, sacha inchi, cushuro, cassava, cacao and passion fruit) fall outside a strict definition of Andean crops, and prickly pear is an introduced crop (Section 1).
- **Coverage.** USDA SR Legacy describes market foods (for example cranberry-type beans or unspecified potato cultivars), which may differ from Andean landraces; its passion-fruit record describes the purple form. Some records do not report every component (Section 6.1).
- **Construct validity.** Composition per 100 g of raw or dried food is not nutritional value as eaten. Processing (debittering, washing, sun exposure, cooking), edible-portion definitions and bioavailability (for example, iron with phytate, or calcium with oxalate) all intervene.
- **Variability.** Single values hide variation between genotypes, growing environments and seasons. No ranges, sample sizes or uncertainty estimates are available yet.
- **Method heterogeneity.** Fibre (total dietary versus crude), fat-extraction methods and nitrogen-to-protein factors may differ between sources and are mostly undocumented.
- **Food matching.** Four records are proxies: kiwicha (amaranth grain of unspecified species), cape gooseberry (groundcherries), Andean blackberry (*mora o zarzamora*) and Andean elderberry (elderberries of an unnamed *Sambucus* species).
- **Verification depth.** USDA-derived values were checked against the primary database records, but the database gives one value per food, often from few samples, and some values are imputed rather than measured (for example, zero vitamin C in legumes). For passion fruit, FoodData Central records no number of analyses for most values.
- **Check sensitivity.** The energy tolerance is heuristic. The proximate-sum check is weak for carbohydrate calculated by difference and cannot run without water and ash, which every record now reports.
- **Comparisons.** The per-energy basis measures nutrient density. It is not a ranking of dietary quality, and energy-dense foods score low by construction.

## References

- FAO (2003) *Food energy – methods of analysis and conversion factors*. FAO Food and Nutrition Paper 77. Rome: FAO. Available at: <https://www.fao.org/3/Y5022E/y5022e00.htm>
- FAO/INFOODS (2012a) *FAO/INFOODS guidelines for checking food composition data prior to the publication of a user table/database – Version 1.0*. Rome: FAO. Available at: <https://www.fao.org/infoods/infoods/standards-guidelines/en/>
- FAO/INFOODS (2012b) *FAO/INFOODS guidelines for food matching – Version 1.2*. Rome: FAO.
- Greenfield, H. and Southgate, D.A.T. (2003) *Food composition data: production, management and use*. 2nd edn. Rome: FAO. Available at: <https://www.fao.org/3/y4705e/y4705e.pdf>
