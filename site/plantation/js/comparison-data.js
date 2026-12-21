// Source-by-source comparisons for the Plantation tab. A comparison records
// what each consulted document says, including different production systems;
// it never turns a supplier's recommendation into a universal local protocol.
const b = (fr, en) => ({ fr, en });

export const COMPARISONS = {
  'prunus-dulcis': [
    {
      id: 'soil',
      topic: b('Sol et pH', 'Soil and pH'),
      kind: 'same',
      text: b(
        'Concordance : la brochure conventionnelle Occitanie 2021 et la brochure biologique 2017 recommandent toutes deux des sols drainants, profonds, meubles, caillouteux et légers, avec une pente maximale de 10 %, et un pH neutre ou alcalin de 7 à 8,5. Ce sont des choix de verger, pas une analyse de la parcelle de Pouzols.',
        'Agreement: the Occitanie conventional brochure (2021) and organic brochure (2017) both recommend well-drained, deep, loose, stony and light soils, with a maximum slope of 10%, and a neutral to alkaline pH of 7–8.5. These are orchard choices, not a soil analysis for Pouzols.'
      ),
      src: ['occitanie-amandier', 'bio-occitanie-amandier'],
    },
    {
      id: 'climate',
      topic: b('Climat et altitude', 'Climate and altitude'),
      kind: 'same',
      text: b(
        'Concordance : les deux documents décrivent l’amandier comme adapté au climat méditerranéen et signalent un risque de gel sur fleur. La brochure biologique précise qu’au-delà de 450 m la plantation devient trop risquée ; ce repère ne certifie pas la limite pour Pouzols-Minervois.',
        'Agreement: both documents describe almond as suited to a Mediterranean climate and warn about spring frost. The organic brochure says planting above 450 m becomes too risky; this is not a certified limit for Pouzols-Minervois.'
      ),
      src: ['occitanie-amandier', 'bio-occitanie-amandier'],
    },
    {
      id: 'amendments',
      topic: b('Fumure et amendements', 'Fertilizer and amendments'),
      kind: 'different',
      text: b(
        'Désaccord de système : le conventionnel 2021 propose du fumier facultatif à 20–25 t/ha localisé sur 2 m ou 40–50 t/ha en plein, incorporé sur 10 cm. Le bio 2017 prévoit plutôt du compost incorporé et, la première année, un engrais N-P-K 30-30-0 à une dose moyenne de 30 unités/ha, modulable selon l’analyse de sol. Ne pas additionner ces systèmes.',
        'Different systems: the 2021 conventional brochure offers optional manure at 20–25 t/ha localized on a 2 m band or 40–50 t/ha broadcast, incorporated to 10 cm. The 2017 organic brochure instead uses incorporated compost and, in year one, a 30-30-0 N-P-K fertilizer at an average of 30 units/ha, adjusted by soil analysis. Do not add these systems.'
      ),
      src: ['occitanie-amandier', 'bio-occitanie-amandier'],
    },
    {
      id: 'date',
      topic: b('Date de plantation', 'Planting date'),
      kind: 'different',
      text: b(
        'Dates différentes : le conventionnel 2021 indique janvier/février. Le bio 2017 indique généralement février ou avril lorsque les plants sont livrés en pots. Le document lie explicitement cette seconde période au matériel en pot ; on ne transforme pas les deux dates en une règle unique.',
        'Different dates: the 2021 conventional brochure says January/February. The 2017 organic brochure generally says February or April when plants are supplied in pots. It explicitly links that second period to pot-grown material; the two dates should not be collapsed into one rule.'
      ),
      src: ['occitanie-amandier', 'bio-occitanie-amandier'],
    },
    {
      id: 'density-spacing',
      topic: b('Densité et espacement', 'Density and spacing'),
      kind: 'different',
      text: b(
        'Chiffres différents : le conventionnel 2021 donne 238–280 arbres/ha, avec 6–7 m entre rangs et 6 m entre arbres pour 280/ha. Le bio 2017 donne 238–333 arbres/ha, avec 6–7 m entre rangs et 5–6 m entre arbres. Les deux mentionnent une moyenne de 250 arbres/ha, mais les fourchettes ne sont pas identiques.',
        'Different figures: the 2021 conventional brochure gives 238–280 trees/ha, with 6–7 m between rows and 6 m between trees for 280/ha. The 2017 organic brochure gives 238–333 trees/ha, with 6–7 m between rows and 5–6 m between trees. Both mention an average of 250 trees/ha, but the ranges are not identical.'
      ),
      src: ['occitanie-amandier', 'bio-occitanie-amandier'],
    },
    {
      id: 'pruning',
      topic: b('Taille', 'Pruning'),
      kind: 'partial',
      text: b(
        'Comparaison partielle : les deux sources partagent une formation en 3–4 ans et une taille de fructification légère en hiver. Le bio 2017 ajoute l’élimination des gourmands en fin de printemps et une restructuration possible vers la 14–15e feuille ; le conventionnel déconseille surtout un élagage sévère pour restaurer un arbre qui dépérit.',
        'Partial comparison: both sources share formation over 3–4 years and light winter fruiting pruning. The 2017 organic brochure adds late-spring removal of suckers and possible restructuring around leaf 14–15; the conventional brochure especially warns against severe pruning to restore a declining tree.'
      ),
      src: ['occitanie-amandier', 'bio-occitanie-amandier'],
    },
    {
      id: 'water',
      topic: b('Irrigation', 'Irrigation'),
      kind: 'partial',
      text: b(
        'Repères complémentaires, pas contradictoires : les deux documents donnent environ 25 litres par arbre à la plantation, à renouveler après 15 jours sans pluie. Le bio 2017 estime aussi les besoins d’un hectare à environ 300 mm d’eau/an et privilégie la micro-aspersion ; le conventionnel présente la micro-aspersion ou le goutte-à-goutte. Les unités et les échelles diffèrent.',
        'Complementary rather than contradictory references: both documents give about 25 litres per tree at planting, repeated after 15 days without rain. The 2017 organic brochure also estimates one hectare’s needs at about 300 mm of water/year and favours micro-sprinklers; the conventional brochure presents micro-sprinklers or drip. Units and scales differ.'
      ),
      src: ['occitanie-amandier', 'bio-occitanie-amandier'],
    },
  ],

  'actinidia-deliciosa': [
    {
      id: 'soil',
      topic: b('Sol, pH et préparation', 'Soil, pH and preparation'),
      kind: 'partial',
      text: b(
        'Comparaison partielle : GAB/FRAB demande un sol filtrant et profond à pH neutre à légèrement acide et un décompactage à 40 cm. Tarn-et-Garonne 2025 précise pH 6–6,5 et évite les sols calcaires ou trop compacts. Nouvelle-Aquitaine 2021 reste à pH neutre à légèrement acide, limite le calcaire actif à 4–5 % et propose un décompactage jusqu’à 1 m avec buttes de 40–50 cm. Les précisions et la préparation diffèrent.',
        'Partial comparison: GAB/FRAB requires a filtering, deep soil at neutral to slightly acidic pH and decompaction to 40 cm. Tarn-et-Garonne 2025 specifies pH 6–6.5 and avoids calcareous or compacted soils. Nouvelle-Aquitaine 2021 remains at neutral to slightly acidic pH, limits active lime to 4–5% and proposes decompaction to 1 m with 40–50 cm beds. The precision and preparation differ.'
      ),
      src: ['gab-kiwi', 'tarn-et-garonne-kiwi', 'nouvelle-aquitaine-kiwi'],
    },
    {
      id: 'amendments',
      topic: b('Fumure et engrais', 'Fertilizer and manure'),
      kind: 'different',
      text: b(
        'Doses non interchangeables : GAB/FRAB donne 50–100 t/ha de compost mûr puis 30 t/ha de compost de fumier à l’automne. Tarn-et-Garonne 2025 propose au minimum 40 t/ha de fumier bovin composté localisé. Nouvelle-Aquitaine 2021 donne 50–100 t/ha de compost, au maximum 30 t/ha à l’automne et environ 150 unités d’azote/ha/an. Kiwiverse, commercial, indique 15 kg de compost par plante dans les 20 premiers cm, puis 30 t/ha à l’automne et un engrais au printemps. Ne pas additionner.',
        'Non-interchangeable rates: GAB/FRAB gives 50–100 t/ha of mature compost then 30 t/ha of manure compost in autumn. Tarn-et-Garonne 2025 proposes at least 40 t/ha of localized composted bovine manure. Nouvelle-Aquitaine 2021 gives 50–100 t/ha of compost, at most 30 t/ha in autumn and about 150 units of nitrogen/ha/year. Commercial Kiwiverse instead says 15 kg of compost per plant in the top 20 cm, then 30 t/ha in autumn and a spring fertilizer. Do not add them.'
      ),
      src: ['gab-kiwi', 'tarn-et-garonne-kiwi', 'nouvelle-aquitaine-kiwi', 'kiwiverse-calendar'],
    },
    {
      id: 'date',
      topic: b('Date de plantation', 'Planting date'),
      kind: 'partial',
      text: b(
        'Comparaison partielle : Nouvelle-Aquitaine 2021 situe la plantation de la fin de l’année à mars-avril selon le matériel végétal. Kiwiverse indique automne ou printemps selon le matériel. La fiche GAB/FRAB consultée ne donne pas de date comparable. Ce sont des repères de verger, pas une date Aude validée.',
        'Partial comparison: Nouvelle-Aquitaine 2021 places planting from late in the year to March–April depending on the plant material. Kiwiverse says autumn or spring depending on the material. The consulted GAB/FRAB sheet gives no comparable date. These are orchard references, not a validated Aude date.'
      ),
      src: ['nouvelle-aquitaine-kiwi', 'kiwiverse-calendar', 'gab-kiwi'],
    },
    {
      id: 'density-spacing',
      topic: b('Densité, espacement et palissage', 'Density, spacing and support'),
      kind: 'different',
      text: b(
        'Désaccords importants : GAB/FRAB donne 5–6 m entre rangs et 3–6 m sur la ligne, avec T-bar 5 × 3–5 m et pergola 6 × 6 m. Tarn-et-Garonne 2025 donne en T-bar 4,5 m (à 5 m) entre rangs et 3 m (à 4,5 m) sur le rang, et en pergola 4,5–5 m entre rangs avec des plants tous les 3 m ou 1,5 m selon la charpentière. Nouvelle-Aquitaine 2021 donne environ 2 000 plants/ha, T-bar à 5 m d’inter-rang et pergola 6 × 6 m. Kiwiverse annonce 300–800 femelles/ha, 2,5–6 m sur le rang et 4–6 m entre rangs. Ces systèmes ne se réconcilient pas en une densité unique.',
        'Important disagreements: GAB/FRAB gives 5–6 m between rows and 3–6 m in the row, with T-bar 5 × 3–5 m and pergola 6 × 6 m. Tarn-et-Garonne 2025 gives T-bar 4.5 m (up to 5 m) between rows and 3 m (up to 4.5 m) in the row, and pergola rows 4.5–5 m apart with plants every 3 m or 1.5 m depending on the framework. Nouvelle-Aquitaine 2021 gives about 2,000 plants/ha, T-bar at 5 m between rows and pergola 6 × 6 m. Kiwiverse states 300–800 females/ha, 2.5–6 m in the row and 4–6 m between rows. These systems do not reconcile into one density.'
      ),
      src: ['gab-kiwi', 'tarn-et-garonne-kiwi', 'nouvelle-aquitaine-kiwi', 'kiwiverse-calendar'],
    },
    {
      id: 'sex',
      topic: b('Mâles et femelles', 'Male and female vines'),
      kind: 'different',
      text: b(
        'Ratios différents : GAB/FRAB recommande 20–25 % de plants mâles ; Tarn-et-Garonne 2025 donne 1 mâle pour 6 femelles pour Hayward ; Nouvelle-Aquitaine 2021 donne 1 pour 7 à 10 femelles, avec un autre passage à 1 pour 7 ; Kiwiverse donne 1 pour 5–8. Le ratio dépend donc de la source et du système, pas d’une constante unique.',
        'Different ratios: GAB/FRAB recommends 20–25% male vines; Tarn-et-Garonne 2025 gives 1 male for 6 females for Hayward; Nouvelle-Aquitaine 2021 gives 1 for 7–10 females, with another passage at 1 for 7; Kiwiverse gives 1 for 5–8. The ratio therefore depends on the source and system, not a single constant.'
      ),
      src: ['gab-kiwi', 'tarn-et-garonne-kiwi', 'nouvelle-aquitaine-kiwi', 'kiwiverse-calendar'],
    },
    {
      id: 'pruning',
      topic: b('Taille de formation et de fructification', 'Formation and fruiting pruning'),
      kind: 'different',
      text: b(
        'Protocoles différents : GAB/FRAB décrit la taille d’hiver avec 3–4 latérales/m, le pincement en été et des pousses vigoureuses ramenées à 50–60 cm. Nouvelle-Aquitaine 2021 situe la taille d’hiver de décembre à février et la taille d’été de juin à septembre, en mentionnant les 6 premiers bourgeons fructifères. Kiwiverse, calendrier commercial, propose une formation année par année : tige principale à 30 cm la première année, pousses à 50 cm la deuxième, charpentières à 50 cm avec 4–5 bourgeons la troisième. Tarn-et-Garonne signale la technicité des tailles d’hiver et en vert sans reprendre ces mêmes consignes chiffrées dans la fiche consultée.',
        'Different protocols: GAB/FRAB describes winter pruning with 3–4 laterals/m, summer pinching and vigorous shoots cut back to 50–60 cm. Nouvelle-Aquitaine 2021 places winter pruning from December to February and summer pruning from June to September, mentioning the first six fruitful buds. Commercial Kiwiverse proposes year-by-year formation: main stem to 30 cm in year one, shoots to 50 cm in year two, framework to 50 cm with 4–5 buds in year three. Tarn-et-Garonne flags the technical need for winter and green pruning without repeating those same numerical instructions in the consulted sheet.'
      ),
      src: ['gab-kiwi', 'nouvelle-aquitaine-kiwi', 'kiwiverse-calendar', 'tarn-et-garonne-kiwi'],
    },
    {
      id: 'water',
      topic: b('Irrigation', 'Irrigation'),
      kind: 'partial',
      text: b(
        'Valeurs non directement comparables : GAB/FRAB indique des besoins égaux ou supérieurs de 20 % à l’ETP pendant les six semaines après floraison. Tarn-et-Garonne 2025 propose du goutte-à-goutte à 1,6 L/h tous les 30 cm ou de la micro-aspersion à 35–40 L/h entre plants. Nouvelle-Aquitaine 2021 prévoit un arrosage quotidien sur la jeune plantation et un réseau de 40 L/h. Kiwiverse indique d’abord un arrosage quotidien puis 5 L/semaine/plant d’avril à octobre sans pluie. Les débits, durées et systèmes diffèrent.',
        'Values are not directly comparable: GAB/FRAB indicates water needs equal to or greater than 20% of ETP during the six weeks after flowering. Tarn-et-Garonne 2025 proposes drip at 1.6 L/h every 30 cm or micro-sprinklers at 35–40 L/h between plants. Nouvelle-Aquitaine 2021 provides daily watering on the young planting and a 40 L/h network. Kiwiverse first indicates daily watering then 5 L/week/plant from April to October without rain. Flow rates, durations and systems differ.'
      ),
      src: ['gab-kiwi', 'tarn-et-garonne-kiwi', 'nouvelle-aquitaine-kiwi', 'kiwiverse-calendar'],
    },
  ],

  'hippophae-rhamnoides': [
    {
      id: 'soil',
      topic: b('Sol, texture et pH', 'Soil, texture and pH'),
      kind: 'partial',
      text: b(
        'Comparaison partielle : PFAF accepte la plupart des sols, même pauvres, à condition qu’ils ne soient pas trop secs, et cite des sols sableux, limonneux et argileux avec un pH acide faint, neutre ou basique. Ecophytopic demande un sol perméable et bien drainé, de n’importe quel pH, avec une préférence pour les sols sablonneux ou calcaires. Les deux insistent sur le drainage, mais ne donnent pas la même liste de textures.',
        'Partial comparison: PFAF accepts most soils, even poor ones, provided they are not too dry, and lists sandy, loamy and clay soils with mildly acidic, neutral or basic pH. Ecophytopic requires permeable, well-drained soil of any pH, preferring sandy or calcareous soils. Both emphasize drainage, but do not give the same soil-texture list.'
      ),
      src: ['pfaf-argousier', 'ecophytopic-argousier'],
    },
    {
      id: 'climate',
      topic: b('Rusticité et altitude', 'Hardiness and altitude'),
      kind: 'different',
      text: b(
        'Valeurs différentes : PFAF indique une rusticité UK zone 3 et environ −25 °C. Ecophytopic indique une résistance à −45 °C et une présence jusqu’à 1 800 m dans les Alpes. Les échelles et les contextes ne sont pas identiques ; il ne faut pas choisir une valeur unique sans source locale.',
        'Different values: PFAF indicates UK hardiness zone 3 and about −25 °C. Ecophytopic indicates resistance to −45 °C and presence up to 1,800 m in the Alps. The scales and contexts are not identical; do not select one value without a local source.'
      ),
      src: ['pfaf-argousier', 'ecophytopic-argousier'],
    },
    {
      id: 'amendments',
      topic: b('Amendements et fumure', 'Amendments and fertilizer'),
      kind: 'gap',
      text: b(
        'Pas de dose comparable : ni PFAF ni Ecophytopic ne donnent dans les documents consultés un dosage d’amendement ou de fumure. La fixation d’azote par les nodosités ne permet pas d’en déduire une fertilisation. La collection commerciale Bairiverse ne fournit pas de protocole d’amendement non plus.',
        'No comparable rate: neither PFAF nor Ecophytopic gives an amendment or fertilizer rate in the consulted documents. Nitrogen fixation by root nodules does not establish a fertilization programme. The commercial Bairiverse collection does not provide an amendment protocol either.'
      ),
      src: ['pfaf-argousier', 'ecophytopic-argousier', 'bairiverse-argousier'],
    },
    {
      id: 'propagation-date',
      topic: b('Semis, boutures et dates', 'Sowing, cuttings and dates'),
      kind: 'different',
      text: b(
        'Méthodes et dates différentes : PFAF indique un semis au printemps sous châssis, une stratification froide de 3 mois pouvant améliorer la germination, ou un semis sous châssis dès la maturité à l’automne, puis une mise en place definitive au printemps suivant. Ecophytopic indique de laisser flétrir les graines et de semer tôt au printemps. PFAF donne aussi des boutures de bois mi-aoûté en juin/juillet et de division de rejets en hiver.',
        'Different methods and dates: PFAF indicates spring sowing in a cold frame, three months of cold stratification potentially improving germination, or sowing in a cold frame as soon as the seed is ripe in autumn, followed by planting out the following spring. Ecophytopic says to let the seeds dry and sow early in spring. PFAF also gives half-ripe cuttings in June/July and division of suckers in winter.'
      ),
      src: ['pfaf-argousier', 'ecophytopic-argousier'],
    },
    {
      id: 'density-spacing',
      topic: b('Densité et espacement', 'Density and spacing'),
      kind: 'partial',
      text: b(
        'Comparaison partielle : seulement Ecophytopic donne des exemples de plantation en PACA à 4 × 1,5 m ou 4 × 1 m, soit environ 1 666 à 2 500 plants/ha. PFAF ne donne pas de densité de verger comparable et Bairiverse ne fournit pas de densité. Ce sont des exemples régionaux, pas une prescription Aude.',
        'Partial comparison: only Ecophytopic gives PACA planting examples at 4 × 1.5 m or 4 × 1 m, about 1,666 to 2,500 plants/ha. PFAF gives no comparable orchard density and Bairiverse provides none. These are regional examples, not an Aude prescription.'
      ),
      src: ['ecophytopic-argousier', 'pfaf-argousier', 'bairiverse-argousier'],
    },
    {
      id: 'sex',
      topic: b('Sexes et autofertilité', 'Sexes and self-fertility'),
      kind: 'partial',
      text: b(
        'Nuance importante : PFAF décrit l’espèce comme dioïque et non autofertile. Ecophytopic donne 1 pied mâle pour 6–9 femelles et signale que des variétés autofertiles existent. Bairiverse propose des listings mâles et femelles, sans ratio technique. Il faut distinguer l’espèce, les variétés et l’offre commerciale.',
        'Important distinction: PFAF describes the species as dioecious and not self-fertile. Ecophytopic gives 1 male for 6–9 females and notes that self-fertile varieties exist. Bairiverse offers male and female listings without a technical ratio. Species, varieties and the commercial offer must be distinguished.'
      ),
      src: ['pfaf-argousier', 'ecophytopic-argousier', 'bairiverse-argousier'],
    },
    {
      id: 'size-pruning',
      topic: b('Hauteur, port et taille', 'Height, habit and pruning'),
      kind: 'different',
      text: b(
        'Désaccords de hauteur et de conduite : PFAF donne un arbuste de 6 m sur 2,5 m et signale qu’il n’aime pas les tailles sévères. Ecophytopic donne généralement 2–3 m, parfois jusqu’à 10 m, et recommande une taille légère en août sur le bois de deux ans, un arbre sur deux. Les hauteurs et le calendrier de taille ne sont pas harmonisés.',
        'Disagreements in height and management: PFAF gives a shrub 6 m high by 2.5 m wide and says it dislikes severe pruning. Ecophytopic generally gives 2–3 m, sometimes up to 10 m, and recommends light pruning in August on two-year-old wood, one tree in two. Heights and pruning calendars are not harmonized.'
      ),
      src: ['pfaf-argousier', 'ecophytopic-argousier'],
    },
    {
      id: 'supplier',
      topic: b('Recommandation du fournisseur', 'Supplier recommendation'),
      kind: 'partial',
      text: b(
        'Bairiverse documente une offre commerciale de plants bio en godet de 9 cm et des listings Moldovia femelle/mâle et Pollmix. Elle ne donne ni densité, ni fumure, ni taille, ni date de plantation comparable aux sources techniques. On rapporte cette offre comme telle, sans en faire un protocole occitan.',
        'Bairiverse documents a commercial offer of organic plants in 9 cm pots and Moldovia female/male and Pollmix listings. It gives no density, fertilizer, pruning or planting date comparable to the technical sources. This offer is reported as such, not turned into an Occitanie protocol.'
      ),
      src: ['bairiverse-argousier'],
    },
  ],

  'selenicereus-undatus': [
    {
      id: 'substrate',
      topic: b('Substrat et drainage', 'Substrate and drainage'),
      kind: 'partial',
      text: b(
        'Comparaison partielle : Jardiner Malin donne un mélange précis de 2/3 de terreau fin et 1/3 de sable de rivière ou de pouzzolane. Ma Pépinière recommande un mélange drainant de cactée avec terreau allégé, sable grossier ou pouzzolane, sans donner le même ratio. Les deux insistent sur le drainage, pas sur un sol occitan validé.',
        'Partial comparison: Jardiner Malin gives a precise mix of 2/3 fine compost and 1/3 river sand or pumice. Ma Pépinière recommends a draining cactus mix with lightened compost, coarse sand or pumice, without giving the same ratio. Both emphasize drainage, not a validated Occitanie soil.'
      ),
      src: ['jardiner-malin-pitaya', 'ma-pepiniere-pitaya'],
    },
    {
      id: 'technical-soil',
      topic: b('Sources techniques : texture du sol', 'Technical sources: soil texture'),
      kind: 'different',
      text: b(
        'Contextes différents : Guam recommande des sols fertiles et bien drainés. L’essai d’Almería 2025 utilise un sol sableux-argileux (46,4 % de sable, 20,6 % de limons, 33,0 % d’argile), avec la plupart des racines dans les 40 premiers cm. L’essai italien en serre utilise de la pumice, de la perlite et un mélange tourbe/perlite. La revue ibérique 2026 recommande un sol sableux-limoneux bien drainé, un pH de 5,5 à 7,0 et déconseille les sols lourds, les zones engorgées et la salinité supérieure à 4 dS/m. Ces textures et substrats ne forment pas une recommandation unique pour Pouzols.',
        'Different contexts: Guam recommends fertile, well-drained soils. The 2025 Almería trial uses sandy-clay loam (46.4% sand, 20.6% silt, 33.0% clay), with most roots in the top 40 cm. The Italian greenhouse trial uses pumice, perlite and a peat:perlite mix. The 2026 Iberian review recommends well-drained sandy-loam soil, pH 5.5–7.0, and advises against heavy soils, waterlogged areas and salinity above 4 dS/m. These textures and substrates do not form a single recommendation for Pouzols.'
      ),
      src: ['uog-dragon-fruit', 'mdpi-spain-pitaya', 'mdpi-italy-pitaya', 'mdpi-iberia-pitaya'],
    },
    {
      id: 'climate',
      topic: b('Rusticité et hivernage', 'Hardiness and overwintering'),
      kind: 'different',
      text: b(
        'Désaccord important : Jardiner Malin met le pot dehors de mai à septembre et demande un hivernage hors gel avec au moins 10 °C. Ma Pépinière indique dans son tableau une rusticité de 0 °C, mais son texte dit « gélif ; à hiverner hors gel, au-dessus de 5 °C ». Guam situe l’optimum tropical/subtropical à 65–77 °F (18–25 °C). L’essai d’Almería 2025 rapporte des hivers trop froids pour stimuler la reprise et une température de base encore à déterminer, avec 29/19 °C cités comme minimum possible pour l’émergence des bourgeons chez les pitayas à chair blanche. La revue ibérique 2026 déconseille l’implantation en pleine terre dans les zones exposées au gel. Ces contextes expérimentaux ne valident aucune règle occitane unique.',
        'Important disagreement: Jardiner Malin puts the pot outside from May to September and requires frost-free overwintering with at least 10 °C. Ma Pépinière’s table says hardiness 0 °C, but its text says “gélif ; à hiverner hors gel, au-dessus de 5 °C” (frost-tender; overwinter frost-free above 5 °C). Guam places the tropical/subtropical optimum at 65–77 °F (18–25 °C). The 2025 Almería trial reports winters too cold to stimulate regrowth and a base temperature still under study, with 29/19 °C cited as a possible minimum for reproductive bud emergence in white-fleshed pitaya. The 2026 Iberian review advises against open-field planting in frost-prone areas. These experimental contexts validate no single Occitanie rule.'
      ),
      src: ['jardiner-malin-pitaya', 'ma-pepiniere-pitaya', 'uog-dragon-fruit', 'mdpi-spain-pitaya', 'mdpi-iberia-pitaya'],
    },
    {
      id: 'support-pruning',
      topic: b('Support, port et taille', 'Support, habit and pruning'),
      kind: 'partial',
      text: b(
        'Conduites différentes : Ma Pépinière décrit un tuteur, un treillis ou un mur et le pincement de l’extrémité pour les ramifications. Guam recommande une taille initiale verticale puis l’élimination des tiges mortes et une taille sélective pour l’air ; l’essai italien utilise la taille pour conduire les tiges sur les supports ; l’essai d’Almería 2022 trouve une floraison sept fois moins élevée avec la taille à coursons et 8 % de pousses nouvelles de plus avec la taille à canne que le témoin ; l’essai d’Almería 2025 ne trouve pas d’effet cohérent et significatif de la taille en janvier plutôt qu’en mars. ASSOFWI recommande une taille après récolte. Ces protocoles ne sont pas interchangeables et aucun n’est validé pour Pouzols.',
        'Different management: Ma Pépinière describes a support, trellis or wall and pinching the tip to encourage branching. Guam recommends initial vertical pruning then removal of dead stems and selective pruning for airflow; the Italian trial uses pruning to train stems on supports; the 2022 Almería trial found seven times less flowering with spur pruning and 8% more new shoots with cane pruning than the control; the 2025 Almería trial finds no consistent, significant effect of January rather than March pruning. ASSOFWI recommends pruning after harvest. These protocols are not interchangeable and none is validated for Pouzols.'
      ),
      src: ['ma-pepiniere-pitaya', 'uog-dragon-fruit', 'mdpi-italy-pitaya', 'mdpi-pruning-pitaya', 'mdpi-spain-pitaya', 'assofwi-pitaya'],
    },
    {
      id: 'water',
      topic: b('Arrosage', 'Watering'),
      kind: 'partial',
      text: b(
        'Principe proche, fréquences et volumes différents : Jardiner Malin et Ma Pépinière recommandent tous deux d’éviter l’humidité stagnante et de réduire l’eau en hiver. Guam recommande deux arrosages par semaine en période sèche ; ASSOFWI au maximum deux fois par semaine le matin en saison sèche ; l’essai italien arrose une fois par semaine au printemps/début d’été, deux fois en été chaud et tous les 10–15 jours en automne/hiver ; l’essai espagnol utilise 4 200–4 500 m³/ha d’eau de goutte-à-goutte selon la saison. Aucune fréquence n’est transposée telle quelle à Pouzols.',
        'Similar principle, different frequencies and volumes: Jardiner Malin and Ma Pépinière both advise avoiding stagnant moisture and reducing water in winter. Guam recommends twice-weekly watering in dry periods; ASSOFWI at most twice a week in the morning in the dry season; the Italian trial waters once a week in spring/early summer, twice in hot summer and every 10–15 days in autumn/winter; the Spanish trial uses 4,200–4,500 m³/ha of drip irrigation water depending on season. No frequency is transferred as-is to Pouzols.'
      ),
      src: ['jardiner-malin-pitaya', 'ma-pepiniere-pitaya', 'uog-dragon-fruit', 'assofwi-pitaya', 'mdpi-italy-pitaya', 'mdpi-spain-pitaya'],
    },
    {
      id: 'fertilizer',
      topic: b('Engrais', 'Fertilizer'),
      kind: 'partial',
      text: b(
        'Doses différentes : l’essai d’Almería 2025 applique 300 unités d’azote, 600 de phosphore et 900 de potassium par an, proportionnellement à 4 200–4 500 m³/ha d’eau de goutte-à-goutte. L’essai d’Almería 2022 rapporte 146 UF d’azote, 100 UF de phosphore et 470 UF de potassium pour environ 3 000 m³/ha d’irrigation. Guam recommande 1–1,5 once d’NPK au ratio 1:1:2 tous les 4 mois. Ma Pépinière conseille commerciairement un engrais pauvre en azote au printemps et en été, sans dose comparable. Ne pas additionner ces recommandations ni les transposer comme une règle occitane.',
        'Different rates: the 2025 Almería trial applies 300 units of nitrogen, 600 of phosphorus and 900 of potassium per year, proportional to 4,200–4,500 m³/ha of drip irrigation water. The 2022 Almería trial reports 146 UF of nitrogen, 100 UF of phosphorus and 470 UF of potassium for about 3,000 m³/ha of irrigation. Guam recommends 1–1.5 oz of 1:1:2 NPK every 4 months. Ma Pépinière commercially advises a low-nitrogen fertilizer in spring and summer, without a comparable rate. Do not add these recommendations or transfer them as an Occitanie rule.'
      ),
      src: ['mdpi-spain-pitaya', 'mdpi-pruning-pitaya', 'uog-dragon-fruit', 'ma-pepiniere-pitaya'],
    },
    {
      id: 'pollination',
      topic: b('Pollinisation', 'Pollination'),
      kind: 'different',
      text: b(
        'Affirmations différentes : Ma Pépinière affirme que Selenicereus undatus est autofertile et recommande une pollinisation manuelle le soir. L’essai italien 2020 trouve les deux clones auto-compatibles en pollinisation manuelle, mais des fruits plus gros en croisé. L’essai espagnol 2025 décrit ‘Korean White’ comme partiellement auto-compatible tout en nécessitant une pollinisation manuelle en l’absence de pollinisateurs naturels et à cause de la séparation spatiale des étamines et du stigmate. ASSOFWI 2013 parle d’auto-incompatibilité entre variétés. Ces affirmations ne sont pas interchangeables.',
        'Different claims: Ma Pépinière asserts that Selenicereus undatus is self-fertile and recommends evening hand pollination. The 2020 Italian trial finds both clones self-compatible under hand pollination, but larger fruit after crossing. The 2025 Spanish trial describes ‘Korean White’ as partially self-compatible while requiring hand pollination without natural pollinators and because of spatial separation of anthers and stigma. ASSOFWI 2013 describes inter-variety self-incompatibility. These claims are not interchangeable.'
      ),
      src: ['ma-pepiniere-pitaya', 'mdpi-italy-pitaya', 'mdpi-spain-pitaya', 'assofwi-pitaya'],
    },
    {
      id: 'density-spacing',
      topic: b('Densité et espacement', 'Density and spacing'),
      kind: 'partial',
      text: b(
        'Exemples techniques, pas de densité occitane validée : Guam recommande 9–15 pieds entre plants et rangs (environ 2,7–4,6 m) ; l’essai espagnol utilise deux rangs à 50 cm dans chaque mur et des plants à 1 m dans la ligne en double rideau ; ASSOFWI indique 3 m ou plus entre rangs et 80 cm sur le rang, avec aussi un schéma 2,5 × 3 m et 3 boutures par support. Aucune de ces densités n’est transposée telle quelle à Pouzols ; ne pas utiliser les densités du kiwi ou de l’argousier.',
        'Technical examples, no validated Occitanie density: Guam recommends 9–15 ft between plants and rows (about 2.7–4.6 m); the Spanish trial uses two rows 50 cm apart within each wall and plants 1 m apart in the row in a double-curtain system; ASSOFWI indicates 3 m or more between rows and 80 cm in the row, and also shows a 2.5 × 3 m diagram with 3 cuttings per support. None of these densities is transferred as-is to Pouzols; do not use kiwifruit or sea buckthorn densities.'
      ),
      src: ['uog-dragon-fruit', 'mdpi-spain-pitaya', 'assofwi-pitaya', 'jardiner-malin-pitaya', 'ma-pepiniere-pitaya'],
    },
    {
      id: 'supplier',
      topic: b('Recommandations commerciales', 'Commercial recommendations'),
      kind: 'partial',
      text: b(
        'Ma Pépinière fournit des conseils commerciaux sur le grand pot, le tuteur, le substrat drainant, l’hivernage, la pollinisation et l’engrais. Les essais scientifiques en serre et l’extension de Guam permettent de les comparer, mais ne transforment pas ces conseils en protocole occitan validé.',
        'Ma Pépinière provides commercial advice on large pots, support, draining substrate, overwintering, pollination and fertilizer. Scientific greenhouse trials and Guam Extension allow these recommendations to be compared, but do not turn them into a validated Occitanie protocol.'
      ),
      src: ['ma-pepiniere-pitaya', 'uog-dragon-fruit', 'mdpi-italy-pitaya', 'mdpi-spain-pitaya'],
    },
  ],
};
