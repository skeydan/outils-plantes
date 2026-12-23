// Plantation data. Every factual statement carries source ids. `status`
// distinguishes a regional reference, a general source, a supplier's
// recommendation, and information that was not found in the consulted
// documents. No missing value is filled by inference.
const b = (fr, en) => ({ fr, en });

export const SPECIES = [
  {
    id: 'prunus-dulcis',
    taxon: 'Prunus dulcis',
    taxonomyId: 'prunus-dulcis',
    common: b('Amandier', 'Almond'),
    summary: b(
      'Repères pour un verger conventionnel en Occitanie : sol, implantation, densité et conduite. Ce sont des références de verger, pas des distances de jardin.',
      'Reference points for a conventional orchard in Occitania: soil, establishment, density and training. These are orchard references, not garden spacings.'
    ),
    facts: [
      {
        id: 'soil',
        label: b('Sol et drainage', 'Soil and drainage'),
        status: 'regional',
        text: b(
          'La Chambre régionale d’Occitanie privilégie les sols drainants, profonds, meubles, caillouteux et légers, plats ou en coteau, avec une pente maximale de 10 % pour l’entretien et la récolte mécanique. Elle préfère un pH neutre ou alcalin (7 à 8,5) et déconseille les sols acides sans correction.',
          'The Occitanie regional chamber favours well-drained, deep, loose, stony and light soils, on level ground or slopes, with a maximum slope of 10% for maintenance and mechanical harvest. It prefers neutral to alkaline pH (7–8.5) and advises against acid soils without correction.'
        ),
        src: ['occitanie-amandier'],
      },
      {
        id: 'climate',
        label: b('Climat et altitude', 'Climate and altitude'),
        status: 'regional',
        text: b(
          'Les brochures Occitanie décrivent l’amandier comme adapté au climat méditerranéen. La version biologique signale un risque de gel sur fleur et juge la plantation au-delà de 450 m trop risquée ; ce repère ne vaut pas certification pour Pouzols-Minervois.',
          'The Occitanie brochures describe almond as suited to a Mediterranean climate. The organic brochure warns of spring frost damage and considers planting above 450 m too risky; this is not a certification for Pouzols-Minervois.'
        ),
        src: ['occitanie-amandier', 'bio-occitanie-amandier'],
      },
      {
        id: 'amendments',
        label: b('Préparation et amendements', 'Preparation and amendments'),
        status: 'regional',
        text: b(
          'Avant la plantation, la brochure recommande un sous-solage croisé à 40–60 cm ou un défonçage à 40 cm pendant l’automne précédent, puis une analyse de sol pour définir la fumure de fond. Le fumier est facultatif mais conseillé : 20–25 t/ha localisés sur une bande de 2 m, ou 40–50 t/ha en plein, enfouis sur 10 cm. Ces doses sont celles du protocole Occitanie, pas une prescription pour toute parcelle.',
          'Before planting, the brochure recommends cross subsoiling at 40–60 cm or deep loosening at 40 cm in the previous autumn, followed by a soil analysis to determine basal fertilization. Manure is optional but recommended: 20–25 t/ha localized on a 2 m band, or 40–50 t/ha broadcast, incorporated to 10 cm. These are Occitanie protocol rates, not a prescription for every plot.'
        ),
        src: ['occitanie-amandier'],
      },
      {
        id: 'date',
        label: b('Date de plantation', 'Planting date'),
        status: 'regional',
        text: b(
          'Plantation en janvier/février dans le protocole Occitanie. Les plants sont commandés un an à l’avance auprès d’un pépiniériste professionnel ; le plant est un scion d’un an rabattu au moment de la plantation.',
          'Planting in January/February in the Occitanie protocol. Plants are ordered one year in advance from a professional nursery; the plant is a one-year scion cut back at planting.'
        ),
        src: ['occitanie-amandier'],
      },
      {
        id: 'density',
        label: b('Plants par hectare', 'Plants per hectare'),
        status: 'regional',
        text: b(
          'Verger de basse densité : 238 à 280 arbres/ha ; la brochure mentionne aussi une densité moyenne de 250 arbres/ha. Ce chiffre concerne des vergers conventionnels adaptés à la récolte mécanique, pas un verger familial.',
          'Low-density orchard: 238–280 trees/ha; the brochure also gives an average density of 250 trees/ha. This concerns conventional orchards adapted to mechanical harvest, not a family orchard.'
        ),
        src: ['occitanie-amandier'],
      },
      {
        id: 'spacing',
        label: b('Espacement', 'Spacing'),
        status: 'regional',
        text: b(
          'Écartement entre rangs : 6–7 m ; écartement entre arbres : 6–7 m. Le protocole précise 6 m entre arbres pour obtenir 280 arbres/ha. Conduite en gobelet haut pour une récolte mécanique à la corolle.',
          'Row spacing: 6–7 m; in-row spacing: 6–7 m. The protocol specifies 6 m between trees for 280 trees/ha. Training as a high goblet for mechanical corolla harvest.'
        ),
        src: ['occitanie-amandier'],
      },
      {
        id: 'size',
        label: b('Taille et port', 'Pruning and habit'),
        status: 'regional',
        text: b(
          'Taille de formation en 3–4 ans et taille de fructification légère chaque année en hiver. La brochure déconseille un élagage sévère pour renouveler un arbre qui dépérit.',
          'Formation pruning over 3–4 years and light fruiting pruning every winter. The brochure advises against severe pruning to rejuvenate a declining tree.'
        ),
        src: ['occitanie-amandier'],
      },
      {
        id: 'water',
        label: b('Eau', 'Water'),
        status: 'regional',
        text: b(
          'L’irrigation est fortement recommandée, voire indispensable pour la régularité du rendement ; micro-aspersion ou goutte-à-goutte sont privilégiés. À la plantation, la brochure donne environ 25 litres par arbre, à renouveler en l’absence de pluie 15 jours plus tard.',
          'Irrigation is strongly recommended, and often indispensable for regular yields; micro-sprinklers or drip are preferred. At planting, the brochure gives about 25 litres per tree, repeated after 15 days if there is no rain.'
        ),
        src: ['occitanie-amandier'],
      },
    ],
    region: {
      title: b('Focus Aude / Pouzols-Minervois', 'Aude / Pouzols-Minervois focus'),
      text: b(
        'Les brochures sont des références Occitanie et citent la Chambre d’agriculture de l’Aude parmi leurs partenaires techniques. Elles ne donnent pas de recommandation propre à Pouzols-Minervois : vérifier localement l’altitude, l’exposition au gel et l’accès à l’irrigation avant d’implanter.',
        'The brochures are Occitanie references and name the Aude chamber of agriculture among their technical partners. They do not give a Pouzols-Minervois-specific recommendation: check altitude, frost exposure and irrigation access locally before planting.'
      ),
      src: ['occitanie-amandier', 'bio-occitanie-amandier'],
    },
  },
  {
    id: 'actinidia-deliciosa',
    taxon: 'Actinidia deliciosa',
    taxonomyId: 'actinidia-deliciosa',
    common: b('Kiwi', 'Kiwifruit'),
    summary: b(
      'Liane dioïque à palisser. Les sources donnent des fourchettes selon le système de culture ; les doses de fumier et les densités commerciales ne doivent pas être additionnées.',
      'A dioecious vine to train on a support. Sources give ranges depending on the system; commercial densities and manure rates must not be added together.'
    ),
    facts: [
      {
        id: 'soil',
        label: b('Sol et drainage', 'Soil and drainage'),
        status: 'general',
        text: b(
          'Le GAB/FRAB recommande de décompacter à 40 cm, de faire plusieurs faux semis et d’arracher les vivaces. La fiche Tarn-et-Garonne 2025 précise un sol profond, bien drainé, riche en matière organique, à pH 6–6,5, en évitant les sols calcaires ou trop compacts. Ce sont des références de verger, pas une analyse de la parcelle.',
          'GAB/FRAB recommends decompaction to 40 cm, several false seedbeds and removal of perennial weeds. The 2025 Tarn-et-Garonne sheet specifies a deep, well-drained soil rich in organic matter, at pH 6–6.5, avoiding calcareous or too-compact soils. These are orchard references, not an analysis of the plot.'
        ),
        src: ['gab-kiwi', 'tarn-et-garonne-kiwi'],
      },
      {
        id: 'amendments',
        label: b('Amendements et fumure', 'Amendments and fertility'),
        status: 'general',
        text: b(
          'Le GAB/FRAB donne 50–100 t/ha de compost mûr à la plantation, puis en moyenne 30 t/ha de compost de fumier à l’automne. Tarn-et-Garonne 2025 propose au minimum 40 t/ha de fumier bovin composté localisé sur le rang ; Nouvelle-Aquitaine 2021 place les plants dans des trous de 30–40 cm sur une couche de fumure. Kiwiverse indique 15 kg de compost mûr par plante dans les 20 premiers cm. Ce sont des systèmes différents : ne pas additionner les doses et faire valider la fumure par une analyse de sol.',
          'The GAB/FRAB protocol gives 50–100 t/ha of mature compost at planting, then on average 30 t/ha of manure compost in autumn. Tarn-et-Garonne 2025 proposes at least 40 t/ha of composted bovine manure localized on the row; Nouvelle-Aquitaine 2021 places plants in 30–40 cm holes over a fertility layer. Kiwiverse instead gives 15 kg of mature compost per plant in the top 20 cm. These are different systems: do not add the rates and have fertility checked by a soil analysis.'
        ),
        src: ['gab-kiwi', 'kiwiverse-calendar', 'tarn-et-garonne-kiwi', 'nouvelle-aquitaine-kiwi'],
      },
      {
        id: 'date',
        label: b('Date de plantation', 'Planting date'),
        status: 'general',
        text: b(
          'Nouvelle-Aquitaine 2021 situe la plantation de la fin de l’année à mars-avril selon le matériel végétal choisi. Kiwiverse indique automne ou printemps selon le matériel ; la fiche GAB/FRAB consultée ne donne pas de date. Ce sont des repères de verger, pas une règle propre à l’Aude.',
          'Nouvelle-Aquitaine 2021 places planting from late in the year to March–April depending on the plant material chosen. Kiwiverse indicates autumn or spring depending on the material; the consulted GAB/FRAB sheet gives no date. These are orchard references, not an Aude-specific rule.'
        ),
        src: ['kiwiverse-calendar', 'gab-kiwi', 'nouvelle-aquitaine-kiwi'],
      },
      {
        id: 'density',
        label: b('Plants par hectare', 'Plants per hectare'),
        status: 'general',
        text: b(
          'Kiwiverse annonce 300–800 pieds femelles/ha, avec 1 mâle pour 5–8 femelles. Nouvelle-Aquitaine 2021 donne environ 2 000 plants/ha et une pergola généralement à 6 × 6 m ; le GAB/FRAB donne d’autres distances et 20–25 % de mâles. Ces sources décrivent des systèmes de verger différents : ne pas en déduire une densité unique pour Pouzols.',
          'Kiwiverse states 300–800 female vines/ha, with 1 male for 5–8 females. Nouvelle-Aquitaine 2021 gives about 2,000 plants/ha and a pergola generally at 6 × 6 m; GAB/FRAB gives other distances and 20–25% males. These sources describe different orchard systems: do not derive one density for Pouzols.'
        ),
        src: ['kiwiverse-calendar', 'gab-kiwi', 'nouvelle-aquitaine-kiwi'],
      },
      {
        id: 'spacing',
        label: b('Espacement et palissage', 'Spacing and support'),
        status: 'general',
        text: b(
          'GAB/FRAB : 5–6 m entre rangs et 3–6 m sur la ligne selon le palissage ; en T-bar, 5 m entre rangs et 3–5 m sur le rang ; en pergola, 6 × 6 m. Nouvelle-Aquitaine 2021 confirme une pergola généralement à 6 × 6 m, avec des tournières d’au moins 7 m ; Kiwiverse donne 2,5–6 m sur le rang et 4–6 m entre rangs. Le choix dépend du support et de la récolte.',
          'GAB/FRAB: 5–6 m between rows and 3–6 m in the row depending on the support; T-bar, 5 m between rows and 3–5 m in the row; pergola, 6 × 6 m. Nouvelle-Aquitaine 2021 confirms a pergola generally at 6 × 6 m, with turning areas of at least 7 m; Kiwiverse gives 2.5–6 m in the row and 4–6 m between rows. The choice depends on the support and harvest system.'
        ),
        src: ['gab-kiwi', 'kiwiverse-calendar', 'nouvelle-aquitaine-kiwi'],
      },
      {
        id: 'sex',
        label: b('Mâles et femelles', 'Male and female vines'),
        status: 'general',
        text: b(
          'Actinidia deliciosa est dioïque : il faut des plants mâles et femelles pour les variétés non autofertiles. GAB/FRAB recommande 20–25 % de mâles ; Tarn-et-Garonne 2025 donne 1 mâle pour 6 femelles pour Hayward ; Nouvelle-Aquitaine 2021 donne 1 mâle pour 7 à 10 femelles ; Kiwiverse donne 1 pour 5–8. Les ratios ne sont pas identiques : choisir avec le conseiller et la variété.',
          'Actinidia deliciosa is dioecious: male and female vines are needed for non-self-fertile varieties. GAB/FRAB recommends 20–25% males; Tarn-et-Garonne 2025 gives 1 male for 6 females for Hayward; Nouvelle-Aquitaine 2021 gives 1 male for 7–10 females; Kiwiverse gives 1 for 5–8. The ratios differ: choose with a local adviser and the variety.'
        ),
        src: ['gab-kiwi', 'kiwiverse-calendar', 'tarn-et-garonne-kiwi', 'nouvelle-aquitaine-kiwi'],
      },
      {
        id: 'size',
        label: b('Taille et conduite', 'Pruning and training'),
        status: 'general',
        text: b(
          'Former une charpente sur arceau, tonnelle, pergola ou fil. Le GAB/FRAB recommande de renouveler les pousses latérales en hiver en conservant 3–4 latérales par mètre, de pincer en été, et de raccourcir les pousses vigoureuses à 50–60 cm ; le pied mâle peut être taillé sévèrement après floraison.',
          'Form a framework on an arch, pergola, trellis or wires. GAB/FRAB recommends renewing lateral shoots in winter while keeping 3–4 laterals per metre, pinching in summer, and cutting vigorous shoots back to 50–60 cm; the male vine can be severely pruned after flowering.'
        ),
        src: ['gab-kiwi'],
      },
      {
        id: 'labor',
        label: b('Temps de plantation : main-d’œuvre et mécanisation', 'Planting time: labour and mechanisation'),
        status: 'regional',
        text: b(
          'La plaquette Tarn-et-Garonne 2023 (fiche kiwi T-bar, 5 × 2,5 m, 800 plants/ha) chiffre chaque poste en heures de main-d’œuvre et en heures de mécanisation séparées. Poste « Plantation » : 54 h de main-d’œuvre/ha et 0 h de mécanisation — jalonnage et tuteurage 10 h, plantation (trous + plants) 36 h, protection des troncs 8 h : la plantation y est comptée comme du travail manuel. Des heures machine sont comptées sur d’autres postes : piquets 53 h de MO + 8 h de mécanisation/ha, T-bar 88 h de MO, fils de fer 50 h de MO + 2 h de mécanisation, goutte-à-goutte 40 h de MO, installation d’irrigation 60 h de MO + 12 h de mécanisation. Ce sont les temps d’un verger type de 1 ha du Sud-Ouest, pas un chronométrage de Pouzols.',
          'The 2023 Tarn-et-Garonne cost sheet (kiwi T-bar fiche, 5 × 2.5 m, 800 plants/ha) gives each item in separate labour hours and mechanisation hours. “Planting” item: 54 labour hours/ha and 0 mechanisation hours — staking and tutoring 10 h, planting (holes + plants) 36 h, trunk protection 8 h: planting is counted there as manual work. Machine hours are counted on other items: stakes 53 h labour + 8 h mechanisation/ha, T-bar 88 h labour, wires 50 h labour + 2 h mechanisation, drip irrigation 40 h labour, irrigation installation 60 h labour + 12 h mechanisation. These are the times of a 1 ha model orchard in the South-West, not a timing of Pouzols.'
        ),
        src: ['tarn-et-garonne-couts-2023'],
      },
    ],
    region: {
      title: b('Focus Aude / Pouzols-Minervois', 'Aude / Pouzols-Minervois focus'),
      text: b(
        'Les sources GAB/FRAB sont bretonnes, celles de Tarn-et-Garonne et Nouvelle-Aquitaine sont régionales Sud-Ouest, et Kiwiverse est commerciale. La fiche Tarn-et-Garonne indique 0 % des surfaces AB+conversion en Aude en 2024, sans que cela constitue une recommandation ou une interdiction. Aucun protocole Aude/Pouzols-Minervois n’a été vérifié : gel, vent, eau et calcaire restent à évaluer localement.',
        'GAB/FRAB sources are from Brittany, Tarn-et-Garonne and Nouvelle-Aquitaine sources are regional South-West references, and Kiwiverse is commercial. The Tarn-et-Garonne sheet reports 0% of organic+conversion surfaces in Aude in 2024, which is neither a recommendation nor a prohibition. No Aude/Pouzols-Minervois protocol has been verified: frost, wind, water and lime remain local checks.'
      ),
      src: ['gab-kiwi', 'kiwiverse-calendar', 'tarn-et-garonne-kiwi', 'nouvelle-aquitaine-kiwi'],
    },
  },
  {
    id: 'hippophae-rhamnoides',
    taxon: 'Hippophae rhamnoides',
    taxonomyId: 'hippophae-rhamnoides',
    common: b('Argousier', 'Sea buckthorn'),
    summary: b(
      'Arbuste dioïque, épineux et pionnier. Ecophytopic donne des exemples de densité en PACA, mais aucune densité ou aucun espacement de verger validé pour l’Aude.',
      'A dioecious, thorny pioneer shrub. Ecophytopic gives PACA density examples, but no validated orchard density or spacing for Aude.'
    ),
    facts: [
      {
        id: 'soil',
        label: b('Sol, exposition et drainage', 'Soil, exposure and drainage'),
        status: 'general',
        text: b(
          'PFAF indique que l’argousier réussit sur la plupart des sols, même pauvres, s’ils ne sont pas trop secs ; il apprécie le plein soleil et supporte la sécheresse une fois établi. Ecophytopic précise un sol perméable et bien drainé, de n’importe quel pH, avec une préférence pour les sols sablonneux ou calcaires. Ses nodosités fixent l’azote atmosphérique ; ce ne sont pas des doses de fumure.',
          'PFAF states that sea buckthorn grows in most soils, including poor ones, provided they are not too dry; it needs full sun and tolerates drought once established. Ecophytopic specifies a permeable, well-drained soil of any pH, preferring sandy or calcareous soils. Root nodules fix atmospheric nitrogen; this does not establish a fertilizer rate.'
        ),
        src: ['pfaf-argousier', 'ecophytopic-argousier'],
      },
      {
        id: 'amendments',
        label: b('Amendements', 'Amendments'),
        status: 'gap',
        text: b(
          'Aucun dosage d’amendement ou de fumure n’a été vérifié dans PFAF ou dans la fiche Ecophytopic consultée. La fixation d’azote ne permet pas de déduire qu’il faille fertilier ou non : ne pas inventer de dose.',
          'No amendment or fertilizer rate was verified in the consulted PFAF or Ecophytopic sources. Nitrogen fixation does not establish whether fertilizer is needed: do not invent a rate.'
        ),
        src: ['pfaf-argousier', 'ecophytopic-argousier'],
      },
      {
        id: 'date',
        label: b('Dates liées à la multiplication', 'Propagation dates'),
        status: 'general',
        text: b(
          'PFAF indique un semis au printemps sous châssis, des plants à mettre en place définitive à la fin du printemps, des boutures de bois mi-aoûté en juin/juillet et des rejets à diviser en hiver. Ecophytopic recommande le bouturage pour garantir le sexe et indique un semis tôt au printemps après que les graines se sont flétries. Ce sont des dates de multiplication, pas une date de plantation de verger validée pour l’Aude.',
          'PFAF gives spring sowing in a cold frame, planting out in late spring, half-ripe cuttings in June/July and division of suckers in winter. Ecophytopic recommends cuttings to guarantee sex and early spring sowing after the seeds have dried. These are propagation dates, not a validated orchard planting date for Aude.'
        ),
        src: ['pfaf-argousier', 'ecophytopic-argousier'],
      },
      {
        id: 'density',
        label: b('Plants par hectare', 'Plants per hectare'),
        status: 'general',
        text: b(
          'Ecophytopic donne des exemples de plantations en PACA à 4 × 1,5 m ou 4 × 1 m, soit environ 1 666 à 2 500 plants/ha. Ce sont des exemples régionales, pas une densité Aude validée ; ne pas transposer les densités de l’amandier ou du kiwi.',
          'Ecophytopic gives examples of PACA plantings at 4 × 1.5 m or 4 × 1 m, or about 1,666 to 2,500 plants/ha. These are regional examples, not a validated Aude density; do not transfer almond or kiwifruit densities.'
        ),
        src: ['ecophytopic-argousier'],
      },
      {
        id: 'spacing',
        label: b('Espacement', 'Spacing'),
        status: 'general',
        text: b(
          'Les exemples Ecophytopic en PACA sont 4 × 1,5 m et 4 × 1 m. Ils tiennent compte du port buissonnant et des rejets, mais ne constituent pas un espacement validé pour l’Aude.',
          'The Ecophytopic examples in PACA are 4 × 1.5 m and 4 × 1 m. They account for the bushy habit and suckers, but are not a validated spacing for Aude.'
        ),
        src: ['ecophytopic-argousier'],
      },
      {
        id: 'sex',
        label: b('Mâles et femelles', 'Male and female plants'),
        status: 'general',
        text: b(
          'Ecophytopic précise que l’argousier est dioïque : prévoir 1 pied mâle pour 6 à 9 femelles, les mâles plutôt en pourtour de parcelle car la pollinisation se fait principalement par le vent. Des variétés autofertiles existent ; le bouturage est recommandé pour connaître le sexe du plant.',
          'Ecophytopic specifies that sea buckthorn is dioecious: plan 1 male for 6–9 females, with males preferably around the plot edge because pollination is mainly by wind. Self-fertile varieties exist; cuttings are recommended to know the plant’s sex.'
        ),
        src: ['ecophytopic-argousier'],
      },
      {
        id: 'supplier-plants',
        label: b('Offre de plants identifiables', 'Identifiable plant offer'),
        status: 'supplier',
        text: b(
          'La collection Bairiverse – Econome à Légumes propose des plants d’argousier bio en godet de 9 cm et identifie notamment des fiches Moldovia femelle et mâle, ainsi que Pollmix. Cela documente une offre commerciale de plants identifiables par variété ou sexe ; cela ne fournit ni densité ni protocole de plantation occitan.',
          'The Bairiverse – Econome à Légumes collection offers organic sea buckthorn plants in 9 cm pots and identifies Moldovia female and male listings as well as Pollmix. This documents a commercial offer of plants identifiable by variety or sex; it provides neither an Occitanie density nor a planting protocol.'
        ),
        src: ['bairiverse-argousier'],
      },
      {
        id: 'size',
        label: b('Taille et port', 'Size and habit'),
        status: 'general',
        text: b(
          'PFAF le décrit comme un arbuste décidu, épineux, dioïque et buissonnant, avec un système racinaire traçant et des rejets abondants. Ecophytopic indique un port général de 2–3 m, parfois jusqu’à 10 m, très épineux et touffu ; il recommande une taille légère en août sur le bois de deux ans. Les hauteurs sources ne sont pas harmonisées : ne pas retenir une valeur unique.',
          'PFAF describes a deciduous, thorny, dioecious, bushy shrub with a suckering root system and abundant suckers. Ecophytopic gives a general habit of 2–3 m, sometimes up to 10 m, very thorny and bushy, and recommends light pruning in August on two-year-old wood. Source heights are not harmonized: do not retain one value.'
        ),
        src: ['pfaf-argousier', 'ecophytopic-argousier'],
      },
    ],
    region: {
      title: b('Focus Aude / Pouzols-Minervois', 'Aude / Pouzols-Minervois focus'),
      text: b(
        'PFAF est une base générale et Ecophytopic une fiche technique avec des exemples PACA, pas une source Aude/Pouzols-Minervois. Bairiverse – Econome à Légumes est une source commerciale de plants, pas une référence technique locale. Les densités et espacements cités sont des exemples régionaux, pas des prescriptions locales ; la date de plantation du verger reste à faire valider.',
        'PFAF is a general database and Ecophytopic a technical sheet with PACA examples, not an Aude/Pouzols-Minervois source. Bairiverse – Econome à Légumes is a commercial plant supplier, not a local technical reference. The densities and spacings quoted are regional examples, not local prescriptions; the orchard planting date still needs local validation.'
      ),
      src: ['pfaf-argousier', 'ecophytopic-argousier', 'bairiverse-argousier'],
    },
  },
  {
    id: 'selenicereus-undatus',
    taxon: 'Selenicereus undatus',
    taxonomyId: 'selenicereus-undatus',
    common: b('Pitaya / fruit du dragon', 'Dragon fruit / pitaya'),
    summary: b(
      'Cactus grimpant tropical, souvent vendu sous le synonyme Hylocereus undatus. Les essais en serre méditerranéenne sont comparés aux conseils généraux et commerciaux ; aucune densité de verger ou aucun seuil d’hivernage occitan n’est inventé.',
      'A tropical climbing cactus, often sold under the synonym Hylocereus undatus. Mediterranean greenhouse experiments are compared with general and commercial advice; no Occitanie orchard density or overwintering threshold is invented.'
    ),
    facts: [
      {
        id: 'soil',
        label: b('Substrat et drainage', 'Substrate and drainage'),
        status: 'general',
        text: b(
          'Jardiner Malin recommande un substrat léger et drainant : 2/3 de terreau fin et 1/3 de sable de rivière ou de pouzzolane. Ma Pépinière recommande aussi un mélange drainant en grand pot. Ce sont des conseils généraux, pas une analyse de sol occitane.',
          'Jardiner Malin recommends a light, draining substrate: 2/3 fine compost and 1/3 river sand or pumice. Ma Pépinière also recommends a draining mix in a large pot. These are general tips, not an Occitanie soil analysis.'
        ),
        src: ['jardiner-malin-pitaya', 'ma-pepiniere-pitaya'],
      },
      {
        id: 'date',
        label: b('Dates et hivernage', 'Dates and overwintering'),
        status: 'general',
        text: b(
          'Jardiner Malin installe le pot dehors de mai à septembre et exige un hivernage à l’abri du gel, avec au moins 10 °C en hiver ; Ma Pépinière indique également un hivernage hors gel. Aucune date de plantation en pleine terre occitane n’a été validée.',
          'Jardiner Malin puts the pot outside from May to September and requires frost-free overwintering with at least 10 °C in winter; Ma Pépinière also indicates frost-free overwintering. No Occitanie outdoor planting date has been validated.'
        ),
        src: ['jardiner-malin-pitaya', 'ma-pepiniere-pitaya'],
      },
      {
        id: 'exposure',
        label: b('Exposition', 'Exposure'),
        status: 'general',
        text: b(
          'Jardiner Malin décrit une exposition ensoleillée à mi-ombre lumineuse ; dans le Sud ou pendant les fortes chaleurs, une mi-ombre claire limite les brûlures des tiges. Le pot peut sortir de mai à septembre, puis doit être rentré.',
          'Jardiner Malin describes sunny to light-shade exposure; in the South or during strong heat, light shade limits stem scorch. The pot can go outside from May to September, then must be brought in.'
        ),
        src: ['jardiner-malin-pitaya'],
      },
      {
        id: 'support',
        label: b('Support et port', 'Support and habit'),
        status: 'supplier',
        text: b(
          'Ma Pépinière décrit des tiges grimpantes pouvant atteindre plusieurs mètres et recommande un grand pot avec un solide tuteur. C’est une recommandation commerciale de fournisseur, pas un essai de conduite locale.',
          'Ma Pépinière describes climbing stems reaching several metres and recommends a large pot with a sturdy support. This is a commercial supplier recommendation, not a local trial.'
        ),
        src: ['ma-pepiniere-pitaya'],
      },
      {
        id: 'water',
        label: b('Eau', 'Water'),
        status: 'general',
        text: b(
          'Jardiner Malin insiste sur un substrat très aéré et l’absence d’humidité stagnante ; en hiver, il réduit fortement les arrosages tout en maintenant une légère humidification mensuelle. Ne pas transposer ces doses à une plantation en pleine terre sans source locale.',
          'Jardiner Malin stresses a very aerated substrate and no stagnant moisture; in winter it greatly reduces watering while keeping slight monthly moisture. Do not transfer these rates to outdoor planting without a local source.'
        ),
        src: ['jardiner-malin-pitaya'],
      },
      {
        id: 'density',
        label: b('Plants par hectare et espacement', 'Plants per hectare and spacing'),
        status: 'gap',
        text: b(
          'Aucune densité de verger ou aucun espacement fiable pour l’Occitanie n’a été vérifié. Ne pas transposer les densités du kiwi ou de l’argousier : les sources consultées décrivent plutôt une culture en pot ou sous abri.',
          'No reliable orchard density or spacing for Occitanie has been verified. Do not transfer kiwifruit or sea buckthorn densities: the consulted sources describe pot or sheltered cultivation rather than an orchard.'
        ),
        src: ['jardiner-malin-pitaya'],
      },
      {
        id: 'pollination',
        label: b('Pollinisation', 'Pollination'),
        status: 'supplier',
        text: b(
          'Ma Pépinière décrit Selenicereus undatus comme autofertile et indique qu’une pollinisation manuelle le soir améliore nettement la fructification. Cette affirmation commerciale n’est pas présentée comme un résultat d’essai occitan.',
          'Ma Pépinière describes Selenicereus undatus as self-fertile and says evening hand pollination greatly improves fruit set. This commercial statement is not presented as an Occitanie trial result.'
        ),
        src: ['ma-pepiniere-pitaya'],
      },
      {
        id: 'technical-soil',
        label: b('Sources techniques : sol', 'Technical sources: soil'),
        status: 'general',
        text: b(
          'Les sources techniques ne décrivent pas un sol unique : l’extension de Guam recommande des sols fertiles et bien drainés ; l’essai d’Almería 2025 a utilisé un sol sableux-argileux (46,4 % de sable, 20,6 % de limons, 33,0 % d’argile), la plupart des racines étant dans les 40 premiers cm ; l’essai italien en serre utilise de la pumice, de la perlite et un mélange tourbe/perlite. La revue ibérique 2026 recommande un sol sableux-limoneux bien drainé, un pH de 5,5 à 7,0, et déconseille les sols lourds, les zones engorgées et une salinité supérieure à 4 dS/m. Ce sont des contextes de culture différents, pas une analyse de Pouzols.',
          'The technical sources do not describe one soil: Guam Extension recommends fertile, well-drained soils; the 2025 Almería trial used sandy-clay loam (46.4% sand, 20.6% silt, 33.0% clay), with most roots in the top 40 cm; the Italian greenhouse trial used pumice, perlite and a peat:perlite mix. The 2026 Iberian review recommends well-drained sandy-loam soil, pH 5.5–7.0, and advises against heavy soils, waterlogged areas and salinity above 4 dS/m. These are different growing contexts, not a soil analysis for Pouzols.'
        ),
        src: ['uog-dragon-fruit', 'mdpi-spain-pitaya', 'mdpi-italy-pitaya', 'mdpi-iberia-pitaya'],
      },
      {
        id: 'technical-density',
        label: b('Sources techniques : densité et palissage', 'Technical sources: density and support'),
        status: 'general',
        text: b(
          'Exemples de systèmes, pas une densité unique : Guam recommande 9–15 pieds entre plants et rangs (environ 2,7–4,6 m) ; l’essai espagnol utilise deux rangs à 50 cm de distance dans chaque mur et des plants à 1 m dans la ligne, en double rideau ; la fiche ASSOFWI indique 3 m ou plus entre rangs et 80 cm sur le rang, avec aussi un schéma de 2,5 × 3 m et 3 boutures par support. Ces dispositifs ne sont pas transposables tels quels à l’Occitanie.',
          'Examples of systems, not a single density: Guam recommends 9–15 ft between plants and rows (about 2.7–4.6 m); the Spanish trial uses two rows 50 cm apart within each wall and plants 1 m apart in the row, in a double-curtain system; the ASSOFWI sheet indicates 3 m or more between rows and 80 cm in the row, and also shows a 2.5 × 3 m diagram with 3 cuttings per support. These systems are not directly transferable to Occitanie.'
        ),
        src: ['uog-dragon-fruit', 'mdpi-spain-pitaya', 'assofwi-pitaya'],
      },
      {
        id: 'technical-fertilizer',
        label: b('Sources techniques : fertigation', 'Technical sources: fertigation'),
        status: 'general',
        text: b(
          'Les recommandations chiffrées divergent : l’essai d’Almería 2025 applique 300 unités d’azote, 600 de phosphore et 900 de potassium par an, proportionnellement à 4 200–4 500 m³/ha d’eau de goutte-à-goutte ; l’essai d’Almería 2022 rapporte 146 UF d’azote, 100 UF de phosphore et 470 UF de potassium pour environ 3 000 m³/ha d’irrigation ; Guam recommande 1–1,5 once d’NPK au ratio 1:1:2 tous les 4 mois ; Ma Pépinière reste commerciale avec un engrais pauvre en azote au printemps et en été. Ne pas additionner ni transposer ces doses.',
          'The numerical recommendations differ: the 2025 Almería trial applies 300 units of nitrogen, 600 of phosphorus and 900 of potassium per year, proportional to 4,200–4,500 m³/ha of drip irrigation water; the 2022 Almería trial reports 146 UF of nitrogen, 100 UF of phosphorus and 470 UF of potassium for about 3,000 m³/ha of irrigation; Guam recommends 1–1.5 oz of 1:1:2 NPK every 4 months; Ma Pépinière remains a commercial low-nitrogen spring/summer recommendation. Do not add or transfer these rates.'
        ),
        src: ['mdpi-spain-pitaya', 'mdpi-pruning-pitaya', 'uog-dragon-fruit', 'ma-pepiniere-pitaya'],
      },
      {
        id: 'technical-pruning',
        label: b('Sources techniques : taille', 'Technical sources: pruning'),
        status: 'general',
        text: b(
          'Les sources techniques décrivent des conduites différentes : Guam recommande une taille initiale pour favoriser la croissance verticale, puis l’élimination des tiges mortes et une taille sélective pour la circulation de l’air ; l’essai d’Almería 2022 trouve une floraison sept fois moins élevée avec la taille à coursons et 8 % de pousses nouvelles de plus avec la taille à canne que le témoin ; l’essai d’Almería 2025 ne trouve pas d’effet cohérent et significatif de la taille en janvier plutôt qu’en mars sur la floraison, les fruits ou le rendement ; l’essai italien utilise la taille pour conduire les tiges sur les supports. Ma Pépinière recommande aussi de pincer l’extrémité, mais cette recommandation est commerciale.',
          'The technical sources describe different management: Guam recommends initial pruning to encourage vertical growth, then removal of dead stems and selective pruning for airflow; the 2022 Almería trial found seven times less flowering with spur pruning and 8% more new shoots with cane pruning than the control; the 2025 Almería trial finds no consistent, significant effect of January rather than March pruning on flowering, fruit or yield; the Italian trial uses pruning to train stems on supports. Ma Pépinière also recommends pinching the tip, but that is a commercial recommendation.'
        ),
        src: ['uog-dragon-fruit', 'mdpi-pruning-pitaya', 'mdpi-spain-pitaya', 'mdpi-italy-pitaya', 'ma-pepiniere-pitaya'],
      },
      {
        id: 'technical-pollination',
        label: b('Sources techniques : pollinisation', 'Technical sources: pollination'),
        status: 'general',
        text: b(
          'Les sources scientifiques nuancent l’autofertilité : l’essai italien 2020 trouve les deux clones auto-compatibles en pollinisation manuelle, avec des fruits plus gros en croisé ; l’essai espagnol 2025 décrit ‘Korean White’ comme partiellement auto-compatible mais nécessitant une pollinisation manuelle en l’absence de pollinisateurs naturels et à cause de la séparation spatiale des étamines et du stigmate ; la fiche ASSOFWI 2013 parle d’auto-incompatibilité entre variétés. Ma Pépinière affirme l’autofertilité : ces affirmations ne sont pas interchangeables.',
          'The scientific sources nuance self-fertility: the 2020 Italian trial finds both clones self-compatible under hand pollination, with larger fruit after crossing; the 2025 Spanish trial describes ‘Korean White’ as partially self-compatible but requiring hand pollination without natural pollinators and because of spatial separation of anthers and stigma; the 2013 ASSOFWI sheet describes inter-variety self-incompatibility. Ma Pépinière asserts self-fertility: these claims are not interchangeable.'
        ),
        src: ['mdpi-italy-pitaya', 'mdpi-spain-pitaya', 'assofwi-pitaya', 'ma-pepiniere-pitaya'],
      },
      {
        id: 'technical-climate',
        label: b('Sources techniques : climat expérimental', 'Technical sources: experimental climate'),
        status: 'general',
        text: b(
          'Contexte expérimental, pas seuil universel : Guam situe l’optimum tropical/subtropical à 65–77 °F (18–25 °C) et tolère des chaleurs sous 100 °F ; l’essai d’Almería 2025 rapporte des hivers trop froids pour stimuler la reprise, avec une température de base précise encore à déterminer et des valeurs de 29/19 °C citées comme minimum possible pour l’émergence des bourgeons chez les pitayas à chair blanche. La revue ibérique 2026 déconseille d’implanter en pleine terre dans les zones exposées au gel. Cela ne valide ni 0 °C, ni 5 °C, ni 10 °C comme règle occitane.',
          'Experimental context, not a universal threshold: Guam places the tropical/subtropical optimum at 65–77 °F (18–25 °C) and tolerates temperatures below 100 °F; the 2025 Almería trial reports winters too cold to stimulate regrowth, with a precise base temperature still under study and 29/19 °C cited as a possible minimum for reproductive bud emergence in white-fleshed pitaya. The 2026 Iberian review advises against open-field planting in frost-prone areas. This validates neither 0 °C, 5 °C nor 10 °C as an Occitanie rule.'
        ),
        src: ['uog-dragon-fruit', 'mdpi-spain-pitaya', 'mdpi-iberia-pitaya', 'jardiner-malin-pitaya', 'ma-pepiniere-pitaya'],
      },
    ],
    region: {
      title: b('Focus Aude / Pouzols-Minervois', 'Aude / Pouzols-Minervois focus'),
      text: b(
        'Des essais scientifiques en Italie (2020) et dans le sud-est de l’Espagne (2022 et 2025), ainsi qu’une revue ibérique 2026, ont été ajoutés pour comparer substrats, fertigation, palissage, pollinisation et taille. Ils ne constituent pas un protocole de pleine terre occitan : les sources générales et commerciales restent distinctes, et les seuils d’hivernage, doses et densités divergent. Ne pas en déduire une implantation en pleine terre à Pouzols.',
        'Scientific trials in Italy (2020) and southeastern Spain (2022 and 2025), plus a 2026 Iberian review, have been added to compare substrates, fertigation, training, pollination and pruning. They are not an Occitanie open-field protocol: general and commercial sources remain distinct, and overwintering thresholds, rates and densities differ. Do not infer an outdoor planting at Pouzols.'
      ),
      src: ['jardiner-malin-pitaya', 'ma-pepiniere-pitaya', 'uog-dragon-fruit', 'assofwi-pitaya', 'mdpi-italy-pitaya', 'mdpi-pruning-pitaya', 'mdpi-spain-pitaya', 'mdpi-iberia-pitaya'],
    },
  },
];
