# Changelog

All notable changes are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [semantic versioning](https://semver.org/).

## [Unreleased]

### Added

- Cited Bolivian ecological region filter (`?eco=altiplano|valleys|yungas|chapare|amazonia|chiquitania|chaco`) in the main explorer, backed by `data/crop-locations.json`, while keeping `crop.region` (`andes` / `amazonia`) unchanged for downstream compatibility.
- Cited Bolivian ecological region tags and direct links to `map.html?crop=<id>` on crop cards, plus full EN/ES search and i18n coverage.
- Data-quality visibility in the explorer: header counts for crops comparable per 100 kcal (`116/142`) and crops with Bolivian locations (`131/142`), a filter checkbox (`?energy=1`) for crops with main-source fibre, and per-card notes when per-100 kcal nutrient density is unavailable.

### Fixed

- Crossref DOI comparison (`scripts/lib/crossref.mjs`): decodes HTML-escaped markup (`&lt;i&gt;...&lt;/i&gt;`), strips leading initials embedded in Crossref family fields, and notes single-co-author publisher deposits (verified for UMSA journals) so all 139 cited DOIs pass `npm run check:references`.

## [0.158.0] – 2027-01-01

### Changed

- Kiwicha and cape gooseberry (aguaymanto): all values now come from the rows of the Peruvian tables that name them (A 1 and C 100) instead of USDA records that name no species. Neither is a proxy any longer. For aguaymanto, vitamin C goes from 11 to 43.3 mg per 100 g; zinc is added, and thiamine, riboflavin and niacin are no longer given. For kiwicha, calcium goes from 159 to 236 mg and fibre from 6.7 to 9.3 g.
- Values per 100 kcal now use energy recalculated in the same way for every crop. The Peruvian tables count no energy from fibre, so dividing by the reported energy made their foods look richer in nutrients than USDA ones. The page explains this.

### Removed

- Values per 100 kcal for the 26 crops whose main source gives no fibre, because their energy cannot be recalculated. The page shows “–” with the reason. Values per 100 g and per 100 g dry matter are unchanged.
- The second-source fibre of cape gooseberry, which the new record makes unnecessary.

See the [curation record](docs/data-audit.md#kiwicha-and-cape-gooseberry-from-the-peruvian-tables).

## [0.157.0] – 2026-12-30

### Added

- Total dietary fibre for cape gooseberry, tree tomato, cocona and rice, each from a second source because the main record gives none. The page marks these values with †, names the source and says how they were measured.
- `source_record` for single values. A value with its own `source` must now have a `source_record` and a `note`, and must be `verified`; the schema and the validation check this.

### Changed

- Avocado: all values now come from USDA SR Legacy (FDC ID 171705) instead of the Peruvian tables, which report no fibre for it. Energy goes from 130 to 160 kcal, fat from 12.5 to 14.7 g and calcium from 30 to 12 mg per 100 g; fibre is 6.7 g.
- A value from a second source is not converted to dry matter or to 100 kcal, and is not used to recalculate energy, because it describes other samples.
- The data rule on combining sources now allows this one case (see [CONTRIBUTING](CONTRIBUTING.md)).

See the [curation record](docs/data-audit.md#fibre-from-a-second-source).

## [0.156.0] – 2026-12-30

### Added

- An origin for every crop (`native`, `introduced` or `unresolved`) and an origin filter on the page, in English and Spanish. With the fruit group it lists the native Andean and Amazonian fruits. The codes follow the scope decisions already recorded; no nutrient value changes.

See the [curation record](docs/data-audit.md#origin-of-every-crop).

## [0.155.0] – 2026-12-30

### Added

- Ginger, papaya, avocado, pineapple and mango: one statement each on their growing or use in the lowland north of La Paz, from three articles already cited.

### Checked

- 15 statements that rest on five articles already cited were compared with the articles again. All match.

See the [curation record](docs/data-audit.md#recheck-of-five-articles-on-the-lowlands-and-on-oilseeds).

## [0.154.0] – 2026-12-30

### Added

- Grape, apple, fig, oats and peach: one statement each on where they are grown in the valleys of Cochabamba, from four articles already cited.

### Checked

- 17 statements that rest on five articles already cited were compared with the articles again. All match.

See the [curation record](docs/data-audit.md#recheck-of-five-articles-on-orchards-in-the-cochabamba-valleys).

## [0.153.0] – 2026-12-30

### Added

- Kale and cashew apple: a second article each, both already cited for other crops.
- Celery, chard and *lacayote*: one statement each on where they are grown in Bolivia, from the same two articles.

### Checked

- 21 statements that rest on five articles already cited were compared with the articles again. All match.

See the [curation record](docs/data-audit.md#recheck-of-five-articles-with-a-second-source-for-kale-and-cashew-apple).

## [0.152.0] – 2026-12-30

### Added

- Broccoli, spinach, radish, cucumber and barley: one statement each on their place in the diet of households in Cochabamba, from an article already cited.

### Checked

- 36 statements that rest on five articles already cited were compared with the articles again. All match.

See the [curation record](docs/data-audit.md#recheck-of-five-articles-on-crops-and-diets).

## [0.151.0] – 2026-12-30

### Added

- Strawberry, cabbage, *tumbo*, *yacón* and *locoto*: one statement each on where they are grown in Bolivia, from two articles already cited.

### Checked

- 25 statements that rest on four articles already cited were compared with the articles again. All match.

See the [curation record](docs/data-audit.md#recheck-of-four-articles-on-farming-systems).

## [0.150.0] – 2026-12-30

### Added

- Guava, pineapple, *paico*, *walusa* and coffee: one statement each on their growing or use in Bolivia, from two articles already cited.

### Checked

- 44 statements that rest on four articles already cited were compared with the articles again. All match.

See the [curation record](docs/data-audit.md#recheck-of-four-lists-of-useful-plants-and-crops).

## [0.149.0] – 2026-12-30

### Added

- *Chirimoya*: one statement on where it is grown in Santa Cruz, from an article already cited.

### Checked

- 52 statements that rest on five articles already cited were compared with the articles again. All match.

See the [curation record](docs/data-audit.md#recheck-of-five-more-articles).

## [0.148.0] – 2026-12-30

### Added

- Loche squash, bell pepper and lemon: one statement each on where they are grown in Chuquisaca, from an article already cited.

### Checked

- 69 statements that rest on four articles already cited were compared with the articles again. All match.

See the [curation record](docs/data-audit.md#recheck-of-four-articles).

## [0.147.0] – 2026-12-30

### Added

- *Cañahua* and *tarwi*: one statement each on field trials in the Altiplano of La Paz, from two peer-reviewed articles new to the dataset.

See the [curation record](docs/data-audit.md#cañahua-harvest-and-tarwi-frost).

## [0.146.0] – 2026-12-30

### Added

- Cacao (two statements) and tomato (one) on where they are grown in Bolivia, from three peer-reviewed articles new to the dataset.

See the [curation record](docs/data-audit.md#cacao-collections-and-tomato-markets).

## [0.145.0] – 2026-12-30

### Added

- Quinoa, cassava, plantain, *tarwi* and tomato: one statement each on their growing or use in Bolivia, from three peer-reviewed articles new to the dataset.

See the [curation record](docs/data-audit.md#quinoa-cassava-plantain-tarwi-and-tomato).

## [0.144.0] – 2026-12-30

### Added

- Banana, cacao, *cañahua* and potato: one statement each on their growing in Bolivia, from four peer-reviewed articles new to the dataset.

### Corrected

- The Spanish coffee statement now writes thousands with a point, like the other Spanish statements.

See the [curation record](docs/data-audit.md#banana-cacao-cañahua-and-potato).

## [0.143.0] – 2026-12-30

### Added

- Coffee, rice, lettuce, oats and tomato: one statement each on their growing in Bolivia, from five peer-reviewed articles new to the dataset.

See the [curation record](docs/data-audit.md#coffee-rice-lettuce-oats-and-tomato).

## [0.142.0] – 2026-12-30

### Added

- Radish, mandarin, broad bean, *cañahua* and *tarwi*: one statement each on their growing or use in Bolivia, from four peer-reviewed articles new to the dataset.

See the [curation record](docs/data-audit.md#four-articles-from-la-paz-journals).

## [0.141.0] – 2026-12-30

### Added

- Basil, peach palm, linseed, garlic and oats: seven statements on their use or growing in Bolivia, from five peer-reviewed articles already cited.

See the [curation record](docs/data-audit.md#basil-peach-palm-linseed-garlic-and-oats).

## [0.140.0] – 2026-12-30

### Added

- Cauliflower, passion fruit, turnip, courgette and cucumber: one statement each on their use or growing in Bolivia, from three peer-reviewed articles already cited.

### Corrected

- Versions 0.133.0 to 0.139.0 said that some articles were read in full text. Their full texts were opened, but only the abstract and the cited passages were read. The audit now says so; no statement changes.

See the [curation record](docs/data-audit.md#five-crops-with-few-articles).

## [0.139.0] – 2026-12-29

### Added

- *Tarwi*, barley, lettuce and banana: where each is grown in La Paz, from four peer-reviewed articles new to the dataset, all read in full text.

See the [curation record](docs/data-audit.md#four-more-crops-of-la-paz).

## [0.138.0] – 2026-12-29

### Added

- Fig, coffee, common bean and tomato: where each was grown in La Paz, from four peer-reviewed articles new to the dataset, all read in full text.

See the [curation record](docs/data-audit.md#four-trials-in-la-paz).

## [0.137.0] – 2026-12-29

### Added

- *Ají amarillo*, chard, spinach and parsley: grown in the Serranía del Iñao, Chuquisaca.
- *Paico*: a medicinal plant in Huacareta, Chuquisaca.
- Both articles were already cited and were read in full text.

See the [curation record](docs/data-audit.md#five-crops-of-chuquisaca).

## [0.136.0] – 2026-12-29

### Added

- *Cañahua* and amaranth: one statement each on composition, from two peer-reviewed articles new to the dataset. The *cañahua* article was read in full text, the amaranth article in abstract only.
- Avocado, orange and grapefruit: their use by the Chácobo people of Beni, from an article already cited.
- Map: Viacha, La Paz.

See the [curation record](docs/data-audit.md#two-andean-grains-and-three-chácobo-fruits).

## [0.135.0] – 2026-12-29

### Added

- Cacao, *achojcha* (caigua), potato and *papalisa* (ulluco): one statement each, from four peer-reviewed articles new to the dataset. The cacao article was read in full text; the other three in abstract only, and the statements say so.

See the [curation record](docs/data-audit.md#end-of-the-search-by-species).

## [0.134.0] – 2026-12-29

### Added

- *Isaño*, peanut, chia, potato and quinoa: one Bolivian study each, from five peer-reviewed articles new to the dataset. All five were read in abstract only, and the statements say so.

See the [curation record](docs/data-audit.md#five-abstracts-from-a-wider-search).

## [0.133.0] – 2026-12-29

### Added

- Amaranth, *cañahua*, *tarwi*, potato and quinoa: Bolivian studies of starch, domestication and crop rotation, from three peer-reviewed articles new to the dataset. Two of them were read in abstract only, and their statements say so.

See the [curation record](docs/data-audit.md#andean-grains-and-tarwi-residues).

## [0.132.0] – 2026-12-29

### Added

- Peach and apple in Independencia, peanut in Irupana, and lettuce and carrot in Mocomoco, from two articles already cited.

See the [curation record](docs/data-audit.md#orchards-and-vegetable-plots).

## [0.131.0] – 2026-12-29

### Added

- Banana, plantain, *achiote*, papaya and mango: food crops that coca farmers of Muñecas, La Paz, grow for home use, from a peer-reviewed article new to the dataset.

See the [curation record](docs/data-audit.md#food-crops-beside-coca-in-muñecas).

## [0.130.0] – 2026-12-29

### Added

- *Zapallo*, *locoto*, *walusa*, wheat and prickly pear: their place in the farming of Coroico and Mocomoco, La Paz, from an article already cited.

See the [curation record](docs/data-audit.md#crops-of-coroico-and-mocomoco).

## [0.129.0] – 2026-12-29

### Added

- *Arracacha* and *yacón*: how farmers of Coroico and Mocomoco tried to sell them, from a peer-reviewed article new to the dataset.
- Oca, pea and broad bean: where they are grown in La Paz, from two articles already cited.

See the [curation record](docs/data-audit.md#native-roots-and-their-buyers).

## [0.128.0] – 2026-12-29

### Added

- Potato, barley, broad bean, *isaño* and *papalisa*: how they are rotated at Araca, La Paz, from a peer-reviewed article new to the dataset.

See the [curation record](docs/data-audit.md#crop-rotation-at-araca).

## [0.127.0] – 2026-12-29

### Added

- Garlic, plantain, Brazil nut and pineapple: how the Chácobo people of Beni use them, from an article already cited.
- *Cumbaro* chilli: its samples in a Bolivian national collection, from an article already cited.

See the [curation record](docs/data-audit.md#four-plants-of-the-chácobo-and-the-cumbaro-chilli).

## [0.126.0] – 2026-12-29

### Added

- Zapallo, grapefruit, cabbage and lemon: food plants of the Chiquitano people of Lomerío, Santa Cruz, from an article already cited.
- Wheat: a traditional remedy in Huacareta, Chuquisaca, from an article already cited.

See the [curation record](docs/data-audit.md#three-plant-lists-compared-again).

## [0.125.0] – 2026-12-29

### Added

- Cucumber, watermelon, *lacayote*, *achojcha* and turmeric: new statements and places from a peer-reviewed survey of six farming communities in the Serranía del Iñao, Chuquisaca, already cited for other crops.

See the [curation record](docs/data-audit.md#five-crops-of-the-serranía-del-iñao).

## [0.124.0] – 2026-12-29

### Added

- Asaí: a peer-reviewed article on the fruit and palm heart from Ixiamas, La Paz, and its place on the map.
- Carrot and onion: a peer-reviewed article on farm plots near the Vinto smelter, Oruro, that found lead and arsenic in the plants.
- Achiote and orange: new statements and places from two articles already cited.

See the [curation record](docs/data-audit.md#asaí-carrot-onion-achiote-and-orange).

## [0.123.0] – 2026-12-29

### Added

- Lentil: a peer-reviewed article that shows it in the diet of the Chapare, Cochabamba. It is the first article for this crop.
- Walusa, linseed, pea and sweet potato: new statements and places from the same article.

See the [curation record](docs/data-audit.md#lentil-and-four-other-foods-of-the-chapare).

## [0.122.0] – 2026-12-29

### Added

- Potato, peach, peanut, avocado and tomato: new statements and places from two peer-reviewed articles already cited, on Vallegrande and Lomerío, Santa Cruz.

See the [curation record](docs/data-audit.md#potato-peach-peanut-avocado-and-tomato).

## [0.121.0] – 2026-12-29

### Added

- Huito and asaí: food uses among the Tsimane’ people, from a peer-reviewed article new to the dataset.
- Grapefruit, mango and oats: new statements from two peer-reviewed articles already cited, opened again.

See the [curation record](docs/data-audit.md#huito-asaí-grapefruit-mango-and-oats).

## [0.120.0] – 2026-12-29

### Added

- Camu-camu and tumbo: evidence from two peer-reviewed articles new to the dataset.
- Papaya, cassava and rice: grown in Masicurí, Santa Cruz, from a peer-reviewed article already cited.

See the [curation record](docs/data-audit.md#camu-camu-tumbo-papaya-cassava-and-rice).

## [0.119.0] – 2026-12-29

### Added

- Lima bean: evidence from a peer-reviewed genetic study with a cultivated sample from Bolivia.
- Avocado, guava and orange: harvest months in Porongo and La Guardia, Santa Cruz, from a peer-reviewed article already cited.

See the [curation record](docs/data-audit.md#lima-bean-avocado-guava-and-orange).

## [0.118.0] – 2026-12-29

### Added

- Caigua, spinach, parsley, broccoli and tomato: evidence from two peer-reviewed articles, on farmers who sell at markets in Cochabamba and on the genetic diversity of Bolivian tomatoes.

See the [curation record](docs/data-audit.md#caigua-spinach-parsley-broccoli-and-tomato).

## [0.117.0] – 2026-12-29

### Added

- Oca, ulluco, tarwi, chuño and plantain: evidence from two peer-reviewed articles, on native crops in Colomi, Cochabamba, and on plantain in Pando.

### Fixed

- Version 0.116.0 was dated 28 December 2026; it was made on 29 December. See the [curation record](docs/data-audit.md#oca-ulluco-tarwi-chuño-and-plantain).

## [0.116.0] – 2026-12-29

### Added

- Pigeon pea, mandarin, papaya, mango and common bean: new statements from a peer-reviewed article already cited, on Lomerío, Santa Cruz.

### Fixed

- The journal *T'inkazos* was spelt in two ways in the references. See the [curation record](docs/data-audit.md#check-of-article-references-and-five-crops-of-lomerío).

## [0.115.0] – 2026-12-28

### Added

- Potato, soursop, cherimoya, apple and prickly pear: evidence from three peer-reviewed articles on Bolivia.

### Fixed

- The map had two places for the municipality of Tiahuanacu, one of them added in 0.112.0. They are now one.
- Three articles already cited (Conde-Blanco et al. 2018, Maiza et al. 2015 and Gonzáles et al. 2011) are now cited by their registered DOI instead of a web address. See the [curation record](docs/data-audit.md#potato-soursop-cherimoya-apple-and-prickly-pear).

## [0.114.0] – 2026-12-28

### Added

- Guava, orange, prickly pear, sweet potato and bell pepper: new statements from two peer-reviewed articles already cited, on Vallegrande and Lomerío, Santa Cruz. See the [curation record](docs/data-audit.md#guava-orange-prickly-pear-sweet-potato-and-bell-pepper).

## [0.113.0] – 2026-12-28

### Added

- Carrot, onion, broad bean, fig and peach: evidence from two peer-reviewed articles, on vegetable growers in Oruro and on an agroforestry plot in Cochabamba. See the [curation record](docs/data-audit.md#carrot-onion-broad-bean-fig-and-peach).

## [0.112.0] – 2026-12-28

### Added

- Kiwicha, quinoa, cañahua, tarwi and chuño: evidence from two peer-reviewed articles on Bolivia, and five new places on the map. See the [curation record](docs/data-audit.md#kiwicha-quinoa-cañahua-tarwi-and-chuño).

## [0.111.0] – 2026-12-28

### Added

- Pineapple, apple, celery, lemon and soursop: new statements from two peer-reviewed articles already cited, on Vallegrande and Lomerío, Santa Cruz. See the [curation record](docs/data-audit.md#pineapple-apple-celery-lemon-and-soursop).

## [0.110.0] – 2026-12-28

### Added

- Huacatay, cherimoya, zapallo, arracacha and peanut: evidence from one peer-reviewed article new to the dataset, on huacatay in Bolivia, and from an article on the Yungas of La Paz that was already cited for pigeon pea. See the [curation record](docs/data-audit.md#huacatay-cherimoya-zapallo-arracacha-and-peanut).

## [0.109.0] – 2026-12-28

### Added

- Asaí, majo, coffee, rice and avocado: evidence from four peer-reviewed articles new to the dataset, on the Yungas, the Alto Beni and the Amazonian north of La Paz. See the [curation record](docs/data-audit.md#asaí-majo-coffee-rice-and-avocado).

## [0.108.0] – 2026-12-28

### Added

- Potato, cañahua, cacao, mandarin and lettuce: evidence from five peer-reviewed articles new to the dataset, on the Altiplano, the Yungas and the Amazonian north of La Paz. See the [curation record](docs/data-audit.md#potato-cañahua-cacao-mandarin-and-lettuce).

## [0.107.0] – 2026-12-28

### Added

- Quinoa, tarwi, banana, beetroot and oats: evidence from five peer-reviewed articles new to the dataset, on the Altiplano and the Alto Beni of Bolivia. See the [curation record](docs/data-audit.md#quinoa-tarwi-banana-beetroot-and-oats).

## [0.106.0] – 2026-12-28

### Added

- Carrot, broad bean, wheat, onion and tomato: evidence from five peer-reviewed articles new to the dataset, on the highlands of La Paz and the valleys of Santa Cruz. See the [curation record](docs/data-audit.md#carrot-broad-bean-wheat-onion-and-tomato).

## [0.105.0] – 2026-12-28

### Added

- Isaño, oca, purple corn and grape: evidence from four peer-reviewed articles new to the dataset, on communities of La Paz, the valleys of Santa Cruz and the Central Valley of Tarija. See the [curation record](docs/data-audit.md#isaño-oca-purple-corn-and-grape).

## [0.104.0] – 2026-12-28

### Added

- Lettuce, coffee and orange: evidence from three peer-reviewed articles new to the dataset, on El Alto, the province of Ichilo (Santa Cruz) and Alto Beni. See the [curation record](docs/data-audit.md#lettuce-coffee-and-orange).

## [0.103.0] – 2026-12-28

### Added

- Broccoli, chard, soybean and common bean: evidence from four peer-reviewed articles new to the dataset, on El Alto, the city of La Paz, Pailón (Santa Cruz) and Alto Beni. See the [curation record](docs/data-audit.md#broccoli-chard-soybean-and-common-bean).

## [0.102.0] – 2026-12-28

### Added

- Spinach and Brazil nut: evidence from three peer-reviewed articles new to the dataset, on Chicani, La Paz, and the Bolivian Amazon.
- Lettuce, carrot and onion: further evidence from an article on a field trial in the Altiplano, already cited for other vegetables. See the [curation record](docs/data-audit.md#spinach-brazil-nut-lettuce-carrot-and-onion).

## [0.101.0] – 2026-12-28

### Added

- Locoto, avocado, papaya, paico and chia: further evidence from the same article on the Apa-Apa mountains of Sud Yungas, La Paz. See the [curation record](docs/data-audit.md#locoto-avocado-papaya-paico-and-chia).

## [0.100.0] – 2026-12-28

### Added

- Walusa, arracacha, yacón, lúcuma and mango: further evidence from a peer-reviewed article already cited for other crops, on the Apa-Apa mountains of Sud Yungas, La Paz. See the [curation record](docs/data-audit.md#walusa-arracacha-yacón-lúcuma-and-mango).

## [0.99.0] – 2026-12-28

### Added

- Paico, peppermint, spearmint, fig and basil: further evidence of use from two peer-reviewed articles already cited for other crops, on market traders in La Paz and El Alto and on the Chiquitano people of Lomerío. See the [curation record](docs/data-audit.md#paico-peppermint-spearmint-fig-and-basil).

## [0.98.0] – 2026-12-28

### Added

- Onion, peach, broad bean, mango and grapefruit: further evidence from two peer-reviewed articles already cited for other crops, on Sipe Sipe, Cochabamba, and Vallegrande, Santa Cruz. See the [curation record](docs/data-audit.md#onion-peach-broad-bean-mango-and-grapefruit).

## [0.97.0] – 2026-12-28

### Added

- Pigeon pea, rice and tree tomato: further evidence from two peer-reviewed articles, on Tsimane’ communities near San Borja, Beni, and on the genetics of tree tomato. See the [curation record](docs/data-audit.md#pigeon-pea-rice-and-tree-tomato).

## [0.96.0] – 2026-12-28

### Added

- Common bean, lacayote, zapallo, cabbage and bell pepper: further evidence from a peer-reviewed article on Vallegrande, Santa Cruz, already cited for other crops.

### Fixed

- One reference links to the journal instead of a DOI that is not registered. The other references checked against an index were compared again and need no correction. Two journals that appeared under two names now have one: *Apthapi* and *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*. See the [curation record](docs/data-audit.md#journal-references-and-five-vallegrande-crops).

## [0.95.0] – 2026-12-28

### Fixed

- References: the page range of the purple maize review is corrected to 116–132, 15 issue numbers are added, and four references are now marked as checked against the journal, because their Crossref records are incomplete. See the [curation record](docs/data-audit.md#comparison-of-references-with-crossref).

## [0.94.0] – 2026-12-28

### Added

- Lettuce, radish, guava, prickly pear (tuna) and lemon: further evidence from two peer-reviewed articles on Tiraque and the Cochabamba valley. See the [curation record](docs/data-audit.md#lettuce-radish-guava-prickly-pear-and-lemon).

## [0.93.0] – 2026-12-28

### Added

- Carambola, papaya, coconut, onion and carrot: further evidence from two peer-reviewed articles on agroforestry plots in Alto Beni, La Paz, and Caracollo, Oruro. See the [curation record](docs/data-audit.md#carambola-papaya-coconut-onion-and-carrot).

## [0.92.0] – 2026-12-28

### Added

- Potato, oca, ulluco (papalisa), oats and coffee: further evidence from two peer-reviewed articles on Tapacarí, Cochabamba, and Alto Beni, La Paz. See the [curation record](docs/data-audit.md#potato-oca-ulluco-oats-and-coffee).

## [0.91.0] – 2026-12-27

### Added

- Sweet potato, peanut, fig, locoto and grape: further evidence from a peer-reviewed article on Vallegrande, Santa Cruz, already cited for other crops. See the [curation record](docs/data-audit.md#sweet-potato-peanut-fig-locoto-and-grape).

## [0.90.0] – 2026-12-27

### Added

- Peach, apple, apricot, beetroot and radish: further evidence from a peer-reviewed article on family orchards in Vinto, Cochabamba, which joins the map. The note on organic cacao now names the origin of its figure. See the [curation record](docs/data-audit.md#peach-apple-apricot-beetroot-and-radish).

## [0.89.0] – 2026-12-27

### Added

- Cacao, pigeon pea, peach palm, rice and pineapple: further evidence from two peer-reviewed articles on cacao farming in Alto Beni. See the [curation record](docs/data-audit.md#cacao-pigeon-pea-peach-palm-rice-and-pineapple).

## [0.88.0] – 2026-12-27

### Added

- Cumin, barley, broad bean, pea and purple corn: food uses in Aymara communities of La Paz, from a peer-reviewed article already cited and its supplement. See the [curation record](docs/data-audit.md#cumin-barley-broad-bean-pea-and-purple-corn).

## [0.87.0] – 2026-12-27

### Added

- Rosemary, artichoke, celery, parsley and ginger: further evidence from two peer-reviewed articles on plants used in La Paz, El Alto and Cochabamba. See the [curation record](docs/data-audit.md#rosemary-artichoke-celery-parsley-and-ginger).

## [0.86.0] – 2026-12-27

### Added

- Aguaje, cowpea, oregano, garlic and achira: further evidence from three peer-reviewed articles already cited for other crops. See the [curation record](docs/data-audit.md#aguaje-cowpea-oregano-garlic-and-achira).

## [0.85.0] – 2026-12-27

### Added

- Tamarind, soursop, annatto (achiote), cañahua and yacón: further evidence from three peer-reviewed articles. See the [curation record](docs/data-audit.md#tamarind-soursop-achiote-cañahua-and-yacón).

## [0.84.0] – 2026-12-27

### Added

- Asaí, majo, broad bean, guava and huito: further evidence from three peer-reviewed articles, two of them new. Poopó joins the map. See the [curation record](docs/data-audit.md#asaí-majo-broad-bean-guava-and-huito).

## [0.83.0] – 2026-12-27

### Added

- Annatto (achiote), avocado, pacay, lemon and apricot: further evidence from three peer-reviewed articles. Caranavi, Muchanes and Tarata join the map. See the [curation record](docs/data-audit.md#achiote-avocado-pacay-lemon-and-apricot).

## [0.82.0] – 2026-12-27

### Added

- Andean elderberry, cherimoya, huito, watermelon and mandarin: further evidence from peer-reviewed articles. Independencia joins the map. See the [curation record](docs/data-audit.md#elderberry-cherimoya-huito-watermelon-and-mandarin).

## [0.81.0] – 2026-12-27

### Added

- Achojcha, loche squash, passion fruit, Andean elderberry and achira: evidence from the Vallegrande plant-use study, already cited for other crops. See the [curation record](docs/data-audit.md#five-crops-from-the-vallegrande-study).

## [0.80.0] – 2026-12-27

### Added

- Chuño, tumbo, watermelon, huito and loche squash: further articles on these crops in Bolivia. Sipe Sipe joins the map. See the [curation record](docs/data-audit.md#chuño-tumbo-watermelon-huito-and-loche-squash).

## [0.79.0] – 2026-12-27

### Added

- Lúcuma, bell pepper, strawberry, basil and mint: articles that show them grown in La Paz. See the [curation record](docs/data-audit.md#lúcuma-bell-pepper-strawberry-basil-and-mint).

## [0.78.0] – 2026-12-27

### Added

- Pineapple, soursop, coconut and cassava: articles that show them grown in the Yungas and Alto Beni. See the [curation record](docs/data-audit.md#pineapple-soursop-coconut-and-cassava).

## [0.77.0] – 2026-12-27

### Added

- Ginger, tembé, orange, chia and linseed: further articles on these crops in Bolivia. See the [curation record](docs/data-audit.md#ginger-tembé-orange-chia-and-linseed).

## [0.76.0] – 2026-12-27

### Added

- Isaño, oca, papalisa, barley and spinach: articles that show them grown in Bolivia. See the [curation record](docs/data-audit.md#isaño-oca-papalisa-barley-and-spinach).

## [0.75.0] – 2026-12-27

### Added

- Prickly pear, lemon, cherimoya and grapefruit: articles that show them grown in Bolivia. See the [curation record](docs/data-audit.md#prickly-pear-lemon-cherimoya-and-grapefruit).

## [0.74.0] – 2026-12-27

### Added

- Isaño, arracacha and yacón: a comparison of samples from farmers' fields in Bolivia and Peru.
- Brazil nut and cacao: articles on the Bolivian Amazon. See the [curation record](docs/data-audit.md#andean-roots-brazil-nut-and-wild-cacao).

## [0.73.0] – 2026-12-27

### Added

- Locoto and ají amarillo: articles on the origin and diversity of these peppers in Bolivia.
- Cabbage and parsley: grown in Hampaturi, next to the city of La Paz. See the [curation record](docs/data-audit.md#peppers-cabbage-and-parsley).

## [0.72.0] – 2026-12-27

### Added

- Banana, plantain and papaya: articles on growers and trials in Alto Beni.
- Grape: an article on the vineyards of the Central Valley of Tarija.
- Broccoli: a trial at Patacamaya. See the [curation record](docs/data-audit.md#alto-beni-fruits-grape-and-broccoli).

## [0.71.0] – 2026-12-27

### Added

- Potato, beetroot, radish, turnip and chard: articles on trials in the Bolivian Altiplano. See the [curation record](docs/data-audit.md#altiplano-potatoes-and-vegetables).

## [0.70.0] – 2026-12-27

### Added

- Avocado, guava, walusa and coffee: an article that describes the crops of Coroico, in the Yungas of La Paz.
- Pea: a trial of fourteen lines around Challapata, Oruro. See the [curation record](docs/data-audit.md#coroico-crops-and-pea).

## [0.69.0] – 2026-12-27

### Added

- Cassava, sweet potato, peanut and taro: an article on the ancestral crops of the Tacana people, north of La Paz.
- Tomato: a trial of six varieties in El Alto. See the [curation record](docs/data-audit.md#tacana-crops-and-tomato).

## [0.68.0] – 2026-12-27

### Added

- Achachairú: the first journal article that shows it grown in Bolivia, from fruit growers in Porongo and La Guardia, Santa Cruz. The same article covers mango, loquat and mandarin.
- Ñuña: a genetic study that used a popping bean from Bolivia. See the [curation record](docs/data-audit.md#achachairu-nuna-and-three-fruits).

## [0.67.0] – 2026-12-26

### Added

- Cape gooseberry: its first journal article, a plant list of the dry valleys of Bolivia, and its first place on the map. Five crops now cite no article, and 130 crops are mapped.
- Onion, oats, carrot and lettuce: Bolivian field and greenhouse studies. See the [curation record](docs/data-audit.md#cape-gooseberry-and-four-field-crops).

## [0.66.0] – 2026-12-26

### Added

- Sesame: its first journal article, a 2025 study of Bolivian oilseeds. Six crops now cite none.
- Rice and wheat: articles from San Buenaventura and Charazani, La Paz, both now on the map. See the [curation record](docs/data-audit.md#sesame-rice-and-wheat).

## [0.65.0] – 2026-12-26

### Added

- Apple and peach: a flowering study of trees at La Tamborada, Cochabamba, which is now on the map. Peach previously had an article only for medicinal use.
- Asaí and majo: harvest of the fruit for pulp in Pando.
- Fig and pacay: reported crops of an estate at Luribay, La Paz, in 1952. See the [curation record](docs/data-audit.md#valley-fruits-and-amazonian-palms).

## [0.64.0] – 2026-12-26

### Added

- Pigeon pea (*Cajanus cajan*) and Java plum (*Syzygium cumini*), two introduced crops, with values from USDA SR Legacy, a photograph and a peer-reviewed source from Bolivia. The dataset now covers 142 crops, 129 of them on the map.
- White mulberry, sorghum and lemongrass were checked and not added. See the [curation record](docs/data-audit.md#pigeon-pea-and-java-plum).

## [0.63.0] – 2026-12-26

### Added

- Field trials from Bolivia for soybean (Sapecho, Alto Beni) and for cucumber, aubergine and courgette (under cover at Patacamaya).
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#field-trials-for-soybean-cucumber-aubergine-and-courgette).

## [0.62.0] – 2026-12-26

### Added

- A first journal article for rye (Sacaca, Potosí), quince (Loma Larga, Vallegrande) and pear (valleys of Tarija). Seven crops still cite no article.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#first-articles-for-rye-quince-and-pear).

## [0.61.0] – 2026-12-26

### Added

- Peer-reviewed Bolivian articles for maca (plantations in La Paz, Potosí, Oruro and Cochabamba) and asaí (wild palms at Riberalta, Beni), both also on the map.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#bolivian-articles-for-maca-and-asaí).

## [0.60.0] – 2026-12-26

### Added

- Peer-reviewed Bolivian field studies for wheat (Patacamaya), tarwi (Puerto Mayor Carabuco) and kiwicha (Alcalá, Chuquisaca), and the Serranía del Iñao survey for cherimoya.
- The article already cited for Brazil nut now also supports its place on the map.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#bolivian-field-studies-for-wheat-tarwi-kiwicha-cherimoya-and-brazil-nut).

## [0.59.0] – 2026-12-26

### Added

- A first Bolivian source for sacha inchi (Manzaneda Delgado, 2016), which is now on the map (127 crops), and a peer-reviewed one for strawberry (Mamani-Sánchez and Murillo-García, 2020), until now shown there only from official statistics.
- Peer-reviewed evidence from the Serranía del Iñao for quinoa, prickly pear and tomato (Churqui Fuentes et al., 2014).
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#bolivian-articles-for-sacha-inchi-strawberry-quinoa-prickly-pear-and-tomato).

## [0.58.0] – 2026-12-26

### Added

- A peer-reviewed Bolivian source (Becerra Cardona, 2021) that lists thyme, huacatay, celery, zapallo and tumbo as cultivated near the city of La Paz, with places on the map. It names thyme by genus only.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#an-article-for-thyme-huacatay-celery-zapallo-and-tumbo).

## [0.57.0] – 2026-12-26

### Added

- A first note and source for Andean blackberry (Espinel Ortiz et al., 2024). The article knows of no collection of this species from Bolivia, and the card now says so.

### Changed

- The statements that cite nine more articles were compared again, including all 37 that cite Churqui Fuentes et al. (2014). None needed a correction. No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#andean-blackberry-and-nine-articles).

## [0.56.0] – 2026-12-26

### Added

- A peer-reviewed Bolivian source for sweet granadilla (Beck et al., 2024), with a place on the map.

### Changed

- The rocket note said that the crop is little known in Bolivia. The article says this of its nutritional value, and the note now does too.
- The other statements that cite six Bolivian articles were compared again. None needed a correction. No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#sweet-granadilla-and-six-bolivian-articles).

## [0.55.1] – 2026-12-26

### Changed

- Twenty-three more cited articles were looked up again and compared with their statements. None needed a correction. The purple corn note now gives its page.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#second-recheck-of-article-citations).

## [0.55.0] – 2026-12-26

### Added

- A peer-reviewed Bolivian source for lima bean (Blair et al., 2012) and soursop (Benquique Claure, 2018), and one on the origin of the common bean (Avila et al., 2012).
- The statements that cite Cocarico et al. (2026) and Moreno-Quiroga et al. (2023) were compared again with the full text. None needed a correction.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#articles-for-lima-bean-soursop-and-common-bean).

## [0.54.0] – 2026-12-26

### Added

- A peer-reviewed source for ñuña (Pearson et al., 2012; Pietrysiak et al., 2020), linseed (Gutierrez Durán et al., 2019), lime and broccoli (Churqui Fuentes et al., 2014) and coriander (Keleman Saxena et al., 2023).
- The statements that cite Keleman Saxena et al. (2023) were compared again with the full text. None needed a correction.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#articles-for-ñuña-lime-broccoli-linseed-and-coriander).

## [0.53.0] – 2026-12-26

### Added

- A peer-reviewed Bolivian source for chia (Manzaneda Delgado, 2015), anise (Quiroga et al., 2012), coconut (Paniagua-Zambrana et al., 2017), and apple and apricot (Churqui Fuentes et al., 2014), with their places on the map.
- Every statement that cites Quiroga et al. (2012) or the Chácobo study of Paniagua-Zambrana et al. (2017) was compared again with the full text. None needed a correction.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#articles-for-chia-anise-coconut-apple-and-apricot).

## [0.52.0] – 2026-12-26

### Added

- Peer-reviewed Bolivian sources for barley (Terán Céspedes, 2022), broad bean (Condori et al., 2016) and orange (Ticona Quispe and Zanga Pérez, 2025), with two new places on the map: Pucarani and Toralapa.
- Churqui Fuentes et al. (2014) now also supports broad bean, orange, chickpea and grapefruit.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#articles-for-barley-broad-bean-orange-chickpea-and-grapefruit).

## [0.51.0] – 2026-12-26

### Added

- A peer-reviewed Bolivian source for papalisa (Choque Choque and Arragan Tancara, 2022), with its place at Choquenaira, La Paz.
- The same for guava, soybean, pineapple and passion fruit (Churqui Fuentes et al., 2014), in the Serranía del Iñao.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#an-article-for-papalisa-guava-soybean-pineapple-and-passion-fruit).

## [0.50.0] – 2026-12-26

### Added

- One article whose abstract was read for each of five crops: quinoa, kiwicha, cañihua, purple corn and mashua. Some of the older articles behind them cannot be opened.
- New notes: squalene in kiwicha seed, fatty acids and flavonoids in Bolivian cañihua cultivars, and the main glucosinolate of mashua and its stability in cooking.

### Changed

- Purple corn: the note on health effects now says only what the abstract of the review says.
- The methodology states how the oldest statements were checked.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#recheck-of-the-oldest-article-citations).

## [0.49.0] – 2026-12-25

### Changed

- Camu-camu's vitamin C statement now cites an article whose abstract was read. No unchecked statement remains.
- Maca's statement on clinical evidence cited a review that can no longer be opened. It now cites a systematic review read in full, and covers only sexual function, as the review does.

### Added

- A peer-reviewed Bolivian source for common bean, avocado and papaya (Churqui Fuentes et al., 2014), with their place in the Serranía del Iñao.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#academic-sources-for-camu-camu-maca-and-three-valley-crops).

## [0.48.0] – 2026-12-25

### Changed

- Academic sources checked for tarwi, maca and oca. Their five unchecked statements now rest on six articles that were read, in full or as an abstract, and claims that the articles do not support were removed. One unchecked statement remains, for camu-camu.

### Added

- A peer-reviewed Bolivian source each for oca (Castañeta et al., 2022), potato and peanut (Churqui Fuentes et al., 2014), with their places on the map. Apuvillque in Omasuyos is new.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#academic-sources-for-five-crops).

## [0.47.0] – 2026-12-25

### Changed

- Each crop card now has its own expandable list, *Sources*, with the full references that the crop cites. The single reference list at the foot of the page is gone. A citation in the text opens the list and leads to its reference.
- The methods section and the map panel have the same kind of list.
- No data changed.

## [0.46.0] – 2026-12-25

### Added

- Official figures for the area grown in Bolivia of quince, *isaño* (mashua), yacón, achira and tarwi. It is the first note for quince.
- No crop was added and no nutrient value changed. See the [curation record](docs/data-audit.md#official-figures-for-five-crops).

## [0.45.0] – 2026-12-25

### Added

- One introduced crop with 15 values from USDA SR Legacy: rye. Official statistics show it grown in Potosí, Tarija and La Paz. The dataset covers 140 crops and 1,991 values.
- Coffee and rye in the area statistics by department on the map (58 crops). The source of these statistics now belongs to the main dataset, so that crop cards can cite it too.
- First notes, and a place in the Serranía del Iñao, for cauliflower, pea, fig and grape.
- The map places 125 crops. See the [curation record](docs/data-audit.md#curation-of-rye-and-evidence-for-five-crops).

## [0.44.0] – 2026-12-25

### Added

- Bolivian evidence for yacón, achira, arracacha, beetroot and cabbage. Yacón and achira, both native, appear on the map for the first time; Mocomoco and Irupana are new places.
- *Aricoma* as a Bolivian name for yacón; the search finds it.
- No crop was added and no nutrient value changed. The map places 124 crops. See the [curation record](docs/data-audit.md#evidence-for-yacon-achira-arracacha-beetroot-and-cabbage).

## [0.43.0] – 2026-12-25

### Added

- Coffee (*Coffea arabica*, introduced), with 12 values for the unroasted bean from the Peruvian tables. It is a proxy record, because the table does not name the species. The dataset covers 139 crops and 1,976 values.
- Bolivian evidence, with a named place in Chuquisaca, for *locoto*, sweet potato, garlic, radish and lettuce. None of the five had a note, and apart from sweet potato in Amazonia the map knew them only by department.
- The map places 122 crops. See the [curation record](docs/data-audit.md#curation-of-coffee-and-evidence-for-five-crops).

## [0.42.0] – 2026-12-25

### Added

- Two crops with 30 values from USDA SR Legacy: *cumbaro* chilli (*Capsicum frutescens*, native) and artichoke (introduced). The dataset covers 138 crops and 1,964 values.
- A place in Bolivia for aubergine, melon and pomegranate, which had only a country record.
- The map places 121 crops and lists seven more that are recorded only for Bolivia as a whole. See the [curation record](docs/data-audit.md#curation-of-cumbaro-chilli-and-artichoke).

## [0.41.0] – 2026-12-25

### Added

- Five introduced crops with 75 values from USDA SR Legacy: turnip, spearmint, loquat, cumin and rosemary. Two Bolivian studies that name the species show them cultivated in the Serranía del Iñao (Chuquisaca) or Sud Yungas (La Paz). The dataset covers 136 crops and 1,934 values.
- A Yungas source for turmeric.
- The map places 116 crops. See the [curation record](docs/data-audit.md#curation-of-turnip-spearmint-loquat-cumin-and-rosemary).

## [0.40.0] – 2026-12-25

### Added

- A Bolivian source for three crops that had none: purple maize (inter-Andean valleys and Chaco), taro (Sud Yungas) and huacatay (Mecapaca, La Paz, as an edible weed). Seven crops still have none.
- Census evidence for pear and ginger.
- The map places 111 crops. No crop was added and no composition value changed. See the [curation record](docs/data-audit.md#evidence-for-purple-maize-taro-huacatay-pear-and-ginger).

### Changed

- The Spanish name of taro is now *papa japonesa*, the name recorded in the Yungas. *Pituca*, the Peruvian name, still finds it, and *kulli* now finds purple maize.

## [0.39.0] – 2026-12-25

### Added

- Three introduced crops with 45 values: aubergine, lentil and coriander. Earlier runs held them back for lack of a source showing them grown in Bolivia; the 2013 agricultural census lists all three. The dataset covers 131 crops and 1,859 values.
- Census evidence for five existing crops: camu-camu, *ñuña*, lima bean, soursop and chickpea.
- The map places 108 crops and lists ten more that are recorded only for Bolivia as a whole. See the [curation record](docs/data-audit.md#aubergine-lentil-coriander-and-census-evidence).

## [0.38.0] – 2026-12-25

### Added

- Composition values for asaí (ten values, all `verified`), from Yuyama et al. (2011). They describe the juice, extracted with 40 % water added, and are the mean of the ten *Euterpe precatoria* sites. The mean printed in the article was not used, because it includes a site with another species. All 128 crops now have values. See the [curation record](docs/data-audit.md#asaí-values-from-the-original-study).

## [0.37.0] – 2026-12-25

### Added

- A Bolivian source for the eight crops that still had none after version 0.36.0: cape gooseberry, sweet granadilla, pomegranate, melon, courgette, leek, kale and rocket.
- Cultivated area in the 2013 agricultural census for ten crops, including *achojcha*, banana passionfruit, bell pepper, broccoli, Swiss chard and spinach. Bell pepper, Swiss chard and spinach are now also shown by department.
- The map page places 107 crops and lists five more that are recorded only for Bolivia as a whole. No crop was added and no composition value changed. See the [curation record](docs/data-audit.md#census-and-trial-evidence-for-fourteen-crops).

## [0.36.0] – 2026-12-25

### Added

- Composition values for achachairú (seven values), from a master's thesis (Pimentel, 2012) as quoted by Virgolin et al. (2017). They are marked `corroborated`, not `verified`, because the thesis could not be opened. 127 crops now have values.
- A Bolivian source for *achojcha*, tree tomato, banana passionfruit, bell pepper, *pacay*, fig-leaf gourd and broccoli. The map places 103 crops.

### Changed

- Eight crops are now shown under the name used in Bolivia: *achojcha* (was caigua), *locoto* (rocoto), *isaño* (mashua), *cañahua* (cañihua), *papalisa* (ulluco), *racacha* (arracacha), *walusa* (yautia, in English) and *betarraga* (remolacha, in Spanish). The earlier names still work in the search, and the crop identifiers are unchanged.

See the [curation record](docs/data-audit.md#achachairú-values-bolivian-names-and-new-evidence).

## [0.35.1] – 2026-12-25

### Changed

- Swiss chard, spinach and watermelon regained a Bolivian source, this time from peer-reviewed articles. Swiss chard is now on the map, which places 97 crops. No crop was added and no value changed. See the [curation record](docs/data-audit.md#peer-reviewed-evidence-for-chard-spinach-and-watermelon).

## [0.35.0] – 2026-12-25

### Added

- A map of Bolivia (`map.html`), opened from the explorer in a new tab, in English and Spanish. It places 96 crops at the locations named by cited sources and shades departments by their share of the cultivated area in 2024–2025 for 56 crops (Instituto Nacional de Estadística, preliminary figures).

### Removed

- Fifteen news pages of Fundación AGRECOL Andes and the 38 notes that relied on them, because they carry no composition data. No crop was removed and no value changed. See the [curation record](docs/data-audit.md#removal-of-news-pages-and-the-map-of-bolivia).

## [0.34.8] – 2026-12-25

### Changed

- Rice, ulluco, oats, quinoa and carrot gained another Bolivian source; the one for rice is from the Yungas. No crop was added and no value changed. See the [curation record](docs/data-audit.md#totora-evidence-for-four-crops).

### Fixed

- The release date shown in the page footer, which had stayed at 24 December 2026.

## [0.34.7] – 2026-12-25

### Changed

- Cassava, walusa, mango and onion gained a second Bolivian source.
- The asaí note was checked against the full text of its source and rewritten to say how the fruit is used. No crop was added and no value changed. See the [curation record](docs/data-audit.md#lowland-evidence-for-four-crops-and-the-asaí-note).

## [0.34.6] – 2026-12-25

### Added

- A food-safety note on cushuro: it can carry liver fluke larvae, and sun-drying may not remove the risk.

### Changed

- Cushuro, paico and loche squash gained a Bolivian source, and wheat a second one. No crop was added and no value changed. See the [curation record](docs/data-audit.md#sources-for-cushuro-paico-loche-squash-and-wheat).

## [0.34.5] – 2026-12-25

### Changed

- Purple maize, kiwicha, strawberry, mandarin and Andean elderberry gained a Bolivian source. No crop was added and no value changed. See the [curation record](docs/data-audit.md#sources-for-purple-maize-kiwicha-strawberry-mandarin-and-elderberry).

## [0.34.4] – 2026-12-25

### Changed

- Yacón, achira, prickly pear, fig-leaf gourd (*lacayote*) and garlic gained a Bolivian source. No crop was added and no value changed. See the [curation record](docs/data-audit.md#sources-for-yacon-achira-prickly-pear-lacayote-and-garlic).

## [0.34.3] – 2026-12-25

### Changed

- Mashua, arracacha, quinoa, chuño and ají amarillo gained a Bolivian source. No crop was added and no value changed. See the [curation record](docs/data-audit.md#altiplano-sources-for-five-native-crops).

## [0.34.2] – 2026-12-25

### Changed

- Peanut, passion fruit, common bean, tree tomato and cape gooseberry gained a Bolivian source. No crop was added and no value changed. See the [curation record](docs/data-audit.md#sources-for-five-more-native-crops).

## [0.34.1] – 2026-12-25

### Changed

- Potato, rocoto, maca, banana passionfruit and lúcuma gained a Bolivian source. No crop was added and no value changed. See the [curation record](docs/data-audit.md#sources-for-five-native-crops).

## [0.34.0] – 2026-12-25

### Added

- Courgette (*Cucurbita pepo*) from USDA SR Legacy (FDC ID 169291), with 15 verified values, a photograph, a Bolivian source and Spanish translations. It is an introduced crop, included under the scope decision of version 0.14.0. See the [curation record](docs/data-audit.md#curation-of-courgette).
- A Bolivian source on five native Amazonian foods: majo, peach palm, caimito, genipap and cashew apple.

## [0.33.0] – 2026-12-25

### Added

- Oregano (*Origanum vulgare*, dried leaves) from USDA SR Legacy (FDC ID 171328), with 15 verified values, a photograph, two Bolivian sources and Spanish translations. It is an introduced crop, included under the scope decision of version 0.14.0. See the [curation record](docs/data-audit.md#curation-of-oregano).
- A Bolivian source on five existing records: tarwi, oca, cañihua, broad bean and lettuce.

## [0.32.0] – 2026-12-25

### Added

- Four introduced crops from USDA SR Legacy with 60 values, all verified and included under the scope decision of version 0.14.0: linseed (*Linum usitatissimum*, FDC ID 169414), kale (*Brassica oleracea* var. *sabellica*, 168421), rocket (*Eruca sativa*, 169387) and thyme (*Thymus vulgaris*, 173470). Each has a photograph, a Bolivian source and Spanish translations. See the [curation record](docs/data-audit.md#curation-of-linseed-kale-rocket-and-thyme).
- A Bolivian source on five existing records: sweet granadilla, barley, fig, quince and carrot.

## [0.31.0] – 2026-12-24

### Added

- Four introduced crops with 60 values, all verified and included under the scope decision of version 0.14.0: soybean (*Glycine max*, Peruvian tables T 36), coconut (*Cocos nucifera*, FDC ID 170169), cauliflower (*Brassica oleracea* var. *botrytis*, 169986) and pomegranate (*Punica granatum*, 169134). Each has a photograph, a Bolivian source and Spanish translations. See the [curation record](docs/data-audit.md#curation-of-soybean-coconut-cauliflower-and-pomegranate).
- A Bolivian source on five existing records: cassava, pineapple, walusa, zapallo and pea.

### Fixed

- The audit said that the Peruvian tables have no row for radish. They have one (B 73, 'Rabanitos'). The radish values, from USDA, do not change.

## [0.30.0] – 2026-12-24

### Added

- Three introduced crops of the cabbage family from USDA SR Legacy with 45 values, all verified and included under the scope decision of version 0.14.0: cabbage (*Brassica oleracea* var. *capitata*, FDC ID 169975), broccoli (*B. oleracea* var. *italica*, 170379) and radish (*Raphanus sativus*, 169276). Each has a photograph, a Bolivian source and Spanish translations. See the [curation record](docs/data-audit.md#curation-of-cabbage-broccoli-and-radish).
- `flower` as a value of `edible_part` in the schema, needed for broccoli.

### Changed

- The search test for the family Brassicaceae, with the maintainer's agreement. It expected maca alone; it now expects every crop of the family and nothing else.

## [0.29.0] – 2026-12-24

### Added

- Three introduced crops from USDA SR Legacy with 45 values, all verified and included under the scope decision of version 0.14.0: lime (*Citrus* × *latifolia*, FDC ID 168155), pomelo (*Citrus maxima*, 167754) and peppermint (*Mentha* × *piperita*, 173474). Each has a photograph, a Bolivian source naming the species, and Spanish translations. See the [curation record](docs/data-audit.md#curation-of-lime-pomelo-and-peppermint).
- A Bolivian source on five existing records: caigua, sweet potato, ulluco, avocado and cherimoya.
- A note on cherimoya: a genetic study suggests a Mesoamerican origin.

## [0.28.0] – 2026-12-24

### Added

- Four introduced crops with 60 values, all verified and included under the scope decision of version 0.14.0: melon (*Cucumis melo*, Peruvian tables C 45), and from USDA SR Legacy bell pepper (*Capsicum annuum*, green, FDC ID 170427), leek (*Allium ampeloprasum*, 169246) and anise (*Pimpinella anisum*, seed, 171316). Each has a photograph, a Bolivian source and Spanish translations. See the [curation record](docs/data-audit.md#curation-of-bell-pepper-melon-leek-and-anise).
- A Bolivian source on five existing records: tomato, onion, grape, mango and watermelon.

## [0.27.0] – 2026-12-24

### Added

- Two leaf vegetables from USDA SR Legacy with 30 values, all verified against the FoodData Central records and included under the scope decision of version 0.14.0: Swiss chard (*Beta vulgaris*, FDC ID 169991) and spinach (*Spinacia oleracea*, 168462). Neither is native. Each has a photograph, a Bolivian source and Spanish translations. See the [curation record](docs/data-audit.md#curation-of-swiss-chard-and-spinach).
- A source for cultivation in the Bolivian Yungas on five existing records: carambola, lemon, sweet orange, papaya and guava.

## [0.26.0] – 2026-12-24

### Added

- Two foods from USDA SR Legacy with 29 values, all verified against the FoodData Central records and included under the scope decision of version 0.14.0: chia (*Salvia hispanica*, FDC ID 170554) and sesame (*Sesamum indicum*, whole, 170150). Neither is native. Each has a photograph, a Bolivian source and Spanish translations. See the [curation record](docs/data-audit.md#curation-of-chia-and-sesame).

### Changed

- The test of Spanish crop-group search compares the result with the dataset's oilseed group instead of a fixed list of three crops, at the maintainer's request.

## [0.25.0] – 2026-12-24

### Added

- Five foods from USDA SR Legacy with 75 values, all verified against the FoodData Central records and included under the scope decision of version 0.14.0: grapefruit (*Citrus* × *paradisi*, FDC ID 174673), apple (*Malus domestica*, with skin, 171688), pear (*Pyrus communis*, 169118), apricot (*Prunus armeniaca*, 171697) and beetroot (*Beta vulgaris*, 169145). None is native. See the [curation record](docs/data-audit.md#curation-of-grapefruit-apple-pear-apricot-and-beetroot).
- Photographs from Wikimedia Commons for all five, two references from Fundación AGRECOL Andes that show the crops are grown in Bolivia, and Spanish translations of all new text.

## [0.24.0] – 2026-12-24

### Added

- Five foods from USDA SR Legacy with 74 values, all verified against the FoodData Central records and included under the scope decision of version 0.14.0: banana (*Musa acuminata*, FDC ID 173944), plantain (*Musa* × *paradisiaca*, green, 168215), lemon (*Citrus limon*, 167746), peach (*Prunus persica*, 169928) and wheat (*Triticum aestivum*, hard red winter, 168890). None is native. See the [curation record](docs/data-audit.md#curation-of-banana-plantain-lemon-peach-and-wheat).
- Photographs from Wikimedia Commons for all five, one new reference on bananas in the Chapare, and Spanish translations of all new text.

### Fixed

- Walusa water (73.06 g, was 73.1) and total carbohydrate (23.63 g, was 23.6): the fourth significant figure is restored from the FoodData Central detail record.

## [0.23.0] – 2026-12-24

### Added

- Three foods from the *Tablas peruanas de composición de alimentos* (11th edn, 2023) with 42 values, all verified against the table rows and included under the scope decision of version 0.14.0: rice (*Oryza sativa*, A 3), ginger (*Zingiber officinale*, B 111) and turmeric (*Curcuma longa*, L 3). None is native. See the [curation record](docs/data-audit.md#curation-of-rice-ginger-and-turmeric).
- Photographs from Wikimedia Commons for all three, one new reference on an agroforestry trial in Bolivia, and Spanish translations of all new text.

## [0.22.0] – 2026-12-24

### Added

- Five foods from the *Tablas peruanas de composición de alimentos* (11th edn, 2023) with 74 values, all verified against the table rows and included under the scope decision of version 0.14.0: carambola (*Averrhoa carambola*, C 102), tamarind (*Tamarindus indica*, C 85), celery (*Apium graveolens*, B 17), parsley (*Petroselinum crispum*, B 68) and basil (*Ocimum basilicum*, B 14). None is native. See the [curation record](docs/data-audit.md#curation-of-carambola-tamarind-celery-parsley-and-basil).
- Photographs from Wikimedia Commons for all five, one new reference on the valleys of Chuquisaca, and Spanish translations of all new text.

## [0.21.0] – 2026-12-24

### Added

- Five foods from the *Tablas peruanas de composición de alimentos* (11th edn, 2023) with 71 values, all verified against the table rows. Two are native Amazonian foods recorded in Bolivia, listed under `amazonia`: annatto (*Bixa orellana*, achiote, L 1) and cocona (*Solanum sessiliflorum*, C 16). Three are included under the scope decision of version 0.14.0 and listed under `andes`: oats (*Avena sativa*, A 7), cowpea (*Vigna unguiculata*, T 20) and cucumber (*Cucumis sativus*, B 67). See the [curation record](docs/data-audit.md#curation-of-annatto-cocona-oats-cowpea-and-cucumber).
- Photographs from Wikimedia Commons for all five, four references whose cited passages were read in the full text, and Spanish translations of all new text.

### Changed

- Data audit: backlog item 16 is closed. The maintainer confirmed on 24 December 2026 that non-native crops stay in scope (decision of version 0.14.0).

## [0.20.0] – 2026-12-24

### Added

- Five foods from the *Tablas peruanas de composición de alimentos* (11th edn, 2023), listed under the Andes, with 68 values, all verified against the table rows. One is native: sanky (*Corryocactus brevistylus*, sancayo, C 140). Four are included under the scope decision of version 0.14.0: fig-leaf gourd (*Cucurbita ficifolia*, lacayote, B 40), giant granadilla (*Passiflora quadrangularis*, tumbo costeño, C 88), lettuce (*Lactuca sativa*, B 55) and watermelon (*Citrullus lanatus*, C 83). See the [curation record](docs/data-audit.md#curation-of-sanky-fig-leaf-gourd-giant-granadilla-lettuce-and-watermelon).
- Photographs from Wikimedia Commons for all five, two references compared with their abstracts, and Spanish translations of all new text.

### Fixed

- Methodology, Section 1: the number of crops with USDA values was not updated in 0.19.0 (eleven instead of thirteen).

## [0.19.0] – 2026-12-24

### Added

- Three native crops, listed under the Andes: zapallo (*Cucurbita maxima*, USDA SR Legacy, FDC ID 168475, hubbard squash), loche squash (*Cucurbita moschata*, zapallo loche, Peruvian tables, B 88) and walusa (*Xanthosoma sagittifolium*, yautia, USDA SR Legacy, FDC ID 169401).
- Two introduced crops from the Peruvian tables, included under the scope decision of version 0.14.0: strawberry (*Fragaria* × *ananassa*, frutilla, C 18) and chickpea (*Cicer arietinum*, garbanzo, T 44). The five crops add 75 values, all verified. See the [curation record](docs/data-audit.md#curation-of-zapallo-loche-squash-walusa-strawberry-and-chickpea).
- Photographs from Wikimedia Commons for all five (the loche record shows butternut squash, the same species), three references compared with their abstracts, and Spanish translations of all new text.

## [0.18.0] – 2026-12-24

### Added

- Four introduced crops from the *Tablas peruanas de composición de alimentos* (11th edn, 2023), listed under the Andes under the scope decision of version 0.14.0, with 60 values, all verified against the table rows: barley (*Hordeum vulgare*, cebada, A 12), taro (*Colocasia esculenta*, pituca, U 28), fig (*Ficus carica*, higo negro, C 27) and quince (*Cydonia oblonga*, membrillo, C 47). See the [curation record](docs/data-audit.md#curation-of-barley-taro-fig-and-quince).
- Photographs from Wikimedia Commons for all four and Spanish translations of all new text.

## [0.17.0] – 2026-12-24

### Added

- Five introduced crops from the *Tablas peruanas de composición de alimentos* (11th edn, 2023), listed under the Andes under the scope decision of version 0.14.0, with 75 values, all verified against the table rows: tomato (*Solanum lycopersicum*, B 79), onion (*Allium cepa*, cebolla, B 29), garlic (*Allium sativum*, ajo, B 13), carrot (*Daucus carota*, zanahoria, B 85) and mango (*Mangifera indica*, C 41). See the [curation record](docs/data-audit.md#curation-of-tomato-onion-garlic-carrot-and-mango).
- Photographs from Wikimedia Commons for all five, one reference on the domestication of tomato, and Spanish translations of all new text.
- Schema: `edible_part` accepts `bulb`.

## [0.16.0] – 2026-12-23

### Added

- Five foods from the *Tablas peruanas de composición de alimentos* (11th edn, 2023), listed under the Andes, with 68 values, all verified against the table rows. Three are native: huacatay (*Tagetes minuta*, B 48), paico (*Dysphania ambrosioides*, B 65) and mountain papaya (*Vasconcellea pubescens*, papaya arequipeña, C 132). Two are Old World crops of the valleys, included under the scope decision of version 0.14.0: pea (*Pisum sativum*, arveja, T 2, fresh) and grape (*Vitis vinifera*, uva negra, C 96). See the [curation record](docs/data-audit.md#curation-of-huacatay-paico-mountain-papaya-pea-and-grape).
- Photographs from Wikimedia Commons for all five, credited in the photo-credits list.
- Three references for the origin of the native foods, compared with their abstracts, and Spanish translations of all new text.
- Schema: `edible_part` accepts `leaf`.

### Changed

- Paico vitamin A (3 µg RE) is entered as printed, with a note that it is implausibly low.
- The README's value counts, which still described version 0.14.0, now match the dataset.

## [0.15.0] – 2026-12-21

### Added

- Four vitamins for every record with composition data (200 values, all verified): vitamin A, thiamine (B1), riboflavin (B2) and niacin (B3). Values for the 44 records from the *Tablas peruanas de composición de alimentos* were extracted twice from the published PDF, and the extractions agree with each other and with all 438 values already in the dataset for those rows; values for the 11 USDA records come from the SR Legacy CSV release (April 2018). See the [curation record](docs/data-audit.md#curation-of-vitamin-a-thiamine-riboflavin-and-niacin).
- Vitamin A is stored as each source reports it: `vitamin_a_re` (retinol equivalents, Peruvian tables) and `vitamin_a_rae` (retinol activity equivalents, USDA). For plant foods RE = 2 × RAE.
- A method note on the two vitamin A expressions, with its Spanish translation, and Spanish labels for the new components.
- Tests: no record mixes RE and RAE, each source keeps its own expression, and every zero carries a note.

### Changed

- Schema: units may be `µg`; INFOODS tagnames may contain one underscore (`VITA_RAE`). Validation caps µg values at 100 000 000 µg per 100 g.
- The explorer shows the new vitamins in the crop detail and the composition table.
- Caimito niacin (24.00 mg) is entered as printed, with a note that it is implausible; the backlog asks the Instituto Nacional de Salud to confirm it.

## [0.14.0] – 2026-12-11

### Changed

- Scope: at the maintainer's request, important crops of the Bolivian Yungas and inter-Andean valleys that were introduced after 1492 or domesticated outside the Andes may now be added once no native candidate qualifies. Each such record says so in its taxonomy note ([methodology](docs/methodology.md#1-scope-and-unit-of-observation)).

### Added

- Five foods from the *Tablas peruanas de composición de alimentos* (11th edn, 2023), listed under the Andes, with 54 values, all verified against the table rows: broad bean (*Vicia faba*, haba, T 49, dry seed without seed coat), mandarin (*Citrus reticulata*, mandarina, C 40), sweet orange (*Citrus sinensis*, naranja, C 48), avocado (*Persea americana*, palta, C 55) and papaya (*Carica papaya*, C 59). The tables report no fibre for the avocado row.
- Photographs from Wikimedia Commons for all five: `File:Vicia faba seeds 20101107.jpg` (Batholith, public domain), `File:Mandarins - whole and halved.jpg`, `File:Oranges - whole-halved-segment.jpg` and `File:Papaya - longitudinal section.jpg` (Ivar Leidus, CC BY-SA 4.0), and `File:Persea americana fruit 2.JPG`.
- Spanish translations of the new food descriptions, food notes, taxonomy notes and photo descriptions.
- A [curation record](docs/data-audit.md#curation-of-broad-bean-mandarin-sweet-orange-avocado-and-papaya) citing sources for the cultivation of broad bean, mandarin, orange and papaya in Bolivia, and two more entries in the [list of candidates not added](docs/data-audit.md#candidates-not-added): peach and zapallo.

## [0.13.0] – 2026-12-11

### Added

- Caigua (*Cyclanthera pedata*, also *achocha*), listed under the Andes as a vegetable, from the *Tablas peruanas de composición de alimentos* (11th edn, 2023; B 22, 'Caigua'), with nine values, all verified against the table row. The tables report no fibre or zinc for it.
- A photograph from Wikimedia Commons: `File:Cyclanthera pedata (caigua, stuffed cucumber), fruit (SaatPilot).jpg` (Steffen Bauer, CC BY 4.0).
- A Spanish translation of the new photo description.
- A [curation record](docs/data-audit.md#curation-of-caigua) citing National Research Council (1989) for its cultivation as far south as Bolivia, and five more entries in the [list of candidates not added](docs/data-audit.md#candidates-not-added): zapallo, chiclayo, tumbo costeño, sancayo and arazá.

## [0.12.0] – 2026-12-11

### Changed

- Scope: native crops of the Bolivian Yungas and inter-Andean valleys are named in the [methodology](docs/methodology.md#1-scope-and-unit-of-observation), listed under the Andes; crops introduced after 1492 stay out of scope.
- Passion fruit: Spanish name *maracuyá morado* (the values describe the purple form; in Bolivia *maracuyá* usually means the yellow form), an extended food note, and a clearer photograph, `File:Passiflora Edulis Open Fruit2.jpg` (Alexander Klink, CC BY 3.0), showing the opened fruit.
- Tests in `tests/catalogue.test.mjs` that fixed the vegetable group, the first name in alphabetical order and the first crop by energy, protein and iron to particular records now check the filter and sort behaviour instead, so new vegetables and low-energy fruits no longer fail them.

## [0.11.0] – 2026-12-11

### Added

- Photographs from Wikimedia Commons for the eleven crops that had none, so every crop now has one: ñuña, sacha inchi, sweet potato, soursop, camu-camu, caimito, huito, passion fruit, pineapple, prickly pear and cushuro. Each was viewed and checked against the species and its edible product; authors and licences (CC BY or CC BY-SA) were read from the file description pages.
- Spanish translations of the new photo descriptions.
- A [curation record](docs/data-audit.md#curation-of-photographs-for-eleven-crops) of the files accepted and rejected.

### Unchanged

- No composition values, names or other record fields were changed.

## [0.10.0] – 2026-12-11

### Added

- Two foods from the *Tablas peruanas de composición de alimentos* (11th edn, 2023), with 21 values, all verified against the table rows and listed under Amazonia: guava (*Psidium guajava*, guayaba, C 23) and cashew apple (*Anacardium occidentale*, marañón, C 44).
- A photograph of each from Wikimedia Commons: `File:Guava ID.jpg` (Sakurai Midori, CC BY-SA 2.0 JP) and `File:Cashew apple with nut - Caju.jpg` (Ben Tavener, CC BY 2.0).
- Spanish translations of the new food descriptions, food notes and photo descriptions.
- A [curation record](docs/data-audit.md#curation-of-guava-and-cashew-apple) of the sources, photographs and decisions, and eight more entries in the [list of candidates not added](docs/data-audit.md#candidates-not-added).

### Not done

- No cited sources on the use of guava and cashew apple in Bolivia (backlog item 14).

## [0.9.0] – 2026-12-10

### Added

- Five foods from the *Tablas peruanas de composición de alimentos* (11th edn, 2023), with 52 values, all verified against the table rows: sweet potato (*Ipomoea batatas*, camote, U 3, yellow-fleshed), listed under the Andes; and soursop (*Annona muricata*, guanábana, C 22), pineapple (*Ananas comosus*, piña, C 69), caimito (*Pouteria caimito*, C 8) and huito (*Genipa americana*, C 29), listed under Amazonia.
- Spanish translations of the new food descriptions and food notes.
- A [curation record](docs/data-audit.md#curation-of-sweet-potato-soursop-pineapple-caimito-and-huito) of the sources and decisions, and a [list of candidates not added](docs/data-audit.md#candidates-not-added) with the reasons.

### Not done

- No photographs, and no cited sources on the use of the four Amazonian foods in Bolivia (backlog items 11 and 14).

## [0.8.0] – 2026-12-10

### Added

- Passion fruit (*Passiflora edulis*, maracuyá), listed under Amazonia, with 11 values from USDA SR Legacy (FDC ID 169108, SR Legacy NDB 09231, purple passion fruit, raw), all verified against the primary record. The Peruvian tables list maracuyá only as juice (C 43) and in processed drinks, so, as for Andean elderberry in 0.6.0, the USDA record is used. The record was prepared in pull request 6, which is closed; its cassava and cacao records duplicated those already added in 0.7.0, with the same values.
- Spanish translations of the new food description and food note.
- A [curation record](docs/data-audit.md#curation-of-passion-fruit) of the source, the region decision and the gaps.

### Not done

- No photograph and no cited source on the use of passion fruit in Bolivia yet (backlog items 11 and 14).

## [0.7.0] – 2026-12-10

### Added

- Eight Amazonian foods eaten in Bolivia, each with a checked Wikimedia Commons photograph: Brazil nut, cacao, cassava, aguaje, majo and peach palm, with 62 values from the *Tablas peruanas de composición de alimentos* (11th edn, 2023; table codes D 13, D 12, U 36, C 5, C 92 and C 68), all verified against the primary record; and asaí and achachairú, whose composition is pending.
- A required `region` field (`andes` or `amazonia`) on every crop record, a region filter in the explorer (`?region=` in the URL), a region tag on each card, a `region` column in the CSV export and a method statement on regions.
- Eight cited works, all checked against Crossref: on the occurrence or use of these foods in Bolivia (Zuidema and Boot, 2002; Mendieta-Aguilar et al., 2015; Chumacero de Schawe et al., 2013; Paniagua-Zambrana et al., 2017; Ikeda et al., 2022), on the origin of cassava and peach palm (Olsen and Schaal, 1999; Clement et al., 2010) and on cyanogens in cassava (Montagnac et al., 2009).
- A [curation record](docs/data-audit.md#curation-of-amazonian-foods-eaten-in-bolivia) of the evidence, the decisions and the gaps.

### Changed

- Camu-camu and sacha inchi are listed under Amazonia; all other earlier records under the Andes.
- The page description and dataset description name Amazonian foods eaten in Bolivia. The explorer's title is unchanged.

## [0.6.0] – 2026-11-28

### Added

- Composition data for all 35 crops. 25 records come from the *Tablas peruanas de composición de alimentos* (Instituto Nacional de Salud, 11th edn, 2023), each with its table code: the 19 crops that were pending (all but Andean elderberry) and the six whose values had no documented source. Andean elderberry, which the tables lack, uses the USDA record for elderberries as a proxy. All 347 values are verified against their primary source record.
- The food condition `cooked` (tarwi is given as the cooked seed) and the optional source field `language`, so that record names appear only on the page in their own language.

### Changed

- Maca loses its `composite-suspected` flag and tarwi its `not-eaten-raw` flag, as their values now come from the Peruvian tables. The Andean blackberry is a proxy match, because the tables name it only as *mora o zarzamora*.
- Zero values from the Peruvian tables carry a note: not present, or below the detection limit.

### Removed

- The "composition pending" notes and the `legacy-v0` placeholder source.

## [0.5.0] – 2026-11-28

### Added

- A complete Spanish version. Dataset text (methods, verification definitions, notes, flags, food descriptions, pending notes, value notes and photo descriptions) is translated in `data/translations/es.json`, keyed by the English text; tests fail when a displayed text lacks a translation or an entry is unused.
- Spanish citation terms (“y”, “Disponible en:”, “artículo”, “s. f.”) and translated editions and places; titles of works stay as published.
- `names.alternative_en` for other English names, shown only in English; local names stay in `names.alternative` and appear in both languages under an “Other names” label.
- Search in Spanish also matches the translated notes.

### Changed

- Each language version now shows only its own language: the Spanish notice that dataset text stayed in English is gone, and the Spanish page shows source records by identifier (FDC ID and NDB number) without their English names.

## [0.4.0] – 2026-11-28

Merges the explorer (0.2.0–0.3.0) with the work merged into `main` in pull requests 1 and 2. See the [data audit](docs/data-audit.md#audit-of-the-pull-request-2-dataset) for the evidence behind each data decision.

### Added

- Spanish interface with an EN/ES switch, ported from pull request 1. The language follows `?lang=`, then a remembered choice, then the browser; numbers use a decimal comma in Spanish, and shared URLs keep the language. Dataset text remains in English, is marked `lang="en"`, and the Spanish page says so.
- `names.es`: Spanish common names for every crop, used for display, search and sorting in the Spanish interface.
- Five crops from pull request 2, with composition pending: ñuña, sacha inchi, camu-camu, prickly pear (tuna) and cushuro. The crop groups `oilseed` and `cyanobacterium` and the edible part `colony` were added for them.
- Four references re-entered from Crossref records (Akter et al., 2011; El-Mostafa et al., 2014; Gutiérrez, Rosada and Jiménez, 2011; Méndez-Ancca et al., 2023), cited by notes on the new crops. All 15 DOIs match Crossref.
- Zinc and vitamin C (INFOODS `ZN` and `VITC`), with values for eight of the nine USDA-derived records, shown in cards, table and sort options; the schema accepts the component group `vitamin`. Zero vitamin C values that the source assumes, or that it records without analytical data, carry a note shown as a tooltip.
- Verification against the primary FoodData Central records (API, 28 November 2026): all 66 previously corroborated values agreed and every value of the nine USDA-derived records is now `verified`. The values left out in 0.3.0 were added (kiwicha, lima-bean and common-bean water; ash for four records; cherimoya fat; naranjilla fibre; calcium and iron where missing), so dry-matter values are now available for kiwicha, lima bean and common bean.
- `assets/js/i18n.js` with tests for message parity, placeholders, language resolution and label coverage.

### Changed

- The header, meta description and dataset metadata no longer say "eight Andean crops".
- The mixed-states warning now mentions fresh fruit.
- Five values stored rounded are now at source precision (common-bean protein and fat; cherimoya water, protein and total carbohydrate), and every USDA source record gives both its FDC ID and NDB number. Notes about values left out in 0.3.0 were removed.

### Removed

- `data/crops.json`, `data/sources.json`, `schema/` and `scripts/validate_db.py` from pull request 2. No value in them could be traced to a source record, several references did not identify the cited work, and the six undocumented version 0.1 records had been re-attributed to sources. None of their values were imported; the 15 pending crops stay pending.
- The root `main.js` and `styles.css` of the pre-0.2.0 page, replaced by `assets/`.

### Not done

- Photographs for the five new crops: Wikimedia Commons image files could not be downloaded. Candidates are listed in the curation backlog.

## [0.3.0] – 2026-11-13

### Added

- 22 Andean crops (30 in total), including roots and tubers (potato, ulluco, yacón, arracacha, achira, chuño), grain legumes (lima bean, common bean, peanut), fruits (cape gooseberry, cherimoya, lúcuma, tree tomato, pepino dulce, sweet granadilla, banana passionfruit, naranjilla, pacay, Andean blackberry, Andean elderberry) and chilli peppers (ají amarillo, rocoto).
- Composition values for seven of the new crops, from USDA SR Legacy records corroborated through secondary copies. Values that could not be corroborated were left out rather than estimated.
- An explicit "composition pending" state for the 15 crops whose only candidate source (the Peruvian national food composition tables) could not be accessed. Schema and validation enforce that pending records carry no values.
- Product photographs for every crop that has one, from Wikimedia Commons. Each was checked visually against the species and stored as WebP, with author, licence and source shown on the card and in a photo-credits section.
- Infraspecific names (for example *Passiflora tripartita* var. *mollissima*), the crop groups "Fruit" and "Vegetable or condiment", and the edible parts "root", "rhizome" and "fruit".
- `npm run site:copy -- <directory>` copies the runtime files and photos into another static site, writes a `SOURCE.txt` marker with the source commit, and refuses any non-empty directory that is not a previous copy.

### Changed

- All 11 DOIs in the bibliography were checked against Crossref metadata (`record_check: crossref`), and the missing DOI for Nowak, Du and Charrondière (2016) was added.
- The header summary now reports how many crops have composition data.

## [0.2.0] – 2026-11-13

A scientific and technical overhaul. See [docs/data-audit.md](docs/data-audit.md) for the evidence behind each data change.

### Added

- Canonical dataset `data/andean-crops.json` with a component dictionary (FAO/INFOODS tagnames), a bibliography, per-value provenance and verification levels, food state and edible part, typed and cited notes, and record-level flags.
- JSON Schema (`data/andean-crops.schema.json`) and a validator for cross-references, provenance rules and plausibility (`npm run validate`).
- Expression bases: per 100 g as described, per 100 g dry matter, and per 100 kcal, with a warning when per-100 g views mix food states.
- Per-crop quality checks: energy recalculation, sum of proximates and logical bounds.
- Harvard in-text citations linked to a generated reference list with DOIs, including a/b disambiguation.
- Table view, filter by source status, diacritic-insensitive search, and URL state for shareable views.
- Long-format CSV export (`data/derived/andean-crops-long.csv`).
- Crossref reference checker (`npm run check:references`), a dependency-free local server (`npm start`), node:test suites, ESLint, GitHub Actions workflows, methodology and audit documents, and contribution guidelines.

### Changed

- Quinoa and kiwicha values traced to USDA SR Legacy (FDC 168874 and 170682) at source precision. Water and ash were added for quinoa.
- "Available carbohydrates" relabelled as "Carbohydrate, total (by difference)".
- Bioactive and antinutrient statements rewritten with citations; unsupported claims removed.
- Taxonomy: author abbreviations added; "*Zea mays amylacea*" replaced by *Zea mays* L.; "cultivar" replaced by "crop"; crop groups renamed.
- Header metrics now report dataset coverage instead of per-100 g maxima across food states.
- Interface rebuilt with safe DOM construction, a Content Security Policy, improved accessibility and responsive layout.

### Removed

- The unsupported claim that values derive from "FAO/INFOODS Regional Food Composition Tables for the Andes".
- Data embedded in `main.js`.

## [0.1.0] – 2026-09-22

- Initial static page with eight crop records.
