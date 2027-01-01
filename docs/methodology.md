# Methodology

This document specifies how the dataset is structured, how values are expressed and checked, and what the verification levels mean. It applies to dataset version 0.158.0.

## 1. Scope and unit of observation

The unit of observation is a **crop record**: one crop species, represented by one food (a defined edible part in a defined state) and one set of composition values per 100 g edible portion. Version 0.158.0 covers 142 crops in eight crop groups and two natural regions. All have composition values, 84 from the Peruvian national food composition tables, 56 from USDA SR Legacy and two from published analyses (Section 6.1); none is pending (Section 6.4).

The scope is crops of the Andes and, since version 0.7.0, Amazonian foods eaten in Bolivia. Each record states its natural region (`andes` or `amazonia`). Camu-camu and sacha inchi, added in version 0.4.0, are Amazonian crops and are listed under `amazonia`; prickly pear was domesticated in Mexico, and cushuro is a cyanobacterium collected from the wild (see the [data audit](data-audit.md#audit-of-the-pull-request-2-dataset)). The eight Amazonian foods added in version 0.7.0 are described in the [data audit](data-audit.md#curation-of-amazonian-foods-eaten-in-bolivia). Passion fruit, added in version 0.8.0 at the maintainer's request, is listed under `amazonia` as a lowland fruit; no source on its use in Bolivia is cited yet (see the [data audit](data-audit.md#curation-of-passion-fruit)). Version 0.9.0 added sweet potato, listed under `andes`, and soursop, pineapple, caimito and huito, listed under `amazonia` as lowland fruits; no source on the use of these four in Bolivia is cited yet (see the [data audit](data-audit.md#curation-of-sweet-potato-soursop-pineapple-caimito-and-huito)). Version 0.10.0 added guava and cashew apple, listed under `amazonia` as lowland fruits, also without a cited source on their use in Bolivia (see the [data audit](data-audit.md#curation-of-guava-and-cashew-apple)).

From version 0.12.0 the scope also names the native crops of the Bolivian Yungas (the humid eastern slopes of the Andes) and of the inter-Andean valleys (for example of Cochabamba, Chuquisaca and Tarija), listed under `andes`, which already covers the inter-Andean valleys. Native means domesticated or traditionally harvested in the Andes or the adjacent South American lowlands before 1492; crops introduced later (for example coffee, citrus, banana, faba bean or grapes) remain outside the scope, as do Mesoamerican domesticates such as avocado and papaya. Prickly pear, added in version 0.4.0, predates this rule. Bolivian crops are preferred, and evidence of their occurrence or use in Bolivia is cited where a source can be checked (see the [data audit](data-audit.md#scope-extension-to-the-yungas-and-inter-andean-valleys)). Version 0.13.0 added caigua (*Cyclanthera pedata*), listed under `andes` as a vegetable of the Andean valleys; its cultivation as far south as Bolivia is cited from National Research Council (1989) (see the [data audit](data-audit.md#curation-of-caigua)).

From version 0.14.0, at the maintainer's request, important crops of the Bolivian Yungas and inter-Andean valleys that were introduced after 1492 or domesticated outside the Andes may also be added, but only once no native candidate qualifies. Each such record is listed under `andes` and says in its taxonomy note that it is not native. Version 0.14.0 added broad bean (*Vicia faba*), mandarin (*Citrus reticulata*), sweet orange (*Citrus sinensis*), avocado (*Persea americana*) and papaya (*Carica papaya*) on this basis (see the [data audit](data-audit.md#curation-of-broad-bean-mandarin-sweet-orange-avocado-and-papaya)).

A record describes the food in the state given by its source, which is not necessarily the state in which it is eaten. For example, tarwi is reported as dry seed, but it is eaten only after debittering and cooking.

Version 0.16.0 added three native foods, huacatay (*Tagetes minuta*), paico (*Dysphania ambrosioides*) and mountain papaya (*Vasconcellea pubescens*), and, because no other native candidate qualified in that run, two Old World crops of the valleys, pea (*Pisum sativum*) and grape (*Vitis vinifera*) (see the [data audit](data-audit.md#curation-of-huacatay-paico-mountain-papaya-pea-and-grape)).

Version 0.17.0 added five introduced crops, tomato (*Solanum lycopersicum*), onion (*Allium cepa*), garlic (*Allium sativum*), carrot (*Daucus carota*) and mango (*Mangifera indica*), because no further native candidate qualified (see the [data audit](data-audit.md#curation-of-tomato-onion-garlic-carrot-and-mango)).

Version 0.18.0 added four introduced crops on the same basis: barley (*Hordeum vulgare*), taro (*Colocasia esculenta*), fig (*Ficus carica*) and quince (*Cydonia oblonga*) (see the [data audit](data-audit.md#curation-of-barley-taro-fig-and-quince)).

Version 0.19.0 added three native crops, zapallo (*Cucurbita maxima*), loche squash (*Cucurbita moschata*) and walusa (*Xanthosoma sagittifolium*), and two introduced crops on the 0.14.0 basis, strawberry (*Fragaria* × *ananassa*) and chickpea (*Cicer arietinum*) (see the [data audit](data-audit.md#curation-of-zapallo-loche-squash-walusa-strawberry-and-chickpea)).

Version 0.20.0 added one native crop, sanky (*Corryocactus brevistylus*), and four crops on the 0.14.0 basis: fig-leaf gourd (*Cucurbita ficifolia*), giant granadilla (*Passiflora quadrangularis*), lettuce (*Lactuca sativa*) and watermelon (*Citrullus lanatus*) (see the [data audit](data-audit.md#curation-of-sanky-fig-leaf-gourd-giant-granadilla-lettuce-and-watermelon)).

Version 0.21.0 added two native Amazonian foods recorded in Bolivia, annatto (*Bixa orellana*) and cocona (*Solanum sessiliflorum*), and three crops on the 0.14.0 basis: oats (*Avena sativa*), cowpea (*Vigna unguiculata*) and cucumber (*Cucumis sativus*) (see the [data audit](data-audit.md#curation-of-annatto-cocona-oats-cowpea-and-cucumber)).

Version 0.22.0 added five crops on the 0.14.0 basis: carambola (*Averrhoa carambola*), tamarind (*Tamarindus indica*), celery (*Apium graveolens*), parsley (*Petroselinum crispum*) and basil (*Ocimum basilicum*) (see the [data audit](data-audit.md#curation-of-carambola-tamarind-celery-parsley-and-basil)).

Version 0.23.0 added three crops on the 0.14.0 basis: rice (*Oryza sativa*), ginger (*Zingiber officinale*) and turmeric (*Curcuma longa*) (see the [data audit](data-audit.md#curation-of-rice-ginger-and-turmeric)).

Version 0.24.0 added five crops on the 0.14.0 basis: banana (*Musa acuminata*), plantain (*Musa* × *paradisiaca*), lemon (*Citrus limon*), peach (*Prunus persica*) and wheat (*Triticum aestivum*) (see the [data audit](data-audit.md#curation-of-banana-plantain-lemon-peach-and-wheat)).

Version 0.25.0 added five crops on the 0.14.0 basis: grapefruit (*Citrus* × *paradisi*), apple (*Malus domestica*), pear (*Pyrus communis*), apricot (*Prunus armeniaca*) and beetroot (*Beta vulgaris*) (see the [data audit](data-audit.md#curation-of-grapefruit-apple-pear-apricot-and-beetroot)).

Version 0.26.0 added two crops on the 0.14.0 basis, chia (*Salvia hispanica*) and sesame (*Sesamum indicum*). They are listed under `andes` by the rule above, although their documented production in Bolivia is mostly in the eastern lowlands (see the [data audit](data-audit.md#curation-of-chia-and-sesame)).

Version 0.27.0 added two crops on the 0.14.0 basis, Swiss chard (*Beta vulgaris*) and spinach (*Spinacia oleracea*) (see the [data audit](data-audit.md#curation-of-swiss-chard-and-spinach)). Swiss chard is the same species as beetroot but a separate record, because a different part is eaten.

Version 0.28.0 added four crops on the 0.14.0 basis: bell pepper (*Capsicum annuum*), melon (*Cucumis melo*), leek (*Allium ampeloprasum*) and anise (*Pimpinella anisum*) (see the [data audit](data-audit.md#curation-of-bell-pepper-melon-leek-and-anise)).

Version 0.29.0 added three crops on the 0.14.0 basis: lime (*Citrus* × *latifolia*), pomelo (*Citrus maxima*) and peppermint (*Mentha* × *piperita*) (see the [data audit](data-audit.md#curation-of-lime-pomelo-and-peppermint)).

Version 0.30.0 added three crops of the cabbage family on the 0.14.0 basis: cabbage (*Brassica oleracea* var. *capitata*), broccoli (*B. oleracea* var. *italica*) and radish (*Raphanus sativus*) (see the [data audit](data-audit.md#curation-of-cabbage-broccoli-and-radish)).

Version 0.31.0 added four crops on the 0.14.0 basis: soybean (*Glycine max*), coconut (*Cocos nucifera*), cauliflower (*Brassica oleracea* var. *botrytis*) and pomegranate (*Punica granatum*) (see the [data audit](data-audit.md#curation-of-soybean-coconut-cauliflower-and-pomegranate)).

Version 0.32.0 added four crops on the 0.14.0 basis: linseed (*Linum usitatissimum*), kale (*Brassica oleracea* var. *sabellica*), rocket (*Eruca sativa*) and thyme (*Thymus vulgaris*) (see the [data audit](data-audit.md#curation-of-linseed-kale-rocket-and-thyme)).

Version 0.33.0 added oregano (*Origanum vulgare*) on the 0.14.0 basis (see the [data audit](data-audit.md#curation-of-oregano)).

Version 0.34.0 added courgette (*Cucurbita pepo*) on the 0.14.0 basis (see the [data audit](data-audit.md#curation-of-courgette)).

Version 0.39.0 added three crops on the 0.14.0 basis: aubergine (*Solanum melongena*), lentil (*Lens culinaris*) and coriander (*Coriandrum sativum*) (see the [data audit](data-audit.md#aubergine-lentil-coriander-and-census-evidence)). Their importance is not shown: the census records 32.3, 5.3 and 37.0 ha.

Version 0.41.0 added five crops on the 0.14.0 basis: turnip (*Brassica rapa* subsp. *rapa*), spearmint (*Mentha spicata*), loquat (*Eriobotrya japonica*), cumin (*Cuminum cyminum*) and rosemary (*Salvia rosmarinus*) (see the [data audit](data-audit.md#curation-of-turnip-spearmint-loquat-cumin-and-rosemary)). The sources show that they are cultivated in the valleys or Yungas, not that they are important there. Version 0.42.0 added artichoke (*Cynara cardunculus* var. *scolymus*) on the same basis, and *cumbaro* chilli (*Capsicum frutescens*) as a native crop, because Lino-Villalba et al. (2022) list it among the native food plants of Lomerío (see the [data audit](data-audit.md#curation-of-cumbaro-chilli-and-artichoke)). Version 0.43.0 added coffee (*Coffea arabica*) as an introduced crop of the Yungas. Version 0.45.0 added rye (*Secale cereale*), an introduced crop grown mainly in the department of Potosí. The statistics give areas by department, so they do not show whether it grows in the valleys or in the highlands.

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
- `crop_group`: `pseudocereal`, `cereal`, `grain_legume`, `oilseed`, `root_tuber`, `fruit`, `vegetable` or `cyanobacterium`. There is no nut or stimulant group, so Brazil nut and cacao seeds are listed as oilseeds;
- `region`: the natural region the crop is listed under, `andes` (highlands and inter-Andean valleys) or `amazonia` (Amazon lowlands, including the Bolivian lowlands of the Amazon basin). Records that were in the dataset before version 0.7.0 keep their Andean listing, except the two Amazonian crops; peanut and prickly pear are also grown outside the Andes;
- `origin`: `native` (domesticated or traditionally harvested in the Andes or the adjacent South American lowlands before 1492, the rule of version 0.12.0), `introduced` (brought in after 1492 or domesticated outside this area) or `unresolved` (place of domestication not established). It describes origin, not how common a crop is: pineapple and guava are native and also grown worldwide;
- `edible_part`: `seed`, `kernel`, `hypocotyl`, `tuber`, `root`, `rhizome`, `bulb`, `fruit`, `leaf`, `flower` or `colony`;
- `food`: the source's food description and its `condition`. `dry` is a naturally low-moisture seed or grain; `dried` is dehydrated from fresh tissue; `fresh` is as harvested; `cooked` is cooked as described by the source (tarwi, which is eaten only after debittering);
- `composition`: either (a) the record-level `source`, the identifier of the source record (`source_record`), the food `match` (`direct`, `proxy` or `unknown`) and the `values`, where each value has a number, an optional per-value `source` (with its own `source_record` and a `note`) for a component the main record does not report, a `verification` level and an optional note; or (b) `status: "pending"` with a `note` and no values;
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
| `vitamin_a_re` | Vitamin A (retinol equivalents) | µg | VITA | Retinol + ⅙ β-carotene + 1/12 other provitamin A carotenoids, as defined by the Peruvian tables (Reyes García, Gómez Sánchez Prieto and Espinoza Barrientos, 2023, Table 3). Peruvian-table records only. Added in 0.15.0. |
| `vitamin_a_rae` | Vitamin A (retinol activity equivalents) | µg | VITA_RAE | Retinol + 1/12 β-carotene + 1/24 other provitamin A carotenoids, as reported by USDA. USDA records only. Not interchangeable with RE: for plant foods, which contain no retinol, RE = 2 × RAE. Added in 0.15.0. |
| `thiamine` | Thiamine (vitamin B1) | mg | THIA | Losses in storage, processing and cooking not represented. Added in 0.15.0. |
| `riboflavin` | Riboflavin (vitamin B2) | mg | RIBF | As for thiamine. Added in 0.15.0. |
| `niacin` | Niacin (vitamin B3) | mg | NIA | Preformed niacin; niacin equivalents from tryptophan not included. Added in 0.15.0. |
| `vitamin_c` | Vitamin C | mg | VITC | Total ascorbic acid as reported by the source; losses in storage, processing and cooking not represented. Added in 0.4.0. |

EP: edible portion.

## 4. Expression bases

Let *x* be a value per 100 g edible portion, *w* the water content (g/100 g) and *E*<sub>calc</sub> the energy recalculated from the macronutrients (kcal/100 g; Section 5.1).

- **As described**: *x*, the value for the food in the state described.
- **Dry matter (DM)**: *x*<sub>DM</sub> = *x* × 100 / (100 − *w*), defined for 0 ≤ *w* < 100. It is computed only when water is reported **in the same record**, because combining a water value from another sample would give an invalid ratio. Water itself is not expressed on a DM basis.
- **Per energy**: *x*<sub>E</sub> = *x* × 100 / *E*<sub>calc</sub> (per 100 kcal), defined for *E*<sub>calc</sub> > 0. This nutrient-density basis does not depend on water content, so dry and fresh foods can be compared directly. Energy itself cannot be expressed per 100 kcal, so it is displayed and sorted per 100 g, as reported by the source.

  The recalculated energy is used, not the reported one, because the sources count energy differently. The Peruvian tables use food-specific factors and count none from dietary fibre; in the 60 Peruvian records with fibre, *E*<sub>calc</sub> is a median 24 % above the reported energy, against less than 1 % in the 55 USDA records. Dividing by the reported energy, as versions up to 0.157.0 did, therefore raised the nutrient density of Peruvian records: celery ranked 2nd for protein per 100 kcal and ranks 24th on a common convention. *E*<sub>calc</sub> needs protein, fat, total carbohydrate and fibre from one source. The 26 records without them have no value on this basis; fibre is not assumed to be zero.

When values are shown per 100 g as described and the displayed records differ in condition, the explorer warns that the comparison is not like-for-like. Sorting places records without a value on the active basis last.

## 5. Quality checks

All checks are implemented in `assets/js/nutrition.js` and run both in the browser (shown per crop) and in validation.

### 5.1 Energy recalculation

Energy is recalculated with general conversion factors (FAO, 2003):

*E*<sub>calc</sub> = 4 *P* + 9 *F* + 4 (*C* − *DF*) + 2 *DF*

where *P* is protein, *F* fat, *C* total carbohydrate by difference and *DF* dietary fibre (g/100 g). *C* − *DF* approximates available carbohydrate and is bounded below by zero. *E* is the energy reported by the source. The relative difference δ = (*E*<sub>calc</sub> − *E*)/*E* is flagged for review (status `warn`) when |δ| > 0.10.

The recalculated energy is also the denominator of the per-energy basis (Section 4).

The 10 % tolerance is a screening heuristic chosen for this dataset, not a published limit. Moderate differences are expected because sources may use food-specific factors and because carbohydrate by difference also contains organic acids and other non-carbohydrate residues. The Peruvian tables calculate energy with food-specific Atwater factors and count no energy from dietary fibre (Reyes García, Gómez Sánchez Prieto and Espinoza Barrientos, 2023, Tables 3 and 4), so the check flags their high-fibre foods for review. With fibre counted at 0 kcal/g, most of their energies lie within about 13 % of the general-factor recalculation; the flags reflect this difference in convention, not transcription errors. Vegetables can differ more, because the tables' factors for them are lower (2.44 kcal/g protein, 8.37 fat, 3.57 carbohydrate; Table 4): paico lies 20 %, garlic and onion 15 % and tomato 14 % below the general-factor recalculation, whereas the tables' own factors reproduce the printed values (40.7, 121.4, 40.4 and 14.7 kcal against 41, 121, 40 and 15).

### 5.2 Sum of proximates

Where water and ash are reported, *w* + *P* + *F* + *C* + ash is expected to lie between 97 and 103 g/100 g (Greenfield and Southgate, 2003). Values outside this range fail validation. Because *C* is calculated by difference, the sum equals 100 g by construction within a single analysis. The check therefore mainly detects transcription errors and records assembled from different samples or sources.

### 5.3 Logical bounds

- Dietary fibre must not exceed total carbohydrate, which includes it.
- Protein + fat + total carbohydrate must not exceed 100 g/100 g.
- Values must be non-negative and below unit-specific maxima (100 g, 100 000 mg, 100 000 000 µg, 900 kcal per 100 g).
- Water must be below 100 g/100 g.

## 6. Provenance and verification

### 6.1 Verification levels (per value)

| Level | Meaning |
|---|---|
| `verified` | Checked against the primary source record by a curator. |
| `corroborated` | Matches the named source record as reproduced by at least one independent secondary copy; the primary record was not accessed. |
| `unverified` | Source not identified, or value not checked against any source. |

In version 0.6.0, 25 records were entered from the *Tablas peruanas de composición de alimentos*, 11th edition (digital version 2023), retrieved from the Instituto Nacional de Salud repository (handle 20.500.14196/1773) on 28 November 2026. Each record cites its table code (for example U 17) and is a direct match, except the Andean blackberry, which the tables name only as *mora o zarzamora* (a proxy). The rows were parsed from the published PDF and checked for completeness (22 columns), for a proximate sum within 0.3 g of 100 g, and for total carbohydrate equal to available carbohydrate plus fibre; their values are `verified`. The tables' components match this dataset's: total carbohydrate by difference including fibre (`CHOCDF`) and total dietary fibre by the AOAC Prosky method (`FIBTG`). Values the tables do not report (shown there as •) are left empty; a zero means not present or below the detection limit and carries a note. Where the tables give several foods for a crop, one was chosen and the others are named in the food note (cañihua); tarwi is entered as the cooked seed and purple corn as flour, because the tables have no raw-seed or whole-kernel entry. The tables have no entry for fresh Andean elderberry, so it uses the USDA record for elderberries as a proxy.

In version 0.7.0, six records for Amazonian foods eaten in Bolivia were entered from the same edition of the Peruvian tables, retrieved again from the repository on 10 December 2026: Brazil nut (D 13), cacao (D 12, dried seeds), cassava (U 36, white-fleshed), aguaje (C 5), majo (C 92, entered under its Peruvian name ungurahui) and peach palm (C 68, boiled). Each row was checked as above: every proximate sum is 100.0 g, and available carbohydrate plus fibre equals total carbohydrate where both are reported (within 0.1 g for peach palm). Peach palm is entered as the boiled fruit because that record also reports fibre and zinc; the raw-fruit record (C 67) is named in the food note. The tables describe Peruvian samples; no Bolivian composition record could be accessed (the Bolivian food composition table of 2005 was not found online), so the records describe the same species, not Bolivian samples.

In version 0.8.0, passion fruit was entered from USDA SR Legacy (FDC ID 169108, SR Legacy NDB 09231, 'Passion-fruit, (granadilla), purple, raw'), because the Peruvian tables list maracuyá only as juice (C 43) and in processed drinks. The record was prepared on 10 December 2026 in pull request 6, where its eleven values were compared one by one between the FoodData Central API record and the SR Legacy CSV release (April 2018), which agree; they are `verified`. FoodData Central names the species (*Passiflora edulis*, purple form f. *edulis*), so the match is direct. The values describe the market food sampled by USDA, not Bolivian or Peruvian samples.

In version 0.9.0, five records were entered from the same edition of the Peruvian tables, read on 10 December 2026 from the copy in the Instituto Nacional de Salud repository: sweet potato (U 3, yellow-fleshed, without skin), soursop (C 22), pineapple (C 69), caimito (C 8) and huito (C 29). The PDF was read through a text-extraction tool, because direct downloads were blocked in the curation environment; each row was extracted twice, once as a raw line and once as labelled column values, and the two extractions agree. Every proximate sum is 100.0 g, and available carbohydrate plus fibre equals total carbohydrate where both are reported (huito reports neither). The tables give no scientific names; the species were assigned by the curator from the common names (see the [data audit](data-audit.md#curation-of-sweet-potato-soursop-pineapple-caimito-and-huito)).

In version 0.10.0, two records were entered from the same edition of the Peruvian tables, read on 11 December 2026 from the copy in the Instituto Nacional de Salud repository by the same method as in version 0.9.0 (a text-extraction tool, each row extracted twice, as a raw line and as labelled column values; the two extractions agree): guava (C 23) and cashew apple (C 44, *marañón*). Both proximate sums are 100.0 g, and available carbohydrate plus fibre equals total carbohydrate. The rows for soursop (C 22) and pineapple (C 69) were extracted in the same run as controls and agree with the existing records. The species were assigned by the curator from the common names (see the [data audit](data-audit.md#curation-of-guava-and-cashew-apple)).

In version 0.13.0, caigua was entered from the same edition of the Peruvian tables (B 22, 'Caigua'), read on 11 December 2026 from the copy in the Instituto Nacional de Salud repository by the same method as in version 0.9.0 (a text-extraction tool, the row extracted twice, as a raw line and as labelled column values; the two extractions agree). The proximate sum is 100.0 g; the tables report neither available carbohydrate nor fibre for this row, so the carbohydrate check and the energy check cannot run, and zinc is not reported. The soursop row (C 22) was extracted in the same run as a control and agrees with the existing record. The species was assigned by the curator from the common name (see the [data audit](data-audit.md#curation-of-caigua)).

In version 0.14.0, five records were entered from the same edition of the Peruvian tables, read on 11 December 2026 from the copy in the Instituto Nacional de Salud repository by the same method as in version 0.9.0 (a text-extraction tool, each row extracted twice, as a raw line and as labelled column values; the two extractions agree): broad bean (T 49, 'Habas secas sin cáscara'), mandarin (C 40), sweet orange (C 48), avocado (C 55, 'Palta') and papaya (C 59). Every proximate sum is 100.0 g, and available carbohydrate plus fibre equals total carbohydrate where both are reported; the avocado row reports neither available carbohydrate nor fibre, so those checks cannot run for it. The soursop (C 22), pineapple (C 69) and ñuña (T 70) rows were extracted in the same run as controls and agree with the existing records. The species were assigned by the curator from the common names (see the [data audit](data-audit.md#curation-of-broad-bean-mandarin-sweet-orange-avocado-and-papaya)).

In version 0.15.0, vitamin A, thiamine, riboflavin and niacin were added to every record with composition data (200 values). For the 44 records from the Peruvian tables, the published PDF was downloaded from the Instituto Nacional de Salud repository on 21 December 2026 (5 555 702 bytes, SHA-256 `f6b32f1834b9640b533cb06cdca40b4946f331ebbd69b3bd11a59af5e4848485`) and each row was extracted twice: as a text line laid out by `pdftotext -layout` (poppler) and as words assigned to the table's 22 columns by their position under the unit row (pdfplumber). The two extractions agree for all 44 rows, and every one of the 438 values already in the dataset for these rows equals the extracted value, which confirms the column assignment. The tables' folic acid column is empty for 43 of the 44 rows and was not added. For the 11 USDA records, the values were read from the SR Legacy CSV release (April 2018) downloaded from FoodData Central on the same day; energy and, where reported, vitamin C in the same rows equal the dataset's values. All new values are `verified`. Vitamin A is kept in the expression each source reports (Section 3), because the USDA records give retinol activity equivalents and three of them (groundcherries, elderberries and cranberry beans) give no carotenoid breakdown from which retinol equivalents could be calculated. Zeros carry the standard notes; the USDA notes follow the derivation code and number of data points of each value.

In version 0.16.0, five records were entered from the same PDF of the Peruvian tables (same SHA-256 as in version 0.15.0), downloaded on 23 December 2026 and extracted by the two methods of version 0.15.0: huacatay (B 48), paico (B 65), mountain papaya (C 132), pea (T 2) and grape (C 96). The two extractions agree in all 22 columns for the five rows and for the two control rows (soursop, C 22; avocado, C 55), which equal the existing records. Every proximate sum lies between 99.9 and 100.1 g, and available carbohydrate plus fibre equals total carbohydrate within 0.1 g where both are reported (huacatay reports neither).

In version 0.17.0, five records were entered from the same PDF by the same two methods on 24 December 2026: tomato (B 79), onion (B 29), garlic (B 13), carrot (B 85) and mango (C 41). The two extractions agree in all 22 columns for the five rows and for the two control rows (soursop, C 22; caigua, B 22), which equal the existing records. Every proximate sum is 100.0 g, and available carbohydrate plus fibre equals total carbohydrate within 0.1 g.

In version 0.18.0, four records were entered from the same PDF by the same two methods on 24 December 2026: barley (A 12), taro (U 28), fig (C 27) and quince (C 47). The two extractions agree in all 22 columns for the four rows and for the two control rows (soursop, C 22; cassava, U 36), which equal the existing records. Every proximate sum is 100.0 g, and available carbohydrate plus fibre equals total carbohydrate.

In version 0.19.0, three records were entered from the same PDF by the same two methods on 24 December 2026: loche squash (B 88), strawberry (C 18) and chickpea (T 44). The two extractions agree in all 22 columns for the three rows and for the control row (soursop, C 22). Zapallo (FDC ID 168475) and walusa (FDC ID 169401) were read on the same day from the FoodData Central API (search endpoint, SR Legacy) and compared with the same NDB numbers in a copy of the preceding release, SR28 (npm package `fda-nutrient-database`, version 1.0.2). All 30 values agree, allowing for the three significant figures the API returned. Two controls from the copy, cherimoya and passion fruit, equal the existing records in all 15 components.

In version 0.20.0, five records were entered from the same PDF by the same two methods on 24 December 2026: sanky (C 140), fig-leaf gourd (B 40), giant granadilla (C 88), lettuce (B 55) and watermelon (C 83). The two extractions agree in all 22 columns for the five rows and for the control row (soursop, C 22), which equals the existing record. Every proximate sum is within 0.1 g of 100 g.

In version 0.21.0, five records were entered from the same PDF by the same two methods on 24 December 2026: annatto (L 1), cocona (C 16), oats (A 7), cowpea (T 20) and cucumber (B 67). The two extractions agree in all 22 columns for the five rows and for the control row (soursop, C 22), which equals the existing record. Every proximate sum is within 0.1 g of 100 g.

In version 0.22.0, five records were entered from the same PDF by the same two methods on 24 December 2026: carambola (C 102), tamarind (C 85), celery (B 17), parsley (B 68) and basil (B 14). The two extractions agree in all 22 columns for the five rows and for the control row (soursop, C 22), which equals the existing record. Every proximate sum is within 0.1 g of 100 g.

In version 0.23.0, three records were entered from the same PDF by the same two methods on 24 December 2026: rice (A 3), ginger (B 111) and turmeric (L 3). The two extractions agree in all 22 columns for the three rows and for the control row (soursop, C 22), which equals the existing record. Every proximate sum is within 0.1 g of 100 g.

In version 0.24.0, five records were entered from the FoodData Central detail records (SR Legacy) on 24 December 2026: banana (FDC ID 173944), plantain (168215), lemon (167746), peach (169928) and wheat (168890). All values agree with a separate read through the search endpoint, which rounds to three significant figures; all except plantain, which SR28 does not hold, also equal a copy of that release. Cherimoya (173953) served as the control and equals the existing record in all 15 components.

In version 0.25.0, five records were entered from the FoodData Central detail records (SR Legacy) on 24 December 2026: grapefruit (FDC ID 174673), apple (171688), pear (169118), apricot (171697) and beetroot (169145). All values agree with a separate read through the search endpoint, which rounds to three significant figures, and equal a copy of SR28. Cherimoya (173953) served as the control and equals the existing record in all 15 components. Every proximate sum is within 0.01 g of 100 g.

In version 0.26.0, two records were entered in the same way on 24 December 2026: chia (FDC ID 170554) and sesame (170150). Both agree with the search endpoint and SR28, the cherimoya control again equals the existing record, and both proximate sums are within 0.01 g of 100 g. Chia has no vitamin A value in RAE, so it is left empty.

In version 0.27.0, two records were entered in the same way on 24 December 2026: Swiss chard (FDC ID 169991) and spinach (168462). Both agree with the search endpoint and SR28, the cherimoya control again equals the existing record, and both proximate sums equal 100 g.

In version 0.28.0, bell pepper (FDC ID 170427), leek (169246) and anise (171316) were entered in the same way on 24 December 2026; they agree with the search endpoint and SR28, and the cherimoya control again equals the existing record. Melon (C 45) was entered from the Peruvian tables by the two methods used in version 0.23.0: the two extractions agree in all 22 columns for melon and for the control row (soursop, C 22). Every proximate sum is within 0.02 g of 100 g.

In version 0.29.0, lime (FDC ID 168155), pomelo (167754) and peppermint (173474) were entered in the same way on 24 December 2026. All agree with the search endpoint and SR28, the cherimoya control again equals the existing record, and every proximate sum is within 0.01 g of 100 g.

In version 0.30.0, cabbage (FDC ID 169975), broccoli (170379) and radish (169276) were entered in the same way on 24 December 2026. All agree with the search endpoint and SR28, the cherimoya control again equals the existing record, and every proximate sum is within 0.01 g of 100 g.

In version 0.31.0, coconut (FDC ID 170169), cauliflower (169986) and pomegranate (169134) were entered in the same way on 24 December 2026. All agree with the search endpoint and SR28, the cherimoya control again equals the existing record, and every proximate sum is within 0.02 g of 100 g. Soybean (T 36) was read from the Peruvian tables by two methods, which agree in all 22 columns, as they do for the control row (soursop, C 22).

In version 0.32.0, linseed (FDC ID 169414), kale (168421), rocket (169387) and thyme (173470) were entered in the same way on 25 December 2026. All agree with the search endpoint, and all but kale with SR28; the kale record was revised between SR28 and SR Legacy, and the SR Legacy values are used. The cherimoya control again equals the existing record, and every proximate sum is within 0.02 g of 100 g.

In version 0.33.0, oregano (FDC ID 171328) was entered in the same way on 25 December 2026. The detail record, the search endpoint and SR28 agree, the cherimoya control again equals the existing record, and the proximate sum is 100.0 g.

In version 0.34.0, courgette (FDC ID 169291) was entered in the same way on 25 December 2026. The detail record, the search endpoint and SR28 agree, the cherimoya control again equals the existing record, and the proximate sum is 100.01 g.

In version 0.36.0, achachairú was entered from a published analysis, because neither the Peruvian tables nor USDA SR Legacy holds it. The values are those of Pimentel (2012), as quoted by Virgolin et al. (2017), and are `corroborated`. Total carbohydrate is not quoted; it was calculated by difference, which is this dataset's definition of the component. See the [data audit](data-audit.md#achachairú-values-bolivian-names-and-new-evidence).

In version 0.38.0, asaí was entered from a published analysis for the same reason. The values are means calculated here from the site values of Yuyama et al. (2011), with the one site of another species left out, and are `verified` against the article. See the [data audit](data-audit.md#asaí-values-from-the-original-study).

In version 0.39.0, aubergine (FDC ID 169228) and lentil (FDC ID 172420) were entered from USDA SR Legacy on 25 December 2026. The detail record and the search endpoint agree, the cherimoya control again equals the existing record, and the proximate sums are 100.00 and 100.01 g. Coriander was entered from the Peruvian tables (B 39; proximate sum 100.0 g).

In version 0.41.0, turnip (FDC ID 170465), spearmint (173475), loquat (169908), cumin (170923) and rosemary (173473) were entered from USDA SR Legacy on 25 December 2026. The detail records and the search endpoint agree, the cherimoya control again equals the existing record, and the proximate sums are 99.99–100.01 g. In version 0.42.0, *cumbaro* chilli (170497) and artichoke (169205) were entered in the same way; both sums are 100.00 g. In version 0.43.0, coffee was entered from the Peruvian tables (L 4, unroasted bean) as a proxy, because the row names no species. In version 0.45.0, rye (168884) was entered from USDA SR Legacy; its detail record was read twice, the cherimoya control again equals the existing record, and the proximate sum is 100.00 g.

In version 0.4.0 the nine USDA-derived records were compared value by value with the primary records retrieved from the FoodData Central API on 28 November 2026, and all their values are `verified`. All 66 values that version 0.3.0 had `corroborated` against secondary copies agreed with the primary records; five had been stored rounded (common-bean protein and fat; cherimoya water, protein and total carbohydrate) and are now given at source precision. The same records supplied 30 further values: zinc and vitamin C, and the water, ash, fat, fibre, calcium and iron values that version 0.3.0 had left out because secondary copies disagreed or did not report them. Components missing from a primary record (vitamin C for quinoa; fibre and zinc for groundcherries) are left empty. Where the source records zero vitamin C without analytical data, or assumes zero, the value carries a note saying so.

In version 0.3.0, before the API could be used, values were `corroborated` against secondary copies of the records found by web search (13 November 2026).

In version 0.157.0, total dietary fibre was added to four foods from a second source, because their main record gives none: cape gooseberry (Añibarro-Ortega et al., 2025), tree tomato (Lister et al., 2005), cocona (Instituto Colombiano de Bienestar Familiar and Universidad Nacional de Colombia, 2015) and rice (USDA Foundation Foods, FDC ID 2512381). A second source is accepted only if:

1. the main record does not report the component;
2. the value is total dietary fibre by an enzymatic-gravimetric method (for example AOAC 985.29 or 991.43), not crude fibre;
3. the species, the edible part and the state (dry, dried or fresh) are the same;
4. the original publication was read;
5. the method captures the main fibre of the food, and the value does not exceed the total carbohydrate of the main record.

The value keeps its own source, record and note, and the page marks it with †. It describes other samples, so it is not converted to dry matter or to 100 kcal (both would need the water or energy of those samples), and it is not used to recalculate energy. The [data audit](data-audit.md#fibre-from-a-second-source) lists the candidates that were rejected.

In the same version, avocado moved from the Peruvian tables (C 55, 'Palta') to USDA SR Legacy (FDC ID 171705, SR Legacy NDB 09037), at the maintainer's decision, because the Peruvian row reports no fibre. All 15 values were read from the FoodData Central API on 30 December 2026; the proximate sum is 100.00 g.

In version 0.158.0, two proxies were replaced by rows of the Peruvian tables that name the crop: kiwicha (A 1, 'Kiwicha, achita o achis o amaranto', previously USDA 'Amaranth grain, uncooked') and cape gooseberry (C 100, 'Aguaymanto', previously USDA 'Groundcherries'). Both were extracted from the same PDF (same SHA-256 as in version 0.15.0) by two methods: as a text line laid out by `pdftotext -layout` and as words placed by their position on the page. The two agree in all 22 columns for both rows and for the control row (soursop, C 22), which equals the existing record. Both proximate sums are 100.0 g, and available carbohydrate plus fibre equals total carbohydrate. Cape gooseberry now has fibre in its main record, so its second-source value of version 0.157.0 was removed. The [data audit](data-audit.md#kiwicha-and-cape-gooseberry-from-the-peruvian-tables) gives the values before and after.

### 6.2 Rules enforced by validation

- `verified` or `corroborated` values must trace to an identified (non-internal) source.
- A `proxy` match must carry a `proxy-match` flag, and vice versa.
- `direct` and `proxy` matches require an identified source.
- Every cited identifier must exist in `sources`. Uncited sources produce a warning.
- A note marked `checked` must cite at least one source. Notes without citations produce a "citation needed" warning, and unchecked notes produce a warning.
- Failed quality checks are errors. Checks that need review are warnings.

### 6.3 Bibliographic records

`record_check` documents how each reference was confirmed: `crossref` (title, year, first author and volume match the Crossref record for the DOI), `indexed-record` (a bibliographic index or publisher listing, such as PubMed or AGRIS), `secondary-reference` (the reference list of another work), `not-checked` or `not-applicable`. All 23 DOIs then in the dataset were checked with `npm run check:references` on 10 December 2026; the 92 references then marked `crossref` were compared field by field on 28 December 2026. Behind an HTTP proxy, Node.js needs `NODE_USE_ENV_PROXY=1` for this check.

### 6.4 Pending composition

A crop is listed with `composition.status: "pending"` when no documented source could be accessed. No crop is pending since version 0.38.0. A pending crop's card shows the crop, its food state and a photograph, but no values. Validation rejects pending records that carry values. No value is ever estimated, copied from a product label or taken from memory to fill a gap.

### 6.5 Map of Bolivia

`data/crop-locations.json` holds one record per crop, location and source, with the page where one is known. Each record states the kind of evidence: `grown` (the source describes cultivation or production), `wild` (wild or gathered) or `use` (eaten or used; the growing place is not stated). A location is a `place`, a `region` or a whole `department`, at the precision of the source. A record whose source names only Bolivia uses the location `bolivia`, of kind `country`; it is listed but not drawn, and does not count as a crop on the map. Regions are schematic ovals, because the sources give no boundaries. `statistics` holds the cultivated area by department for the 2024–2025 season (Instituto Nacional de Estadística, 2025; preliminary), rounded to 0.1 ha; departments are shaded by their share of the sum. The figures before 2013 were adjusted by the source and are not used. The occurrence records show presence, not area or yield, and absence from it is not evidence of absence. `npm run validate` checks every record against the dataset.

### 6.6 Photographs

Photographs come from Wikimedia Commons and are limited to CC0, public-domain, CC BY and CC BY-SA files. Each candidate was checked visually against the species and the edible product; for example, images labelled "lúcuma" that showed canistel (*Pouteria campechiana*) were rejected. Author and licence were read from the file's description page. Images are resized to 720 px wide and converted to WebP. From version 0.7.0 they are made from Wikimedia's standard 960 px thumbnails, because Wikimedia refuses repeated downloads of original files. Version 0.11.0 added photographs for the eleven crops that had none, so every crop now has one; two show a part or state other than the food described, and their alt text says so (sacha inchi: whole and opened capsules with seeds, for a roasted seed; cushuro: fresh colonies, for a dehydrated food), and the pineapple is still developing on the plant. The original licence applies to each image, and attribution is shown on the card and in the photo-credits list.

## 7. Notes on bioactive compounds and antinutrients

Notes describe composition, not health effects. Each statement must cite at least one source. A statement is marked as checked when it was compared with at least the abstract of its source; in versions 0.2.0 and 0.3.0 this was done with sources reached by web search, and the data audit lists those that could not be opened again. Where a source reports effects only from cell or animal studies, the note says so. Statements are marked `checked: true` only when they were compared with at least the abstract of the cited work during curation. Antinutrients and toxicants (saponins, quinolizidine alkaloids, oxalate, glucosinolates) are listed separately from bioactive compounds.

## 8. Taxonomy

Names are binomials with author abbreviations; plant families follow APG IV (for example, *Chenopodium* in Amaranthaceae). Cushuro (*Nostoc sphaericum*) is a cyanobacterium, to which APG IV does not apply; its record says so. Infraspecific names are used only when the source supports them, which is why version 0.1's "*Zea mays amylacea*" was dropped. Name usage (for example, cultivated maca treated by some authors as *Lepidium peruvianum*) is recorded in `taxon.note`. Names have not yet been checked against World Flora Online or Plants of the World Online (see the curation backlog).

## 9. Threats to validity and limitations

- **Source validity.** Every value traces to a primary source record. The Peruvian tables compile data accumulated over many editions; analytical dates, sample sizes and laboratories are not given per value. Sources can disagree widely: for dried cushuro the tables give 83.6 mg iron per 100 g, a study of colonies from Moquegua 4.8 mg (see the note on that crop).
- **Scope.** Cushuro falls outside a strict definition of a crop, and prickly pear is an introduced crop (Section 1). From version 0.14.0, broad bean, mandarin, sweet orange, avocado, papaya from version 0.16.0, pea and grape, from version 0.17.0, tomato, onion, garlic, carrot and mango, from version 0.18.0, barley, taro, fig and quince, from version 0.19.0, strawberry and chickpea, from version 0.20.0, fig-leaf gourd, giant granadilla, lettuce and watermelon, from version 0.21.0, oats, cowpea and cucumber, from version 0.22.0, carambola, tamarind, celery, parsley and basil, from version 0.23.0, rice, ginger and turmeric, from version 0.24.0, banana, plantain, lemon, peach and wheat, from version 0.25.0, grapefruit, apple, pear, apricot and beetroot, from version 0.27.0, Swiss chard and spinach, from version 0.28.0, bell pepper, melon, leek and anise, from version 0.29.0, lime, pomelo and peppermint, from version 0.30.0, cabbage, broccoli and radish, from version 0.31.0, soybean, coconut, cauliflower and pomegranate, from version 0.32.0, linseed, kale, rocket and thyme, from version 0.33.0, oregano, and from version 0.34.0, courgette are included as important crops of the Yungas and valleys although they are not Andean domesticates; chia and sesame, from version 0.26.0, are included at the maintainer's request and are grown mostly in the eastern lowlands; the region filter lists them under the Andes. The region field lists each crop under one region, although several (for example peanut, cassava and cacao) are grown in both. Passion fruit, soursop, pineapple, caimito, huito, guava and cashew apple are listed under Amazonia as lowland fruits, without a cited source on their use in Bolivia; sweet potato is listed under the Andes, although it is also grown in the lowlands.
- **Coverage.** USDA SR Legacy describes market foods (for example cranberry-type beans or unspecified potato cultivars), which may differ from Andean landraces; its passion-fruit record describes the purple form. Some USDA records do not report every component (Section 6.1).
- **Construct validity.** Composition per 100 g of raw or dried food is not nutritional value as eaten. Processing (debittering, washing, sun exposure, cooking), edible-portion definitions and bioavailability (for example, iron with phytate, or calcium with oxalate) all intervene.
- **Variability.** Single values hide variation between genotypes, growing environments and seasons. No ranges, sample sizes or uncertainty estimates are available yet.
- **Method heterogeneity.** Fibre (total dietary versus crude), fat-extraction methods and nitrogen-to-protein factors may differ between sources and are mostly undocumented.
- **Geographic match.** The Amazonian foods eaten in Bolivia are described by Peruvian samples of the same species (Section 6.1). Composition can differ between populations and growing environments, so these records are direct matches by species and food, not by place. Passion fruit is described by a USDA SR Legacy record, not by Bolivian or Peruvian samples. Zapallo, walusa, banana, plantain, lemon, peach, wheat, grapefruit, apple, pear, apricot, beetroot, chia and sesame are also described by USDA records; the zapallo record is hubbard squash, a type sold in the United States.
- **Food matching.** The Peruvian tables give common names, not species; a name that refers to one crop in Peru is taken as a direct match. Three records are proxies: coffee (unroasted beans of a species the table does not name), Andean blackberry (*mora o zarzamora*) and Andean elderberry (elderberries of an unnamed *Sambucus* species).
- **Verification depth.** USDA-derived values were checked against the primary database records, but the database gives one value per food, often from few samples, and some values are imputed rather than measured (for example, zero vitamin C in legumes).
- **Check sensitivity.** The energy tolerance is heuristic. The proximate-sum check is weak for carbohydrate calculated by difference and cannot run without water and ash, which every record now reports.
- **Comparisons.** The per-energy basis measures nutrient density. It is not a ranking of dietary quality, and energy-dense foods score low by construction. General energy factors are themselves an approximation, and carbohydrate by difference includes organic acids, which matters most for foods low in energy.

## References

- FAO (2003) *Food energy – methods of analysis and conversion factors*. FAO Food and Nutrition Paper 77. Rome: FAO. Available at: <https://www.fao.org/3/Y5022E/y5022e00.htm>
- FAO/INFOODS (2012a) *FAO/INFOODS guidelines for checking food composition data prior to the publication of a user table/database – Version 1.0*. Rome: FAO. Available at: <https://www.fao.org/infoods/infoods/standards-guidelines/en/>
- FAO/INFOODS (2012b) *FAO/INFOODS guidelines for food matching – Version 1.2*. Rome: FAO.
- Greenfield, H. and Southgate, D.A.T. (2003) *Food composition data: production, management and use*. 2nd edn. Rome: FAO. Available at: <https://www.fao.org/3/y4705e/y4705e.pdf>
- National Research Council (1989) 'Squashes and their relatives', in *Lost crops of the Incas: little-known plants of the Andes with promise for worldwide cultivation*. Washington, DC: National Academy Press, pp. 203–210. Available at: <https://books.nap.edu/read/1398/chapter/24>
