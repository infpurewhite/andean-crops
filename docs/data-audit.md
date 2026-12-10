# Data audits

This document records three audits:

1. [The version 0.1 dataset](#audit-of-the-version-01-dataset) (13 November 2026), which led to versions 0.2.0 and 0.3.0.
2. [The dataset merged from pull request 2](#audit-of-the-pull-request-2-dataset) (28 November 2026), retired in version 0.4.0.
3. [The version 0.7.0 additions](#audit-of-the-version-070-additions) (10 December 2026): cassava, cacao and passion fruit, and açaí, for which no source record was found.

The [curation backlog](#curation-backlog) at the end applies to all three.

## Audit of the version 0.1 dataset

**Date:** 13 November 2026
**Scope:** the eight crop records embedded in `main.js` up to commit `ba75df7`, and the claims made about them on the page.
**Method:** each value and statement was compared with the sources that could be reached by web search from the curation environment. FoodData Central, Crossref and the Peruvian national food tables could not be accessed directly from that environment. Findings marked *[unverified]* rest on the curator's knowledge and were not checked in this audit.

### Summary

| # | Finding | Severity | Resolution in 0.2.0 |
|---|---|---|---|
| 1 | Foods in different states were ranked per 100 g | High | State recorded; dry-matter and per-100 kcal bases; warning shown |
| 2 | The stated provenance was not supported | High | Per-value provenance and verification levels; claim removed |
| 3 | Total carbohydrate was labelled "available" | Medium | Relabelled; INFOODS tagname CHOCDF |
| 4 | The maca record appears to be a composite | High | Flagged `composite-suspected`; marked unverified |
| 5 | The kiwicha values describe amaranth of unspecified species | Medium | Recorded as a proxy match and flagged |
| 6 | Tarwi values describe a seed that is not eaten raw | Medium | Flagged `not-eaten-raw` |
| 7 | Some bioactive statements were incorrect or unsupported | High | Rewritten with citations or removed |
| 8 | Taxonomic and classification terms were misused | Low | Corrected |
| 9 | The software had no schema, tests or safe rendering | Medium | Rebuilt (see the changelog) |

### Findings

#### 1. Foods in different states were ranked per 100 g

Version 0.1 sorted crops by protein, fibre and iron per 100 g and headlined "Peak iron / 100 g" (14.8 mg, from dried maca). The records mix dry seeds and kernels (quinoa: 13.3 g water/100 g), a dried hypocotyl and fresh tubers. For the tubers, water plus ash is 85–87 g/100 g by difference. Per-100 g rankings across these states mostly reflect water content, not composition.

**Resolution.** Each record states its `condition`. The explorer offers dry-matter and per-100 kcal bases and warns when a per-100 g view mixes states. The headline summary now reports dataset coverage instead of maxima. On a per-100 kcal basis the iron ranking changes: oca moves from seventh to third place.

#### 2. The stated provenance was not supported

The footer stated that values were "Derived from FAO/INFOODS Regional Food Composition Tables for the Andes and agronomical literature". No source was cited for any value. The quinoa and kiwicha values match, to the stated precision, the USDA SR Legacy records "Quinoa, uncooked" (FDC 168874) and "Amaranth grain, uncooked" (FDC 170682), as reproduced by secondary copies of those records. No source matching the full set of values was found for the other six records. For example, values reported online for cañihua vary by variety and product form, and none matched version 0.1.

**Resolution.** Provenance is recorded per value, with three verification levels (see [methodology](methodology.md), Section 6). The unsupported claim was removed.

#### 3. Total carbohydrate was labelled "available"

Version 0.1 labelled its carbohydrate figure "Available Carbohydrates". For quinoa and kiwicha the source defines it as carbohydrate by difference, which includes dietary fibre. For the six undocumented records, recalculated energy (Section 5.1 of the methodology) agrees better when the figure is read as total carbohydrate including fibre than when it is read as available carbohydrate:

| Crop | Reported energy (kcal) | Read as total: difference | Read as available: difference |
|---|---:|---:|---:|
| Cañihua | 343 | −2.0 % | +9.4 % |
| Tarwi | 411 | +1.2 % | +12.1 % |
| Maca | 325 | −2.3 % | +8.2 % |
| Purple corn | 356 | −0.3 % | +7.9 % |
| Mashua | 52 | −5.0 % | +8.8 % |
| Oca | 61 | −1.3 % | +7.9 % |

This is circumstantial evidence: the analytical method remains undocumented.

**Resolution.** The component is labelled "Carbohydrate, total (by difference)" (INFOODS `CHOCDF`). Energy checks treat available carbohydrate as total carbohydrate minus fibre.

#### 4. The maca record appears to be a composite

The energy (325 kcal), carbohydrate (71.4 g), calcium (250 mg) and iron (14.8 mg) per 100 g coincide with values declared on at least one commercial maca-powder label, as listed by a recipe-nutrition database. Label declarations are rounded and regulated values, not analytical data, and other labels for maca powder give different figures. The protein (10.2 g) and fibre (8.5 g) values may derive from the analytical study of Dini et al. (1994) *[unverified: the full text was not accessible]*.

**Resolution.** Flagged `composite-suspected`; all values remain `unverified`.

#### 5. The kiwicha values describe amaranth of unspecified species

The USDA record describes "amaranth grain" without naming a species, whereas kiwicha is *Amaranthus caudatus*.

**Resolution.** Recorded as a proxy match (FAO/INFOODS, 2012b) and flagged. Water and ash were not added because they could not be corroborated for this record, so dry-matter values are unavailable for kiwicha.

#### 6. Tarwi values describe a seed that is not eaten raw

The values (44.3 g protein, 16.5 g fat per 100 g) describe dry seed. Raw tarwi contains quinolizidine alkaloids and is eaten only after debittering (Carvajal-Larenas et al., 2016).

**Resolution.** Flagged `not-eaten-raw`. The food description states that the debittering status is not documented.

#### 7. Some bioactive statements were incorrect or unsupported

| Crop | Version 0.1 statement | Problem | Change |
|---|---|---|---|
| Tarwi | "monounsaturated oleic and linoleic fatty acid complexes" | Linoleic acid is polyunsaturated; "complexes" is undefined | Corrected; cited, marked not yet checked |
| Mashua | "strong broad-spectrum antimicrobial activity" | Efficacy claim without a source | Removed; replaced by a cited glucosinolate survey (Ortega et al., 2006) |
| Kiwicha | "bioavailable tocotrienols; complete peptide profile rich in sulfur amino acids" | "Bioavailable" and "complete peptide profile" unsupported | Removed; squalene retained with a citation (He et al., 2002) |
| Cañihua | "high resistance to saponin accumulation compared to C. quinoa" | Imprecise and uncited | Removed pending a source; flavonoid statement cited |
| Oca | "Oxalic acid (catabolized and reduced post-harvest via traditional solarization)" | Mechanism asserted without a source | Reworded; marked "citation needed" |
| Purple corn | "acylated anthocyanins (predominantly cyanidin-3-glucoside …)" | Cyanidin-3-glucoside is not acylated | Reworded after Pedreschi and Cisneros-Zevallos (2007) |
| Quinoa | "Balanced essential amino acids (notably lysine and methionine)" | Uncited; saponins (the main antinutrient) omitted | Replaced by cited flavonoid and saponin statements |
| Maca | "secondary benzylamine alkaloid derivatives" | Vague | Replaced by glucosinolates, macamides and macaenes (Wang and Zhu, 2019; not yet checked) |

#### 8. Taxonomic and classification terms were misused

- "Cultivar" was used for crop species; a cultivar is a named variety within a species. The term is now "crop".
- "*Zea mays amylacea*" is an informal infraspecific name and does not identify purple corn. The record now uses *Zea mays* L. with a note.
- Author abbreviations were added to all binomials.
- "Grain" became "Cereal". "Tuber/Root" became "Root or tuber crop", because maca's storage organ is a hypocotyl, not a tuber.

#### 9. The software had no schema, tests or safe rendering

Version 0.1 kept the data inside the UI code and built HTML by interpolating strings into `innerHTML` without escaping. A CSS class mismatch (`.badge` in the HTML, `.classification-badge` in the CSS) left the header label unstyled. There was no schema, validation, test, continuous integration or documentation. All of these are addressed in 0.2.0; see the [changelog](../CHANGELOG.md).

## Audit of the pull request 2 dataset

**Date:** 28 November 2026
**Scope:** `data/crops.json` (22 crop records) and `data/sources.json` (27 sources), added to `main` by pull request 2 (commit `2127868`) while the explorer of versions 0.2.0 and 0.3.0 was still on a separate branch. Both files were retired in version 0.4.0, when the two lines of work were merged.
**Method:** all 21 DOIs were compared with Crossref metadata; values were compared with the explorer's records; source identifiers were checked for whether they identify a record. Statements marked *[curator knowledge]* were not checked against a source.

### Summary

| # | Finding | Severity | Resolution in 0.4.0 |
|---|---|---|---|
| 1 | No value could be traced to a source record | High | Values not imported; affected crops stay pending |
| 2 | Undocumented version 0.1 values were re-attributed to sources | High | Values not imported |
| 3 | Several references do not identify the cited work | High | Not carried over; correct records added where used |
| 4 | Five crops were not in the explorer | Medium | Added with composition pending |
| 5 | Three of the five fall outside a strict Andean scope | Low | Kept; recorded here and in the taxonomy note |

### Findings

#### 1. No value could be traced to a source record

Every record had all nine of its components filled (energy, protein, total carbohydrate, fibre, fat, iron, calcium, zinc and vitamin C), and every record listed the Peruvian national food composition tables (Instituto Nacional de Salud, 2017) among its composition sources, usually with a second source. No record gave a table code, food identifier or page, and the tables could not be accessed, so no value could be traced to a specific entry. Five records (tarwi, purple corn, ulluco, lúcuma and prickly pear) otherwise cited only "FAO/INFOODS LATINFOODS" with the identifier `LATINFOODS-2010`, which does not identify a publication, and Andean elderberry cited the Peruvian tables alone. The values also include components that the cited records do not report: for quinoa, `data/crops.json` gave 0.0 mg vitamin C, but the USDA record it cites (FDC 168874) has no vitamin C value.

**Resolution.** No value was imported. The 15 crops that were already pending remain pending, as decided by the maintainer on 28 November 2026; values without a traceable record are not used to fill gaps.

#### 2. Undocumented version 0.1 values were re-attributed to sources

For cañihua, maca, mashua, oca, purple corn and tarwi, the values in `data/crops.json` agree within 5 % with the version 0.1 values, whose origin is undocumented (finding 2 of the version 0.1 audit). In `data/crops.json` they are attributed to the Peruvian tables and to papers such as Gonzales (2012) for maca, although the maca values appear to include declarations from a commercial product label (finding 4 of the version 0.1 audit). Where the explorer has USDA-derived records (quinoa, kiwicha, cape gooseberry and cherimoya), the values agree with them; the native-potato record differs from the USDA potato record (97 against 77 kcal per 100 g), which is consistent with a different food.

**Resolution.** Not imported. The six records keep their `unverified` status and `legacy-v0` source.

#### 3. Several references do not identify the cited work

| Identifier in `data/sources.json` | Problem |
|---|---|
| `de-haan-2010-chuno` | The DOI (10.1007/s11130-010-0177-1) resolves to a paper on berries by Paredes-López et al. (2010), not to work on chuño. |
| `ramallo-2004-oca-oxalate` | The DOI resolves to a paper on carotenoids in rainbow-trout muscle (Rønsholdt, 2001); the citation text names "Ross et al. / Albihn & Savage (2001)". |
| `martinez-lopez-2020` | The DOI (10.1039/D0FO00797H) is not registered with Crossref. |
| `gamboa-delgado-2023-cushuro` | Cited as "Chávez et al. (2023)"; the DOI belongs to Méndez-Ancca et al. (2023). |
| `vorhees-nuna-2011` | Cited as "Cruz-Balarezo et al. / USDA FDC #173734", with no DOI; the work could not be identified. |
| `ojeda-2013-yacon`, `rojo-2010-lucuma`, `crupi-2018-sauco` | The DOIs match the works cited (Ojansivu et al., 2011; Fuentealba et al., 2016; Młynarczyk et al., 2018), but the identifiers name other authors and years. |
| `fao-infoods-latam` | The identifier `LATINFOODS-2010` does not identify a publication. |

Two apparent discrepancies are not errors: Crossref dates Carvajal-Larenas et al. to 2015 (online publication; the print issue is 2016), and spells El-Mostafa with a hyphen.

**Resolution.** The bibliography was not carried over. Where a crop added in 0.4.0 cites a work, the reference was re-entered from its Crossref record (`record_check: crossref`).

#### 4. Five crops were not in the explorer

Ñuña, sacha inchi, camu-camu, prickly pear (tuna) and cushuro were in `data/crops.json` only.

**Resolution.** Added with composition pending, Spanish names, taxonomy with authorities, and notes only where the cited work could be checked:

- sacha inchi: oil, protein, minerals and fatty acids from the abstract of Gutiérrez, Rosada and Jiménez (2011);
- cushuro: proximate composition, calcium and iron of dried colonies from the abstract of Méndez-Ancca et al. (2023), recorded as a note because the full text is needed to confirm the analytical basis;
- prickly pear: a general statement from the abstract of El-Mostafa et al. (2014);
- camu-camu: its high ascorbic-acid content, citing Akter et al. (2011) and marked "not yet checked", because Crossref holds no abstract for that review.

Local names, origin regions and altitude ranges in `data/crops.json` had no sources and were not carried over.

#### 5. Three of the five fall outside a strict Andean scope

Camu-camu and sacha inchi are crops of the western Amazon, prickly pear was domesticated in Mexico, and cushuro is a cyanobacterium collected from the wild in high-Andean wetlands *[curator knowledge]*. They were kept because the maintainer chose to include them in pull request 2.

**Resolution.** The schema gained the crop groups `oilseed` and `cyanobacterium` and the edible part `colony`. Cushuro's taxonomy note states that APG IV does not apply.

## Audit of the version 0.7.0 additions

**Date:** 10 December 2026
**Scope:** the four foods of the Pachamama Explorers game that had no record in this dataset (açaí, cassava, cacao and passion fruit), requested by the maintainer.
**Method:** the Peruvian tables (Reyes García, Gómez Sánchez Prieto and Espinoza Barrientos, 2023) were retrieved on 10 December 2026 from the repository record behind handle 20.500.14196/1773 (PDF of 187 pages; SHA-256 `f6b32f1834b9640b533cb06cdca40b4946f331ebbd69b3bd11a59af5e4848485`) and searched row by row. The complete USDA SR Legacy release (U.S. Department of Agriculture, Agricultural Research Service, 2018; CSV files of April 2018, 7,793 foods) was searched by food description. Every value entered was checked against its primary record: for the tables, with two PDF text extractors (pdftotext and pdfplumber), which agreed on all 22 columns of each row, and against the rendered page; for SR Legacy, between the FoodData Central API record and the CSV release. As a control, the same procedure reproduced the stored values of camu-camu (C 9) and cherimoya (FDC ID 173953). Statements marked *[curator knowledge]* were not checked against a source.

### Summary

| # | Finding | Severity | Resolution in 0.7.0 |
|---|---|---|---|
| 1 | The tables list cassava in several forms | Low | White yuca, fresh (U 36); the other entries named in the food note |
| 2 | The tables give cacao only as dried seeds, without fibre or zinc | Low | D 12 entered with fibre and zinc empty; crop group `oilseed`, as in the tables |
| 3 | The tables give maracuyá only as juice and drinks | Medium | USDA purple passion fruit (FDC ID 169108), a direct match at species level |
| 4 | Neither source has a record for açaí | Medium | Not added; no values |
| 5 | The three new crops widen the scope beyond the Andes | Low | Recorded in the methodology (Sections 1 and 9) |

### Findings

#### 1. The tables list cassava in several forms

The tables list yellow yuca, fresh and peeled (U 34), roasted yuca (U 35), white yuca, fresh and peeled (U 36), boiled white yuca (U 37), yuca flour (U 38) and *yuca de moja* (U 81). SR Legacy has "Cassava, raw" (FDC ID 169985). The two fresh entries differ: per 100 g, white yuca has 115 kcal, 65.8 g water and 3.5 g fibre, and yellow yuca 147 kcal, 59.0 g water and 1.8 g fibre.

**Resolution.** U 36 was entered, because the tables also give white yuca boiled (U 37), so that raw and cooked values of one type can be compared; the other entries are named in the food note. The energy check flags the record for review: 115 kcal reported against 127.5 kcal recalculated (+10.9 %), or +4.8 % with fibre counted at 0 kcal/g, as the tables count it (methodology, Section 5.1). Raw cassava contains cyanogenic glycosides and is normally eaten only after peeling and cooking or other processing *[curator knowledge]*. The record has no antinutrient note or `not-eaten-raw` flag yet, because no source for this was checked (backlog item 13).

#### 2. The tables give cacao only as dried seeds, without fibre or zinc

Row D 12, *Cacao, semillas secas*, is the only cacao seed entry; the only other entry naming cacao is a mixed product (L 30, a granulated drink powder with malt, milk, cacao and sugar). SR Legacy has no record for cacao beans or nibs, only cocoa powders, chocolate and cocoa butter. Row D 12 reports no available carbohydrate, fibre or zinc, and does not say whether the seeds were fermented.

**Resolution.** D 12 was entered with fibre and zinc empty, so the energy check cannot run. The tables list the seeds with fats, oils and oilseeds (group D), and the record follows them in the crop group `oilseed`; a classification by use would group cacao with beverage crops *[curator knowledge]*. The food note says that fermentation is not documented.

#### 3. The tables give maracuyá only as juice and drinks

The tables list pure maracuyá juice (C 43), packaged juice (C 123), nectar (C 124) and sweetened drinks (H 30 and SR 12), but not the fruit. SR Legacy has "Passion-fruit, (granadilla), purple, raw" (FDC ID 169108) and purple and yellow passion-fruit juice (FDC IDs 169109 and 169110). The juices do not describe the edible portion of the fruit: per 100 g, the pure juice in the tables has 0.2 g fibre and the purple fruit in SR Legacy 10.4 g. The pure juice (C 43) also reports 3.00 mg iron per 100 g, more than eight times the SR Legacy values for passion-fruit juice (0.24 and 0.36 mg).

**Resolution.** FDC ID 169108 was entered. FoodData Central gives its scientific name as *Passiflora edulis* and, among the record's attributes, the purple form *P. edulis* f. *edulis*. The record is therefore a direct match at species level, as are other records whose cultivar or market type may differ from the crop grown in Peru (methodology, Section 9). For most of its values FoodData Central records no number of analyses.

#### 4. Neither source has a record for açaí

The tables have no entry for açaí or huasaí (*Euterpe*); the palm fruits they list are aguaje (C 5) and ungurahui (C 92), which belong to other genera *[curator knowledge]*. SR Legacy lists only "Beverages, Acai berry drink, fortified" (FDC ID 173175) and "Beverages, V8 V- FUSION Juices, Acai Berry" (FDC ID 174170), manufactured drinks that do not describe the fruit or its pulp.

**Resolution.** Açaí was not added. No value was estimated or taken from another food: the fruit of another palm genus would be a poor proxy, and a fortified drink describes its added nutrients rather than the fruit. The game therefore shows no values for açaí (backlog item 14).

#### 5. The three new crops widen the scope beyond the Andes

Cassava, cacao and passion fruit are grown mainly in the Amazon and other lowlands, not in the high Andes *[curator knowledge]*. They were added at the maintainer's request, because the Pachamama Explorers game takes its nutrient values from this dataset.

**Resolution.** The methodology (Section 1) now describes the scope as crops of Peru centred on the Andes, and states that inclusion does not mean that a crop is Andean; its limitations (Section 9) count six records outside a strict Andean scope. As for camu-camu and sacha inchi (finding 5 of the pull request 2 audit), the existing crop groups suffice.

## Curation backlog

In priority order:

1. ~~Replace the six undocumented records and fill the 20 pending records from the Peruvian national tables.~~ Done in 0.6.0 from the 11th edition (2023), retrieved from the Instituto Nacional de Salud repository: 25 records with table codes; Andean elderberry, which the tables lack, uses a USDA proxy. See the methodology, Section 6.1, for the choices made (cañihua variety, cooked tarwi, purple-corn flour). The tables are published under CC BY-NC-ND 3.0 US; the values are cited with attribution for non-commercial research and teaching.
2. ~~Verify the nine USDA-derived records against the primary FoodData Central records and add the values left out in 0.3.0.~~ Done in 0.4.0 through the FoodData Central API: all 66 values agreed (five were stored rounded), 30 values were added including zinc and vitamin C, and every value from these records is `verified`. Cape-gooseberry fibre is not reported by the primary record.
3. **Check unchecked statements** against full texts: Carvajal-Larenas et al. (2016) for tarwi, and Wang and Zhu (2019) for maca.
4. **Complete the oca oxalate citation.** Candidate: the *Plant Foods for Human Nutrition* article "Influence of sunlight exposure and traditional dehydration on chemical and nutritional properties of *Oxalis tuberosa* (oca) tubers" (authors and DOI to be confirmed; record: <https://open-science.unesco.org/records/5qafs-aef94>).
5. ~~Add the DOI for Nowak, Du and Charrondière (2016).~~ Done in 0.3.0 (doi:10.1016/j.foodchem.2015.02.111, checked in Crossref).
6. ~~Run `npm run check:references`.~~ Done in 0.3.0: all 11 DOIs match Crossref.
7. **Confirm taxonomic names** against World Flora Online or Plants of the World Online.
8. **Represent variability.** Where sources give ranges, means with standard deviations or sample sizes, extend the schema to store them and show them.
9. **Purple corn.** The carbohydrate (74.2 g) and fibre (7.3 g) values coincide with the USDA SR Legacy record for yellow corn grain, whereas the other values do not *[unverified]*. Check this when replacing the record.

10. ~~Enter cushuro and sacha inchi values from the full texts of the two studies.~~ Superseded in 0.6.0 by the Peruvian tables. **Check the cushuro iron value:** the tables give 83.6 mg/100 g for the dehydrated alga, Méndez-Ancca et al. (2023) 4.76 mg/100 g.
11. **Add photographs for the five crops added in 0.4.0 and the three added in 0.7.0.** Candidates on Wikimedia Commons, not yet checked visually: `File:Popping beans (Phaseolus vulgaris).jpg` (CC BY-SA 3.0), `File:Plukenetia volubilis MHNT.BOT.2008.1.41.jpg` (CC BY-SA 3.0), `File:Camu camu.jpg` (CC0) and `File:Cushuro en Huaraz.jpg` (CC BY-SA 4.0); prickly pear, cassava, cacao and passion fruit have not been searched. Image files could not be downloaded from the curation environment.
12. ~~Translate dataset text.~~ Done in 0.5.0 (`data/translations/es.json`). A review of the Spanish translations by a second translator is still pending.
13. **Document cassava processing.** Add an antinutrient note on cyanogenic glycosides, or a `not-eaten-raw` flag, once a source has been checked.
14. **Find a primary record for açaí** (*Euterpe oleracea*) fruit or pulp. Candidate: the Brazilian food composition table (TACO), which lists frozen açaí pulp *[unverified]*.

## References

- Akter, M.S., Oh, S., Eun, J.-B. and Ahmed, M. (2011) 'Nutritional compositions and health promoting phytochemicals of camu-camu (Myrciaria dubia) fruit: a review', *Food Research International*, 44(7), pp. 1728–1732. doi:10.1016/j.foodres.2011.03.045
- Carvajal-Larenas, F.E., Linnemann, A.R., Nout, M.J.R., Koziol, M. and van Boekel, M.A.J.S. (2016) 'Lupinus mutabilis: composition, uses, toxicology, and debittering', *Critical Reviews in Food Science and Nutrition*, 56(9), pp. 1454–1487. doi:10.1080/10408398.2013.772089
- Dini, A., Migliuolo, G., Rastrelli, L., Saturnino, P. and Schettino, O. (1994) 'Chemical composition of Lepidium meyenii', *Food Chemistry*, 49(4), pp. 347–349. doi:10.1016/0308-8146(94)90003-5
- El-Mostafa, K., El Kharrassi, Y., Badreddine, A., Andreoletti, P., Vamecq, J., El Kebbaj, M., Latruffe, N., Lizard, G., Nasser, B. and Cherkaoui-Malki, M. (2014) 'Nopal cactus (Opuntia ficus-indica) as a source of bioactive compounds for nutrition, health and disease', *Molecules*, 19(9), pp. 14879–14901. doi:10.3390/molecules190914879
- FAO/INFOODS (2012b) *FAO/INFOODS guidelines for food matching – Version 1.2*. Rome: FAO.
- Gutiérrez, L.F., Rosada, L.M. and Jiménez, Á. (2011) 'Chemical composition of sacha inchi (Plukenetia volubilis L.) seeds and characteristics of their lipid fraction', *Grasas y Aceites*, 62(1), pp. 76–83. doi:10.3989/gya044510
- He, H.-P., Cai, Y., Sun, M. and Corke, H. (2002) 'Extraction and purification of squalene from Amaranthus grain', *Journal of Agricultural and Food Chemistry*, 50(2), pp. 368–372. doi:10.1021/jf010918p
- Méndez-Ancca, S., Pepe-Victoriano, R., Gonzales, H.H.S., Zambrano-Cabanillas, A.W., Marín-Machuca, O., Rojas, J.C.Z., Maquera, M.M., Huanca, R.F., Aguilera, J.G., Zuffo, A.M. and Ratke, R.F. (2023) 'Physicochemical evaluation of cushuro (Nostoc sphaericum Vaucher ex Bornet & Flahault) in the region of Moquegua for food purposes', *Foods*, 12(10), article 1939. doi:10.3390/foods12101939
- Nowak, V., Du, J. and Charrondière, U.R. (2016) 'Assessment of the nutritional composition of quinoa (Chenopodium quinoa Willd.)', *Food Chemistry*, 193, pp. 47–54.
- Ortega, O.R., Kliebenstein, D.J., Arbizu, C., Ortega, R. and Quirós, C.F. (2006) 'Glucosinolate survey of cultivated and feral mashua (Tropaeolum tuberosum Ruíz & Pavón) in the Cuzco region of Peru', *Economic Botany*, 60(3), pp. 254–264. doi:10.1663/0013-0001(2006)60[254:GSOCAF]2.0.CO;2
- Pedreschi, R. and Cisneros-Zevallos, L. (2007) 'Phenolic profiles of Andean purple corn (Zea mays L.)', *Food Chemistry*, 100(3), pp. 956–963. doi:10.1016/j.foodchem.2005.11.004
- Reyes García, M., Gómez-Sánchez Prieto, I. and Espinoza Barrientos, C. (2017) *Tablas peruanas de composición de alimentos*. 10th edn. Lima: Ministerio de Salud, Instituto Nacional de Salud.
- Reyes García, M.M., Gómez Sánchez Prieto, V.I. and Espinoza Barrientos, C.M. (2023) *Tablas peruanas de composición de alimentos*. 11th edn (digital version). Lima: Instituto Nacional de Salud. Available at: <https://hdl.handle.net/20.500.14196/1773>
- U.S. Department of Agriculture, Agricultural Research Service (2018) *USDA National Nutrient Database for Standard Reference, Legacy Release*. Beltsville, MD: Nutrient Data Laboratory, Beltsville Human Nutrition Research Center. Available at: <https://fdc.nal.usda.gov/>
- Wang, S. and Zhu, F. (2019) 'Chemical composition and health effects of maca (Lepidium meyenii)', *Food Chemistry*, 288, pp. 422–443. doi:10.1016/j.foodchem.2019.02.071
