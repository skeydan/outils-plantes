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
        'La brochure est une référence Occitanie et cite la Chambre d’agriculture de l’Aude parmi ses partenaires techniques. Elle ne donne pas de recommandation propre à Pouzols-Minervois : vérifier localement l’altitude, l’exposition au gel et l’accès à l’irrigation avant d’implanter.',
        'The brochure is an Occitanie reference and names the Aude chamber of agriculture among its technical partners. It does not give a Pouzols-Minervois-specific recommendation: check altitude, frost exposure and irrigation access locally before planting.'
      ),
      src: ['occitanie-amandier'],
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
          'Le GAB/FRAB recommande de décompacter à 40 cm, de faire plusieurs faux semis et d’arracher les vivaces. Le kiwi préfère les sols filtrants et profonds, à pH neutre à légèrement acide ; il est sensible aux fortes teneurs en calcaire et à une parcelle qui retient l’eau au printemps.',
          'GAB/FRAB recommends decompaction to 40 cm, several false seedbeds and removal of perennial weeds. Kiwifruit prefers free-draining, deep soils at neutral to slightly acidic pH; it is sensitive to high lime contents and to plots that retain water in spring.'
        ),
        src: ['gab-kiwi'],
      },
      {
        id: 'amendments',
        label: b('Amendements et fumure', 'Amendments and fertility'),
        status: 'general',
        text: b(
          'Le protocole GAB/FRAB donne 50–100 t/ha de compost mûr à la plantation, puis en moyenne 30 t/ha de compost de fumier à l’automne ; les apports de printemps se font selon analyse. Le fournisseur Kiwiverse indique plutôt 15 kg de compost mûr par plante incorporés dans les 20 premiers cm. Ce sont deux recommandations différentes : ne pas les additionner et faire valider la dose par une analyse de sol.',
          'The GAB/FRAB protocol gives 50–100 t/ha of mature compost at planting, then on average 30 t/ha of manure compost in autumn; spring applications are based on analysis. Kiwiverse instead gives 15 kg of mature compost per plant incorporated in the top 20 cm. These are different recommendations: do not add them and have the rate checked by a soil analysis.'
        ),
        src: ['gab-kiwi', 'kiwiverse-calendar'],
      },
      {
        id: 'date',
        label: b('Date de plantation', 'Planting date'),
        status: 'supplier',
        text: b(
          'Kiwiverse indique une plantation en automne ou au printemps selon le matériel végétal choisi. La fiche GAB/FRAB consultée ne donne pas de date de plantation ; ce repère est donc une recommandation commerciale, pas une règle régionale.',
          'Kiwiverse indicates planting in autumn or spring depending on the plant material chosen. The consulted GAB/FRAB sheet gives no planting date; this is therefore a commercial recommendation, not a regional rule.'
        ),
        src: ['kiwiverse-calendar', 'gab-kiwi'],
      },
      {
        id: 'density',
        label: b('Plants par hectare', 'Plants per hectare'),
        status: 'supplier',
        text: b(
          'Kiwiverse annonce 300–800 pieds femelles/ha, avec 1 mâle pour 5–8 femelles (100–160 mâles/ha). Le GAB/FRAB donne plutôt des distances et une proportion de 20–25 % de plants mâles, sans densité unique. Les deux sources ne définissent pas le même verger : ne pas en déduire un chiffre unique.',
          'Kiwiverse states 300–800 female vines/ha, with 1 male for 5–8 females (100–160 males/ha). GAB/FRAB instead gives distances and 20–25% male plants, without a single density. The two sources do not describe the same orchard: do not derive one figure.'
        ),
        src: ['kiwiverse-calendar', 'gab-kiwi'],
      },
      {
        id: 'spacing',
        label: b('Espacement et palissage', 'Spacing and support'),
        status: 'general',
        text: b(
          'GAB/FRAB : 5–6 m entre rangs et 3–6 m sur la ligne selon le palissage ; en T-bar, 5 m entre rangs et 3–5 m sur le rang ; en pergola, 6 × 6 m. Kiwiverse donne 2,5–6 m sur le rang et 4–6 m entre rangs. Le choix dépend du support et de la récolte.',
          'GAB/FRAB: 5–6 m between rows and 3–6 m in the row depending on the support; T-bar, 5 m between rows and 3–5 m in the row; pergola, 6 × 6 m. Kiwiverse gives 2.5–6 m in the row and 4–6 m between rows. The choice depends on the support and harvest system.'
        ),
        src: ['gab-kiwi', 'kiwiverse-calendar'],
      },
      {
        id: 'sex',
        label: b('Mâles et femelles', 'Male and female vines'),
        status: 'general',
        text: b(
          'Actinidia deliciosa est dioïque : il faut des plants mâles et femelles pour la production de fruits avec des variétés non autofertiles. Le GAB/FRAB recommande 20–25 % de plants mâles ; Kiwiverse donne 1 mâle pour 5–8 femelles.',
          'Actinidia deliciosa is dioecious: male and female vines are needed for fruit with non-self-fertile varieties. GAB/FRAB recommends 20–25% male vines; Kiwiverse gives 1 male for 5–8 females.'
        ),
        src: ['gab-kiwi', 'kiwiverse-calendar'],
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
    ],
    region: {
      title: b('Focus Aude / Pouzols-Minervois', 'Aude / Pouzols-Minervois focus'),
      text: b(
        'Les sources citées sont bretonnes, générales ou commerciales ; aucune recommandation Aude/Pouzols-Minervois n’a été vérifiée. Le gel, le vent et la teneur en calcaire sont à évaluer sur la parcelle avec un conseiller local.',
        'The cited sources are from Brittany, general references or commercial pages; no Aude/Pouzols-Minervois recommendation has been verified. Frost, wind and lime content must be assessed on the plot with a local adviser.'
      ),
      src: ['gab-kiwi', 'kiwiverse-calendar'],
    },
  },
  {
    id: 'hippophae-rhamnoides',
    taxon: 'Hippophae rhamnoides',
    taxonomyId: 'hippophae-rhamnoides',
    common: b('Argousier', 'Sea buckthorn'),
    summary: b(
      'Arbuste dioïque, épineux et pionnier. Les informations générales sont disponibles, mais les sources consultées ne donnent pas de densité ou d’espacement de verger fiable pour l’Aude.',
      'A dioecious, thorny pioneer shrub. General information is available, but the consulted sources do not give a reliable orchard density or spacing for Aude.'
    ),
    facts: [
      {
        id: 'soil',
        label: b('Sol, exposition et drainage', 'Soil, exposure and drainage'),
        status: 'general',
        text: b(
          'PFAF indique que l’argousier réussit sur la plupart des sols, même pauvres, s’ils ne sont pas trop secs ; il apprécie le plein soleil, les sols sableux et supporte la sécheresse une fois établi. Ses nodosités racinaires fixent l’azote atmosphérique et il produit de nombreux rejets. Cette fiche est une base secondaire avec références, pas une recommandation locale.',
          'PFAF states that sea buckthorn grows in most soils, including poor ones, provided they are not too dry; it needs full sun, likes sandy soils and tolerates drought once established. Root nodules fix atmospheric nitrogen and it produces many suckers. This is a secondary database with references, not a local recommendation.'
        ),
        src: ['pfaf-argousier'],
      },
      {
        id: 'amendments',
        label: b('Amendements', 'Amendments'),
        status: 'gap',
        text: b(
          'Aucun dosage d’amendement ou de fumure n’a été vérifié dans les sources consultées. La fixation d’azote ne permet pas de déduire qu’il faille fertilier ou non : ne pas inventer de dose.',
          'No amendment or fertilizer rate was verified in the consulted sources. Nitrogen fixation does not establish whether fertilizer is needed: do not invent a rate.'
        ),
        src: ['pfaf-argousier'],
      },
      {
        id: 'date',
        label: b('Dates liées à la multiplication', 'Propagation dates'),
        status: 'general',
        text: b(
          'PFAF indique un semis au printemps sous châssis, des plants à mettre en place définitive à la fin du printemps, des boutures de bois mi-aoûté en juin/juillet et des rejets à diviser en hiver. Ce sont des dates de multiplication, pas une date de plantation de verger validée pour l’Aude.',
          'PFAF gives spring sowing in a cold frame, planting out in late spring, half-ripe cuttings in June/July and division of suckers in winter. These are propagation dates, not a validated orchard planting date for Aude.'
        ),
        src: ['pfaf-argousier'],
      },
      {
        id: 'density',
        label: b('Plants par hectare', 'Plants per hectare'),
        status: 'gap',
        text: b(
          'Aucune densité en plants/ha n’a été trouvée dans les sources consultées. Ne pas transposer les densités de l’amandier ou du kiwi à l’argousier.',
          'No plants-per-hectare density was found in the consulted sources. Do not transfer the almond or kiwifruit densities to sea buckthorn.'
        ),
        src: ['pfaf-argousier'],
      },
      {
        id: 'spacing',
        label: b('Espacement', 'Spacing'),
        status: 'gap',
        text: b(
          'Aucun espacement de plantation n’a été vérifié dans les sources consultées. La taille et les rejets doivent être pris en compte, mais ils ne suffisent pas à calculer une distance sans source.',
          'No planting spacing was verified in the consulted sources. Size and suckering must be considered, but they are not enough to calculate a distance without a source.'
        ),
        src: ['pfaf-argousier'],
      },
      {
        id: 'size',
        label: b('Taille et port', 'Size and habit'),
        status: 'general',
        text: b(
          'PFAF le décrit comme un arbuste décidu, épineux, dioïque et buissonnant, avec un système racinaire traçant et des rejets abondants. Sa fiche contient des fourchettes de hauteur non harmonisées ; aucune hauteur unique n’est retenue ici.',
          'PFAF describes a deciduous, thorny, dioecious, bushy shrub with a suckering root system and abundant suckers. Its sheet contains inconsistent height ranges; no single height is retained here.'
        ),
        src: ['pfaf-argousier'],
      },
    ],
    region: {
      title: b('Focus Aude / Pouzols-Minervois', 'Aude / Pouzols-Minervois focus'),
      text: b(
        'Aucune source Aude/Pouzols-Minervois n’a été trouvée dans les documents consultés. Les indications ci-dessus sont générales ; densité, espacement et date de plantation locale restent à faire valider par une source technique régionale.',
        'No Aude/Pouzols-Minervois source was found in the consulted documents. The information above is general; density, spacing and local planting date still need validation by a regional technical source.'
      ),
      src: ['pfaf-argousier'],
    },
  },
];
