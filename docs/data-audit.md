# Data audits

This document records two audits, 158 curation records and one scope decision:

1. [The version 0.1 dataset](#audit-of-the-version-01-dataset) (13 November 2026), which led to versions 0.2.0 and 0.3.0.
2. [The dataset merged from pull request 2](#audit-of-the-pull-request-2-dataset) (28 November 2026), retired in version 0.4.0.
3. [The Amazonian foods eaten in Bolivia](#curation-of-amazonian-foods-eaten-in-bolivia) (10 December 2026), added in version 0.7.0.
4. [Passion fruit](#curation-of-passion-fruit) (10 December 2026), added in version 0.8.0.
5. [Sweet potato, soursop, pineapple, caimito and huito](#curation-of-sweet-potato-soursop-pineapple-caimito-and-huito) (10 December 2026), added in version 0.9.0.
6. [Guava and cashew apple](#curation-of-guava-and-cashew-apple) (11 December 2026), added in version 0.10.0.
7. [Photographs for eleven crops](#curation-of-photographs-for-eleven-crops) (11 December 2026), added in version 0.11.0.
8. [Scope extension to the Yungas and inter-Andean valleys](#scope-extension-to-the-yungas-and-inter-andean-valleys) (11 December 2026), version 0.12.0.
9. [Caigua](#curation-of-caigua) (11 December 2026), added in version 0.13.0.
10. [Broad bean, mandarin, sweet orange, avocado and papaya](#curation-of-broad-bean-mandarin-sweet-orange-avocado-and-papaya) (11 December 2026), added in version 0.14.0 with a scope decision.
11. [Vitamin A, thiamine, riboflavin and niacin](#curation-of-vitamin-a-thiamine-riboflavin-and-niacin) (21 December 2026), added in version 0.15.0.
12. [Huacatay, paico, mountain papaya, pea and grape](#curation-of-huacatay-paico-mountain-papaya-pea-and-grape) (23 December 2026), added in version 0.16.0.
13. [Tomato, onion, garlic, carrot and mango](#curation-of-tomato-onion-garlic-carrot-and-mango) (24 December 2026), added in version 0.17.0.
14. [Barley, taro, fig and quince](#curation-of-barley-taro-fig-and-quince) (24 December 2026), added in version 0.18.0.
15. [Zapallo, loche squash, walusa, strawberry and chickpea](#curation-of-zapallo-loche-squash-walusa-strawberry-and-chickpea) (24 December 2026), added in version 0.19.0.
16. [Sanky, fig-leaf gourd, giant granadilla, lettuce and watermelon](#curation-of-sanky-fig-leaf-gourd-giant-granadilla-lettuce-and-watermelon) (24 December 2026), added in version 0.20.0.
17. [Annatto, cocona, oats, cowpea and cucumber](#curation-of-annatto-cocona-oats-cowpea-and-cucumber) (24 December 2026), added in version 0.21.0.
18. [Carambola, tamarind, celery, parsley and basil](#curation-of-carambola-tamarind-celery-parsley-and-basil) (24 December 2026), added in version 0.22.0.
19. [Rice, ginger and turmeric](#curation-of-rice-ginger-and-turmeric) (24 December 2026), added in version 0.23.0.
20. [Banana, plantain, lemon, peach and wheat](#curation-of-banana-plantain-lemon-peach-and-wheat) (24 December 2026), added in version 0.24.0.
21. [Grapefruit, apple, pear, apricot and beetroot](#curation-of-grapefruit-apple-pear-apricot-and-beetroot) (24 December 2026), added in version 0.25.0.
22. [Chia and sesame](#curation-of-chia-and-sesame) (24 December 2026), added in version 0.26.0.
23. [Swiss chard and spinach](#curation-of-swiss-chard-and-spinach) (24 December 2026), added in version 0.27.0.
24. [Bell pepper, melon, leek and anise](#curation-of-bell-pepper-melon-leek-and-anise) (24 December 2026), added in version 0.28.0.
25. [Lime, pomelo and peppermint](#curation-of-lime-pomelo-and-peppermint) (24 December 2026), added in version 0.29.0.
26. [Cabbage, broccoli and radish](#curation-of-cabbage-broccoli-and-radish) (24 December 2026), added in version 0.30.0.
27. [Soybean, coconut, cauliflower and pomegranate](#curation-of-soybean-coconut-cauliflower-and-pomegranate) (24 December 2026), added in version 0.31.0.
28. [Linseed, kale, rocket and thyme](#curation-of-linseed-kale-rocket-and-thyme) (25 December 2026), added in version 0.32.0.
29. [Oregano](#curation-of-oregano) (25 December 2026), added in version 0.33.0.
30. [Courgette](#curation-of-courgette) (25 December 2026), added in version 0.34.0.
31. [Sources for five native crops](#sources-for-five-native-crops) (25 December 2026), added in version 0.34.1.
32. [Sources for five more native crops](#sources-for-five-more-native-crops) (25 December 2026), added in version 0.34.2.
33. [Altiplano sources for five native crops](#altiplano-sources-for-five-native-crops) (25 December 2026), added in version 0.34.3.
34. [Sources for yacon, achira, prickly pear, lacayote and garlic](#sources-for-yacon-achira-prickly-pear-lacayote-and-garlic) (25 December 2026), added in version 0.34.4.
35. [Sources for purple maize, kiwicha, strawberry, mandarin and elderberry](#sources-for-purple-maize-kiwicha-strawberry-mandarin-and-elderberry) (25 December 2026), added in version 0.34.5.
36. [Sources for cushuro, paico, loche squash and wheat](#sources-for-cushuro-paico-loche-squash-and-wheat) (25 December 2026), added in version 0.34.6.
37. [Lowland evidence for four crops and the asaí note](#lowland-evidence-for-four-crops-and-the-asaí-note) (25 December 2026), added in version 0.34.7.
38. [Totora evidence for four crops](#totora-evidence-for-four-crops) (25 December 2026), added in version 0.34.8.
39. [Removal of news pages and the map of Bolivia](#removal-of-news-pages-and-the-map-of-bolivia) (25 December 2026), added in version 0.35.0.
40. [Peer-reviewed evidence for chard, spinach and watermelon](#peer-reviewed-evidence-for-chard-spinach-and-watermelon) (25 December 2026), added in version 0.35.1.
41. [Achachairú values, Bolivian names and new evidence](#achachairú-values-bolivian-names-and-new-evidence) (25 December 2026), added in version 0.36.0.
42. [Census and trial evidence for fourteen crops](#census-and-trial-evidence-for-fourteen-crops) (25 December 2026), added in version 0.37.0.
43. [Asaí values from the original study](#asaí-values-from-the-original-study) (25 December 2026), added in version 0.38.0.
44. [Aubergine, lentil, coriander and census evidence](#aubergine-lentil-coriander-and-census-evidence) (25 December 2026), added in version 0.39.0.
45. [Evidence for purple maize, taro, huacatay, pear and ginger](#evidence-for-purple-maize-taro-huacatay-pear-and-ginger) (25 December 2026), added in version 0.40.0.
46. [Curation of turnip, spearmint, loquat, cumin and rosemary](#curation-of-turnip-spearmint-loquat-cumin-and-rosemary) (25 December 2026), added in version 0.41.0.
47. [Curation of cumbaro chilli and artichoke](#curation-of-cumbaro-chilli-and-artichoke) (25 December 2026), added in version 0.42.0.
48. [Curation of coffee and evidence for five crops](#curation-of-coffee-and-evidence-for-five-crops) (25 December 2026), added in version 0.43.0.
49. [Evidence for yacon, achira, arracacha, beetroot and cabbage](#evidence-for-yacon-achira-arracacha-beetroot-and-cabbage) (25 December 2026), added in version 0.44.0.
50. [Curation of rye, and evidence for five crops](#curation-of-rye-and-evidence-for-five-crops) (25 December 2026), added in version 0.45.0.
51. [Official figures for five crops](#official-figures-for-five-crops) (25 December 2026), added in version 0.46.0.
52. [Academic sources for five crops](#academic-sources-for-five-crops) (25 December 2026), added in version 0.48.0.
53. [Academic sources for camu-camu, maca and three valley crops](#academic-sources-for-camu-camu-maca-and-three-valley-crops) (25 December 2026), added in version 0.49.0.
54. [Recheck of the oldest article citations](#recheck-of-the-oldest-article-citations) (26 December 2026), added in version 0.50.0.
55. [An article for papalisa, guava, soybean, pineapple and passion fruit](#an-article-for-papalisa-guava-soybean-pineapple-and-passion-fruit) (26 December 2026), added in version 0.51.0.
56. [Articles for barley, broad bean, orange, chickpea and grapefruit](#articles-for-barley-broad-bean-orange-chickpea-and-grapefruit) (26 December 2026), added in version 0.52.0.
57. [Articles for chia, anise, coconut, apple and apricot](#articles-for-chia-anise-coconut-apple-and-apricot) (26 December 2026), added in version 0.53.0.
58. [Articles for ñuña, lime, broccoli, linseed and coriander](#articles-for-ñuña-lime-broccoli-linseed-and-coriander) (26 December 2026), added in version 0.54.0.
59. [Articles for lima bean, soursop and common bean](#articles-for-lima-bean-soursop-and-common-bean) (26 December 2026), added in version 0.55.0.
60. [Second recheck of article citations](#second-recheck-of-article-citations) (26 December 2026), added in version 0.55.1.
61. [Sweet granadilla and six Bolivian articles](#sweet-granadilla-and-six-bolivian-articles) (26 December 2026), added in version 0.56.0.
62. [Andean blackberry and nine articles](#andean-blackberry-and-nine-articles) (26 December 2026), added in version 0.57.0.
63. [An article for thyme, huacatay, celery, zapallo and tumbo](#an-article-for-thyme-huacatay-celery-zapallo-and-tumbo) (26 December 2026), added in version 0.58.0.
64. [Bolivian articles for sacha inchi, strawberry, quinoa, prickly pear and tomato](#bolivian-articles-for-sacha-inchi-strawberry-quinoa-prickly-pear-and-tomato) (26 December 2026), added in version 0.59.0.
65. [Bolivian field studies for wheat, tarwi, kiwicha, cherimoya and Brazil nut](#bolivian-field-studies-for-wheat-tarwi-kiwicha-cherimoya-and-brazil-nut) (26 December 2026), added in version 0.60.0.
66. [Bolivian articles for maca and asaí](#bolivian-articles-for-maca-and-asaí) (26 December 2026), added in version 0.61.0.
67. [First articles for rye, quince and pear](#first-articles-for-rye-quince-and-pear) (26 December 2026), added in version 0.62.0.
68. [Field trials for soybean, cucumber, aubergine and courgette](#field-trials-for-soybean-cucumber-aubergine-and-courgette) (26 December 2026), added in version 0.63.0.
69. [Pigeon pea and Java plum](#pigeon-pea-and-java-plum) (26 December 2026), added in version 0.64.0.
70. [Valley fruits and Amazonian palms](#valley-fruits-and-amazonian-palms) (26 December 2026), added in version 0.65.0.
71. [Sesame, rice and wheat](#sesame-rice-and-wheat) (26 December 2026), added in version 0.66.0.
72. [Cape gooseberry and four field crops](#cape-gooseberry-and-four-field-crops) (26 December 2026), added in version 0.67.0.
73. [Achachairu, nuna and three fruits](#achachairu-nuna-and-three-fruits) (27 December 2026), added in version 0.68.0.
74. [Tacana crops and tomato](#tacana-crops-and-tomato) (27 December 2026), added in version 0.69.0.
75. [Coroico crops and pea](#coroico-crops-and-pea) (27 December 2026), added in version 0.70.0.
76. [Altiplano potatoes and vegetables](#altiplano-potatoes-and-vegetables) (27 December 2026), added in version 0.71.0.
77. [Alto Beni fruits, grape and broccoli](#alto-beni-fruits-grape-and-broccoli) (27 December 2026), added in version 0.72.0.
78. [Peppers, cabbage and parsley](#peppers-cabbage-and-parsley) (27 December 2026), added in version 0.73.0.
79. [Andean roots, Brazil nut and wild cacao](#andean-roots-brazil-nut-and-wild-cacao) (27 December 2026), added in version 0.74.0.
80. [Prickly pear, lemon, cherimoya and grapefruit](#prickly-pear-lemon-cherimoya-and-grapefruit) (27 December 2026), added in version 0.75.0.
81. [Isaño, oca, papalisa, barley and spinach](#isaño-oca-papalisa-barley-and-spinach) (27 December 2026), added in version 0.76.0.
82. [Ginger, tembé, orange, chia and linseed](#ginger-tembé-orange-chia-and-linseed) (27 December 2026), added in version 0.77.0.
83. [Pineapple, soursop, coconut and cassava](#pineapple-soursop-coconut-and-cassava) (27 December 2026), added in version 0.78.0.
84. [Lúcuma, bell pepper, strawberry, basil and mint](#lúcuma-bell-pepper-strawberry-basil-and-mint) (27 December 2026), added in version 0.79.0.
85. [Chuño, tumbo, watermelon, huito and loche squash](#chuño-tumbo-watermelon-huito-and-loche-squash) (27 December 2026), added in version 0.80.0.
86. [Five crops from the Vallegrande study](#five-crops-from-the-vallegrande-study) (27 December 2026), added in version 0.81.0.
87. [Elderberry, cherimoya, huito, watermelon and mandarin](#elderberry-cherimoya-huito-watermelon-and-mandarin) (27 December 2026), added in version 0.82.0.
88. [Achiote, avocado, pacay, lemon and apricot](#achiote-avocado-pacay-lemon-and-apricot) (27 December 2026), added in version 0.83.0.
89. [Asaí, majo, broad bean, guava and huito](#asaí-majo-broad-bean-guava-and-huito) (27 December 2026), added in version 0.84.0.
90. [Tamarind, soursop, achiote, cañahua and yacón](#tamarind-soursop-achiote-cañahua-and-yacón) (27 December 2026), added in version 0.85.0.
91. [Aguaje, cowpea, oregano, garlic and achira](#aguaje-cowpea-oregano-garlic-and-achira) (27 December 2026), added in version 0.86.0.
92. [Rosemary, artichoke, celery, parsley and ginger](#rosemary-artichoke-celery-parsley-and-ginger) (27 December 2026), added in version 0.87.0.
93. [Cumin, barley, broad bean, pea and purple corn](#cumin-barley-broad-bean-pea-and-purple-corn) (27 December 2026), added in version 0.88.0.
94. [Cacao, pigeon pea, peach palm, rice and pineapple](#cacao-pigeon-pea-peach-palm-rice-and-pineapple) (27 December 2026), added in version 0.89.0.
95. [Peach, apple, apricot, beetroot and radish](#peach-apple-apricot-beetroot-and-radish) (27 December 2026), added in version 0.90.0.
96. [Sweet potato, peanut, fig, locoto and grape](#sweet-potato-peanut-fig-locoto-and-grape) (27 December 2026), added in version 0.91.0.
97. [Potato, oca, ulluco, oats and coffee](#potato-oca-ulluco-oats-and-coffee) (28 December 2026), added in version 0.92.0.
98. [Carambola, papaya, coconut, onion and carrot](#carambola-papaya-coconut-onion-and-carrot) (28 December 2026), added in version 0.93.0.
99. [Lettuce, radish, guava, prickly pear and lemon](#lettuce-radish-guava-prickly-pear-and-lemon) (28 December 2026), added in version 0.94.0.
100. [Comparison of references with Crossref](#comparison-of-references-with-crossref) (28 December 2026), applied in version 0.95.0.
101. [Journal references and five Vallegrande crops](#journal-references-and-five-vallegrande-crops) (28 December 2026), applied in version 0.96.0.
102. [Pigeon pea, rice and tree tomato](#pigeon-pea-rice-and-tree-tomato) (28 December 2026), added in version 0.97.0.
103. [Onion, peach, broad bean, mango and grapefruit](#onion-peach-broad-bean-mango-and-grapefruit) (28 December 2026), added in version 0.98.0.
104. [Paico, peppermint, spearmint, fig and basil](#paico-peppermint-spearmint-fig-and-basil) (28 December 2026), added in version 0.99.0.
105. [Walusa, arracacha, yacón, lúcuma and mango](#walusa-arracacha-yacón-lúcuma-and-mango) (28 December 2026), added in version 0.100.0.
106. [Locoto, avocado, papaya, paico and chia](#locoto-avocado-papaya-paico-and-chia) (28 December 2026), added in version 0.101.0.
107. [Spinach, Brazil nut, lettuce, carrot and onion](#spinach-brazil-nut-lettuce-carrot-and-onion) (28 December 2026), added in version 0.102.0.
108. [Broccoli, chard, soybean and common bean](#broccoli-chard-soybean-and-common-bean) (28 December 2026), added in version 0.103.0.
109. [Lettuce, coffee and orange](#lettuce-coffee-and-orange) (28 December 2026), added in version 0.104.0.
110. [Isaño, oca, purple corn and grape](#isaño-oca-purple-corn-and-grape) (28 December 2026), added in version 0.105.0.
111. [Carrot, broad bean, wheat, onion and tomato](#carrot-broad-bean-wheat-onion-and-tomato) (28 December 2026), added in version 0.106.0.
112. [Quinoa, tarwi, banana, beetroot and oats](#quinoa-tarwi-banana-beetroot-and-oats) (28 December 2026), added in version 0.107.0.
113. [Potato, cañahua, cacao, mandarin and lettuce](#potato-cañahua-cacao-mandarin-and-lettuce) (28 December 2026), added in version 0.108.0.
114. [Asaí, majo, coffee, rice and avocado](#asaí-majo-coffee-rice-and-avocado) (28 December 2026), added in version 0.109.0.
115. [Huacatay, cherimoya, zapallo, arracacha and peanut](#huacatay-cherimoya-zapallo-arracacha-and-peanut) (28 December 2026), added in version 0.110.0.
116. [Pineapple, apple, celery, lemon and soursop](#pineapple-apple-celery-lemon-and-soursop) (28 December 2026), added in version 0.111.0.
117. [Kiwicha, quinoa, cañahua, tarwi and chuño](#kiwicha-quinoa-cañahua-tarwi-and-chuño) (28 December 2026), added in version 0.112.0.
118. [Carrot, onion, broad bean, fig and peach](#carrot-onion-broad-bean-fig-and-peach) (28 December 2026), added in version 0.113.0.
119. [Guava, orange, prickly pear, sweet potato and bell pepper](#guava-orange-prickly-pear-sweet-potato-and-bell-pepper) (28 December 2026), added in version 0.114.0.
120. [Potato, soursop, cherimoya, apple and prickly pear](#potato-soursop-cherimoya-apple-and-prickly-pear) (28 December 2026), added in version 0.115.0.
121. [Check of article references, and five crops of Lomerío](#check-of-article-references-and-five-crops-of-lomerío) (29 December 2026), added in version 0.116.0.
122. [Oca, ulluco, tarwi, chuño and plantain](#oca-ulluco-tarwi-chuño-and-plantain) (29 December 2026), added in version 0.117.0.
123. [Caigua, spinach, parsley, broccoli and tomato](#caigua-spinach-parsley-broccoli-and-tomato) (29 December 2026), added in version 0.118.0.
124. [Lima bean, avocado, guava and orange](#lima-bean-avocado-guava-and-orange) (29 December 2026), added in version 0.119.0.
125. [Camu-camu, tumbo, papaya, cassava and rice](#camu-camu-tumbo-papaya-cassava-and-rice) (29 December 2026), added in version 0.120.0.
126. [Huito, asaí, grapefruit, mango and oats](#huito-asaí-grapefruit-mango-and-oats) (29 December 2026), added in version 0.121.0.
127. [Potato, peach, peanut, avocado and tomato](#potato-peach-peanut-avocado-and-tomato) (29 December 2026), added in version 0.122.0.
128. [Lentil and four other foods of the Chapare](#lentil-and-four-other-foods-of-the-chapare) (29 December 2026), added in version 0.123.0.
129. [Asaí, carrot, onion, achiote and orange](#asaí-carrot-onion-achiote-and-orange) (29 December 2026), added in version 0.124.0.
130. [Five crops of the Serranía del Iñao](#five-crops-of-the-serranía-del-iñao) (29 December 2026), added in version 0.125.0.
131. [Three plant lists compared again](#three-plant-lists-compared-again) (29 December 2026), added in version 0.126.0.
132. [Four plants of the Chácobo and the cumbaro chilli](#four-plants-of-the-chácobo-and-the-cumbaro-chilli) (29 December 2026), added in version 0.127.0.
133. [Crop rotation at Araca](#crop-rotation-at-araca) (29 December 2026), added in version 0.128.0.
134. [Native roots and their buyers](#native-roots-and-their-buyers) (29 December 2026), added in version 0.129.0.
135. [Crops of Coroico and Mocomoco](#crops-of-coroico-and-mocomoco) (29 December 2026), added in version 0.130.0.
136. [Food crops beside coca in Muñecas](#food-crops-beside-coca-in-muñecas) (29 December 2026), added in version 0.131.0.
137. [Orchards and vegetable plots](#orchards-and-vegetable-plots) (29 December 2026), added in version 0.132.0.
138. [Andean grains and tarwi residues](#andean-grains-and-tarwi-residues) (29 December 2026), added in version 0.133.0.
139. [Five abstracts from a wider search](#five-abstracts-from-a-wider-search) (29 December 2026), added in version 0.134.0.
140. [End of the search by species](#end-of-the-search-by-species) (29 December 2026), added in version 0.135.0.
141. [Two Andean grains and three Chácobo fruits](#two-andean-grains-and-three-chácobo-fruits) (29 December 2026), added in version 0.136.0.
142. [Five crops of Chuquisaca](#five-crops-of-chuquisaca) (29 December 2026), added in version 0.137.0.
143. [Four trials in La Paz](#four-trials-in-la-paz) (29 December 2026), added in version 0.138.0.
144. [Four more crops of La Paz](#four-more-crops-of-la-paz) (29 December 2026), added in version 0.139.0.
145. [Five crops with few articles](#five-crops-with-few-articles) (30 December 2026), added in version 0.140.0.
146. [Basil, peach palm, linseed, garlic and oats](#basil-peach-palm-linseed-garlic-and-oats) (30 December 2026), added in version 0.141.0.
147. [Four articles from La Paz journals](#four-articles-from-la-paz-journals) (30 December 2026), added in version 0.142.0.
148. [Coffee, rice, lettuce, oats and tomato](#coffee-rice-lettuce-oats-and-tomato) (30 December 2026), added in version 0.143.0.
149. [Banana, cacao, cañahua and potato](#banana-cacao-cañahua-and-potato) (30 December 2026), added in version 0.144.0.
150. [Quinoa, cassava, plantain, tarwi and tomato](#quinoa-cassava-plantain-tarwi-and-tomato) (30 December 2026), added in version 0.145.0.
151. [Cacao collections and tomato markets](#cacao-collections-and-tomato-markets) (30 December 2026), added in version 0.146.0.
152. [Cañahua harvest and tarwi frost](#cañahua-harvest-and-tarwi-frost) (30 December 2026), added in version 0.147.0.
153. [Recheck of four articles](#recheck-of-four-articles) (30 December 2026), added in version 0.148.0.
154. [Recheck of five more articles](#recheck-of-five-more-articles) (30 December 2026), added in version 0.149.0.
155. [Recheck of four lists of useful plants and crops](#recheck-of-four-lists-of-useful-plants-and-crops) (30 December 2026), added in version 0.150.0.
156. [Recheck of four articles on farming systems](#recheck-of-four-articles-on-farming-systems) (30 December 2026), added in version 0.151.0.
157. [Recheck of five articles on crops and diets](#recheck-of-five-articles-on-crops-and-diets) (30 December 2026), added in version 0.152.0.
158. [Recheck of five articles, with a second source for kale and cashew apple](#recheck-of-five-articles-with-a-second-source-for-kale-and-cashew-apple) (30 December 2026), added in version 0.153.0.
159. [Recheck of five articles on orchards in the Cochabamba valleys](#recheck-of-five-articles-on-orchards-in-the-cochabamba-valleys) (30 December 2026), added in version 0.154.0.
160. [Recheck of five articles on the lowlands and on oilseeds](#recheck-of-five-articles-on-the-lowlands-and-on-oilseeds) (30 December 2026), added in version 0.155.0.
161. [Origin of every crop](#origin-of-every-crop) (30 December 2026), added in version 0.156.0.
162. [Fibre from a second source](#fibre-from-a-second-source) (30 December 2026), added in version 0.157.0.
163. [Kiwicha and cape gooseberry from the Peruvian tables](#kiwicha-and-cape-gooseberry-from-the-peruvian-tables) (1 January 2027), added in version 0.158.0.

The [curation backlog](#curation-backlog) and the [candidates not added](#candidates-not-added) at the end apply to all 163.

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

**Update.** Replaced in version 0.158.0 by the Peruvian row for kiwicha (see [the curation record](#kiwicha-and-cape-gooseberry-from-the-peruvian-tables)).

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

## Curation of Amazonian foods eaten in Bolivia

**Date:** 10 December 2026
**Scope:** eight Amazonian foods eaten in Bolivia, added in version 0.7.0 at the maintainer's request, and the `region` field added to every record.
**Method:** composition values were taken from the Peruvian national tables (11th edn, 2023) and checked row by row (see the [methodology](methodology.md), Section 6.1). Statements on occurrence in Bolivia were checked against the abstracts of the cited works, retrieved through Crossref. Plants of the World Online and the journal site of one Bolivian article could not be reached from the curation environment.

### Records added

| Crop | Species | Composition | Evidence of occurrence or use in Bolivia |
|---|---|---|---|
| Brazil nut | *Bertholletia excelsa* | Peruvian tables, D 13 | Zuidema and Boot (2002): nuts harvested from wild trees in northern Bolivia (abstract) |
| Cacao | *Theobroma cacao* | Peruvian tables, D 12 (dried seeds) | Chumacero de Schawe et al. (2013): wild and cultivated populations in Bolivia (abstract) |
| Cassava | *Manihot esculenta* | Peruvian tables, U 36 | None cited *[curator knowledge]*; the note cites its origin on the southern border of the Amazon basin (Olsen and Schaal, 1999) |
| Aguaje | *Mauritia flexuosa* | Peruvian tables, C 5 | Mendieta-Aguilar, Pacheco and Roldán (2015): Pilón Lajas Biosphere Reserve, Beni (abstract) |
| Majo | *Oenocarpus bataua* | Peruvian tables, C 92 | None cited (see below) |
| Peach palm | *Bactris gasipaes* | Peruvian tables, C 68 (boiled) | None cited *[curator knowledge]* |
| Asaí | *Euterpe precatoria* | Pending | Paniagua-Zambrana, Bussmann and Macía (2017): use in Bolivia and Peru (title only; Crossref has no abstract, so the note is marked as not checked) |
| Achachairú | *Garcinia humilis* | Pending | Ikeda et al. (2022): "a Bolivian fruit species" (abstract) |

### Decisions

1. **No Bolivian composition source.** The *Tabla boliviana de composición de alimentos* (Ministerio de Salud y Deportes, La Paz, 2005) is cited in other works, but no copy could be found online. The six records with values therefore describe Peruvian samples of the same species; the methodology lists this as a threat to validity.
2. **Majo.** An article on majo and asaí in northern La Paz (Rodríguez-Fernández and Calle Peralta, 2024, doi:10.53287/vevv4969cq36d) supports its use in Bolivia, but Crossref gives no volume or pages and the journal site could not be reached, so it is not cited.
3. **Peach palm** is entered as the boiled fruit (C 68), which reports fibre and zinc; the raw-fruit record (C 67) reports fewer components. **Cassava** is the white-fleshed root (U 36); yellow-fleshed cassava (U 34) is named in the food note.
4. **Crop groups.** Brazil nut and cacao are listed as oilseeds, because the schema has no nut or stimulant group.
5. **Energy check.** Aguaje, peach palm and cassava are flagged for review by the energy check. With fibre counted at 0 kcal/g, as in the Peruvian tables, their reported energies lie 10.3 %, 10.3 % and 4.8 % below the general-factor recalculation, within the range already documented for these tables.
6. **Not added.** Cocona (*Solanum sessiliflorum*, Peruvian tables C 16): no source on its occurrence in Bolivia was found. Copoazú (*Theobroma grandiflorum*): neither a composition record nor a Bolivian source was found.
7. **Names.** Bolivian local names (for example almendra, palma real, majo and tembé) are given from curator knowledge and were not checked against a source. Authorities were not checked against Plants of the World Online (backlog item 7), except that *Garcinia humilis* (Vahl) C.D.Adams follows Ikeda et al. (2022).
8. **Region of existing records.** Camu-camu and sacha inchi are listed under `amazonia`; all other records from earlier versions under `andes`.
9. **Photographs.** Eight photographs from Wikimedia Commons (CC BY-SA 3.0 or 4.0) were checked visually against the species and the food. `File:Euterpe precatoria (11034740414).jpg` was rejected because it shows the palm's stilt roots, not its fruit. The asaí photograph shows unripe fruits.

## Curation of passion fruit

**Date:** 10 December 2026
**Scope:** passion fruit, added in version 0.8.0 at the maintainer's request.
**Method:** the record was prepared in pull request 6 and moved onto version 0.7.0 unchanged, apart from the new `region` field. Pull request 6 was closed without merging: it also added cassava and cacao, which version 0.7.0 had already added from the same table rows (U 36 and D 12) with the same values, and it conflicted with version 0.7.0 in eight files.

| Crop | Species | Composition | Evidence of occurrence or use in Bolivia |
|---|---|---|---|
| Passion fruit | *Passiflora edulis* | USDA SR Legacy, FDC ID 169108 (purple form, raw) | None cited *[curator knowledge]* |

### Decisions

1. **Source.** The Peruvian tables list maracuyá only as juice (C 43) and in processed drinks, so the fresh fruit comes from USDA SR Legacy, as Andean elderberry does. Its eleven values were compared with the FoodData Central API record and the SR Legacy CSV release in pull request 6 (see the [methodology](methodology.md), Section 6.1); they were not compared again when the record was moved.
2. **Region.** Passion fruit is listed under `amazonia` as a lowland fruit, alongside the other foods the maintainer asked for at the same time (cassava, cacao and açaí). The region field allows one region per crop.
3. **Match.** The source names the species and its purple form (f. *edulis*), so the match is direct; the food description and note say that the values describe the purple form.
4. **Not added.** No photograph was added.

## Curation of sweet potato, soursop, pineapple, caimito and huito

**Date:** 10 December 2026
**Scope:** five foods added in version 0.9.0 by a scheduled curation run.
**Method:** composition values were taken from the Peruvian national tables (11th edn, 2023), read from the copy in the Instituto Nacional de Salud repository through a text-extraction tool, because direct downloads were blocked in the curation environment. Each row was extracted twice (as a raw line and as labelled column values); the two extractions agree, and each row passed the checks of the [methodology](methodology.md), Section 6.1. No source on occurrence or use was opened in this run.

| Crop | Species | Composition | Evidence of occurrence or use |
|---|---|---|---|
| Sweet potato | *Ipomoea batatas* | Peruvian tables, U 3 (yellow-fleshed, without skin) | None cited *[curator knowledge]* |
| Soursop | *Annona muricata* | Peruvian tables, C 22 | None cited *[curator knowledge]* |
| Pineapple | *Ananas comosus* | Peruvian tables, C 69 | None cited *[curator knowledge]* |
| Caimito | *Pouteria caimito* | Peruvian tables, C 8 | None cited *[curator knowledge]* |
| Huito | *Genipa americana* | Peruvian tables, C 29 | None cited *[curator knowledge]* |

### Decisions

1. **Species.** The tables give common names only. The species were assigned from the Peruvian common names *[curator knowledge]*: caimito as *Pouteria caimito* (in the Caribbean the name also denotes *Chrysophyllum cainito*) and huito as *Genipa americana*. All five are entered as direct matches, as for the other records from these tables. Authorities and families were not checked against Plants of the World Online (backlog item 7).
2. **Regions.** Soursop, pineapple, caimito and huito are listed under `amazonia` as lowland fruits. Sweet potato is listed under `andes`, as peanut is, although it is also grown in the lowlands; the region field allows one region per crop.
3. **Choice of row.** Sweet potato is the yellow-fleshed root (U 3), the only fresh sweet-potato row that also reports fibre and zinc; white (U 4) and purple (U 5) sweet potato are named in the food note. Pineapple is the generic row (C 69); the Golden, Hawaiian and Selva rows (C 164–C 166) are named in the food note. Piña Selva (C 166) was not used because it reports zero zinc and phosphorus.
4. **Gaps.** Components the tables do not report are left empty: zinc for caimito; fibre and zinc for huito. The tables report zero fat for sweet potato; the value carries the standard note. For caimito the tables print 24.00 mg niacin per 100 g, which is implausibly high; niacin is not a component of this dataset, and the components used are unaffected by any column shift that would explain it, but the row should be rechecked against the printed page.
5. **Energy check.** Soursop, pineapple and caimito are flagged for review by the energy check. With fibre counted at 0 kcal/g, as in the Peruvian tables, their reported energies lie 10.9 %, 10.8 % and 10.7 % below the general-factor recalculation, within the range already documented for these tables. Huito cannot be checked because the tables report no fibre.
6. **Names.** Only the Spanish names used by the tables are given. No Bolivian local names were added, because none was checked against a source.
7. **Not added.** No photographs were added.

## Curation of guava and cashew apple

**Date:** 11 December 2026
**Scope:** two foods added in version 0.10.0 by a scheduled curation run.
**Method:** composition values were taken from the Peruvian national tables (11th edn, 2023), read from the copy in the Instituto Nacional de Salud repository through a text-extraction tool, because direct downloads were blocked in the curation environment. Each row was extracted twice (as a raw line and as labelled column values); the two extractions agree, and each row passed the checks of the [methodology](methodology.md), Section 6.1. The soursop (C 22) and pineapple (C 69) rows were extracted in the same way as controls and agree with the existing records. Photographs were taken from Wikimedia Commons as 960 px thumbnails, viewed, resized to 720 px and converted to WebP; author and licence were read from each file's description page (wikitext).

| Crop | Species | Composition | Photograph | Evidence of occurrence or use |
|---|---|---|---|---|
| Guava | *Psidium guajava* L. (Myrtaceae) | Peruvian tables, C 23, 'Guayaba' | `File:Guava ID.jpg`, Sakurai Midori, CC BY-SA 2.0 JP | None cited *[curator knowledge]* |
| Cashew apple | *Anacardium occidentale* L. (Anacardiaceae) | Peruvian tables, C 44, 'Marañón' | `File:Cashew apple with nut - Caju.jpg`, Ben Tavener, CC BY 2.0 | None cited *[curator knowledge]* |

### Decisions

1. **Species.** The tables give common names only. Guava was assigned to *Psidium guajava* from 'Guayaba' and cashew apple to *Anacardium occidentale* from 'Marañón' *[curator knowledge]*; both are direct matches, as for the other records from these tables. Authorities and families were not checked against Plants of the World Online (backlog item 7).
2. **Food and edible part.** 'Marañón' is entered as the cashew apple, the swollen stalk that bears the nut, because the row's water content (87.9 g) is that of a fleshy fruit, not a nut. The schema has no category for a fruit stalk, so `edible_part` is `fruit`; the food description and note say what the food is.
3. **Choice of row.** Guava is the generic row (C 23); yellow guava with skin (C 24), pink guava (C 25) and green guava (C 26) are named in the food note. C 24 was not used because its energy (13 kcal) would make it the lowest-energy food, which the tests fix as camu-camu, and because its available carbohydrate (1.8 g) is far below the other guava rows.
4. **Regions.** Both are listed under `amazonia` as lowland fruits, as soursop and pineapple were in version 0.9.0; no source on their use in Bolivia is cited (backlog item 14).
5. **Gaps and values.** The tables report no zinc for cashew apple, so it is left empty. They report 3.00 mg iron per 100 g for cashew apple, high for a fresh fruit; the two extractions agree, and the value is entered as printed. Vitamin C is 108 mg per 100 g.
6. **Energy check.** Both are flagged for review by the energy check. With fibre counted at 0 kcal/g, as in the Peruvian tables, their reported energies lie 9.5 % (guava) and 10.0 % (cashew apple) below the general-factor recalculation, within the range already documented for these tables.
7. **Names.** Only the Spanish names used by the tables are given. No Bolivian local names were added, because none was checked against a source.
8. **Photographs.** The thumbnails were fetched through `commons.wikimedia.org/w/thumb.php` (width 960 px), because `upload.wikimedia.org` was not reachable from the curation environment. Accepted: `File:Guava ID.jpg` (whole guavas and halved pink-fleshed fruits at a market in Jakarta; licensed CC BY-SA 2.0 Japan and GFDL, used under CC BY-SA 2.0 JP) and `File:Cashew apple with nut - Caju.jpg` (two ripe cashew apples with their nuts on the tree, Bahia, Brazil; CC BY 2.0, from Flickr). Viewed and not chosen, without a defect: `File:2022-04-05 10 43 34 Guava cut in two pieces in the Franklin Farm section of Oak Hill, Fairfax County, Virginia.jpg` (a halved white-fleshed guava; less representative of the whole fruit) and `File:Cashew Brazil fruit 1.jpg` (a single cashew apple; portrait format). Downloaded and not viewed: `File:Psidium guajava (fruit).jpg` and `File:Anacardium occidentale-- Cashew apple and nut (30853573405).jpg`. None was rejected for showing the wrong species or part.

## Curation of photographs for eleven crops

**Date:** 11 December 2026
**Scope:** photographs for the eleven crops that had none, added in version 0.11.0 at the maintainer's request. No composition values or other record fields were changed.
**Method:** candidates were found with the Wikimedia Commons search API. Author and licence were read from each file's description page (extended metadata and wikitext). Thumbnails 960 px wide were fetched through `commons.wikimedia.org/w/thumb.php`, because `upload.wikimedia.org` was not reachable from the curation environment; each was viewed, then resized to 720 px wide and converted to WebP.

| Crop | Accepted file | Author | Licence | What it shows |
|---|---|---|---|---|
| Ñuña | `File:Popping beans (Phaseolus vulgaris).jpg` | Crops for the Future | CC BY-SA 3.0 | Dry ñuña seeds of several colours, Urubamba, Peru |
| Sacha inchi | `File:Plukenetia volubilis (Sacha Inchi) Euphorbiaceae Peru.png` | Michael Hermann | CC BY-SA 3.0 | Green, cut and dried capsules with seeds, INIA Pucallpa, Peru |
| Sweet potato | `File:Ipomoea batatas - Tubers.jpg` | Filo gèn' | CC BY-SA 4.0 | Storage roots with pale pink and purple skins |
| Soursop | `File:Annona muricata in Ste-Anne Guadeloupe (3).jpg` | Tournasol7 | CC BY 4.0 | A fruit on the tree |
| Camu-camu | `File:Fruto de Myrciaria dubia.jpg` | Túllio F | CC BY-SA 4.0 | Ripe fruits on the shrub, Rio Branco, Roraima, Brazil |
| Caimito | `File:Starr-140925-2018-Pouteria caimito-fruit-Pali o Waipio Huelo-Maui (24616024964).jpg` | Forest and Kim Starr | CC BY 3.0 US | Ripe yellow fruits on the tree, Maui |
| Huito | `File:Flickr - João de Deus Medeiros - Genipa americana.jpg` | João Medeiros | CC BY 2.0 | A fruit on the tree, Brasília |
| Passion fruit | `File:Passiflora Edulis Closed Fruit.jpg` | Alexander Klink | CC BY 3.0 | A ripe purple fruit (the purple form described by the USDA record) |
| Pineapple | `File:Ananas comosus fruit.jpg` | Craig Franklin | CC BY-SA 3.0 AU | A developing fruit on the plant, Brisbane |
| Prickly pear | `File:Hint inciri - Indian fig - Opuntia ficus-indica 01.JPG` | Zeynel Cebeci | CC BY-SA 4.0 | Ripe fruits on the cladodes, Mersin, Turkey |
| Cushuro | `File:Cushuro en Huaraz.jpg` | Cbrescia | CC BY-SA 4.0 | Fresh colonies at the market in Huaraz, Peru |

### Decisions

1. **Part and state shown.** Three photographs do not show the food exactly as described, and their alt text says what they show: sacha inchi (capsules with seeds, for a roasted seed), cushuro (fresh colonies, for the dehydrated alga) and pineapple (a fruit still developing on the plant). The sweet-potato photograph shows whole roots with skin; the record describes yellow-fleshed roots without skin.
2. **Rejected.** `File:Raw sweet potato.jpg` (the roots could not be identified with confidence as sweet potato); `File:Plukenetia volubilis MHNT.BOT.2008.1.41.jpg` (empty dried capsules, no seeds visible) and `File:Plukenetia volubilis fruits.JPG` (unripe fruits only); `File:Camu camu.jpg` (shrubs with mostly unripe fruit), `File:Camu-camu - Myrciaria dubia.jpg` (flowers), `File:Camu-camu.JPG` and `File:CAMU CAMU.jpg` (plants and stands without visible fruit); `File:Pouteria caimito MHNT.jpg` (seeds, not eaten); `File:Passiflora edulis fruit on white background.jpg` (yellow-fruited form, whereas the record describes the purple form); `File:Prickly pears.jpg` (a market display in Mexico whose fruits may belong to several *Opuntia* species).
3. **Viewed and not chosen, without a defect.** `File:Annona muricata fruit Beqa Fiji.jpg`, `File:Genipa americana (18803278680).jpg`, `File:Flickr - brewbooks - Ananas comosus - Pineapple (1).jpg`, `File:Pineapple fruit, April 2023.jpg` and `File:Heaps of ripe pineapples with crowns Khulna fruit market.jpg` (ripe fruits, but people or a busy scene dominate), `File:Opuntia ficus indica Spain.jpg` (cladodes with few fruits) and `File:Opuntia ficus-indica fruits Crete 01.JPG` (portrait format).
4. **Identification.** Species were checked against each file's description and categories and by eye; none was checked by a botanist. The sweet-potato licence is multi-licensed (GFDL and CC BY-SA 4.0 to 1.0) and is used under CC BY-SA 4.0.

## Scope extension to the Yungas and inter-Andean valleys

**Date:** 11 December 2026
**Scope:** a decision by the maintainer, recorded in version 0.12.0. No composition values changed.

1. **Scope.** The maintainer asked for fruits, vegetables and other crops of the Yungas and inter-Andean valleys, particularly Bolivian ones, and chose native crops only. Native means domesticated or traditionally harvested in the Andes or the adjacent South American lowlands before 1492. Faba bean, chia, avocado and papaya therefore stay under 'Candidates not added'. New records are listed under `andes`; the schema has no separate Yungas or valley region.
2. **Tests.** The tests that fixed the vegetable group to ají amarillo and rocoto, the first name in alphabetical order to achachairú, and the lowest-energy food to camu-camu were rewritten to check the behaviour (every filtered crop is a vegetable; names are in order; the first crop has the extreme value). Candidates rejected only for those tests (caigua, tumbo costeño, sancayo) may be reconsidered; mountain papaya and zapallo also had data problems, which still apply.
3. **Passion fruit.** The record's values (USDA SR Legacy, FDC ID 169108) describe the purple form, *P. edulis* f. *edulis*. The maintainer noted that in Bolivia *maracuyá* usually means the yellow form, so the Spanish name is now *maracuyá morado*; no raw-fruit record for the yellow form was found in the Peruvian tables (C 43 is juice) or in USDA SR Legacy. The photograph `File:Passiflora Edulis Closed Fruit.jpg` (a single wrinkled whole fruit that was hard to recognise) was replaced by `File:Passiflora Edulis Open Fruit2.jpg` (the same photographer's opened purple fruit; CC BY 3.0; author and licence read from the description page; viewed before use). `File:Passion fruit.jpg` (Challiyan, CC BY 3.0) was viewed and rejected because it shows a green-skinned fruit, not the purple form.

## Curation of caigua

**Date:** 11 December 2026
**Scope:** one food added in version 0.13.0 by a scheduled curation run, the first under the scope extension to the Yungas and inter-Andean valleys.
**Method:** composition values were taken from the Peruvian national tables (11th edn, 2023), read from the copy in the Instituto Nacional de Salud repository through a text-extraction tool, because direct downloads were blocked in the curation environment. The row was extracted twice (as a raw line and as labelled column values); the two extractions agree, and the row passed the checks of the [methodology](methodology.md), Section 6.1, that it reports. The soursop row (C 22) was extracted in the same way as a control and agrees with the existing record, which confirms the column order (zinc before iron). The photograph was taken from Wikimedia Commons as a 960 px thumbnail through `commons.wikimedia.org/w/thumb.php`, viewed, resized to 720 px and converted to WebP; author and licence were read from the file's description page (wikitext).

| Crop | Species | Composition | Photograph | Evidence of occurrence or use in Bolivia |
|---|---|---|---|---|
| Caigua | *Cyclanthera pedata* (L.) Schrad. (Cucurbitaceae) | Peruvian tables, B 22, 'Caigua' | `File:Cyclanthera pedata (caigua, stuffed cucumber), fruit (SaatPilot).jpg`, Steffen Bauer, CC BY 4.0 | National Research Council (1989, pp. 203–210): "the crop is cultivated from Mexico to Bolivia" and "grows prolifically in mountainous valleys up to 2,000 m elevation"; "Achocha is undoubtedly of South American origin" |

### Decisions

1. **Species and scope.** The tables give common names only. 'Caigua' was assigned to *Cyclanthera pedata*, the species to which National Research Council (1989) gives the names *achocha* and *caihua* *[curator knowledge for the assignment]*. The same source states its South American origin, so it meets the native rule of the [methodology](methodology.md), Section 1. It is listed under `andes` as a vegetable of the Andean valleys. The authority and family were not checked against Plants of the World Online (backlog item 7).
2. **Choice of row.** The generic row (B 22) was used. 'Caigua serrana' (B 23) was not used, because the table name does not show whether it is the same species or a highland form; both rows report neither fibre nor zinc. Caigua had been rejected in version 0.9.0 only because of the tests that fixed the vegetable group and the lowest-energy food; these tests were rewritten in version 0.12.0, and at 15 kcal per 100 g caigua is now the lowest-energy food.
3. **Gaps and checks.** The tables report neither available carbohydrate nor dietary fibre, so fibre is left empty and the carbohydrate and energy checks cannot run; zinc is not reported. The proximate sum is 100.0 g. With fibre unknown, the general-factor recalculation gives 17.0 kcal against the reported 15 kcal (13 % above, counting all carbohydrate as available); the check is not applied because fibre is unknown.
4. **Food.** The tables do not say whether the fruit is immature or mature; the record describes the fresh fruit, as the table does.
5. **Names.** *Achocha* and *caihua* are given as local names from National Research Council (1989), which calls *achocha* a Quechua word. The Bolivian spelling *achojcha* was not added, because it was not checked against a source.
6. **Photographs.** Accepted: `File:Cyclanthera pedata (caigua, stuffed cucumber), fruit (SaatPilot).jpg` (several pale-green fruits with soft spines on the vine; own work by Steffen Bauer, 17 November 2026, CC BY 4.0; the description names the species with authority). Viewed and not chosen, without a defect: `File:Fruto inmaduro de Achojcha.jpg` (a single immature fruit, portrait format) and `File:Cyclanthera pedata - Ačokča -4.jpg` (a single small young fruit). Downloaded and not viewed: `File:Cyclanthera pedata (Achuqcha).jpg`. Author and licence of the unchosen files were not read, because the Commons API refused repeated requests (HTTP 429) during the run.
7. **Other candidates.** Five other candidates were checked in this run and not added; they are listed under [candidates not added](#candidates-not-added): zapallo, chiclayo, tumbo costeño, sancayo and arazá. Only one food qualified, so fewer than five were added.

## Curation of broad bean, mandarin, sweet orange, avocado and papaya

**Date:** 11 December 2026
**Scope:** five foods added in version 0.14.0 by a scheduled curation run, with a scope decision.
**Method:** composition values were taken from the Peruvian national tables (11th edn, 2023), read from the copy in the Instituto Nacional de Salud repository through a text-extraction tool, because direct downloads were blocked in the curation environment. Each row was extracted twice (as a raw line and as labelled column values); the two extractions agree, and each row passed the checks of the [methodology](methodology.md), Section 6.1, that it reports. The soursop (C 22), pineapple (C 69) and ñuña (T 70) rows were extracted in the same way as controls and agree with the existing records. Photographs were taken from Wikimedia Commons as 960 px thumbnails through `commons.wikimedia.org/w/thumb.php`, viewed, resized to 720 px and converted to WebP; author and licence were read from each file's description page (wikitext and extended metadata).

| Crop | Species | Composition | Photograph | Evidence of occurrence or use in Bolivia |
|---|---|---|---|---|
| Broad bean | *Vicia faba* L. (Fabaceae) | Peruvian tables, T 49, 'Habas secas sin cáscara' | `File:Vicia faba seeds 20101107.jpg`, Batholith, public domain | Repository record of the Universidad Mayor de San Andrés, 'La comercialización del haba (Vicia Faba L.), como alternativa de desarrollo para el departamento de La Paz' (<https://repositorio.umsa.bo/handle/123456789/6181>; author and year not shown on the record page): "El haba se cultiva en las zonas altas (altiplano, cabeceras de valle)" |
| Mandarin | *Citrus reticulata* Blanco (Rutaceae) | Peruvian tables, C 40, 'Mandarina' | `File:Mandarins - whole and halved.jpg`, Ivar Leidus, CC BY-SA 4.0 | Romero-Condori et al. (2020), on grafting *mandarina criolla* at Río Blanco, Chulumani (Sud Yungas): "En los Yungas, entre los cítricos, se destacan la naranja y la mandarina"; "Las macroregiones con mayor producción de cítricos son los Yungas y el Chapare" |
| Sweet orange | *Citrus sinensis* (L.) Osbeck (Rutaceae) | Peruvian tables, C 48, 'Naranja' | `File:Oranges - whole-halved-segment.jpg`, Ivar Leidus, CC BY-SA 4.0 | Romero-Condori et al. (2020), as for mandarin; ABI (2017): "La naranja registra mayor producción en la macro región Yungas y Chapare" |
| Avocado | *Persea americana* Mill. (Lauraceae) | Peruvian tables, C 55, 'Palta' | `File:Persea americana fruit 2.JPG`, B.navez, CC BY-SA 3.0 | None cited *[curator knowledge]*; a SENASAG national fruit project document (undated) lists *palta* among traditional fruit crops but names no places |
| Papaya | *Carica papaya* L. (Caricaceae) | Peruvian tables, C 59, 'Papaya' | `File:Papaya - longitudinal section.jpg`, Ivar Leidus, CC BY-SA 4.0 | Mamani Pucho and Ticona Aliaga (2019), a field trial at Bajo Inicua, Palos Blancos (Alto Beni, Sud Yungas): "En Bolivia, se cultiva en toda la Región tropical Andino Amazónica y Amazónica" |

### Decisions

1. **Scope.** No native candidate qualified in this run: the Peruvian tables' groups A, B, C, D, T and U were listed, and every remaining row of a native species was already in the dataset, under 'Candidates not added', or a name whose species cannot be assigned; zapallo still needs the USDA record, which could not be opened. The maintainer's stored instructions for the scheduled run say that, when no other Bolivian food remains, other healthy and important crops of the Yungas and valleys should be included. This was read as admitting crops introduced after 1492 or domesticated outside the Andes, although the same instructions also exclude them; the later, specific instruction was followed, and the maintainer should confirm or reverse it. Each such record says in its taxonomy note that it is not native. Avocado, papaya and faba bean, earlier left under 'Candidates not added' pending a scope decision, are added on this basis.
2. **Choice of crops.** Five crops important in the Bolivian Yungas (mandarin, orange, papaya) and inter-Andean valleys (broad bean, avocado) were chosen; all are listed under `andes`. Peach was checked and not added (see [candidates not added](#candidates-not-added)). Banana and plantain were not considered, because the table rows name cultivars of hybrid *Musa* without a species that can be assigned unambiguously; grapes and other valley fruits remain candidates for later runs.
3. **Species.** The tables give common names only. The species were assigned by the curator from the common names *[curator knowledge]*. Sweet orange is entered as *Citrus sinensis*, because the schema's species pattern does not admit the hybrid sign; its taxonomy note gives *Citrus × sinensis*. Authorities and families were not checked against Plants of the World Online (backlog item 7).
4. **Choice of row.** Broad bean is the dry seed without seed coat (T 49), the only dry row that reports fibre and zinc, which makes it comparable with the other grain legumes; fresh beans (T 47), dry seeds with coat (T 48), cooked seeds (T 50) and flour (T 51) are named in the food note. Avocado is the generic row (C 55), as for guava and pineapple; the Fuerte (C 131), Hass (C 161) and cocktail (C 160) rows are named in the food note. C 131 reports fibre, but describes one cultivar and gives 10.6 g fibre per 100 g, high for avocado.
5. **Gaps and checks.** The avocado row reports neither available carbohydrate nor fibre, so fibre is left empty and the carbohydrate and energy checks cannot run; with all carbohydrate counted as available, the general-factor recalculation gives 141.7 kcal against the reported 130 kcal. Every proximate sum is 100.0 g. Mandarin, orange, papaya and broad bean are flagged for review by the energy check: with fibre counted at 0 kcal/g, as in the Peruvian tables, their reported energies lie 10.2 %, 11.4 %, 11.0 % and 5.4 % below the general-factor recalculation. Orange and papaya lie slightly beyond the largest difference documented so far for these tables (10.9 %, soursop); both extractions agree and the other checks pass, so the values are entered as printed.
6. **Names.** Only the Spanish names used by the tables are given (*haba*, *mandarina*, *naranja*, *palta*, *papaya*). No Quechua, Aymara or other Bolivian names were added, because none was checked against a source.
7. **Photographs.** Accepted: `File:Mandarins - whole and halved.jpg` and `File:Oranges - whole-halved-segment.jpg` (whole and halved fruits with a peeled segment; Ivar Leidus, CC BY-SA 4.0); `File:Papaya - longitudinal section.jpg` (a ripe fruit cut lengthwise; Ivar Leidus, CC BY-SA 4.0); `File:Vicia faba seeds 20101107.jpg` (dry seeds with their seed coats, whereas the record describes seeds without coat, as the alt text says; Batholith, public domain, PD-self); `File:Persea americana fruit 2.JPG` (two ripe dark-skinned fruits on the tree, Réunion; multi-licensed GFDL and CC BY-SA 3.0 to 1.0, used under CC BY-SA 3.0). Rejected: `File:Avocado with cross section edit.jpg` (licensed under GFDL 1.2 only, which the photograph rules do not allow) and `File:Orange fruit (Citrus × sinensis).jpg` (a single green, blemished fruit that is hard to recognise). Commons refused many API requests (HTTP 429) during the run, so other search results were not viewed.

## Curation of vitamin A, thiamine, riboflavin and niacin

**Date:** 21 December 2026
**Scope:** four vitamins added in version 0.15.0 to the 55 records with composition data (200 values), so that the vitamin content of each food can be compared beyond vitamin C.
**Method:** for the 44 records from the Peruvian tables, the published PDF was downloaded from the Instituto Nacional de Salud repository and each row was extracted twice, as a laid-out text line and as words placed in columns by their position under the unit row; the two extractions agree, and all 438 values already in the dataset for these rows equal the extracted values. For the 11 USDA records, the values were read from the SR Legacy CSV release (April 2018). See the [methodology](methodology.md), Section 6.1.

### Decisions

1. **Components.** Vitamin A, thiamine, riboflavin and niacin were added because both sources report them for most records. The Peruvian tables' folic-acid column is empty for 43 of the 44 rows used, so folate was not added; sodium, potassium and phosphorus were out of scope for this run.
2. **Vitamin A expressions.** The Peruvian tables report retinol equivalents (RE; β-carotene counted at one-sixth), and the USDA records report retinol activity equivalents (RAE; one-twelfth). The two are stored as separate components (`vitamin_a_re`, `vitamin_a_rae`) rather than converted, because three USDA records (groundcherries, elderberries and cranberry beans) give no carotenoid breakdown and a conversion would be a calculated value, not a reported one. For plant foods, which contain no retinol, RE = 2 × RAE; users comparing across sources must apply this conversion and say so. The `VITA_RAE` tagname follows the INFOODS convention for RAE *[not checked against the INFOODS tagname list in this run]*.
3. **Caimito niacin.** The caimito row (C 8) prints 24.00 mg niacin per 100 g, checked on a rendering of the page; the other fruits in the dataset report 0.27–4.56 mg. The value is entered as printed, with a note that it is implausible and possibly a misprint (backlog item 15).
4. **Zeros.** Zeros from the Peruvian tables carry the standard note (not present, or below the detection limit). USDA zeros carry a note chosen from the value's derivation code and number of data points: assumed zero (code Z), recorded without analytical data points (no data points), or reported as zero (analytical).
5. **Plausibility.** No plausibility check exists for vitamins beyond the unit maxima. Values other than caimito niacin were not screened against other sources; some differ markedly from USDA values for related foods (for example riboflavin in cassava, 0.41 mg against 0.048 mg in the USDA SR Legacy record for raw cassava, FDC ID 169985). Such differences may reflect cultivar, sample or method and are not corrected.
6. **Display.** The explorer lists the new components in the crop detail and in the composition table; no new sort options were added, because RE and RAE cannot be ranked together.

## Curation of huacatay, paico, mountain papaya, pea and grape

**Date:** 23 December 2026
**Scope:** five foods (68 values) added in version 0.16.0 by a scheduled curation run.
**Method:** the PDF of the Peruvian tables was downloaded from the Instituto Nacional de Salud repository (SHA-256 as in the [methodology](methodology.md), Section 6.1) and each row was extracted twice, as a laid-out text line and as words placed in columns by their position under the unit row. The two extractions agree in all 22 columns; the soursop (C 22) and avocado (C 55) rows were extracted as controls and equal the existing records. Photographs were taken from Wikimedia Commons, viewed, resized to 720 px and converted to WebP; author and licence were read from each file's description page.

| Crop | Species | Composition | Photograph | Evidence of origin |
|---|---|---|---|---|
| Huacatay | *Tagetes minuta* L. (Asteraceae) | B 48, 'Huacatay sin tallo' | `File:Tagetes minuta leaf.jpg`, Arthur Chapman, CC BY 2.0 | Jamali and Nasimi (2014), abstract: "a species native to southern South America, is used as a condiment" |
| Paico | *Dysphania ambrosioides* (L.) Mosyakin & Clemants (Amaranthaceae) | B 65, 'Paico' | `File:Hojas de Paico (Dysphania ambrosioides).jpg`, Pisofrix, CC BY-SA 4.0 | Park et al. (2012), abstract: "native to Central America, South America, and southern Mexico" |
| Mountain papaya | *Vasconcellea pubescens* A.DC. (Caricaceae) | C 132, 'Papaya arequipeña' | `File:Vasconcellea pubescens 359521187.jpg`, John Ocampo, CC BY 4.0 | Rifqi and Chasani (2024), abstract: "native to the Andean highlands" |
| Pea | *Pisum sativum* L. (Fabaceae) | T 2, 'Arveja, fresca sin vaina' | `File:Pea-shelled.JPG`, Potatohai, CC BY 3.0 | Not native; scope decision of version 0.14.0 |
| Grape | *Vitis vinifera* L. (Vitaceae) | C 96, 'Uva negra' | `File:Baga-cacho.jpg`, Fanerofito, CC BY-SA 4.0 | Not native; scope decision of version 0.14.0 |

### Decisions

1. **Native candidates first.** The 0.14.0 record states that no native row remained in group B. That was incomplete: huacatay and paico had not been assessed. They are herbs, entered as vegetables because the tables list them among vegetables. Achiote remains excluded: the tables list it under miscellaneous foods (group L), and no crop group fits it.
2. **Mountain papaya reconsidered.** It was rejected in 0.9.0 because it would fail the lowest-energy test, which no longer fixes a crop, and because its energy lies 15 % from the general-factor recalculation. The tables calculate energy with food-specific Atwater factors (Table 4; fruits: 3.36, 8.37 and 3.60 kcal/g), which give 17.7 kcal from the row's available carbohydrate against the printed 17 kcal (72 kJ, or 17.2 kcal). Neither reason still applies. The row reports no calcium, zinc, thiamine, riboflavin or niacin.
3. **Introduced crops.** No other native candidate qualified, so pea and grape were added under the 0.14.0 scope decision, which the maintainer has not yet confirmed explicitly (backlog item 16).
4. **Choice of row.** Paico is the whole-herb row (B 65), because the leaf row (B 115) reports no iron and prints 77.29 mg niacin. Pea is the fresh seed, the form shown in the photograph; it is the only fresh food among the grain legumes, so per-100 g comparisons with dry seeds need the dry-matter basis. Grape is 'uva negra', because 'uva borgoña' (C 94) may be a *Vitis labrusca* hybrid *[curator knowledge]*.
5. **Paico vitamin A.** B 65 prints 3 µg RE, whereas B 115 prints 506 µg for the leaves. The value is entered as printed, with a note that it is implausibly low (backlog item 17).
6. **Energy check.** Paico, mountain papaya, pea and grape are flagged for review. With fibre counted at 0 kcal/g, their energies lie 20 %, 13 %, 4 % and 11 % below the general-factor recalculation. For paico the tables' own factors for vegetables reproduce the printed value (40.7 against 41 kcal).
7. **Species and names.** The tables give common names only; the species were assigned by the curator *[curator knowledge]*. Authorities and synonyms were not checked against Plants of the World Online (backlog item 7).
8. **Bolivia.** No source on the use of these foods in Bolivia could be opened: the journal and herbarium sites found by web search are blocked in the curation environment. None is cited (backlog item 14).
9. **Sources.** The three articles concern plant pathology and morphology; they support only the short statements on origin and use, which were compared with the abstracts held by Crossref.
10. **Photographs.** Rejected: `File:PAPAYA.jpg`, filed on Commons under *Vasconcellea pubescens* but apparently showing *Carica papaya*; `File:Huacatay.jpg`, a seedling in a pot.

## Curation of tomato, onion, garlic, carrot and mango

**Date:** 24 December 2026
**Scope:** five foods (75 values) added in version 0.17.0 by a scheduled curation run.
**Method:** as for version 0.16.0: the same PDF of the Peruvian tables (same SHA-256), two independent extractions that agree in all 22 columns, and two control rows (soursop, C 22; caigua, B 22) that equal the existing records. Photographs were taken from Wikimedia Commons, viewed, resized to 720 px and converted to WebP; author and licence were read from each file's description page.

| Crop | Species | Composition | Photograph |
|---|---|---|---|
| Tomato | *Solanum lycopersicum* L. (Solanaceae) | B 79, 'Tomate' | `File:Tomato je.jpg`, Softeis, CC BY-SA 3.0 |
| Onion | *Allium cepa* L. (Amaryllidaceae) | B 29, 'Cebolla de cabeza' | `File:Closeup view of onion collection.jpg`, Vivo78, CC0 1.0 |
| Garlic | *Allium sativum* L. (Amaryllidaceae) | B 13, 'Ajo sin cáscara' | `File:3 Garlics.jpg`, Felipe Gabaldón, CC BY 2.0 |
| Carrot | *Daucus carota* L. (Apiaceae) | B 85, 'Zanahoria' | `File:Carrot bunches.jpg`, Jeffery Martin, CC0 1.0 |
| Mango | *Mangifera indica* L. (Anacardiaceae) | C 41, 'Mango' | `File:Mangos - single and halved.jpg`, Ivar Leidus, CC BY-SA 4.0 |

### Decisions

1. **Scope.** No further native candidate qualified: zapallo still needs the USDA record (the API's shared demonstration key was again over its limit), and the others listed under [candidates not added](#candidates-not-added) lack an identifiable species or a source. The five crops are introduced and rest on the 0.14.0 scope decision, not yet confirmed by the maintainer (backlog item 16). Twelve of the 67 crops have now been added on that basis.
2. **Choice of crops.** They were chosen as widely grown valley or Yungas crops *[curator knowledge]*. No source on their cultivation in Bolivia could be opened (backlog item 14).
3. **Tomato.** Razifard et al. (2020), abstract, describe a semidomesticated form (var. *cerasiforme*) in South America and full domestication in Mesoamerica as the earlier view, and report that many cultivated traits arose in the South American form. The record says that tomato is not an Andean domesticate and cites this history in a note.
4. **Choice of row.** The generic row was used for each crop; named cultivars and forms are listed in the food notes. The onion row does not state the bulb colour, and the photograph shows red onions. The garlic values describe peeled cloves, and the photograph shows whole and opened bulbs.
5. **Crop group.** Carrot, onion and garlic are entered as vegetables, as in the tables (group B), although carrot is a root.
6. **Energy check.** All except carrot and mango lie more than 13 % below the general-factor recalculation with fibre at 0 kcal/g (garlic and onion 15 %, tomato 14 %; mango 10 %, carrot 8 %). The tables' own factors reproduce the printed values within 1 kcal, so they are entered as printed.
7. **Species and names.** The tables give common names only; the species were assigned by the curator *[curator knowledge]* and not checked against Plants of the World Online (backlog item 7).
8. **Photographs.** Rejected: `File:Bright red tomato and cross section.jpg` and `File:Mango and cross sections.jpg` (licensed only under GFDL 1.2 or a non-commercial licence).

## Curation of barley, taro, fig and quince

**Date:** 24 December 2026
**Scope:** four foods (60 values) added in version 0.18.0 by a scheduled curation run.
**Method:** as for version 0.16.0: the same PDF of the Peruvian tables, two independent extractions that agree in all 22 columns, and two control rows (soursop, C 22; cassava, U 36) that equal the existing records. Photographs were taken from Wikimedia Commons, viewed, resized to 720 px and converted to WebP; author and licence were read from each file's description page.

| Crop | Species | Composition | Photograph |
|---|---|---|---|
| Barley | *Hordeum vulgare* L. (Poaceae) | A 12, 'Cebada con cáscara' | `File:Barley Seeds with Husk.jpg`, Sanjay Acharya, CC BY-SA 4.0 |
| Taro | *Colocasia esculenta* (L.) Schott (Araceae) | U 28, 'Pituca o taro' | `File:Taro Root, Eddoe or Colocasia Esculenta.jpg`, စာကလေး, CC0 1.0 |
| Fig | *Ficus carica* L. (Moraceae) | C 27, 'Higo negro' | `File:Figs (Closeup).jpeg`, Dmitri Popov, CC BY-SA 3.0 |
| Quince | *Cydonia oblonga* Mill. (Rosaceae) | C 47, 'Membrillo' | `File:Quinces (22282176435).jpg`, madras91, CC BY 2.0 |

### Decisions

1. **Scope.** No further native candidate qualified. The four crops are introduced and rest on the 0.14.0 scope decision, not yet confirmed by the maintainer (backlog item 16). Sixteen of the 71 crops have now been added on that basis.
2. **Four, not five.** Wheat, banana, grapefruit and beetroot were checked and not added (see [candidates not added](#candidates-not-added)); no weaker candidate was used to reach five.
3. **Taro reconsidered.** It was rejected in 0.9.0 as an Asian crop outside the scope; the 0.14.0 decision admits such crops.
4. **Choice of row.** Barley is the grain with husk (A 12), the least processed row; it is not the form usually eaten, and the processed rows are named in the food note. Fig is the only fresh fig row.
5. **Importance.** The crops were chosen as crops of the highlands, valleys and Yungas *[curator knowledge]*; no source on their cultivation in Bolivia could be opened (backlog item 14).
6. **Energy check.** All four are flagged for review. With fibre counted at 0 kcal/g, their energies lie 3 % (barley), 6 % (taro), 10 % (fig) and 11 % (quince) below the general-factor recalculation, within the range documented for these tables.
7. **Species and names.** The tables give common names only; the species were assigned by the curator *[curator knowledge]* and not checked against Plants of the World Online (backlog item 7).

## Curation of zapallo, loche squash, walusa, strawberry and chickpea

**Date:** 24 December 2026
**Scope:** five foods (75 values) added in version 0.19.0 by a scheduled curation run.
**Method:** the three Peruvian rows were extracted as for version 0.16.0: the same PDF, two independent extractions that agree in all 22 columns, and one control row (soursop, C 22) that equals the existing record. The two USDA records were read from the FoodData Central API search endpoint and compared with a copy of the preceding release, SR28 (npm package `fda-nutrient-database`); cherimoya (NDB 09062) and passion fruit (NDB 09231) served as controls and equal the existing records in all 15 components. The stored values were then compared with the source files by script. Photographs were taken from Wikimedia Commons, viewed, resized to 720 px and converted to WebP; author and licence were read from each file's description page.

| Crop | Species | Composition | Photograph |
|---|---|---|---|
| Zapallo | *Cucurbita maxima* Duchesne (Cucurbitaceae) | USDA FDC ID 168475 (NDB 11489), 'Squash, winter, hubbard, raw' | `File:Cucurbita maxima corte de camote de valor comercial - pulpa cavidad seminal semillas.jpg`, Zorka Ostojic Espinoza, CC BY 2.0 |
| Loche squash | *Cucurbita moschata* Duchesne (Cucurbitaceae) | Peruvian tables, B 88, 'Zapallo loche' | `File:Butternut squash.jpg`, Tiia Monto, CC BY-SA 4.0 |
| Walusa | *Xanthosoma sagittifolium* (L.) Schott (Araceae) | USDA FDC ID 169401 (NDB 11991), 'Yautia (tannier), raw' | `File:White yautia at Church Fruit Farm BK NYC.jpg`, Wil540 art, CC BY 4.0 |
| Strawberry | *Fragaria* × *ananassa* Duchesne ex Rozier (Rosaceae) | Peruvian tables, C 18, 'Fresa' | `File:Fragaria × ananassa.JPG`, Alpsdake, CC BY-SA 3.0 |
| Chickpea | *Cicer arietinum* L. (Fabaceae) | Peruvian tables, T 44, 'Garbanzo' | `File:Chickpeas 2.jpg`, Tiia Monto, CC BY-SA 4.0 |

### Decisions

1. **Scope.** Three crops meet the native rule. *C. maxima* was domesticated in South America (López-Anido, 2021, abstract), and loche is a pre-Columbian squash of the northern coast of Peru (Saldaña et al., 2024, abstract of a preprint, not peer reviewed). Walusa was treated as native to tropical South America *[curator knowledge]*. Strawberry and chickpea are introduced and rest on the 0.14.0 scope decision, not yet confirmed by the maintainer (backlog item 16); eighteen of the 76 crops have now been added on that basis. Strawberry has one South American parent, *F. chiloensis* (Hancock et al., 2010, abstract).
2. **Zapallo reconsidered.** The candidate had waited since 0.13.0 for its USDA record, which could be read in this run. It describes hubbard squash sold in the United States; the species matches, the variety does not, and the food note says so. The Peruvian zapallo rows remain unused for the reasons given in earlier versions.
3. **USDA precision.** The API's search endpoint returns three significant figures. For walusa it gives 73.1 g water and 23.6 g carbohydrate, where the SR28 copy gives 73.06 g and 23.63 g. The API values were entered, because the API is the primary record. The detail endpoint could not be read (request limit; backlog item 18).
4. **Walusa vitamin A.** USDA reports 0 µg RAE but 5 µg β-carotene, which is about 0.4 µg RAE; the zero carries its own note instead of the standard one.
5. **Loche photograph.** No photograph of loche was found on Commons. The photograph shows butternut squash, which USDA assigns to the same species; the alt text and the food note say so (backlog item 19).
6. **Names.** *Walusa* as the Bolivian name of *X. sagittifolium* and the Bolivian use of the five crops are *[curator knowledge]*; no source could be opened (backlog item 14). The species of strawberry and chickpea were assigned from the common names in the tables *[curator knowledge]*.
7. **Energy check.** Zapallo and walusa pass. With fibre counted at 0 kcal/g, the reported energies of the Peruvian rows lie 3 % (chickpea), 10 % (strawberry) and 14 % (loche squash) below the general-factor recalculation. All three are reproduced within 1 kcal by the food-specific factors of the tables (legumes, fruit and vegetables respectively) applied to available carbohydrate.

## Curation of sanky, fig-leaf gourd, giant granadilla, lettuce and watermelon

**Date:** 24 December 2026
**Scope:** five foods (68 values) added in version 0.20.0 by a scheduled curation run.
**Method:** as for version 0.16.0: the same PDF of the Peruvian tables, two independent extractions that agree in all 22 columns, and one control row (soursop, C 22) that equals the existing record. The stored values were then compared with the table rows by script. Photographs were taken from Wikimedia Commons, viewed, resized to 720 px and converted to WebP; author and licence were read from each file's description page.

| Crop | Species | Composition | Photograph |
|---|---|---|---|
| Sanky | *Corryocactus brevistylus* (K.Schum. ex Vaupel) Britton & Rose (Cactaceae) | C 140, 'Sancayo' | `File:Sankyinte.jpg`, Perunatural, CC BY-SA 4.0 |
| Fig-leaf gourd | *Cucurbita ficifolia* Bouché (Cucurbitaceae) | B 40, 'Chiclayo, calabaza' | `File:Гарбуз фіголистковий Cucurbita ficifolia - плоди.jpg`, Zenon Sych, CC BY-SA 4.0 |
| Giant granadilla | *Passiflora quadrangularis* L. (Passifloraceae) | C 88, 'Tumbo costeño' | `File:Badea.jpg`, Fibonacci, CC BY-SA 3.0 |
| Lettuce | *Lactuca sativa* L. (Asteraceae) | B 55, 'Lechuga redonda' | `File:Lettuce (4988502260).jpg`, Dwight Sipler, CC BY 2.0 |
| Watermelon | *Citrullus lanatus* (Thunb.) Matsum. & Nakai (Cucurbitaceae) | C 83, 'Sandia' | `File:Watermelons.jpg`, Steve Evans, CC BY 2.0 |

### Decisions

1. **Sanky reconsidered.** It was rejected in 0.13.0 because no source on its occurrence in Bolivia was found. Section 1 of the methodology requires such a source for Amazonian foods, not for crops of the Andes, and prefers but does not require it for Andean crops; loche squash was added on the same reading in 0.19.0. The plant grows in the Andes of Peru, where communities eat the fruit (Rojas et al., 2018, abstract). It is mainly harvested rather than bred *[curator knowledge]*, which the native rule allows.
2. **Fig-leaf gourd and giant granadilla reconsidered.** Both were rejected in 0.13.0 only because a native origin could not be shown (giant granadilla also for its missing fibre and zinc, which is no bar: such gaps are left empty in other records). The 0.14.0 scope decision admits crops of the valleys and Yungas that are not native. Moreno-Quiroga et al. (2023, abstract) call *C. ficifolia* native to Mesoamerica and grown from Mexico to South America. The place of domestication of *P. quadrangularis* is not established, and its taxonomy note says so.
3. **Scope.** Four of the five crops rest on the 0.14.0 scope decision, not yet confirmed by the maintainer (backlog item 16); twenty-two of the 81 crops have now been added on that basis.
4. **Importance.** The four were chosen as crops of the valleys and Yungas *[curator knowledge]*; no source on their cultivation in Bolivia could be opened (backlog item 14).
5. **Cabbage left out.** White cabbage (B 31) would be the second Brassicaceae crop and fails the search test that expects maca alone (`tests/catalogue.test.mjs`); curation runs may not change tests. The same test blocks every other Brassicaceae crop (backlog item 20). *Resolved in version 0.30.0.*
6. **Gaps.** The tables report no calcium, zinc, thiamine, riboflavin or niacin for sanky and no fibre or zinc for giant granadilla.
7. **Energy check.** Against general factors with fibre counted at 0 kcal/g, the reported energies lie 10 % (watermelon) to 22 % (lettuce) lower. All five are reproduced within 1 kcal by the food-specific factors of the tables (fruit or vegetables) applied to available carbohydrate, or to total carbohydrate for giant granadilla, whose available carbohydrate is not reported.
8. **Species and names.** The tables give common names only; the species were assigned by the curator *[curator knowledge]*.

## Curation of annatto, cocona, oats, cowpea and cucumber

**Date:** 24 December 2026
**Scope:** five foods (71 values) added in version 0.21.0 by a scheduled curation run.
**Method:** as for version 0.16.0: the same PDF of the Peruvian tables, two independent extractions that agree in all 22 columns, and one control row (soursop, C 22) that equals the existing record. The stored values were then compared with the table rows by script. Photographs were taken from Wikimedia Commons, viewed, resized to 720 px and converted to WebP; author and licence were read from each file's description page. The passages cited from the four papers below were read in the full text held by the PubMed Central open-access collection.

| Crop | Species | Region | Composition | Photograph |
|---|---|---|---|---|
| Annatto | *Bixa orellana* L. (Bixaceae) | Amazonia | L 1, 'Achiote seco' | `File:Achiote Urucu.jpg`, Grupo Colombio, CC BY-SA 3.0 |
| Cocona | *Solanum sessiliflorum* Dunal (Solanaceae) | Amazonia | C 16, 'Cocona' | `File:Cocona.JPG`, Dtarazona, public domain |
| Oats | *Avena sativa* L. (Poaceae) | Andes | A 7, 'Avena, hojuela cruda' | `File:Haferflocken.jpg`, MarkusHagenlocher, CC BY-SA 3.0 |
| Cowpea | *Vigna unguiculata* (L.) Walp. (Fabaceae) | Andes | T 20, 'Frejol castilla' | `File:BlackEyedPeas.JPG`, Toby Hudson, CC BY-SA 3.0 |
| Cucumber | *Cucumis sativus* L. (Cucurbitaceae) | Andes | B 67, 'Pepinillo sin cáscara' | `File:ARS cucumber.jpg`, Stephen Ausmus, USDA ARS, public domain |

### Decisions

1. **Annatto reconsidered.** It was rejected in 0.9.0 because no crop group fitted a condiment seed. The vegetable group is now labelled 'Vegetable or condiment' and holds huacatay and paico, so it fits. The species is native to South America, 'more specifically of the Amazon region' (Vilar et al., 2014), and the Chácobo of Beni, Bolivia, use the seeds as food (Paniagua-Zambrana, Bussmann et al., 2017).
2. **Cocona reconsidered.** It was rejected because no source on its occurrence in Bolivia was found. Kaunda and Zhang (2019, Table 1) list Bolivia in its distribution. This is a single table entry that cites a CABI datasheet, so the evidence is weaker than for annatto and says nothing about use as food; a specimen from Pando (New York Botanical Garden, record 335038) appears in search results but could not be opened.
3. **Oats, cowpea and cucumber** rest on the 0.14.0 scope decision, not yet confirmed by the maintainer (backlog item 16); twenty-five of the 86 crops have now been added on that basis. Unlike most earlier additions of this kind, each has a source for Bolivia: oats among the European crops of Aymara communities of the Altiplano (Cocarico et al., 2026), cowpea and cucumber as food of the Chácobo in Beni (Paniagua-Zambrana, Bussmann et al., 2017). The sources describe the Altiplano and the lowlands, not the Yungas and valleys; growing there is *[curator knowledge]*.
4. **Oats are a processed form.** The tables list oats only as flakes or packaged products. Row A 7 (raw flakes) was used, and the food description says so.
5. **Gaps.** The tables report no fibre or zinc for annatto and cocona.
6. **Energy check.** Against general factors with fibre counted at 0 kcal/g, the reported energies of annatto and oats agree within 2 %; cowpea lies 5 % and cucumber 14 % lower, and both are reproduced within 1 kcal by the food-specific factors of the tables (legumes, vegetables) applied to available carbohydrate. The check cannot run for annatto and cocona in the dataset, because fibre is not reported.
7. **Species and names.** The tables give common names only; the species were assigned by the curator *[curator knowledge]*.

## Curation of carambola, tamarind, celery, parsley and basil

**Date:** 24 December 2026
**Scope:** five foods (74 values) added in version 0.22.0 by a scheduled curation run.
**Method:** as for version 0.16.0: the same PDF of the Peruvian tables, two independent extractions that agree in all 22 columns, and one control row (soursop, C 22) that equals the existing record. The stored values were then compared with the table rows by script. Photographs were taken from Wikimedia Commons, viewed, resized to 720 px and converted to WebP; author and licence were read from each file's description page. The cited passages were read in the full text held by the PubMed Central open-access collection.

| Crop | Species | Composition | Photograph |
|---|---|---|---|
| Carambola | *Averrhoa carambola* L. (Oxalidaceae) | C 102, 'Carambola' | `File:Carambola cut.jpg`, Fibonacci, CC BY-SA 3.0 |
| Tamarind | *Tamarindus indica* L. (Fabaceae) | C 85, 'Tamarindo' | `File:A tamarind fruit.jpg`, Sridhar Rao, CC BY-SA 4.0 |
| Celery | *Apium graveolens* L. (Apiaceae) | B 17, 'Apio, tallo sin hojas' | `File:Celery 1.jpg`, Lombroso, public domain |
| Parsley | *Petroselinum crispum* (Mill.) Fuss (Apiaceae) | B 68, 'Perejil sin tallo' | `File:20170126Petroselinum crispum1.jpg`, AnRo0002, CC0 1.0 |
| Basil | *Ocimum basilicum* L. (Lamiaceae) | B 14, 'Albahaca sin tallo' | `File:Basil leaves.jpg`, Paul Goyette, CC BY-SA 2.0 |

### Decisions

1. **Scope.** The names of all vegetable, fruit, root and legume rows of the tables were read again, and no further native candidate qualified. The five crops are introduced and rest on the 0.14.0 scope decision, which the maintainer confirmed on 24 December 2026; thirty of the 91 crops have now been added on that basis.
2. **Sources for Bolivia.** Celery, parsley and basil are listed among the medicinal plants of San Pablo de Huacareta, in the valleys of Chuquisaca (Quiroga, Meneses and Bussmann, 2012); the study does not describe them as food. Carambola and tamarind are recorded as food of the Chácobo in Beni (Paniagua-Zambrana, Bussmann et al., 2017), which is lowland; growing in the Yungas and valleys is *[curator knowledge]*.
3. **Two slips in the Huacareta table.** It gives *Apium graveolens* the local name 'Perejil' (parsley) and marks *Petroselinum crispum* as native. The scientific names were followed, and both crops are treated as introduced *[curator knowledge]*. The evidence for celery is therefore weaker.
4. **Tamarind.** The table name states neither part nor state. The water content (31.4 g per 100 g) fits the pulp of the ripe pod, and the food note says so.
5. **Celery part.** The dataset has no term for leaf stalks; they are entered as `leaf`, and the description names the stalks.
6. **Photograph rejected.** `File:Au marché - persil.JPG` is titled parsley, but the leaves look like coriander.
7. **Gaps.** The tables report no niacin for carambola.
8. **Energy check.** Against general factors with fibre counted at 0 kcal/g, the reported energies lie 10 % (tamarind) to 21 % (parsley) lower. All five are reproduced within 1 kcal by the food-specific factors of the tables (fruit or vegetables) applied to available carbohydrate.
9. **Species and names.** The tables give common names only; the species were assigned by the curator *[curator knowledge]*.

## Curation of rice, ginger and turmeric

**Date:** 24 December 2026
**Scope:** three foods (42 values) added in version 0.23.0 by a scheduled curation run.
**Method:** as for version 0.16.0: the same PDF of the Peruvian tables, two independent extractions that agree in all 22 columns, and one control row (soursop, C 22) that equals the existing record. The turmeric name is printed on separate lines from its values, so the shared row code and the two printed lines of the name were also checked by eye. The stored values were then compared with the table rows by script. Photographs were taken from Wikimedia Commons, viewed, resized to 720 px (rice also cropped) and converted to WebP; author and licence were read from each file's description page.

| Crop | Species | Composition | Photograph |
|---|---|---|---|
| Rice | *Oryza sativa* L. (Poaceae) | A 3, 'Arroz blanco corriente' | `File:Long grain rice.jpg`, Gaurav Dhwaj Khadka, CC BY-SA 4.0 |
| Ginger | *Zingiber officinale* Roscoe (Zingiberaceae) | B 111, 'Kión sin cáscara' | `File:Ingwer 2 fcm.jpg`, Frank C. Müller, CC BY-SA 3.0 |
| Turmeric | *Curcuma longa* L. (Zingiberaceae) | L 3, 'Azafrán de raíz, cúrcuma o palillo fresco, sin cáscara' | `File:Curcuma longa roots.jpg`, Simon A. Eugster, CC BY-SA 3.0 |

### Decisions

1. **Three, not five.** Coconut, plantain, lentil, spinach, coriander, melon and pomegranate were also checked and not added (see [candidates not added](#candidates-not-added)). No native candidate qualified. The three crops rest on the 0.14.0 scope decision; 33 of the 94 crops have now been added on that basis.
2. **Rice.** Paniagua-Zambrana, Bussmann et al. (2017), full text, report that rice has become the staple food of the Chácobo of Beni. That is lowland evidence. A search excerpt of the full text of Rüegg et al. (2025) also names rice among the crops that farmers of Alto Beni, in the Yungas foothills, grow to eat and sell; the full text could not be opened, so the record does not cite it for this. The row is raw white rice, entered as `dry`.
3. **Ginger and turmeric.** Rüegg et al. (2025) name both as high-value crops combined with cacao in a 15-year trial in Bolivia. Only the abstract, as deposited with Crossref, could be read; it does not state where in Bolivia the trial lies. The Chácobo study also records ginger as food.
4. **Gaps and zeros.** The tables report no fibre for rice and no fibre or zinc for turmeric, so these are left empty. Vitamin A in rice and turmeric, vitamin C in turmeric and riboflavin in ginger are printed as zero and carry the standard zero note.
5. **Energy check.** It cannot run for rice and turmeric without fibre. With all carbohydrate counted as available, their reported energies lie 3 % above and 6 % below the general-factor recalculation. Ginger is flagged for review; with fibre counted at 0 kcal/g it lies 4 % lower, and the tables' factors for other roots reproduce it (48.9 against 49 kcal).
6. **Turmeric photograph.** It shows ground turmeric beside the fresh rhizome; the values are for the fresh rhizome only.
7. **Species and names.** The tables give common names only; the species were assigned by the curator *[curator knowledge]*.
8. **Evidence for two earlier crops.** Coconut was left out because its only Bolivian source is from the lowlands. Carambola and tamarind (version 0.22.0) rest on the same kind of evidence; whether to keep them is open for the maintainer (backlog item 22).

## Curation of banana, plantain, lemon, peach and wheat

**Date:** 24 December 2026
**Scope:** five foods (74 values) added in version 0.24.0, and two walusa values corrected.
**Method:** the SR Legacy records were read from the FoodData Central detail endpoint with a personal API key supplied by the maintainer, which is stored outside the repository. Each was compared by script with a separate read through the search endpoint (rounded to three significant figures) and, except plantain, with a copy of the preceding release, SR28 (npm package `fda-nutrient-database`), which gives identical values. Cherimoya (FDC ID 173953) served as the control and equals the existing record in all 15 components. The stored values were then compared with the detail records by script. Photographs were taken from Wikimedia Commons, viewed, resized to 720 px (plantain also cropped) and converted to WebP; author and licence were read from each file's description page.

| Crop | Species (as named by USDA) | Composition | Photograph |
|---|---|---|---|
| Banana | *Musa acuminata* Colla (Musaceae) | FDC ID 173944, 'Bananas, raw' | `File:Bananas white background DS.jpg`, Augustus Binu, CC BY-SA 3.0 |
| Plantain | *Musa* × *paradisiaca* L. (Musaceae) | FDC ID 168215, 'Plantains, green, raw' | `File:Plantains.jpg`, Daegis, CC BY-SA 3.0 |
| Lemon | *Citrus limon* (L.) Osbeck (Rutaceae) | FDC ID 167746, 'Lemons, raw, without peel' | `File:Lemon.jpg`, André Karwath, CC BY-SA 2.5 |
| Peach | *Prunus persica* (L.) Batsch (Rosaceae) | FDC ID 169928, 'Peaches, yellow, raw' | `File:Autumn Red peaches.jpg`, Jack Dykinga, USDA ARS, public domain |
| Wheat | *Triticum aestivum* L. (Poaceae) | FDC ID 168890, 'Wheat, hard red winter' | `File:Wheat grain.jpg`, Denis Bastianelli, CIRAD, CC BY 3.0 |

### Decisions

1. **Why USDA.** The Peruvian rows for these crops name no species (banana, lemon, wheat), appear shifted (peach) or print a doubtful zero for vitamin C (plantain). The USDA records avoid each problem but describe foods sold in the United States, so they match by species, not by place.
2. **Scope.** The five crops are introduced and rest on the 0.14.0 scope decision; 38 of the 99 crops have now been added on that basis.
3. **Banana and plantain.** Tejerina et al. (1997), abstract only, report both in the Chapare, the humid lowland at the foot of the Andes in Cochabamba *[curator knowledge]*. The banana note refers to Cavendish clones; USDA does not name a cultivar.
4. **Green plantain.** Of two raw records, green (168215) was chosen because all its measured components are marked analytical, whereas fibre in the yellow record (169130) is imputed. The green record gives no vitamin A, so it is left empty; the yellow one gives 56 µg RAE.
5. **Lemon and peach.** Quiroga et al. (2012) record both as medicinal plants in Huacareta: the lemon fruit is eaten, but only the leaves of peach are used. The evidence for peach as a food crop there is therefore indirect.
6. **Wheat.** Cocarico et al. (2026) name wheat among the European introductions to Aymara farming; that is the Altiplano, not the Yungas or valleys. No source names the class grown in Bolivia. Hard red winter was chosen because its fibre is not marked as imputed. Zero vitamin A is a rounded value (5 µg β-carotene), and zero vitamin C has no data points; both carry notes.
7. **Energy check.** Only lemon is flagged. USDA uses factors specific to lemon (3.36, 8.37 and 2.48 kcal/g for protein, fat and total carbohydrate), which reproduce the reported value (29.3 against 29 kcal).
8. **Walusa and zapallo.** The detail records were read (backlog item 18). Zapallo equals the stored record. Walusa water and total carbohydrate had been rounded by the search endpoint and are corrected to 73.06 and 23.63 g.

## Curation of grapefruit, apple, pear, apricot and beetroot

**Date:** 24 December 2026
**Scope:** five foods (75 values) added in version 0.25.0.
**Method:** the SR Legacy records were read from the FoodData Central detail endpoint and compared by script with a separate read through the search endpoint (rounded to three significant figures) and with a copy of SR28 (npm package `fda-nutrient-database`). All three agree. Cherimoya (FDC ID 173953) served as the control and equals the existing record in all 15 components. Every proximate sum is within 0.01 g of 100 g, and all five records pass the energy check. Photographs were taken from Wikimedia Commons, viewed, resized to at most 720 px and converted to WebP; author and licence were read from the Commons API.

| Crop | Species (as named by USDA) | Composition | Evidence for Bolivia | Photograph |
|---|---|---|---|---|
| Grapefruit | *Citrus paradisi* Macfad. (Rutaceae) | FDC ID 174673, 'Grapefruit, raw, pink and red, all areas' | Piepenstock and Céspedes S. (2018, p. 131): cacao plots of the Yungas; also p. 92, Amazon | `File:Grapefruits - whole-halved-segments.jpg`, Ivar Leidus, CC BY-SA 4.0 |
| Apple | *Malus domestica* Borkh. (Rosaceae) | FDC ID 171688, 'Apples, raw, with skin' | Same source, p. 100: a main perennial crop of the valleys; also p. 105 | `File:Red Apple.jpg`, Abhijit Tembhekar, CC BY 2.0 |
| Pear | *Pyrus communis* L. (Rosaceae) | FDC ID 169118, 'Pears, raw' | Same source, p. 105: a grower in Camargo | `File:Pears.jpg`, Keith Weller, USDA ARS, public domain |
| Apricot | *Prunus armeniaca* L. (Rosaceae) | FDC ID 171697, 'Apricots, raw' | Same source, p. 105: the same grower, as *albarillos* | `File:Apricots.jpg`, Fir0002, CC BY-SA 3.0 |
| Beetroot | *Beta vulgaris* L. (Amaranthaceae) | FDC ID 169145, 'Beets, raw' | Fundación AGRECOL Andes (2020a): a main vegetable of family farms in Cercado, Cochabamba | `File:Beets-Bundle.jpg`, Evan-Amos, CC0 1.0 |

### Decisions

1. **Scope.** No native candidate qualified (see decision 6), so the five crops rest on the 0.14.0 scope decision for introduced crops, which the maintainer confirmed on 24 December 2026. 43 of the 104 crops have now been added on that basis. With prickly pear, which predates the rule, 44 crops are not native to the region or have an unresolved origin, and 60 are native or traditionally harvested there.
2. **Page numbers.** They are the printed ones; the PDF page is one higher. The page of the 2020 article is not numbered.
3. **Grapefruit.** The source gives only the common name *toronja*, which can also mean pomelo (*Citrus maxima*) *[curator knowledge]*. The composition record is certain about the species; the evidence for Bolivia is a match by common name.
4. **Pear and apricot.** Both rest on one grower's list: "durazno, tuna, uva, ciruelo, albarillos, higo pera, manzana y otros". A comma appears to be missing between *higo* (fig) and *pera* (pear); the list was read as two fruits. This is the weakest evidence of the five, and a second source should be found (backlog item 24). *Albarillo* is a common name of *Prunus armeniaca*, seen only in a web search excerpt.
5. **Beetroot.** The Peruvian row (U 31) prints a doubtful 51.78 mg vitamin C; the USDA record gives 4.9 mg and is used instead.
6. **Native candidates.** Pitanga and macambo were searched again. Search excerpts name Bolivia as part of their range, but no source on their use there could be opened (`dialnet.unirioja.es`, `api.gbif.org` and `www.ebi.ac.uk` are blocked in the curation environment). Copoazú is named by the diagnostic (pp. 92–93) but still has no composition record.
7. **Imputed values.** USDA reports no data points for vitamin A in any of the five records, and several apricot and beetroot values have no derivation code. They are entered as reported.

### Documents read from www.agrecolandes.org

Later runs skip these. Requests were at least 20 seconds apart, as `robots.txt` asks.

| Document | Read | Use |
|---|---|---|
| [Diagnóstico de producción ecológica en Bolivia](https://www.agrecolandes.org/wp-content/uploads/2019/02/diagnostico-produccion-ecologica_final.pdf) (2018) | Whole text searched by crop name; passages on pp. 40, 92–93, 100–102, 105, 120–121 and 129–131 read | Grapefruit, apple, pear and apricot. Also evidence for later use: p. 131 names *carambola*, *limones*, *naranja*, *papaya*, *guayaba* and *plátano* in the Yungas; p. 129 names soybean, coconut, *maracuyá*, annatto, *pacay* and peanut in the Chapare; p. 130 rice, maize, cassava, *waluza*, tomato, *zapallo*, pineapple, cacao, papaya and watermelon in the Yungas; p. 100 names potato, barley, wheat, maize, broad bean, pea, peach and grape in the valleys; p. 105 plum (*ciruelo*); p. 40 chia (Santa Cruz, Chuquisaca) and sesame (La Paz, Santa Cruz) |
| [Sistemas agroforestales y prácticas agroecológicas](https://www.agrecolandes.org/wp-content/uploads/2019/01/SISTEMAS-AGROFORESTALES-opt.pdf) (Boletín Temático 2, 2019) | Searched by crop name; p. 5 read | Not cited. A table of species recommended for the valleys of Vinto names apple, peach, chard, celery, parsley and others |
| [Éxito en la implementación de parcelas agroforestales en Vinto](https://www.agrecolandes.org/exito-en-la-implementacion-de-parcelas-agroforestales-en-vinto-a-5-anos-de-iniciado-el-trabajo/) | Searched by crop name | Not cited. Names apple, peach and prickly pear in Vinto |
| [Fortalecimiento de capacidades productivas, SPG Cercado](https://www.agrecolandes.org/fortalecimiento-de-capacidades-productivas-y-de-comercializacion-en-familias-de-agricultores-ecologicos-del-spg-cercado/) (2020) | Crop list read | Beetroot; radish (from version 0.30.0). Also names chard, celery, pea, onion, lettuce, rocoto (*locoto*), potato and carrot |
| [Puntos de venta de producción ecológica en la zona Sur](https://www.agrecolandes.org/se-estableceran-puntos-de-venta-de-produccion-ecologica-en-la-zona-sur-de-cochabamba/) (2019) | Read in full | Swiss chard and spinach. Also names lettuce, celery, cucumber, *quilquiña*, *zapallo*, tomato, green beans and *carote* |
| [Productores y consumidores ecológicos: dos caminos por encontrarse](https://www.agrecolandes.org/productores-y-consumidores-ecologicos-dos-caminos-por-encontrarse/) (2018, from the magazine LEISA) | Passages on crops read | For later use: organic output identified in Cochabamba includes ginger, turmeric, anise, papaya, orange, peach, avocado, strawberry, *tumbo*, pea, broad bean, onion, tomato, lettuce, spinach and carrot |
| [Entrega de equipamiento para visibilización de productos frescos](https://www.agrecolandes.org/entrega-de-equipamiento-para-visibilizacion-de-productos-frescos-sin-agroquimicos/) (2019) | Read in full | Bell pepper and melon; also tomato, onion, grape, mango and watermelon (0.28.0). For later use: crops sold by municipality. Pojo: tomato, rocoto, pea, *achojcha* (caigua), peach, apple; Tiraque: potato, broad bean, pea, onion; Comarapa: strawberry, peach, plum, cucumber, tomato; Totora: potato, wheat, maize; Vila Vila: sweet potato, lemon, papaya |
| [Agricultura familiar campesina del trigo, Totora](https://www.agrecolandes.org/wp-content/uploads/2022/01/Agricultura-familiar-campesina-del-trigo-peq.pdf) (Fundación TIERRA, 2021) | Searched by crop name; pp. 7, 11, 14 and 15 read | Linseed (p. 15) and barley (p. 14). For later use: p. 14 says wheat, maize and potato predominate in the valleys of Totora, and names rice, maize, plantain or banana, cassava and citrus in its Yungas. The species *Triticum aestivum* appears only in the reference list |
| [Taller de huertos urbanos](https://www.agrecolandes.org/taller-de-huertos-urbanos-usando-botellas-pet/) (2023) and [Consumidores de BOLSALUDABLE](https://www.agrecolandes.org/consumidores-de-bolsaludable-visitan-museo-del-maiz-y-degustan-productos/) (2022) | Read | Coriander: taught in a workshop and used in a sauce; not evidence of a crop. The second also names *tomate de árbol* and *capulí* or *uchuba* |
| Recipe book, vegetable cards, school-garden and healthy-eating booklets, organic-broth leaflet, market study, *25 Años* (2026) and *Volver a la Madre Tierra* | Searched by crop name | Not cited. Eggplant appears only in a recipe and a list of purple vegetables |
| [Feria Sabatina de BOLSALUDABLE](https://www.agrecolandes.org/feria-sabatina-de-bolsaludable-una-opcion-semanal-saludable-y-educativa/) (2023) | Read | Leek |
| [Agroecología y arboricultura social](https://www.agrecolandes.org/agroecologia-y-arboricultura-social-para-hacer-frente-a-la-crisis-climatica/) (GreenMarked, 2022) | Read as far as the results section | Lime, avocado and cherimoya, all named by species. Also names *Citrus limon*, *C. aurantiifolia* and *C.* × *limonia* |
| [Feria de San Juan Bautista, Pasorapa](https://www.agrecolandes.org/organizaciones-economicas-ecologicas-de-seibas-y-quinori-brillan-en-la-feria-de-san-juan-bautista-del-municipio-de-pasorapa/) (2025) | Product list read | Caigua (*achojcha*), sweet potato, ulluco (*papalisa*) and *lacayote* preserve. For later use: lettuce, parsley, celery, chard, onion, orange, cherimoya, tomato, potato, maize and wheat |
| [Helada afecta a la agricultura familiar periurbana](https://www.agrecolandes.org/helada-afecta-a-la-agricultura-familiar-periurbana-en-cochabamba/) (2020) | Passage on the crops read | Broccoli (from version 0.30.0). For later use: other crops damaged by frost in peri-urban Cochabamba include cherimoya, strawberry, guava, lemon, potato, pea, rocoto, lettuce, bell pepper and caigua |
| [16 Feria Estacional](https://www.agrecolandes.org/la-16-feria-estacional-da-la-bienvenida-al-invierno-con-productos-ecologicos-acreditados/) (2025) | One passage read | For later use: *pacay*, lettuce, tomato, carrot and lemons sold by producers |
| Site searches for *pitanga*, *pitahaya* and *airampo* | – | No results |
| [5ta. Feria de la Agricultura Urbana y Periurbana](https://www.agrecolandes.org/se-realizo-con-exito-5ta-feria-de-la-agricultura-urbana-y-periurbana-en-cochabamba/) (2022) | Read in full | Cauliflower. For later use: lettuce, broccoli, onion, potato, beetroot and chard sold by producers; quinoa and cañihua from Oruro |
| [Feria Elemental](https://www.agrecolandes.org/cochabamba-vibro-con-la-feria-elemental/) (2026) | Read in full | Pomegranate. For later use: apple and avocado sold by the same producer from Aiquile |
| Site searches for *alcachofa* and *pepinillo* | – | No results |
| [Feria Estacional, 20th](https://www.agrecolandes.org/feria-estacional-promueve-el-consumo-de-temporada-y-la-solidaridad-entre-productores-y-consumidores/) (2026) | Read to the closing remarks | Kale, rocket, thyme and sweet granadilla. For later use: lettuce, lemon and *tumbo* |
| ["Pequeña gran feria"](https://www.agrecolandes.org/pequena-gran-feria-impulsando-a-agricultores-acreditados-con-spg-y-a-pequenos-emprendedores/) (2022) | Product list read | Fig, quince and carrot. For later use: tomato, lettuce, beetroot, peach and apple |
| [15a Feria Estacional](https://www.agrecolandes.org/la-15a-feria-estacional-dio-la-bienvenida-al-otono-con-productos-saludables-y-agroecologicos/) (2025); [5ta Feria Productiva de la Miel, Totora](https://www.agrecolandes.org/totora-vivio-su-5ta-feria-productiva-de-la-miel-gastronomica-y-cultural/) (2026) | One passage read | For later use: caigua, lettuce and celery (2025); tomato, apple, carrot, caigua, parsley and *zapallo* from the Ecotinkuy association of Totora (2026) |
| Site searches for *cebollín*, *zapallito*, *almendra*, *romero*, *col rizada* and *rabanito* | – | Nothing further usable |
| Site searches for *espárrago*, *centeno*, *arándano*, *níspero*, *nuez*, *hierba luisa*, *garbanzo* and *berro* | – | One page (13 November 2023) mentions a family farm that grew raspberry and planned blueberry; nothing on the others |
| [Consumidores de productos agroecológicos tienen dos ferias más a su alcance](https://www.agrecolandes.org/consumidores-de-productos-agroecologicos-tienen-dos-ferias-mas-a-su-alcance/) (2023) | Read in full | Courgette (*zucchini*). For later use: beetroot and carrot |
| [Día de campo, OTB Villa Montenegro](https://www.agrecolandes.org/dia-de-campo-organizado-con-los-vecinos-de-la-otb-villa-montenegro/) (2025) | Passage on the harvest read | Garlic (leaf). For later use: carrot, cucumber, tomato and caigua harvested on family plots in Tirani, Cochabamba |
| Site searches for *nabo*, *hinojo*, *girasol*, *escarola*, *eneldo*, *mostaza*, *vainita*, *acelga* and *col china* | – | Only *escarola* and *acelga* led to the articles above; the rest gave nothing usable |
| Site searches for *algarrobo*, *motacú*, *gualusa*, *palmito*, *mejorana*, *sorgo*, *ciruela*, *kiwi*, *chayote* and *frambuesa* | – | Only *frambuesa* gave a crop: raspberry grown on a family farm (13 November 2023) |
| [Consumidores de BOLSALUDABLE visitan museo del maíz](https://www.agrecolandes.org/consumidores-de-bolsaludable-visitan-museo-del-maiz-y-degustan-productos/) (2022) | Read in full | Tree tomato and cape gooseberry. For later use: celery, chard, spinach, *tumbo* and coriander served at a tasting |
| Site searches for *acerola*, *macadamia*, *yaca*, *vainilla*, *pimienta* and *uchuva* | – | Nothing found |
| Site searches for *verdolaga*, *morera*, *cereza*, *caqui*, *achicoria*, *ciboulette*, *jamaica* and *pecana* | – | Only *jamaica*: a 2021 article on the Feicobol fair names jam made with *flor de Jamaica* (roselle), without saying where the plant is grown, so it was not added |
| [Construir un futuro compartido](https://www.agrecolandes.org/construir-un-futuro-compartido-para-todas-las-formas-de-vida/) (Alem, 2022) | Read in full | Yacón and achira |
| Site searches for *huacataya*, *yacón*, *achira*, *ulupica*, *lacayote*, *saúco*, *chilto* and *pasacana* | – | Only *yacón*, *achira* and *lacayote*, in the articles listed in this table |
| [Revalorizar las semillas nativas](https://www.agrecolandes.org/revalorizar-las-semillas-nativas-para-que-sean-parte-de-nuestro-consumo-diario/) (2022) | Read in full | Purple maize and kiwicha. For later use: bitter potatoes for *chuño* |
| [Décimo día de campo, Ucuchi](https://www.agrecolandes.org/consumidores-de-bolsaludable-participan-en-el-decimo-dia-de-campo-en-ucuchi-apoyando-la-produccion-ecologica-de-frutillas-y-promoviendo-una-alimentacion-saludable/) (2024) | Passage on the crop read | Strawberry. For later use: onion, lettuce, broad bean and pea |
| [Capacitaciones en SPG](https://www.agrecolandes.org/capacitaciones-en-spg-impulsan-el-etiquetado-de-productos-ecologicos-de-montana-en-peru-y-bolivia/) (2023) | Passage on Bolivia read | Names purple-maize *api*, popped amaranth, *muña* and *quilquiña* as mountain products |
| [Lazos de bienestar con consumidores](https://www.agrecolandes.org/seguimos-fortaleciendo-nuestros-lazos-de-bienestar-con-consumidores-de-bolsaludable/) (2023); [1ra. Feria de productores agroforestales, Vinto](https://www.agrecolandes.org/1ra-feria-de-productores-agroforestales-generando-oportunidades-para-familias-de-agricultores-rurales/) (2022) | One passage of each read | Strawberry in Ucuchi and processed purple maize in Vinto; stronger sources used |
| Site searches for *frutilla*, *mandarina*, *maíz morado*, *amaranto*, *pallar*, *guanábana*, *muña* and *naranjilla* | – | Strawberry, purple maize and amaranth in the articles listed in this table; *muña* without a species; nothing on the others |
| Site searches for *quirquiña*, *paico*, *papaya de monte*, *feria de semillas*, *Chapare frutas* and *Yungas* | – | No new evidence for a crop |
| Site searches for *culantro*, *ñame*, *porongo* and *poroto* | – | Nothing found |

## Curation of chia and sesame

**Date:** 24 December 2026
**Scope:** two foods (29 values) added in version 0.26.0, at the maintainer's request.
**Method:** as for version 0.25.0: the FoodData Central detail record, the search endpoint and a copy of SR28 agree for both foods, and the cherimoya control equals the existing record in all 15 components. Both proximate sums are within 0.01 g of 100 g. The photographs were viewed before use.

| Crop | Species (as named by USDA) | Composition | Evidence for Bolivia | Photograph |
|---|---|---|---|---|
| Chia | *Salvia hispanica* L. (Lamiaceae) | FDC ID 170554, 'Seeds, chia seeds, dried' | Piepenstock and Céspedes S. (2018, p. 40): certified in Santa Cruz and Chuquisaca, 2014 | `File:Salvia hispanica seeds.jpg`, MaRoKa, CC0 1.0 |
| Sesame | *Sesamum indicum* L. (Pedaliaceae) | FDC ID 170150, 'Seeds, sesame seeds, whole, dried' | Same source and page: certified in La Paz and Santa Cruz, 2014 | `File:Sesame Seeds 20201029-NRCS-LSC-0243 (50674030426).jpg`, U.S. Department of Agriculture, public domain |

### Decisions

1. **Test.** `tests/catalogue.test.mjs` expected a search for 'oleaginosa' to return exactly Brazil nut, cacao and sacha inchi. On 24 December 2026 the maintainer approved rewriting it. It now checks that the search returns the whole oilseed group and nothing else, whatever crops the group holds.
2. **Scope.** Neither crop is native: chia was domesticated in Mesoamerica and sesame in the Old World *[curator knowledge]*. 45 of the 106 crops now rest on the 0.14.0 scope decision; with prickly pear, 46 are introduced or of unresolved origin and 60 are native or traditionally harvested.
3. **Region.** The 0.14.0 rule lists such crops under `andes`. The source places most of the production in the eastern lowlands (Chiquitanía, pp. 120–127), and names Chuquisaca and La Paz only as departments. The records therefore do not describe either crop as important in the Yungas or valleys.
4. **Zeros and gaps.** Sesame vitamin A is a rounded zero (5 µg β-carotene) and carries a note; vitamin C is a reported zero with four data points. Chia has no vitamin A value in RAE and is left empty.
5. **Few samples.** Chia water and ash rest on one data point each, and most of its minerals and vitamins on two or three.

## Curation of Swiss chard and spinach

**Date:** 24 December 2026
**Scope:** two foods (30 values) added in version 0.27.0, and a Bolivian source added to five existing records.
**Method:** as for version 0.25.0: the FoodData Central detail record, the search endpoint and a copy of SR28 agree for both foods, and the cherimoya control equals the existing record in all 15 components. Both proximate sums equal 100 g. The photographs were viewed before use, resized to 720 px and converted to WebP.

| Crop | Species (as named by USDA) | Composition | Evidence for Bolivia | Photograph |
|---|---|---|---|---|
| Swiss chard | *Beta vulgaris* L. (Amaranthaceae) | FDC ID 169991, 'Chard, swiss, raw' | Fundación AGRECOL Andes (2019b): grown for market by a women producers' group in Cochabamba | `File:Acelgas.jpg`, Arturo3, CC BY-SA 4.0 |
| Spinach | *Spinacia oleracea* L. (Amaranthaceae) | FDC ID 168462, 'Spinach, raw' | Same source | `File:Spinach leaves.jpg`, Nillerdk, CC BY 3.0 |

### Decisions

1. **Why USDA.** The Peruvian chard row (B 1) prints a doubtful iron value, and the tables hold two spinach rows (B 44, B 45) with no basis for choosing between them. The USDA records avoid both problems but describe foods sold in the United States.
2. **Two records for one species.** Chard and beetroot are both *Beta vulgaris*. They are separate records because different parts are eaten and their composition differs greatly (vitamin A: 306 against 2 µg RAE).
3. **Part eaten.** USDA does not say whether chard stalks are included. The record says so.
4. **Scope.** Neither crop is native. 47 of the 108 crops now rest on the 0.14.0 scope decision; with prickly pear, 48 are introduced or of unresolved origin and 60 are native or traditionally harvested.
5. **Yungas source for five crops.** Piepenstock and Céspedes S. (2018, p. 131) name *carambola*, *limones*, *naranja*, *papaya* and *guayaba* in cacao plots of the Yungas. Carambola therefore no longer rests on a lowland source alone. The source gives common names only; *limones* may include limes *[curator knowledge]*, so the lemon note quotes the word. *Plátano* was not used, because in Bolivia it may mean banana or plantain *[curator knowledge]*.
6. **Native candidates.** None qualified. *Quilquiña* (*Porophyllum* sp.), named in the same 2019 source, has no record in either composition database. A search of the AGRECOL site for *ajipa* returned nothing.

## Curation of bell pepper, melon, leek and anise

**Date:** 24 December 2026
**Scope:** four foods (60 values) added in version 0.28.0, and a Bolivian source added to five existing records.
**Method:** for the three USDA foods, the FoodData Central detail record, the search endpoint and a copy of SR28 agree, and the cherimoya control equals the existing record in all 15 components. For melon, a text extraction and a position-based extraction of the Peruvian tables agree in all 22 columns, as they do for the control row (soursop, C 22). The photographs were viewed before use, resized to 720 px (bell pepper and leek also cropped) and converted to WebP.

| Crop | Species | Composition | Evidence for Bolivia | Photograph |
|---|---|---|---|---|
| Bell pepper | *Capsicum annuum* L. (Solanaceae) | FDC ID 170427, 'Peppers, sweet, green, raw' | Fundación AGRECOL Andes (2019a): sold by producers from Comarapa, Saipina and Omereque | `File:Green Bell Pepper.jpg`, Gaurav Dhwaj Khadka, CC BY-SA 4.0 |
| Melon | *Cucumis melo* L. (Cucurbitaceae) | Peruvian tables, C 45, 'Melón' | Same source: Omereque and Vila Vila | `File:Honeydew.jpg`, Roman K., public domain |
| Leek | *Allium ampeloprasum* L. (Amaryllidaceae) | FDC ID 169246, 'Leeks, (bulb and lower leaf-portion), raw' | Fundación AGRECOL Andes (2023b): offered by organic producers at a weekly fair in Cochabamba | `File:Leeks in a bundle.jpg`, Jeffery Martin, CC0 1.0 |
| Anise | *Pimpinella anisum* L. (Apiaceae) | FDC ID 171316, 'Spices, anise seed' | Alem et al. (2018): 13 % of the organic spice output identified in Cochabamba | `File:Aniseed p1160018.jpg`, David Monniaux, CC BY-SA 3.0 |

### Decisions

1. **Bell pepper: which record.** The Peruvian red-pepper row (B 69) has a doubtful vitamin A value. USDA names the species for the green record but not for the red one (170108), so the green record was used. The Bolivian source does not state the colour.
2. **Melon: which record.** The Peruvian row was preferred because it is regional and complete. The tables print no species, but *melón* denotes *Cucumis melo* *[curator knowledge]*. Vitamin A is 3 µg RE, against 169 µg RAE for orange-fleshed cantaloupe (FDC ID 169092), so a pale-fleshed melon was chosen for the photograph. That the row describes a pale-fleshed type is an inference, and the record words it as such.
3. **Anise: imputed components.** USDA lists no analytical data points for fibre, vitamins A and C, thiamine, riboflavin and niacin in anise seed. The record says so. The Peruvian row (L 16) is itself marked as imputed.
4. **Anise: rejected photograph.** `File:L'anis vert produit à Djirataoua,Maradi. 01.jpg` is labelled *Pimpinella anisum* but shows yellow umbels and thread-like leaves, as in dill or fennel; anise has white flowers *[curator knowledge]*.
5. **Energy check.** Melon and anise are flagged. The Peruvian tables count no energy from fibre. For anise, USDA uses 2.9 kcal/g for total carbohydrate, which reproduces the reported value (337 kcal).
6. **Evidence.** The 2019 fair list names the products that producers of seven municipalities offer; it does not say that every item is grown there. Comarapa and Saipina lie in the department of Santa Cruz *[curator knowledge]*. The study by Alem et al. covers the department of Cochabamba, which includes lowlands, and spices make up less than 1 % of the output it identified.
7. **Scope.** None of the four is native. 51 of the 112 crops now rest on the 0.14.0 scope decision; with prickly pear, 52 are introduced or of unresolved origin and 60 are native or traditionally harvested.

## Curation of lime, pomelo and peppermint

**Date:** 24 December 2026
**Scope:** three foods (45 values) added in version 0.29.0, and a Bolivian source added to five existing records.
**Method:** as for version 0.25.0: the FoodData Central detail record, the search endpoint and a copy of SR28 agree for all three foods, and the cherimoya control equals the existing record in all 15 components. The photographs were viewed before use, resized to 720 px and converted to WebP.

| Crop | Species (as named by USDA) | Composition | Evidence for Bolivia | Photograph |
|---|---|---|---|---|
| Lime | *Citrus* × *latifolia* (Yu.Tanaka) Tanaka (Rutaceae) | FDC ID 168155, 'Limes, raw' | GreenMarked (2022): trees given to farming communities around Cochabamba | `File:Starr-130504-4383-Citrus latifolia-Tahitian lime fruit-Hawea Pl Olinda-Maui (25092330352).jpg`, Forest and Kim Starr, CC BY 3.0 US |
| Pomelo | *Citrus maxima* (Burm.) Merr. (Rutaceae) | FDC ID 167754, 'Pummelo, raw' | Quiroga et al. (2012): fruit eaten as a remedy in Huacareta, Chuquisaca | `File:Pomelo fruit.jpg`, Ivar Leidus, CC BY-SA 4.0 |
| Peppermint | *Mentha* × *piperita* L. (Lamiaceae) | FDC ID 173474, 'Peppermint, fresh' | Quiroga et al. (2012): *hierba buena*, leaves used in infusions in Huacareta | `File:Mentha piperita - Pfefferminze.jpg`, Simon Eugster, CC BY-SA 3.0 |

### Decisions

1. **Species match.** All three Bolivian sources name the same species or hybrid as the USDA record. For peppermint this settles the earlier doubt over *hierbabuena*, whose Peruvian row (B 47) names no species.
2. **Few analytical data.** USDA gives analytical data points only for water, zinc and vitamin C in lime, and none for protein, fat, ash, fibre, thiamine, riboflavin and niacin in pomelo. Both records say so.
3. **Weight of the evidence.** The lime source reports trees planted, not harvests. The Huacareta study records medicinal plants; it says most introduced species were cultivated in home gardens or fields, although some, such as oregano, were bought.
4. **Names.** In Spanish, *pomelo* may also mean grapefruit *[curator knowledge]*, so the Spanish card is headed *Pampelmusa*. The Huacareta study identifies its *pomelo* as *Citrus maxima*.
5. **Cherimoya.** GreenMarked (2022) calls cherimoya native to the Bolivian Andes. That statement is not repeated, because a study of 1,765 accessions suggests a Mesoamerican origin (Larranaga et al., 2017; abstract only read). The record now carries a note. The crop is still counted as native or traditionally harvested; the maintainer may wish to reclassify it.
6. **Energy check.** Only lime is flagged. USDA uses 2.48 kcal/g for the total carbohydrate of lime, as it does for lemon, which reproduces the reported value (30 kcal).
7. **Scope.** None of the three is native. 54 of the 115 crops now rest on the 0.14.0 scope decision; with prickly pear, 55 are introduced or of unresolved origin and 60 are native or traditionally harvested.

## Curation of cabbage, broccoli and radish

**Date:** 24 December 2026
**Scope:** three foods (45 values) added in version 0.30.0, and the search test that had blocked them.
**Method:** as for version 0.25.0: the FoodData Central detail record, the search endpoint and a copy of SR28 agree for all three foods, and the cherimoya control equals the existing record in all 15 components. The photographs were viewed before use, resized to 720 px and converted to WebP.

| Crop | Species | Composition | Evidence for Bolivia | Photograph |
|---|---|---|---|---|
| Cabbage | *Brassica oleracea* var. *capitata* L. (Brassicaceae); USDA writes 'Capitata Group' | FDC ID 169975, 'Cabbage, raw' | Fundación AGRECOL Andes (2019a): sold by producers from Comarapa at a fair in Cochabamba | `File:Cabbage.jpg`, Bill Tarpenning (USDA), public domain |
| Broccoli | *Brassica oleracea* var. *italica* Plenck (Brassicaceae) | FDC ID 170379, 'Broccoli, raw' | Fundación AGRECOL Andes (2020b): among family-farm crops around Cochabamba damaged by frost | `File:Broccoli in a firm of West Bengal 01.jpg`, Pinakpani, CC BY-SA 4.0 |
| Radish | *Raphanus sativus* L. (Brassicaceae) | FDC ID 169276, 'Radishes, raw' | Fundación AGRECOL Andes (2020a): a main vegetable of family farms in Cercado, Cochabamba | `File:Radish.jpg`, Felixphoto, public domain |

### Decisions

1. **Search test.** The maintainer agreed on 24 December 2026 to the rewriting of the test. It had required a search for 'brassicaceae' to return maca only, which was true of the data at the time but was not the behaviour to protect. It now requires the search to return every crop of that family, maca included, and nothing else. With the family removed from the searched text, the new test fails, as it should.
2. **USDA rather than the Peruvian tables.** The tables have rows for cabbage (B 31) and broccoli (B 21), read by two methods that agree. They print 1.1 g and 1.3 g fat, against 0.10 g and 0.37 g in the USDA records, which rest on analytical data and name the plant. The Peruvian fat values appear too high *[curator knowledge]*. They may still describe local produce better. *Corrected in version 0.31.0:* this record first said that no Peruvian row for radish was found, but there is one (B 73, 'Rabanitos'; 95.1 g water, 0.8 g protein, 1.6 g fibre, 18.6 mg vitamin C). It is close to the USDA record, which is kept for the same definition of parts as the other two crops.
3. **Species.** The Bolivian sources give only the common names *repollo*, *brócoli* and *rábano*, which are taken as unambiguous *[curator knowledge]*. The authorities of the two varieties are also *[curator knowledge]*.
4. **Edible part.** Broccoli is a flower head, so `flower` was added to the values allowed for `edible_part`. No existing record changes.
5. **Turnip not added.** See the candidates below.
6. **Energy check.** Radish is flagged: USDA uses 3.84 kcal/g for its total carbohydrate, which reproduces the reported value (16 kcal). Cabbage and broccoli pass.
7. **Scope.** None of the three is native. 57 of the 118 crops now rest on the 0.14.0 scope decision; with prickly pear, 58 are introduced or of unresolved origin and 60 are native or traditionally harvested.

## Curation of soybean, coconut, cauliflower and pomegranate

**Date:** 24 December 2026
**Scope:** four foods (60 values) added in version 0.31.0, a Bolivian source added to five existing records, and one correction.
**Method:** as for version 0.28.0: the FoodData Central detail record, the search endpoint and a copy of SR28 agree for the three USDA foods, and the cherimoya control equals the existing record in all 15 components. For soybean, two extractions of the Peruvian tables agree in all 22 columns, as they do for the control row (soursop, C 22). The photographs were viewed before use, resized to 720 px and converted to WebP.

| Crop | Species | Composition | Evidence for Bolivia | Photograph |
|---|---|---|---|---|
| Soybean | *Glycine max* (L.) Merr. (Fabaceae) | Peruvian tables, T 36, 'Frejol soya' | Piepenstock and Céspedes S. (2018, p. 129): grown by farmers in the Chapare | `File:CSIRO ScienceImage 3272 Soybeans.jpg`, Amy Wilson, CSIRO, CC BY 3.0 |
| Coconut | *Cocos nucifera* L. (Arecaceae) | FDC ID 170169, 'Nuts, coconut meat, raw' | The same page | `File:Coconut on white background.jpg`, Filo gèn', CC BY-SA 4.0 |
| Cauliflower | *Brassica oleracea* var. *botrytis* L. (Brassicaceae); USDA writes 'Botrytis Group' | FDC ID 169986, 'Cauliflower, raw' | Fundación AGRECOL Andes (2022d): offered by organic producers at an urban farming fair in Cochabamba | `File:Chou-fleur 02.jpg`, Coyau, CC BY-SA 3.0 |
| Pomegranate | *Punica granatum* L. (Lythraceae) | FDC ID 169134, 'Pomegranates, raw' | Fundación AGRECOL Andes (2026a): sold by a producer from Aiquile at a fair in Cochabamba | `File:Pomegranate fruit - whole and piece with arils.jpg`, Ivar Leidus, CC BY-SA 4.0 |

### Decisions

1. **Choice of table.** The Peruvian row is used for soybean: it is complete, and the USDA record names no species. USDA is used for coconut, because the Peruvian row (C 14) reports no fibre; for cauliflower, to match cabbage and broccoli (Peruvian row B 38); and for pomegranate, because the Peruvian row (C 19) does not state the part and prints 0.6 g fibre against 4.0 g for the whole arils.
2. **Coconut reconsidered.** It was left out in 0.23.0 because the only Bolivian source was from the lowlands. The page now cited places it in the Chapare, which that report treats with the Yungas.
3. **Species.** The Bolivian sources give common names only. *Soya*, *coco*, *coliflor* and *granada* are taken as unambiguous *[curator knowledge]*.
4. **Existing records.** Cassava, pineapple, walusa and zapallo now cite p. 130 of the same report, on the farming system of the Yungas, and pea cites the crop list of Fundación AGRECOL Andes (2020a). The page names *zapallo* without a species. Passion fruit (*maracuyá*, p. 129) was not updated, because in Bolivia the name usually means the yellow form, whereas the record describes the purple one.
5. **Energy check.** Soybean is flagged, because the Peruvian tables count no energy for fibre. The three USDA foods pass.
6. **Scope.** None of the four is native. 61 of the 122 crops now rest on the 0.14.0 scope decision; with prickly pear, 62 are introduced or of unresolved origin and 60 are native or traditionally harvested. Introduced crops are now the majority.

## Curation of linseed, kale, rocket and thyme

**Date:** 25 December 2026
**Scope:** four foods (60 values) added in version 0.32.0, and a Bolivian source added to five existing records.
**Method:** as for version 0.25.0: the FoodData Central detail record and the search endpoint agree for all four foods, and the cherimoya control equals the existing record in all 15 components. A copy of SR28 agrees for linseed, rocket and thyme but not for kale (decision 2). The photographs were viewed before use, reduced to at most 720 px and converted to WebP.

| Crop | Species | Composition | Evidence for Bolivia | Photograph |
|---|---|---|---|---|
| Linseed | *Linum usitatissimum* L. (Linaceae) | FDC ID 169414, 'Seeds, flaxseed' | Villarroel and Plata (2021, p. 15): grown alongside wheat by a farming family in Totora, Cochabamba | `File:Brown Flax Seeds.jpg`, Sanjay Acharya, CC BY-SA 3.0 |
| Kale | *Brassica oleracea* var. *sabellica* L. (Brassicaceae); USDA writes 'Acephala Group' | FDC ID 168421, 'Kale, raw' | Fundación AGRECOL Andes (2026b): offered at a seasonal fair in Cochabamba | `File:Kale-Bundle.jpg`, Evan-Amos, CC0 1.0 |
| Rocket | *Eruca sativa* Mill. (Brassicaceae) | FDC ID 169387, 'Arugula, raw' | The same article | `File:Arugula.jpg`, Eric Bear Albrecht, public domain |
| Thyme | *Thymus vulgaris* L. (Lamiaceae) | FDC ID 173470, 'Thyme, fresh' | The same article; Alem et al. (2018): 3.7 % of the organic spice output identified in Cochabamba | `File:Thyme-Bundle.jpg`, Evan-Amos, CC0 1.0 |

### Decisions

1. **Choice of table.** The Peruvian tables have no row for kale or rocket. Their linseed row (D 25) reports no zinc, and their thyme row (B 121) describes the dried herb and is marked with an asterisk, so USDA was used for all four.
2. **Kale differs from SR28.** SR28 gives 49 kcal, 84.0 g water and 120 mg vitamin C; SR Legacy, the later release and the source used here, gives 35 kcal, 89.6 g and 93.4 mg. The detail record and the search endpoint agree on the SR Legacy values.
3. **Names in the sources.** The 2026 article quotes a producer who names 'calé, rúcula, tomillo'. *Calé* is read as a spelling of kale, because other AGRECOL articles name *kale* in products from the same fairs. For thyme, Alem et al. (2018) give the genus only. *Rúcula* and *tomillo* are taken as *Eruca sativa* and *Thymus vulgaris*, and curly kale as the variety meant *[curator knowledge]*.
4. **Linseed rests on one farm.** The table on p. 15 lists the other crops of the wheat growers interviewed; only one, in Uyacti Punta, names *linaza*.
5. **Not added.** Spring onion (*cebollín*), because USDA names two species for its record, 'Allium cepa or Allium fistulosum'. Courgette (*zapallito*), because the fair articles do not name the species and *zapallito de tronco* is a form of *Cucurbita maxima* *[curator knowledge]*, already in the dataset. Artichoke, asparagus and rye, because no Bolivian source was found (the site was searched for artichoke only).
6. **Existing records.** Sweet granadilla cites the same 2026 article; fig, quince and carrot cite Fundación AGRECOL Andes (2022a), which lists what was offered, not where it was grown; barley cites p. 14 of the Totora study.
7. **Energy check.** Only rocket is flagged: USDA uses specific factors for vegetables, which reproduce the reported value within 1 kcal.
8. **Scope.** None of the four is native. 65 of the 126 crops now rest on the 0.14.0 scope decision; with prickly pear, 66 are introduced or of unresolved origin and 60 are native or traditionally harvested.

## Curation of oregano

**Date:** 25 December 2026
**Scope:** one food (15 values) added in version 0.33.0, and a Bolivian source added to five existing records.
**Method:** as for version 0.25.0: the FoodData Central detail record, the search endpoint and a copy of SR28 agree in all 15 components, and the cherimoya control equals the existing record. The proximate sum is 100.0 g and the energy check differs by 0.1 %. USDA reports energy and carbohydrate as calculated values, without analytical data points. The photograph was viewed before use, reduced to 720 px and converted to WebP.

| Crop | Species | Composition | Evidence for Bolivia | Photograph |
|---|---|---|---|---|
| Oregano | *Origanum vulgare* L. (Lamiaceae) | FDC ID 171328, 'Spices, oregano, dried' | Piepenstock and Céspedes S. (2018, p. 40): 115 producers in Chuquisaca with 98.09 ha in transition to organic certification in 2014; p. 76 also names oregano producers supported by Fundación Valles. Quiroga et al. (2012) name the species in Huacareta, Chuquisaca | `File:Oregano-spice.jpg`, Henna, CC BY-SA 1.0 |

### Decisions

1. **Why now.** Oregano was held back in version 0.29.0 because the sources read then showed it bought or used, not grown. The table on p. 40 of the 2018 study, already opened but not checked for oregano, shows it cultivated. The table gives the common name only; the species is the one USDA names and the one recorded in Huacareta.
2. **In transition, not certified.** The same table lists no certified organic oregano producers in 2014. The note on the card says 'in transition' for that reason.
3. **Choice of table.** The Peruvian row for fresh oregano (B 62) lacks several components, and the dried row (B 129) is marked with an asterisk. The USDA record is complete and describes the dried herb.
4. **Reading the values.** They are per 100 g of dried leaves, of which only a few grams are eaten, so they should not be compared with fresh vegetables. The card says it is a spice.
5. **Existing records.** Tarwi, oca and broad bean cite the table of 15 interviewed wheat farmers in Villarroel and Plata (2021, p. 15), which names them for 1, 2 and 6 farms. Cañihua cites the 188 certified producers in Piepenstock and Céspedes S. (2018, p. 40). Lettuce cites Fundación AGRECOL Andes (2026b).
6. **Not added.** Every species named in USDA SR Legacy and missing from the dataset was compared with the Bolivian sources opened so far. Besides oregano, only cumin and fennel matched. Cumin appears in an article that does not show it grown in Bolivia, and Huacareta uses the leaves of fennel, whereas USDA describes the bulb and the seed. Crossref searches for loquat, blueberry, pigeon pea, eggplant, chayote, coriander and jackfruit found no usable Bolivian study; those for lentil and artichoke failed.
7. **Scope.** Oregano is not native. 66 of the 127 crops now rest on the 0.14.0 scope decision; with prickly pear, 67 are introduced or of unresolved origin and 60 are native or traditionally harvested.

## Curation of courgette

**Date:** 25 December 2026
**Scope:** one food (15 values) added in version 0.34.0, and a Bolivian source added to five native Amazonian foods.
**Method:** as for version 0.25.0: the FoodData Central detail record, the search endpoint and a copy of SR28 agree in all 15 components, and the cherimoya control equals the existing record. The proximate sum is 100.01 g and the energy check differs by 6.8 %, within the tolerance. The photograph was viewed before use, reduced, given a white margin so that the card shows the whole fruit, and converted to WebP.

| Crop | Species | Composition | Evidence for Bolivia | Photograph |
|---|---|---|---|---|
| Courgette | *Cucurbita pepo* L. (Cucurbitaceae) | FDC ID 169291, 'Squash, summer, zucchini, includes skin, raw' | Fundación AGRECOL Andes (2023a): brought to a fair by a vegetable producer from Totorcagua, Quillacollo | `File:Zucchini-Whole.jpg`, Evan-Amos, public domain |

### Decisions

1. **Species.** Courgette was rejected in version 0.32.0, because the articles read then named only *zapallito*, which may be *Cucurbita maxima*. The 2023 article quotes a producer who names *zucchini*. Neither the article nor USDA names the species; the Zucchini group belongs to *Cucurbita pepo* subsp. *pepo* (Paris and Lust, 2020, bibliographic record read only).
2. **Choice of table.** The Peruvian tables have two rows that may describe this food, *calabaza italiana* (B 25) and *zapallo italiano* (B 87). They differ, for example 10.0 and 26.2 mg vitamin C, and B 87 reports no fibre or zinc. The USDA record is complete and names the zucchini.
3. **Not the same as zapallo.** The existing *zapallo* record is *Cucurbita maxima*, so this is a second species, not a second part of one.
4. **Existing records.** Majo, peach palm, caimito, genipap and cashew apple cite the species list in Paniagua-Zambrana, Bussmann et al. (2017), which records the fruit of each as food among the Chácobo of Beni; for majo it also lists two drinks. Each entry was read.
5. **Native candidates checked.** The same list records *Pourouma cecropiifolia* (*uvilla*) for tools only, not as food. The stored review of *Theobroma* mucilage does not mention Bolivia, so macambo still has no source.
6. **Scope.** Courgette is not native. 67 of the 128 crops now rest on the 0.14.0 scope decision; with prickly pear, 68 are introduced or of unresolved origin and 60 are native or traditionally harvested.

## Sources for five native crops

**Date:** 25 December 2026
**Scope:** a Bolivian source added to five existing records in version 0.34.1. No crop was added and no composition value changed.

| Crop | Source | What it shows |
|---|---|---|
| Potato | Villarroel and Plata (2021, p. 15) | One of the two largest crops of Totora, on about 2,563 ha |
| Rocoto | Fundación AGRECOL Andes (2019a) | Sold as *locoto* by producers from Pojo |
| Maca | Piepenstock and Céspedes S. (2018, p. 40) | Five certified organic producers in La Paz in 2014 |
| Banana passionfruit | Fundación AGRECOL Andes (2026b) | *Tumbo* offered at a seasonal fair in Cochabamba |
| Lúcuma | Paniagua-Zambrana, Bussmann et al. (2017) | *Pouteria lucuma* listed as an edible fruit of the Chácobo of Beni |

### Decisions

1. **Species.** Only the lúcuma source names the species. The others use the common name: *papa*, *locoto*, *maca* and *tumbo* are read as the species of the existing records *[curator knowledge]*.
2. **No crop qualified.** Ten foods not searched before gave no lead (see the AGRECOL table above). Raspberry is grown on a family farm in Cochabamba, but USDA still names only 'Rubus spp.', and the Peruvian row (C 150) lacks calcium and phosphorus.
3. **Spearmint.** *Hierbabuena* was offered at a 2025 fair in Cochabamba, and USDA has a record for *Mentha spicata*. Quiroga et al. (2012) assign *hierba buena* to *Mentha* × *piperita*, already in the dataset, so spearmint was not added.

## Sources for five more native crops

**Date:** 25 December 2026
**Scope:** a Bolivian source added to five existing records in version 0.34.2. No crop was added and no composition value changed.

| Crop | Source | What it shows |
|---|---|---|
| Peanut | Piepenstock and Céspedes S. (2018, p. 129) | *Maní* grown by farmers in the Chapare |
| Passion fruit | The same page | *Maracuyá* grown by farmers in the Chapare; the form is not stated, whereas the record describes the purple form |
| Common bean | The same study, p. 130 | *Frijol* grown in the Yungas |
| Tree tomato | Fundación AGRECOL Andes (2022b) | *Tomate de árbol*, red and yellow, served as a drink at a tasting in Cochabamba; the article does not say where it was grown |
| Cape gooseberry | The same article | Served as a drink under the names *capulli* and *uchuba* |

### Decisions

1. **Species.** Neither source names the species; the common names are read as the species of the existing records *[curator knowledge]*. *Uchuba* is read as *uchuva*, already listed as another name of cape gooseberry.
2. **Pacay left out.** The same page names *pacay* in the Chapare, but the record is *Inga feuillei*, whereas the pacay of the lowlands is often *Inga edulis* (named *pacai* among the Chácobo by Paniagua-Zambrana, Bussmann et al., 2017).
3. **Lowland crops held for a scope decision.** Piepenstock and Céspedes S. (2018) also name crops that are not in the dataset: *yaca* in the Amazon (p. 92), and acerola, moringa, sunflower, sorghum and macadamia in the Chiquitanía and Pantanal region (pp. 120–121). USDA SR Legacy names a single species for jackfruit (*Artocarpus heterophyllus*, NDB 09144), acerola (*Malpighia emarginata*, 09001), moringa leaves (*Moringa oleifera*, 11222) and sunflower seed (*Helianthus annuus*, 12036), but not for sorghum or macadamia. The 0.14.0 decision covers introduced crops of the Yungas and inter-Andean valleys only, so none was added. The maintainer may wish to extend it to the lowlands.

## Altiplano sources for five native crops

**Date:** 25 December 2026
**Scope:** a Bolivian source added to five existing records in version 0.34.3. No crop was added and no composition value changed.
**Source:** Cocarico et al. (2026), an open-access study of food plants in Aymara communities of La Paz Department. The introduction and the captions of Figures 5, 7 and 12 were read for these entries.

| Crop | What the source shows |
|---|---|
| Mashua | *Tropaeolum tuberosum* (*isañu*), Figure 7: traditional tuber crops of the Bolivian Altiplano |
| Arracacha | *Arracacia xanthorrhiza* (*racacha*), same figure |
| Quinoa | Main ingredient of *k'ispiña* and *qarasiña*, Figure 12 |
| Chuño | *Chuño negro* served with cheese, Figure 12; the record describes black chuño |
| Ají amarillo | *Capsicum baccatum* (*wayk'a*) dried in the sun, Figure 5; the variety is not named, whereas the record is var. *pendulum* |

### Decisions

1. **Cushuro left out.** The study describes the use of *Nostoc commune* in Camacho and Los Andes provinces, but the record is *Nostoc sphaericum*. It also cites a warning about a neurotoxic amino acid in *N. commune* from the Peruvian highlands; that work was not read.
2. **For later use.** The introduction lists *Amaranthus caudatus* among the native crops of the Aymara, but for the Altiplano as a whole, not for Bolivia alone. Quiroga et al. (2012) record the fruit of *Sambucus peruviana* as eaten for medicinal purposes and *Opuntia ficus-indica* as medicinal in Huacareta.
3. **No new native crop.** The study names several foods that are not in the dataset: totora (*Schoenoplectus californicus*), *achakana* (*Neowerdermannia vorwerkii*), *amañuqi* (*Ombrophytum subterraneum*), *jawaq'ulla* (*Corryocactus melanotrichus*) and the bitter potato *Solanum ajanhuiri*. A name search of the Peruvian tables found a row for none of them.

## Sources for yacon, achira, prickly pear, lacayote and garlic

**Date:** 25 December 2026
**Scope:** a Bolivian source added to five existing records in version 0.34.4. No crop was added and no composition value changed.

| Crop | Source | What it shows |
|---|---|---|
| Yacón, achira | Alem (2022), read in full | Listed among crops of which Bolivia is a centre of origin or diversity |
| Prickly pear | Piepenstock and Céspedes S. (2018), p. 102 | A farmer in Tapacarí names *tunas* among the crops of an agroforestry plot |
| Fig-leaf gourd | Fundación AGRECOL Andes (2025b) | *Conserva de lacayote* offered at a fair in Pasorapa, Cochabamba |
| Garlic | Fundación AGRECOL Andes (2025a) | *Ajo en hoja* harvested on family plots in Tirani, Cochabamba |

### Decisions

1. **Yacón and achira.** The article takes its list from another website, which was not opened, so the notes say that it cites a secondary source. It names crops by common name only and does not say where in Bolivia they are grown. A stronger source is still wanted.
2. **Mora left out.** The same list names *mora*, but not the species; the record is *Rubus glaucus*.
3. **Garlic.** The source shows the leaf being harvested, while the values are for the cloves. The note says so.

## Sources for purple maize, kiwicha, strawberry, mandarin and elderberry

**Date:** 25 December 2026
**Scope:** a Bolivian source added to five existing records in version 0.34.5. No crop was added and no composition value changed.

| Crop | Source | What it shows |
|---|---|---|
| Purple maize | Fundación AGRECOL Andes (2022c), read in full | *Kulli* maize recorded in communities of Tolata and Tiraque, Cochabamba; used for *chicha* |
| Kiwicha | Same article | Amaranth grown in the same communities; species not named |
| Strawberry | Fundación AGRECOL Andes (2024), passage on the crop | Grown in Ucuchi, Sacaba valley, since the growers' grandparents' time |
| Mandarin | Paniagua-Zambrana, Bussmann et al. (2017), species list | *Citrus reticulata*: fruit eaten by the Chácobo of Beni |
| Andean elderberry | Quiroga, Meneses and Bussmann (2012), species table | *Sambucus peruviana*: native tree in Huacareta, leaves and fruit used |

### Decisions

1. **Kiwicha.** The article mentions one amaranth variety in the text and two in its list, and names no species. The note says that the species is not given; the record is *Amaranthus caudatus*, with values for amaranth of unspecified species.
2. **Mandarin.** This is lowland evidence. A source from the Yungas or valleys is still wanted.
3. **Elderberry.** The study is about medicinal plants. It lists the fruit among the parts used, but does not describe it as an everyday food, so the note does not either. No health claim is repeated.
4. **Muña and siuca culantro** were reconsidered as new crops and rejected again, because the species behind the Peruvian rows (B 59, B 78) is still not established.

## Sources for cushuro, paico, loche squash and wheat

**Date:** 25 December 2026
**Scope:** a Bolivian source added to four existing records, and a food-safety note to one of them, in version 0.34.6. No crop was added and no composition value changed.

| Crop | Source | What it shows |
|---|---|---|
| Cushuro | Angles et al. (2022), sections 3.3 and 3.4 and Tables 1, 3 and 4 | *Nostoc sphaericum* (*llaytha*) is collected, sun-dried and eaten in the northern Bolivian Altiplano |
| Paico | Salm et al. (2021), Table 2 | *Dysphania ambrosioides*, cultivated; leaves and roots used as a remedy by the Chiquitano |
| Loche squash | Paniagua-Zambrana, Bussmann et al. (2017), species list | *Cucurbita moschata*: fruit eaten by the Chácobo of Beni |
| Wheat | Villarroel and Plata (2021) | Grown by farming families in the valleys and highlands of Totora |

### Decisions

1. **Cushuro and liver fluke.** The article reports that larvae of *Fasciola hepatica* can stay infective on dried colonies. The multivariate model gave a raised but not significant coefficient for *llaytha* (1.641), so the note says that it can carry the parasite, not that eating it was shown to cause infection.
2. **Paico.** The study records remedies for symptoms of Chagas disease. That use is not repeated on the site, because it could be read as health advice.
3. **Loche squash.** The loche type belongs to the northern coast of Peru. The source supports the species only, and the note says so.
4. **Two leads not read.** A 2025 study of medicinal plants in Bolivia (*Horticulturae*) and a report on the weeds of Cochabamba (project R7325) were blocked by the network rules of the curation environment.

## Lowland evidence for four crops and the asaí note

**Date:** 25 December 2026
**Scope:** a second Bolivian source for four records and a checked note for one, in version 0.34.7. No crop was added and no composition value changed.

| Crop | Source | What it shows |
|---|---|---|
| Cassava | Paniagua-Zambrana, Bussmann et al. (2017), species list | *Manihot esculenta*: root eaten and made into *chicha* by the Chácobo of Beni |
| Walusa | Same list | *Xanthosoma sagittifolium*: root eaten |
| Mango | Same list | *Mangifera indica*: fruit eaten |
| Onion | Same list | *Allium cepa*: eaten; the list gives the part as 'root' |
| Asaí | Paniagua-Zambrana, Bussmann and Macía (2017), passages on food use | Fruit of *Euterpe precatoria* used to make drinks in the communities studied in Bolivia and Peru |

### Decisions

1. **Asaí.** The earlier note only said that the palm's use had been studied, and was marked as unchecked. The article's results on food use were read; the note now states the use and is marked as checked. The Chácobo also eat the palm heart, a different part, which is not mentioned in the record.
2. **No new crop.** The Chácobo list names other native fruits, among them *Pouteria macrophylla*, *Garcinia madruno*, *Hancornia speciosa* and *Theobroma speciosum*. A search of the Peruvian tables found no row that could be assigned to them.

## Totora evidence for four crops

**Date:** 25 December 2026
**Scope:** another Bolivian source for five existing records in version 0.34.8. No crop was added and no composition value changed.

| Crop | Source | What it shows |
|---|---|---|
| Rice | Villarroel and Plata (2021, p. 14) | Among the main crops of the Yungas of Totora, Cochabamba |
| Ulluco (*papalisa*), oats, quinoa | Same page | Grown in the highlands of Totora |
| Carrot | Paniagua-Zambrana, Bussmann et al. (2017), species list | *Daucus carota*: root eaten by the Chácobo of Beni |

### Decisions

1. **Rice.** Its only earlier source was from the lowlands. This one places it in the Yungas, as the scope decision of version 0.14.0 requires.
2. **Plantain and citrus left out.** The same page names *plátano* and *cítricos* in the Yungas, but the first can mean banana or plantain and the second names no species.

## Removal of news pages and the map of Bolivia

**Date:** 25 December 2026
**Scope:** removal of 15 sources and 38 notes, and a new map page, in version 0.35.0. No crop was removed and no composition value changed.

### Decisions

1. **Removal.** At the maintainer's request, 15 news pages of Fundación AGRECOL Andes were removed (2019a, 2019b, 2020a, 2020b, 2022a–d, 2023a, 2023b, 2024, 2025a, 2025b, 2026a and 2026b). They were cited only in context notes on occurrence, never for a composition value. Earlier curation records in this document still name them, as a history of past decisions.
2. **Effect.** Thirty records lost their only note; ulluco and carrot regained one from version 0.34.8. Fifteen of the thirty have a location on the map, all with an official cultivated area. The other 15 have no cited evidence of occurrence in Bolivia: cape gooseberry, tree tomato, sweet granadilla, banana passionfruit, pomegranate, melon, bell pepper, caigua, courgette, leek, Swiss chard, spinach, broccoli, kale and rocket. Most are introduced crops, whose inclusion rests on their importance in Bolivia (methodology, Section 1).
3. **Retained.** Reports and articles were kept: Piepenstock and Céspedes S. (2018), Alem et al. (2018), Alem (2022), GreenMarked (2022), and Villarroel and Plata (2021).
4. **Map sources.** Pages 40, 92, 96, 100, 102, 105, 111, 112, 120, 129–131, and 138 of Piepenstock and Céspedes S. (2018) were read for this version. Other locations come from the notes already checked. The site of the trial of Rüegg et al. (2025), Sara Ana in Alto Beni, was taken from a search summary, not from the full text.
5. **Readings.** *Plátano* was not mapped, because it can mean banana or plantain; *chonta* and *lima* were not mapped, because the species is unclear. *Frejol* and *frijol* are read as common bean, *amaranto* as kiwicha and *toronja* as grapefruit; the source names no species. Page 105 prints 'higo pera' without a comma and is read as fig and pear. The table on p. 40 lists certified peanut producers in Oruro; this was left out, because peanut is not a highland crop and the entry may be an error.
6. **Positions.** Towns use GeoNames where it lists them. Tapacarí, Huacareta, Pilón Lajas, the Chácobo communities and the communities around Cochabamba are approximate, and the page says so.
7. **Official statistics.** The table 'Superficie Año Agrícola por Departamento, 1984–2025' of the Instituto Nacional de Estadística was downloaded on 25 December 2026. Its 2024–2025 column (preliminary) was entered for 55 categories, matched to 56 crops. For every category, the nine departments add up to the national figure within 0.5 %. The category 'Pomelo/toronja' is shown for both pomelo and grapefruit, and the page says so. *Ají* and *lima* were not entered, because the species is unclear. The table lists no peanut in Oruro, which supports decision 5.

## Peer-reviewed evidence for chard, spinach and watermelon

**Date:** 25 December 2026
**Scope:** a Bolivian source for three existing records in version 0.35.1, from peer-reviewed articles only, following the removal of news pages in version 0.35.0. No crop was added and no composition value changed.

| Crop | Source | What it shows |
|---|---|---|
| Swiss chard | Cocarico et al. (2026), full text | *Beta vulgaris*, named among the European crops that have supplemented those of the Aymara communities of the Altiplano |
| Spinach | Toro Mamani and Fernández Chávez (2023), abstract in Crossref | Two varieties of *Spinacia oleracea* grown in a greenhouse trial at Cota Cota |
| Watermelon | Paniagua-Zambrana, Bussmann et al. (2017), species list | Fruit eaten by the Chácobo of Beni; listed as *Citrullus vulgaris*, a synonym of *C. lanatus* |

### Decisions

1. **Limits.** The evidence for chard and spinach does not come from the Yungas or the valleys. It shows that the crops are grown in Bolivia, not that they are important there.
2. **Spinach not mapped.** A greenhouse trial at a university does not show where farmers grow the crop.
3. **Bell pepper not sourced.** Viracocha-Mamani and Cadena-Miranda (2023, doi:10.53287/iymb3882sv61c) report a field trial at Huerta Grande, but the abstract does not name the country.
4. **Leads not read.** Search summaries point to broccoli grown by smallholders in the highlands of La Paz (Tropentag 2018, abstract 473) and to a cultivated tree tomato collected near Unduavi, Sud Yungas (New York Botanical Garden specimen 499496). Both sites were blocked in the curation environment.

## Achachairú values, Bolivian names and new evidence

**Date:** 25 December 2026
**Scope:** composition values for one pending crop, eight display names and a Bolivian source for seven crops, in version 0.36.0, at the maintainer's request.

### Achachairú: studies compared

Values per 100 g of fresh pulp. A dash means not reported or not seen.

| Study | Fruit from | Water (g) | Protein (g) | Fat (g) | Ash (g) | Energy (kcal) | Vitamin C (mg) | Read |
|---|---|---|---|---|---|---|---|---|
| Pimentel (2012) | Moreno, Pernambuco | 78.95 | 0.48 | 0.21 | 0.24 | 78.69 | 0.90 | As quoted by Virgolin et al. (2017) |
| Virgolin et al. (2017) | Cacoal, Rondônia | 87.30 | 3.23 | 0.02 | 0.32 | 47.47 | 5.60 | Full text |
| Oliveira et al. (*Revista Brasileira de Tecnologia Agroindustrial*) | Araputanga, Mato Grosso | 83.80 | – | 9.30 | 0.40 | – | 9.37 | Full text |
| Tomé et al. (2019) | – | 80.68 | – | – | – | – | – | Abstract |

### Decisions

1. **Source chosen.** Pimentel (2012). The protein of Virgolin et al. (3.23 g) is about seven times higher than Pimentel's. In the same table, bilimbi has 3.27 g of total sugars per 100 mL but only about 1.2 g of carbohydrate by difference, which suggests that its protein is too high. The 9.30 % fat of Oliveira et al. is not credible for a pulp with 84 % water and 16 °Brix, because the parts would exceed 100 %.
2. **Level.** `corroborated`, as defined in the methodology (Section 6.1). The thesis is on a server port that the curation environment cannot reach. Oliveira et al. also quote its ash value (0.24 %).
3. **Carbohydrate.** 100 − 78.95 − 0.48 − 0.21 − 0.24 = 20.12 g. The Atwater energy would then be 84 kcal, against 78.69 quoted; fibre, which was not quoted, may explain the difference.
4. **Limits.** One analysis of fruit grown in Brazil, not in Bolivia. Replace it if a Bolivian analysis or the thesis itself becomes available; Tomé et al. (2019) report minerals, but only the abstract was read.

### Names

The names follow Bolivian sources: *locoto*, *cañahua*, *papalisa*, *racacha*, *walusa* and *betarraga* are categories of the Instituto Nacional de Estadística (some with another spelling: *papaliza*, *hualuza*); *isaño* is used by Cocarico et al. (2026) and *achojcha* by Keleman Saxena et al. (2023). *Aguaje*, *huito*, *aguaymanto* and *pituca* are Peruvian names that were kept, because no source read so far gives the Bolivian name clearly. Earlier records in this document keep the old names.

### Occurrence

| Crop | Source | What it shows |
|---|---|---|
| Achojcha, tree tomato, banana passionfruit, bell pepper, *pacay*, fig-leaf gourd | Keleman Saxena et al. (2023), Table 8, full text | Eaten by households surveyed in Cochabamba and Colomi, 2013–2014; it does not show where they were grown |
| Tree tomato | New York Botanical Garden, specimen NY 724771 | Shrub 'evidently cultivated', Sud Yungas, 2001 |
| Broccoli | Kuonen et al. (2018), conference abstract | Among the main open-field vegetables of the Altiplano of La Paz |

*Carote* (*Cucurbita pepo*) in the same table was not used for courgette, because the authors describe it only as similar to zucchini.

## Census and trial evidence for fourteen crops

**Date:** 25 December 2026
**Scope:** Bolivian sources for fourteen existing records in version 0.37.0, at the maintainer's request (backlog item 26). No crop was added and no composition value changed.

### Evidence

Areas are for the winter 2012 and summer 2012–2013 seasons (Instituto Nacional de Estadística, 2015, Table 41).

| Crop | Area (ha) | Page | Place on the map |
|---|---|---|---|
| Bell pepper (*pimentón*) | 1,083.3 | 50 | Seven departments (p. 34) |
| Swiss chard (*acelga*) | 555.0 | 50 | Seven departments (p. 34) |
| *Achojcha* | 506.8 | 50 | Country only; Cochabamba from version 0.36.0 |
| Broccoli (*brócoli*) | 160.9 | 50 | Country only; Altiplano from version 0.36.0 |
| Banana passionfruit (*tumbo*) | 126.8 | 48 | Country only; Cochabamba from version 0.36.0 |
| Spinach (*espinaca*) | 93.8 | 50 | Three departments (p. 44); Cota Cota |
| Melon (*melón*) | 91.2 | 50 | Country only |
| Pomegranate (*granada*) | 24.7 | 49 | Country only |
| Leek (*puerro*) | 5.7 | 50 | Country only |
| Sweet granadilla (*granadilla*) | 3.7 | 49 | Country only |

| Crop | Source | What it shows |
|---|---|---|
| Sweet granadilla | Proyecto GCP/BOL/037/ITA (2009), p. 10 | Grows wild and is cultivated commercially |
| Cape gooseberry (*uvilla*) | The same, p. 10 | Among the 'mostly wild' fruits with potential; not shown as a crop |
| Courgette | Mamani Álvarez and Bonifacio Flores (2020) | Produced for the market; trial in Chañurani, Palca, La Paz |
| Kale | Hilaquita Ticona (2017) | Greenhouse trial at Cota Cota; not part of the usual diet, according to the author |
| Rocket | Blanco Villacorta (2019) | Trial under cover, in plastic bottles, at Patacamaya; little known, according to the author |

### Decisions

1. **Census by department.** The report breaks down only the main crops, and only for the winter 2012 season (Tables 23 and 38), which was small. The departments were therefore entered as presence, without shading. Departments shown as '0.0' were left out. A department that is missing may still grow the crop in summer.
2. **Country only.** Records without a department use a new kind of location, `country`. Marking all nine departments would claim more than the source says.
3. **Species.** The census gives common names only. *Tumbo* is read as banana passionfruit, as in the 2009 report, and *granadilla* as *Passiflora ligularis*. In the lowlands *tumbo* can also mean *P. quadrangularis*, so this area may include some of it *[curator knowledge]*. *Calabaza* (371.6 ha) was not used for courgette, because the species is unclear.
4. **Strength.** For kale and rocket the sources show that the crop can be grown, not that it matters in Bolivia; both say the opposite about its use. This does not support the reason given for including them, their importance as crops (methodology, Section 1).
5. **The 2009 report** was prepared by the national authorities; FAO states that it did not check the data. Its passage on fruits cites Sanjinés et al. (2006), which was not opened.
6. **DOIs.** The DOIs printed for Mamani Álvarez and Bonifacio Flores (2020) and Hilaquita Ticona (2017) are not registered in Crossref, so the journal pages are cited. The kale article was printed again in *Apthapi* 4(1), pp. 935–946; the first version is cited.
7. **Reading.** All five sources were opened in full text and the cited passages read. The census was read in the copy held by CEDLA. The positions of Chañurani and Cota Cota are approximate.

## Asaí values from the original study

**Date:** 25 December 2026
**Scope:** composition values for the last pending crop, in version 0.38.0, at the maintainer's request.

### Sources

| Source | Read | Use |
|---|---|---|
| Yuyama et al. (2011), *Acta Amazonica* 41(4), 545–552, doi:10.1590/s0044-59672011000400011 | Full text, from the publisher (INPA) | Source of all values |
| Rocha et al. (2025), *Plants* 14(15), 2439, doi:10.3390/plants14152439 | Full text | Led to the study; its averages were not used |

### Decisions

1. **Mean recalculated.** Table 3 gives 11 sites and their mean. The methods state that the fruit from Ilha das Onças (Pará) is *Euterpe oleracea*. That site was left out, and the mean of the other ten was calculated here.

| Per 100 g of juice | Ten *E. precatoria* sites (used) | Range of the ten | Published mean, 11 sites |
|---|---|---|---|
| Energy (kcal) | 49 | 22–91 | 49 |
| Water (g) | 87.76 | 82.4–94.1 | 87.9 |
| Protein (g) | 0.82 | 0.59–1.03 | 0.82 |
| Fat (g) | 4.79 | 1.83–9.74 | 4.80 |
| Fibre (g) | 5.80 | 2.62–7.80 | 5.5 |
| Ash (g) | 0.31 | 0.23–0.46 | 0.30 |

2. **Minerals.** Table 4 has no row for Tabatinga, so calcium (27.1 mg), iron (0.79 mg) and zinc (283.8 µg, entered as 0.28 mg) are means of nine sites.
3. **Carbohydrate.** 100 − 87.76 − 0.82 − 4.79 − 0.31 = 6.32 g, fibre included. The study's own components (0.69 g of carbohydrate and 5.80 g of fibre) add up to 6.49 g.
4. **Checks.** At each site the components add up to between 99.7 and 100.4 g, and the energy equals the sum of protein, fat and carbohydrate without fibre (4, 9 and 4 kcal per g) to within 1 kcal. The study counts no energy from fibre, so the energy check flags the record for review, as it does for several Peruvian records.
5. **Food.** The juice was extracted with 40 % water added, and the card says so. The fruit was collected in Brazil; no Bolivian analysis was found.
6. **Why the review was not used.** Rocha et al. print zinc in mg instead of µg and a mean fibre content (7.39 %) outside its own range (7.1–7.15 %), and they combine studies whose components do not belong together. Their averages also keep the *E. oleracea* site.

## Aubergine, lentil, coriander and census evidence

**Date:** 25 December 2026
**Scope:** three introduced crops and a Bolivian source for five existing records, in version 0.39.0.

### Evidence

Areas are for the winter 2012 and summer 2012–2013 seasons (Instituto Nacional de Estadística, 2015, Table 41).

| Crop | Census name | Area (ha) | Page |
|---|---|---|---|
| Aubergine | *Berenjena* | 32.3 | 50 |
| Lentil | *Lenteja* | 5.3 | 50 |
| Coriander | *Cilantro* | 37.0 | 50; Santa Cruz, irrigated in winter, 26.4 ha (p. 44) |
| Camu-camu | *Camucamu* | 222.4 | 48 |
| *Ñuña* | *Nuña* | 7.9 | 50 |
| Lima bean | *Frijol lima* | 1.5 | 50 |
| Soursop | *Guanábana* | 21.8 | 49 |
| Chickpea | *Garbanzo* | 311.2 | 50 |

### Records

| Crop | Record used | Alternative and reason |
|---|---|---|
| Aubergine | USDA SR Legacy, FDC ID 169228 | Peruvian tables, B 18: prints 4.03 mg iron, against 0.23 mg in the USDA record; confirm before use |
| Lentil | USDA SR Legacy, FDC ID 172420 | Peruvian tables, T 52 and T 54: two types, no species given; fibre 30.5 g against 10.7 g |
| Coriander | Peruvian tables, B 39, leaves without stalks | USDA SR Legacy, FDC ID 169997: also complete; the Peruvian row was preferred, as for parsley. The two differ in calcium (259 and 67 mg) and iron (5.30 and 1.77 mg) |

### Decisions

1. **Importance.** The three crops rest on the 0.14.0 scope decision, which concerns important crops of the Yungas and valleys. The census shows that they are grown in Bolivia, but on small areas, and it does not place aubergine or lentil in a department. Coriander is placed in Santa Cruz, a mainly lowland department. The maintainer may wish to review them.
2. **Scope.** 70 of the 131 crops now rest on the 0.14.0 scope decision; with prickly pear, 71 are introduced or of unresolved origin and 60 are native or traditionally harvested.
3. **Not added from the census.** *Nabo* (195.3 ha) still names no species. *Mora* (82.8 ha) may mean *Rubus* or *Morus*, so it was not used for Andean blackberry. *Ajipa* (100.2 ha), *copoazú* (284.1 ha), *ulupica*, *quirquiña*, *ocoró*, *guapurú* and *motacú* still lack a composition record that names the species. Rye, asparagus, artichoke, macadamia, acerola and loquat (*níspero*) have an area for the country only; they can be reconsidered when a source places them in the Yungas or valleys.
4. **Photographs.** `File:Solanum melongena 24 08 2012 (1).JPG` (Joydeep), `File:Green Lentils.JPG` (Adiel lo) and `File:A scene of Coriander leaves.JPG` (Thamizhpparithi Maari), all CC BY-SA 3.0, were viewed and show the species and part. The aubergine picture was cropped at the top and bottom.
5. **Reading.** One document was read: the census, in the copy held by CEDLA. No news page was used.

## Evidence for purple maize, taro, huacatay, pear and ginger

**Date:** 25 December 2026
**Scope:** a Bolivian source for five existing records, in version 0.40.0 (backlog items 14, 24 and 26). No crop qualified for addition and no composition value changed.

### Evidence

| Crop | Source | What it shows |
|---|---|---|
| Purple maize | Choque Colque (2026), printed p. 117 | The *kulli* type is grown mainly in the inter-Andean valleys and the Bolivian Chaco. A narrative review; the statement is not from a survey |
| Taro | Beck et al. (2024), pp. 101, 104 | *Colocasia esculenta* (*papa japonesa*) is grown at Apa-Apa, Sud Yungas, and is common in gardens and local markets |
| Huacatay | Espejo Quispe and Pozo Velázquez (2023), pp. 10, 12 | *Tagetes minuta* is a weed in aloe fields at Cahuayuma, Mecapaca, and is eaten there. Not shown as a crop, so it is mapped as `wild` |
| Pear | Instituto Nacional de Estadística (2015), p. 48 | *Pera*, 354.7 ha |
| Ginger | The same, p. 47 | *Jengibre*, 15.7 ha |

### Decisions

1. **Jackfruit not added.** Jacobi, Lohse and Milz (2018, *Acta Nova* 8(4), pp. 604–630) name *yaca* (*Artocarpus heterophyllus*) in an article on the Yungas, but in a general description of successional agroforestry, not as a crop recorded there.
2. **Loquat not added.** Beck et al. (2024) list *níspero* among the fruit trees grown at Apa-Apa, but, like the census, do not name the species, and it is absent from their species list.
3. **Andean blackberry, mountain papaya and pepino dulce remain without evidence.** Beck et al. (2024) mention *mora* as a small-scale crop and list *Rubus* species, none of them *R. glaucus*; their *Vasconcellea* species do not include *V. pubescens*. The 2009 national report (p. 10) names pepino dulce among mostly wild fruits native to the central Andes, without saying that it occurs in Bolivia.
4. **Huacatay names.** Beck et al. (2024) use *huacataya* for another species, printed as *Tagetes ternifolia*, so that name was not added.
5. **Page numbers.** The review is cited as pp. 100–116, but its pages are printed from 116 upwards. The printed number is given.
6. **Position.** Cahuayuma is placed at the coordinates in the article (16°42′46″ S, 68°02′16″ W; the article prints 'Latitud Oeste' for the longitude).
7. **Reading.** Four documents were opened for the first time, all in full text; three are cited. The copies of the 2009 report and the census were read again. Searches for sacha inchi, naranjilla, sanky and giant granadilla found no usable Bolivian source. No news page was used.

## Curation of turnip, spearmint, loquat, cumin and rosemary

**Date:** 25 December 2026
**Scope:** five introduced crops with 75 values, and a Yungas source for turmeric, in version 0.41.0.

### Records

| Crop | Record (USDA SR Legacy) | Evidence in Bolivia | Photograph |
|---|---|---|---|
| Turnip (*nabo*) | FDC ID 170465, 'Turnips, raw' | Churqui Fuentes et al. (2014), p. 188, as *Brassica rapa* var. *rapa*; census, 195.3 ha (p. 50) | `File:Turnip 2622027.jpg`, thebittenword.com, CC BY 2.0 |
| Spearmint (*hierbabuena*) | FDC ID 173475, 'Spearmint, fresh' | Churqui Fuentes et al. (2014), p. 190: four of six communities | `File:FreshMint.jpg`, Jonathunder, CC BY-SA 3.0 |
| Loquat (*níspero*) | FDC ID 169908, 'Loquats, raw' | Churqui Fuentes et al. (2014), p. 191, as *Mespilus japonica*; census, 102.5 ha (p. 48) | `File:Loquat - whole and cross section.jpg`, Ivar Leidus, CC BY-SA 4.0 |
| Cumin (*comino*) | FDC ID 170923, 'Spices, cumin seed' | Churqui Fuentes et al. (2014), p. 187; census, 34.3 ha (p. 47) | `File:Cuminum seeds.jpg`, Retro Lenses, CC BY 4.0 |
| Rosemary (*romero*) | FDC ID 173473, 'Rosemary, fresh' | Beck et al. (2024), p. 132: marked as cultivated, with a specimen | `File:Rosemary, Salvia rosmarinus.jpg`, Ultimateplantman, CC BY-SA 4.0 (cropped) |

### Checks

Each record was read from the detail and the search endpoint; the cherimoya control (FDC ID 173953) is unchanged. The proximate sums are 99.99–100.01 g. Cumin fails the general-factor energy check (375 kcal reported, 449 kcal calculated), probably because USDA uses food-specific factors *[curator knowledge]*; it is left for review as a warning.

| Crop | Peruvian row | Why USDA was used |
|---|---|---|
| Turnip | B 60, 'Nabo' | Complete, but names no species; 10 kcal against 28 kcal |
| Spearmint | B 47, 'Hierbabuena' | No species; prints 0.0 g fibre |
| Loquat | None | – |
| Cumin | L 7, 'Cominos' | The same values as USDA except iron (1.20 mg against 66.36 mg), so not an independent record. Both iron values are stated on the card |
| Rosemary | B 118, 'Romero fresco' | The same values as USDA, rounded; marked with an asterisk |

### Decisions

1. **Source.** Churqui Fuentes et al. (2014) surveyed 60 families in six communities of the protected area and collected specimens. Turnip, loquat and cumin were each found in one community. The area reaches from 520 to 3,030 m, so not every community lies in an inter-Andean valley.
2. **Importance.** As for the crops of version 0.39.0, cultivation is shown, not importance. The maintainer may wish to review them.
3. **Census names.** The census gives *nabo* and *níspero* without a species. They are read here as in Churqui Fuentes et al. (2014).
4. **Spearmint** was left out in version 0.29.0 because Quiroga et al. (2012) assign *hierba buena* to *Mentha* × *piperita*. The new source names *M. spicata*. The census area for *hierbabuena* (54.6 ha) was not used, because it may include both.
5. **Loquat.** *Mespilus japonica* is a synonym of *Eriobotrya japonica* *[curator knowledge]*.
6. **Rejected photograph.** `File:Cuminum cyminum.jpg` shows broad lower leaves, as in coriander.
7. **Scope.** 75 of the 136 crops now rest on the 0.14.0 scope decision; with prickly pear, 76 are introduced or of unresolved origin and 60 are native or traditionally harvested.
8. **Not added.** The same list names artichoke (one community; census, 1.2 ha), sunflower (lowland-crop decision open), white mulberry (USDA describes *Morus nigra*), plum (USDA names only 'Prunus spp.') and *ulupica* (no composition record).
9. **Reading.** One new document was read in full, Churqui Fuentes et al. (2014); Beck et al. (2024) and the census were read again. No news page was used.

## Curation of cumbaro chilli and artichoke

**Date:** 25 December 2026
**Scope:** two crops with 30 values, and a place for three existing records, in version 0.42.0 (backlog item 27).

### Records

| Crop | Record (USDA SR Legacy) | Evidence in Bolivia | Photograph |
|---|---|---|---|
| *Cumbaro* chilli (*Capsicum frutescens*) | FDC ID 170497, 'Peppers, hot chili, green, raw' | Churqui Fuentes et al. (2014), p. 192: three of six communities, as *cumbaro rojo*; Lino-Villalba et al. (2022), p. 82: a native food plant at Lomerío, as *aribibi* | `File:Cabai rawit merah.jpg`, Raflinoer32, CC BY-SA 4.0 |
| Artichoke (*alcachofa*) | FDC ID 169205, 'Artichokes, (globe or french), raw' | Churqui Fuentes et al. (2014), p. 187: one community; census, 1.2 ha (p. 50) | `File:Artichoke J1.jpg`, Jamain, CC BY-SA 3.0 (cropped) |

Aubergine (p. 193, one community), melon (p. 188, two) and pomegranate (p. 190, two) are now placed in the Serranía del Iñao from the same list.

### Decisions

1. **Native status.** Lino-Villalba et al. (2022) treat *C. frutescens* as native at Lomerío and list it as food, so it meets the native rule. Its place of domestication is not settled *[curator knowledge]*. 61 of the 138 crops are now native or traditionally harvested; 76 rest on the 0.14.0 scope decision, and with prickly pear 77 are introduced or of unresolved origin.
2. **Food state.** USDA describes green pods, whereas the Bolivian source names a red form. The card says so. The Peruvian tables have no row that names the species; *ají charapita* (B 90) was not used, because its species is disputed.
3. **Name.** Churqui Fuentes et al. (2014) use *aribibi* for *C. baccatum* var. *chacoense*, so the name is not specific.
4. **Artichoke table.** The Peruvian row (B 15) is complete but names no species. It gives 14.0 g fibre and 77.8 g water, against 5.4 g and 84.94 g; the card states the difference in fibre. Artichoke is grown on very little land, so its inclusion is weak on importance.
5. **Energy check.** *Cumbaro* chilli is flagged (40 kcal reported, 48 kcal calculated, 42 kcal without fibre). The control record (FDC ID 173953) is unchanged and both proximate sums are 100.00 g.
6. **Not added.** Welsh onion (*Allium fistulosum*, three communities; FDC ID 170007): the record gives no analytical data points for any value. Kumquat (*quinoto*, two communities; FDC ID 168154): USDA names only 'Fortunella spp.'.
7. **Reading.** Lino-Villalba et al. (2022) was opened for the first time; its summary, food section and species tables were read. Van Zonneveld et al. (2015, doi:10.1371/journal.pone.0134663), on *Capsicum* collections in Bolivia and Peru, could not be opened and is not cited as evidence. The position of Lomerío is approximate. No news page was used.

## Curation of coffee and evidence for five crops

**Date:** 25 December 2026
**Scope:** one crop with 12 values, and Bolivian evidence for five existing records, in version 0.43.0 (backlog item 27).

### Coffee

- **Record:** Peruvian tables, L 4, 'Café grano sin tostar': energy 203 kcal, water 6.3 g, protein 11.7 g, fat 10.8 g, total carbohydrate 68.2 g, ash 3.0 g, calcium 120 mg, iron 2.90 mg, vitamin A 3 µg RE, thiamine 0.22 mg, riboflavin 0.06 mg, niacin 1.30 mg. Fibre, zinc and vitamin C are not reported and stay empty. The proximate sum is 100.0 g.
- **Evidence:** Beck et al. (2024), p. 101, name *Coffea arabica* as a crop of Sud Yungas that was once very common and is now less so. The census gives 22,685.9 ha, 21,670.7 ha of them in La Paz (p. 32).
- **Photograph:** `File:Raw coffee beans.jpg` (unroasted *Coffea arabica* beans, Piura, Peru), Kızıldeniz, CC BY-SA 4.0, cropped.

### Evidence added

| Crop | Churqui Fuentes et al. (2014) | Census 2013 |
|---|---|---|
| *Locoto* (*Capsicum pubescens*) | p. 192, three of six communities | 1,514.3 ha (p. 49) |
| Sweet potato (*Ipomoea batatas*) | p. 188, all six, counting its varieties together | 1,138.4 ha (p. 52) |
| Garlic (*Allium sativum*) | p. 187, five | 438.3 ha (p. 50) |
| Radish (*Raphanus sativus*) | p. 188, all six | 149.2 ha (p. 50) |
| Lettuce (*Lactuca sativa*) | p. 187, all six | 3,099.9 ha (p. 49) |

All five were already on the map by department, from the official statistics (Instituto Nacional de Estadística, 2025); sweet potato also had an Amazonian record. They gain a first note and a named place.

### Decisions

1. **Coffee species.** The row names no species, so the record is flagged as a proxy. *C. arabica* was assumed because Peruvian coffee studied in a peer-reviewed article is of this species (abstract only, doi:10.3390/resources14090136). That article does not show that no other species is grown in Peru.
2. **Coffee as a food.** The values describe the raw bean, not the drink; the card says so. The Peruvian row for the drink (H 16) was not used, because it describes a preparation. A search of USDA SR Legacy returned no row for unroasted coffee beans.
3. **Coffee energy.** The printed 203 kcal is less than half of the 417 kcal given by the general factors. The tables do not state the factors used, so the value is kept as printed, with a note.
4. **Crop group.** Coffee is listed under vegetables and condiments, as no group fits a beverage crop.
5. **Not added.** Asparagus (Peruvian tables, B 43; FDC ID 168389), rye (168884), purslane (169274), black pepper (170931) and walnut (170187): the records are usable, although purslane rests partly on values without analytical data points, but no source read shows them grown in the Yungas or valleys. The one text that names black pepper describes agroforestry in general.
6. **Reading.** Four articles were opened for the first time and gave no usable evidence: agroforestry in Comarapa and in Alto Beni (*Acta Nova*, 4(2–3), 2009), an *Acta Nova* article on fungi (6(4), 2014) and Keleman Saxena et al. (2023, doi:10.3389/fsufs.2023.1000735). They were searched for candidate names, not read in full. The *Resources* abstract is the fifth document. No news page was used.

## Evidence for yacon, achira, arracacha, beetroot and cabbage

**Date:** 25 December 2026
**Scope:** Bolivian evidence for five existing records, in version 0.44.0. No crop was added and no nutrient value changed.

| Crop | Source | What it shows |
|---|---|---|
| Yacón (*Smallanthus sonchifolius*) | Huaycho et al. (2016), p. 152 | Grown in Mocomoco, Coroico and Irupana (La Paz), mostly for home use; eaten raw as a fruit; cultivation declining |
| Achira (*Canna indica*) | Huaycho et al. (2016), p. 152 | Planted with maize, yacón and other roots in the same area |
| Arracacha (*Arracacia xanthorrhiza*) | Huaycho et al. (2016), p. 161 | Among the crops sown at San Juan de la Miel, Coroico |
| Beetroot (*Beta vulgaris*) | Churqui Fuentes et al. (2014), p. 187; census, p. 50 | All six Iñao communities; 432.7 ha |
| Cabbage (*Brassica oleracea* var. *capitata*) | Churqui Fuentes et al. (2014), p. 187 | Five of six Iñao communities |

### Decisions

1. **Places.** Mocomoco and Irupana are placed at the mean of the community coordinates in Tables 1 and 2 of Huaycho et al. (2016), leaving out Capani Rosaniuni, whose printed longitude lies well to the west of the other three Irupana communities. Achira is placed only at the level of the department, because the source names it for the area as a whole.
2. **Achira species.** The article gives only the common name for achira; it is taken to be the crop of this record.
3. **Census area for cabbage.** The census has a category *Coles*, which may cover several forms of *Brassica oleracea*, so its area is not cited.
4. **No crop added.** Pigeon pea (*Cajanus cajan*; FDC ID 172436; Peruvian tables, T 29) was planted in coca plots of the Yungas, but in trials to cover and improve the soil (Jacobi et al., 2018); no source read shows it as a food there. Ten searches of article abstracts in Crossref, for olive, blueberry, walnut, asparagus, rye, moringa, home gardens and four fruits without evidence, found nothing usable. A scan of the texts already kept gave no other candidate.
5. **Reading.** One document was opened for the first time (Huaycho et al., 2016); its abstract was read, and its body was searched for the crops named here. No news page was used.

## Curation of rye, and evidence for five crops

**Date:** 25 December 2026
**Scope:** one introduced crop with 15 values, and Bolivian evidence for five existing records, in version 0.45.0 (backlog items 27 and 28).

| Crop | Species | Record | Evidence |
|---|---|---|---|
| Rye | *Secale cereale* L. (Poaceae) | USDA SR Legacy, FDC ID 168884, 'Rye grain' | Instituto Nacional de Estadística (2025): 357.4 ha in 2024–2025, of which 348.7 ha in Potosí, 6.6 ha in Tarija and 1.3 ha in La Paz; census: 389.0 ha (p. 47) |

| Existing record | Evidence added |
|---|---|
| Coffee | Area by department, 2024–2025: 26,041.9 ha, of which 24,294.3 ha in La Paz (Instituto Nacional de Estadística, 2025) |
| Cauliflower | Three of six Iñao communities (Churqui Fuentes et al., 2014, p. 187); census, 94.0 ha (p. 50) |
| Pea | Three of six Iñao communities (p. 189); census, 15,692.5 ha of green pea (p. 49) |
| Fig | Four of six Iñao communities, white and black varieties together (p. 190); census, 122.2 ha (p. 48) |
| Grape | Three of six Iñao communities, white and black varieties together (p. 193); census, 2,935.9 ha (p. 48) |

### Decisions

1. **Rye reconsidered.** It was rejected in 0.32.0 and 0.43.0 because no source showed it grown in Bolivia. The department table had not been searched for it; it has a category *Centeno*. The area is small, and the table does not say whether the crop grows in the valleys or the highlands of Potosí. The taxonomy note therefore names the department and does not call rye an important crop of the valleys.
2. **Rye values.** The Peruvian tables list bread and factors for rye flour, but no whole grain. The USDA record has ten samples for most values and none for thiamine, riboflavin, niacin and vitamin A, as the record states.
3. **Statistics.** The table was downloaded again. The departments add up to the national figure within 0.3 % for rye and within 0.01 % for coffee. The figures for 2024–2025 are preliminary.
4. **Other categories in the table.** *Ciruelo* (plum), *guinda* and *lima* were not added. USDA names only 'Prunus spp.' for plum. *Guinda* may be *Prunus cerasus* (FDC ID 173954) or another cherry, and no source read settles it. *Lima* remains unclear, as in 0.35.0. Tea has no record for a food, and sunflower is a lowland crop awaiting a scope decision. Green beans (*vainitas*) and sweet corn (*maíz choclo*) would be second foods of species already present.
5. **Reading.** No new article was opened. The statistics used are one workbook of the Instituto Nacional de Estadística, already cited; its summer and winter tables were read only for their lists of crops. No news page was used.

## Official figures for five crops

**Date:** 25 December 2026
**Scope:** area grown in Bolivia for five existing records, in version 0.46.0. No crop was added and no nutrient value changed.

| Crop | Name in the census | Census 2013 (Instituto Nacional de Estadística, 2015) |
|---|---|---|
| Quince | *Membrillo* | 22.9 ha, p. 49 |
| Mashua | *Izaño* | 118.3 ha, p. 52 |
| Yacón | *Aricoma* | 37.3 ha, p. 52 |
| Achira | *Achira* | 1.7 ha, p. 52 |
| Tarwi | *Tarwi* | 1,263.2 ha, p. 50 |

Quince also gains the 2024–2025 area: 41.0 ha, of which 19.4 ha in Tarija and 10.3 ha in Chuquisaca (Instituto Nacional de Estadística, 2025).

### Decisions

1. **Names.** The census gives common names only. *Aricoma* is matched to yacón because Huaycho et al. (2016) use both names for *Smallanthus sonchifolius*.
2. **Whole census list compared.** All crops in Table 41 of the census (pp. 47–52) were compared with the dataset, to find candidates. Those not covered lack a clear species, a composition record or evidence for the valleys and Yungas, or await the decision on lowland crops.
3. **Watercress again not added.** A trial in *Cibum Scientia* (doi:10.53287/xroc6998eb87j) grew it in aquaponics at Viacha, on the Altiplano, according to a search summary; the site was blocked. The census gives 1.0 ha without a place. Neither shows it in the Yungas or valleys.
4. **Lima bean not placed.** Freyre et al. (1996, doi:10.1007/BF02861451) collected cultivated *Phaseolus lunatus* on an expedition to Cochabamba, Chuquisaca and Tarija, according to a search summary of the abstract. The article was blocked and Crossref holds no abstract, so it was not read and is not cited in the dataset. It may also give a place for ñuña.
5. **Searches.** Ten Crossref searches and several web searches found no usable evidence for the seven crops of backlog item 26, or places for camu-camu, sweet granadilla, cape gooseberry and ñuña. One Crossref search, for mountain papaya, failed. No new document was opened and no news page was used.

## Academic sources for five crops

**Scope:** the unchecked statements for tarwi, maca and oca, and Bolivian articles for potato and peanut, in version 0.48.0. No crop was added and no nutrient value changed.

| Article | Read | Used for |
|---|---|---|
| Cortés-Avendaño et al. (2020) | Full text (PubMed Central, PMC7266797) | Tarwi: alkaloids and debittering |
| Villacrés et al. (2020) | Abstract (Crossref) | Tarwi: fatty acids |
| Gonzales (2012), already cited | Full text (PubMed Central, PMC3184420) | Maca: glucosinolates, macaenes and macamides |
| Zhang et al. (2020) | Abstract (Crossref) | Maca: main glucosinolate; macamides and drying |
| Albihn and Savage (2001) | Abstract (Crossref) | Oca: oxalate |
| Castañeta et al. (2022) | Full text (SciELO Bolivia) | Oca: sun exposure; Omasuyos |
| Churqui Fuentes et al. (2014), already cited | Species list, pp. 187–193 | Potato, p. 193; peanut, p. 189 |

### Decisions

1. **Two reviews not read.** Carvajal-Larenas et al. (2016) and Wang and Zhu (2019) are blocked here and have no abstract in Crossref. The statements that relied on them now cite articles that were read. Carvajal-Larenas et al. is no longer cited in the dataset. Wang and Zhu is still cited for the limited clinical evidence on maca; that statement was not rechecked in this run.
2. **Tarwi alkaloids corrected.** The earlier note named hydroxylupanines. Cortés-Avendaño et al. did not find 13-hydroxylupanine in their ten ecotypes, although earlier work had reported it, so the note names only lupanine (77.2 % of the alkaloids on average) and sparteine (9.9 %).
3. **Tarwi fatty acids narrowed.** The abstract gives fatty-acid groups for one variety, INIAP-450, after processing. It does not name oleic or linoleic acid, so the note no longer does.
4. **Oca oxalate corrected.** No article that was read measured a fall in oxalate in the sun. Castañeta et al. measured soluble solids, colour, moisture, pH and acidity, and only suggest that oxalic acid breaks down. The note now reports what was measured: more oxalate in the skin than in the flesh, less after boiling, and a sweeter tuber after 5 to 10 days in the sun.
5. **Oca in Omasuyos.** The tubers were grown for the study at Apuvillque, at about 4,000 m; the coordinates on the map are those of the article.
6. **Camu-camu left for the next run.** The limit of five new documents was reached. A candidate is Arellano-Acuña et al. (2016, doi:10.17268/sci.agropecu.2016.04.08), whose abstract covers both the vitamin C content and the presence in Bolivia.

## Academic sources for camu-camu, maca and three valley crops

**Scope:** the last unchecked statement (camu-camu), one statement whose source cannot be opened (maca), and an article for common bean, avocado and papaya, in version 0.49.0. No crop was added and no nutrient value changed.

| Article | Read | Used for |
|---|---|---|
| Arellano-Acuña et al. (2016) | Abstract (Crossref) | Camu-camu: vitamin C; native to the Amazon, Bolivia included |
| Shin et al. (2010) | Full text (PubMed Central, PMC2928177) | Maca: clinical evidence |
| Churqui Fuentes et al. (2014), already cited | Species list, pp. 188–190 | Papaya, p. 188 (six communities); common bean, p. 189 (five); avocado, p. 190 (two) |

### Decisions

1. **Maca, source replaced.** The note on limited clinical evidence cited Wang and Zhu (2019). It was marked as checked in version 0.2.0, whose audit compared statements with sources reached by web search. The review cannot be opened now and has no abstract in Crossref, so the mark could not be confirmed. It is replaced by Shin et al. (2010), who found four randomised trials and judged them too few and too small for firm conclusions. The review covers sexual function up to April 2010, so the note says no more than that.
2. **Camu-camu, a claim not repeated.** The abstract says that camu-camu has the highest vitamin C content of any fruit. The note says only that it is very rich in it. The abstract names Bolivia among the countries of distribution, without a place, so the map does not change.
3. **Common bean counted by grain types.** The five communities are those that grow at least one *poroto*; the green bean (*vainita*) is not counted.
4. **Two reviews leave the dataset.** Akter et al. (2011) and Wang and Zhu (2019) are no longer cited there. Two tests used Wang and Zhu as their example of a reference with two authors; they now use Albihn and Savage (2001) and Zhang et al. (2020).
5. **Crops without Bolivian evidence.** Six Crossref searches for Andean blackberry, naranjilla, mountain papaya, giant and sweet granadilla, lima bean, ñuña and pepino dulce found no usable article.

## Recheck of the oldest article citations

**Scope:** seventeen articles cited since the first versions were looked up again in Crossref, in version 0.50.0, and the five crops that relied on articles without a readable abstract gained one that was read. No crop was added and no nutrient value changed.

| Result | Articles |
|---|---|
| Abstract read; statement confirmed | Campos et al. (2006); Chumacero de Schawe et al. (2013); Gutiérrez et al. (2011); Hancock et al. (2010); Larranaga et al. (2017); Montagnac et al. (2009); Park et al. (2012); Zuidema and Boot (2002) |
| Abstract read; confirmed in part | Choque Colque (2026): the abstract names the inter-Andean valleys and limited yields, not the Chaco, which the note takes from p. 117 of the article |
| Abstract read; statement corrected | Lao et al. (2017) |
| No abstract in Crossref; article blocked | He et al. (2002); Nowak et al. (2016); Ortega et al. (2006); Pedreschi and Cisneros-Zevallos (2007); Repo-Carrasco et al. (2003); Repo-Carrasco-Valencia et al. (2010) |
| Record not returned | Tejerina et al. (1997) |

| New article (abstract read in Crossref) | Used for |
|---|---|
| El Hazzam et al. (2020) | Quinoa: bitter saponins, washing as the usual method, low-saponin varieties |
| Amare et al. (2021) | Kiwicha: squalene in the seed |
| Limachi et al. (2023) | Cañihua: fatty acids, phenols and flavonoids of 28 cultivars from the Bolivian Altiplano |
| Campos et al. (2019) | Mashua: glucoaubrietin; effect of cooking |
| Chuntakaruk et al. (2021) | Purple corn: its three main anthocyanins |

### Decisions

1. **Six articles that cannot be reopened stay cited.** Their statements were marked as checked in versions 0.2.0 and 0.3.0, whose audit compared statements with sources reached by web search. Nothing found in this run contradicts them, so they stay, but they could not be confirmed again. They are the first to read if the publishers' sites become reachable.
2. **What the new articles do not support.** El Hazzam et al. do not say in the abstract that saponins lie in the outer layers; Chuntakaruk et al. do not cover the acylated forms, the phenolic acids or quercetin. Those parts still rest on the older article alone.
3. **Purple corn corrected.** The note said that evidence from human studies is limited. The abstract of Lao et al. calls the evidence from cell and animal studies promising and asks for more attention to human health, so the note now says that.
4. **Squalene: one figure not used.** Verma (2022, doi:10.1002/bab.2319) reports up to 7.66 % squalene in raw seeds of *Amaranthus caudatus*. That is more than ten times the figures of Amare et al., and close to the whole fat content they found (8.3–9.2 %). It was not used.

## An article for papalisa, guava, soybean, pineapple and passion fruit

**Scope:** a peer-reviewed Bolivian source for five crops that cited only a report, in version 0.51.0. No crop was added and no nutrient value changed.

**Papalisa.** Choque Choque and Arragan Tancara (2022, Revista Apthapi; introduction and methods read, pp. 2381–2383) tested three local ecotypes at the Choquenaira experimental station from November 2016 to June 2017. They call papalisa an important alternative crop in Bolivia, adapted to 3,000–4,000 m.

The other four are in the species list of Churqui Fuentes et al. (2014), pp. 187–193, which marks each crop in six communities: Azero Norte, Iripití, Las Casas, Pedernal, Potreros and Zapallar.

| Crop | Name in the list | Communities | Page |
|---|---|---|---|
| Guava | *Guayaba* (*Psidium guajava*) | All except Potreros | 190 |
| Soybean | *Soya* (*Glycine max*) | Iripití, Pedernal, Potreros and Zapallar | 189 |
| Pineapple | *Piña* (*Ananas comosus*) | Iripití and Zapallar | 188 |
| Passion fruit | *Maracuyá* (*Passiflora edulis*) | Las Casas and Zapallar | 190 |

### Decisions

1. **Reports kept.** The earlier notes stay next to the article.
2. **Passion fruit form not given.** The list names the species only, so the note does not say whether the fruit is yellow or purple.
3. **Coordinates of the article not used.** It places Choquenaira at 14°16′45″ S, 65°34′23″ W, which lies in the lowlands of Beni, yet also at 3,870 m and 8 km from Viacha. The map uses an approximate position near Viacha.
4. **Searches.** Crossref searches for barley, chia, soursop, thyme, coriander and anise in Bolivia found no usable article. One on soursop (doi:10.70722/padx6478ur20d) studies the leaf, not the fruit.

## Articles for barley, broad bean, orange, chickpea and grapefruit

**Scope:** a peer-reviewed Bolivian source for five crops that cited only a report or a census, in version 0.52.0. No crop was added and no nutrient value changed.

| Article | Read | Used for |
|---|---|---|
| Terán Céspedes (2022) | Introduction and methods, pp. 52–54 | Barley: one of the two main crops of Pucarani, p. 53 |
| Condori et al. (2016) | Abstract (Crossref) | Broad bean: rotation trial at Toralapa in 1993–1994; barley was in the same rotation |
| Ticona Quispe and Zanga Pérez (2025) | Abstract (Crossref) and journal page | Orange: three varieties at Sapecho, Alto Beni |
| Churqui Fuentes et al. (2014), already cited | Species list, pp. 188–192 | Orange, *criollo*, p. 192 (all six communities); chickpea, p. 189 (Pedernal, Potreros); broad bean, p. 189 (Las Casas); grapefruit, *Pomelo*, p. 192 (Las Casas, Zapallar) |

### Decisions

1. **Reports and census kept.** The earlier notes stay next to the articles.
2. **Second author taken from the journal.** Crossref lists only Ticona Quispe for the citrus article, without volume or pages. The journal's own page gives Ruth Zanga Pérez as second author and volume 11(1), pp. 2781–2788.
3. **Map positions.** Pucarani and Toralapa are approximate positions set by the curator; the texts read give no coordinates that were used.
4. **Opened and not cited.** Vigabriel Navarro et al. (2024, doi:10.53287/iguo9951ru99j) estimate barley biomass by drone at Tiahuanaco, La Paz. Terán Céspedes shows more directly that farmers grow it.

## Articles for chia, anise, coconut, apple and apricot

**Scope:** a peer-reviewed Bolivian source for five crops that cited only a report, and a recheck of two open-access articles, in version 0.53.0. No crop was added and no nutrient value changed.

| Article | Read | Used for |
|---|---|---|
| Manzaneda Delgado (2015) | Abstract, introduction and methods, pp. 13–14 | Chia: field trial at the Sapecho station, Alto Beni |
| Quiroga et al. (2012), already cited | Full text (PubMed Central, PMC3484016) | Anise: seed used in infusion (specimen RQ205) |
| Paniagua-Zambrana et al. (2017), Chácobo, already cited | Full text (PubMed Central, PMC5634836) | Coconut: *Cocos nucifera*, edible fruit |
| Churqui Fuentes et al. (2014), already cited | Species list, p. 191 | Apple, *Manzana* (Las Casas, Zapallar); apricot, *Damasco* (Las Casas) |

**Recheck.** The species rows of the two PubMed Central articles were compared with every statement that cites them: 20 for the Chácobo study and 10 for Huacareta. Species, part and use match in all of them.

### Decisions

1. **DOI of the chia article left out.** The article prints doi:10.53287/wrtr5212bx24q, but Crossref returned no record for it. The reference links to the journal's page instead.
2. **Use is not cultivation.** Anise and coconut are marked on the map as used, because these articles record use, not where the plant was grown.
3. **Andean blackberry still without evidence.** Ballington et al. (1995, doi:10.21273/hortsci.30.4.833e; abstract read) name ten *Rubus* species of the Bolivian valleys. *Rubus glaucus* is not among them, so the article is not cited.
4. **Searched without result.** Sesame, lima bean, thyme, linseed, coriander, pear and quince.

## Articles for ñuña, lime, broccoli, linseed and coriander

**Scope:** a peer-reviewed source for five crops that cited only statistics or reports, and a recheck of one open-access article, in version 0.54.0. No crop was added and no nutrient value changed.

| Article | Read | Used for |
|---|---|---|
| Pearson et al. (2012) | Abstract (Crossref) | Ñuña: indigenous to the Andes of Ecuador, Peru and Bolivia; expands when heated |
| Pietrysiak et al. (2020) | Abstract (Crossref) | Ñuña: important food crop in the same countries, eaten mainly as a snack |
| Gutierrez Durán et al. (2019) | Abstract and methods (SciELO Bolivia) | Linseed: grain from Aiquile, Cochabamba |
| Churqui Fuentes et al. (2014), already cited | Species list, pp. 187 and 192 | Broccoli, p. 187 (Iripití); lime, *Citrus latifolia*, p. 192 (all six communities) |
| Keleman Saxena et al. (2023), already cited | Full text (Frontiers) | Coriander: *cilantro* among the herbs, note to Table 8 |

**Recheck.** The six statements that cite Keleman Saxena et al. (2023) match the food list in its Table 8.

### Decisions

1. **Lime missed earlier.** Backlog 30 did not list lime among the crops that Churqui Fuentes et al. could serve, although the species is in their list. They call it *limón grande* in the table and *limón criollo* in the text.
2. **Coriander identified by its common name.** Keleman Saxena et al. give no scientific name for *cilantro*. They list *quilquiña*, the other herb with a similar taste, separately.
3. **Linseed not added to the map from this article.** It says where the grain came from, not that it was grown there.
4. **Ñuña not added to the map from these articles.** They name the country only.
5. **Lead for soursop.** Benquique Claure (2018, *Investigación & Negocios*, 11(18), pp. 123–129) surveyed 190 people in Cobija, Pando, who named the leaf of *sinini* (soursop) as the plant they use most. It is about the leaf, not the fruit, and is left for a later run.
6. **Opened without result.** The study of the *chifleras* of La Paz and El Alto (SciELO Bolivia, S1605-25282015000200002) names none of the remaining crops in its text; its annexes were not read.

## Articles for lima bean, soursop and common bean

**Scope:** a peer-reviewed Bolivian source for two crops that cited only the census, one more for common bean, and a recheck of two open-access articles, in version 0.55.0. No crop was added and no nutrient value changed.

| Article | Read | Used for |
|---|---|---|
| Blair et al. (2012) | Abstract (Crossref) | Lima bean: 22 of the 174 accessions studied |
| Avila et al. (2012) | Abstract (Crossref) | Common bean: southern Bolivia as a probable place of domestication |
| Benquique Claure (2018) | Full text (SciELO Bolivia) | Soursop: leaf used as medicine in Cobija, Pando |

**Recheck.** The eight statements that cite Cocarico et al. (2026) and the one that cites Moreno-Quiroga et al. (2023) were compared with the full text on the publisher's site. They match.

### Decisions

1. **Soursop: use of the leaf.** The article shows that the tree is known and used in Pando under a local name. It does not describe the fruit as food, and the note says so. Its claims about health effects were not used.
2. **Not used for rye, sesame, quince and pear.** Cortez Torrez (2019, *Apthapi*, 5(3), pp. 1757–1782, doi:10.53287/wxor2522ij84b) names all four, but only in a footnote that repeats the list of crops of the national statistics office. These crops already cite that office or a report, so the article would add no evidence.
3. **Other articles opened without result.** Callisaya Mamani (2015, *Apthapi*, 1(1), pp. 94–104) lists pear and leek by their sensitivity to air pollution, not as crops of Bolivia. Web and Crossref searches for granadilla and giant granadilla found no usable article.

## Second recheck of article citations

**Scope:** twenty-three articles cited in earlier versions, checked again in version 0.55.1. Title, authors, year, volume, issue, pages and DOI were compared with Crossref, where it gives them, and each statement with the abstract or the full text. No crop was added and no nutrient value changed.

| Read in this run | Articles | Result |
|---|---|---|
| Full text or its relevant part | Choque Colque (2026); Kaunda and Zhang (2019); Paniagua-Zambrana et al. (2017), *Euterpe*; Salm et al. (2021); Vilar et al. (2014) | Statements confirmed |
| Abstract | Clement et al. (2010); El-Mostafa et al. (2014); Ikeda et al. (2022); Jamali and Nasimi (2014); López-Anido (2021); Méndez-Ancca et al. (2023); Mendieta-Aguilar et al. (2015); Olsen and Schaal (1999); Razifard et al. (2020); Rifqi and Chasani (2024); Rojas et al. (2018); Rüegg et al. (2025); Tejerina et al. (1997); Toro Mamani and Fernández Chávez (2023) | Statements confirmed |
| Bibliographic record only | Angles et al. (2022); Espejo Quispe and Pozo Velázquez (2023); Virgolin et al. (2017); Yuyama et al. (2011) | The record matches. The abstracts do not give the details cited, which come from the full texts read in earlier versions |

### Decisions

1. **Purple corn confirmed in full.** The 0.50.0 recheck read only the abstract of Choque Colque, which does not name the Chaco. The article does, on the page printed as 117. Its footers give the range 100–116 but number the pages from 116 to 132; the reference keeps the range that the journal prints.
2. **Asaí fat range explained.** The abstract of Yuyama et al. gives 4.24–9.74 % fat, while the note says 1.8 to 9.7 g. The lower figure is from the article's Table 3, read in full in version 0.38.0.
3. **Sanky authors kept.** Crossref lists Susana Gómez twice for Rojas et al. (2018). This was treated as a duplicate, and the reference names Gómez once.

## Sweet granadilla and six Bolivian articles

**Scope:** a recheck of six cited articles, and a new source for sweet granadilla, in version 0.56.0. No crop was added and no nutrient value changed.

| Article | Read | Result |
|---|---|---|
| Beck et al. (2024) | Full text, searched for the crops concerned; printed pages checked in the PDF | Taro, coffee, rosemary and turmeric confirmed. Also lists sweet granadilla |
| Lino-Villalba et al. (2022) | Full text, searched for the crop | *Capsicum frutescens*, *aribibi*, confirmed on p. 82 |
| Huaycho et al. (2016) | Full text, searched for the crops | Yacón, arracacha and achira confirmed |
| Mamani Álvarez and Bonifacio Flores (2020) | Abstract | Courgette confirmed |
| Hilaquita Ticona (2017) | Abstract | Kale confirmed |
| Blanco Villacorta (2019) | Abstract | Rocket corrected (decision 2) |

### Decisions

1. **Sweet granadilla.** Beck et al. list *Passiflora ligularis* with a specimen (AF 24610) on p. 140, under the code for areas altered by people and without the code for cultivated plants. The map therefore records it as wild. On p. 104 they call several *Passiflora* species, under the name *granadilla*, common fruits, without naming *P. ligularis*. The note keeps the two statements apart. Earlier runs had missed this entry.
2. **Rocket.** The note said that rocket is little known. The abstract says that people eat few vegetable species because the nutritional composition and benefits of some, such as rocket, are not known. The note was corrected.
3. **Searches.** Crossref searches for giant granadilla, naranjilla, rye, sesame, leek, thyme and lentil, and web searches for cape gooseberry, pepino dulce and naranjilla, found no usable article. The Crossref search for Andean blackberry failed.

## Andean blackberry and nine articles

**Scope:** a recheck of nine cited articles that had not been compared again since they were added, and a first source for Andean blackberry, in version 0.57.0. No crop was added and no nutrient value changed.

| Article | Read in this run | Result |
|---|---|---|
| Churqui Fuentes et al. (2014) | Species list in the PDF, pp. 187–193 | All 37 statements confirmed: species, number of communities and page |
| Albihn and Savage (2001); Arellano-Acuña et al. (2016); Castañeta et al. (2022); Shin et al. (2010); Villacrés et al. (2020); Zhang et al. (2020) | Abstract | Statements confirmed. The abstract of Castañeta et al. names La Paz, not Omasuyos, which comes from the full text read in version 0.48.0 |
| Cortés-Avendaño et al. (2020); Gonzales (2012) | Abstract | Confirmed in part. The percentages, washing time and share of each compound come from the full texts read in version 0.48.0 |
| Espinel Ortiz et al. (2024), new | Full text (PubMed Central, PMC11484635), searched for *R. glaucus* | Used for Andean blackberry |

### Decisions

1. **Andean blackberry has no known collection from Bolivia.** Espinel Ortiz et al. re-identified the one specimen cited for *Rubus glaucus* (Rusby 471) as *R. ruizii*, know of no other, and place the southern limit of the species in the Andes of Ecuador. This does not exclude recent planting. The crop stays, because the methodology prefers but does not require evidence from Bolivia for Andean crops; whether to keep it is a question for the maintainer (backlog item 32).
2. **Quince and pear.** One web search for both found no usable article on Bolivia.

## An article for thyme, huacatay, celery, zapallo and tumbo

**Scope:** one new article for five existing crops, in version 0.58.0. No crop was added and no nutrient value changed.

| Article | Read | Use |
|---|---|---|
| Becerra Cardona (2021), *Temas Sociales* 49 | Section on land use and Tables 1 and 2, pp. 207–209 | Thyme, huacatay, celery and zapallo at Hampaturi, p. 208; tumbo at Retamani, p. 209 |
| Ruiz Díaz Lovera et al. (2024), *Alfa* 8(24), pp. 788–799 | Abstract and affiliations | Not used: sesame, but from Paraguay |

### Decisions

1. **What the tables show.** Both have a column of cultivated species. They rest on the author's observations during visits in 2020 and 2021 and, for Hampaturi, on an earlier book by the author and others. The article is sociological and cites no specimens, so its species names carry less weight than those of a botanical survey.
2. **Thyme by genus.** The table gives *Thymus* without a species, as the report already cited does. The note says so.
3. **What the article adds.** Huacatay was recorded in Bolivia only as a weed that people eat, celery only as a medicinal plant, and zapallo only in a report. The table lists all three as cultivated.
4. **Map.** The article gives no coordinates. Hampaturi is placed by the curator north-east of the city, as an approximate position. Tumbo is placed in the department of La Paz, because the position of Retamani was not found.
5. **Leads that failed.** The weed survey of Espejo Quispe and Pozo Velázquez (2023) names *Physalis peruviana*, but from a study in Colombia. Jacobi et al. (2018) name sesame in a general account of plant succession, not as a crop grown in the Yungas. Neither is used.
6. **Not used.** The same tables list caigua, courgette and other crops that already cite an article, and *Prunus domestica*; plum stays out because its USDA record names no species.

## Bolivian articles for sacha inchi, strawberry, quinoa, prickly pear and tomato

**Scope:** peer-reviewed evidence from Bolivia for five crops, in version 0.59.0. No crop was added and no nutrient value changed.

Some crops cite an article, but not one that places them in Bolivia on the map. This run lists them for the first time (backlog item 33) and starts with sacha inchi, which had no Bolivian source at all, and strawberry, which had only the official area statistics.

| Article | Read | Use |
|---|---|---|
| Manzaneda Delgado (2016), *Apthapi* 2(1) | Abstract, introduction and methods, pp. 96–97 | Sacha inchi: native to the Bolivian Amazon, not widely grown; trial at Sapecho |
| Mamani-Sánchez and Murillo-García (2020), *RIIARn* 7(1) | Abstract, introduction and methods | Strawberry: varieties grown in the department of La Paz, p. 70, citing a thesis of 2000 |
| Churqui Fuentes et al. (2014), already cited | Species list | Quinoa, p. 187 (Las Casas, Pedernal); *Opuntia ficus-indica*, p. 188 (four communities); tomato, p. 193 (all six) |
| Sucojayo Choque et al. (2021), *Apthapi* 7(2), pp. 2119–2133 | Abstract | Not used: strawberry in the inter-Andean zones of Bolivia, but named as *Fragaria* sp. |
| Pillco-Tancara and Quezada-Portugal (2017), *Journal of the Selva Andina Research Society* 8(1), pp. 69–82 | Abstract | Not used: laboratory propagation of strawberry |

### Decisions

1. **DOI of the sacha inchi article.** The article prints doi:10.53287/wrpd1062dn78b, which Crossref does not hold, so the reference links to the journal page.
2. **Mountain papaya.** One web search found no article that shows *Vasconcellea pubescens* in Bolivia.
3. **Tests.** The expected number of mapped crops changes from 126 to 127. The test of a crop without a location used sacha inchi as its example; it now uses naranjilla, which has none.

## Bolivian field studies for wheat, tarwi, kiwicha, cherimoya and Brazil nut

**Scope:** peer-reviewed evidence from Bolivia for five crops of backlog item 33, in version 0.60.0. No crop was added and no nutrient value changed.

| Article | Read | Use |
|---|---|---|
| Mamani Vargas and Blanco Villacorta (2024), *RIIARn* 11(2) | Abstract and study area | Wheat: thirteen lines and two check varieties at Patacamaya |
| Chipana Mendoza et al. (2014), *RIIARn* 1(1) | Abstract, study area and section on consumption | Tarwi: survey of 105 farmers in 22 communities of Puerto Mayor Carabuco |
| Mamani-Vargas et al. (2026), *RIIARn* 13(1) | Abstract, study area and plant material | Kiwicha: ten early lines at Salazar Pampa, Alcalá |
| Churqui Fuentes et al. (2014), already cited | Species list | Cherimoya, p. 187 (Las Casas, Pedernal, Potreros, Zapallar) |
| Zuidema and Boot (2002), already cited | Abstract | Brazil nut: two forest sites in northern Bolivia; now also on the map |

### Decisions

1. **Coordinates of Alcalá.** The article prints 35°33′ S, 78°57′ W, which is outside Bolivia. The record is therefore placed in the department of Chuquisaca, not at a point.
2. **Coordinates of Carabuco.** The position is the centre of the range that the article gives for the municipality (15°34′58″–15°55′54″ S, 68°55′30″–69°09′05″ W).

## Bolivian articles for maca and asaí

**Scope:** peer-reviewed evidence from Bolivia for crops of backlog item 33, in version 0.61.0. No crop was added and no nutrient value changed.

| Article | Read | Use |
|---|---|---|
| Valdivia Zambrana and Almanza (2013), *Revista Boliviana de Química* 30(1) | Full text | Maca: plantations expanding in four departments, p. 74 |
| Velarde V. and Moraes R. (2008), *Ecología en Bolivia* 43(2) | Abstract, introduction and methods | Asaí: *Euterpe precatoria* in two forest sites, 35 and 40 km east of Riberalta |
| Chávez Cury, Abela Gisbert and Rendón Porcel (2016), *Revista Boliviana de Química* 33(5), pp. 158–163 | Abstract, introduction and sampling | Not used for achachairú: see decision 1 |
| Pardo-Molina et al. (2020), *Ecología en Bolivia* 55(2), pp. 111–126 | Text searched for the crops of item 33 | Not used: none is named |
| Hablützel and Huanto (2020), *Ecología en Bolivia* 55(1), pp. 46–61 | Title | Not used: a checklist of fishes |

### Decisions

1. **Achachairú.** The article of 2016 analyses fruit from orchards at Ixiamas, La Paz, known there as achachairú, but names the species *Garcinia gardneriana*. This dataset holds *G. humilis*. The article also says that several species carry the common name. Neither its place nor its values are used.
2. **Maca minerals.** The article also reports minerals of two Bolivian ecotypes. They are not used, because values come only from the two food composition tables.
3. **Searches without a result.** One web search each found no usable article from Bolivia for camu-camu, for cocona, naranjilla and cape gooseberry, or for lima bean, linseed and sesame.

## First articles for rye, quince and pear

**Scope:** three crops of backlog item 30, in version 0.62.0. No crop was added and no nutrient value changed.

| Article | Read | Use |
|---|---|---|
| Aguilar, Piepenstock and Burgoa (2009), *Acta Nova* 4(2–3), congress issue | Study area; text searched for the crops of items 30 and 33 | Rye at Sacaca, p. 427 |
| Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1) | Study area, Table 2 and species list | Quince: *Cydonia oblonga*, cultivated in Loma Larga only, pp. 26 and 50 |
| Conde-Blanco et al. (2018), *Journal of the Selva Andina Research Society* 9(1) | Introduction; text searched for pear and quince | Pear in the valleys of Tarija, p. 4 |
| Stadler-Kaulich (2008), *Acta Nova* 4(1), pp. 188–196 | Section on Vinto; text searched | Not used: see decision 2 |
| Mejia and Estrada (2009), *Acta Nova* 4(2–3), pp. 408–414 | Text searched for the crops of items 30 and 33 | Not used: none is named |

### Decisions

1. **Common names.** The articles on rye and pear use only the common names (*centeno*, *perales*), as the official statistics do. The pear statement reports an event of 1942, and pear is not the subject of that article. A field study of either crop would be stronger evidence.
2. **Cape gooseberry.** Stadler-Kaulich names *Physalis peruviana* among plants that came up by themselves in a plot at Vinto, Cochabamba (p. 193). The text is in the section for news and outreach, and it cites no specimen, so it is not used.

## Field trials for soybean, cucumber, aubergine and courgette

**Scope:** a search for the seven crops of backlog item 30, in version 0.63.0. It found no article for them, but two field trials support four other crops. No crop was added and no nutrient value changed.

| Article | Read | Use |
|---|---|---|
| Blanco Villacorta and Ticona Nina (2024), *Apthapi* 10(1) | Abstract and methods | Cucumber, aubergine and courgette grown under cover at Patacamaya, about 3,789 m |
| Chipana Machaca and Calle M. (2017), *RIIARn* 4(2) | Abstract, introduction and methods | Soybean: eight varieties at Sapecho, Alto Beni |
| Flores Quispe (2016), *Temas Sociales* 38, pp. 269–293 | Text searched for the crops of items 30 and 33 | Not used: none is named |
| *Temas Sociales* 20, article on the peasant economy (file n20a06) | Text searched, as above | Not used: none is named |
| *Acta Nova* 3(4), pp. 697–719, on mycorrhizae in the Valle Alto of Cochabamba | Text searched, as above | Not used: none is named |

### Decisions

1. **Yungas agroforestry article.** Jacobi, Lohse and Milz (2018), read before, was opened again. It names sesame (p. 618) and *Garcinia humilis* (p. 619), but in a general account of plant succession that also calls the mangosteen native. It does not say that either is grown in the Yungas, so it is still not used.
2. **Leek.** An *Apthapi* article of 2015 lists *Allium porrum* in a general table of plants sensitive to air pollution. That is not evidence of the crop in Bolivia.
3. **Where to look next.** Five web searches limited to the allowed hosts found nothing for lentil, sesame, cape gooseberry, pepino dulce, giant granadilla, naranjilla and leek. Repeating them is unlikely to help; herbarium lists or theses may.

## Pigeon pea and Java plum

**Scope:** two introduced crops, added in version 0.64.0 under the 0.14.0 scope decision. The cultivated plants in the species list of Hurtado Ulloa and Moraes R. (2010), read for version 0.62.0, were compared with the dataset.

| Crop | Record | Evidence in Bolivia |
|---|---|---|
| Pigeon pea (*Cajanus cajan*) | USDA SR Legacy, FDC ID 172436 | Masicurí, Vallegrande (p. 44, edible, cultivated, frequency 'almost never'); Yungas of La Paz (Jacobi, Lohse and Milz, 2018, p. 622, soil cover) |
| Java plum (*Syzygium cumini*) | USDA SR Legacy, FDC ID 168150 | Masicurí, Vallegrande (p. 26, use value 2.00; p. 47, edible, cultivated) |

**Checks.** Each record was read twice from the FoodData Central API with the same result. The proximates add up to 100.01 and 100.00 g. The control record, turnip (FDC ID 170465), matched the values in the dataset.

### Decisions

1. **Pigeon pea.** It was rejected in version 0.44.0 because no source showed it as a food in Bolivia; the Vallegrande list now does. The evidence is thin, because the list says that it is almost never used, and the note says so. The Peruvian tables have a row (T 29, 'Frejol palo'), but it reports no fibre or zinc, so the more complete USDA record was used. The energy and macronutrients of the two rows are similar (345 and 343 kcal; 18.4 and 21.7 g protein).
2. **Java plum.** The Peruvian tables have no row under this name. USDA gives no fibre or zinc, and both are left empty.
3. **Setting.** Masicurí lies on a valley floor at 700–850 m, on the lower edge of what the scope calls valleys. If the maintainer decides against lowland crops (backlog), both records should be reviewed.
4. **Photographs.** Both were viewed. The pigeon peas shown are freshly shelled, while the values describe dry seeds; the description of the photograph says so.
5. **Not added.** White mulberry (*Morus alba*; USDA describes *M. nigra*), sorghum (USDA names only 'Sorghum spp.') and lemongrass (*Cymbopogon citratus*; USDA gives the scientific name *Collinsonia canadensis*). Citron is listed only as a medicine, and sunflower only as an ornamental.
6. **Leads read for mountain papaya.** Lemus-Mondaca et al. (2024, *Antioxidants* 13(12), 1521) name Bolivia for the genus *Vasconcellea*, not for *V. pubescens*. An article on species of central Chile (doi:10.3389/fpls.2020.01002) and one on the dry valleys of Bolivia (*Ecología en Bolivia*, S1605-25282003000100004) were searched and do not place it in Bolivia. The latter names the genus *Corryocactus*, not sanky.
7. **Test.** The expected number of mapped crops changes from 127 to 129.

## Valley fruits and Amazonian palms

**Scope:** peer-reviewed sources for six crops, added in version 0.65.0. No nutrient value changes. All three articles were opened in full text.

| Source | Crops | What it shows |
|---|---|---|
| Mendoza García (2020), *RIIARn* 7(2), 73–79 | Apple, peach | Ten-year-old trees at La Tamborada, Cochabamba (17°27'02"S, 66°08'03"W; 2,596 m; p. 75), with the species named |
| Rosales et al. (2026), *Frontiers in Nutrition* 13, 1835492 | Asaí, majo | Fruit of *Euterpe precatoria* and *Oenocarpus bataua* harvested for pulp; seeds from two communities in Pando |
| Flores Quispe (2017), *Temas Sociales* 41, 259–278 | Fig, pacay | Produce reportedly grown for the owner of the Azambo estate, Luribay, in 1952 (p. 274) |

### Decisions

1. **Asaí and majo on the map.** The article gives coordinates for Villa Florida (12.1986°S, 68.6351°W) that lie in the west of Pando, although it places the community in Federico Román, a province in the north-east. Both palms are therefore mapped to the department. The article analyses seeds, so none of its composition data are used.
2. **Luribay.** The article is a history that quotes a land-reform file and uses common names only. The notes give the year, because it does not show present cultivation. The crops are mapped to the department of La Paz. Its undated list of fruits (p. 263) was not used. It also names *ajipa*, which stays out of the dataset: the Peruvian row (U 2) and the USDA record (FDC ID 170073, '*Pachyrhizus* spp.') do not name the species.
3. **Plum not added.** The Cochabamba study includes four plum varieties, but names no species, and the USDA record covers *Prunus* spp.
4. **Soursop.** The article by Benquique Claure (2018) was opened again. It supports the existing note.
5. **Searches without result.** Searches for camu-camu and achachairú in Pando and Beni, and for lima bean, sesame and cape gooseberry among the Tsimane', Guaraní, Mosetén and Yuracaré, found no usable article.

## Sesame, rice and wheat

**Scope:** peer-reviewed sources for three crops, added in version 0.66.0. No nutrient value changes. Four articles were opened in full text.

| Source | Crop | What it shows |
|---|---|---|
| Miranda-Flores et al. (2025), *Revista Boliviana de Química* 42(2), 133–144 | Sesame | *Sesamum indicum*: white seed from markets in Cochabamba, black seed 'from the city of Chuquisaca' (p. 135) |
| Cordero Flores and Manzaneda Delgado (2021), *RIIARn* 8(1), 3–16 | Rice | Six varieties in two seasons at Santa Rosita, San Buenaventura (p. 4) |
| Ticona Quispe et al. (2022), *RIIARn* 9(3), 7–15 | Wheat | Local types grown in the valleys of Charazani, mostly for household use (p. 8) |
| Huayllas Alfaro et al. (2020), *Apthapi* 6(1), 1744–1756 | None | Sprouts of five quinoa varieties at Cota Cota; read and not used, because quinoa has several articles |

### Decisions

1. **Sesame.** The article shows sesame on sale in Cochabamba, so the map records use there, not cultivation. Chuquisaca is given only as the origin of a sample handled by a distributor and is not mapped. The DOI printed in the article (10.53287/kxwh6996bb57e) has no record in Crossref, so the reference links to SciELO.
2. **Linseed and chia.** The same article analyses both, but its samples came from a distributor in Warnes, Santa Cruz, with no place of origin. No note was added.
3. **Composition data not used.** The oilseed and wheat articles report proximate values. Values in the dataset still come only from the two composition databases.
4. **Coordinates.** The rice article prints 57°45' W, 38°20' S, which is in Argentina. San Buenaventura is mapped at an approximate position. Charazani is placed at the centre of the range that its article gives for the municipality.
5. **Searches without result.** Lentil, leek, giant granadilla, naranjilla, cocona and lima bean: no article showing the crop in Bolivia was found.

## Cape gooseberry and four field crops

**Scope:** peer-reviewed sources for five crops, added in version 0.67.0. No nutrient value changes. Five articles were opened in full text.

| Source | Crop | What it shows |
|---|---|---|
| López (2003), *Ecología en Bolivia* 38(1), 27–60 | Cape gooseberry | *Physalis peruviana* in the species list of the dry valleys, 1,500–3,200 m (p. 58) |
| Quispe Choque et al. (2024), *Journal of the Selva Andina Research Society* 15(2), 100–112 | Onion | *Allium cepa*: four cultivars at five sites (p. 102) |
| Terán Céspedes et al. (2023), *RIIARn* 10(2), 41–51 | Oats | *Avena sativa*: five types for grain at Huayanca, Mocomoco (p. 42) |
| Barrientos Llanos et al. (2015), *RIIARn* 2(1), 76–86 | Carrot, lettuce | Greenhouse crops at Pampahasi, La Paz (p. 77) |
| Huerta Maciel et al. (2024), *ALFA* 8(23), 316–330 | None | A peanut trial in Concepción, Paraguay; rejected |

### Decisions

1. **Cape gooseberry.** The 2003 list was opened for version 0.64.0, but only for sanky and mountain papaya, so this entry was missed. It rests on herbarium records, literature and the author's observations, and does not say whether the plant is wild or cultivated or whether the fruit is eaten. The note says only that it occurs there. The map records it as wild, in line with the country report already cited (p. 10).
2. **The same list for other crops.** It was searched for pepino dulce, giant granadilla, naranjilla, cocona, lentil, lima bean and mountain papaya. None is named.
3. **Carrot and lettuce.** The article uses common names and cultivar names only. It also covers chard, beetroot, onion, spinach, cucumber and tomato, which are left for a later run.
4. **Onion on the map.** Kallutaca, Conchiri and Toralapa are mapped. Cullahuani and Curahuara de Carangas are left out.
5. **Test.** The expected number of mapped crops changes from 129 to 130, and cape gooseberry leaves the expected list of crops recorded only for the country.

## Achachairu, nuna and three fruits

**Scope:** peer-reviewed sources for five crops, added in version 0.68.0. No nutrient value changes. Three articles were opened in full text.

| Source | Crop | What it shows |
|---|---|---|
| Ledezma A. et al. (2013), *T'inkazos* 16(34), 93–117 | Achachairú, mango, loquat, mandarin | Calendar of flowering and harvest in growers' plots in Porongo and La Guardia, with the species named (Table 1) |
| Yuste-Lisbona et al. (2012), *BMC Plant Biology* 12, 136 | Ñuña | Accession PHA1037, a 'nuña popbean' from Bolivia, as a parent of a mapping population |
| *Theoretical and Applied Genetics* article on the history of the common bean (PMC11805837) | None | Searched for Bolivia; it names accessions of common bean, with nothing on popping beans in Bolivia |

### Decisions

1. **Achachairú.** The table names *Garcinia humilis*, the species in the dataset. It is a picture in the article and was read by eye. The nutrient values stay `corroborated`; this article has none.
2. **Citation details.** SciELO gives volume 16, issue 34; the printed page says number 33. The SciELO record was followed. The pages of the file carry no numbers, so the notes cite the table.
3. **Mandarin.** The table lists *Citrus reticulata* as *criolla* (harvest March to June) and *ponkan* (March to August), and a hybrid, *Citrus × tangerina* (March to August). The note gives the full range for *C. reticulata*.
4. **Ñuña.** The article gives no place in Bolivia, so the map does not change.
5. **Not added.** The table also covers cherimoya, avocado, guava, coffee, limes and oranges, which already have other articles and are left for a later run. *Guapurú* and *guabirá* have no composition record. Acerola waits for the decision on lowland crops.

## Tacana crops and tomato

**Scope:** peer-reviewed sources for five crops, added in version 0.69.0. No nutrient value changes. Two articles were opened in full text.

| Source | Crop | What it shows |
|---|---|---|
| Lino and Padilla (2016), *Apthapi* 2(2), 26–35 | Cassava, sweet potato, peanut, taro | Crops of four Tacana communities in San Buenaventura and Ixiamas (pp. 28, 32–33) |
| Aguilar Paredes and Blanco Villacorta (2021), *Apthapi* 7(3), 2236–2241 | Tomato | Six varieties of *Solanum lycopersicum* without soil in El Alto (p. 2237) |

### Decisions

1. **Taro or walusa.** The Tacana article names *hualusa* as *Colocasia esculenta*. In this dataset *walusa* is *Xanthosoma sagittifolium*, as in the Chácobo article. The two plants are easily confused, and the article cites no specimen. The species it prints was followed and the note explains the name.
2. **Map.** Cassava, sweet potato and peanut are placed in San Buenaventura, the municipality of Tumupasa. Taro is described from Macahua, in Ixiamas, and is placed in the Amazonian region only.
3. **Not used.** *Pira*, *hahiru*, *bats'i*, *dalendalen* and *ts'idje* have no species name in the article. Its bean is only *Phaseolus* sp. Other crops are listed by common name.
4. **DOI.** The DOI given for the Tacana article (10.53287/fdxz3349vm82k) has no record in Crossref, so the reference links to the journal's page.
5. **Searches without result.** Camu-camu in Beni and Pando, and cocona and giant granadilla among Amazonian peoples: no article showing them at a place in Bolivia was found.

## Coroico crops and pea

**Scope:** peer-reviewed sources for five crops, added in version 0.70.0. No nutrient value changes. Four articles were opened in full text; two are cited.

| Source | Crop | What it shows |
|---|---|---|
| Gonzáles et al. (2011), *Journal of the Selva Andina Research Society* 2(2), 2–12 | Avocado, guava, walusa, coffee | Crops of the study area in Coroico (pp. 2, 5) |
| Maiza et al. (2015), *Journal of the Selva Andina Research Society* 6(1), 10–22 | Pea | Fourteen lines and the local variety around Challapata (p. 12) |

### Decisions

1. **Names.** The Coroico article, a study of fruit flies, prints *Coffea arabica* and *Xanthosoma sagittifolia* (for *X. sagittifolium*). It names avocado (*palta*) and guava (*guayaba*) only in Spanish; both names are unambiguous in Bolivia.
2. **Map.** Coroico is placed from the coordinates of the three communities in the article. The coordinates printed for Challapata (18°45′ S, 66°17′ W) lie well east of the town, so its position is marked as approximate.
3. **Not used.** Antezana et al. (2023), *Acta Nova* 11(1): counts the species in agroforestry plots near Quillacollo but does not name the crops. Cortez Torrez (2019), *Apthapi* 5(3): repeats census figures for Beni, and had been rejected before.

## Altiplano potatoes and vegetables

**Scope:** peer-reviewed sources for five crops, added in version 0.71.0. No nutrient value changes. Five articles were opened in full text; three are cited.

| Source | Crop | What it shows |
|---|---|---|
| Choque P. et al. (2021), *RIIARn* 8(2), 46–53 | Potato | Three native varieties at Jiwasi Chico (Tiahuanacu) and Causaya (Taraco) (pp. 46, 48) |
| Gonzales-Torrico et al. (2022), *Journal of the Selva Andina Biosphere* 10(1), 57–65 | Beetroot, radish, turnip | Three of the six vegetables in a trial at the Condoriri centre; the others are lettuce, carrot and onion (p. 58) |
| Candia Pacheco and Quiroga Sossa (2018), *RIIARn* 5(2), 101–116 | Chard | One variety in a greenhouse in El Alto (p. 102) |

### Decisions

1. **Names.** The Condoriri article names its vegetables only in common English (*turnip, radish, beet*). They are unambiguous.
2. **Map.** The article places the Condoriri centre only in the central highlands, so these crops are placed in the Altiplano.
3. **Potato minerals not used.** The abstract calls Imilla Negra the variety richest in zinc but gives it the lowest figure (0.533 mg/100 g, against 0.900 and 0.690). In any case, values come only from the two food tables.
4. **Read, not yet cited.** Blanco Chura and Arragan Tancara (2020), *RIIARn* 7(2), 66–72: broccoli, variety Di Cicco, at the Patacamaya station (p. 68). It supports a note for broccoli in a later run.
5. **Not used.** Mamani Vargas and Echenique Quezada, *RIIARn* 8(2), from p. 38: four maize varieties at Sapecho. The dataset holds only purple maize, which the trial does not include.
6. **Searches without result.** Leek, lentil and pepino dulce: no Bolivian article found.

## Alto Beni fruits, grape and broccoli

**Scope:** peer-reviewed sources for five crops, added in version 0.72.0. No nutrient value changes. Five articles were opened in full text and four are cited; the broccoli article was read in the previous run.

| Source | Crop | What it shows |
|---|---|---|
| Quelali Mamani and Morales Magne (2024), *Apthapi* 10(3), 2744–2757 | Banana | Varieties of the growers surveyed in the municipality of Alto Beni (p. 2750) |
| Ticona Quispe et al. (2023), *Apthapi* 9(1), 2488–2494 | Plantain | Four varieties at the Sapecho station (pp. 2488–2489) |
| Mamani Pucho and Ticona Aliaga (2019), *Apthapi* 5(1), 1464–1473 | Papaya | Variety Red Lady at Bajo Inicua, Palos Blancos (p. 1464) |
| Ceppi de Lecco and Castillo (2008), *Revista Boliviana de Química* 25(1), 62–69 | Grape | Vineyards of the Central Valley of Tarija (p. 62) |
| Blanco Chura and Arragan Tancara (2020), *RIIARn* 7(2), 66–72 | Broccoli | Variety Di Cicco at Patacamaya (pp. 66, 68) |

### Decisions

1. **Banana or plantain.** The Alto Beni survey uses *banano* and *plátano* for the same crop. Its main variety, Grand Nain, is a Cavendish dessert banana, so the article is cited for banana. The survey is small, so the note gives no percentage.
2. **Grape share.** The article states the figure of 80 % without a source. The note gives its year of publication, because the share may have changed.
3. **DOI.** The DOI given for the papaya article (10.53287/uyqi6428kz89f) has no record in Crossref, so the reference links to the journal's page.
4. **Papaya coordinates.** The article prints 5°20′ S, which is not in Bolivia. The trial is mapped in Alto Beni, the region it names.
5. **Not used.** Espejo Quispe (2023), *RIIARn* 10(3), 29–38, opened again by mistake: it is about aloe and had been rejected before. (Reversed in version 0.78.0.)

## Peppers, cabbage and parsley

**Scope:** peer-reviewed sources for four crops, added in version 0.73.0. No nutrient value changes. Three new articles were opened in full text and two are cited; one article already cited was opened again.

| Source | Crop | What it shows |
|---|---|---|
| Palombo et al. (2024), *Frontiers in Plant Science* 15, 1353991 | Locoto | Origin of *Capsicum pubescens* inferred in the highlands of central-western Bolivia |
| van Zonneveld et al. (2015), *PLoS ONE* 10(9), e0134663 | Ají amarillo | Bolivia as a primary centre of diversity of *C. baccatum* var. *pendulum*; the national collection |
| Becerra Cardona (2021), *Temas Sociales* 49, opened again | Cabbage, parsley | Table 1, cultivated species observed at Hampaturi (p. 208) |

### Decisions

1. **Locoto origin.** The article calls its result a hypothesis that needs more samples. The note says so.
2. **Ají amarillo.** The article is about the species and its varieties in Bolivia, not about the commercial type sold as ají amarillo. The note names the variety *pendulum*. No nutrient or pungency value from the article is used.
3. **Hampaturi.** The table rests on the observations of a sociologist and cites no specimens (see the earlier record for thyme). Both plants are common and easy to recognise.
4. **Map.** The two pepper articles add no place where the crop is grown.
5. **Not used.** Castaño et al. (2025), *Frontiers in Sustainable Food Systems* 9, 1571012: it is about a collection in Colombia.

## Andean roots, Brazil nut and wild cacao

**Scope:** peer-reviewed sources for five crops, added in version 0.74.0. No nutrient value changes. Five articles were opened in full text; three are cited.

| Source | Crop | What it shows |
|---|---|---|
| Choquechambi et al. (2019), *Foods* 8(11), 526 | Isaño, arracacha, yacón | Samples from farmers' fields in Bolivia and Peru |
| Soriano et al. (2017), *PLoS ONE* 12(2), e0170594 | Brazil nut | Income of 24 households in six communities |
| Araujo-Murakami et al. (2021), *Ecología en Bolivia* 56(2), 78–90 | Cacao | Among the most important species of the várzea plots in western Pando (p. 78) |

### Decisions

1. **Composition not used as values.** The first article reports composition on a dry-matter basis. Values still come only from the two food tables; the notes give only the comparison. Its list of collection sites is in a supplement that was not opened, so no place is mapped.
2. **Brazil nut share.** The article gives a share of 44 % of the median net income, but its own amounts (USD 2,811 of 9,389) give 30 %. The note says only that it was the largest source.
3. **Test updated.** Cacao is now also mapped in Pando, as a wild tree, so the expected list of its places in the location test gained that department.
4. **Not used.** Santacruz (2005), *Revista Boliviana de Química* 22(1), 27–33: starch of arracacha, achira and oca. Only the English abstract says that the plants were cultivated in the Bolivian Andean region; the text read says only Andean region and gives no place of collection. Romero (2017), *Revista Ciencia, Tecnología e Innovación* 14(15), 869–876: ají accessions at Yotala, named only as *Capsicum* spp.

## Prickly pear, lemon, cherimoya and grapefruit

**Scope:** peer-reviewed sources for four crops, added in version 0.75.0. No nutrient value changes. All texts below were read in full.

| Source | Crop | What it shows |
|---|---|---|
| Campos et al. (2016), *Revista Ciencia, Tecnología e Innovación* 13(14), 815–826 | Prickly pear | Accessions from five departments, planted at Pasorapa and Tiquipaya |
| Quelali Mamani and Morales Magne (2025), *Apthapi* 11(2), 2871–2883 | Lemon | Grown with orange in the Alto Beni region (Table 12, p. 2875) |
| Ledezma et al. (2013), already cited | Cherimoya | Produced in the temperate valleys of Santa Cruz (introduction) |
| Gonzáles et al. (2011), already cited | Grapefruit | *Toronja* among the main crops of the plots in Coroico (p. 2) |

### Decisions

1. **Prickly pear.** The article gives *Opuntia ficus-indica* only in its introduction and calls the accessions *Opuntia* spp. The use is fodder, not fruit. The note says both. Pasorapa is not in the GeoNames lists available here, so its position is approximate, set by the curator.
2. **Common names.** Lemon, cherimoya and grapefruit are named only in Spanish in these articles. *Lima* was not used for Persian lime, because the name covers other species.
3. **Lúcuma not used.** Ledezma et al. list *P. lucuma* among fruits sampled in lowland Porongo and La Guardia, with no specimen. It may be another *Pouteria*.
4. **Read again.** Ticona Quispe and Zanga Pérez (2025), cited for orange from its abstract, was read in full. The statement holds, and the note no longer says "abstract". Its rootstock is rough lemon (*Citrus jambhiri*), not lemon.
5. **Not used.** Stadler-Kaulich (2008) remains excluded, as decided before. The tarwi article opened (Chipana Mendoza et al., 2014) is already cited.
6. **Searches without result.** Naranjilla, giant granadilla and pepino dulce: no Bolivian article found.

## Isaño, oca, papalisa, barley and spinach

**Scope:** peer-reviewed sources for five crops, added in version 0.76.0. No nutrient value changes. The three articles were opened in full text and the cited passages read.

| Source | Crop | What it shows |
|---|---|---|
| Aruquipa et al. (2016), *RIIARn* 3(2), 146–151 | Isaño, oca, papalisa | Grown together at Huatacana, Mocomoco (p. 147) |
| Ticona Guanto et al. (2016), *RIIARn* 3(1), 39–47 | Barley | Fodder trial at Choquenaira, Viacha |
| Carrasco Nina et al. (2018), *RIIARn* 5(1), 79–88 | Spinach | Greenhouse trial at Cota Cota (p. 80) |

### Decisions

1. **Barley is fodder here.** The note says so. The forage composition printed in the article was not used as a food value.
2. **Issue number.** The pages of the barley article print "vol. 3, n°3"; SciELO lists it as volume 3, issue 1 (June 2016), which is used.
3. **Map.** The coordinates printed for Huatacana (15°30′ S, 69°00′ W) match the point already used for Mocomoco.
4. **Opened, not used.** Salluca et al. (2008), *Revista Boliviana de Química* 25(1), 59–62, analysed isaño, oca, papalisa and arracacha bought in the markets of La Paz; it does not say where they were grown. Barrientos Llanos et al. (2015) is already cited.
5. **Searches without result.** Garlic, pineapple and artichoke: no further Bolivian article found.

## Ginger, tembé, orange, chia and linseed

**Scope:** peer-reviewed sources for five crops, added in version 0.77.0. No nutrient value changes. Both articles were opened in full text and the cited passages read.

| Source | Crop | What it shows |
|---|---|---|
| Díaz-Reviriego et al. (2016), *Ecology and Society* 21(1), article 1 (author manuscript in PubMed Central) | Ginger, tembé, orange | Among the plants found most often in Tsimane’ home gardens |
| Miranda-Flores et al. (2025), already cited for sesame | Chia, linseed | "Oilseeds produced in Bolivia" (p. 134); seed from an exporter in Warnes (p. 135) |

### Decisions

1. **Map.** The first article does not name the two villages, so the crops are mapped to the department of Beni. Warnes is where the exporter is based, not where the seed was grown, so it is not mapped.
2. **Composition not used.** The proximate analysis of chia and linseed in Miranda-Flores et al. is not a source of values under the project's rules. Its Table 2 also gives far less fat for whole seed (chia 1.7 %, linseed 3.6 %) than for flour of the same seed (32.6 % and 43.5 %), so its laboratory results are not quoted.
3. **Other crops named.** The first article also names grapefruit and mango, which already have two articles each.
4. **Rejected.** An article on women's gardens (doi:10.3389/fsufs.2023.1295292) was opened: its sites are in Cauca, Colombia.

## Pineapple, soursop, coconut and cassava

**Scope:** peer-reviewed sources for four crops, added in version 0.78.0. No nutrient value changes. Both articles were opened in full text and the cited passages read.

| Source | Crop | What it shows |
|---|---|---|
| Espejo Quispe (2023), *RIIARn* 10(3), 29–38 | Pineapple, soursop, coconut | Named by species as planted in a plot at Incapampa, Coroico (p. 32); still there in 2020 (p. 34) |
| Mayta Riveros and Manzaneda Delgado (2023), *RIIARn* 10(2), 114–125 | Cassava | Trial of ten varieties at Sapecho, Alto Beni |

### Decisions

1. **An earlier rejection reversed.** Espejo Quispe (2023) had been set aside because its subject is aloe. The plot is one demonstration field of 0.25 ha, but the article names each companion crop by species and says where and when it was planted. That is enough for a note that a crop is grown in a place; it says nothing about how common the crop is.
2. **Authors.** Crossref lists only Manzaneda Delgado for the cassava article. The first page also gives Elizabeth Mayta Riveros as first author.
3. **Not used.** Morales Apaza et al. (2021), *Acta Nova* 10(1), 42–60, processed one pineapple bought in a market and takes its production figures from a news agency.
4. **Rejected.** Tibaduiza-Castañeda et al. (2024), *RIIARn* 11(1), from p. 78: the pineapple and cassava are in Colombia. Peredo Lazarte and Pinto Rios (2020), on Yuracaré medicinal plants, was searched for the crops of this dataset without result.
5. **Sesame checked again.** The sesame note that cites Miranda-Flores et al. (2025) gives only the origin of the seed, so the doubtful fat values of that article do not affect it.

## Lúcuma, bell pepper, strawberry, basil and mint

**Scope:** peer-reviewed sources for five crops, added in version 0.79.0. No nutrient value changes. The five articles, all in *Apthapi*, were opened in full text and the cited passages read.

| Source | Crop | What it shows |
|---|---|---|
| Mamani Callisaya and Tinco Mamani (2021), 7(2), 2158–2163 | Lúcuma | Grown at Río Abajo, sold in La Paz (p. 2159) |
| Mendoza and Ortuño Rojas (2021), 7(1), 2152–2159 | Bell pepper | Trial of three varieties at Cota Cota (p. 2153) |
| Sucojayo Choque et al. (2021), 7(2), 2119–2133 | Strawberry | Under cover in the inter-Andean valleys (p. 2119); trial at Cota Cota (p. 2120) |
| Mamani Clemente et al. (2021), 7(3), 2201–2207 | Basil | Hydroponic trial in El Alto (p. 2202) |
| Ticona Quenta and Fernández Chávez (2023), 9(1), 2477–2487 | Mint | Trial in the city of La Paz (p. 2478) |

### Decisions

1. **Lúcuma.** This is the first source here that shows *Pouteria lucuma* cultivated in Bolivia; the earlier note covers use in Beni. For the origin of the fruit, the article relies on what a market seller told its authors.
2. **Map.** Río Abajo and the San Antonio district are mapped to the department of La Paz. The coordinates printed in the mint article (16°51' S, 68°10'72" W) are not in the city and were not used.
3. **Trials are not farms.** Cota Cota is a university station. The notes say "trial".
4. **DOI.** Crossref has no record of the four articles of 2021, so the journal page is linked.
5. **How they were found.** The titles of both UMSA agronomy journals were listed from their contents pages and from Crossref, instead of by keyword search.
6. **Not used.** From the abstract only: chuño biscuits (doi:10.53287/fhcw4226lh68n), made from potato starch, and nursery palms at Sapecho (doi:10.53287/oueo7678ve55p), which are ornamental species. Highland ethnobotany (doi:10.1155/2012/959285 and doi:10.1186/1746-4269-9-83): the texts were searched and name none of the crops looked for.
7. **Lead for a new crop, not read.** Yellow pitahaya, named *Hylocereus megalanthus* (*Apthapi*, article 284), at Sapecho; a composition record has not been looked for. A study of copoazú at Sapecho also exists (article 230), but that crop still has no composition record.

## Chuño, tumbo, watermelon, huito and loche squash

**Scope:** peer-reviewed sources for five crops, added in version 0.80.0. No nutrient value changes. The three articles were opened in full text and the cited passages read.

| Source | Crop | What it shows |
|---|---|---|
| Valdivieso et al. (2025), *Revista Boliviana de Química* 42(1), 16–25 | Chuño | Potatoes used, then and now (p. 17) |
| Agreda Vargas and Cuajera Nahui (2009), *Acta Nova* 4(2-3), 201–216 | Tumbo | Planted by farmers at Sipe Sipe; yield (p. 213) |
| Toledo Gutiérrez (1996), *Ecología en Bolivia* 27, 31–42 | Watermelon, huito, loche squash | Table 1 of useful plants of Lomerío (pp. 34–39): column 2 is food, column 1 medicine |

### Decisions

1. **Use, not cultivation.** Table 1 mixes wild and cultivated plants without saying which is which, so the three crops are mapped at Lomerío as `use`.
2. **Loche squash.** The dataset entry is the Peruvian landrace *loche* of *Cucurbita moschata*. The article shows the species, under the name *joco*, and the note says so.
3. **Names.** The article writes *Citrullus vulgaris*, a synonym of *C. lanatus*, and *Passiflora mollissima* is the older name of tumbo.
4. **Map.** Sipe Sipe is placed from the coordinates printed for its three communities (17°27′ S, 66°26′ W).
5. **Rejected.** Two articles in Bolivian journals describe work elsewhere: garlic (S2072-92942012000100003) in Lara, Venezuela, and achira starch (S0250-54602013000100012) from Patate, Ecuador.
6. **Pitahaya not added.** The study at Sapecho (*Apthapi*, article 284) was opened and concerns *Hylocereus megalanthus*. USDA SR Legacy has no pitahaya. The Peruvian tables were not consulted in this run.
7. **Leads from the same table.** It also lists as food *Canna indica* (*orí*), soursop, pineapple, avocado, papaya, mango, pigeon pea and several vegetables; garlic is listed as medicine only.
8. **How they were found.** Titles were listed from 298 issues of seven journals in SciELO Bolivia.

## Five crops from the Vallegrande study

**Scope:** peer-reviewed evidence for five crops, added in version 0.81.0. No nutrient value changes and no new reference.

Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1), 20–54, was opened again in full text. Its species list (Annex 1, legend on p. 35) marks each plant by community, use and habitat; "C" under habitat means cultivated.

| Crop | Row | Community | Uses recorded |
|---|---|---|---|
| Achojcha | *Cyclanthera pedata*, p. 41; Table 2, p. 26 | Masicurí | Food, medicine |
| Loche squash | *Cucurbita moschata* (*joco*), p. 41 | Masicurí | Food, animal feed, medicine |
| Passion fruit | *Passiflora edulis* (*maracuyá*), p. 48 | Masicurí | Food, environmental use |
| Andean elderberry | *Sambucus peruviana*, p. 39 | Loma Larga | Animal feed, social and environmental use |
| Achira | *Canna indica*, p. 39 | Loma Larga | Environmental use |

### Decisions

1. **Use as food.** The list does not record elderberry or achira as food at Loma Larga. The notes say so, and the crops are mapped there as grown.
2. **Loche squash.** The article shows the species, not the Peruvian landrace *loche*.
3. **Passion fruit.** The article does not say whether the purple or the yellow form is grown.
4. **Opened without result.** Two articles in the *Journal of the Selva Andina Biosphere* on vegetables in the Altiplano name none of the crops that rest on one article or none: vol. 10(1), 57–65 (doi:10.36610/j.jsab.2022.100100057) and vol. 14(2), 130–145 (doi:10.36610/j.jsabs.20262310).

## Elderberry, cherimoya, huito, watermelon and mandarin

**Scope:** peer-reviewed evidence for five crops, added in version 0.82.0. No nutrient value changes. Both articles were read in full text for the passages cited.

| Source | Crop | What it shows |
|---|---|---|
| Ayma Romay (2011), *Acta Nova* 5(2), 225–246, new | Andean elderberry | *Sambucus peruviana* encouraged at field edges as living fence (p. 232) |
| The same | Cherimoya | Planted near houses or in small orchards (p. 235) |
| Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1), already cited | Huito | *Genipa americana*, cultivated in Masicurí: food, animal feed, social use (p. 50) |
| The same | Watermelon | *Citrullus lanatus*, cultivated in Masicurí: food (p. 40) |
| The same | Mandarin | *Citrus reticulata*, cultivated in Masicurí: food (p. 51) |

### Decisions

1. **Cherimoya's origin.** Ayma Romay calls apple, peach and cherimoya exotic fruit trees. The dataset's classification of cherimoya is not changed here.
2. **Elderberry.** The article does not say that the fruit is eaten.
3. **Map.** Independencia is placed at the position GeoNames gives for the town; the study covers the north of the municipality.
4. **Opened without result.** Valenzuela Celis (2023), *Ciencia y Cultura* 51 (doi:10.35319/rcyc.2023511198), on *Baccharis latifolia* in the valley of La Paz, names none of the crops that need evidence.
5. **Search.** Searches of SciELO Bolivia and UMSA found no article on lentil, leek, pepino dulce, naranjilla or giant granadilla in Bolivia.

## Achiote, avocado, pacay, lemon and apricot

**Scope:** peer-reviewed evidence for five crops, added in version 0.83.0. No nutrient value changes. Three new articles were opened in full text and the cited passages read.

| Source | Crop | What it shows |
|---|---|---|
| Taboada and Salm (1997), *Ecología en Bolivia* 29, 45–50 | Achiote | Study site (p. 45), nine varieties (p. 46), pigment content (p. 48) |
| Vargas R. (1997), *Ecología en Bolivia* 29, 19–44 | Avocado | *Persea americana* in home gardens of Muchanes, for medicine (p. 32) |
| Coppens (2014), *Acta Nova* 6(3), 268–287 | Pacay, lemon, apricot | Fruit trees planted between December 2012 and March 2013 on three farms (pp. 271–272) |

### Decisions

1. **Tarata.** The trees were planted by a project as a trial. The article does not report whether they bore fruit, so the notes say "planted in trial plots".
2. **Pacay.** The article gives only the common name, which covers several species of *Inga*.
3. **Achiote.** The pigment content is stated as a finding of the article. It is not a nutrient value of the dataset.
4. **Map.** Muchanes is placed from the coordinates printed in the article (15°12′ S, 67°15′ W); Caranavi and Tarata at the positions GeoNames gives for the towns.
5. **Opened without result.** Antezana et al. (2023), *Acta Nova* 11(1), 3–16 (doi:10.35319/acta-nova.202311), describes three agroforestry gardens near Cochabamba, but the text searched names none of the crops that need evidence. An earlier record had already rejected it.

## Asaí, majo, broad bean, guava and huito

**Scope:** peer-reviewed evidence for five crops, added in version 0.84.0. No nutrient value changes. The articles were opened in full text and the cited passages read.

| Source | Crop | What it shows |
|---|---|---|
| Enriquez E. (2013), *Tinkazos* 16(34), 119–131, new | Asaí, majo | Suppliers in 16 de Mayo, Buyuyo and Limera, Pando; processing trials, November 2011 to November 2012 |
| Chambi et al. (2012), *Revista Boliviana de Química* 29(1), 111–119, new | Broad bean | Sampled in farm plots of Poopó, Oruro; arsenic and lead results (p. 118) |
| Lino-Villalba et al. (2022), *Ecología en Bolivia* 57(2), 57–82, already cited | Guava, huito | Food plants commonly grown in house yards at Lomerío (p. 62) |

### Decisions

1. **Page numbers.** The body of the *Tinkazos* article is only available as a web page without page numbers, so its notes give none. Its printed heading gives pp. 119–131; the index of the site says 130.
2. **Nutrient figures not used.** The same article quotes protein and mineral contents from other works. They are not taken over.
3. **Broad bean.** The limits are those the study adopted for plant samples, not food-safety limits for Bolivia. Potato at Poopó also exceeded the arsenic limit in one sample; no note was added for it.
4. **Map.** Poopó is placed from the coordinates printed in the article (18°12′ S, 67°04′ W). Huito at Lomerío changes from "use" to "grown", because the 2022 article says that it is cultivated there.
5. **Copoazú.** The *Tinkazos* article shows it in Pando, but the crop still has no composition record.
6. **Opened without result.** Limpias Hurtado et al. (2025), *Ciencia y Cultura* 55 (doi:10.35319/rcyc.2025551389), studies wild fruits of the Chiquitanía. It names a *lúcuma* as *Pouteria lucuma*, while the Monkoxɨ article gives *P. macrophylla* for the *lúcuma* of that region, so it was not used for lúcuma.

## Tamarind, soursop, achiote, cañahua and yacón

**Scope:** peer-reviewed evidence for five crops, added in version 0.85.0. No nutrient value changes.

| Source | Read | Crop | What it shows |
|---|---|---|---|
| Quelali Mamani and Morales Magne (2024), *Apthapi* 10(3), 2730–2743 | Full text | Tamarind, soursop, achiote | Trees counted in two agroforestry plots at Sapecho (p. 2733) |
| Guzmán Delgado (2024), *Varianza* 24, 33–41 | Abstract only | Cañahua | Factors of grain weight in six varieties at Kallutaca |
| Lupaca Mamani (2023), *RIIARn* 10(3), 83–93 | Full text | Yacón | Survey of 214 people in the city of La Paz (p. 85) |

### Decisions

1. **Sapecho counts.** The article gives totals of 410 trees for plot I and 179 for plot II, but its percentages only fit if the two totals are exchanged (52 cacao trees are 29.1 % of 179, not of 410). The notes therefore use only the presence of the species, not the percentages.
2. **Tamarind.** The evidence is one tree at a research station. It shows that the species grows in Alto Beni, not that it is a common crop there.
3. **Yacón.** The survey used a convenience sample and concerns buying intention. It is not evidence of where the crop is grown, so the map does not change.
4. **Cañahua.** The full text is on `ojs.umsa.bo`, which is not reachable from the curation environment. The abstract was read in Crossref.
5. **Opened without use.** Gonzales Mamani et al. (2024), *Apthapi* 10(3), 2774–2778, on cassava at Sapecho (doi:10.53287/ghak6135pt65w): cassava already cites a field trial from the same station.
6. **Lead, not read.** A project report on forest fruits of northern La Paz (doi:10.53287/iwwu7450jh31w) is a book, not a peer-reviewed article, and is held on a site that is not reachable.

## Aguaje, cowpea, oregano, garlic and achira

**Scope:** peer-reviewed evidence for five crops, added in version 0.86.0. No nutrient value changes. The articles already cited in the dataset were searched for crops that they name but that did not cite them.

| Source | Read again | Crop | What it shows |
|---|---|---|---|
| Paniagua-Zambrana et al. (2017), Chácobo ethnobotany | Species table, full text | Aguaje | Edible fruit (HUMFOOD), as *Mauritia flexuosa*, palma real |
| Churqui et al. (2014), *Acta Nova* 6(3) | Table, p. 190 | Cowpea, oregano | Grown in six and in four of six communities |
| Toledo Gutiérrez (1996), *Ecología en Bolivia* 27 | Table 1, pp. 34–35, checked on the page image | Garlic, achira | Medicinal use; food use |

### Decisions

1. **Achira.** Lomerío records *Canna indica* as food, while Vallegrande records no use as food. Both notes stay, because they describe different places.
2. **Garlic.** The Lomerío table marks garlic under medicine only, so the note does not call it a food there.
3. **Pomelo.** Jacobi et al. (2018) name *Citrus maxima* only as an example of a cultivated tree of tropical agroforestry. That does not show it in the Yungas, so it was not used.
4. **Pepino dulce.** Kaunda and Zhang (2019) list the countries where *Solanum muricatum* grows, and Bolivia is not among them.
5. **Searches without result.** Lentil, leek, naranjilla and pepino dulce: no Bolivian article found. Cortez Torrez (2019) was opened again and stays rejected. An article on crop yields in Bolivia, *Apthapi* (S2519-93822016000100004), did not open on SciELO Bolivia (its address redirects to an empty record) and was not read.

## Rosemary, artichoke, celery, parsley and ginger

**Scope:** peer-reviewed evidence for five crops, added in version 0.87.0. No nutrient value changes.

| Source | Read | Crop | What it shows |
|---|---|---|---|
| Justo-Chipana and Moraes R. (2015), *Ecología en Bolivia* 50(2), 66–90 | Full text with annexes | Rosemary, artichoke, celery, parsley | Species, plant part, city and use value in Annex 3 (pp. 83, 84 and 88) |
| Orellana Aguilar and Mamani Rosas (2021), *Revista Científica de Salud UNITEPC* 8(2), 53–60 | Full text | Ginger | Survey of 1,520 people in the metropolitan area of Cochabamba (abstract, p. 53) |

### Decisions

1. **Earlier reading corrected.** The market study was opened in an earlier run and set aside, because its text seemed to name none of the crops then missing an article; its annexes were not read. Annex 3 names four crops of the dataset at species level.
2. **Sale is not cultivation.** Both articles show use, so the map marks them as use. The annex gives El Alto for all four crops, and La Paz also for rosemary and artichoke.
3. **Medicinal use.** The notes report what people use. They make no claim about effects on health.
4. **Artichoke.** The study records *Cynara cardunculus* under the name *alcachofa*. The part sold is the leaf and stem, while the nutrient record is for the head.
5. **Garlic not used.** The market study names it only as *Allium* sp. (*ajo macho*), so the species is not certain.
6. **Opened without use.** Three articles name none of the thinly sourced crops as grown or used: medicinal plants of the Yuracaré in TIPNIS (S1012-29662020000100008), and two forest inventories in *Ecología en Bolivia* 41(2), 99–116 and 117–129.

## Cumin, barley, broad bean, pea and purple corn

**Scope:** food uses of five crops, added in version 0.88.0. No nutrient value changes.

**Source:** Cocarico et al. (2026), *Frontiers in Nutrition* 13, 1826362, already cited. The full text was read again, and its supplementary file was opened for the first time (PubMed Central, PMC13238266, `Table_1.docx`).

| Crop | Where | What it shows |
|---|---|---|
| Cumin | Results; supplementary table 3 | *Cuminum cyminum*, 47 entries; an ingredient of *wayk’a* |
| Barley | Supplementary tables 2 and 3 | *Siwar aku* and *pitu*, toasted flour |
| Broad bean, pea | Supplementary table 2 | Toasted, boiled as *mut’i*, or baked in the pod |
| Purple corn | Supplementary table 3 | *Api*, a drink of purple maize flour |

### Decisions

1. **Use, not cultivation.** The records are of food use, so the map marks them as use. Most communities studied are on the Altiplano.
2. **Pea.** The article calls the species *Lathyrus oleraceus*, a synonym of *Pisum sativum*.
3. **Supplement.** It holds preparations, not the full list of 213 species, so it does not help with crops that the article does not name.
4. **Pomelo not used.** Gonzáles et al. (2011) name *pomelos* and *toronjas* among the citrus of family orchards in Coroico, but give no scientific names, and Bolivian use of the two words varies.
5. **Opened without use.** Two search results proved to be articles already cited (Miranda-Flores et al., 2025; Terán Céspedes et al., 2023).
6. **Leads not read.** Two articles in *Cibum Scientia* are on a host that is not reachable.

## Cacao, pigeon pea, peach palm, rice and pineapple

**Scope:** peer-reviewed evidence for five crops, added in version 0.89.0. No nutrient value changes.

| Source | Read | Crop | What it shows |
|---|---|---|---|
| Jacobi et al. (2014), *Acta Nova* 6(4), 351–383 | Full text, searched by crop | Cacao, pigeon pea, peach palm | Cacao farms of Alto Beni; interviews with 52 households (pp. 354, 362 and 371) |
| Naoki, Gómez and Schneider (2017), *Ecología en Bolivia* 52(2), 100–115 | Full text, searched by crop | Rice, pineapple | Short-cycle plants of the successional system at Sara Ana (p. 103) |

### Decisions

1. **Common names.** Naoki et al. name rice and pineapple by their Spanish names only (*arroz*, *piña*). Neither is ambiguous.
2. **Organic share.** The figure of 40 % is a personal communication from the cooperative El Ceibo, quoted by the article.
3. **Map.** Four crops gain a place in Alto Beni. Cacao is already mapped there.
4. **Rejected.** Three greenhouse trials of melon in journals of the Selva Andina group (S2072-92942021000100005, S2308-38592023000100084 and S2308-38592024000100004) took place in Manabí, Ecuador. They do not show the crop in Bolivia.

## Peach, apple, apricot, beetroot and radish

**Scope:** peer-reviewed evidence for five crops and one correction, added in version 0.90.0. No nutrient value changes.

**Source:** Saravia Paton (2009), *Acta Nova* 4(2–3), 230–235, full text. The materials section (p. 232) lists the fruit trees and vegetables of small family orchards at Iscaypata, in the municipality of Vinto, Cochabamba.

### Decisions

1. **What it shows.** The project gave plants and seeds to farmers. The article reports one year of a pilot, without yields, so the notes say that the crops were planted, not that they are main crops.
2. **Special issue.** The article is in an issue of *Acta Nova* with papers of a national agroforestry congress.
3. **Common names.** The article gives Spanish names only. *Damasco* is the name of the apricot in Bolivian sources already cited. Plum (*ciruelo*) is not in the dataset. The article also names tumbo, lettuce and cabbage, which can use it in a later run.
4. **Map.** The place is the town of Vinto, from the gazetteer, because the community is not listed.
5. **Correction to cacao.** The note of version 0.89.0 on organic certification now says that the figure comes from the cooperative El Ceibo, as the article does.
6. **Opened without use.** An economic model for potato, quinoa and barley in Umala, La Paz (doi:10.53287/jqne6519dg76e) and a review of local adaptation to climate change (S1990-74512013000200002) add nothing for the thinly sourced crops, and a study of the Ilaló volcano (doi:10.53287/duna1890ck53z) is from Ecuador.

## Sweet potato, peanut, fig, locoto and grape

**Scope:** peer-reviewed evidence for five crops, added in version 0.91.0. No nutrient value changes.

**Source:** Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1), 20–54, already cited. The rows of its species list (Annex 1) were read again in the full text, with the legend on p. 35.

| Crop | Species in the list | Community | Page |
|---|---|---|---|
| Sweet potato | *Ipomoea batatas* | Loma Larga, Masicurí | 40 |
| Peanut | *Arachis hypogaea* | Loma Larga, Masicurí | 44 |
| Fig | *Ficus carica* | Loma Larga | 46 |
| Locoto | *Capsicum pubescens* | Loma Larga, Masicurí | 52 |
| Grape | *Vitis vinifera* | Masicurí | 53 |

### Decisions

1. **Reading of the codes.** All five rows give "C" for use (edible) and "C" for habitat (cultivated). The notes on sale follow the code for destination: family, local and provincial.
2. **Rows not used.** The list prints *Hordeum vulgare* with the name *arveja* (pea), so that row is not reliable for barley or pea. It gives *Citrus limetta* for *lima*, which is not the lime of the dataset.
3. **No new document** was opened in this run.

## Potato, oca, ulluco, oats and coffee

**Scope:** peer-reviewed evidence for five crops, added in version 0.92.0. No nutrient value changes.

| Source | Read | Crop | What it shows |
|---|---|---|---|
| Medrano Ocampo et al. (2009), *Acta Nova* 4(2–3), 217–229 | Full text, searched by crop | Potato, oca, ulluco, oats | Crops usually grown in two communities of Tapacarí (p. 220) |
| Guzmán Rivero and Levy Mérida (2009), *Acta Nova* 4(2–3), 263–280 | Full text, searched by crop | Coffee | One of six dominant crops of Alto Beni (p. 264) |

### Decisions

1. **Common names.** Both articles give Spanish names only: *papa*, *oca*, *papalisa*, *avena* and *café*. *Papalisa* is the Bolivian name of ulluco. The coffee species is not stated.
2. **Kind of study.** The Tapacarí article is a participatory survey, which its authors do not call research. It is used only for the crops that people grow.
3. **Mango and grapefruit not used.** The second article names them only as fruit trees to which one biomass equation applies.
4. **Special issue.** Both are in an issue of *Acta Nova* with papers of a national agroforestry congress.
5. **Opened without use.** Gruberg Cazón and Azero (2009), a sustainability assessment in Alto Beni (S1683-07892009000100005), names none of the thinly sourced crops.

## Carambola, papaya, coconut, onion and carrot

**Scope:** peer-reviewed evidence for five crops, added in version 0.93.0. No nutrient value changes.

| Source | Read | Crop | What it shows |
|---|---|---|---|
| Busch (2009), *Acta Nova* 4(2–3), 284–299 | Full text, searched by crop | Carambola, papaya, coconut | Fruit in agroforestry plots of Alto Beni (p. 294) |
| Saavedra Loayza et al. (2026), *Journal of the Selva Andina Biosphere* 14(2), 130–145 | Full text, searched by crop | Onion, carrot | *Allium cepa* and *Daucus carota* in agroforestry plots of three communities of Caracollo (p. 133) |

### Decisions

1. **Common names.** Busch gives Spanish names only: *carambola*, *papaya* and *coco*. The article is an extract of a project report on six plots, in an issue with papers of a national agroforestry congress.
2. **Coconut.** The article says only that coconut and mango grow poorly under shade in other plots. The note repeats that and does not present coconut as a main crop. Mango can use the same sentence in a later run.
3. **Map.** Caracollo is not in the gazetteer, so onion and carrot are placed at the department of Oruro.
4. **Opened again without use.** Stadler-Kaulich (2008) and Antezana et al. (2023) had been set aside in earlier runs, and those decisions stand.

## Lettuce, radish, guava, prickly pear and lemon

**Scope:** peer-reviewed evidence for five crops, added in version 0.94.0. No nutrient value changes.

| Source | Read | Crop | What it shows |
|---|---|---|---|
| Ledezma Zurita et al. (2025), *Acta Nova* 12(2), 174–187 | Full text, searched by crop | Lettuce, radish | *Lactuca sativa* and *Raphanus sativus* in a greenhouse trial in Tiraque (pp. 177 and 181) |
| Stadler-Kaulich and Mamani (2009), *Acta Nova* 4(2–3), 330–337 | Full text, searched by crop | Guava, prickly pear, lemon | *Psidium guajava*, *Opuntia ficus-indica* and *Citrus limon* (printed *lemon*) planted at Combuyo Alto (pp. 333 and 335) |

### Decisions

1. **Same plot as an article set aside.** Stadler-Kaulich (2008) describes this plot too, in the section for news and outreach, and stays excluded. The 2009 article is in the issue with papers of a national agroforestry congress. It is a reflection with one practical example, so it is used only for what was planted and picked.
2. **Cape gooseberry not used.** The 2009 article also names *Physalis peruviana*, as a plant that came up by itself. The earlier decision not to use that observation stands.
3. **Map.** Combuyo Alto is placed at Vinto, the municipality that the 2008 article gives for the plot. Tiraque is not in the gazetteer, so lettuce and radish are placed at the department of Cochabamba.
4. **Opened without use.** Vallejos Arnéz et al. (2021), *Journal of the Selva Andina Biosphere* 9(2) (doi:10.36610/j.jsab.2021.090200069), tests *Lupinus albus* and *L. angustifolius*, which are not the tarwi of the dataset. Beck (2009), *Acta Nova* 4(2–3), 439–443, names none of the crops that need evidence.
5. **DOI.** The DOI of Ledezma Zurita et al. (2025) is printed on the article and given by SciELO Bolivia, but Crossref returned no record for it on 28 December 2026. The reference is therefore marked as checked against the index, not against Crossref.

## Comparison of references with Crossref

**Scope:** the 92 references marked `crossref`, compared on 28 December 2026 and corrected in version 0.95.0. No nutrient value and no statement about a crop changes.

**Method:** title, year, volume, issue, pages and all authors of each reference were compared with the Crossref record for its DOI. All 92 DOIs have a record; all were compared in full. Four articles were also compared with their pages on the journals' own sites, and the PDF of one was opened.

### Corrections

| Reference | Change | Reason |
|---|---|---|
| Choque Colque (2026) | Pages 100–116 become 116–132 | The pages of the PDF are numbered 116 to 132 and the journal's record gives that range; Crossref starts at 116. Only the footer prints 100–116. This replaces the earlier decision to keep the footer's range |
| Choque Colque (2026); Quelali Mamani and Morales Magne (2024, 2025) | Marked `indexed-record` | Crossref gives no volume; the journal's record or PDF does |
| Mayta Riveros and Manzaneda Delgado (2023) | Marked `indexed-record` | Crossref lists the second author only; the journal lists both |
| 15 references | Issue number added | Given by Crossref and missing here. One of them, Repo-Carrasco et al. (2003), was the example in the test for references without an issue; the test now uses Guzmán Delgado (2024) and also checks the corrected reference |

### Differences kept

1. **Authors.** The Crossref records for Castañeta et al. (2022) and Rojas et al. (2018) hold empty or repeated authors. Two others leave out a co-author: Quelali Mamani and Morales Magne, above, and Ticona Quispe et al. (2023).
2. **Pages.** Article numbers are kept where Crossref gives the page count (Gonzales, 2012; Vilar et al., 2014), and full ranges where it gives one page or starts late (Cordero Flores, 2021; Gonzales Torrico, 2022).
3. **Open question.** Crossref dates Rojas et al. to 31 December 2018, but the article is in volume 85(2) of its journal, which may be the issue of 2019. The site of the journal could not be reached, so the year stays as in Crossref.
4. **Varianza.** Crossref gives 24 as both volume and issue of Guzmán Delgado (2024); only the volume is kept.

## Journal references and five Vallegrande crops

**Scope:** the journal references not confirmed in Crossref, and peer-reviewed evidence for five crops, in version 0.96.0. No nutrient value changes.

### References compared

Title, authors, year, volume, issue and pages were compared on 28 December 2026 with SciELO Bolivia (47 references; five of them with the header of the PDF) and with the journals of UMSA (15 references). Four more had been compared for version 0.95.0, and Ledezma Zurita et al. (2025) for version 0.94.0.

1. **One link changed.** Ledezma Zurita et al. (2025) carried a DOI that Crossref does not hold. As for the other articles in that position, the reference now links to the journal's page. This replaces decision 5 of version 0.94.0.
2. **Unregistered DOIs.** SciELO gives doi:10.53287/zhee8928ha24t for Valdivieso et al. (2025), and Crossref returned no record for it. It stays out, like those noted in earlier records.
3. **Differences kept.** The PDF of Ceppi de Lecco and Castillo (2008) prints *Lecco*; SciELO writes *Lecho*. The article of Enriquez (2013) prints pp. 119–131; SciELO ends it at 130. Four references of journals numbered without volumes keep that number as the volume.
4. **Journal names.** Nine references said *Revista Apthapi* and one *RIIARn*. They now use the names of the other references to the same journals.

### Crops

Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1), 20–54, already cited; rows of the species list (Annex 1), all marked as cultivated and edible.

| Crop | Species in the list | Community | Page |
|---|---|---|---|
| Common bean | *Phaseolus vulgaris* | Loma Larga, Masicurí | 45 |
| Lacayote | *Cucurbita ficifolia* | Loma Larga | 40 |
| Zapallo | *Cucurbita maxima* | Loma Larga | 40 |
| Cabbage | *Brassica oleracea* (*repollo*) | Masicurí | 39 |
| Bell pepper | *Capsicum annuum* (*pimentón*) | Masicurí | 51 |

No new document was opened for the crops.

## Pigeon pea, rice and tree tomato

**Scope:** peer-reviewed evidence for three crops, added in version 0.97.0. No nutrient value changes.

| Source | Read | Crop | What it shows |
|---|---|---|---|
| Núñez Núñez (2009), *Acta Nova* 4(2–3), 396–407 | Full text, searched by crop; study area read | Pigeon pea, rice | A field trial of *Cajanus cajan* in three Tsimane’ communities near San Borja, and the crops of the area (p. 398) |
| Morillo et al. (2025), *Plants* 14(6), 874 (PMC11944818) | Full text, searched for Bolivia | Tree tomato | Introduction: probable centre of origin and domestication |

### Decisions

1. **Tree tomato.** The statement on origin is in the introduction and rests on another work, which was not opened. The species is native, so the note concerns its origin; it does not show cultivation, and no place is added to the map.
2. **Naranjilla.** Morillo et al. study *Solanum quitoense* too, with material from Ecuador. It says nothing about Bolivia, so naranjilla stays without an article.
3. **Opened without use.** The text of an overview of *Physalis peruviana* (PMC8523295) does not name Bolivia. Cortez Torrez (2019), *Apthapi* 5(1), 1524–1538, on the main field crops of 2016, works from national statistics and names none of the thinly sourced crops.
4. **Searches without result.** Web searches limited to SciELO Bolivia, PubMed Central, Frontiers and the journals of UMSA found no Bolivian article for lentil, pepino dulce, giant granadilla, naranjilla or leek.

## Onion, peach, broad bean, mango and grapefruit

**Scope:** peer-reviewed evidence for five crops, added in version 0.98.0. No nutrient value changes.

| Source, already cited | Crop | What it shows |
|---|---|---|
| Agreda Vargas and Cuajera Nahui (2009), *Acta Nova* 4(2–3), 201–216 | Onion, peach, broad bean | *Allium cepa*, *Prunus persica* and *Vicia faba* (printed *fabae*) in farm plots of three communities of Sipe Sipe (pp. 206–208) |
| Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1), 20–54 | Mango, grapefruit | *Mangifera indica* (p. 35) and *Citrus paradisi* (p. 51), cultivated and eaten in Masicurí |

### Decisions

1. **Grapefruit.** The list prints *Citrus paradisi* with the local name *grey*, which the note repeats. It lists no pomelo (*C. maxima*).
2. **Opened again without use.** Justo-Chipana and Moraes R. (2015), on medicinal plants sold in La Paz and El Alto, names no coriander, anise (*Pimpinella anisum*) or thyme.
3. **Searches without result.** Web searches limited to SciELO Bolivia, PubMed Central, Frontiers and the journals of UMSA found no new article for pear, quince, pomegranate, melon, coriander, anise or thyme.

## Paico, peppermint, spearmint, fig and basil

**Scope:** peer-reviewed evidence of use for five crops, added in version 0.99.0. No nutrient value changes.

| Source, already cited | Crop | What it shows |
|---|---|---|
| Justo-Chipana and Moraes R. (2015), *Ecología en Bolivia* 50(2), 66–90, Annex 3 | Paico, peppermint, spearmint, fig | *Dysphania ambrosioides* (p. 83), *Mentha* × *piperita* and *M. spicata* (p. 87) and *Ficus carica* (p. 88), each with a herbarium voucher |
| Toledo Gutiérrez (1996), *Ecología en Bolivia* 27, 31–42, Table 1 | Basil | *Ocimum basilicum*, medicine only (p. 37, checked on the page image) |

### Decisions

1. **Use, not cultivation.** Both sources record plants sold or used as remedies. The map marks them as use, and the notes give no medical claim as fact.
2. **City.** Paico is listed for La Paz and El Alto, the other three for El Alto only. Paico is mapped at El Alto.
3. **Turnip not used.** The study on traders lists *Brassica rapa* under the name *mostaza*, with leaf, stem, flower and root as a remedy. It is not shown to be the turnip.

## Walusa, arracacha, yacón, lúcuma and mango

**Scope:** peer-reviewed evidence for five crops, added in version 0.100.0. No nutrient value changes.

| Source | Read | Used for | What it shows |
|---|---|---|---|
| Beck et al. (2024), *Ecología en Bolivia* 59(2), 85–151, already cited | Full text and species list | Walusa, arracacha, mango | *Xanthosoma sagittifolium* (pp. 101, 104, 120), *Arracacia xanthorrhiza* and mangoes (p. 101) are grown at Apa-Apa; specimens of cultivated *A. xanthorrhiza* and *Mangifera indica* (p. 119) |
| The same | The same | Yacón, lúcuma | Listed as cultivated (*Smallanthus sonchifolius*, p. 124; *Pouteria lucuma*, p. 145) and among the food plants (p. 151) |

### Decisions

1. **Opened without use.** Roldán and Larrea (2003), *Ecología en Bolivia* 38(2), 125–140, title page and abstract: forest trees whose fruits are eaten by wild animals. *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 6(2), whole issue, searched by name: rocket only, already cited. An article in *Frontiers in Food Science and Technology* (2026, doi 10.3389/frfst.2026.1756456): its page does not mention Bolivia.
2. **Searches without result.** Web searches limited to SciELO Bolivia, the journals of UMSA, PubMed Central and Frontiers found no new article for chickpea, sesame, cauliflower, kale, leek, naranjilla or cape gooseberry in Bolivia.

## Locoto, avocado, papaya, paico and chia

**Scope:** peer-reviewed evidence for five crops, added in version 0.101.0. No nutrient value changes. No new document was opened: the source is Beck et al. (2024), *Ecología en Bolivia* 59(2), 85–151, read in full for the record above.

| Crop | What the source shows |
|---|---|
| Locoto | Grown at Apa-Apa (p. 101); ancestral populations grown in Nor and Sud Yungas (p. 104); specimen of *Capsicum pubescens* from an altered area (p. 146) |
| Avocado | *Persea americana*, cultivated (p. 133); remnant or naturalised in secondary forest (p. 98) |
| Papaya | *Carica papaya* among the food plants with edible fruit (Annex 4, p. 151) |
| Paico | *Dysphania ambrosioides*, altered areas (p. 119); medicinal and ritual (p. 151) |
| Chia | *Salvia hispanica*, altered areas (p. 132) |

### Decisions

1. **Wild or cultivated.** Paico and chia carry the code for areas altered by people, not the one for cultivated plants. The map marks them as wild. The code does not say how chia arrived there, and the note says that cultivation is not stated.
2. **Papaya.** It is in the list of useful plants but not in the species list with specimens, so the note does not say that it is grown. Papaya was already on the map in the Yungas, from another source.
3. **Finished source.** Every crop of the dataset that this article names by species has now been taken from it, matched on the species name used in the dataset, except cassava (p. 130), which already cites five articles. Its *mora*, *frutilla*, *níspero* and *pacay* are not identified to species and are not used.

## Spinach, Brazil nut, lettuce, carrot and onion

**Scope:** peer-reviewed evidence for five crops, added in version 0.102.0. No nutrient value changes.

| Source | Read | Used for | What it shows |
|---|---|---|---|
| Rocha Orellana and Fernández Chávez (2016), *Apthapi* 2(2), 47–61 | Full text | Spinach | Greenhouse trial of two varieties at Chicani; altitude and coordinates (p. 50) |
| Knox et al. (2019), *Frontiers in Ecology and Evolution* 7, 494 | Study-area section of the full text | Brazil nut | The economy of the north-western Bolivian Amazon centres on the nut; about 7,000 local workers, migrants not counted. The article gives this as background, with a footnote |
| Callisaya A. and Alvarado K. (2016), *Revista Boliviana de Química* 33(1), 34–42 | Full text, searched for origin | Brazil nut | Sample from a processing company in Pando |
| Gonzales-Torrico et al. (2022), *Journal of the Selva Andina Biosphere* 10(1), 57–65, already cited | Full text | Lettuce, carrot, onion | Three of the six vegetables of the trial at Condoriri (p. 58) |

### Decisions

1. **DOI.** The spinach article prints 10.53287/uspt9425mw40b, which Crossref does not hold, so the reference links to the journal page.
2. **No values taken.** The phenol results for the Brazil nut are not used: the dataset takes values only from the Peruvian tables and USDA.
3. **Not used.** Gabriel-Ortega et al. (2022), *Journal of the Selva Andina Research Society* 13(2), on cucumber and tomato: the trial was in Manabí, Ecuador.

## Broccoli, chard, soybean and common bean

**Scope:** peer-reviewed evidence for four crops, added in version 0.103.0. No nutrient value changes. The articles, all in *Apthapi*, were opened in full text and searched for place, varieties and results; the cited passages were read.

| Source | Crop | What it shows |
|---|---|---|
| Huanca Ojeda and Fernández Chávez (2019), 5(3), 1652–1658 | Broccoli | Greenhouse trial with three doses of compost in El Alto (p. 1653) |
| Bolivar et al. (2017), 3(3), 702–712 | Chard | Three varieties in a greenhouse at Cota Cota (p. 702) |
| Canaza Bravo and Fernández Chávez (2016), 2(1), 37–57 | Soybean | Trial on a farm in Pailón, summer 2014–2015 (p. 37); soybean and maize are the main summer crops of the farm, which has 2,521 ha to crop and gives its coordinates (p. 40) |
| Arismendi Sirpa (2018), 4(1), 978–992 | Common bean | Four varieties at Sapecho; best yield 816.24 kg/ha, Negro Sen at 40 × 30 cm (p. 978) |

### Decisions

1. **DOIs.** The articles print DOIs that Crossref does not hold (checked for all four), so the references link to the journal pages.
2. **Common bean.** The trial grew the species for dry seed, the part in this dataset. It is not evidence for green beans.
3. **Not used.** Gil Marín et al. (2020), *Apthapi* 6(3), 2013–2026, on aubergine: the trial was in Monagas, Venezuela.
4. **Searches without result.** The search page of *Apthapi* found no article on leek, cowpea, sesame or passion fruit.

## Lettuce, coffee and orange

**Scope:** peer-reviewed evidence for three crops, added in version 0.104.0. No nutrient value changes. The articles, all in *Apthapi*, were opened in full text and searched for place, varieties and results; the cited passages were read.

| Source | Crop | What it shows |
|---|---|---|
| Carita Tarqui et al. (2019), 5(3), 1694–1703 | Lettuce | Two varieties in a hydroponic trial at a vegetable business in El Alto (p. 1694) |
| Flores Mancilla (2016), 2(1), 58–77 | Coffee | 174 families with 175 ha in three municipalities of Ichilo (p. 58); most widespread in Buena Vista (p. 61), where the map places it |
| Ticona Quispe and Mamani (2023), 9(3), 2565–2571 | Orange | Trial in Popoy, with coordinates (p. 2567) |

### Decisions

1. **Orange.** The article names *Citrus sinensis* and calls the trees *lima naranja*. The note repeats the local name, and the reference is not used for lime.
2. **DOIs.** The DOI of the orange article is registered with Crossref and its data match. Those printed in the other two are not, so they link to the journal pages.
3. **Opened without use.** Tumiri Tumiri (2019), *Apthapi* 5(1), 1475–1495, on barley fodder at Choquenaira: the dataset already cites a trial of the same variety at that station. Rodríguez Soto et al. (2023), *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 10(1), on sweet potato: the trial was in Cañete, Peru.
4. **Searches without result.** The search pages of the two UMSA journals found nothing on coriander, oregano, rye, sesame, chickpea, cauliflower or leek.

## Isaño, oca, purple corn and grape

**Scope:** peer-reviewed evidence for four crops, added in version 0.105.0. No nutrient value changes. The articles were opened in full text and searched for place, varieties and uses; the cited passages were read. *RIIARn* is short for *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*.

| Source | Crop | What it shows |
|---|---|---|
| Apaza Otoya and Bonifacio Flores (2018), *Apthapi* 4(3), 1318–1323 | Isaño | Four local varieties at Ticamori, with coordinates and altitude (pp. 1318–1319) |
| Nina Gutiérrez and Murillo García (2018), *Apthapi* 4(3), 1324–1333 | Oca | Ten families interviewed at Huatapampa; ways of eating and preserving (pp. 1324 and 1330) |
| Choque Colque and Padilla Ayala (2026), *RIIARn* 13(2), 17–32 | Purple corn | Six *kculli* varieties, with the origin of the seed and the places (Table 1, p. 19) |
| Oliva Oller (2020), *RIIARn* 7(2), 58–65 | Grape | Main variety, and the vineyards of Calamuchita (p. 59) |

### Decisions

1. **No values taken.** The anthocyanin results for purple corn are not used: the dataset takes values only from the Peruvian tables and USDA.
2. **Grape.** The variety and the number of families are cited in the article from earlier reports (2007 and 2010).
3. **DOIs.** Crossref does not hold the DOIs printed for the articles on isaño, oca and purple corn, and none was found for the one on grape, so all four link to the journal pages.
4. **Opened without use.** Mamani-Vargas et al. (2026), *RIIARn* 13(1), on kiwicha at Alcalá, is already cited.

## Carrot, broad bean, wheat, onion and tomato

**Scope:** peer-reviewed evidence for five crops, added in version 0.106.0. No nutrient value changes. The articles were opened in full text and searched for place, varieties and dates; the cited passages were read. *RIIARn* is short for *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*.

| Source | Crop | What it shows |
|---|---|---|
| Sarzuri Mamani and Arragan Tancara (2021), *Apthapi* 7(1), 2174–2181 | Carrot | Fertiliser trial at Patacamaya, 2015–2016 (pp. 2174–2175) |
| Cruz Tintaya (2017), *Apthapi* 3(2), 552–561 | Broad bean | A local type and Gigante de Copacabana at Achocalla (p. 553) |
| Paucara Sánchez (2018), *Apthapi* 4(3), 1287–1294 | Wheat | Motacú and Urubó in three municipalities (pp. 1287–1292) |
| Colque Tancara (2019), *RIIARn* 6(1), 70–78 | Onion | Survey of 17 and 14 growers in two communities; main variety (pp. 71–73) |
| Blanco Callata (2019), *Apthapi* 5(1), 1390–1406 | Tomato | Cherry tomato in a greenhouse at El Alto, sown in August 2015 (pp. 1391–1392) |

### Decisions

1. **Dates.** The passages read in the articles on broad bean and wheat give no year for the trial, so the notes give none.
2. **Map.** Wheat is placed at Vallegrande only: the gazetteer used has no entry for Trigal or Moro Moro. Onion is placed at the coordinates printed for Merke-Achacachi.
3. **Trials.** The articles on carrot, broad bean, wheat and tomato report trials. They show that the crop was grown at the place, not how common it is there.
4. **DOIs.** Crossref does not hold the DOIs printed for the articles on broad bean, wheat and tomato, and none was found for the other two, so all five link to the journal pages.

## Quinoa, tarwi, banana, beetroot and oats

**Scope:** peer-reviewed evidence for five crops, added in version 0.107.0. No nutrient value changes. The articles were opened in full text and searched for place, varieties and dates; the cited passages were read. *RIIARn* is short for *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*.

| Source | Crop | What it shows |
|---|---|---|
| Cárdenas et al. (2015), *Apthapi* 1(1), 58–68 | Quinoa | Survey of 63 growers and soil analyses in the Intersalar (pp. 58–59) |
| Chipana Mendoza and Trigo Riveros (2016), *Apthapi* 2(1), 1–11 | Tarwi | Interviews at the fairs of Korahuasi and Escoma, 2010–2013 (pp. 1–2) |
| Ticona Aliaga and Condori Chipana (2018), *Apthapi* 4(2), 1063–1072 | Banana | Six types with their genome groups (Table 1, p. 1064) |
| Huanca Apaza and Blanco Villacorta (2019), *Apthapi* 5(3), 1704–1711 | Beetroot | Trial at Patacamaya (p. 1705) |
| Gutiérrez Gonzales et al. (2021), *RIIARn* 8(1), 17–24 | Oats | Three fodder varieties at Kallutaca (p. 18) |

**Opened again:** the articles already cited for strawberry (Sucojayo Choque et al., 2021), courgette (Mamani Álvarez and Bonifacio Flores, 2020), broccoli (Huanca Ojeda and Fernández Chávez, 2019), cassava (Mayta Riveros and Manzaneda Delgado, 2023), rice (Cordero Flores and Manzaneda Delgado, 2021) and the Tacana crops (Lino and Padilla, 2016). The first page of each was compared with the reference and the note. No correction was needed.

### Decisions

1. **Oats.** The varieties are grown for fodder, and the note says so. The article is not evidence of oats as food.
2. **Map.** The position of the Intersalar is approximate: the article describes a region, not a point. Escoma is placed at the coordinates printed in the article.
3. **Tarwi.** A second article by the same group as Chipana-Mendoza et al. (2014), on a neighbouring subject; the two are not independent.
4. **DOIs.** Crossref holds the DOI of the article on oats. It does not hold those printed for the other four, which link to the journal pages.

## Potato, cañahua, cacao, mandarin and lettuce

**Scope:** peer-reviewed evidence for five crops, added in version 0.108.0. No nutrient value changes. The articles were opened in full text and searched for place, varieties and dates; the cited passages were read. *RIIARn* is short for *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*.

| Source | Crop | What it shows |
|---|---|---|
| Cari et al. (2023), *Apthapi* 9(3), 2618–2625 | Potato | Plants and animals that farmers read before sowing (pp. 2621–2624) |
| Condori Choque et al. (2016), *Apthapi* 2(2), 1–13 | Cañahua | Community where it is still grown (p. 4) |
| July Martínez (2016), *Apthapi* 2(1), 78–84 | Cacao | Genetic variability of 57 wild and 107 cultivated trees (pp. 78 and 80) |
| Romero-Condori et al. (2020), *RIIARn* 7(1), 40–47 | Mandarin | Main variety, and a grafting trial (pp. 41–42) |
| Serrano Coronel (2017), *Apthapi* 3(2), 529–537 | Lettuce | Greenhouse trial at Kentupata (pp. 529–530) |

### Decisions

1. **Turnip rejected.** The article on Kentupata also covers a *nabo* of the variety Corona Morada, which it names *Brassica naphus* (*B. napus*). The turnip in this dataset is *Brassica rapa*, so the article is not used for it.
2. **Potato.** The article describes traditional knowledge and gives no sample of farmers, so the note reports the practice and no share of farmers.
3. **Map.** The longitude printed for Coromata Media (68°32′87.3″) is not a valid number of seconds; the point is rounded to two decimals. Cacao is placed in the department of La Paz, because the article covers several sites.
4. **DOIs.** Crossref does not hold the DOIs printed for the four *Apthapi* articles, and none was found for the one in *RIIARn*, so all five link to the journal pages.

## Asaí, majo, coffee, rice and avocado

**Scope:** peer-reviewed evidence for five crops, added in version 0.109.0. No nutrient value changes. The articles were opened in full text and searched for place, varieties and uses; the cited passages were read. *RIIARn* is short for *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*.

| Source | Crop | What it shows |
|---|---|---|
| Sandoval-Montes et al. (2024), *RIIARn* 11(3), 98–110 | Asaí, majo | Survey of 119 people in the north of La Paz (pp. 98 and 103–104) |
| Quelali Mamani (2023), *Apthapi* 9(2), 2547–2556 | Coffee | Producers and area in Caranavi (p. 2547) |
| Chipana Valero et al. (2022), *RIIARn* 9(1), 7–13 | Rice | Two varieties, with and without burning, at Sapecho (p. 7) |
| Mollericona Alfaro and Calle Laime (2021), *Apthapi* 7(3), 2229–2235 | Avocado | Nursery at Sapecho; the crop is increasing in Palos Blancos (p. 2229) |

**Opened again:** the articles already cited for broccoli (Blanco Chura and Arragan Tancara, 2020) and papalisa (Choque Choque and Arragan Tancara, 2022). The first page and the page on the study site of each were compared with the reference and the note. No correction was needed.

### Decisions

1. **Asaí and majo.** The people surveyed were chosen by convenience, so the notes give no shares. Two of the notes rest on the same article.
2. **Page numbers.** The foot of each page in Sandoval-Montes et al. prints the range 80–87, but the pages themselves are numbered 98 to 110, as in the journal's record. The printed page numbers are cited.
3. **Coffee.** The figures for Caranavi are stated in the article's abstract without a date or a source. The census area for the whole of Bolivia in 2012–2013 is kept next to them.
4. **Not used.** The article on cassava by Gonzales Mamani et al. (2024) was rejected in an earlier run and was not reconsidered.
5. **DOIs.** Crossref holds the DOIs of the articles on asaí and majo, coffee and rice. None was found for the one on avocado, which links to the journal page.

## Huacatay, cherimoya, zapallo, arracacha and peanut

**Scope:** peer-reviewed evidence for five crops, added in version 0.110.0. No nutrient value changes. Both articles were opened in full text; the cited passages were read in the PDF, for the page numbers.

| Source | Crop | What it shows |
|---|---|---|
| Rocabado et al. (2011), *Revista Médica La Paz* 17(1), 22–25 | Huacatay | Traditional uses in Bolivia; leaves collected in Río Abajo, La Paz (p. 23) |
| Jacobi, Lohse and Milz (2018), *Acta Nova* 8(4), 604–630 | Huacatay | One coca grower who planted it to repel insects (p. 613) |
| Same article | Cherimoya, zapallo, arracacha | Traditional crops of the Yungas replaced by coca (p. 607) |
| Same article | Peanut | Grown with coca by the former inhabitants of the Yungas (p. 621) |

### Decisions

1. **Huacatay.** Rocabado et al. tested an extract on animals. The dataset makes no health claims, so the note gives only the traditional use and says so.
2. **Second-hand statements.** Jacobi et al. take the list of crops on p. 607 and the statement on p. 621 from earlier works. The notes on cherimoya, zapallo and arracacha do not say that the crops have disappeared.
3. **Lime not added.** The same list names *lima* without a species. The lime in this dataset is *Citrus* × *latifolia*, so the article is not used for it.
4. **Opened without use.** Tumiri Tumiri (2019), *Apthapi* 5(1), on barley at Choquenaira, had already been rejected: it covers the same station as the article cited.
5. **Already cited.** Becerra Cardona (2021), Flores Quispe (2017) and Campos et al. (2016) came up again in the search. They were opened, and no new statement was taken from them.

## Pineapple, apple, celery, lemon and soursop

**Scope:** peer-reviewed evidence for five crops, added in version 0.111.0. No nutrient value changes and no new source. Two articles already cited were opened again in full text, and unused rows of their plant lists were read.

| Source | Crop | What it shows |
|---|---|---|
| Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1), 20–54 | Pineapple | Cultivated and eaten in Masicurí; kept for the family (p. 39) |
| Same article | Apple | Cultivated and eaten in Loma Larga; family use and local sale (p. 50) |
| Same article | Celery | Cultivated in Masicurí; leaf used as food and medicine (p. 36) |
| Same article | Lemon | Cultivated in both communities; food, medicine and materials (p. 50) |
| Toledo Gutiérrez (1996), *Ecología en Bolivia* 27, 31–42 | Soursop | *Annona muricata*, food (Table 1, p. 34) |

### Decisions

1. **Legend.** The codes of the Vallegrande list are explained on p. 35: "C" under use means edible, and "C" under habitat means cultivated.
2. **Apple.** The article lists the cultivated apple as *Malus sylvestris* Miller, a name long used for it. The note gives the name.
3. **Soursop.** The Lomerío list does not say whether the tree is planted or wild, so the map records a use, not a cultivated crop.
4. **Not used.** The list also gives *Citrus limetta* and *Citrus aurantium*, which are not in the dataset.

## Kiwicha, quinoa, cañahua, tarwi and chuño

**Scope:** peer-reviewed evidence for five foods, added in version 0.112.0. No nutrient value changes. Both articles were opened in full text.

| Source | Food | What it shows |
|---|---|---|
| Mamani Mayta et al. (2017), *Revista CON-CIENCIA* 5(1), 27–38 | Kiwicha, quinoa, cañahua, tarwi | Grain collected from local growers in Tomina, Huancané, Peñas and Ancoraimes; vouchers identified by the Herbario Nacional de Bolivia (p. 29) |
| Bustillos Siñani et al. (2018), *RIIARn* 5(2), 117–124 | Chuño | Native potatoes eaten as chuño in three communities of Tiahuanaco (pp. 120–121) |

### Decisions

1. **No values taken.** Mamani Mayta et al. measure moisture and ash of flours, and Bustillos Siñani et al. repeat iron and zinc contents from another work. The dataset takes its values from the food tables only.
2. **Map.** Huancané, Peñas and Ancoraimes are placed at the coordinates in the article. For Tomina the article gives a point about 40 km from the town, so the gazetteer position is used.
3. **Opened, not used.** Pinto Porcel and Rojas (2016), *RIIARn* 3(2), 15–22, describe 744 cañahua accessions in a germplasm collection; the passages read do not show where farmers grow them. Chipana Mendoza et al. (2015), *RIIARn* 2(1), 105–118, study quinoa and tarwi growers in Patacamaya and Carabuco; tarwi in Carabuco is already covered.
4. **Rejected.** Mendoza Macias et al. (2023), *RIIARn* 10(1), 61–65, on tomato hybrids: the trial was in Ecuador.

## Carrot, onion, broad bean, fig and peach

**Scope:** peer-reviewed evidence for five crops, added in version 0.113.0. No nutrient value changes. Both articles were opened in full text, and the cited pages were read.

| Source | Crop | What it shows |
|---|---|---|
| Blanco-Capia (2021), *Journal of the Selva Andina Biosphere* 9(1), 41–52 | Carrot, onion, broad bean | Crops of vegetable growers in the Guardaña basin, Oruro; interviews and surveys in a sample of 160 (pp. 44–45) |
| Stadler-Kaulich (2011), *Acta Nova* 5(2), 266–281 | Fig, peach | *Ficus carica* and *Prunus persica* planted in an agroforestry plot started in November 2008 (p. 276) |

### Decisions

1. **Common names.** Blanco-Capia names the vegetables in common names only. Carrot, onion and broad bean are not ambiguous in the Altiplano.
2. **Same author as an article set aside.** Stadler-Kaulich (2008) is excluded because it is in the news section. The 2011 article is in the section for scientific articles, and it is used only to show that the trees were planted.
3. **Lemon not added.** The 2011 article gives lemon only as *Citrus* ssp.
4. **Rejected.** Núñez Ramos et al. (2023), *RIIARn* 10(1), on aubergine: the trial was in the Dominican Republic. Camus and Trujillo (2011), *Revista Boliviana de Química* 28(1), on oregano oil: it does not say where the plant was grown.
5. **Opened, not used.** Stadler-Kaulich (2014), *Acta Nova* 6(3), 288–293, on prickly pear at Combuyo, is an essay, and a 2009 article already covers that place.
6. **Searches without a new result.** SciELO Bolivia was searched for garlic, sesame, passion fruit, maca and rosemary.

## Guava, orange, prickly pear, sweet potato and bell pepper

**Scope:** peer-reviewed evidence for five crops, added in version 0.114.0. No nutrient value changes and no new source.

| Source | Crop | What it shows |
|---|---|---|
| Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1), Annex 1 | Guava | *Psidium guajava*, cultivated and eaten in Masicurí (p. 47) |
| Same article | Orange | *Citrus sinensis*, cultivated in Loma Larga and Masicurí (p. 51) |
| Same article | Prickly pear | *Opuntia ficus-indica*, cultivated and eaten in Loma Larga (p. 39) |
| Toledo Gutiérrez (1996), *Ecología en Bolivia* 27, Table 1, checked on the page image | Sweet potato, bell pepper | *Ipomoea batatas* (printed *batata*, p. 36) and *Capsicum annuum* (*pimentón*, p. 35), marked as food |

### Decisions

1. **Use, not cultivation.** The Lomerío list does not say which plants are cultivated, so the map records a use for sweet potato and bell pepper.
2. **Not used.** The Vallegrande list names *Capsicum baccatum* as *aribibe* (p. 51), not as the *ají amarillo* of this dataset. It gives *Hordeum vulgare* the common name *arveja* (pea, p. 44), so that row is not used for barley or pea.
3. **Cited articles opened again, no correction needed.** Pea at Challapata (2015, p. 12), pigeon pea in Tsimane' communities (2009, pp. 398–399), cassava at Sapecho (2023, p. 114) and chard in El Alto (2018, p. 102): title, volume, pages and place match the dataset.
4. **Opened, not used.** Nina Luque and Fernández Chávez (2017), *RIIARn* 4(2), 48–55, grew barley shoots without soil at Cota Cota as green fodder, not as a grain.

## Potato, soursop, cherimoya, apple and prickly pear

**Scope:** peer-reviewed evidence for five crops, added in version 0.115.0. No nutrient value changes. All articles were opened in full text, and the cited pages were read.

| Source | Crop | What it shows |
|---|---|---|
| Gabriel et al. (2014), *Journal of the Selva Andina Research Society* 5(1), 3–12 | Potato | 164 native cultivars from farmers' fields in 19 communities (p. 5) |
| Echenique Quezada and Mollo Ayra (2020), *RIIARn* 7(1), 62–68 | Soursop | *Annona muricata* trees grown in the field at Sapecho (p. 63) |
| Middelanis (2019), *Acta Nova* 9(3), 429–449 | Cherimoya, apple, prickly pear | Crops of growing importance for smallholders in the valleys of Cochabamba (p. 430) |

### Decisions

1. **No values taken.** Gabriel et al. report iron and zinc for each cultivar. The dataset takes its values from the food tables only.
2. **Species of potato.** The 164 cultivars belong to several species, 88 of them to *Solanum andigena*, which many authors treat as a group of *S. tuberosum*. The note says that not all are *S. tuberosum*.
3. **Second-hand statement.** Middelanis takes the statement on fruit crops partly from an earlier work by Stadler-Kaulich. The article gives scientific names for cherimoya and prickly pear, and a common name for apple.
4. **Map corrected.** Version 0.112.0 added a place for Tiahuanaco, although the municipality was already on the map as Tiahuanacu. The duplicate is removed, and chuño now uses the first place.
5. **Opened, not used.** Pillco-Tancara and Quezada-Portugal (2017), *Journal of the Selva Andina Research Society* 8(1), 69–82, multiplied strawberry plants from a university greenhouse in La Paz; the articles already cited show the same two varieties.
6. **DOIs completed.** The articles from the *Journal of the Selva Andina Research Society* that were cited by web address were looked up in Crossref. Gabriel et al. (2014) and three articles already cited, Conde-Blanco et al. (2018), Maiza et al. (2015) and Gonzáles et al. (2011), have registered DOIs. The title, volume, issue, pages and authors match, so they are now cited by DOI.

## Check of article references, and five crops of Lomerío

**Scope:** a check of every journal article in the dataset against Crossref, and evidence for five crops, added in version 0.116.0. No nutrient value changes and no new source.

### References

| Articles | Check | Result |
|---|---|---|
| 92 without a DOI | Title and journal searched in Crossref | No registered DOI found; they stay cited by web address |
| 105 with a DOI | Title, authors, year, volume, issue and first page compared with Crossref | No correction needed |

The search was tested on nine articles with a known DOI, and it found all nine. This check covers the reference details only. It does not check the statements again.

Differences that need no correction:

- Crossref lists only some of the authors of Ticona Quispe and Zanga Pérez (2025), Ticona Quispe et al. (2023), Mayta Riveros and Manzaneda Delgado (2023), and Quelali Mamani and Morales Magne (2024, 2025). It repeats an author of Rojas et al. (2018), and counts institutions as authors of Castañeta et al. (2022).
- Crossref gives different pages for Gonzales (2012), Vilar et al. (2014) and Cordero Flores and Manzaneda Delgado (2021). These cases were settled in an earlier record.
- Crossref repeats the volume of Guzmán Delgado (2024) as its issue.

### Crops

Toledo Gutiérrez (1996), *Ecología en Bolivia* 27, Table 1, was read on the page images. It marks these plants as food: pigeon pea (*Cajanus cajan*), mandarin (*Citrus reticulata*) and papaya (*Carica papaya*), p. 35; mango (*Mangifera indica*), p. 37; common bean (*Phaseolus vulgaris*), p. 38. Mandarin and papaya are also marked as medicine.

1. **Use, not cultivation.** The list does not say which plants are cultivated, so the map records a use.
2. **Not used.** Prickly pear is marked as medicine only. The list has *Musa* sp. without separating banana from plantain, and its *achachairú* is *Rheedia brasiliensis*, not the species of this dataset.

## Oca, ulluco, tarwi, chuño and plantain

**Scope:** peer-reviewed evidence for five foods, added in version 0.117.0. No nutrient value changes. Both articles were opened in full text.

| Source | Food | What it shows |
|---|---|---|
| Keleman Saxena et al. (2016), *Frontiers in Public Health* 4, 20 | Oca, ulluco, tarwi, chuño | How farmers in Colomi, Cochabamba, harvest, process and eat them; workshops in 2014 |
| Ancasi-Espejo et al. (2016), *Journal of the Selva Andina Research Society* 7(2), 104–111 | Plantain | *Musa paradisiaca* plants from a research centre in Pando (p. 105) |

### Decisions

1. **No page numbers for Colomi.** The article was read as text from PubMed Central, which has no pages, so the notes give none.
2. **Chuño.** The article says that chuño can be made from several potato species, and also from oca. The note does not name a species.
3. **Plantain.** The article shows plants at a research centre, not a farm crop. The official statistics already in the dataset give the area grown in Pando.
4. **Opened, not used.** Albrecht et al. (2012), *BMC Genetics* 13, 68, on *Capsicum baccatum*, supports the origin in Bolivia and Peru already covered by van Zonneveld et al. (2015). Romero (2017), *Revista Ciencia, Tecnología e Innovación* 14(15), 869–876, describes the care of a chilli collection at Yotala, Chuquisaca, and the passages read do not say which species it holds.
5. **Not opened.** The search also gave *Garcinia madruno*, *Revista Boliviana de Química* (2012), a fruit that is not in this dataset.

## Caigua, spinach, parsley, broccoli and tomato

**Scope:** peer-reviewed evidence for five crops, added in version 0.118.0. No nutrient value changes. Both articles were opened in full text.

| Source | Crops | What it shows |
|---|---|---|
| Omonte-Ferrufino et al. (2026), *Frontiers in Agronomy* 8, 1655378 | Caigua, spinach, parsley, broccoli | What farmers who sell at markets in Cochabamba grow for themselves and for sale |
| Villanueva-Gutierrez et al. (2022), *Genes* 13(9), 1505 | Tomato | Low genetic diversity in 28 samples, 20 of them from the Bolivian seed bank; cultivated samples from five departments (Table 1) |

### Decisions

1. **Affiliation.** Two authors of the 2026 article work for Fundación AGRECOL Andes. The article is in a peer-reviewed journal; the rule against the foundation's news pages does not apply to it.
2. **Names.** The article calls *Cyclanthera pedata* "slipper gourd". Lettuce, onion and celery are named in the same passage; they already have several articles and were left out. It gives mint only as *Mentha* sp., so it was not used for spearmint, and it mentions kale without a species, so it was not used for kale.
3. **Broccoli.** The article reports one farmer, and the note says so.
4. **Map.** The article does not place each farm, and one farmer comes from Saipina, Santa Cruz. The four crops are marked at the approximate point already used for communities around Cochabamba. Tomato gains Beni, where two of the cultivated samples come from.
5. **Not used.** Enciso-Rodríguez et al. (2010), *Genetics and Molecular Biology* 33(2), on lulo and tree tomato, says of Bolivia only that it is part of the centre of diversity of tree tomato, citing other work. An article on farm diversity and child feeding in the Bolivian Andes (PMC10270967) could not be read: the open-access store does not hold it.

## Lima bean, avocado, guava and orange

**Scope:** peer-reviewed evidence for four crops, added in version 0.119.0. No nutrient value changes. Both articles were opened in full text.

| Source | Crops | What it shows |
|---|---|---|
| Chacón-Sánchez and Martínez-Castillo (2017), *Frontiers in Plant Science* 8, 1551 | Lima bean | A domesticated sample from Bolivia (G25981) with large seeds, among 270 samples |
| Ledezma A. et al. (2013), *T'inkazos* 16(34), 93–117 | Avocado, guava, orange | Harvest months in Porongo and La Guardia, Santa Cruz (Table 1) |

### Decisions

1. **Table 1 read as an image.** The table has no text layer, so the page was enlarged and read by eye. The four statements already taken from it, on achachairú, mango, mandarin and loquat, were compared with it again and match.
2. **Orange.** Criolla is harvested from March to July and Valencia Tardía from June to November.
3. **Limes and pomelo left out.** The table lists *Citrus limetta* (lima) and *C. aurantifolia* (limón sutil), which are not the lime in this dataset (*C. latifolia*). The text mentions pomelos without a species.
4. **Lima bean.** The article also names a second Bolivian sample (G27337) but does not say in that passage whether it is cultivated, so the note counts one.
5. **Opened, not used.** A review of camu-camu (2023), *ACS Omega*, doi:10.1021/acsomega.2c07245, does not name Bolivia. Blanco Villacorta and Challco Challco (2025), *Apthapi* 11(1), 2789–2797, is on seedlings eaten as microgreens, a different food from the roots and leaves in this dataset. Antezana et al. (2023) had already been opened and names no crop species that could be used.

## Camu-camu, tumbo, papaya, cassava and rice

**Scope:** peer-reviewed evidence for five crops, added in version 0.120.0. No nutrient value changes. The two new articles were opened in full text; the third was read in earlier runs and its plant list was consulted again.

| Source | Crops | What it shows |
|---|---|---|
| Šmíd et al. (2017), *PLOS ONE* 12(6), e0179886 | Camu-camu | Names Bolivia among the countries where it is grown |
| Simirgiotis et al. (2013), *Molecules* 18(2), 1672–1692 | Tumbo | Range from Venezuela to Bolivia, 1,800–3,600 m |
| Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia*, already cited | Papaya, cassava, rice | Plant list of Masicurí, Vallegrande (pp. 40, 42 and 49) |

### Decisions

1. **Statements about range.** The articles on camu-camu and tumbo name Bolivia in their introductions; they did not work there. The notes say no more than that, and neither article adds a place to the map.
2. **Camu-camu already had an article.** Arellano-Acuña et al. (2016) was added in 0.49.0. The new article adds that the fruit is grown, not only native, in Bolivia.
3. **Pepino dulce left without an article.** Li et al. (2024), *BMC Plant Biology* 24, 361, gives a range "from Colombia to Bolivia", but the work it cites for this is on the aroma of the fruit, and Kaunda and Zhang (2019) do not list Bolivia. The claim is too weak to use.
4. **Opened, not used.** A second article on camu-camu (2026), *Molecules*, doi:10.3390/molecules31183167, gives only the general range of the species. An article on a camu-camu collection in Peru, *Frontiers in Conservation Science* (2025), doi:10.3389/fcosc.2025.1623515, does not name Bolivia in the text searched.

## Huito, asaí, grapefruit, mango and oats

**Scope:** peer-reviewed evidence for five crops, added in version 0.121.0. No nutrient value changes. All the articles were opened in full text.

| Source | Crops | What it shows |
|---|---|---|
| Guèze et al. (2014), *Economic Botany* 68(1), 1–15 | Huito, asaí | Uses of 58 trees and palms reported in 22 Tsimane’ villages (Table 1) |
| Díaz-Reviriego et al. (2016), *Ecology and Society* 21(1), 1, already cited | Grapefruit, mango | The plants found most often in Tsimane’ home gardens |
| Terán Céspedes et al. (2023), already cited | Oats | A trial at Puchuni, Laja, besides the one at Mocomoco (p. 42) |

### Decisions

1. **Articles checked again.** The statements already taken from Díaz-Reviriego et al. (orange, peach palm and ginger), from Terán Céspedes et al. (oats at Mocomoco) and from Chipana Machaca and Calle M. (2017, eight soybean varieties at Sapecho) match the articles. None was changed.
2. **Asaí.** The species in the article is *Euterpe precatoria*, the same as in this dataset. The article does not say which part is eaten, so the note does not either.
3. **Map.** Guèze et al. describe the villages only as in the Bolivian Amazon. Huito and asaí are marked for Beni, where Díaz-Reviriego et al. place the Tsimane’ villages of their own study. Laja uses the coordinates given in the article.
4. **Leek.** One more search of Bolivian journals found no article.

## Potato, peach, peanut, avocado and tomato

**Scope:** peer-reviewed evidence for five crops, and a second reading of three articles already cited, in version 0.122.0. No nutrient value changes.

| Source | Crops | What it shows |
|---|---|---|
| Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1), 20–54, already cited | Potato, peach | Plant list of Loma Larga and Masicurí, Vallegrande (pp. 52 and 50) |
| Toledo Gutiérrez (1996), *Ecología en Bolivia* 27, 31–42, already cited | Peanut, avocado, tomato | Marked as food plants of Lomerío in Table 1 (pp. 34 and 37) |

### Decisions

1. **Articles opened again, no correction.** Miranda-Flores et al. (2025), on sesame, chia and linseed (samples, p. 135); Manzaneda Delgado (2015), on chia at Sapecho (yields of 718 to 745 kg/ha); and Mamani Mayta et al. (2017), on the origin of the amaranth, quinoa, cañahua and tarwi samples. The statements taken from them match.
2. **Opened, not used.** Jiménez-Esparza et al. (2018), *Journal of the Selva Andina Biosphere*, on two amaranths, was done in Ecuador. Ruiz Díaz Lovera et al. (2024), *Alfa* 8(24), on sesame, was done in Paraguay and had been rejected before.
3. **Lettuce, onion and broad bean left out.** They are in the Vallegrande list too, but already have seven or more statements each.

## Lentil and four other foods of the Chapare

**Scope:** peer-reviewed evidence for five crops, added in version 0.123.0. No nutrient value changes.

| Source | Crops | What it shows |
|---|---|---|
| Castro-Alba et al. (2019), *Food Science & Nutrition* 7(9), 2854–2865, new, full text | Lentil, walusa, linseed, pea, sweet potato | Common foods of the Chapare, Cochabamba (Table 1, sections 2.1 and 4) |

### Decisions

1. **Lentil: food, not cultivation.** The article lists lentils among 33 common foods of the Chapare diet. It gives no scientific name for them and does not say where they are grown, so the map records use. The lentil samples were analysed in an earlier paper, Lazarte et al. (2015), *Journal of Food Composition and Analysis* 39, 111–119, which was not read.
2. **Consumption figures.** The survey covered 65 people in Eterazama and Villa Tunari. The article reports its results from Lazarte et al. (2015).
3. **Where the crops grow.** The article says that walusa is cultivated in the Chapare, that peas come mainly from the valleys and linseed from the lowlands. The linseed samples were bought in markets, so the map records use in the Chapare.
4. **Composition data not used.** The iron, zinc, calcium and phytate values are for prepared foods in dry matter. Values in the dataset still come only from the two composition databases.
5. **No page numbers.** The text was read in PubMed Central, without the page breaks of the journal.
6. **Opened, not used.** Jones et al. (2012), *Social Science & Medicine*, on child feeding in northern Potosí, names few crops; Guzmán Rivero and Levy (2009), on cacao pruning in Alto Beni, was already cited; two articles in *Frontiers in Sustainable Food Systems* (10.3389/fsufs.2022.941743 and 10.3389/fsufs.2024.1370275) are on cacao in Honduras and in several countries.
7. **Still without an article:** pepino dulce, giant granadilla, naranjilla and leek.
8. **Two tests updated.** With a place for lentil, 131 crops are mapped instead of 130, and lentil is no longer among the crops recorded only nationally. Only the expected values changed.

## Asaí, carrot, onion, achiote and orange

**Scope:** peer-reviewed evidence for five crops, added in version 0.124.0. No nutrient value changes.

| Source | Crops | What it shows |
|---|---|---|
| Chávez Cury et al. (2021), *Revista Boliviana de Química* 38(5), 223–232, new, abstract, introduction and sampling (pp. 223–226) read | Asaí | Fruit and palm heart of *Euterpe precatoria* collected at Ixiamas, La Paz (p. 226) |
| Mercado, García and Quintanilla (2009), *Revista Boliviana de Química* 26(2), 101–110, new, full text searched, passages on the two crops read | Carrot, onion | Plots near the Vinto smelter, Oruro; lead and arsenic in plants and soil |
| Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1), 20–54, already cited | Achiote | Cultivated in Masicurí; use category 'materials' (p. 39) |
| Toledo Gutiérrez (1996), *Ecología en Bolivia* 27, 31–42, already cited | Orange | Marked as food and as medicine in Lomerío (Table 1, p. 35) |

### Decisions

1. **Composition data not used.** The asaí article reports about 515 kcal and 442 µg of vitamin A per 100 g for the fruit. The dataset takes values only from the two composition databases.
2. **Contamination.** The Vinto results are for plots chosen near a smelter. They do not describe carrots or onions grown elsewhere in Bolivia, and the concentrations are not repeated in the notes. The article gives no coordinates that could be read as text, so the map uses the department of Oruro.
3. **Opened, not used.** Coca-Salazar et al. (2023), *Acta Nova* 11(1), on metals in soils of Cochabamba, names only maize and alfalfa as crops. Rioja Antezana et al. (2018), *Revista Boliviana de Química* 35(5), 168–176, is on a quinoa drink, and quinoa has several articles. Rosales et al. (2026), on asaí and majo seeds, was already cited, and the statements taken from it match.
4. **Not read.** The site of *Food and Nutrition Sciences* (Lazarte et al. 2015, 10.4236/fns.2015.64041) is blocked.
5. **Searches without result.** Pepino dulce, giant granadilla, naranjilla and leek: no Bolivian article found.

## Five crops of the Serranía del Iñao

**Scope:** peer-reviewed evidence for five crops, and a second check of an article cited for 43 crops, in version 0.125.0. No nutrient value changes.

| Source | Crops | What it shows |
|---|---|---|
| Churqui Fuentes et al. (2014), *Acta Nova* 6(3), 165–193, already cited, species list | Cucumber, watermelon (*sandía verde*), p. 188 | All six communities |
| The same | *Lacayote* (*Cucurbita ficifolia*), p. 188 | Azero Norte, Las Casas, Potreros |
| The same | *Achojcha* (*Cyclanthera pedata*), p. 189 | Iripití, Las Casas, Potreros |
| The same | Turmeric (*Curcuma longa*), as *palillo*, p. 193 | Iripití, Pedernal, Zapallar |

### Decisions

1. **Earlier statements confirmed.** The 43 statements already taken from this article were compared again with its list: species, number of communities and page. All match.
2. **Not used from the list.** *Angolina* (*Cucurbita pepo*) is a squash of the same species as courgette, but the article does not say that it is eaten unripe. *Gualusa* is given as *Colocasia esculenta*, a name that usually means *Xanthosoma*. Spinach, onion, carrot, parsley and other crops in the list already have several articles.
3. **Opened, not used.** Two articles by Cortez Torrez in *Apthapi*, 5(3), 1757–1782 (2019) and 6(3), 2094–2121 (2020), on energy costs and World Bank indicators, show no crop in a named place.
4. **Searches without result.** Rye, chickpea, melon, pomegranate, quince, *caimito*, cashew apple, *cocona*, cape gooseberry, mountain papaya and *granadilla*: no new Bolivian article found.

## Three plant lists compared again

**Scope:** a comparison of three plant lists with every statement taken from them, and new evidence for five crops, in version 0.126.0. No nutrient value changes.

| Source, already cited | Statements compared | New |
|---|---|---|
| Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1), 20–54, plant list, pp. 34–54 | 36 | None |
| Toledo Gutiérrez (1996), *Ecología en Bolivia* 27, 31–42, Table 1 | 18 | Zapallo (p. 36); grapefruit, cabbage and lemon (p. 35), read on the page images |
| Quiroga, Meneses and Bussmann (2012), *Journal of Ethnobiology and Ethnomedicine* 8, 29, species table | 11 | Wheat, seed, as a remedy |

### Decisions

1. **Result.** The species, the page and the use agree in every statement compared. Nothing was corrected.
2. **Not used from the lists.** Hurtado Ulloa and Moraes R. (2010, p. 44) give the common name of *Hordeum vulgare* as *arveja*, which is the pea, so the row is not used for barley. Their *aribibe* (*Capsicum baccatum*, p. 51) is not the *ají amarillo* of the dataset. *Celery* is called *perejil* in Quiroga et al. (2012); the species name was followed.
3. **Wheat as a remedy.** The note reports a traditional use. It is not medical advice, and the article does not test the remedy.
4. **Mendieta-Aguilar et al. (2015)**, on *Mauritia flexuosa* in Beni, already cited: title, authors, volume, pages and DOI match Crossref. SciELO Brazil refused the full text, so only the abstract was read again.
5. **Searches without result.** Coriander, anise, thyme, cauliflower, kale, *caimito*, *cocona* and camu-camu: no new Bolivian article found.

## Four plants of the Chácobo and the cumbaro chilli

**Scope:** new evidence for five crops from articles already cited, in version 0.127.0. No nutrient value changes.

| Source, already cited, full text (PubMed Central) | Crops | What it shows |
|---|---|---|
| Paniagua-Zambrana, Bussmann et al. (2017), *Journal of Ethnobiology and Ethnomedicine* 13, 57 | Garlic, plantain, Brazil nut, pineapple | Species table, and the paragraph on the Brazil nut harvest |
| van Zonneveld et al. (2015), *PLoS ONE* 10(9), e0134663 | *Cumbaro* chilli | Table 3: 25 accessions of *Capsicum frutescens* in the CIFP collection, Bolivia |

### Decisions

1. **Recheck.** The 22 statements already taken from the Chácobo article were compared again with its species table. Species, part and use match in all of them.
2. **Plantain.** The article lists all its bananas and plantains as *Musa* × *paradisiaca*, among them *guineo*, a banana. The note says so.
3. **Garlic.** The table gives only medicinal uses, as in Lomerío.
4. **Cumbaro.** The article does not say where in Bolivia the 25 samples were collected, so no place was added to the map.
5. **Opened, not used.** Palombo et al. (2024), *Frontiers in Plant Science* 15, 1353991, on *locoto*, was already cited. Carrizo García et al. (2022), *Frontiers in Genetics* 13, 1030536, is on the evolution of the whole genus *Capsicum*; only its abstract was read. The article on maize landraces, PMC5389613, was downloaded but not read.
6. **Searches without result.** Garlic, radish, beetroot, celery, spinach and rocket trials, and collections of *arracacha*, *yacón* and *mashua*: no new Bolivian article found.

## Crop rotation at Araca

**Scope:** new evidence for five crops from one article, in version 0.128.0. No nutrient value changes.

| Source, full text (SciELO Bolivia) | Crops | What it shows |
|---|---|---|
| Flores Quispe (2016), *Temas Sociales* 38, 269–293 | Potato, barley, broad bean, *isaño*, *papalisa* | Rotation on communal fields (p. 279) and family plots (p. 282) of Araca, Cairoma, La Paz |

### Decisions

1. **DOI.** No DOI is printed and Crossref lists none under the title, so the SciELO page is linked.
2. **Species.** The article gives common names only. The names are unambiguous for these five crops.
3. **Map.** The article prints no coordinates and no gazetteer entry was found, so the crops are shown for the department of La Paz.
4. **Left for a later run.** The same rotation names oca. Mygind et al. (2016), *RIIARn* 3(2), on *arracacha* at San Juan de la Miel, Coroico, and *yacón* and *isaño* at Mocomoco, was opened and partly read; it is not cited yet.
5. **Opened again, already cited.** Aruquipa et al. (2016), Huaycho et al. (2016) and Keleman Saxena et al. (2016) turned up in the search. They were not compared again with their statements.
6. **Searches without result.** Oregano in Chuquisaca; sacha inchi, tree tomato, passion fruit and amaranth: no new Bolivian article found.

## Native roots and their buyers

**Scope:** new evidence for five crops, in version 0.129.0. No nutrient value changes.

| Source, full text (SciELO Bolivia) | Crops | What it shows |
|---|---|---|
| Mygind et al. (2016), *RIIARn* 3(2), 179–187, new | *Arracacha*, *yacón* | Interviews in San Juan de la Miel, Coroico, and Mocomoco, May–June 2015 |
| Flores Quispe (2016), *Temas Sociales* 38, 269–293, already cited | Oca | Rotation at Araca (p. 279) |
| Aruquipa et al. (2016), *RIIARn* 3(2), 146–151, already cited | Pea, broad bean | Main crops of Huatacana, named as *Pisum sativum* and *Vicia faba* (p. 147) |

### Decisions

1. **Recheck.** The three statements from Aruquipa et al. (2016), on *isaño*, oca and *papalisa*, and the three from Huaycho et al. (2016), on *yacón*, *arracacha* and *achira*, were compared again with the full text. All match.
2. **Name.** Mygind et al. print the species of *arracacha* as '*Arracachia sativa*', and use *racacha* for the same crop. This is read as *Arracacia xanthorrhiza*, the name that Huaycho et al. give for *racacha* in the same community.
3. **DOI.** Neither the article nor a Crossref title search gives a DOI for Mygind et al., so the SciELO page is linked.
4. **Map.** San Juan de la Miel is shown at Coroico, its municipality.
5. **Not used.** Mygind et al. name *isaño* as a crop of the project at Mocomoco but add nothing about it.

## Crops of Coroico and Mocomoco

**Scope:** new evidence for five crops from one article already cited, in version 0.130.0. No nutrient value changes.

| Source, full text (SciELO Bolivia) | Crops | What it shows |
|---|---|---|
| Huaycho et al. (2016), *RIIARn* 3(2), 152–165, already cited | *Zapallo*, *locoto*, *walusa* | Crops of San Juan de la Miel, Coroico; text and Figure 8 (p. 161) |
| Same article | Wheat, prickly pear | Crops of three communities of Mocomoco, named by species (p. 154) |

### Decisions

1. **Figure.** The percentages were read from the printed labels of Figure 8 on the page image: *zapallo* 45, *racacha* 35, *locoto* 8, coca 4, potato 3, cassava 2, coffee 2, *aricoma* 1. The article does not say whether they are shares of area or of plots, so the notes say 'of the crops sown'.
2. ***Walusa*.** The text says that its production was displaced, and Figure 8 does not list it. No new point was added to the map.
3. **Two views on *zapallo*.** Here it displaces native roots; Jacobi et al. (2018) list it among the crops that give way to coca. Both statements are kept, each with its source.
4. **Misprint in the source.** It names coca as '*Oxalis tuberosa*', which is oca. The figure and the sentence make clear that coca is meant, so nothing is taken from it for oca.
5. **Left for a later run.** The same page 154 names peach. Ayma Romay (2011), *Acta Nova* 5(2), p. 235, already cited for *chirimoya*, also names apple and peach near houses in Independencia.
6. **Searches without result.** Pepino dulce, naranjilla, giant granadilla and leek in Bolivia: nothing found. Studies of the edible fruits of *Garcinia madruno*, *G. gardneriana* and *Hymenaea courbaril* in *Revista Boliviana de Química* appeared again and were not opened.

## Food crops beside coca in Muñecas

**Scope:** new evidence for five crops from one article, in version 0.131.0. No nutrient value changes.

| Source (SciELO Bolivia) | Crops | What it shows |
|---|---|---|
| Llanos Layme (2015), *Temas Sociales* 37, 269–319; the farming passages were read, not the whole article | Banana, plantain, *achiote*, papaya, mango | Crops for home use in the communities of Sacaya and San Martín, Muñecas, La Paz (p. 284) |

### Decisions

1. **Species.** The article gives common names only. It separates dessert types (*guineo*, *isla*) from those cooked as *phuti*, which are read here as banana and plantain.
2. **Not used from the same list.** *Lima* and *toronja* do not settle the species of *Citrus*. Sugar cane is not in the dataset.
3. **Map.** No gazetteer entry was found for the communities, so the crops are shown for the department of La Paz.
4. **Reference.** The PDF starts on p. 269; the SciELO record says 270. The PDF is followed. A Crossref title search gives no DOI, so the SciELO page is linked.
5. **Left for a later run.** The same list names rice in very small amounts, cassava, *walusa*, coffee, avocado, orange and mandarin. Huaycho et al. (2016) also name lettuce, carrot and onion at Mocomoco (p. 158), and peanut and maize at Irupana (p. 162).

## Orchards and vegetable plots

**Scope:** new evidence for five crops from two articles already cited, in version 0.132.0. No nutrient value changes.

| Source, full text (SciELO Bolivia), already cited | Crops | What it shows |
|---|---|---|
| Ayma Romay (2011), *Acta Nova* 5(2) | Peach, apple | Planted near houses or in small orchards in the north of Independencia (p. 235) |
| Huaycho et al. (2016), *RIIARn* 3(2), 152–165 | Peanut | Figure 9: 20% of the crops sown at Isquircani, Irupana (p. 162) |
| Same article | Lettuce, carrot | Vegetables grown for food security at Mocomoco, named by species (p. 158) |

### Decisions

1. **Recheck.** The two statements already taken from Ayma Romay (2011), on *chirimoya* and elder, were compared again with the text. Both match.
2. **Figure.** The peanut share was read from the printed label on the page image.
3. **Opened, not used.** The article on sesame under salt stress in *ALFA* 8(24), 788–799, comes from Paraguay; it had already been set aside in an earlier run.
4. **Searches without result.** Cumin, anise, coriander, chickpea and sesame in the Bolivian valleys: no new article found.
5. **Left for a later run.** Onion at Mocomoco (Huaycho et al., p. 158), and rice, cassava, *walusa*, coffee, avocado, orange and mandarin at Muñecas (Llanos Layme, p. 284).

## Andean grains and tarwi residues

**Scope:** new evidence for five crops from three articles, in version 0.133.0. No nutrient value changes.

| Source, new to the dataset | Read | Crops | What it shows |
|---|---|---|---|
| Mérida-López et al. (2024), *Heliyon* 10(15), e35140 | Full text (PubMed Central, PMC11328089) | Amaranth, *cañahua* | Origin of six Bolivian cultivars (Table 1) and amylose in their starch |
| Bruno (2023), *Agronomy* 13(8), 2085 | Abstract only (Crossref) | *Cañahua* | Archaeological seeds from the southern Lake Titicaca basin |
| Calisaya-Vargas and Mamani-Rojas (2019), *Revista Latinoamericana de la Papa* 22(2), 55–65 | Abstract only (Crossref) | *Tarwi*, potato, quinoa | Residue trials at Anzaldo, 2014–2016 |

### Decisions

1. **Method.** Crossref was searched for each of 43 crops together with 'Bolivia', keeping articles that name both in the title or abstract. This finds articles outside the journals searched so far, but only where the publisher deposits an abstract or the title names the country.
2. **Not a nutrient value.** The amylose figures describe isolated starch. They are given as context and not entered in the value table.
3. **Names in Crossref.** The record of the 2019 article joins its two authors in one entry, 'J.J. Calisaya-Vargas' and 'P. Mamani-Rojas'. They are separated here. The year is the one Crossref gives; the journal's own page is blocked and could not be compared.
4. **Map.** No gazetteer entry was found for Anzaldo, Zudáñez or Ingavi. Amaranth is shown at Tomina, *cañahua* for the department of La Paz, and the others for the department of Cochabamba.
5. **Crops still without an article.** The same search gave nothing for leek, naranjilla, pepino dulce or giant granadilla in Bolivia. For *Passiflora* it gave only new wild species.
6. **Left for a later run.** Mérida-López et al. (2023), *Foods* 12(8), 1734, on six *cañahua* cultivars, and (2023), *Crops* 3(1), 78–87, on six amaranth varieties; only the abstracts were read.

## Five abstracts from a wider search

**Scope:** new evidence for five crops from five articles, in version 0.134.0. No nutrient value changes.

| Source, new to the dataset, abstract only (Crossref) | Crop | What it shows |
|---|---|---|
| Márquez-Cardona et al. (2025), *Universitas Scientiarum* 30, 176–193 | *Isaño* | Tuber types from Colombia and Bolivia |
| Ramírez and Serrano Pacheco (2018), *Agro-Ecológica* 2(1), 155–168 | Peanut | Eight ecotypes at Pedernal, Chuquisaca |
| Ayerza (2019), *International Journal of Agriculture Environment and Food Sciences* 3(3), 191–196 | Chia | Seed from the subhumid Chaco of Bolivia |
| Gabriel et al. (2016), *Revista Latinoamericana de la Papa* 18(1), 141–155 | Potato | Improved varieties from Tiraque, Cochabamba |
| Cocarico et al. (2024), *Heritage* 7(10), 5390–5412 | Quinoa | *Qarasiña* in Jach’a Puni |

### Decisions

1. **Method.** The Crossref search of version 0.133.0 was continued over the remaining species, crop by crop with 'Bolivia'. It was stopped after orange; the crops listed after orange in the dataset, and pea, whose request failed, are still to be searched.
2. **Not nutrient values.** Oil, iron and zinc from these studies are context. The value table keeps its two sources.
3. **Volume.** Crossref gives no volume for the *Universitas Scientiarum* article. Volume 30 is inferred from 'sc30' in its DOI.
4. **Year.** Crossref dates the potato article 2016; its abstract says it was accepted in January 2014. The year of the record is used.
5. **Map.** The abstract on *isaño* names no place in Bolivia, so nothing was added for it. Quinoa is shown for the Altiplano, peanut for Chuquisaca, potato for Cochabamba.
6. **Read in abstract, not used.** Two articles of 2024 in *Cibum Scientia*, on the pollination of *majo* at Tumupasa (doi:10.53287/rfvq6313yt13p) and on mother plants of *majo*, *asaí* and wild cacao (doi:10.53287/myzc9394uf64t): Crossref gives no volume and the journal's site is blocked, so the reference cannot be completed. An article on oca starch in *Medwave* (2023) does not say where its plants grew.
7. **Leads without an abstract, not read.** Chumacero de Schawe et al. (2016), *Agroforestry Systems* 92(1), on cacao flowers, and Guariguata et al. (2009), *Forest Ecology and Management* 258(5), on Brazil nut trees.
8. **Leads not opened.** Chia: doi:10.9755/ejfa.2015-05-323 and doi:10.26559/mersinsbd.711103. Quinoa: doi:10.1007/s12520-011-0060-5. *Isaño*: doi:10.1007/s44187-024-00078-8. Potato: doi:10.37066/ralap.v20i2.250. Cacao: doi:10.53287/esee1176fm44p.

## End of the search by species

**Scope:** new evidence for four crops from four articles, in version 0.135.0. No nutrient value changes.

| Source, new to the dataset | Read | Crop | What it shows |
|---|---|---|---|
| Condori Loreño et al. (2024), *Revista Apthapi* 10(1), 2644–2650 | Full text | Cacao | Share of Alto Beni in national production, p. 2644 |
| Hidalgo Filipovich et al. (2018), *Revista de Investigación e Información en Salud* 13(32), 5–16 | Abstract (Crossref) | *Achojcha* | Eaten in Bolivia |
| Mamani et al. (2016), *Revista Latinoamericana de la Papa* 20(2), 14–25 | Abstract (Crossref) | Potato | Trial at Pocona, Cochabamba |
| Pietilä and Jokela (1988), *Agricultural and Food Science* 60(2), 87–92 | Abstract (Crossref) | *Papalisa* | Size and site of fields |

### Decisions

1. **Search finished, with gaps.** The Crossref search by species plus 'Bolivia' has now been run over the whole dataset. The requests for pea and basil did not succeed and may be repeated. A Bolivian article is missed when Crossref holds no abstract and the title does not name the country.
2. **No health claim.** The *achojcha* article reports lower blood lipids in a trial with 42 patients. The trial was small and single-blind, and only the abstract was read, so the effect is not stated in the dataset.
3. **Wrong abstract in Crossref.** The Crossref record of the cacao article carries the abstract of a study of camelid fibre. The article itself was read at the journal's site. Its 97% is stated in the introduction without a source of its own.
4. **Three countries.** The 55 *papalisa* fields lay in Peru, Bolivia and Argentina; the abstract gives no number for Bolivia, so nothing was added to the map.
5. **Read in abstract, not used.** Garcia-Yi (2014), *Sustainability* 6(11), 7768–7786, on native chilli products in La Paz and Santa Cruz: the abstract names only *Capsicum* spp.
6. **Leads without an abstract, not read.** Coffee, doi:10.18271/ria.2019.505, and chia, doi:10.9755/ejfa.2015-05-323.
7. **Leads not opened.** Agrobiodiversity in Chuquisaca, doi:10.56469/rae.v3i1.1593; native maize, doi:10.56469/rae.v3i2.1560; native and traditional crops in Cochabamba, two meeting abstracts in *The FASEB Journal* (2015, 2016), which are not full articles.

## Two Andean grains and three Chácobo fruits

**Scope:** new evidence for five crops from three articles, in version 0.136.0. No nutrient value changes.

| Source | Read | Crop | What it shows |
|---|---|---|---|
| Mérida-López et al. (2023), *Foods* 12(8), 1734, new | Full text (PubMed Central) | *Cañahua* | Protein of six cultivars from La Paz, Tables 1 and 2 |
| Mérida-López et al. (2023), *Crops* 3(1), 78–87, new | Abstract (Crossref) | Amaranth | Six Andean varieties compared |
| Paniagua-Zambrana et al. (2017), *Journal of Ethnobiology and Ethnomedicine* 13, 57, already cited | Full text, list of useful plants | Avocado, orange, grapefruit | Food and medicine of the Chácobo |

### Decisions

1. **Composition stays context.** Both grain studies report proximate values and minerals. The value table keeps its two sources, so none was copied into it.
2. **Amaranth origin.** The abstract does not say where the six varieties were grown, so the statement names no place and the map is unchanged for it.
3. **Lime not extended.** The Chácobo list has *Citrus aurantiifolia*, under the name limón. The lime in the dataset is *Citrus latifolia*, so the row was not used.
4. **A slip in the source.** The running text of the Chácobo article calls *Citrus sinensis* lemon; its list calls it naranja. The list was followed.
5. **Map.** Khipakhipani is shown at Viacha, its municipality (GeoNames). Caquiaviri is not in the GeoNames list used, so it was left off.
6. **Repeated search.** The requests for pea and basil, which had failed, were repeated and gave no new article.
7. **Read, not used.** Calle Cruz (2024), doi:10.56469/rae.v3i1.1593, a two-page text on agrobiodiversity in Chuquisaca, names no crop in its abstract. Fuentes Fernandez et al. (2024), doi:10.56469/rae.v3i2.1560, is on native maize, for which the dataset has no separate record.

## Five crops of Chuquisaca

**Scope:** new evidence for five crops from two articles already cited, in version 0.137.0. No nutrient value changes.

| Source, full text | Crop | What it shows |
|---|---|---|
| Churqui Fuentes et al. (2014), *Acta Nova* 6(3), 165–193 | *Ají amarillo* | Four types of *Capsicum baccatum*, p. 192 |
| Same | Chard, spinach, parsley | Communities where each is grown, p. 187 |
| Quiroga et al. (2012), *Journal of Ethnobiology and Ethnomedicine* 8, 29 | *Paico* | Medicinal use in Huacareta, Table 2 |

### Decisions

1. **How the rows were found.** The full texts saved from earlier runs were searched for the species of every crop with four articles or fewer, to find rows not yet used.
2. ***Ají amarillo*.** The dataset record is the species *Capsicum baccatum*. The article lists *ají colorado*, *asta de toro*, *punta de lanza* and *amarillo dulce* as cultivated types. Its *aribibi*, var. *chacoensis*, is listed as a vegetable apart from them and is not counted.
3. ***Paico*.** The article uses the synonym *Chenopodium ambrosioides*. It gives a medicinal use, not a food use, and no effect is claimed here.
4. **Rows not used.** Common bean types in the same list are not *ñuña* beans. *Rheedia brasiliensis*, called *achachairú* in Lomerío, is another species than *Garcinia humilis*. Rows for cabbage do not show cauliflower or kale.

## Four trials in La Paz

**Scope:** new evidence for four crops from four articles, in version 0.138.0. No nutrient value changes.

| Source, new to the dataset, full text | Crop | What it shows |
|---|---|---|
| Tinco Mamani (2024), *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 11(1), 47–56 | Fig | Rooting of cuttings at Cota Cota, pp. 48–49 |
| Pérez Quispe et al. (2017), same journal, 4(1), 53–59 | Coffee | Plantations at Alto Lima, Caranavi, p. 54 |
| Ticona Quispe and Quispe Calle (2021), *Revista Apthapi* 7(1), 2169–2173 | Common bean | Trial at Sapecho, p. 2170 |
| Blanco Villacorta et al. (2024), *Revista Apthapi* 10(3), 2758–2766 | Tomato | Trial at Patacamaya, pp. 2758–2760 |

### Decisions

1. **How they were found.** The search pages of the two UMSA journals were queried by common name for about 60 crops, first those with few articles. Neither journal has a Bolivian article on the four crops that still cite none.
2. **DOI.** Two articles have a DOI that Crossref confirms. For the tomato article Crossref holds only the first author and no volume or pages; the rest was taken from the article. The other two give none, so the journal page is linked.
3. **Fig.** The nursery trial shows propagation at Cota Cota. The mother tree no longer bore fruit, so no harvest is stated.
4. **Common bean.** The compost tea had no significant effect, so no benefit is stated.
5. **Not used, trials outside Bolivia.** Two on aubergine: Gil Marín et al. (2020), *Revista Apthapi* 6(3), in Venezuela, and Núñez Ramos et al., doi:10.53287/micm4819ke36s, in the Dominican Republic.
6. **Lead not opened.** A snack of maca and lucuma, article 395 of the *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*.

## Four more crops of La Paz

**Scope:** new evidence for four crops from four articles, in version 0.139.0. No nutrient value changes.

| Source, new to the dataset, full text | Crop | What it shows |
|---|---|---|
| Chipana Mendoza et al. (2014), *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 1(1), 42–48 | *Tarwi* | Survey at Markahilata, pp. 43–44 |
| Tambo Laime et al. (2016), same journal, 3(1), 55–66 | Barley | Winter fodder at Choquenaira, pp. 55–56 |
| Flores Maldonado and Fernández Chávez (2023), *Apthapi* 9(2), 2539–2546 | Lettuce | Hydroponic trial at Cota Cota, pp. 2539–2540 |
| Cadena M. et al. (2021), *Apthapi* 7(3), 2242–2246 | Banana | Black Sigatoka at Sapecho, pp. 2242–2244 |

### Decisions

1. **Leads sorted.** The titles of 56 recorded leads in the two UMSA journals were read. Most concern crops that already have several articles: quinoa, *cañahua*, cacao and citrus. They stay as leads.
2. **Two articles of 2014 on *tarwi*.** This one and the one already cited (pp. 49–57 of the same issue) come from the same project and municipality. They are separate articles, but not independent evidence.
3. **DOI.** Crossref confirms the DOI of the lettuce article. The other three give none, so the journal page is linked.
4. **Altitude.** The *tarwi* article gives a range for its study area but does not separate the community from the municipality, so none is stated.
5. **Not added.** Native blueberry, *Vaccinium floribundum*: Villanueva-Tiburcio et al. (2023), doi:10.53287/jdqm6148yi17u, studied fruit from Huánuco, Peru. The abstract was read and the text searched for Bolivia: it says only that the plant grows wild from Venezuela to Bolivia. A study of the fruit in Bolivia and a nutrient record would be needed; neither has been looked for yet.

## Five crops with few articles

**Scope:** new evidence for five crops from three articles already cited, in version 0.140.0. No nutrient value changes.

| Source, cited passages read in the full text | Crop | What it shows |
|---|---|---|
| Keleman Saxena et al. (2023), *Frontiers in Sustainable Food Systems* 7, 1000735 | Cauliflower, passion fruit | Foods named in household surveys, Tables 2 and 8 |
| Becerra Cardona (2021), *Temas Sociales* 49, 194–215 | Turnip, courgette | Cultivated species of Retamani, Mecapaca, p. 209 |
| Barrientos Llanos et al. (2015), *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 2(1), 76–86 | Cucumber | Greenhouse trial at Pampahasi, p. 77 |

### Decisions

1. **Correction on reading.** Records of versions 0.133.0 to 0.139.0 mark some articles as read in full text. Those full texts were opened, but only the abstract and the cited passages were read for the statements added then. 'Full text' in those records, and in their changelog entries, has that meaning. The statements rest on the cited passages and do not change.
2. **How the passages were found.** The texts saved in earlier runs for articles cited in the dataset were searched for the species of every crop with four articles or fewer.
3. **Passion fruit.** The table marks its share of calories as below 0.00% in every sample, so the statement says it supplied almost none.
4. **Map.** Retamani has no position in the map data, so its crops are shown for the department of La Paz, as for *tumbo*.
5. **Not used.** Lists that give only *Brassica oleracea* do not show kale. *Physalis peruviana* and *Citrus latifolia* appear in two of the articles only as citations of work done elsewhere.
6. **Native blueberry not added.** The Peruvian tables have a row for blueberry (arándano, C 145), but it names no species, and USDA SR Legacy gives only *Vaccinium* spp. Neither can be tied to *Vaccinium floribundum*. A Crossref search found no article on its fruit in Bolivia.

## Basil, peach palm, linseed, garlic and oats

**Scope:** new evidence for five crops from five articles already cited, in version 0.141.0. No nutrient value changes.

| Source, cited passages read in the full text | Crop | What it shows |
|---|---|---|
| Vargas R. (1997), *Ecología en Bolivia* 29, 19–44 | Basil, peach palm | Medicinal plants of Muchanes: basil in the list of the secondary forest, peach palm in Table 1 |
| Sandoval-Montes et al. (2024), *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 11, 98–110 | Basil, peach palm | Survey in the north of La Paz, pp. 102 and 105 |
| Salm et al. (2021), *iScience* 24, 102310 | Linseed | Remedy of Quechua informants, cultivated, Table 2; their area is in Table 1 |
| Omonte-Ferrufino et al. (2026), *Frontiers in Agronomy* 8 | Garlic | Home-made crop treatments of farmers in Cochabamba |
| Castro-Alba et al. (2019), *Food Science & Nutrition* 7 | Oats | Where the foods sold in the Chapare are produced |

### Decisions

1. **Remedies.** Basil, peach palm and linseed are recorded as traditional remedies in three of the articles. The notes report the use and make no claim that it works.
2. **Basil at Muchanes.** The list gives the name albahaca to *Ocimum basilicum* and to *Ocimum gratissimum*. Only the first is this crop, and the note says so.
3. **Oats and linseed in Castro-Alba et al. (2019).** The article sets oats in the valleys at 2,000–3,000 m. Other cited articles show oats at 3,800 m and above in the Altiplano, so the note gives the article as the source of the range. On the map the entry is the Chapare, where the oats were bought.
4. **Not used.** *Oenocarpus bataua* appears in a forest inventory (Araujo-Murakami et al. 2021) without any food use, and *majo* already has better evidence.

## Four articles from La Paz journals

**Scope:** new evidence for five crops from four articles new to the dataset, in version 0.142.0. No nutrient value changes.

| Source | What was read | Crop | What it shows |
|---|---|---|---|
| Mamani Reynoso (2017), *Apthapi* 3(3), 614–619 | Whole article | *Cañahua*, *tarwi* | Gene bank, p. 615; uses of *tarwi*, p. 618 |
| Oliver Cortez (2017), *Apthapi* 3(1), 39–49 | Abstract and part of the introduction | Broad bean | Green manure trial at Cota Cota, p. 39 |
| Ticona Pari et al. (2019), *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 6(2), 46–59 | Abstract, part of the methods and the conclusions | Radish | Two crops in greenhouses at Cota Cota in 2017, pp. 47 and 58 |
| Mamani Flores et al. (2023), *Apthapi* 9(1), 2505–2517 | Abstract, introduction and part of the methods | Mandarin | Main citrus fruits and regions of Bolivia, p. 2506 |

### Decisions

1. **Unregistered DOIs.** The DOIs printed in the two articles of 2017 are not registered with Crossref, so the references link to the journal's pages. The Crossref record of Mamani Flores et al. (2023) names two authors; the article itself names four, and the reference follows the article.
2. **Mandarin.** The figure comes from the national statistics institute, cited by the article; the statistics themselves were not opened. The trial used Cleopatra mandarin (*Citrus reshni*) as a rootstock, a different species, so the note does not use the trial.
3. **Lime and pomelo not updated.** The same passage names *lima* and *toronja/pomelo* without a species, so it cannot be tied to *Citrus latifolia* or to one of the two large citrus fruits.
4. **Number of *cañahua* varieties not used.** Mamani Reynoso (2017) gives seven released varieties in the abstract and five in Table 2.
5. **Opened, not used.** Echenique Quezada and Condori Almanza (2023), *Apthapi* 9(3), 2572–2582, on *asaí* in laboratory culture. The abstract and introduction repeat uses already recorded from better sources.

## Coffee, rice, lettuce, oats and tomato

**Scope:** new evidence for five crops from five articles new to the dataset, in version 0.143.0. No nutrient value changes.

| Source | What was read | Crop | What it shows |
|---|---|---|---|
| Cadena Miranda et al. (2021), *Apthapi* 7(2), 2145–2151 | Abstract, introduction and part of the methods | Coffee | National harvest of 2019, p. 2146 |
| Cadena Miranda and Quelali Mamani (2025), *Apthapi* 11(2), 2839–2843 | Abstract to most of the results | Rice | Rice blast, pp. 2839–2841 |
| Jaimes Terceros and Blanco Villacorta (2019), *Apthapi* 5(2), 1608–1615 | Abstract, methods and part of the conclusions | Lettuce | Yields at Patacamaya, p. 1608 |
| Espinoza Almazán and López Blanco (2023), *Apthapi* 9(3), 2583–2594 | Abstract and introduction | Oats | Silage at Choquenaira, pp. 2583–2584 |
| Zurita Laura and Blanco Villacorta (2026), *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 13(2), 50–59 | Part of the introduction and of the methods | Tomato | Cherry tomatoes in a *walipini* at Patacamaya, planted in February 2025, pp. 51–52 |

### Decisions

1. **Coffee figures.** They come from the Bolivian Institute of Foreign Trade, cited by the article, and were not opened. They sit beside the census of 2012–2013 (22,685.9 ha), which stays.
2. **Rice.** The article calls blast the main threat to rice in Bolivia but gives no survey, so the note says that it is called so. The article does not locate the plots, so no place is added to the map.
3. **Lettuce.** The article prints the altitude of Patacamaya as 2,785 m, while the tomato article gives 3,799 m for the same station. The note leaves the altitude out.
4. **Oats.** The composition given is that of silage for cattle. It is not a food value and was not copied.
5. **References.** The DOIs printed for the lettuce and tomato articles are not registered with Crossref, so these references link to the journals' pages. The Crossref record of the rice article names one author; the article names two, and the reference follows the article.

## Banana, cacao, cañahua and potato

**Scope:** new evidence for four crops from four articles new to the dataset, in version 0.144.0. No nutrient value changes.

| Source | What was read | Crop | What it shows |
|---|---|---|---|
| Echenique Quezada and Huanca Cardozo (2022), *Apthapi* 8(3), 2410–2417 | Abstract and the passage on Bolivia | Banana | National area and regions, p. 2411 |
| Manzaneda Delgado and Cortez Torrez (2016), *Apthapi* 2(1), 12–30 | Abstract, conclusions and the groups of growers | Cacao | Growers of El Ceibo, pp. 12 and 23 |
| Machaca Alejo et al. (2022), *Apthapi* 8(1), 2320–2334 | Abstract and part of the conclusions | *Cañahua* | Trial at Choquenaira, p. 2320 |
| Ortega Yapura (2020), *Apthapi* 6(1), 1773–1783 | Abstract, site and part of the results | Potato | Trial at Choquenaira, pp. 1773–1774 and 1779 |

### Decisions

1. **Banana figures.** They come from the national statistics institute, cited by the article as preliminary, and were not opened.
2. **Potato.** The article gives the species but does not name the variety, so the note names none.
3. **References.** The DOIs printed for the cacao and potato articles are not registered with Crossref, and the journal's page gives none for the *cañahua* article. These three references link to the journal's pages.
4. **Opened, not used.** Echenique Quezada and Mamani Quisbert (2021), *Apthapi* 7(3), 2247–2254, on banana in laboratory culture. It says nothing about growing bananas in Bolivia that the article of 2022 does not say better.

## Quinoa, cassava, plantain, tarwi and tomato

**Scope:** new evidence for five crops from three articles new to the dataset, in version 0.145.0. No nutrient value changes.

| Source, all from *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* | What was read | Crop | What it shows |
|---|---|---|---|
| Flores Terán et al. (2026), 13(2), 9–16 | Abstract, introduction and part of the methods | Quinoa, cassava, plantain | Trial at Sapecho, p. 9; everyday crops of Alto Beni, p. 10 |
| Chipana Mendoza et al. (2016), 3(2), 79–89 | Abstract, introduction, methods and part of the results | *Tarwi* | Variety, place and yield, pp. 81 and 83 |
| Ochoa Torrez (2019), 6(1), 79–86 | Abstract, introduction, methods and part of the results | Tomato | Share of household spending, p. 81 |

### Decisions

1. **Cassava and plantain.** The article names them in its introduction, as background on Alto Beni. It did not study them.
2. ***Tarwi*.** The survey is by the same team, in the same municipality, as three articles already cited, so it is not independent evidence. The yield is what farmers reported, not a measurement. The areas sown are not used, because the article gives different figures on pp. 82 and 83.
3. **Tomato.** The shares come from the national statistics institute, used by the article. The article also gives potato (1.726%) and banana (0.296%).
4. **References.** The DOI printed for the quinoa article is not registered with Crossref, and the journal's page gives none for the other two. All three references link to the journal's pages.
5. **Opened, not used.** Espejo Platero et al. (2025), *Apthapi* 11(2), 2844–2854, tests rootstocks of other citrus species and repeats the national citrus figure already cited. Julca Marcelo et al. (2025), 12(2), 7–23, on a snack of *maca* and *lúcuma*, is by a team in Peru and shows neither crop in Bolivia.

## Cacao collections and tomato markets

**Scope:** new evidence for two crops from three articles new to the dataset, in version 0.146.0. No nutrient value changes.

| Source | What was read | Crop | What it shows |
|---|---|---|---|
| Estivarez Copa and Maldonado Fuentes (2019), *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 6(2), 29–36 | Abstract, introduction and part of the methods | Cacao | National collection at Sapecho, p. 30 |
| Calle P. et al. (2021), same journal, 8(3), 45–58 | Abstract and introduction | Cacao | Area in San Buenaventura, p. 46 |
| Trigo Riveros and Fernández Chávez (2024), *Apthapi* 10(3), 2779–2787 | Abstract and p. 2783 | Tomato | Origin of the tomatoes sold in La Paz, p. 2783 |

### Decisions

1. **Share of Alto Beni in national cacao.** Calle P. et al. (2021) give 85%, citing a work of 2015; the dataset already gives 97% from Condori Loreño et al. (2024). The newer figure stays, and the difference is recorded here.
2. **Area in San Buenaventura.** The figure comes from a municipal plan of 2014, cited by the article and not opened.
3. **Asaí not used.** Calle P. et al. (2021) name the *asaí* of northern La Paz as *Euterpe oleracea*. The species recorded there by other cited articles is *E. precatoria*, so the name is not relied on.
4. **Tomatoes with or without skin not used.** The abstract says that 71% of buyers eat them with the skin; the text on p. 2782 says that 71% prefer them peeled.
5. **Reference.** Crossref lists only the first author of the tomato article and no volume or pages; both authors and these details follow the journal's page.
6. **Test.** The expected list of cacao places in `tests/locations.test.mjs` now includes San Buenaventura, because the data gained that place.
7. **Opened, not used.** Ticona Quispe and Choque Tarqui (2025), *Apthapi* 11(3), 2907–2911, on black Sigatoka in banana at Sapecho, which an article already cited covers; and Echenique Quezada and Calle Alanoca (2020), *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 7(1), 48–54, on cacao in laboratory culture.

## Cañahua harvest and tarwi frost

**Scope:** new evidence for two crops from two articles new to the dataset, in version 0.147.0. No nutrient value changes.

| Source, both from *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 5(2) | What was read | Crop | What it shows |
|---|---|---|---|
| Macuchapi Cordova et al. (2018), 90–100 | Abstract, conclusions and passages on pp. 91 and 94–96 | *Cañahua* | Place, p. 91; harvest losses, p. 90; yields, p. 96 |
| Huanca Ticona et al. (2018), 16–28 | Abstract, conclusions and passages on pp. 17, 18 and 26 | *Tarwi* | Place, p. 17; frost damage, p. 26 |

### Decisions

1. **Cañahua yields.** The abstract gives 341.23 to 706.68 kg/ha, but p. 96 and the conclusions give 709.21 kg/ha for the variety Ak'apuya. The statement uses the higher figure from the results. The variety effect on yield was not statistically significant (p = 0.1685), so no variety is called better.
2. **Frost damage.** The article measured severity by the number of damaged leaves: 90.15% in one type, and 87.17% (p. 26) or 87.27% (conclusions) in the other. The statement says "most of their leaves" because of that difference.
3. **References.** The journal's page gives no DOI for either article; both references link to that page.
4. **Opened, not used.** Mamani Reynoso (2020), same journal, 7(1), 30–39, tests liquid manure on *cañahua* at Choquenaira, as an article already cited does. Sánchez Villca and Chilón Camacho (2019), *Apthapi* 5(1), 1496–1506, grows oats as animal feed. Blanco Villacorta and Paco Ticona (2022), *Apthapi* 8(2), 2393–2400, grows tomatoes at Patacamaya, which two cited articles already show.

## Recheck of four articles

**Scope:** a recheck of four articles already cited, each of them the only article behind at least one crop, in version 0.148.0. Three statements are added. No new document was opened and no nutrient value changes.

| Article opened again | What was read | Statements compared | Result |
|---|---|---|---|
| Churqui Fuentes et al. (2014), *Acta Nova* 6(3), 165–193 | Species list in the PDF, pp. 187–193 | 52 | All match: species, page and number of communities, counted again by column |
| Beck et al. (2024), *Ecología en Bolivia* 59(2), 85–151 | Full text, searched for each species | 15 | Species, places and uses match; page numbers were not checked again |
| Aguilar et al. (2009), *Acta Nova* 4(2–3), 425–438 | Reference details and the passage on Sacaca | 1 | Matches |
| López (2003), *Ecología en Bolivia* 38(1), 27–60 | Abstract and species list in the PDF, p. 58 | 1 | Matches |

### Decisions

1. **Added from the species list of Churqui Fuentes et al. (2014).** *Joko* (*Cucurbita moschata*), p. 189, five communities, worded for the species because the list does not say that it is the loche type; *pimentón* (*Capsicum annuum*), p. 192, two; *limón criollo* (*Citrus limon*), p. 192, four.
2. **Rye.** The article says *centeno* and gives no scientific name. The common name is not ambiguous, so the statement stays.
3. **López (2003).** The species list is missing from the web page of the article and is only in its PDF. A later check must use the PDF.
4. **Still not used.** *Gualusa*, given in the list as *Colocasia esculenta*, stays out for the reason recorded earlier.

## Recheck of five more articles

**Scope:** a recheck of five articles already cited, each of them the only article behind at least one crop, in version 0.149.0. One statement is added. No new document was opened and no nutrient value changes.

| Article opened again | What was read | Statements compared | Result |
|---|---|---|---|
| Hurtado Ulloa and Moraes R. (2010), *Ecología en Bolivia* 45(1), 20–54 | Table 2, p. 26, and the species list in the PDF, pp. 35–53 | 36 | All match: species, page, community, use and destination |
| Quiroga et al. (2012), *Journal of Ethnobiology and Ethnomedicine* 8, 29 | Table of species, PubMed Central | 13 | All match: species, part and use |
| Conde-Blanco et al. (2018), *Journal of the Selva Andina Research Society* 9(1), 3–24 | Passage on Tarija | 1 | Matches; the page number was not checked again |
| Hilaquita Ticona (2017), *Apthapi* 3(3), 667–678 | Reference details and abstract | 1 | Matches |
| Blanco Villacorta (2019), *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales* 6(2), 60–65 | Reference details, abstract and study site | 1 | Matches |

### Decisions

1. **Added.** *Annona cherimola*, written *cherimolia* in the list, is cultivated and eaten in both communities (p. 35).
2. **Kale DOI.** The journal's page now shows a DOI for the kale article, 10.53287/huwr4239am37k, but Crossref does not hold it. The reference keeps the link to the journal's page.
3. **Celery.** Quiroga et al. (2012) give the common name of *Apium graveolens* as *perejil*, which is parsley. The statement follows the scientific name.
4. **Pear.** The article reports the damage of 1942 as background, from earlier work, and did not study pears.
5. **Still open.** The year of Rojas et al. (*sancayo*), because the site of the journal cannot be reached from here.

## Recheck of four lists of useful plants and crops

**Scope:** a recheck of four articles already cited, in version 0.150.0. Five statements are added. No new document was opened and no nutrient value changes.

| Article opened again | What was read | Statements compared | Result |
|---|---|---|---|
| Toledo Gutiérrez (1996), *Ecología en Bolivia* 27, 31–42 | Table 1 on the page images, pp. 34–38 | 22 | All match: name, page and use category |
| Justo-Chipana and Moraes R. (2015), *Ecología en Bolivia* 50(2), 66–90 | Rows of Annex 3 in the PDF, pp. 83–88 | 8 | All match: part, city and page |
| Becerra Cardona (2021), *Temas Sociales* 49, 194–215 | Tables 1 and 2 in the full text saved from an earlier run | 9 | All match; the page numbers were not checked again |
| Llanos Layme (2015), *Temas Sociales* 37, 269–319 | Page 284 in the PDF | 5 | All match |

### Decisions

1. **Added from Toledo Gutiérrez (1996).** Guava (food and medicine, p. 38), pineapple (food, p. 34) and *paico*, called *caré* (medicine only, p. 35).
2. **Added from Llanos Layme (2015).** *Walusa* and coffee, both among the crops for home use (p. 284). The article gives common names only; *walusa* is read as *Xanthosoma sagittifolium*, the species that other cited articles give for that name in the Yungas, and the statement says that the name is all the source gives.
3. **Use the page images.** In the text layer of Toledo Gutiérrez (1996) the marks lose their columns, so food and medicine cannot be told apart. Only the images show them.
4. **Not used.** *Lúcuma* in Lomerío is *Pouteria macrophylla*, not the species in the dataset, and *chirimoya* there is *Annona squamosa*.

## Recheck of four articles on farming systems

**Scope:** a recheck of four articles already cited, in version 0.151.0. Five statements are added. No new document was opened and no nutrient value changes.

| Article opened again | What was read | Statements compared | Result |
|---|---|---|---|
| Ledezma A. et al. (2013), *T'inkazos* 16(34), 93–117 | Table 1 on the page image; the passages on fruit growing | 8 | All match: species and harvest months |
| Flores Quispe (2016), *Temas Sociales* 38, 269–293 | Pages 272, 279 and 282 | 6 | All match |
| Jacobi et al. (2018), *Acta Nova* 8(4), 604–630 | The passages on pp. 607, 613, 621 and 622 | 6 | All match |
| Saravia Paton (2009), *Acta Nova* 4(2–3), 230–235 | The passages on the family orchards; p. 232 | 5 | All match |

### Decisions

1. **Added from Saravia Paton (2009).** Strawberry, cabbage and *tumbo* (p. 232). The article gives common names only; the *tumbo* statement says so.
2. **Added from Jacobi et al. (2018).** *Yacón*, which the article names as *Smallanthus sonchifolius*, and *locoto* (p. 607).
3. **Issue number.** The first page of Ledezma A. et al. (2013) prints number 33, while SciELO files the article under volume 16, number 34. The dataset keeps the number in SciELO, where the link leads.
4. **Not used.** Ledezma A. et al. (2013) list lime as *Citrus limetta* and *Citrus aurantiifolia*, not the species in the dataset, and mention *pomelos* without a species.

## Recheck of five articles on crops and diets

**Scope:** a recheck of five articles already cited, in version 0.152.0. Five statements are added. No new document was opened and no nutrient value changes.

| Article opened again | What was read | Statements compared | Result |
|---|---|---|---|
| Huaycho et al. (2016), *RIIARn* 3(2), 152–165 | The cited passages on pp. 152, 154, 158 and 161; Figures 8 and 9 on the page images | 11 | All match |
| Keleman Saxena, Cadima Fuentes and Humphries (2023), *Frontiers in Sustainable Food Systems* 7, 1000735 | Tables 2 and 8, with their notes | 9 | All match |
| Gonzales-Torrico et al. (2022), *Journal of the Selva Andina Biosphere* 10(1), 57–65 | Abstract and the methods on p. 58 | 6 | All match |
| Aruquipa et al. (2016), *RIIARn* 3(2), 146–151 | Abstract and the cited passages on p. 147 | 5 | All match |
| Gonzáles et al. (2011), *Journal of the Selva Andina Research Society* 2(2), 2–12 | Abstract and the methods on p. 5 | 5 | All match |

### Decisions

1. **Added from Keleman Saxena et al. (2023).** Broccoli, spinach and radish are examples of introduced crops in Table 2. Cucumber (0.09% of calories) and barley (0.04%) are in Table 8.
2. **Figures.** The percentages in Huaycho et al. (2016) are in bar charts whose labels do not keep their order in the text layer. They were compared on the page images.
3. **Year of Aruquipa et al. (2016).** The first page prints December 2017 beside volume 3, number 2. The other article checked from the same number prints 2016, and SciELO files both under 2016, so the year stays 2016.
4. **Not used.** Gonzáles et al. (2011) mention *pomelos* beside *toronjas* at Coroico (p. 5) but give no species, so pomelo still rests on one article.

## Recheck of five articles, with a second source for kale and cashew apple

**Scope:** a recheck of five articles already cited, in version 0.153.0. Five statements are added. No new document was opened and no nutrient value changes.

| Article opened again | What was read | Statements compared | Result |
|---|---|---|---|
| Omonte-Ferrufino et al. (2026), *Frontiers in Agronomy* 8, 1655378 | The passages that name the crops | 5 | All match |
| Mamani Mayta et al. (2017), *Revista CON-CIENCIA* 5(1), 27–38 | Abstract, plant material on p. 29, conclusions | 4 | All match |
| Keleman Saxena et al. (2016), *Frontiers in Public Health* 4, 20 | The sections on potato, *chuño*, *oca*, *tarwi* and *papalisa* | 4 | All match |
| Medrano Ocampo et al. (2009), *Acta Nova* 4(2–3), 217–229 | The passages on the crops, pp. 220 and 224 | 4 | All match |
| Lino and Padilla (2016), *Apthapi* 2(2), 26–35 | Abstract and the passages on the crops, pp. 28–34 | 4 | All match |

### Decisions

1. **Kale.** Omonte-Ferrufino et al. (2026) name kale among the crops of agroecological farmers around Cochabamba. Only the English word is given, without a species. It is the first article here that shows kale grown by farmers in Bolivia and not only in a trial.
2. **Cashew apple.** The abstract of Lino and Padilla (2016) names *cayú*, which its English version translates as cashew. The article does not say which part is eaten, and neither does the statement.
3. **Chard and *lacayote*.** Lino and Padilla (2016) say that these vegetables can be found in home gardens (p. 28), so the statement says *may grow*. Common names only.
4. **Crossref.** The record of Keleman Saxena et al. (2016) could not be compared again because Crossref did not answer. The title, volume, year and authors were compared with the page of the journal.

## Recheck of five articles on orchards in the Cochabamba valleys

**Scope:** a recheck of five articles already cited, all in *Acta Nova*, in version 0.154.0. Five statements are added. No new document was opened and no nutrient value changes.

| Article opened again | What was read | Statements compared | Result |
|---|---|---|---|
| Ayma Romay (2011), 5(2), 225–246 | The passages on pp. 232 and 235 | 4 | All match |
| Agreda Vargas and Cuajera Nahui (2009), 4(2–3), 201–216 | Abstract and the passages on pp. 206–208 and 213 | 4 | All match |
| Stadler-Kaulich and Mamani (2009), 4(2–3), 330–337 | The passages on pp. 333 and 335 | 3 | All match |
| Middelanis (2019), 9(3), 429–449 | The passage on p. 430 | 3 | All match |
| Coppens (2014), 6(3), 268–287 | Pages 271 and 272 | 3 | All match |

### Decisions

1. **Oats.** Agreda Vargas and Cuajera Nahui (2009) value the oats as fodder, not as grain, and the statement says so.
2. **Trials and practice.** The plots of Coppens (2014) and Stadler-Kaulich and Mamani (2009) are trials with farmers. The statements say that the trees were planted, not that they gave fruit.
3. **Olive not added.** Two of these articles name it. It is now in the list of candidates, with the reason.

## Recheck of five articles on the lowlands and on oilseeds

**Scope:** a recheck of five articles already cited, in version 0.155.0. Five statements are added. No new document was opened and no nutrient value changes.

| Article opened again | What was read | Statements compared | Result |
|---|---|---|---|
| Vargas R. (1997), *Ecología en Bolivia* 29, 19–44 | Page 32 and the plant lists on pp. 41–44 | 3 | All match |
| Miranda-Flores et al. (2025), *Revista Boliviana de Química* 42(2), 133–144 | Abstract, introduction and samples, pp. 133–135 | 3 | All match |
| Lino-Villalba et al. (2022), *Ecología en Bolivia* 57(2), 57–82 | Page 62 and the species tables on pp. 76–82 | 3 | All match |
| Jacobi et al. (2014), *Acta Nova* 6(4), 351–383 | The passages on pp. 354, 362 and 371 | 3 | All match |
| Busch (2009), *Acta Nova* 4(2–3), 284–299 | The passages on the crops, p. 294 | 3 | All match |

### Decisions

1. **Added from Vargas R. (1997).** Ginger is in the plant list (p. 44) and papaya is grown in home gardens (p. 32), both as medicinal plants.
2. **Not used.** The *cayú* of Lino-Villalba et al. (2022) is *Anacardium humile*, a wild relative and not the cashew in the dataset. The *achachairú* of Vargas R. (1997) is *Rheedia gardneriana*, also another species.
3. **The name *cayú*.** Lino and Padilla (2016), used for cashew apple in version 0.153.0, give *cayú* without a species. Their English abstract says cashew and lists it with planted crops, so that statement stays.

## Origin of every crop

**Scope:** the field `origin`, in version 0.156.0. No new document was opened and no nutrient value changes.

| Code | Crops | Of which fruits | Basis |
|---|---|---|---|
| `native` | 61 | 27 | Counted as native or traditionally harvested in the earlier records, by the rule of version 0.12.0 |
| `introduced` | 80 | 27 | Taxonomy note under the scope decision of version 0.14.0, and prickly pear |
| `unresolved` | 1 | 1 | Giant granadilla, whose note says that its place of domestication is not established |

### Decisions

1. **Prickly pear.** It predates the 0.14.0 rule and has no taxonomy note. The methodology (Section 1) says that it was domesticated in Mexico, so it is `introduced`.
2. **Cherimoya.** It stays `native`, as counted in version 0.29.0, because it meets the rule by traditional use. Larranaga et al. (2017) suggest that it arose in Mesoamerica, so the maintainer may wish to reclassify it.
3. **Origin, not popularity.** Pineapple, guava, passion fruit, soursop and cashew apple are native by the rule although they are grown worldwide.

## Fibre from a second source

**Scope:** `fibre` in the 28 records without it, in version 0.157.0. The rule is in the methodology ([Section 6.1](methodology.md#61-verification-levels-per-value)). Water and total carbohydrate of the main records were used only as plausibility checks.

### Added

| Crop | Fibre, g/100 g | Source and record | Method and sample |
|---|---:|---|---|
| Cape gooseberry | 5.2 | Añibarro-Ortega et al. (2025), fruit without calyx | AOAC 985.29; fresh weight; 79 % water (main record 85.4 %) |
| Tree tomato | 3.6 | Lister et al. (2005), Table 2, red | AOAC Prosky method; pooled skinned fruit, 87.8 % water. Golden fruit 3.1 g; the New Zealand database, as printed in the report, 3.2–3.3 g |
| Cocona | 1.5 | ICBF and Universidad Nacional de Colombia (2015), Table C6, food 789 | Listed as gravimetric or AOAC total dietary fibre; two samples. The main table gives 1.6 g |
| Rice | 0.15 | USDA Foundation Foods, FDC ID 2512381 | AOAC 991.43; eight samples, 0–1.19 g. AOAC 2011.25 in the same record: 2.77 g |

### Decisions

1. **Tree tomato, red fruit.** The Peruvian record does not state the colour. Another analysis (PMC5772812, Malaysia) prints 6.00 ± 2.50 g and names only "AOAC"; it was not used because the spread is wide and the method is not identified.
2. **Rice, older method.** AOAC 991.43 is the method type of the other records; mixing it with AOAC 2011.25 would favour rice.
3. **Avocado moved to USDA.** On 30 December 2026 the maintainer chose to replace the Peruvian row (C 55), which has no fibre, with the complete USDA record of all commercial varieties (FDC ID 171705), as was done for coconut. Per 100 g, Peruvian row to USDA: energy 130 to 160 kcal, water 79.2 to 73.23 g, fat 12.5 to 14.66 g, carbohydrate 5.6 to 8.53 g, calcium 30 to 12 mg, vitamin C 6.8 to 10 mg. The values now describe fruit sold in the United States.

### Read and rejected

| Crop | Candidate | Reason |
|---|---|---|
| Yacón | Jiménez and Sammán (2014): 1.03 g | Total dietary fibre, but the authors state that the method misses fructooligosaccharides, of which they found 8.89 g/100 g. The value would understate fibre about tenfold |
| Camu-camu | ICBF (2015), main table, food 775: 0.3 g | In the dietary fibre column, but not in the annex of measured dietary fibre; it rests on theses that were not read, so crude fibre cannot be excluded |
| Avocado | USDA SR Legacy 171705–171707: 5.6–6.8 g, as a second source | Equal to or above the total carbohydrate of the Peruvian record (5.6 g). The whole record was moved instead (decision 3) |
| Cañihua | doi:10.3390/foods12081734 | Crude fibre (AOAC 962.09) |
| Pacay | doi:10.3390/foods15020278 | Crude fibre; dried pulp |
| Majo | doi:10.3390/antiox11081598; doi:10.3390/foods15162819 | Crude fibre; pulp with peel and values that do not add up |
| Cushuro | doi:10.3390/foods12244395; doi:10.3390/foods12101939 | Composition far from the record; method not established |
| Turmeric | USDA, ground spice: 22.7 g | Dried, not the fresh rhizome |
| Achira, ulluco, pepino dulce, caigua and others in ICBF (2015) | Table C8 | Crude fibre only |
| Maca | Meissner et al. (2016), PMC4841986 (`doi:10.59566/ijbs.2016.12009`), Table 3: 10.1–10.7 g (AOAC 991.43) | Table 3 proximates sum to 100.0 g excluding moisture (dry-matter basis), whereas the Peruvian main record is dried hypocotyl at 15.3 % water; per `CONTRIBUTING.md`, values are not pre-converted between bases |
| Cañihua | PMC9858278 (`doi:10.3390/gels9010061`); PMC11606888 (`doi:10.1002/fsn3.4514`) | Reviewed full text via Europe PMC; neither reports a new AOAC 985.29/991.43 total dietary fibre measurement on dry seed |

*(Note on unmapped crops, 2 January 2027: `PMC11484635`, Espinoza-Prieto et al., 2024, confirms that the sole historical Bolivian record of `Rubus glaucus`, Rusby 471, was re-identified as `R. ruizii` and that no Bolivian collections of `R. glaucus` are known. Automated fetches to `scielo.org.bo` timed out, so unverified search snippets were not added to `data/crop-locations.json`.)*

Maca, cañihua, huito and chuño have published values that could not be opened (the sites refuse automated access or did not answer). They stay empty until someone reads the originals. The other crops had no acceptable value in the searches made.

## Kiwicha and cape gooseberry from the Peruvian tables

**Scope:** the composition of `kiwicha` and `cape-gooseberry`, and the energy used for values per 100 kcal, in version 0.158.0.

Both crops used a USDA record that names no species. The Peruvian tables, already the main source of the dataset, have a row for each. All values are per 100 g edible portion; – means not reported.

| Component | Kiwicha: USDA 170682 | Kiwicha: Peru A 1 | Cape gooseberry: USDA 173043 | Cape gooseberry: Peru C 100 |
|---|---:|---:|---:|---:|
| Energy, kcal | 371 | 351 | 53 | 51 |
| Water, g | 11.29 | 9.2 | 85.4 | 79.8 |
| Protein, g | 13.56 | 12.8 | 1.9 | 1.9 |
| Fat, g | 7.02 | 6.6 | 0.7 | 0.0 |
| Total carbohydrate, g | 65.25 | 69.1 | 11.2 | 17.3 |
| Dietary fibre, g | 6.7 | 9.3 | 5.2 (second source) | 4.9 |
| Ash, g | 2.88 | 2.3 | 0.8 | 1.0 |
| Calcium, mg | 159 | 236 | 9 | 11 |
| Iron, mg | 7.61 | 7.32 | 1.0 | 1.24 |
| Zinc, mg | 2.87 | 2.68 | – | 0.40 |
| Vitamin A | 0 µg RAE | 10 µg RE | 36 µg RAE | 440 µg RE |
| Thiamine, mg | 0.116 | 0.09 | 0.11 | – |
| Riboflavin, mg | 0.2 | 0.18 | 0.04 | – |
| Niacin, mg | 0.923 | 1.58 | 2.8 | – |
| Vitamin C, mg | 4.2 | 1.30 | 11.0 | 43.30 |

### Decisions

1. **Direct matches.** The tables print common names, not species. Their introduction uses kiwicha as an example and gives *achita*, *achis* and *amaranto* as other names for the same food. *Aguaymanto* is the Peruvian name of *Physalis peruviana* *[curator knowledge]*. Other rows with a common name that refers to one crop are treated in the same way.
2. **No mixed records.** Thiamine, riboflavin and niacin of cape gooseberry are not kept from the USDA record: a second source must describe the same species (rule 3 of [Section 6.1](methodology.md#61-verification-levels-per-value)), and that record names none.
3. **Second-source fibre removed.** The 5.2 g of Añibarro-Ortega et al. (2025) filled a gap that the new record does not have. It is close to the 4.9 g of the tables.
4. **Vitamin A.** RE is twice RAE for plant foods, so 440 µg RE corresponds to 220 µg RAE, about six times the USDA value.
5. **Energy per 100 kcal.** Values per 100 kcal now use energy recalculated with the same factors for every record ([Section 4](methodology.md#4-expression-bases)). 116 of the 142 crops have the inputs; the other 26 have no fibre value from their main source and show no value on this basis. No stored value changes.

## Curation backlog

In priority order:

1. ~~Replace the six undocumented records and fill the 20 pending records from the Peruvian national tables.~~ Done in 0.6.0 from the 11th edition (2023), retrieved from the Instituto Nacional de Salud repository: 25 records with table codes; Andean elderberry, which the tables lack, uses a USDA proxy. See the methodology, Section 6.1, for the choices made (cañihua variety, cooked tarwi, purple-corn flour). The tables are published under CC BY-NC-ND 3.0 US; the values are cited with attribution for non-commercial research and teaching.
2. ~~Verify the nine USDA-derived records against the primary FoodData Central records and add the values left out in 0.3.0.~~ Done in 0.4.0 through the FoodData Central API: all 66 values agreed (five were stored rounded), 30 values were added including zinc and vitamin C, and every value from these records is `verified`. Cape-gooseberry fibre is not reported by the primary record.
3. ~~**Check unchecked statements.**~~ Done in 0.48.0 for tarwi, maca and oca, and in 0.49.0 for camu-camu.
4. ~~**Complete the oca oxalate citation.**~~ Done in 0.48.0 with Albihn and Savage (2001). The article on sunlight and dehydration (doi:10.1007/s11130-025-01330-x) could not be read; it may show that oxalate falls in the sun.
5. ~~Add the DOI for Nowak, Du and Charrondière (2016).~~ Done in 0.3.0 (doi:10.1016/j.foodchem.2015.02.111, checked in Crossref).
6. ~~Run `npm run check:references`.~~ Done in 0.3.0: all 11 DOIs match Crossref.
7. **Confirm taxonomic names** against World Flora Online or Plants of the World Online.
8. **Represent variability.** Where sources give ranges, means with standard deviations or sample sizes, extend the schema to store them and show them.
9. **Purple corn.** The carbohydrate (74.2 g) and fibre (7.3 g) values coincide with the USDA SR Legacy record for yellow corn grain, whereas the other values do not *[unverified]*. Check this when replacing the record.

10. ~~Enter cushuro and sacha inchi values from the full texts of the two studies.~~ Superseded in 0.6.0 by the Peruvian tables. **Check the cushuro iron value:** the tables give 83.6 mg/100 g for the dehydrated alga, Méndez-Ancca et al. (2023) 4.76 mg/100 g.
11. ~~Add photographs for the five crops added in 0.4.0.~~ Done in 0.11.0 for these and the six crops added later without one (see the [curation record](#curation-of-photographs-for-eleven-crops)). Earlier note: Candidates on Wikimedia Commons, not yet checked visually: `File:Popping beans (Phaseolus vulgaris).jpg` (CC BY-SA 3.0), `File:Plukenetia volubilis MHNT.BOT.2008.1.41.jpg` (CC BY-SA 3.0), `File:Camu camu.jpg` (CC0) and `File:Cushuro en Huaraz.jpg` (CC BY-SA 4.0); prickly pear has not been searched. Image files could not be downloaded from the curation environment. Passion fruit, added in 0.8.0, and the five foods added in 0.9.0 also have no photographs.
12. ~~Translate dataset text.~~ Done in 0.5.0 (`data/translations/es.json`). A review of the Spanish translations by a second translator is still pending.
13. **Bolivian composition data.** Obtain the *Tabla boliviana de composición de alimentos* (2005) and, where it has records, compare them with the Peruvian values for the Amazonian foods, or replace them. Achachairú and asaí, which neither table holds, were filled from published analyses in 0.36.0 and 0.38.0.
14. **Sources for occurrence in Bolivia** of mountain papaya and giant granadilla (huacatay and taro were sourced in 0.40.0; soursop and chickpea were sourced in 0.39.0; paico was sourced in 0.34.6 as a cultivated remedy, not as a food; strawberry was sourced in 0.34.5, and garlic and fig-leaf gourd in 0.34.4; majo, peach palm, caimito, huito and cashew apple were sourced in 0.34.0, lettuce in 0.33.0, and carrot, barley, fig and quince in 0.32.0; cassava, pineapple, pea, zapallo and walusa were sourced in 0.31.0). The asaí note was checked against the full text of Paniagua-Zambrana, Bussmann and Macía (2017) in 0.34.7.
15. **Caimito niacin (C 8).** The page, rechecked in 0.15.0, prints 24.00 mg, which is implausible for a fresh fruit (see the 0.9.0 curation record, decision 4, and the [vitamin curation record](#curation-of-vitamin-a-thiamine-riboflavin-and-niacin), decision 3). Ask the Instituto Nacional de Salud whether it is a misprint.
16. **Scope of introduced crops: closed.** On 24 December 2026 the maintainer confirmed that the scheduled runs keep adding non-native crops, as read in the [0.14.0 curation record](#curation-of-broad-bean-mandarin-sweet-orange-avocado-and-papaya), decision 1. The scheduled run's instructions already say so. The curation records above that call the decision unconfirmed were written before this date.
17. **Paico vitamin A (B 65).** The tables print 3 µg RE, against 506 µg for paico leaves (B 115). Ask the Instituto Nacional de Salud whether it is a misprint.
18. ~~Read zapallo and walusa from the FoodData Central detail endpoint.~~ Done in 0.24.0: zapallo is unchanged; two walusa values regained their fourth significant figure.
19. **Loche photograph.** Replace the butternut photograph if a freely licensed photograph of loche becomes available.
20. ~~Rewrite the search test that blocked Brassicaceae crops.~~ Done in 0.30.0 with the maintainer's agreement (see the [curation record](#curation-of-cabbage-broccoli-and-radish), decision 1).
21. ~~Bolivian sources from the Chácobo study.~~ Done in 0.35.1 with watermelon. The species list of Paniagua-Zambrana, Bussmann et al. (2017) also names watermelon as food in Beni (cassava, walusa, mango and onion were done in 0.34.7, carrot in 0.34.8). The article is in the PubMed Central open-access collection (PMC5634836).
22. **Evidence for the Yungas and valleys.** Tamarind stays, by the maintainer's decision of 24 December 2026, although its only Bolivian sources are from the lowlands; carambola gained a Yungas source in 0.27.0. The Totora source was added to wheat in 0.34.6. Read the full text of Rüegg et al. (2025) to confirm ginger and turmeric in Alto Beni (turmeric gained a Yungas source, Beck et al., 2024, in 0.41.0; rice gained a Yungas source, Totora, in 0.34.8).
23. ~~Read the USDA records of banana, plantain, lemon, peach and wheat.~~ Done in 0.24.0. Swiss chard was added in 0.27.0.
24. ~~**Pear.** Find a second Bolivian source.~~ Done in 0.40.0 from the 2013 census. The first source lists it without a separating comma (see the [0.25.0 curation record](#curation-of-grapefruit-apple-pear-apricot-and-beetroot), decision 4). The producer guide at `www.guia.agrecolandes.org` was blocked in the curation environment.
25. ~~Rewrite the oilseed search test, which blocked chia and sesame.~~ Done in 0.26.0 with the maintainer's approval.

26. **Occurrence evidence after 0.35.0.** ~~Find sources for the crops that lost their only note.~~ Done in 0.35.1, 0.36.0 and 0.37.0. Six more crops have no evidence of occurrence in Bolivia (sacha inchi was sourced in 0.59.0): pepino dulce, giant granadilla, naranjilla, sanky, Andean blackberry and mountain papaya; purple maize, taro and huacatay were sourced in 0.40.0 (see the [0.35.0 curation record](#removal-of-news-pages-and-the-map-of-bolivia), decision 2). Results by department of the 2026 agricultural census would replace the country-only records.

27. **Serranía del Iñao.** Churqui Fuentes et al. (2014) name the species of about 60 crops already in the dataset. ~~Place aubergine, melon and pomegranate, and consider artichoke.~~ Done in 0.42.0; *locoto*, sweet potato, garlic, radish and lettuce were placed in 0.43.0. Beetroot and cabbage were placed in 0.44.0. Cauliflower, pea, fig and grape were placed in 0.45.0. Quince is not in this article; it gained a note from official statistics in 0.46.0.

28. ~~**Coffee by department.** Add coffee to the 2024–2025 area statistics.~~ Done in 0.45.0.
29. **Beans in Bolivia.** Read Freyre et al. (1996, doi:10.1007/BF02861451) to place lima bean, and perhaps ñuña, on the map. The site link.springer.com was blocked in the curation environment.
30. **Crops without a peer-reviewed article.** At version 0.155.0, 4 crops cite none among their notes: pepino dulce, giant granadilla, naranjilla and leek. Thyme cites one that names the genus only. Andean blackberry cites one, but it shows no occurrence in Bolivia.
31. **Articles to reopen.** Read the six articles that the [0.50.0 recheck](#recheck-of-the-oldest-article-citations) could not open. Tejerina et al. (1997) was confirmed in the [second recheck](#second-recheck-of-article-citations).
32. **Andean blackberry.** Decide whether *Rubus glaucus* stays in the dataset, now that no collection from Bolivia is known (see the [0.57.0 curation record](#andean-blackberry-and-nine-articles), decision 1).
33. **Crops without a Bolivian article on the map.** Besides the crops of item 30, these have no peer-reviewed article behind a place on the map: lima bean, ñuña, linseed, camu-camu, cocona, sanky, mountain papaya and Andean blackberry. Wheat, tarwi, kiwicha, cherimoya and Brazil nut were settled in 0.60.0, maca and asaí in 0.61.0, and achachairú in 0.68.0. Some of the others cite a Bolivian article without a place.

## Candidates not added

Foods checked during curation and not added, with the reason. Later curation runs skip them unless the reason no longer applies.

| Candidate | Record checked | Reason |
|---|---|---|
| Cocona (*Solanum sessiliflorum*) | Peruvian tables, C 16 | No source on its occurrence in Bolivia was found (version 0.7.0). |
| Copoazú (*Theobroma grandiflorum*) | – | Neither a composition record nor a Bolivian source was found (version 0.7.0). |
| Caigua (*Cyclanthera pedata*) | Peruvian tables, B 22 | Adding it fails tests that fix the vegetable group to ají amarillo and rocoto and the lowest-energy food to camu-camu (`tests/catalogue.test.mjs`); curation runs may not change tests (0.9.0). |
| Mountain papaya, papaya arequipeña (*Vasconcellea pubescens*) | Peruvian tables, C 132 | At 17 kcal per 100 g it would become the lowest-energy food and fail the test that fixes camu-camu as lowest; its energy also lies 15 % below the recalculation with fibre at 0 kcal/g, outside the range documented for these tables (0.9.0). |
| Zapallo (*Cucurbita maxima*) | Peruvian tables, B 89 (zapallo macre) | A vegetable, so it fails the vegetable-group test; the extracted row also places 20.29 in the niacin column and 0.27 in the vitamin C column, which suggests a column shift (0.9.0). |
| Ashipa (*Pachyrhizus* sp.) | Peruvian tables, U 2 | The name may denote *P. tuberosus* (Amazonian) or *P. ahipa* (Andean); the tables give no species (0.9.0). |
| Sachapapa (*Dioscorea* sp.) | Peruvian tables, U 32 | The name covers more than one yam species, including the Asian *D. alata*; the tables give no species (0.9.0). |
| Taperibá (*Spondias* sp.) | Peruvian tables, C 86 | The row, 'Mango ciruelo o taperibá', joins names of two species (*S. dulcis* and *S. mombin*) (0.9.0). |
| Zapote | Peruvian tables, C 99 | The name may denote *Quararibea cordata* (Amazonian) or *Colicodendron scabridum* (Peruvian coast); the tables give no species (0.9.0). |
| Uvilla (*Pourouma cecropiifolia*) | Peruvian tables, C 98 | The species could not be confirmed from the table name (0.9.0). |
| Quillu uncucha (*Xanthosoma* sp.) | Peruvian tables, U 77 | Species not given; a proxy at best (0.9.0). |
| Pituca or taro (*Colocasia esculenta*) | Peruvian tables, U 28 | An Asian crop, outside the scope (0.9.0). |
| Mamey (*Mammea americana*) | Peruvian tables, C 39 | A Caribbean fruit, outside the scope (0.9.0). |
| Avocado, palta (*Persea americana*) | Peruvian tables, C 55 | Domesticated in Mesoamerica; listing it would need a decision on scope by the maintainer (0.9.0). |
| Yellow potato, papa amarilla | – | Same species as the existing potato record (0.9.0). |
| Achiote (*Bixa orellana*) | Peruvian tables, L 1 (dried) | A condiment seed; no crop group fits (0.9.0). |
| Umarí (*Poraqueiba sericea*) | Peruvian tables, C 30 | No source on its occurrence in Bolivia was found; the range given in a secondary source (Wikipedia, read on 11 December 2026) names Venezuela, Colombia, Peru and Brazil (0.10.0). |
| Macambo (*Theobroma bicolor*) | Peruvian tables, C 38 (pulp) | No source on its occurrence or use in Bolivia was found, as for cocona (0.10.0). |
| Pajuro (*Erythrina edulis*) | Peruvian tables, B 66 | The row does not say which part or state is described (raw or cooked seed, or pod); its protein (2.1 g per 100 g at 64.4 g water) is low for a legume seed (0.10.0). |
| Capulí | Peruvian tables, C 10 | The name may denote *Prunus serotina* subsp. *capuli* or, in Peru, *Physalis peruviana*; the tables give no species (0.10.0). |
| Papaya (*Carica papaya*) | Peruvian tables, C 59 | Domesticated in Mesoamerica; as for avocado, listing it would need a decision on scope by the maintainer (0.10.0). |
| Tumbo costeño (*Passiflora quadrangularis*) | Peruvian tables, C 88 | At 22 kcal per 100 g it would become the lowest-energy food and fail the test that fixes camu-camu as lowest (0.10.0). |
| Sancayo (*Corryocactus brevistylus*) | Peruvian tables, C 140 | At 17 kcal per 100 g it would fail the lowest-energy test (0.10.0). |
| Pitajaya roja | Peruvian tables, C 168 | The name covers several *Selenicereus* (*Hylocereus*) species; the tables give no species (0.10.0). |
| Anona | Peruvian tables, C 6 | The name may denote *Annona squamosa* or *A. reticulata*; the tables give no species (after 0.10.0, 11 December 2026). |
| Airampo | Peruvian tables, C 4 | The name covers more than one cactus species (*Tunilla* or *Opuntia*), and the row does not say which part is described (after 0.10.0). |
| Chambira (*Astrocaryum chambira*) | Peruvian tables, C 11, 'Chambiro' | No source on its occurrence or use in Bolivia was found, as for umarí (after 0.10.0). |
| Kumuvi, nuzive, pan-meo, purunkari, blanquillo, warr'a, yak'u | Peruvian tables, C 32, C 53, C 58, C 82, C 101, C 141, C 142 | Local names whose species could not be assigned from the table name (after 0.10.0). |
| Shiwawaco seed (*Dipteryx* sp.) | Peruvian tables, C 84 | The tables give no species (after 0.10.0). |
| Curao, koshñipa, kuros, cushusho, iguana papa, nopu-zumaca, tallapaqui | Peruvian tables, U 7, U 8, U 9, U 44, U 46, U 48, U 79–U 80 | Local tuber names whose species could not be assigned from the table name (after 0.10.0). |
| Dale dale (*Goeppertia allouia*) | Peruvian tables, U 45 | Not an Andean crop, and no source on its use in Bolivia was found (after 0.10.0). |
| Guaba, poroto de cumbasa, frejol ucayalino, pallar del río Manú, gigante rojo, hemico leguminoso, caza o parka | Peruvian tables, T 45–T 46, T 84, T 76, T 83, T 78–T 81, T 82, T 62 | Species could not be assigned from the table name (after 0.10.0). |
| Hiwicto, kara | Peruvian tables, A 93–A 94, A 95–A 96 | Crop and species could not be assigned from the table name (after 0.10.0). |
| Faba bean, habas (*Vicia faba*) | Peruvian tables, T 47–T 51 | An Old World crop; as for avocado, listing it would need a decision on scope by the maintainer (after 0.10.0). |
| Chia (*Salvia hispanica*) | Peruvian tables, D 24 | Domesticated in Mesoamerica; a decision on scope by the maintainer is needed (after 0.10.0). |
| Cashew nut | Peruvian tables, D 23 | Same species as the existing cashew-apple record (after 0.10.0). |
| Acerola (*Malpighia emarginata*) | – | A Caribbean fruit, outside the scope; its English name would also sort before achachairú and fail the name-order test in `tests/catalogue.test.mjs` (after 0.10.0). |
| Zapallo (*Cucurbita maxima*) | Peruvian tables, B 87–B 89, B 124; USDA SR Legacy 'Squash, winter, hubbard, raw' (not opened) | The species is native (National Research Council, 1989, gives its centre of diversity as northern Argentina, Bolivia, southern Peru and northern Chile; Kates et al., 2021, give South American domestication from subsp. *andreana*), but the Peruvian zapallo rows are unusable (B 89 macre shows the column shift noted in 0.9.0; B 124 criollo reports zero phosphorus and its species is not given; B 88 loche and B 87 italiano are other species) and the USDA record could not be opened in the curation environment, where FoodData Central and the ARS download host were blocked. Reconsider when the primary USDA record can be opened (version 0.13.0). |
| Chiclayo, lacayote (*Cucurbita ficifolia*) | Peruvian tables, B 40, 'Chiclayo, calabaza' | National Research Council (1989, pp. 203–210) describes it as an "import" from Mexico to the Andes; its native status is unresolved (version 0.13.0). |
| Tumbo costeño (*Passiflora quadrangularis*) | Peruvian tables, C 88 | Reconsidered after the test change: its place of domestication is not established (GRIN taxonomy, read through the ILRI genebank mirror on 11 December 2026: "probable origin neotropics"), so it cannot be shown to meet the native rule; the row also reports no fibre or zinc (version 0.13.0). |
| Sancayo (*Corryocactus brevistylus*) | Peruvian tables, C 140 | Reconsidered after the test change: its native range is given as the inter-Andean valleys of southern Peru and northern Chile (Wikipedia, read on 11 December 2026); no source on its occurrence in Bolivia was found (version 0.13.0). |
| Arazá (*Eugenia stipitata*) | – | The Peruvian tables have no arazá row, and FoodData Central could not be reached from the curation environment (version 0.13.0). |
| Peach, durazno (*Prunus persica*) | Peruvian tables, C 7, 'Durazno-Melocotón' | Considered under the 0.14.0 scope decision. The row reports no calcium, phosphorus or zinc, and its values after iron appear shifted: 0.77 falls in the vitamin C column, a value close to that of peach niacin rather than vitamin C, so the minerals and vitamin C cannot be assigned with confidence (version 0.14.0). |
| Zapallo (*Cucurbita maxima*) | USDA SR Legacy 'Squash, winter, hubbard, raw' (not opened) | Still not opened: FoodData Central is a JavaScript application whose API and download hosts were blocked in the curation environment, and only secondary copies of the record were found (version 0.14.0). |
| Mountain papaya (*Vasconcellea pubescens*) | Peruvian tables, C 132 | Added in version 0.16.0; the reasons given in 0.9.0 no longer apply. |
| Zapallo (*Cucurbita maxima*) | USDA SR Legacy 'Squash, winter, hubbard, raw' (not opened) | The FoodData Central API is now reachable, but its shared demonstration key was over its request limit. Retry in a later run (version 0.16.0). |
| Cocona (*Solanum sessiliflorum*) | Peruvian tables, C 16 | A web search points to a herbarium specimen from Pando, Bolivia (New York Botanical Garden, record 335038 or 863969), but the record could not be opened. Reconsider when it can be read (version 0.16.0). |
| Siuca culantro | Peruvian tables, B 78 | Probably *Eryngium foetidum* (*sacha culantro*), but no source confirms the name 'siuca culantro', and none on its use in Bolivia was found (version 0.16.0). Searched again in 0.34.5 with the same result. |
| Watercress | Peruvian tables, B 20 ('Berro') | Angles et al. (2022) list it, as *Rorippa nasturtium-aquaticum*, among the plants eaten by Aymara inhabitants of the northern Altiplano. It is gathered there from water, not grown, and no source shows it grown in the Yungas or valleys, so it does not meet the scope rule for introduced crops. It also carries the liver-fluke risk described for cushuro (version 0.34.6). |
| Muña | Peruvian tables, B 59 (dried) | The name covers several *Minthostachys* species; the tables give no species (version 0.16.0). A Bolivian source now exists (named as a mountain product of Cercado, Cochabamba, in the 2023 article on SPG training), but it does not name the species either (version 0.34.5). |
| Mastuerzo leaves | Peruvian tables, B 57 | The name may denote *Tropaeolum majus* or a *Lepidium* species; the tables give no species (version 0.16.0). |
| Ají charapita | Peruvian tables, B 90 | Assigned to *Capsicum chinense* or *C. frutescens* by different authors *[curator knowledge]*; no source on its use in Bolivia was found (version 0.16.0). |
| Wheat, trigo | Peruvian tables, A 73 | The name may denote bread wheat (*Triticum aestivum*) or durum wheat (*T. durum*); the tables give no species (version 0.18.0). |
| Banana, plátano de seda | Peruvian tables, C 71 | Search results conflict on whether *seda* is an AAA (*Musa acuminata*) or an AAB clone, and none could be opened, so the species cannot be assigned (version 0.18.0). |
| Grapefruit, toronja | Peruvian tables, C 87 | The name may denote *Citrus* × *paradisi* or *C. maxima* *[curator knowledge]*; the tables give no species (version 0.18.0). |
| Beetroot, betarraga | Peruvian tables, U 31 | The row prints 51.78 mg vitamin C, which appears too high for beetroot *[curator knowledge]*; confirm before entry (version 0.18.0). |
| Zapallo (*Cucurbita maxima*) | USDA SR Legacy, FDC ID 168475 | Added in version 0.19.0; the record could be read. |
| Pitanga (*Eugenia uniflora*) | USDA SR Legacy, FDC ID 169129 | No source on its occurrence or use in Bolivia was found, as for umarí; one abstract (DOI 10.35537/10915/20800) names Brazil, Paraguay and north-western Argentina. The record also reports no fibre or zinc (version 0.19.0). |
| Sanky, fig-leaf gourd, giant granadilla | Peruvian tables, C 140, B 40, C 88 | Added in version 0.20.0; the earlier reasons no longer apply. |
| Turnip, nabo (*Brassica rapa*) | FDC ID 170465; Peruvian tables, B 60 | The only Bolivian source read (Fundación AGRECOL Andes, *Sistemas agroforestales*, 2019, p. 5) recommends *nabo* for the valleys of Vinto without naming the species, and the name is also used for white radish *[curator knowledge]* (version 0.30.0). |
| Annatto, achiote; cocona | Peruvian tables, L 1, C 16 | Added in version 0.21.0; the earlier reasons no longer apply. |
| Copoazú (*Theobroma grandiflorum*) | – | A Bolivian source now exists (eaten by the Chácobo; Paniagua-Zambrana, Bussmann et al., 2017), but still no composition record: the Peruvian tables have no copoazú row (version 0.21.0). |
| Pitanga (*Eugenia uniflora*) | USDA SR Legacy, FDC ID 169129 | A web search excerpt of the GRIN taxonomy gives La Paz, Santa Cruz and Tarija as part of its native range, but the page could not be opened. Reconsider when `npgsweb.ars-grin.gov` or `genebank.ilri.org` is reachable (version 0.21.0). |
| Macambo (*Theobroma bicolor*) | Peruvian tables, C 38 (pulp) | A web search excerpt of a 2026 article (DOI 10.3390/fermentation12010041) names Bolivia; its abstract does not, and the full text could not be opened (version 0.21.0). |
| Anise, anís | Peruvian tables, L 16 | The row is marked as imputed from the INCAP tables (2012), so it is not a primary record (version 0.21.0). Added from USDA in version 0.28.0. |
| Chard, acelga (*Beta vulgaris*) | Peruvian tables, B 1 | The row prints 14.40 mg iron for the leaves against 0.50 mg for the stalks (B 2), which appears too high *[curator knowledge]*; confirm before entry (version 0.21.0). |
| Red bell pepper, pimiento rojo (*Capsicum annuum*) | Peruvian tables, B 69 | The row prints 200 µg vitamin A (RE) but 450 µg β-carotene, which gives only 75 µg at the 6:1 ratio that other rows follow; confirm before entry (version 0.22.0). The USDA record for green pepper was added in version 0.28.0. |
| Fennel, hierbabuena; oregano until version 0.33.0 | Peruvian tables, B 110, B 47, B 62 | Several components are not reported, and hierbabuena prints 0.0 g fibre and a common name that covers more than one *Mentha* species; more complete rows were preferred (version 0.22.0). Peppermint was added from USDA in version 0.29.0. Oregano (FDC ID 171328) was held back in version 0.29.0 because the sources read showed it bought or used, not grown; it was added in version 0.33.0 on a further passage. The USDA fennel record describes the bulb, whereas Huacareta uses the leaves (version 0.29.0). |
| Janchoy, jetka, manchay, pirca, chijchipa, chullcos, llampun cjana, atago | Peruvian tables, B 49, B 50, B 56, B 70, B 103, B 104, B 113, B 126 | Local names whose species could not be assigned from the table name; some may be native greens (version 0.22.0). |
| Coconut, coco (*Cocos nucifera*) | Peruvian tables, C 14 | Complete enough, but the only Bolivian source found is on the Chácobo of the lowlands; two searches found no evidence for the Yungas or valleys (version 0.23.0). Added in version 0.31.0. |
| Plantain, plátano bellaco (*Musa* AAB) | Peruvian tables, C 135 | The cultivar can now be assigned (AAB; Robles-Cueva et al., 2025, abstract, doi:10.57188/manglar.2025.042), but the row prints 0.00 mg vitamin C, whereas green plantain (C 78) prints 10.40 mg. The USDA record is the alternative; its API was rate-limited in this run (version 0.23.0). |
| Lentil, coriander, melon, pomegranate | Peruvian tables, T 52, B 39, C 45, C 19 | Complete rows, but no source that could be opened shows them as crops of the Bolivian Yungas or valleys (version 0.23.0). Melon was added in version 0.28.0, pomegranate in version 0.31.0. |
| Spinach, espinaca (*Spinacia oleracea*) | Peruvian tables, B 44, B 45 | The one Bolivian source found is on a site that could not be reached; two rows (*blanca* and *negra*) also need a choice (version 0.23.0). |
| Banana (*Musa acuminata*) | USDA SR Legacy, NDB 09040, 'Bananas, raw' | Reconsidered: USDA names the species, and Tejerina et al. (1997, abstract, doi:10.1094/PDIS.1997.81.11.1332C) report Cavendish bananas across the Chapare, Bolivia. Added in version 0.24.0. |
| Plantain (*Musa* × *paradisiaca*) | USDA SR Legacy, NDB 09542 (green, raw) or 09277 (yellow, raw) | Reconsidered: USDA names the species, and the same abstract reports French and Horn plantain in the Chapare. Added in version 0.24.0. |
| Lemon (*Citrus limon*) | USDA SR Legacy, NDB 09150, 'Lemons, raw, without peel' | USDA names the species, unlike the Peruvian row (C 34). Quiroga et al. (2012) record the fruit as eaten, for medicinal purposes, in Huacareta, Chuquisaca. Added in version 0.24.0. |
| Peach, durazno (*Prunus persica*) | USDA SR Legacy, NDB 09236, 'Peaches, yellow, raw' | Reconsidered: avoids the shifted Peruvian row (C 7). Quiroga et al. (2012) list the leaves as medicinal in Huacareta. Added in version 0.24.0. |
| Wheat (*Triticum aestivum*) | USDA SR Legacy, NDB 20071 to 20075 | Reconsidered: USDA names the species, and Cocarico et al. (2026) name it among the European introductions to Aymara farming in Bolivia. A wheat class must be chosen. Added in version 0.24.0. |
| Swiss chard (*Beta vulgaris*) | USDA SR Legacy, NDB 11147, 'Chard, swiss, raw' | Reconsidered as a reserve: avoids the doubtful iron value of the Peruvian row (B 1); Cocarico et al. (2026) name it with wheat. Added in version 0.27.0. |
| Grapefruit; beetroot | USDA SR Legacy, FDC ID 174673 and 169145 | Added in version 0.25.0; the USDA records avoid the doubts about the Peruvian rows (C 87, U 31). |
| Chia (*Salvia hispanica*) | USDA SR Legacy, FDC ID 170554, 'Seeds, chia seeds, dried' | Record read and Bolivian source found (Piepenstock and Céspedes S., 2018, p. 40), but as an oilseed it fails the test that fixes that group to Brazil nut, cacao and sacha inchi; curation runs may not change tests (version 0.25.0). Added in version 0.26.0 after the maintainer approved a change to the test. |
| Sesame (*Sesamum indicum*) | USDA SR Legacy, FDC ID 170150, 'Seeds, sesame seeds, whole, dried' | As for chia: Bolivian source found (same page), blocked by the oilseed test (version 0.25.0). Added in version 0.26.0. |
| Eggplant, spinach, lentil | USDA SR Legacy, FDC ID 169228, 168462, 172420 (not opened) | None of the four AGRECOL documents read names them, and a web search restricted to that site found no page for them (version 0.25.0). Spinach was added in version 0.27.0. |
| Pitanga (*Eugenia uniflora*); macambo (*Theobroma bicolor*) | USDA SR Legacy, FDC ID 169129; Peruvian tables, C 38 | Searched again; still no source on use in Bolivia that could be opened (version 0.25.0). |
| Eggplant, lentil, coriander | USDA SR Legacy, FDC ID 169228, 172420, 169997 | Records read twice and complete, but the AGRECOL site shows them only in recipes, school meals or a gardening workshop, not as crops grown in Bolivia (version 0.27.0). |
| Quilquiña (*Porophyllum* sp.) | – | Native herb sold by producers in Cochabamba (Fundación AGRECOL Andes, 2019b), but no composition record: a search of USDA SR Legacy for the genus returned nothing, and the Peruvian tables have no such row (version 0.27.0). |
| Raspberry (*Rubus* sp.) | USDA SR Legacy, FDC ID 167755 | Grown in Cochabamba agroforestry plots, but USDA names only 'Rubus spp.' (version 0.28.0). |
| Plum, ciruelo (*Prunus* sp.) | USDA SR Legacy, FDC ID 169949 | Sold by producers from Comarapa, but USDA names only 'Prunus spp.' (version 0.28.0). |
| Green beans, vaina (*Phaseolus vulgaris*) | – | Widely sold by producers of the Cochabamba valleys, but the same species as the existing common-bean record. Swiss chard was entered beside beetroot, so the maintainer may wish to decide a general rule for different parts of one species (version 0.28.0). |
| Spring onion, cebollín (*Allium* sp.) | USDA SR Legacy, FDC ID 170005 | USDA names two species, 'Allium cepa or Allium fistulosum' (version 0.32.0). |
| Courgette, zapallito (*Cucurbita* sp.) | USDA SR Legacy, FDC ID 169291 | The Cochabamba fair articles do not name the species (version 0.32.0). A 2023 article names *zucchini*, which can be assigned to *C. pepo*; added in version 0.34.0. |
| Endive, escarola (*Cichorium endivia*) | Peruvian tables, B 42; USDA SR Legacy, NDB 11213 (neither read in full) | Named by a producer in Quillacollo, but another AGRECOL article (2019b) uses *escarola* for a variety of lettuce, so the species is unclear (version 0.34.0). |
| Acelga china, espinaca china | – | Harvested or sold by producers in Cochabamba, but the names may denote several leafy *Brassica* or other species (version 0.34.0). |
| Artichoke, asparagus, rye | USDA SR Legacy, FDC ID 169205, 168389, 168884 (not opened) | Site searches found nothing for any of the three (versions 0.32.0 and 0.33.0). |
| Aubergine (eggplant), lentil, coriander | USDA SR Legacy, FDC ID 169228 and 172420; Peruvian tables, B 39 | Added in version 0.39.0; the 2013 agricultural census shows all three grown in Bolivia. |
| Jackfruit (*Artocarpus heterophyllus*) | USDA SR Legacy, FDC ID 174687, 'Jackfruit, raw' | The record is usable. The only non-lowland source found names it in a general description of agroforestry (see the 0.40.0 curation record). |
| Turnip, spearmint, loquat, cumin, rosemary | USDA SR Legacy | Added in version 0.41.0; the earlier reasons no longer apply. |
| Artichoke (*Cynara scolymus*) | USDA SR Legacy, FDC ID 169205 (not read in full) | Now shown in one community of Chuquisaca (Churqui Fuentes et al., 2014, p. 187); held for a later run (version 0.41.0). Added in version 0.42.0. |
| Welsh onion, cebolleta (*Allium fistulosum*) | USDA SR Legacy, FDC ID 170007 | Grown in three communities of Chuquisaca, but the record has no analytical data points for any value (version 0.42.0). |
| Kumquat, quinoto (*Fortunella* sp.) | USDA SR Legacy, FDC ID 168154 | Grown in two communities of Chuquisaca, but USDA names only 'Fortunella spp.' (version 0.42.0). |
| Asparagus, rye, purslane, black pepper, walnut | USDA SR Legacy, FDC ID 168389, 168884, 169274, 170931, 170187 | Records read, but no source read shows them grown in the Yungas or valleys (version 0.43.0). |
| Pigeon pea (*Cajanus cajan*) | USDA SR Legacy, FDC ID 172436; Peruvian tables, T 29 (neither read in full) | Planted in Yungas coca plots to improve the soil; no source shows it as a food there (version 0.44.0). |
| Pigeon pea (*Cajanus cajan*) | USDA SR Legacy, FDC ID 172436 | Added in version 0.64.0; the earlier reason no longer applies. |
| White mulberry (*Morus alba*); sorghum (*Sorghum bicolor*); lemongrass (*Cymbopogon citratus*) | USDA SR Legacy, NDB 09190, 20067 and 11972 | Grown in Bolivia (Hurtado Ulloa and Moraes R., 2010), but the USDA records name *Morus nigra*, 'Sorghum spp.' and *Collinsonia canadensis* (version 0.64.0). |
| Rye (*Secale cereale*) | USDA SR Legacy, FDC ID 168884 | Rejected in 0.32.0 and 0.43.0; added in version 0.45.0 from official statistics. |
| Sour cherry, guinda (*Prunus* sp.) | USDA SR Legacy, FDC ID 173954 (*Prunus cerasus*) | In the official statistics, but no source gives the species of the Bolivian *guinda* (version 0.45.0). |
| Olive (*Olea europaea*) | Peruvian tables, C 2, C 3 and C 143; USDA SR Legacy, NDB 09193–09195 | Planted in agroforestry plots in Cochabamba (Stadler-Kaulich and Mamani, 2009; Coppens, 2014), but neither article shows a harvest, and the USDA records are for canned or pickled olives. The sodium in C 143 (1,901 mg) also points to cured fruit (version 0.154.0). |

## References

- ABI (2017) 'Mandarina y la naranja, los principales cítricos que produce Bolivia', *Los Tiempos*, 28 July. Available at: <https://www.lostiempos.com/node/384966>
- Akter, M.S., Oh, S., Eun, J.-B. and Ahmed, M. (2011) 'Nutritional compositions and health promoting phytochemicals of camu-camu (Myrciaria dubia) fruit: a review', *Food Research International*, 44(7), pp. 1728–1732. doi:10.1016/j.foodres.2011.03.045
- Aguilar, L.C., Piepenstock, A. and Burgoa, W. (2009) 'Especies nativas kewiña (Polylepis sp.) y kiswara (Buddleja sp.) en barreras vivas: una alternativa para reducir la degradación de suelos y mejorar las condiciones de vida en la zona altoandina de Bolivia', *Acta Nova*, 4(2–3), pp. 425–438. Available at: https://www.scielo.org.bo/scielo.php?script=sci_arttext&pid=S1683-07892009000100021 (Accessed: 26 December 2026).
- Albihn, P.B.E. and Savage, G.P. (2001) 'The effect of cooking on the location and concentration of oxalate in three cultivars of New Zealand-grown oca (Oxalis tuberosa Mol)', *Journal of the Science of Food and Agriculture*, 81(10), pp. 1027–1033. doi:10.1002/jsfa.890
- Alem, M. (2022) *Construir un futuro compartido para todas las formas de vida*. Fundación AGRECOL Andes. Available at: <https://www.agrecolandes.org/construir-un-futuro-compartido-para-todas-las-formas-de-vida/>
- Alem, M., Naranjo, H., Piepenstock, A., Castellón, R. and Cárdenas, A. (2018) *Productores y consumidores ecológicos: dos caminos por encontrarse*. Fundación AGRECOL Andes, reproduced from the magazine LEISA. Available at: <https://www.agrecolandes.org/productores-y-consumidores-ecologicos-dos-caminos-por-encontrarse/>
- Amare, E., Grigoletto, L., Corich, V., Giacomini, A. and Lante, A. (2021) 'Fatty acid profile, lipid quality and squalene content of teff (Eragrostis teff (Zucc.) Trotter) and amaranth (Amaranthus caudatus L.) varieties from Ethiopia', *Applied Sciences*, 11(8), 3590. doi:10.3390/app11083590
- Angles, R., Buchon, P., Valero, M.A., Bargues, M.D. and Mas-Coma, S. (2022) 'One Health Action against Human Fascioliasis in the Bolivian Altiplano: Food, Water, Housing, Behavioural Traditions, Social Aspects, and Livestock Management Linked to Disease Transmission and Infection Sources', *International Journal of Environmental Research and Public Health*, 19(3), article 1120. doi:10.3390/ijerph19031120.
- Añibarro-Ortega, M. et al. (2025) 'Nutrients, phytochemicals, and in vitro biological activities of goldenberry (Physalis peruviana L.) fruit and calyx', *Plants*, 14(3), 327. doi:10.3390/plants14030327
- Arellano-Acuña, E., Rojas-Zavaleta, I. and Paucar-Menacho, L.M. (2016) 'Camu-camu (Myrciaria dubia): fruta tropical de excelentes propiedades funcionales que ayudan a mejorar la calidad de vida', *Scientia Agropecuaria*, 7(4), pp. 433–443. doi:10.17268/sci.agropecu.2016.04.08
- Avila, T., Blair, M.W., Reyes, X. and Bertin, P. (2012) 'Genetic diversity of bean (Phaseolus) landraces and wild relatives from the primary centre of origin of the Southern Andes', *Plant Genetic Resources*, 10(1), pp. 83–92. doi:10.1017/S1479262112000020
- Becerra Cardona, C.A. (2021) 'Transformaciones urbano-rurales: Hampaturi y Retamani', *Temas Sociales*, 49, pp. 194–215. doi:10.53287/hepf3778en19j.
- Beck, S.G., Fuentes, A.F., López, C.L., Cuba-Orozco, E. and Gallegos, S.C. (2024) 'Los bosques montanos húmedos de la serranía de Apa-Apa (Sud Yungas, La Paz, Bolivia): un centro de diversidad de plantas y fuente esencial de agua', *Ecología en Bolivia*, 59(2), pp. 85–151. Available at: https://www.scielo.org.bo/scielo.php?script=sci_arttext&pid=S1605-25282024000200085 (Accessed: 25 December 2026).
- Benquique Claure, C.M. (2018) 'Las plantas de la amazonia, una puerta a la gestión empresarial', *Investigación & Negocios*, 11(18), pp. 123–129. Available at: <https://www.scielo.org.bo/scielo.php?script=sci_arttext&pid=S2521-27372018000200012>
- Blair, M.W., Dávila, A.M., Reyes, X. and Ávila, T. (2012) 'Genetic diversity of Bolivian accessions of Phaseolus species evaluated with fluorescent microsatellite markers', *Crop Science*, 52(6), pp. 2619–2627. doi:10.2135/cropsci2012.01.0034
- Blanco Villacorta, M.W. (2019) 'Determinación del efecto del humus de lombriz en el cultivo de rúcula (Eruca sativa Mill.) en la Estación Experimental Patacamaya', *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*, 6(2), pp. 60–65. Available at: <https://riiarn.umsa.bo/index.php/RIIARn/article/view/128>
- Blanco Villacorta, M.W. and Ticona Nina, E.C. (2024) 'Producción agroecológica de cuatro especies de hortalizas de fruto en la Estación Experimental Patacamaya', *Revista Apthapi*, 10(1), pp. 2661–2674. doi:10.53287/yrdc5620jq80o.
- Campos, D., Aguilar-Galvez, A., García-Ríos, D., Chirinos, R., Limaymanta, E. and Pedreschi, R. (2019) 'Postharvest storage and cooking techniques affect the stability of glucosinolates and myrosinase activity of Andean mashua tubers (Tropaeolum tuberosum)', *International Journal of Food Science & Technology*, 54(7), pp. 2387–2395. doi:10.1111/ijfs.14150
- Carvajal-Larenas, F.E., Linnemann, A.R., Nout, M.J.R., Koziol, M. and van Boekel, M.A.J.S. (2016) 'Lupinus mutabilis: composition, uses, toxicology, and debittering', *Critical Reviews in Food Science and Nutrition*, 56(9), pp. 1454–1487. doi:10.1080/10408398.2013.772089
- Castañeta, G., Castañeta, R. and Peñarrieta, J.M. (2022) 'Cambios fisicoquímicos por exposición a la radiación solar en tubérculos de Oxalis tuberosa, “oca” cultivados en Bolivia', *Revista Boliviana de Química*, 39(2), pp. 18–29. doi:10.34098/2078-3949.39.2.3
- Chipana Machaca, G. and Calle M., B.H. (2017) 'Comportamiento agronómico de ocho variedades de soya (Glycine max) en relación a tres densidades de siembra, en Alto Beni-La Paz', *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*, 4(2), pp. 37–47. Available at: https://www.scielo.org.bo/scielo.php?script=sci_arttext&pid=S2409-16182017000200006 (Accessed: 26 December 2026).
- Chipana Mendoza, G.J., Trigo Riveros, R.J., Bosque Sánchez, H., Jacobsen, S.-E., Mercado Ramos, G., Rodríguez Calle, J.P., Callisaya Estrada, I., Contreras Fernández, E. and Condori Mamani, J. (2014) 'El tarwi (Lupinus mutabilis) y su importancia social y económica en las familias del Altiplano Norte de Bolivia', *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*, 1(1), pp. 49–57. Available at: https://riiarn.umsa.bo/index.php/RIIARn/article/view/33 (Accessed: 26 December 2026).
- Choque Choque, Y. and Arragan Tancara, F.B. (2022) 'Programación de riego deficitario controlado y volumen de agua consumido por tres ecotipos de papalisa (Ullucus tuberosus Caldas.)', *Revista Apthapi*, 8(2), pp. 2381–2392. doi:10.53287/aevy8046fp84j
- Choque Colque, V. (2026) 'Factores edafoclimáticos y fitoquímicos del maíz morado (Zea mays L.): revisión de su potencial productivo en Santa Cruz, Bolivia', *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*, 13(1), pp. 116–132. doi:10.53287/vrfy2674xo35e.
- Chumacero de Schawe, C., Durka, W., Tscharntke, T., Hensen, I. and Kessler, M. (2013) 'Gene flow and genetic diversity in cultivated and wild cacao (Theobroma cacao) in Bolivia', *American Journal of Botany*, 100(11), pp. 2271–2279. doi:10.3732/ajb.1300025
- Chuntakaruk, H., Kongtawelert, P. and Pothacharoen, P. (2021) 'Chondroprotective effects of purple corn anthocyanins on advanced glycation end products induction through suppression of NF-κB and MAPK signaling', *Scientific Reports*, 11(1), 1895. doi:10.1038/s41598-021-81384-4
- Churqui Fuentes, M., Lozano Ajata, R., Serrano, M. and Céspedes Llave, A.A. (2014) 'Evaluación de la agrobiodiversidad en los agroecosistemas del PN-ANMI Serranía del Iñao (Bolivia, Chuquisaca)', *Acta Nova*, 6(3), pp. 165–193. Available at: https://www.scielo.org.bo/scielo.php?script=sci_arttext&pid=S1683-07892014000100002 (Accessed: 25 December 2026).
- Cocarico, S., Rivera, D., Beck, S., Rivera-Obón, D.J. and Obón, C. (2026) 'From tradition to nutrition: wild and cultivated Aymara food plants as sustainable resources in the Andean neotropics of Bolivia', *Frontiers in Nutrition*, 13, 1826362. doi:10.3389/fnut.2026.1826362.
- Conde-Blanco, E.A., Loza-Murguia, M.G., Asturizaga-Aruquipa, L.B., Ugarte-Anaya, D. and Jiménez-Espinoza, R. (2018) 'Modelo de fluctuación poblacional de moscas de la fruta Ceratitis capitata (Wiedemann 1824) y Anastrepha spp (Díptera: Tephritidae) en dos rutas en el municipio de Caranavi, Bolivia', *Journal of the Selva Andina Research Society*, 9(1), pp. 3–24. Available at: https://www.scielo.org.bo/scielo.php?script=sci_arttext&pid=S2072-92942018000100002 (Accessed: 26 December 2026).
- Condori, B., Devaux, A., Mamani, P., Vallejos, J. and Blajos, J. (2016) 'Efecto residual de la fertilización del cultivo de papa sobre el cultivo de haba (Vicia faba L) en el sistema de rotación', *Revista Latinoamericana de la Papa*, 9(1), pp. 171–187. doi:10.37066/ralap.v9i1.88
- Cortés-Avendaño, P., Tarvainen, M., Suomela, J.-P., Glorio-Paulet, P., Yang, B. and Repo-Carrasco-Valencia, R. (2020) 'Profile and content of residual alkaloids in ten ecotypes of Lupinus mutabilis Sweet after aqueous debittering process', *Plant Foods for Human Nutrition*, 75(2), pp. 184–191. doi:10.1007/s11130-020-00799-y
- Dini, A., Migliuolo, G., Rastrelli, L., Saturnino, P. and Schettino, O. (1994) 'Chemical composition of Lepidium meyenii', *Food Chemistry*, 49(4), pp. 347–349. doi:10.1016/0308-8146(94)90003-5
- El Hazzam, K., Hafsa, J., Sobeh, M., Mhada, M., Taourirte, M., El Kacimi, K. and Yasri, A. (2020) 'An insight into saponins from quinoa (Chenopodium quinoa Willd): a review', *Molecules*, 25(5), 1059. doi:10.3390/molecules25051059
- El-Mostafa, K., El Kharrassi, Y., Badreddine, A., Andreoletti, P., Vamecq, J., El Kebbaj, M., Latruffe, N., Lizard, G., Nasser, B. and Cherkaoui-Malki, M. (2014) 'Nopal cactus (Opuntia ficus-indica) as a source of bioactive compounds for nutrition, health and disease', *Molecules*, 19(9), pp. 14879–14901. doi:10.3390/molecules190914879
- Espejo Quispe, F. and Pozo Velázquez, E. (2023) 'Identificación de malezas asociadas al cultivo de la sábila (Aloe vera barbadensis M.), en el departamento de La Paz, Bolivia', *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*, 10(2), pp. 7–14. doi:10.53287/akmo9760po36m.
- Espinel Ortiz, D.A., Romoleroux, K., Böhnert, T. and Weigend, M. (2024) 'Annotated checklist of Rubus L. (Rosaceae) from South America', *PhytoKeys*, 247, pp. 75–110. doi:10.3897/phytokeys.247.127527.
- FAO/INFOODS (2012b) *FAO/INFOODS guidelines for food matching – Version 1.2*. Rome: FAO.
- Fundación AGRECOL Andes (2019a) *Entrega de equipamiento para visibilización de productos frescos sin agroquímicos*. Available at: <https://www.agrecolandes.org/entrega-de-equipamiento-para-visibilizacion-de-productos-frescos-sin-agroquimicos/>
- Fundación AGRECOL Andes (2019b) *Se establecerán puntos de venta de producción ecológica en la zona Sur de Cochabamba*. Available at: <https://www.agrecolandes.org/se-estableceran-puntos-de-venta-de-produccion-ecologica-en-la-zona-sur-de-cochabamba/>
- Fundación AGRECOL Andes (2020a) *Fortalecimiento de capacidades productivas y de comercialización en familias de agricultores ecológicos del SPG Cercado*. Available at: <https://www.agrecolandes.org/fortalecimiento-de-capacidades-productivas-y-de-comercializacion-en-familias-de-agricultores-ecologicos-del-spg-cercado/>
- Fundación AGRECOL Andes (2020b) *Helada afecta a la agricultura familiar periurbana en Cochabamba*. Available at: <https://www.agrecolandes.org/helada-afecta-a-la-agricultura-familiar-periurbana-en-cochabamba/>
- Fundación AGRECOL Andes (2022a) *“Pequeña gran feria”: impulsando a agricultores acreditados con SPG y a pequeños emprendedores*. Available at: <https://www.agrecolandes.org/pequena-gran-feria-impulsando-a-agricultores-acreditados-con-spg-y-a-pequenos-emprendedores/>
- Fundación AGRECOL Andes (2022b) *Consumidores de BOLSALUDABLE visitan museo del maíz y degustan productos*. Available at: <https://www.agrecolandes.org/consumidores-de-bolsaludable-visitan-museo-del-maiz-y-degustan-productos/>
- Fundación AGRECOL Andes (2022c) *Revalorizar las semillas nativas para que sean parte de nuestro consumo diario*. Available at: <https://www.agrecolandes.org/revalorizar-las-semillas-nativas-para-que-sean-parte-de-nuestro-consumo-diario/>
- Fundación AGRECOL Andes (2022d) *Se realizó con éxito 5ta. Feria de la Agricultura Urbana y Periurbana en Cochabamba*. Available at: <https://www.agrecolandes.org/se-realizo-con-exito-5ta-feria-de-la-agricultura-urbana-y-periurbana-en-cochabamba/>
- Fundación AGRECOL Andes (2023a) *Consumidores de productos agroecológicos tienen dos ferias más a su alcance*. Available at: <https://www.agrecolandes.org/consumidores-de-productos-agroecologicos-tienen-dos-ferias-mas-a-su-alcance/>
- Fundación AGRECOL Andes (2023b) *Feria Sabatina de BOLSALUDABLE: Una opción semanal saludable y educativa*. Available at: <https://www.agrecolandes.org/feria-sabatina-de-bolsaludable-una-opcion-semanal-saludable-y-educativa/>
- Fundación AGRECOL Andes (2024) *Consumidores de BOLSALUDABLE participan en el décimo día de campo en Ucuchi, apoyando la producción ecológica de frutillas y promoviendo una alimentación saludable*. Available at: <https://www.agrecolandes.org/consumidores-de-bolsaludable-participan-en-el-decimo-dia-de-campo-en-ucuchi-apoyando-la-produccion-ecologica-de-frutillas-y-promoviendo-una-alimentacion-saludable/>
- Fundación AGRECOL Andes (2025a) *Día de campo organizado con los vecinos de la OTB Villa Montenegro*. Available at: <https://www.agrecolandes.org/dia-de-campo-organizado-con-los-vecinos-de-la-otb-villa-montenegro/>
- Fundación AGRECOL Andes (2025b) *Organizaciones económicas ecológicas de Seibas y Quinori brillan en la Feria de San Juan Bautista del municipio de Pasorapa*. Available at: <https://www.agrecolandes.org/organizaciones-economicas-ecologicas-de-seibas-y-quinori-brillan-en-la-feria-de-san-juan-bautista-del-municipio-de-pasorapa/>
- Fundación AGRECOL Andes (2026a) *Cochabamba vibró con la Feria Elemental*. Available at: <https://www.agrecolandes.org/cochabamba-vibro-con-la-feria-elemental/>
- Fundación AGRECOL Andes (2026b) *Feria Estacional promueve el consumo de temporada y la solidaridad entre productores y consumidores*. Available at: <https://www.agrecolandes.org/feria-estacional-promueve-el-consumo-de-temporada-y-la-solidaridad-entre-productores-y-consumidores/>
- GreenMarked (2022) *Agroecología y arboricultura social para hacer frente a la crisis climática*. Fundación AGRECOL Andes. Available at: <https://www.agrecolandes.org/agroecologia-y-arboricultura-social-para-hacer-frente-a-la-crisis-climatica/>
- Gutierrez Durán, M.P., Mamani Mayta, D.D. and Gonzales Dávalos, E. (2019) 'Evaluación de los extractos de Amaranthus caudatus (Amaranto), Lupinus mutabilis (Tarwi) y Linum usitatissimum (Linaza), sobre la hiperglicemia inducida por aloxano en ratones', *Revista CON-CIENCIA*, 7(2), pp. 21–28. Available at: <https://www.scielo.org.bo/scielo.php?script=sci_arttext&pid=S2310-02652019000200003>
- Gutiérrez, L.F., Rosada, L.M. and Jiménez, Á. (2011) 'Chemical composition of sacha inchi (Plukenetia volubilis L.) seeds and characteristics of their lipid fraction', *Grasas y Aceites*, 62(1), pp. 76–83. doi:10.3989/gya044510
- Hancock, J.F., Finn, C.E., Luby, J.J., Dale, A., Callow, P.W. and Serçe, S. (2010) 'Reconstruction of the strawberry, Fragaria ×ananassa, using genotypes of F. virginiana and F. chiloensis', *HortScience*, 45(7), pp. 1006–1013. doi:10.21273/HORTSCI.45.7.1006.
- He, H.-P., Cai, Y., Sun, M. and Corke, H. (2002) 'Extraction and purification of squalene from Amaranthus grain', *Journal of Agricultural and Food Chemistry*, 50(2), pp. 368–372. doi:10.1021/jf010918p
- Hilaquita Ticona, R. (2017) 'Evaluación de dos variedades de col rizada (Brassica oleracea var. sabellica) bajo niveles de abonamiento foliar orgánico aeróbico', *Revista Apthapi*, 3(3), pp. 667–678. Available at: <https://apthapi.umsa.bo/index.php/ATP/article/view/183>
- Huaycho, H., Aruquipa, R., Mercado, G., Trigo, R., Bosque, H. and Condori, J. (2016) 'Conocimientos tradicionales en yacón o aricoma (Smallanthus sonchifolius) en comunidades de Mocomoco, Coroico e Irupana de La Paz', *RIIARn*, 3(2), pp. 152–165. Available at: https://www.scielo.org.bo/pdf/riiarn/v3n2/v3n2_a05.pdf (Accessed: 25 December 2026).
- Hurtado Ulloa, R. and Moraes R., M. (2010) 'Comparación del uso de plantas por dos comunidades campesinas del bosque tucumano-boliviano de Vallegrande (Santa Cruz, Bolivia)', *Ecología en Bolivia*, 45(1), pp. 20–54. Available at: https://www.scielo.org.bo/scielo.php?script=sci_arttext&pid=S1605-25282010000100003 (Accessed: 26 December 2026).
- Ikeda, M., Melo, A.M. de, Costa, B.P., Pazzini, I.A.E. and Ribani, R.H. (2022) 'Bibliometric review of achachairu (Garcinia humilis): a promising agent for health and future food applications', *Brazilian Journal of Food Technology*, 25, article e2022060. doi:10.1590/1981-6723.06022
- Instituto Colombiano de Bienestar Familiar and Universidad Nacional de Colombia (2015) *Tabla de composición de alimentos colombianos (TCAC)*. 2nd edn. Bogotá: Instituto Colombiano de Bienestar Familiar. Available at: https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/INEC/IETS/tabla-de-composicion-alimentos-colombianos-2015.pdf (Accessed: 30 December 2026).
- Jiménez, M.E. and Sammán, N. (2014) 'Caracterización química y cuantificación de fructooligosacáridos, compuestos fenólicos y actividad antirradical de tubérculos y raíces andinos cultivados en el noroeste de Argentina', *Archivos Latinoamericanos de Nutrición*, 64(2), pp. 131–138. Available at: https://biblat.unam.mx/hevila/Archivoslatinoamericanosdenutricion/2014/Vol64/no2/8.pdf (Accessed: 30 December 2026).
- Lister, C.E., Morrison, S.C., Kerkhofs, N.S. and Wright, K.M. (2005) *The nutritional composition and health benefits of New Zealand tamarillos*. Crop & Food Research Confidential Report No. 1281. Christchurch: New Zealand Institute for Crop & Food Research. Available at: https://www.tamarillo.com/_files/ugd/9dd923_24bdb621cab74cd38ccdc086fa70fb5e.pdf (Accessed: 30 December 2026).
- Instituto Nacional de Estadística (2015) *Censo Agropecuario 2013: Bolivia*. La Paz: Instituto Nacional de Estadística. Available at: <https://cedla.org/wp-content/uploads/2016/06/cna_BOLIVIA_final.pdf>
- Instituto Nacional de Estadística (2025) *Bolivia: superficie cultivada, por año agrícola, según cultivo, 1984–2025*. La Paz: Instituto Nacional de Estadística. Available at: <https://www.ine.gob.bo/index.php/estadisticas-economicas/agropecuaria/agricultura-cuadros-estadisticos/>
- Jacobi, J., Lohse, L. and Milz, J. (2018) 'El cultivo de la hoja de coca en sistemas agroforestales dinámicos en los Yungas de La Paz', *Acta Nova*, 8(4), pp. 604–630. Available at: https://www.scielo.org.bo/scielo.php?script=sci_arttext&pid=S1683-07892018000200008 (Accessed: 25 December 2026).
- Jamali, S. and Nasimi, Z. (2014) 'First report of black-foot disease, caused by Cylindrocarpon destructans, on ornamental marigold (Tagetes minuta) in Iran', *Journal of Plant Protection Research*, 54(2), pp. 139–143. doi:10.2478/jppr-2014-0022
- Kates, H.R., López Anido, F., Sánchez-de la Vega, G., Eguiarte, L.E., Soltis, P.S. and Soltis, D.E. (2021) 'Targeted sequencing suggests wild-crop gene flow is central to different genetic consequences of two independent pumpkin domestications', *Frontiers in Ecology and Evolution*, 9, article 618380. doi:10.3389/fevo.2021.618380
- Kaunda, J.S. and Zhang, Y.-J. (2019) 'The genus Solanum: an ethnopharmacological, phytochemical and biological properties review', *Natural Products and Bioprospecting*, 9(2), pp. 77–137. doi:10.1007/s13659-019-0201-6.
- Larranaga, N., Albertazzi, F.J., Fontecha, G., Palmieri, M., Rainer, H., van Zonneveld, M. and Hormaza, J.I. (2017) 'A Mesoamerican origin of cherimoya (*Annona cherimola* Mill.): Implications for the conservation of plant genetic resources', *Molecular Ecology*, 26(16), pp. 4116–4130. doi:10.1111/mec.14157.
- Limachi, J., Huanca, S., Castañeta, G., Miranda-Flores, D., Palma, V., Yañiquez, J., Tejeda, L., Mollinedo, P., Dimov, K., Popova, T. and Peñarrieta, M. (2023) 'Antioxidant potential and fatty acid profile of different canihua (Chenopodium pallidicaule) cultivars, raised in Bolivian Altiplano', *Food Science and Applied Biotechnology*, 6(2), 383. doi:10.30721/fsab2023.v6.i2.284
- Lino-Villalba, O.A., Toledo, M., Martinez-Ugarteche, M.T., Arroyo-Herbas, L., Quiroga-Méndez, S., Montero, J.C., Klitgaard, B.B. and Villarroel, D. (2022) 'Plantas nativas con valor socioeconómico de la nación Monkoxɨ de Lomerío, Santa Cruz, Bolivia', *Ecología en Bolivia*, 57(2), pp. 57–82. Available at: https://www.scielo.org.bo/pdf/reb/v57n2/2075-5023-reb-57-02-57.pdf (Accessed: 25 December 2026).
- López-Anido, F.S. (2021) 'Cultivar-groups in Cucurbita maxima Duchesne: diversity and possible domestication pathways', *Diversity*, 13(8), 354. doi:10.3390/d13080354.
- Mamani Álvarez, L.L. and Bonifacio Flores, A. (2020) 'Efecto de abonos orgánicos en dos variedades de zucchini (Cucúrbita pepo) en la comunidad de Chañurani, municipio de Palca, La Paz', *Revista Apthapi*, 6(1), pp. 1784–1796. Available at: <https://apthapi.umsa.bo/index.php/ATP/article/view/48>
- Mamani Pucho, A. and Ticona Aliaga, J. (2019) 'Evaluación del comportamiento agronómico de la variedad "Red Lady" en la producción de papaya (Carica papaya L.), en la localidad de Bajo Inicua, del municipio de Palos Blancos', *Apthapi*, 5(1), pp. 1464–1473. doi:10.53287/uyqi6428kz89f *[DOI as printed; not checked in Crossref]*
- Mamani-Sánchez, B. and Murillo-García, R.A. (2020) 'Micropropagación de dos variedades de frutilla (Fragaria ananassa Duch.) en diferentes medios de cultivo', *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*, 7(1), pp. 69–78. Available at: https://www.scielo.org.bo/scielo.php?script=sci_arttext&pid=S2409-16182020000100010 (Accessed: 26 December 2026).
- Mamani Vargas, R.G. and Blanco Villacorta, M.W. (2024) 'Aptitud productiva de trece líneas élites de trigo harinero (Triticum aestivum L.) en la Estación Experimental Patacamaya', *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*, 11(2), pp. 7–17. doi:10.53287/vanj1681kg60p.
- Mamani-Vargas, R.G., Yana-Ali, E. and Mayán-Cabezas, C.H. (2026) 'Evaluación agronómica y selección de genotipos precoces de amaranto (Amaranthus caudatus L.) en el municipio de Alcalá, Chuquisaca-Bolivia', *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*, 13(1), pp. 48–59. doi:10.53287/ywqa1913rw57f.
- Manzaneda Delgado, F. (2015) 'Evaluación de la producción de dos variedades de Chia (Salvia hispánica L.), en dos densidades de siembra', *Revista Apthapi*, 1(1), pp. 13–18. Available at: <https://apthapi.umsa.bo/index.php/ATP/article/view/125>
- Manzaneda Delgado, F. (2016) 'El Sacha Inchi (Plukenetia volubilis) y los aceites funcionales Omega', *Revista Apthapi*, 2(1), pp. 96–100. Available at: https://apthapi.umsa.bo/index.php/ATP/article/view/145 (Accessed: 26 December 2026).
- Mendieta-Aguilar, G., Pacheco, L.F. and Roldán, A.I. (2015) 'Dispersión de semillas de Mauritia flexuosa (Arecaceae) por frugívoros terrestres en Laguna Azul, Beni, Bolivia', *Acta Amazonica*, 45(1), pp. 45–56. doi:10.1590/1809-4392201400283
- Ministerio de Salud y Deportes (2005) *Tabla boliviana de composición de alimentos*. La Paz: Ministerio de Salud y Deportes. *[Cited in other works; not seen.]*
- Méndez-Ancca, S., Pepe-Victoriano, R., Gonzales, H.H.S., Zambrano-Cabanillas, A.W., Marín-Machuca, O., Rojas, J.C.Z., Maquera, M.M., Huanca, R.F., Aguilera, J.G., Zuffo, A.M. and Ratke, R.F. (2023) 'Physicochemical evaluation of cushuro (Nostoc sphaericum Vaucher ex Bornet & Flahault) in the region of Moquegua for food purposes', *Foods*, 12(10), article 1939. doi:10.3390/foods12101939
- Moreno-Quiroga, G., Alba-Jiménez, J.E., Aquino-Bolaños, E.N. and Chávez-Servia, J.L. (2023) 'Phenolic compounds and antioxidant activity in Cucurbita ficifolia fruits, an underrated fruit', *Frontiers in Nutrition*, 9, 1029826. doi:10.3389/fnut.2022.1029826.
- National Research Council (1989) 'Squashes and their relatives', in *Lost crops of the Incas: little-known plants of the Andes with promise for worldwide cultivation*. Washington, DC: National Academy Press, pp. 203–210. Available at: <https://books.nap.edu/read/1398/chapter/24>
- Nowak, V., Du, J. and Charrondière, U.R. (2016) 'Assessment of the nutritional composition of quinoa (Chenopodium quinoa Willd.)', *Food Chemistry*, 193, pp. 47–54.
- Olsen, K.M. and Schaal, B.A. (1999) 'Evidence on the origin of cassava: phylogeography of Manihot esculenta', *Proceedings of the National Academy of Sciences of the United States of America*, 96(10), pp. 5586–5591. doi:10.1073/pnas.96.10.5586
- Ortega, O.R., Kliebenstein, D.J., Arbizu, C., Ortega, R. and Quirós, C.F. (2006) 'Glucosinolate survey of cultivated and feral mashua (Tropaeolum tuberosum Ruíz & Pavón) in the Cuzco region of Peru', *Economic Botany*, 60(3), pp. 254–264. doi:10.1663/0013-0001(2006)60[254:GSOCAF]2.0.CO;2
- Paniagua-Zambrana, N., Bussmann, R.W. and Macía, M.J. (2017) 'The socioeconomic context of the use of Euterpe precatoria Mart. and E. oleracea Mart. in Bolivia and Peru', *Journal of Ethnobiology and Ethnomedicine*, 13, article 32. doi:10.1186/s13002-017-0160-0
- Paniagua-Zambrana, N.Y., Bussmann, R.W. et al. (2017) 'Traditional knowledge hiding in plain sight – twenty-first century ethnobotany of the Chácobo in Beni, Bolivia', *Journal of Ethnobiology and Ethnomedicine*, 13, article 57. doi:10.1186/s13002-017-0179-2.
- Paris, H.S. and Lust, T.A. (2020) 'Origin of the zucchini squash, *Cucurbita pepo* subsp. *pepo* Zucchini group', *Acta Horticulturae*, 1294, pp. 1–8. doi:10.17660/actahortic.2020.1294.1. (Title and record read only.)
- Park, M.J., Cho, S.E., Wolcan, S. and Shin, H.D. (2012) 'First report of powdery mildew caused by Erysiphe betae on the invasive weed Dysphania ambrosioides in Korea', *Plant Disease*, 96(4), p. 592. doi:10.1094/pdis-11-11-1003
- Pearson, C.H., Ogg, J.B., Brick, M.A. and Berrada, A. (2012) 'Popping and yield characteristics of nuña bean lines developed for temperate climates', *Agronomy Journal*, 104(6), pp. 1574–1578. doi:10.2134/agronj2012.0144
- Pedreschi, R. and Cisneros-Zevallos, L. (2007) 'Phenolic profiles of Andean purple corn (Zea mays L.)', *Food Chemistry*, 100(3), pp. 956–963. doi:10.1016/j.foodchem.2005.11.004
- Piepenstock, A. and Céspedes S., L. (2018) *Diagnóstico de producción ecológica en Bolivia e identificación de necesidades de capacitación*. Cochabamba: Fundación AGRECOL Andes. Available at: <https://www.agrecolandes.org/wp-content/uploads/2019/02/diagnostico-produccion-ecologica_final.pdf>
- Pietrysiak, E., Zhu, Y., Gu, B.-J. and Ganjyal, G.M. (2020) 'Whole nuña bean (Phaseolus vulgaris L.) flour showed higher direct expansion during extrusion processing at relatively lower temperatures', *Journal of Food Science*, 85(7), pp. 2134–2142. doi:10.1111/1750-3841.15180
- Proyecto GCP/BOL/037/ITA (2009) *Informe nacional sobre el estado de los recursos fitogenéticos para la agricultura y la alimentación: Bolivia*. Food and Agriculture Organization of the United Nations. Available at: <https://www.fao.org/4/i1500e/Bolivia.pdf>
- Quiroga, R., Meneses, L. and Bussmann, R.W. (2012) 'Medicinal ethnobotany in Huacareta (Chuquisaca, Bolivia)', *Journal of Ethnobiology and Ethnomedicine*, 8, article 29. doi:10.1186/1746-4269-8-29.
- Razifard, H., Ramos, A., Della Valle, A.L., Bodary, C., Goetz, E., Manser, E.J., Li, X., Zhang, L., Visa, S., Tieman, D., van der Knaap, E. and Caicedo, A.L. (2020) 'Genomic evidence for complex domestication history of the cultivated tomato in Latin America', *Molecular Biology and Evolution*, 37(4), pp. 1118–1132. doi:10.1093/molbev/msz297
- Reyes García, M., Gómez-Sánchez Prieto, I. and Espinoza Barrientos, C. (2017) *Tablas peruanas de composición de alimentos*. 10th edn. Lima: Ministerio de Salud, Instituto Nacional de Salud.
- Rifqi, M.S. and Chasani, A.R. (2024) 'Diversity and phenetic relationship of mountain papaya (Vasconcellea pubescens) in Dieng Plateau based on morphological marker', *Journal of Tropical Biodiversity and Biotechnology*, 9(2), article 88061. doi:10.22146/jtbb.88061
- Rodríguez-Fernández, J.I. and Calle Peralta, J.L. (2024) 'Curculionidos asociados al majo (Oenocarpus bataua) y asaí (Euterpe precatoria) en el norte de La Paz, Bolivia', *CIBUM Scientia*. doi:10.53287/vevv4969cq36d
- Rojas, T., Gómez, S., Fuentes Campos, M.E., Contreras-López, E. and Muñoz Jáuregui, A.M. (2018) 'Extracción asistida por ultrasonido de compuestos fenólicos de la cáscara de sanky (Corryocactus brevistylus)', *Revista de la Sociedad Química del Perú*, 85(2), pp. 258–267. doi:10.37761/rsqp.v85i2.82.
- Romero-Condori, G., Cuba-Cueva, N., Nova-Pinedo, M. and Mamani-Sánchez, B. (2020) 'Influencia de las fases lunares en el injerto de mandarina criolla' *[full title not checked]*, *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*, 7(1), pp. 40–47. Available at: <https://riiarn.umsa.bo/index.php/RIIARn/article/download/142/124/403>
- Rüegg, J., Saj, S., Schneidewind, U., Milz, J., Schneider, M. and Armengot, L. (2025) 'Competitive yields in organic and agroforestry cacao cropping systems: results from 15 years of a long-term systems comparison trial in Bolivia', *Agronomy for Sustainable Development*, 45, article 76. doi:10.1007/s13593-025-01073-8.
- Saldaña, C.L., Estrada, R., Suca, E., Cruz, C., Vilcara, E. and Arbizu, C.I. (2024) 'Complete chloroplast genome of a Peruvian landrace of Cucurbita moschata, loche, and its comparative analysis with other relative species', *Research Square* [preprint]. doi:10.21203/rs.3.rs-5034257/v1.
- Salm, A., Krishnan, S.R., Collu, M., Danton, O., Hamburger, M., Leonti, M., Almanza, G. and Gertsch, J. (2021) 'Phylobioactive hotspots in plant resources used to treat Chagas disease', *iScience*, 24(4), article 102310. doi:10.1016/j.isci.2021.102310.
- Shin, B.-C., Lee, M.S., Yang, E.J., Lim, H.-S. and Ernst, E. (2010) 'Maca (L. meyenii) for improving sexual function: a systematic review', *BMC Complementary and Alternative Medicine*, 10(1), 44. doi:10.1186/1472-6882-10-44
- Tejerina, J.C., Meriles, G., Stover, R.H., Ploetz, R.C. and Romanoff, S. (1997) 'First report of black Sigatoka in Bolivia', *Plant Disease*, 81(11), p. 1332. doi:10.1094/PDIS.1997.81.11.1332C.
- Terán Céspedes, R. (2022) 'Fuentes de energía, modelos de uso y su influencia en los costos de producción de papa y cebada, Pucarani', *Revista de Investigación e Innovación Agropecuaria y de Recursos Naturales*, 9(2), pp. 52–62. doi:10.53287/qtei2439sq61o
- Ticona Quispe, C. and Zanga Pérez, R. (2025) 'Caracterización morfológica de especies de portainjertos y variedades para copa en cítricos (Citrus spp.), Estación Experimental Sapecho', *Revista Apthapi*, 11(1), pp. 2781–2788. doi:10.53287/ttjq5564gx12w
- Valdivia Zambrana, H.B. and Almanza, G. (2013) 'Evaluación del contenido de minerales de Lepidium meyenii, maca natural boliviana', *Revista Boliviana de Química*, 30(1), pp. 74–79. Available at: https://www.scielo.org.bo/scielo.php?script=sci_arttext&pid=S0250-54602013000100010 (Accessed: 26 December 2026).
- Velarde V., M.J. and Moraes R., M. (2008) 'Densidad de individuos adultos y producción de frutos del asaí (Euterpe precatoria, Arecaceae) en Riberalta, Bolivia', *Ecología en Bolivia*, 43(2), pp. 99–110. Available at: https://www.scielo.org.bo/pdf/reb/v43n2/v43n2a3.pdf (Accessed: 26 December 2026).
- Vilar, D.A. et al. (2014) 'Traditional uses, chemical constituents, and biological activities of Bixa orellana L.: a review', *The Scientific World Journal*, 2014, 857292. doi:10.1155/2014/857292.
- Villacrés, E., Quelal, M.B., Jácome, X., Cueva, G. and Rosell, C.M. (2020) 'Effect of debittering and solid-state fermentation processes on the nutritional content of lupine (Lupinus mutabilis Sweet)', *International Journal of Food Science & Technology*, 55(6), pp. 2589–2598. doi:10.1111/ijfs.14512
- Villarroel, T. and Plata, W. (2021) *Agricultura familiar campesina del trigo: situación actual y perspectivas en el Municipio de Totora, Cochabamba*. La Paz: Fundación TIERRA. Available at: <https://www.agrecolandes.org/wp-content/uploads/2022/01/Agricultura-familiar-campesina-del-trigo-peq.pdf>
- Wang, S. and Zhu, F. (2019) 'Chemical composition and health effects of maca (Lepidium meyenii)', *Food Chemistry*, 288, pp. 422–443. doi:10.1016/j.foodchem.2019.02.071
- Zhang, S.-Z., Yang, F., Shao, J.-L., Pu, H.-M., Ruan, Z.-Y., Yang, W.-L. and Li, H. (2020) 'The metabolic formation profiles of macamides accompanied by the conversion of glucosinolates in maca (Lepidium meyenii) during natural air drying', *International Journal of Food Science & Technology*, 55(6), pp. 2428–2440. doi:10.1111/ijfs.14493
- Zuidema, P.A. and Boot, R.G.A. (2002) 'Demography of the Brazil nut tree (Bertholletia excelsa) in the Bolivian Amazon: impact of seed extraction on recruitment and population dynamics', *Journal of Tropical Ecology*, 18(1), pp. 1–31. doi:10.1017/S0266467402002018
