// Cuttings and layering: cutting types, success factors, layering methods,
// species protocols, common confusions and sourced practical cautions.
// References are listed in sources.js.

export const CUT_TYPES = [
  {
    id: 'soft',
    name: { en: 'Softwood cutting', fr: 'Bouture herbacée' },
    short: { en: 'Tender current-year shoot, in leaf', fr: 'Pousse tendre de l’année, feuillée' },
    when: { en: 'Late spring to early summer, while the shoot is still growing.', fr: 'Fin printemps au début de l’été, tant que la pousse grandit encore.' },
    detail: {
      en: 'The most demanding and the fastest. The stem is soft, the leaves lose water quickly, so it needs mist, shade and a drained medium. Roots form in two to six weeks. One half-leaf is often enough: more leaf means more water loss.',
      fr: 'La plus exigeante et la plus rapide. La tige est tendre, les feuilles perdent vite leur eau : il faut de la brumisation, de l’ombre et un substrat drainant. Les racines viennent en deux à six semaines. Une demi-feuille suffit souvent : plus de feuilles signifie plus de perte d’eau.',
    },
    src: ['rhs-softwood', 'hartmann2011'],
  },
  {
    id: 'semi',
    name: { en: 'Semi-hardwood cutting', fr: 'Bouture semi-aoûtée' },
    short: { en: 'Current-year shoot beginning to harden, in leaf', fr: 'Pousse de l’année qui commence à durcir, feuillée' },
    when: { en: 'Late summer to early autumn, after the first growth has hardened.', fr: 'Fin été au début de l’automne, après durcissement de la première pousse.' },
    detail: {
      en: 'The workhorse of woody plants. The base is firm, the tip still flexible; leaves are kept but reduced. It roots under mist or a plastic cover in four to ten weeks, depending on the species and on bottom heat.',
      fr: 'La méthode de base des ligneux. La base est ferme, le sommet encore souple ; on garde des feuilles, réduites. L’enracinement se fait sous brumisation ou sous film plastique en quatre à dix semaines, selon l’espèce et la chaleur de fond.',
    },
    src: ['rhs-semi', 'hartmann2011'],
  },
  {
    id: 'hard',
    name: { en: 'Hardwood cutting', fr: 'Bouture aoûtée (bois dormant)' },
    short: { en: 'Mature leafless shoot taken in dormancy', fr: 'Pousse mûre sans feuilles, prélevée en repos' },
    when: { en: 'Late autumn to late winter, on dormant wood.', fr: 'Fin automne à fin hiver, sur bois dormant.' },
    detail: {
      en: 'The simplest: no mist, no leaves, often outdoors or in a cold frame. The cutting lives on its reserves and roots slowly, usually in spring. Length, number of buds and planting depth matter more than hormone. “Aoûtée” names the hardened wood, not the month of August.',
      fr: 'La plus simple : pas de brumisation, pas de feuilles, souvent en pleine terre ou sous châssis froid. La bouture vit sur ses réserves et s’enracine lentement, au printemps. Longueur, nombre de bourgeons et profondeur de plantation comptent plus que l’hormone. « Aoûtée » désigne le bois durci, pas le mois d’août.',
    },
    src: ['rhs-hardwood', 'hartmann2011'],
  },
  {
    id: 'root',
    name: { en: 'Root cutting', fr: 'Bouture de racine' },
    short: { en: 'Fragment of root that shoots and roots', fr: 'Fragment de racine qui émet tiges et racines' },
    when: { en: 'Dormant season, autumn to late winter.', fr: 'Repos végétatif, automne à fin hiver.' },
    detail: {
      en: 'For plants that naturally sucker: raspberry, blackberry, some Prunus and Hippophae. Roots 5–15 cm long and 5–10 mm thick are placed horizontally or vertically in a light medium. Shoots appear in spring; a piece with the wrong polarity can stay silent or grow upside down.',
      fr: 'Pour les plantes qui drageonnent naturellement : framboisier, ronce, certains Prunus et Hippophae. Des racines de 5–15 cm et 5–10 mm sont posées horizontalement ou verticalement dans un substrat léger. Les pousses sortent au printemps ; un fragment mal orienté peut rester muet ou pousser à l’envers.',
    },
    src: ['rhs-root', 'hartmann2011'],
  },
  {
    id: 'segment',
    name: { en: 'Stem-segment cutting', fr: 'Bouture de segment de tige' },
    short: { en: 'Cactus cladode left to callus, then planted', fr: 'Cladode de cactus laissé à cicatriser, puis planté' },
    when: { en: 'Warm season, at least six weeks before cold nights.', fr: 'Saison chaude, au moins six semaines avant les nuits froides.' },
    detail: {
      en: 'Used for cacti and succulents such as Selenicereus. The cut end dries and forms a corky callus for five to eight days; planting a fresh, wet wound invites rot. The segment is planted upright, a few centimetres deep, in a very open mix.',
      fr: 'Pour les cactus et succulentes comme Selenicereus. La coupe sèche et forme un cal cicatriciel en cinq à huit jours ; planter une blessure fraîche invite la pourriture. Le segment est planté debout, sur quelques centimètres, dans un mélange très ouvert.',
    },
    src: ['ctahr-pitaya', 'kakade2019'],
  },
];

export const FACTORS = [
  {
    id: 'stock',
    title: { en: 'The mother plant decides first', fr: 'La plante mère décide d’abord' },
    body: {
      en: 'Juvenile, vigorous, well-fed and disease-free stock roots far better than old, flowering or stressed wood. In trifoliate orange, cuttings from 1–2-year-old trees rooted 100 %, those from 15–25-year-old trees 0 %. Take cuttings from the lower, shaded parts of the plant when you can: they are less mature.',
      fr: 'Un pied jeune, vigoureux, bien nourri et sain s’enracine bien mieux qu’un bois vieux, fleuri ou stressé. Chez le poncire, les boutures d’arbres de 1–2 ans ont raciné à 100 %, celles d’arbres de 15–25 ans à 0 %. Prélever si possible sur les parties basses et ombragées : elles sont moins mûres.',
    },
    src: ['bhusal2003', 'hartmann2011'],
  },
  {
    id: 'cut',
    title: { en: 'Cut below a node, wound the base', fr: 'Couper sous un nœud, blesser la base' },
    body: {
      en: 'Roots arise most easily at the node and at a wound. A clean cut just below a node, a slanted base for more surface, and a light vertical wound on hard cuttings all help. A blunt blade crushes the vessels and rots.',
      fr: 'Les racines naissent plus facilement au nœud et à une blessure. Une coupe nette juste sous un nœud, une base en biseau pour plus de surface et une légère entaille verticale sur les boutures dures aident. Une lame émoussée écrase les vaisseaux et fait pourrir la base.',
    },
    src: ['rhs-semi', 'ncsu-cuttings'],
  },
  {
    id: 'auxin',
    title: { en: 'Auxin helps, it does not decide', fr: 'L’auxine aide, elle ne décide pas' },
    body: {
      en: 'IBA (AIB in French) and NAA (ANA) promote roots, but a cutting with no reserves, taken at the wrong time, will not root because of a powder. More is not better: excess auxin causes callus, necrosis or a few thick roots. Follow the label; a quick dip of five seconds is not a soak.',
      fr: 'L’AIB (IBA) et l’ANA (NAA) favorisent les racines, mais une bouture sans réserves, prélevée au mauvais moment, ne racinera pas grâce à une poudre. Plus n’est pas mieux : l’excès d’auxine provoque du cal, des nécroses ou quelques grosses racines. Suivre l’étiquette ; un trempage rapide de cinq secondes n’est pas un bain.',
    },
    src: ['hartmann2011', 'ncsu-cuttings'],
  },
  {
    id: 'water',
    title: { en: 'Keep the air humid, the medium drained', fr: 'Air humide, substrat drainé' },
    body: {
      en: 'A cutting without roots cannot replace the water its leaves lose. Mist, a plastic dome or a shaded frame keeps the air near saturation. The medium must still drain: a waterlogged base dies before it roots. Reduce the leaf area instead of sealing the bag tighter.',
      fr: 'Une bouture sans racines ne peut pas remplacer l’eau perdue par ses feuilles. Brumisation, cloche plastique ou châssis ombragé maintiennent l’air proche de la saturation. Le substrat doit pourtant drainer : une base noyée meurt avant de raciner. Réduire la surface foliaire plutôt que fermer le sac davantage.',
    },
    src: ['rhs-softwood', 'ncsu-cuttings'],
  },
  {
    id: 'heat',
    title: { en: 'Warm the base, light the leaves', fr: 'Chauffer la base, éclairer les feuilles' },
    body: {
      en: 'Bottom heat of 20–25 °C speeds rooting while the air stays cooler, which limits rot and leaf loss. Leaves need light to make the sugars roots will use, but direct sun overheats a closed frame. Shade the frame, not the whole room.',
      fr: 'Une chaleur de fond de 20–25 °C accélère l’enracinement tandis que l’air reste plus frais, ce qui limite pourriture et perte de feuilles. Les feuilles ont besoin de lumière pour fabriquer les sucres que les racines utiliseront, mais le soleil direct surchauffe un châssis fermé. Ombrer le châssis, pas la pièce entière.',
    },
    src: ['hartmann2011', 'rhs-semi'],
  },
  {
    id: 'after',
    title: { en: 'Harden off before potting on', fr: 'Endurcir avant le rempotage' },
    body: {
      en: 'Roots formed under mist are soft and break easily. Open the cover gradually over one to two weeks, reduce mist, then lift the cutting by sliding a knife under it, never by pulling. A cutting that resists a gentle tug is not necessarily ready: check for roots.',
      fr: 'Les racines formées sous brumisation sont tendres et cassent facilement. Ouvrir la protection progressivement en une à deux semaines, réduire la brumisation, puis soulever la bouture avec une lame glissée dessous, jamais en tirant. Une bouture qui résiste à une traction douce n’est pas forcément prête : vérifier les racines.',
    },
    src: ['ncsu-cuttings', 'rhs-softwood'],
  },
];

export const LAYERS = [
  {
    id: 'simple',
    name: { en: 'Simple layering', fr: 'Marcottage simple' },
    body: {
      en: 'A flexible low shoot is wounded, bent into a 10–15 cm trench, pegged and covered, tip out of the soil. It stays attached to the mother plant, so it never lacks water. Roots in six to twelve months; sever once the layer has its own roots.',
      fr: 'Une pousse basse et souple est blessée, couchée dans une tranchée de 10–15 cm, fixée et recouverte, la pointe hors terre. Elle reste attachée à la plante mère et ne manque donc jamais d’eau. Racines en six à douze mois ; séparer quand la marcotte a ses propres racines.',
    },
    src: ['rhs-layering', 'ncsu-layering'],
  },
  {
    id: 'tip',
    name: { en: 'Tip layering', fr: 'Marcottage par pointe' },
    body: {
      en: 'The method for brambles. In late summer, bury the tip of a long cane 7–10 cm deep and peg it. The tip roots during autumn and winter; cut the cane behind the new plant in spring and replant it.',
      fr: 'La méthode des ronces. En fin d’été, enterrer la pointe d’une longue canne à 7–10 cm et la fixer. La pointe s’enracine en automne-hiver ; couper la canne derrière le nouveau pied au printemps et le replanter.',
    },
    src: ['rhs-layering', 'rhs-blackberries'],
  },
  {
    id: 'air',
    name: { en: 'Air layering', fr: 'Marcottage aérien' },
    body: {
      en: 'For a branch that cannot reach the ground. Remove a ring of bark 2–4 cm wide, scrape the cambium, apply auxin, wrap the wound in moist sphagnum or peat, then in opaque film tied at both ends. Roots appear in two to six months; sever below the ball when it is well filled.',
      fr: 'Pour une branche qui ne peut pas atteindre le sol. Retirer un anneau d’écorce de 2–4 cm, gratter le cambium, appliquer de l’auxine, entourer la blessure de sphaigne ou de tourbe humide, puis d’un film opaque ficelé aux deux bouts. Les racines apparaissent en deux à six mois ; sectionner sous la motte quand elle est bien remplie.',
    },
    src: ['rhs-airlayer', 'tamu-airlayer'],
  },
  {
    id: 'mound',
    name: { en: 'Mound layering (stooling)', fr: 'Marcottage en butte' },
    body: {
      en: 'The mother plant is cut back hard in winter; in spring, soil or compost is mounded over the new shoots. Each shoot roots at its base. Used for Ribes and rootstocks; it produces several plants from one stock plant.',
      fr: 'La plante mère est rabattue court en hiver ; au printemps, terre ou compost est buté sur les nouvelles pousses. Chaque pousse s’enracine à sa base. Employé pour les Ribes et les porte-greffes ; il donne plusieurs plants à partir d’un seul pied.',
    },
    src: ['hartmann2011', 'ncsu-layering'],
  },
];

export const SPECIES = [
  {
    id: 'citrus-sinensis',
    name: 'Citrus sinensis',
    author: '(L.) Osbeck',
    family: 'Rutaceae',
    common: { fr: ['oranger', 'orange douce'], en: ['sweet orange'], de: ['Orange'] },
    difficulty: 'moderate',
    cut: {
      types: ['semi', 'soft'],
      substrate: { en: 'Drained mix: peat–perlite or peat–sand; base at 20–25 °C.', fr: 'Mélange drainant : tourbe-perlite ou tourbe-sable ; base à 20–25 °C.' },
      when: { en: 'Late spring to summer, on hardened current-year shoots.', fr: 'Fin printemps à l’été, sur pousses de l’année durcies.' },
      hormone: { en: 'IBA 0.1–0.3 % (1 000–3 000 ppm), useful.', fr: 'AIB 0,1–0,3 % (1 000–3 000 ppm), utile.' },
      rooting: { en: '4–6 weeks with bottom heat and mist.', fr: '4–6 semaines avec chaleur de fond et brumisation.' },
      protocol: {
        en: 'Take a 10–15 cm semi-hardwood cutting just below a node, keep 2–3 leaves reduced by half, dip the base in IBA, plant in a drained mix and cover with a bag or mist. Keep the base at 20–25 °C. Sweet orange roots less easily than lemon or citrange; expect uneven results.',
        fr: 'Prélever une bouture semi-aoûtée de 10–15 cm juste sous un nœud, garder 2–3 feuilles réduites de moitié, tremper la base dans l’AIB, planter dans un mélange drainant et couvrir d’un sac ou brumiser. Maintenir la base à 20–25 °C. L’oranger racinera moins facilement que le citronnier ou le citrange ; les résultats sont irréguliers.',
      },
      src: ['crfg', 'andrade2003', 'rhs-semi'],
    },
    layer: {
      type: 'air',
      when: { en: 'Spring on the previous year’s wood, or mid-summer on mature current-year wood.', fr: 'Printemps sur le bois de l’année précédente, ou mi-été sur bois de l’année mûr.' },
      protocol: {
        en: 'Girdle a pencil-thick branch, apply auxin, wrap in moist sphagnum and opaque film. Rooting takes two to four months; keep the moss moist and sever only when roots fill the ball.',
        fr: 'Anneler une branche de la grosseur d’un crayon, appliquer de l’auxine, entourer de sphaigne humide et de film opaque. L’enracinement prend deux à quatre mois ; garder la mousse humide et ne séparer que lorsque les racines remplissent la motte.',
      },
      src: ['tamu-airlayer', 'rhs-airlayer'],
    },
    graft: {
      en: 'Commercial citrus is budded or grafted on a rootstock, which brings soil and disease tolerance. A cutting or a layer grows on its own roots and loses that protection; in a cold or wet garden, grafting remains the robust choice.',
      fr: 'Les agrumes commerciaux sont écussonnés ou greffés sur un porte-greffe, qui apporte tolérance au sol et aux maladies. Une bouture ou une marcotte pousse sur ses propres racines et perd cette protection ; dans un jardin froid ou humide, la greffe reste le choix robuste.',
    },
    note: {
      en: 'Cuttings can root, but they are not the commercial propagation method. Grafting or budding onto a suitable rootstock provides soil and disease tolerance that own-rooted cuttings and layers do not have.',
      fr: 'Les boutures peuvent raciner, mais ne constituent pas la méthode commerciale de multiplication. Le greffage ou l’écussonnage sur un porte-greffe adapté apporte une tolérance au sol et aux maladies que les boutures et marcottes sur leurs propres racines n’ont pas.',
    },
    sources: ['crfg', 'andrade2003', 'tamu-airlayer', 'rhs-semi', 'rhs-airlayer'],
  },
  {
    id: 'poncirus-trifoliata',
    name: 'Poncirus trifoliata',
    author: '(L.) Raf.',
    family: 'Rutaceae',
    common: { fr: ['poncire trifolié', 'citronnier épineux'], en: ['trifoliate orange'], de: ['Dreiblättrige Orange'] },
    difficulty: 'difficult',
    cut: {
      types: ['semi', 'hard'],
      substrate: { en: 'Peat–perlite 50/50, kept humid, indirect light.', fr: 'Tourbe-perlite 50/50, maintenu humide, lumière indirecte.' },
      when: { en: 'Early June for semi-hardwood; hardwood in the dormant season.', fr: 'Début juin pour la semi-aoûtée ; bois dormant en hiver.' },
      hormone: { en: 'Auxin is not the limiting factor: in one trial, IBA and growth-promoting bacteria had no significant effect.', fr: 'L’auxine n’est pas le facteur limitant : dans un essai, l’AIB et des bactéries favorisantes n’ont pas eu d’effet significatif.' },
      rooting: { en: '6–12 weeks, low and irregular.', fr: '6–12 semaines, faible et irrégulier.' },
      protocol: {
        en: 'Take 10–15 cm cuttings from young, juvenile plants, just below a node. Use a light auxin, 50/50 peat–perlite, a humid cover and indirect light. The age of the mother plant dominates: 1–2-year-old plants rooted 100 %, 15–25-year-old plants 0 %. Hardwood cuttings can root better than softwood.',
        fr: 'Prélever des boutures de 10–15 cm sur des plants jeunes et juvéniles, juste sous un nœud. Utiliser une auxine légère, tourbe-perlite 50/50, une couverture humide et une lumière indirecte. L’âge du pied mère domine : les plants de 1–2 ans ont raciné à 100 %, ceux de 15–25 ans à 0 %. Les boutures de bois dormant peuvent mieux raciner que les herbacées.',
      },
      src: ['bhusal2003', 'cinar2019', 'andrade2003'],
    },
    layer: {
      type: 'air',
      when: { en: 'Spring to summer, on a vigorous shoot.', fr: 'Printemps à l’été, sur une pousse vigoureuse.' },
      protocol: {
        en: 'The technique is the same as for Citrus, tried on a sucker, but successes are anecdotal and irregular. For a reliable plant, sow then graft.',
        fr: 'La technique est celle des agrumes, tentée sur un rejet, mais les réussites sont anecdotiques et irrégulières. Pour un plant fiable, semer puis greffer.',
      },
      src: ['rhs-airlayer'],
    },
    graft: {
      en: 'Seed first, then graft: this is far more reliable than cuttings or layers. The juvenile rootstock also keeps the good rooting capacity that mature wood loses.',
      fr: 'D’abord semer, puis greffer : bien plus fiable que bouture ou marcotte. Le porte-greffe juvénile garde aussi la bonne capacité d’enracinement que le bois adulte perd.',
    },
    note: {
      en: 'In one 2019 trial, IBA and growth-promoting bacteria had no significant effect; this single result does not establish a universal absence of auxin effects. Mother-plant juvenility is decisive: rooting was 100 % at 1–2 years and 0 % at 15–25 years. For ‘Flying Dragon’, use of the same protocol and potting on 4–6 weeks after rooting are garden practices; that interval has not been validated by a trial.',
      fr: 'Dans un essai de 2019, l’AIB et les bactéries favorisantes n’ont pas eu d’effet significatif ; ce résultat isolé ne démontre pas une absence générale d’effet de l’auxine. La juvénilité du pied mère est déterminante : l’enracinement a été de 100 % à 1–2 ans et de 0 % à 15–25 ans. Pour ‘Flying Dragon’, l’utilisation du même protocole et le rempotage 4–6 semaines après l’enracinement relèvent de la pratique de jardin ; cet intervalle n’a pas été validé par un essai.',
    },
    sources: ['bhusal2003', 'cinar2019', 'andrade2003', 'rhs-airlayer'],
  },
  {
    id: 'eucalyptus-deglupta',
    name: 'Eucalyptus deglupta',
    author: 'Blume',
    family: 'Myrtaceae',
    common: { fr: ['eucalyptus arc-en-ciel'], en: ['rainbow gum', 'Mindanao gum'], de: ['Regenbogen-Eukalyptus'] },
    difficulty: 'moderate',
    cut: {
      types: ['semi'],
      substrate: { en: 'Open, drained mix (peat–perlite), high air humidity.', fr: 'Mélange ouvert et drainant (tourbe-perlite), forte humidité de l’air.' },
      when: { en: 'Spring to early summer, on young material.', fr: 'Printemps au début de l’été, sur matériel jeune.' },
      hormone: { en: 'Useful but not indispensable on juvenile cuttings.', fr: 'Utile mais non indispensable sur boutures juvéniles.' },
      rooting: { en: '5–9 days in the best trials; 6–8 weeks in ordinary nursery conditions.', fr: '5–9 jours dans les meilleurs essais ; 6–8 semaines en conditions de pépinière ordinaires.' },
      protocol: {
        en: 'Use only juvenile material: cuttings from seedlings a few months old, or from trees under about five years. Take 15–20 cm of the current-year shoot, without flowers or capsules, remove the lower two-thirds of leaves, cut below a node, and root under high humidity at 25–30 °C in bright indirect light. Cuttings from old trees fail; an inhibitor accumulates with age.',
        fr: 'N’utiliser que du matériel juvénile : boutures de semis de quelques mois, ou d’arbres de moins de cinq ans environ. Prélever 15–20 cm de pousse de l’année, sans fleurs ni capsules, retirer les feuilles des deux tiers inférieurs, couper sous un nœud et raciner sous forte humidité à 25–30 °C, à lumière vive indirecte. Les boutures d’arbres âgés échouent ; un inhibiteur s’accumule avec l’âge.',
      },
      src: ['davidson1974', 'rhs-semi'],
    },
    layer: {
      type: 'none',
      why: { en: 'Not documented for this species. Juvenile cuttings are the clonal route.', fr: 'Non documenté pour cette espèce. Les boutures juvéniles sont la voie clonale.' },
      src: ['davidson1974'],
    },
    graft: null,
    note: {
      en: 'Davidson’s “95 % in water” refers to cuttings from seedlings, under mist — not to a jar on a windowsill. The same paper found no rooting from trees five years and older.',
      fr: 'Les « 95 % dans l’eau » de Davidson concernent des boutures issues de semis, sous brumisation — pas un bocal sur un rebord de fenêtre. Le même article n’obtient aucun enracinement sur des arbres de cinq ans et plus.',
    },
    sources: ['davidson1974', 'rhs-semi'],
  },
  {
    id: 'hippophae-rhamnoides',
    name: 'Hippophae rhamnoides',
    author: 'L.',
    family: 'Elaeagnaceae',
    common: { fr: ['argousier', 'argousier faux-nerprun'], en: ['sea buckthorn'], de: ['Sanddorn'] },
    difficulty: 'easy',
    sex: true,
    cut: {
      types: ['hard', 'semi', 'root'],
      substrate: { en: 'Well-drained, gritty medium (peat–perlite or sand); frames outdoors.', fr: 'Substrat drainant et granuleux (tourbe-perlite ou sable) ; châssis en extérieur.' },
      when: { en: 'Hardwood in late winter (planted in March); semi-hardwood in early summer.', fr: 'Aoûtée en fin d’hiver (plantée en mars) ; semi-aoûtée au début de l’été.' },
      hormone: { en: 'IBA 500–1 000 ppm helps; 1 000 ppm was best in a cultivar trial, 2 000 ppm reduced rooting. Hormone is not indispensable.', fr: 'AIB 500–1 000 ppm aide ; 1 000 ppm était le meilleur dans un essai variétal, 2 000 ppm réduisaient l’enracinement. L’hormone n’est pas indispensable.' },
      rooting: { en: '4–8 weeks.', fr: '4–8 semaines.' },
      protocol: {
        en: 'Take 15–20 cm of one-year wood in dormancy, or 15 cm semi-hardwood shoots in early summer. Plant one third to one half buried; semi-hardwood needs mist and bottom heat. Rooted suckers and root cuttings are faster still, and cuttings preserve the sex of the mother plant, which seed cannot do.',
        fr: 'Prélever 15–20 cm de bois de l’année en repos, ou 15 cm de pousses semi-aoûtées au début de l’été. Enterrer d’un tiers à la moitié ; la semi-aoûtée demande brumisation et chaleur de fond. Les drageons racinés et les boutures de racines sont encore plus rapides, et les boutures conservent le sexe du pied mère, ce que le semis ne permet pas.',
      },
      src: ['gunes2020', 'li-seabuckthorn', 'rhs-hardwood'],
    },
    layer: {
      type: 'none',
      why: { en: 'Not needed: the shrub suckers abundantly. A rooted sucker is faster than any layer.', fr: 'Inutile : l’arbuste drageonne abondamment. Un drageon raciné est plus rapide que toute marcotte.' },
      src: ['li-seabuckthorn'],
    },
    graft: null,
    note: {
      en: 'In a cultivar trial testing 0, 500, 1 000 and 2 000 ppm IBA, 1 000 ppm gave the best rooting (about 96 %), 2 000 ppm reduced it (about 79 %), and untreated cuttings also rooted. Treat 500–1 000 ppm as a trial-informed range, not a universal optimum; auxin is not indispensable.',
      fr: 'Dans un essai variétal testant 0, 500, 1 000 et 2 000 ppm d’AIB, 1 000 ppm donnaient le meilleur enracinement (environ 96 %), 2 000 ppm le réduisaient (environ 79 %) et les boutures non traitées racinaient aussi. Considérer 500–1 000 ppm comme une plage issue de l’essai, non comme un optimum universel ; l’auxine n’est pas indispensable.',
    },
    sources: ['gunes2020', 'li-seabuckthorn', 'rhs-hardwood'],
  },
  {
    id: 'olea-europaea',
    name: 'Olea europaea',
    author: 'L.',
    family: 'Oleaceae',
    common: { fr: ['olivier', 'olivier cultivé'], en: ['olive'], de: ['Olive', 'Echter Ölbaum'] },
    difficulty: 'easy',
    cut: {
      types: ['semi'],
      substrate: { en: 'Half washed sand, half peat (or peat–perlite).', fr: 'Moitié sable lavé, moitié tourbe (ou tourbe-perlite).' },
      when: { en: 'August–September, on current-year shoots that are beginning to harden, after fruit set.', fr: 'Août–septembre, sur pousses de l’année qui commencent à durcir, après la nouaison.' },
      hormone: { en: 'IBA 0.2–0.3 % (2 000–3 000 ppm) as a quick dip or talc.', fr: 'AIB 0,2–0,3 % (2 000–3 000 ppm) en trempage rapide ou talc.' },
      rooting: { en: 'About 45 days to 3 months, depending on cultivar and heat.', fr: 'Environ 45 jours à 3 mois, selon le cultivar et la chaleur.' },
      protocol: {
        en: 'Take 15–20 cm semi-hardwood cuttings, remove all but 2–3 upper leaves, cut the base in a bevel below a node, dip in IBA, and root in half washed sand, half peat (or peat–perlite) at about 21 °C bottom heat, under mist and shade. Rooting varies from 20 to 90 % with cultivar. Stop the heat as soon as roots appear. Do not treat a first crop about four years after rooting as a trial-validated interval; that estimate comes from garden practice.',
        fr: 'Prélever des boutures semi-aoûtées de 15–20 cm, ne garder que 2–3 feuilles au sommet, tailler la base en biseau sous un nœud, tremper dans l’AIB et raciner dans moitié sable lavé, moitié tourbe (ou tourbe-perlite) à environ 21 °C de fond, sous brumisation et ombrage. L’enracinement varie de 20 à 90 % selon le cultivar. Arrêter le chauffage dès l’apparition des racines. Ne pas considérer une première récolte vers quatre ans après l’enracinement comme un délai validé par un essai : cette estimation relève de la pratique de jardin.',
      },
      src: ['florida-olive', 'swan-olive', 'rhs-olive'],
    },
    layer: {
      type: 'air',
      when: { en: 'Spring to summer, on a branch of the previous year.', fr: 'Printemps à l’été, sur une branche de l’année précédente.' },
      protocol: {
        en: 'Girdle 3–4 cm, apply auxin, wrap in moist moss and opaque film. Roots appear in about 1.5–2 months and the layer is severed when the ball is well rooted. Useful for a cultivar that roots poorly from cuttings.',
        fr: 'Anneler sur 3–4 cm, appliquer de l’auxine, entourer de mousse humide et de film opaque. Les racines apparaissent en 1,5–2 mois environ et la marcotte est séparée quand la motte est bien racinée. Utile pour un cultivar qui racinera mal en bouture.',
      },
      src: ['rhs-airlayer', 'florida-olive'],
    },
    graft: null,
    note: {
      en: 'IBA at 0.2–0.3 % (2 000–3 000 ppm) is consistent with trials, but no universal protocol exists: cultivar, wood age, temperature and mist change rooting (20–90 %). Air-layer roots appear after about 1.5–2 months; this is not the time needed to obtain a finished plant.',
      fr: 'L’AIB à 0,2–0,3 % (2 000–3 000 ppm) est cohérent avec les essais, mais aucun protocole n’est universel : cultivar, âge du bois, température et brumisation modifient l’enracinement (20–90 %). Les racines du marcottage aérien apparaissent après environ 1,5–2 mois ; ce délai ne correspond pas à l’obtention d’un plant fini.',
    },
    sources: ['florida-olive', 'swan-olive', 'rhs-olive', 'rhs-airlayer'],
  },
  {
    id: 'pinus-sylvestris',
    name: 'Pinus sylvestris',
    author: 'L.',
    family: 'Pinaceae',
    common: { fr: ['pin sylvestre'], en: ['Scots pine'], de: ['Waldkiefer', 'Gemeine Kiefer'] },
    difficulty: 'difficult',
    cut: {
      types: ['hard'],
      substrate: { en: 'Sterile peat–perlite 1:1 under a clear cover.', fr: 'Tourbe-perlite stérile 1:1 sous couverture transparente.' },
      when: { en: 'Late autumn to winter, after the first frosts and outside thaw periods; or semi-hardwood in summer for some species.', fr: 'Fin automne à l’hiver, après les premières gelées et hors périodes de dégel ; ou semi-aoûtée en été pour certaines espèces.' },
      hormone: { en: 'Essential in practice: IBA 4 000–8 000 ppm, or a commercial rooting powder for conifers.', fr: 'Indispensable en pratique : AIB 4 000–8 000 ppm, ou une poudre commerciale pour conifères.' },
      rooting: { en: 'Several months to a year.', fr: 'Plusieurs mois à un an.' },
      protocol: {
        en: 'Use juvenile material: cuttings from young plants, hedged stock or the lower crown. Take 10–15 cm terminal shoots, strip the lower needles so none touches the soil, wound the base, dip in IBA and root in sterile peat–perlite 1:1 under a clear cover, bright indirect light. Storing cuttings at 4 °C for four weeks improved rooting in P. halepensis; it is not a general pine rule.',
        fr: 'Utiliser du matériel juvénile : boutures de jeunes plants, de pieds rabattus ou de la couronne basse. Prélever 10–15 cm de pousses terminales, retirer les aiguilles du bas pour qu’aucune ne touche le sol, blesser la base, tremper dans l’AIB et raciner dans tourbe-perlite stérile 1:1 sous couverture transparente, à lumière vive indirecte. Un stockage des boutures à 4 °C pendant quatre semaines a amélioré le enracinement chez P. halepensis ; ce n’est pas une règle générale pour les pins.',
      },
      src: ['ncsu-cuttings', 'riov2020'],
    },
    layer: {
      type: 'none',
      why: { en: 'Conifers do not layer usefully; seed or grafting are the normal routes.', fr: 'Les conifères ne se marcottent pas utilement ; semis ou greffe sont les voies normales.' },
      src: ['ncsu-cuttings'],
    },
    graft: null,
    note: {
      en: 'P. mugo and P. strobus still require juvenile wood, auxin and several months; “easier” is relative, not easy. Semi-hardwood cuttings for P. mugo and hardwood cuttings for P. strobus remain slow garden practices. Cold storage at 4 °C for four weeks improved rooting in P. halepensis, not P. sylvestris; do not transfer it as a general pine rule.',
      fr: 'P. mugo et P. strobus demandent encore du bois juvénile, de l’auxine et plusieurs mois ; « plus facile » ne signifie pas facile. Les boutures semi-aoûtées de P. mugo et aoûtées de P. strobus restent des pratiques de jardin lentes. Un stockage à 4 °C pendant quatre semaines a amélioré l’enracinement chez P. halepensis, pas chez P. sylvestris ; ne pas le transposer en règle générale pour les pins.',
    },
    sources: ['ncsu-cuttings', 'riov2020'],
  },
  {
    id: 'rubus-idaeus',
    name: 'Rubus idaeus',
    author: 'L.',
    family: 'Rosaceae',
    common: { fr: ['framboisier'], en: ['raspberry'], de: ['Himbeere'] },
    difficulty: 'easy',
    cut: {
      types: ['root', 'hard', 'soft'],
      substrate: { en: 'Light, drained medium; root cuttings horizontal 2–5 cm deep.', fr: 'Substrat léger et drainé ; boutures de racines horizontales à 2–5 cm de profondeur.' },
      when: { en: 'Suckers and root cuttings in dormancy; stem cuttings in spring or early summer, but they root poorly.', fr: 'Drageons et boutures de racines en repos ; boutures de tige au printemps ou au début de l’été, mais elles racinent mal.' },
      hormone: { en: 'Not necessary for suckers or root cuttings.', fr: 'Pas nécessaire pour les drageons ni les boutures de racines.' },
      rooting: { en: 'Root cuttings: shoots in spring. Stem cuttings: slow and irregular.', fr: 'Boutures de racines : pousses au printemps. Boutures de tige : lentes et irrégulières.' },
      protocol: {
        en: 'The simplest is a sucker: dig up a rooted sucker 30 cm or more from the row in dormancy, with its roots, and replant it. Root cuttings: 5–10 cm pieces, laid horizontally 2–5 cm deep in autumn–winter. Stem cuttings are possible but give mediocre results on red raspberry; use only certified virus-free stock.',
        fr: 'Le plus simple est le drageon : déterrer en repos un drageon raciné à 30 cm ou plus de la ligne, avec ses racines, et le replanter. Boutures de racines : fragments de 5–10 cm posés horizontalement à 2–5 cm de profondeur en automne-hiver. Les boutures de tige sont possibles mais médiocres sur le framboisier rouge ; n’utiliser que du matériel certifié sans virus.',
      },
      src: ['rhs-idaeus', 'rhs-root'],
    },
    layer: {
      type: 'simple',
      when: { en: 'Late summer to autumn, on a flexible cane.', fr: 'Fin d’été à l’automne, sur une canne souple.' },
      protocol: {
        en: 'Bury a cane section 10–15 cm deep, tip out, and separate after about a year. It works, but suckers and root cuttings are faster and do not need the mother row to be bent over.',
        fr: 'Enterrer une section de canne à 10–15 cm, pointe dehors, et séparer au bout d’un an environ. Cela marche, mais drageons et boutures de racines sont plus rapides et n’obligent pas à coucher la ligne mère.',
      },
      src: ['rhs-idaeus', 'rhs-layering'],
    },
    graft: null,
    note: {
      en: 'Stem cuttings are the weak propagation method for red raspberry. Rooted suckers and root cuttings are the reliable routes; use certified virus-free stock because cloning transmits viruses.',
      fr: 'La bouture de tige est la méthode faible pour multiplier le framboisier rouge. Les drageons racinés et les boutures de racines sont les voies fiables ; utiliser du matériel certifié sans virus, car le clonage transmet les virus.',
    },
    sources: ['rhs-idaeus', 'rhs-root', 'rhs-layering'],
  },
  {
    id: 'rubus-fruticosus',
    name: 'Rubus fruticosus',
    author: 'L. (agg.)',
    family: 'Rosaceae',
    common: { fr: ['ronce', 'mûrier sauvage'], en: ['blackberry', 'bramble'], de: ['Brombeere'] },
    difficulty: 'easy',
    cut: {
      types: ['hard', 'root'],
      substrate: { en: 'Drained medium (peat–perlite or sandy compost) in a frame.', fr: 'Substrat drainé (tourbe-perlite ou terreau sablé) sous châssis.' },
      when: { en: 'Hardwood cane cuttings in late winter; root cuttings in late winter.', fr: 'Boutures de canne aoûtées en fin d’hiver ; boutures de racines en fin d’hiver.' },
      hormone: { en: 'Useful but not essential; 0.1–0.3 % IBA is common.', fr: 'Utile mais non essentiel ; 0,1–0,3 % d’AIB est courant.' },
      rooting: { en: '4–8 weeks for cane cuttings under cover; root cuttings shoot in spring.', fr: '4–8 semaines pour les boutures de canne sous abri ; les boutures de racines poussent au printemps.' },
      protocol: {
        en: 'Cane cuttings: 6–8 cm segments of hardened cane, planted under a frame in late winter. Root cuttings: 8–15 cm pieces laid horizontally. Suckers are also available. Tip layering remains the easiest method for a garden.',
        fr: 'Boutures de canne : segments de 6–8 cm de canne aoûtée, plantés sous châssis en fin d’hiver. Boutures de racines : fragments de 8–15 cm posés horizontalement. Les drageons sont aussi disponibles. Le marcottage par pointe reste la méthode la plus simple au jardin.',
      },
      src: ['rhs-fruticosus', 'rhs-blackberries', 'rhs-root'],
    },
    layer: {
      type: 'tip',
      when: { en: 'Late summer, when the canes arch to the ground.', fr: 'Fin d’été, quand les cannes s’arquent vers le sol.' },
      protocol: {
        en: 'Bury the tip of a healthy cane 7–10 cm deep; removing a few leaves at the tip helps. Peg it and keep the soil moist. Roots form in autumn–winter; cut the cane behind the new plant in spring and replant it. Blackberries often do this without help.',
        fr: 'Enterrer la pointe d’une canne saine à 7–10 cm ; retirer quelques feuilles à la pointe aide. La fixer et garder le sol humide. Les racines se forment en automne-hiver ; couper la canne derrière le nouveau pied au printemps et le replanter. Les ronces le font souvent sans aide.',
      },
      src: ['rhs-layering', 'rhs-blackberries'],
    },
    graft: null,
    note: {
      en: 'In February, use dormant hardwood, not a hardened current-year shoot. “Aoûtée” describes wood that has hardened and lost its green colour, whatever the month; it does not mean a cutting taken in August.',
      fr: 'En février, utiliser du bois dormant, et non une pousse de l’année durcie. « Aoûtée » décrit un bois qui a durci et perdu sa couleur verte, quel que soit le mois ; cela ne désigne pas une bouture prélevée en août.',
    },
    sources: ['rhs-fruticosus', 'rhs-blackberries', 'rhs-root', 'rhs-layering'],
  },
  {
    id: 'ribes-rubrum',
    name: 'Ribes rubrum',
    author: 'L.',
    family: 'Grossulariaceae',
    common: { fr: ['groseillier rouge', 'groseillier à grappes'], en: ['redcurrant'], de: ['Rote Johannisbeere'] },
    difficulty: 'easy',
    cut: {
      types: ['hard'],
      substrate: { en: 'Fresh, drained garden soil or a frame; two-thirds buried.', fr: 'Terre de jardin fraîche et drainante ou châssis ; aux deux tiers enterrés.' },
      when: { en: 'Late autumn to winter, on dormant wood.', fr: 'Fin automne à l’hiver, sur bois dormant.' },
      hormone: { en: 'Not necessary.', fr: 'Pas nécessaire.' },
      rooting: { en: 'Roots in spring; plant out the following autumn.', fr: 'Racines au printemps ; plantation à l’automne suivant.' },
      protocol: {
        en: 'Cut 20–30 cm segments with at least 3–4 buds, straight below a bud at the base and slanted above a bud at the top. Plant two-thirds buried, buds upwards, in fresh drained soil or a frame. Keep only the top buds if you want a clear leg.',
        fr: 'Couper des segments de 20–30 cm avec au moins 3–4 bourgeons, droit sous un bourgeon à la base et en biais au-dessus d’un bourgeon au sommet. Planter aux deux tiers enterrés, bourgeons vers le haut, en terre fraîche et drainante ou sous châssis. Ne garder que les bourgeons du haut pour former une tige dégagée.',
      },
      src: ['uaf-ribes', 'sare-ribes', 'rhs-redcurrants'],
    },
    layer: {
      type: 'mound',
      when: { en: 'Late winter to spring, on a plant cut back for the purpose.', fr: 'Fin d’hiver au printemps, sur un pied rabattu pour cela.' },
      protocol: {
        en: 'In winter, cut the mother plant back to about 30 cm. In spring, mound soil or compost over the new shoots as they grow, keeping their tips out. In autumn, uncover the base: each shoot has its own roots. Cut them off and replant. Simple layering also works: bury a low branch over 10–15 cm in autumn and separate it the following year.',
        fr: 'En hiver, rabattre le pied mère à environ 30 cm. Au printemps, buter de terre ou de compost les nouvelles pousses à mesure qu’elles grandissent, en laissant les sommités dehors. À l’automne, découvrir la base : chaque pousse a ses propres racines. Les détacher et les replanter. Le marcottage simple marche aussi : enterrer une branche basse sur 10–15 cm en automne et la séparer l’année suivante.',
      },
      src: ['rhs-layering', 'sare-ribes'],
    },
    graft: null,
    note: {
      en: 'One of the easiest woody plants to propagate. The main risk is taking short, thin wood: 20–30 cm and at least three buds give the cutting enough reserves. Semi-hardwood cuttings in early summer also root under cover.',
      fr: 'L’un des ligneux les plus faciles à multiplier. Le principal risque est de prélever du bois court et mince : 20–30 cm et au moins trois bourgeons donnent assez de réserves. Les boutures semi-aoûtées du début de l’été racinent aussi sous abri.',
    },
    sources: ['uaf-ribes', 'sare-ribes', 'rhs-redcurrants', 'rhs-layering'],
  },
  {
    id: 'ribes-uva-crispa',
    name: 'Ribes uva-crispa',
    author: 'L.',
    family: 'Grossulariaceae',
    common: { fr: ['groseillier à maquereau'], en: ['gooseberry'], de: ['Stachelbeere'] },
    difficulty: 'moderate',
    cut: {
      types: ['hard'],
      substrate: { en: 'Ordinary drained garden soil or a frame; two-thirds buried.', fr: 'Terre de jardin drainante ordinaire ou châssis ; aux deux tiers enterrés.' },
      when: { en: 'Late autumn to winter, on dormant wood.', fr: 'Fin automne à l’hiver, sur bois dormant.' },
      hormone: { en: 'Not necessary.', fr: 'Pas nécessaire.' },
      rooting: { en: 'Roots in spring; pot on the following autumn. Less generous than redcurrant.', fr: 'Racines au printemps ; rempotage à l’automne suivant. Moins généreux que le groseillier rouge.' },
      protocol: {
        en: 'Same as redcurrant: 20–30 cm hardwood segments, at least 3–4 buds, two-thirds buried. Cultivar and season matter: in a SARE trial, September–October planting rooted far better than January. European cultivars often root less well than American ones.',
        fr: 'Comme le groseillier rouge : segments aoûtés de 20–30 cm, au moins 3–4 bourgeons, aux deux tiers enterrés. Cultivar et saison comptent : dans un essai SARE, la plantation de septembre-octobre racinait bien mieux que celle de janvier. Les cultivars européens racinent souvent moins bien que les américains.',
      },
      src: ['uaf-ribes', 'sare-ribes', 'rhs-gooseberries'],
    },
    layer: {
      type: 'simple',
      when: { en: 'Autumn to winter, on a low one-year branch.', fr: 'Automne à l’hiver, sur une branche basse d’un an.' },
      protocol: {
        en: 'The drooping habit makes layering easy: bend a low branch, nick the underside, bury 8–10 cm at 3–4 cm deep, leave the tip out and peg it. Roots form by autumn; separate the following spring. Tip layering also works.',
        fr: 'Le port retombant rend le marcottage facile : coucher une branche basse, entailler légèrement le dessous, enterrer 8–10 cm à 3–4 cm de profondeur, laisser la pointe dehors et fixer. Les racines se forment à l’automne ; séparer au printemps suivant. Le marcottage par pointe marche aussi.',
      },
      src: ['sare-ribes', 'rhs-layering', 'rhs-gooseberries'],
    },
    graft: null,
    note: {
      en: 'Gooseberry is generally less easy to root than redcurrant, and layering is more reliable than cuttings for many cultivars. Cultivar and planting season strongly affect results.',
      fr: 'Le groseillier à maquereau s’enracine généralement moins facilement que le groseillier rouge, et le marcottage est plus fiable que la bouture pour de nombreux cultivars. Le cultivar et la saison de plantation influencent fortement les résultats.',
    },
    sources: ['uaf-ribes', 'sare-ribes', 'rhs-gooseberries', 'rhs-layering'],
  },
  {
    id: 'selenicereus-undatus',
    name: 'Selenicereus undatus',
    author: '(Haw.) D.R.Hunt',
    family: 'Cactaceae',
    common: { fr: ['pitaya', 'fruit du dragon'], en: ['dragon fruit', 'pitaya'], de: ['Drachenfrucht'] },
    difficulty: 'easy',
    cut: {
      types: ['segment'],
      substrate: { en: 'Very drained mix (coarse sand, perlite, compost); plant 5–10 cm deep.', fr: 'Mélange très drainant (sable grossier, perlite, compost) ; planter à 5–10 cm.' },
      when: { en: 'Warm season, preferably spring to summer.', fr: 'Saison chaude, de préférence printemps à été.' },
      hormone: { en: 'Optional; auxin trials give mixed results.', fr: 'Optionnelle ; les essais d’auxine donnent des résultats mitigés.' },
      rooting: { en: '2–6 weeks after callus; first fruit in 1–2 years from a cutting.', fr: '2–6 semaines après callus ; première récolte 1–2 ans après une bouture.' },
      protocol: {
        en: 'Take a 15–40 cm stem segment; long segments of 35–40 cm give the best early growth (one trial recommends 40 ± 5 cm, others find 30 cm optimal). Cut the base at a slant and let it cure in dry shade for 5–8 days until a callus forms. Plant upright 5–10 cm deep in a very drained mix, water sparingly at first.',
        fr: 'Prélever un segment de tige de 15–40 cm ; les segments longs de 35–40 cm donnent la meilleure croissance initiale (un essai recommande 40 ± 5 cm, d’autres trouvent 30 cm optimal). Tailler la base en biais et laisser cicatriser à l’ombre sèche 5–8 jours jusqu’à formation d’un cal. Planter debout à 5–10 cm de profondeur dans un mélange très drainant, arroser peu au début.',
      },
      src: ['kakade2019', 'ctahr-pitaya', 'auxin-pitaya2025'],
    },
    layer: {
      type: 'none',
      why: { en: 'Pointless: a stem segment roots almost every time.', fr: 'Sans objet : un segment de tige raciné presque à coup sûr.' },
      src: ['ctahr-pitaya'],
    },
    graft: null,
    note: {
      en: 'Kakade et al. (2019) recommend 40 ± 5 cm segments, while other trials find 30 cm optimal; do not present one length as universal. The CTAHR guide gives a 5–7-day callus period. A wider 5–8-day range is a practical precaution, not a single trial result.',
      fr: 'Kakade et al. (2019) recommandent des segments de 40 ± 5 cm, tandis que d’autres essais trouvent 30 cm optimal ; ne pas présenter une longueur comme universelle. Le guide du CTAHR indique un cal de 5–7 jours. Une plage élargie de 5–8 jours constitue une précaution pratique, pas le résultat d’un essai unique.',
    },
    sources: ['kakade2019', 'ctahr-pitaya', 'auxin-pitaya2025'],
  },
  {
    id: 'selenicereus-costaricensis',
    name: 'Selenicereus costaricensis',
    author: '(F.A.C.Weber) S.Arias & N.Korotkova',
    family: 'Cactaceae',
    common: { fr: ['pitaya rouge', 'pitaya du Costa Rica'], en: ['red-fleshed dragon fruit', 'Costa Rican pitaya'], de: ['Rote Drachenfrucht'] },
    difficulty: 'easy',
    cut: {
      types: ['segment'],
      substrate: { en: 'Very drained mix (coarse sand, perlite, compost); plant 5–10 cm deep.', fr: 'Mélange très drainant (sable grossier, perlite, compost) ; planter à 5–10 cm.' },
      when: { en: 'Warm season, preferably spring to summer.', fr: 'Saison chaude, de préférence printemps à été.' },
      hormone: { en: 'Optional; auxin trials give mixed results.', fr: 'Optionnelle ; les essais d’auxine donnent des résultats mitigés.' },
      rooting: { en: '2–6 weeks after callus; first fruit in 1–2 years from a cutting.', fr: '2–6 semaines après callus ; première récolte 1–2 ans après une bouture.' },
      protocol: {
        en: 'Take a 15–40 cm stem segment, cut the base at a slant and cure it in dry shade for 5–8 days until a callus forms. Plant upright 5–10 cm deep in a very drained mix and water sparingly at first. The red-fleshed Costa Rica pitaya roots from a segment just as readily as the white-fleshed S. undatus.',
        fr: 'Prélever un segment de tige de 15–40 cm, tailler la base en biais et laisser cicatriser à l’ombre sèche 5–8 jours jusqu’à formation d’un cal. Planter debout à 5–10 cm de profondeur dans un mélange très drainant et arroser peu au début. La pitaya rouge du Costa Rica s’enracine par segment tout aussi facilement que la pitaya blanche S. undatus.',
      },
      src: ['kakade2019', 'ctahr-pitaya', 'auxin-pitaya2025'],
    },
    layer: {
      type: 'none',
      why: { en: 'Pointless: a stem segment roots almost every time.', fr: 'Sans objet : un segment de tige raciné presque à coup sûr.' },
      src: ['ctahr-pitaya'],
    },
    graft: null,
    note: {
      en: 'The segment protocol is written for the white-fleshed S. undatus, but the sources describe the dragon-fruit group as a whole; the red-fleshed species is grown the same way. A cutting keeps the clone exactly, while a seedling varies and takes longer to fruit.',
      fr: 'Le protocole de segments est rédigé pour la pitaya blanche S. undatus, mais les sources décrivent le groupe des pitayas dans son ensemble ; l’espèce à chair rouge se cultive de la même façon. Une bouture garde le clone à l’identique, alors qu’un semis varie et met plus de temps à fructifier.',
    },
    sources: ['kakade2019', 'ctahr-pitaya', 'auxin-pitaya2025'],
  },
  {
    id: 'pistacia-terebinthus',
    name: 'Pistacia terebinthus',
    author: 'L.',
    family: 'Anacardiaceae',
    common: { fr: ['pistachier térébinthe', 'térébinthe'], en: ['terebinth', 'cypress turpentine tree'], de: ['Terpentin-Pistazie'] },
    difficulty: 'difficult',
    cut: {
      types: ['semi'],
      substrate: { en: 'Drained peat–perlite under mist; moist peat in the air layer.', fr: 'Tourbe-perlite drainante sous brumisation ; tourbe humide pour le marcottage aérien.' },
      when: { en: 'Summer, on current-year shoots, under mist.', fr: 'Été, sur pousses de l’année, sous brumisation.' },
      hormone: { en: 'IBA useful, but mature material remains recalcitrant.', fr: 'AIB utile, mais le matériel adulte reste récalcitrant.' },
      rooting: { en: 'Variable, often disappointing; grafting dominates.', fr: 'Variable, souvent décevant ; la greffe domine.' },
      protocol: {
        en: 'Semi-hardwood cuttings under mist with IBA can work on juvenile material and on some rootstocks, but mature P. vera cuttings are notoriously difficult. For a garden plant, use seed then graft; reserve cuttings for a greenhouse trial.',
        fr: 'Des boutures semi-aoûtées sous brumisation avec AIB peuvent marcher sur matériel juvénile et certains porte-greffes, mais les boutures de P. vera adulte sont notoirement difficiles. Pour un plant de jardin, semer puis greffer ; réserver les boutures à un essai sous serre.',
      },
      src: ['gadze2023', 'noori2019'],
    },
    layer: {
      type: 'air',
      when: { en: 'Growing season, on a 1–2 cm branch.', fr: 'Saison de croissance, sur une branche de 1–2 cm.' },
      protocol: {
        en: 'Girdle 3–4 cm, apply 20 000 ppm IBA to the wound, wrap in moist peat and opaque film, and keep it moist. In a 2019 trial on P. vera, this gave 63–70 % rooting, against 0 % in the control. Spraying GA3 or low-dose IBA improved survival, not rooting itself.',
        fr: 'Anneler sur 3–4 cm, appliquer 20 000 ppm d’AIB sur la blessure, entourer de tourbe humide et de film opaque, et maintenir humide. Dans un essai de 2019 sur P. vera, cela a donné 63–70 % d’enracinement, contre 0 % au témoin. Des pulvérisations de GA3 ou d’AIB faible ont amélioré la survie, pas l’enracinement lui-même.',
      },
      src: ['noori2019', 'rhs-airlayer'],
    },
    graft: {
      en: 'Grafting on seedling rootstocks is the practical route for pistachio; the air layer is for cloning a chosen sex or cultivar, not for bulk propagation.',
      fr: 'La greffe sur porte-greffe de semis est la voie pratique du pistachier ; le marcottage aérien sert à cloner un sexe ou un cultivar choisi, pas à produire en masse.',
    },
    note: {
      en: 'Air layering can root Pistacia, but the 63–70 % result comes from one 2019 P. vera trial using 20 000 ppm IBA, against 0 % in controls. Do not generalize this high dose or result to all pistachios; grafting on seedling rootstocks remains the standard practical route.',
      fr: 'Le marcottage aérien peut enraciner Pistacia, mais le résultat de 63–70 % provient d’un essai de 2019 sur P. vera avec 20 000 ppm d’AIB, contre 0 % chez les témoins. Ne pas généraliser cette dose élevée ni ce résultat à tous les pistachiers ; la greffe sur porte-greffes de semis reste la voie pratique de référence.',
    },
    sources: ['gadze2023', 'noori2019', 'rhs-airlayer'],
  },
  {
    id: 'prunus-cerasifera',
    name: 'Prunus cerasifera',
    author: 'Ehrh.',
    family: 'Rosaceae',
    common: { fr: ['prunier myrobolan', 'prunier-cerise'], en: ['cherry plum', 'myrobalan plum'], de: ['Kirschpflaume', 'Myrobalane'] },
    difficulty: 'moderate',
    cut: {
      types: ['semi', 'hard', 'root'],
      substrate: { en: 'Peat–perlite under mist (semi-hardwood); sandy compost in a cold frame (hardwood).', fr: 'Tourbe-perlite sous brumisation (semi-aoûtée) ; terreau sablé en châssis froid (aoûtée).' },
      when: { en: 'Semi-hardwood late May–June; hardwood in winter; suckers in dormancy.', fr: 'Semi-aoûtée fin mai–juin ; aoûtée en hiver ; drageons en repos.' },
      hormone: { en: 'Semi-hardwood: standard auxin. Hardwood: 3 000–5 000 ppm IBA (K-IBA) quick dip.', fr: 'Semi-aoûtée : auxine standard. Aoûtée : 3 000–5 000 ppm d’AIB (K-IBA) en trempage rapide.' },
      rooting: { en: 'Semi-hardwood 6–10 weeks; hardwood 4–6 months, strongly clone-dependent. The 20–91 % range lacks a traceable citation.', fr: 'Semi-aoûtée 6–10 semaines ; aoûtée 4–6 mois, avec une forte dépendance au clone. La plage de 20–91 % n’est accompagnée d’aucune citation traçable.' },
      protocol: {
        en: 'Semi-hardwood: 10–15 cm leafy cuttings in late May–June under high humidity, standard auxin. Hardwood: 20 cm dormant cuttings, a light nick at the base, a quick dip in 3 000–5 000 ppm IBA, in a cold frame over winter. Suckers at the base of the tree are the fastest route when available.',
        fr: 'Semi-aoûtée : boutures feuillées de 10–15 cm fin mai–juin sous forte humidité, auxine standard. Aoûtée : boutures de 20 cm en repos, légère entaille à la base, trempage rapide dans 3 000–5 000 ppm d’AIB, sous châssis froid tout l’hiver. Les drageons à la base de l’arbre sont la voie la plus rapide quand il y en a.',
      },
      src: ['nahlawi1973', 'acta-prunus2007', 'rhs-cerasifera'],
    },
    layer: {
      type: 'none',
      why: { en: 'Not documented as a nursery method for this species; grafting or suckers are used.', fr: 'Non documenté comme méthode de pépinière pour cette espèce ; greffe ou drageons sont employés.' },
      src: ['rhs-cerasifera'],
    },
    graft: {
      en: 'Ornamental purple forms are normally grafted on a myrobalan seedling, which keeps the leaf colour and the cultivar. A cutting on its own roots is possible but slower to establish.',
      fr: 'Les formes pourpres ornementales sont normalement greffées sur un semis de myrobolan, ce qui conserve la couleur et le cultivar. Une bouture sur ses propres racines est possible mais s’installe plus lentement.',
    },
    note: {
      en: 'Nahlawi & Howard support 5 000 ppm IBA as an optimum for Myrobalan B; later reviews give 3 000–5 000 ppm. Rooting remains strongly clone- and season-dependent; the 20–91 % range is not supported by a traceable source and should not be treated as a universal result.',
      fr: 'Nahlawi & Howard étayent 5 000 ppm d’AIB comme optimum pour Myrobalan B ; des revues ultérieures donnent 3 000–5 000 ppm. L’enracinement reste très dépendant du clone et de la saison ; la plage de 20–91 % n’est pas étayée par une source traçable et ne doit pas être considérée comme un résultat universel.',
    },
    sources: ['nahlawi1973', 'acta-prunus2007', 'rhs-cerasifera'],
  },
  {
    id: 'actinidia-deliciosa',
    name: 'Actinidia deliciosa',
    author: '(A.Chev.) C.F.Liang & A.R.Ferguson',
    family: 'Actinidiaceae',
    common: { fr: ['kiwi', 'actinidia'], en: ['kiwifruit'], de: ['Kiwi'] },
    difficulty: 'moderate',
    sex: true,
    cut: {
      types: ['soft', 'semi', 'hard'],
      substrate: { en: 'Perlite–vermiculite 1:1, or peat–perlite, under intermittent mist.', fr: 'Perlite-vermiculite 1:1, ou tourbe-perlite, sous brumisation intermittente.' },
      when: { en: 'Herbaceous June–July (or late April–May depending on region); semi-hardwood in summer; hardwood from winter pruning.', fr: 'Herbacée juin–juillet (ou fin avril–mai selon la région) ; semi-aoûtée en été ; aoûtée issue de la taille d’hiver.' },
      hormone: { en: 'IBA liquid quick dip: 500–6 000 ppm tested; 4 000–6 000 ppm is common, and 6 000 ppm performed best in one extension trial. Avoid excess.', fr: 'Trempage rapide d’AIB liquide : 500–6 000 ppm testés ; 4 000–6 000 ppm est courant, et 6 000 ppm a donné le meilleur résultat dans un essai de vulgarisation. Éviter l’excès.' },
      rooting: { en: '4–8 weeks under mist.', fr: '4–8 semaines sous brumisation.' },
      protocol: {
        en: 'Take 10–15 cm herbaceous cuttings in June–July, cut just below a leaf node, keep one leaf reduced by half. Dip 5 seconds in IBA, plant in perlite–vermiculite 1:1 or peat–perlite, and root under intermittent mist (5 s every 5 min in daylight), 50 % shade, 21–23 °C. Herbaceous cuttings root more evenly than hardened ones. Pot on after rooting and plant out when the vine reaches about 1 m.',
        fr: 'Prélever des boutures herbacées de 10–15 cm en juin–juillet, couper juste sous un nœud feuillé, garder une feuille réduite de moitié. Tremper 5 secondes dans l’AIB, planter dans perlite-vermiculite 1:1 ou tourbe-perlite, et raciner sous brumisation intermittente (5 s toutes les 5 min le jour), 50 % d’ombrage, 21–23 °C. Les boutures herbacées racinent plus régulièrement que les aoûtées. Rempoter après enracinement et planter en place quand la liane atteint environ 1 m.',
      },
      src: ['alabama-kiwi', 'ucanr-kiwi', 'ishs-kiwi', 'osu-kiwi'],
    },
    layer: {
      type: 'simple',
      when: { en: 'Spring, on a one-year-old shoot.', fr: 'Printemps, sur une pousse d’un an.' },
      protocol: {
        en: 'Lay a one-year shoot into a 10–15 cm trench, tip out, peg it and keep the soil moist. Separate after 6–8 months. Slower than cuttings but needs no mist bench.',
        fr: 'Coucher une pousse d’un an dans une tranchée de 10–15 cm, pointe dehors, la fixer et garder le sol humide. Séparer après 6–8 mois. Plus lent que la bouture mais sans banc de brumisation.',
      },
      src: ['rhs-layering'],
    },
    graft: null,
    note: {
      en: 'The species is dioecious: seed gives unknown sexes, while a cutting or a layer keeps the sex of the mother vine. A. chinensis (yellow kiwifruit) follows the same protocol but is less hardy and more exposed to late frost; in a cool garden, A. deliciosa ‘Hayward’ remains the safe choice.',
      fr: 'L’espèce est dioïque : le semis donne des sexes inconnus, tandis qu’une bouture ou une marcotte conserve le sexe du pied mère. A. chinensis (kiwi jaune) suit le même protocole mais est moins rustique et plus exposé aux gelées tardives ; dans un jardin frais, A. deliciosa ‘Hayward’ reste le choix sûr.',
    },
    sources: ['alabama-kiwi', 'ucanr-kiwi', 'ishs-kiwi', 'osu-kiwi', 'rhs-layering'],
  },
  {
    id: 'actinidia-chinensis',
    name: 'Actinidia chinensis',
    author: 'Planch.',
    family: 'Actinidiaceae',
    common: { fr: ['kiwi jaune', 'kiwi de Chine'], en: ['gold kiwifruit', 'Chinese kiwifruit'], de: ['Gelbe Kiwi', 'Chinesische Kiwi'] },
    difficulty: 'moderate',
    sex: true,
    cut: {
      types: ['soft', 'semi', 'hard'],
      substrate: { en: 'Perlite–vermiculite 1:1, or peat–perlite, under intermittent mist.', fr: 'Perlite-vermiculite 1:1, ou tourbe-perlite, sous brumisation intermittente.' },
      when: { en: 'Herbaceous June–July; semi-hardwood in summer; hardwood from winter pruning.', fr: 'Herbacée juin–juillet ; semi-aoûtée en été ; aoûtée issue de la taille d’hiver.' },
      hormone: { en: 'IBA quick dip: 4 000–6 000 ppm is common; avoid excess.', fr: 'Trempage rapide d’AIB : 4 000–6 000 ppm est courant ; éviter l’excès.' },
      rooting: { en: '4–8 weeks under mist.', fr: '4–8 semaines sous brumisation.' },
      protocol: {
        en: 'Follow the green kiwifruit (A. deliciosa) recipe: 10–15 cm herbaceous cuttings in June–July, cut below a node, one leaf halved, a 5-second IBA dip, perlite–vermiculite 1:1 or peat–perlite, intermittent mist, 50 % shade, 21–23 °C. A. chinensis is less winter-hardy and flowers earlier, so its buds and flowers are more exposed to late frost than the green kiwi.',
        fr: 'Suivre la recette du kiwi vert (A. deliciosa) : boutures herbacées de 10–15 cm en juin–juillet, coupe sous un nœud, une feuille réduite de moitié, trempage 5 secondes dans l’AIB, perlite-vermiculite 1:1 ou tourbe-perlite, brumisation intermittente, 50 % d’ombrage, 21–23 °C. A. chinensis est moins rustique et fleurit plus tôt : ses bourgeons et fleurs sont plus exposés aux gelées tardives que le kiwi vert.',
      },
      src: ['alabama-kiwi', 'ucanr-kiwi', 'ishs-kiwi', 'osu-kiwi'],
    },
    layer: {
      type: 'simple',
      when: { en: 'Spring, on a one-year-old shoot.', fr: 'Printemps, sur une pousse d’un an.' },
      protocol: {
        en: 'Lay a one-year shoot into a 10–15 cm trench, tip out, peg it and keep moist; separate after 6–8 months. As with cuttings, the layer keeps the sex and the variety of the mother vine.',
        fr: 'Coucher une pousse d’un an dans une tranchée de 10–15 cm, pointe dehors, la fixer et garder humide ; séparer après 6–8 mois. Comme la bouture, la marcotte garde le sexe et la variété du pied mère.',
      },
      src: ['rhs-layering'],
    },
    graft: null,
    note: {
      en: 'Dioecious: seed gives unknown sexes, while a cutting or a layer keeps the sex and the clone of the mother vine. Commercial gold varieties are usually grafted onto a kiwifruit rootstock (see the grafting tab); for a garden vine, own-rooted cuttings are fine and can regrow from the base after a hard frost.',
      fr: 'Espèce dioïque : le semis donne des sexes inconnus, tandis qu’une bouture ou une marcotte garde le sexe et le clone du pied mère. Les variétés dorées du commerce sont en général greffées sur un porte-greffe de kiwi (voir l’onglet greffe) ; pour une liane de jardin, les boutures franches de pied conviennent et peuvent repartir de la base après un gel fort.',
    },
    sources: ['alabama-kiwi', 'ucanr-kiwi', 'ishs-kiwi', 'osu-kiwi', 'rhs-layering'],
  },
  {
    id: 'rheum-rhabarbarum',
    name: 'Rheum rhabarbarum',
    author: 'L.',
    family: 'Polygonaceae',
    common: { fr: ['rhubarbe', 'rhubarbe des jardins'], en: ['rhubarb', 'garden rhubarb'], de: ['Rhabarber', 'Garten-Rhabarber'] },
    difficulty: 'easy',
    cut: {
      types: ['root'],
      substrate: { en: 'Fertile, well-drained soil; each divided piece keeps part of the thick rhizome with its roots and at least one bud.', fr: 'Sol fertile et bien drainé ; chaque éclat garde une partie du rhizome charnu, ses racines et au moins un bourgeon.' },
      when: { en: 'Dormant season, autumn to early spring (lift and split about November).', fr: 'Repos végétatif, de l’automne au début du printemps (déterrer et diviser vers novembre).' },
      hormone: { en: 'Not used: the division already carries its own roots and buds, so rooting hormone is pointless.', fr: 'Inutile : la division porte déjà ses racines et ses bourgeons, l’hormone de bouturage n’apporte rien.' },
      rooting: { en: 'The divided crown re-establishes in one season and crops the next.', fr: 'L’éclat se réinstalle en une saison et produit l’année suivante.' },
      protocol: {
        en: 'Rhubarb is propagated by crown division, not by a cutting taken from a stem. Lift a dormant crown and split it with a spade so each piece keeps a section of the thick rhizome, its own roots and at least one bud (eye); replant at the same depth with the buds just at the surface, discarding the old centre. Divide every five years or so to keep the plant vigorous.',
        fr: 'La rhubarbe se multiplie par division de la couronne, pas par une bouture prélevée sur une tige. Déterrer une couronne au repos et la fendre à la bêche pour que chaque éclat garde une portion du rhizome charnu, ses propres racines et au moins un bourgeon (œil) ; replanter à la même profondeur, les bourgeons affleurant, en écartant le vieux centre. Diviser tous les cinq ans environ pour garder la plante vigoureuse.',
      },
      src: ['rhs-rhubarb'],
    },
    layer: {
      type: 'none',
      why: {
        en: 'A herbaceous perennial with no long, flexible stems and no aerial shoots to peg down; crown division replaces layering entirely.',
        fr: 'Une vivace herbacée sans longues tiges souples ni rameaux aériens à coucher ; la division de la couronne remplace entièrement le marcottage.',
      },
    },
    graft: {
      en: 'Rhubarb is never grafted: the edible stalk comes from the crown and its leaves, and division reproduces a named variety exactly, so grafting has no place in its propagation.',
      fr: 'La rhubarbe n’est jamais greffée : le pétiole comestible naît de la couronne et de ses feuilles, et la division reproduit fidèlement une variété nommée ; la greffe n’a donc aucune place dans sa multiplication.',
    },
    note: {
      en: 'Raised from seed, seedlings differ from the named variety and are slower to crop, so division is the standard and seed is for breeding or trying new colours.',
      fr: 'Issus de graines, les semis diffèrent de la variété nommée et mettent plus de temps à produire : la division est la règle, la graine sert à la sélection ou à essayer de nouvelles couleurs.',
    },
    sources: ['rhs-rhubarb'],
  },
];

export const STEPS = [
  {
    title: { en: 'Choose the mother plant, then the method', fr: 'Choisir la plante mère, puis la méthode' },
    body: {
      en: 'Young, healthy, virus-free stock first. Then match the method to the wood available: tender shoot for softwood, hardened current-year shoot for semi-hardwood, dormant leafless shoot for hardwood, root for a suckering plant.',
      fr: 'D’abord un pied jeune, sain et sans virus. Ensuite adapter la méthode au bois disponible : pousse tendre pour l’herbacée, pousse de l’année durcie pour la semi-aoûtée, bois dormant sans feuilles pour l’aoûtée, racine pour une plante qui drageonne.',
    },
  },
  {
    title: { en: 'Prepare a clean, drained medium', fr: 'Préparer un substrat propre et drainant' },
    body: {
      en: 'Mix peat or coir with perlite, sand or vermiculite; never garden soil in a closed frame. Clean the tools with alcohol between plants. A medium that stays wet is the most common cause of failure.',
      fr: 'Mélanger tourbe ou coco avec perlite, sable ou vermiculite ; jamais de terre de jardin dans un châssis fermé. Nettoyer les outils à l’alcool entre les plants. Un substrat qui reste détrempé est la cause d’échec la plus fréquente.',
    },
  },
  {
    title: { en: 'Cut, wound and treat', fr: 'Couper, blesser et traiter' },
    body: {
      en: 'A sharp blade, a cut just below a node, a slanted base and a light wound. Apply auxin only at the recommended concentration, as a quick dip or a thin talc film. Shake off the excess.',
      fr: 'Une lame affûtée, une coupe juste sous un nœud, une base en biseau et une légère entaille. Appliquer l’auxine uniquement à la concentration recommandée, en trempage rapide ou en fine pellicule de talc. Secouer l’excès.',
    },
  },
  {
    title: { en: 'Control water, heat and light', fr: 'Maîtriser eau, chaleur et lumière' },
    body: {
      en: 'Leaves in humid air, base in a drained medium at 20–25 °C, bright indirect light. Open the cover daily for a few minutes to exchange air and remove condensation.',
      fr: 'Feuilles dans un air humide, base dans un substrat drainé à 20–25 °C, lumière vive indirecte. Ouvrir la protection quelques minutes par jour pour renouveler l’air et retirer la condensation.',
    },
  },
  {
    title: { en: 'Check before pulling', fr: 'Vérifier avant de tirer' },
    body: {
      en: 'Look for white root tips at the drainage holes or by gently lifting the edge with a knife. A tug can break the only roots. Pot on when roots are 2–3 cm long, not when the cutting merely looks alive.',
      fr: 'Chercher des pointes de racines blanches aux trous de drainage ou en soulevant doucement le bord avec une lame. Une traction peut casser les seules racines. Rempoter quand elles font 2–3 cm, pas quand la bouture semble simplement vivante.',
    },
  },
  {
    title: { en: 'Harden off and label', fr: 'Endurcir et étiqueter' },
    body: {
      en: 'Reduce mist and shade over one to two weeks, then pot in a growing mix. Label with species, cultivar, sex if dioecious, and date. A rooted cutting is a clone: it keeps every character of the mother plant, including its diseases.',
      fr: 'Réduire brumisation et ombrage en une à deux semaines, puis rempoter dans un substrat de culture. Étiqueter avec l’espèce, le cultivar, le sexe si l’espèce est dioïque, et la date. Une bouture racinée est un clone : elle conserve tous les caractères du pied mère, y compris ses maladies.',
    },
  },
];

export const CONFUSIONS = [
  {
    wrong: { en: 'A cutting and a layer are the same thing.', fr: 'Une bouture et une marcotte, c’est la même chose.' },
    right: { en: 'A cutting is separated from the mother plant before rooting; a layer roots while still attached, then is separated. The layer never lacks water, which is why it is slower but safer.', fr: 'Une bouture est séparée de la plante mère avant l’enracinement ; une marcotte raciné encore attachée, puis est séparée. La marcotte ne manque jamais d’eau, d’où sa lenteur mais sa sûreté.' },
    src: ['rhs-layering'],
  },
  {
    wrong: { en: 'More rooting hormone means more roots.', fr: 'Plus d’hormone de bouturage signifie plus de racines.' },
    right: { en: 'Above the species optimum, auxin causes callus, necrosis and fewer roots. Concentration, formulation and dipping time all count; follow the label.', fr: 'Au-delà de l’optimum de l’espèce, l’auxine provoque du cal, des nécroses et moins de racines. Concentration, formulation et durée de trempage comptent ; suivre l’étiquette.' },
    src: ['hartmann2011', 'gunes2020'],
  },
  {
    wrong: { en: 'A cutting can root in a glass of water like a houseplant.', fr: 'Une bouture peut raciner dans un verre d’eau comme une plante d’intérieur.' },
    right: { en: 'Some easy plants do, but woody cuttings often rot or make fragile water roots. A drained medium, humidity and oxygen at the base give stronger roots.', fr: 'Quelques plantes faciles le font, mais les boutures ligneuses pourrissent souvent ou font des racines d’eau fragiles. Un substrat drainé, de l’humidité et de l’oxygène à la base donnent des racines plus solides.' },
    src: ['ncsu-cuttings'],
  },
  {
    wrong: { en: '“Aoûtée” means a cutting taken in August.', fr: '« Aoûtée » signifie une bouture prélevée en août.' },
    right: { en: 'It describes wood that has hardened and lost its green colour, whatever the month. Hardwood cuttings are taken in dormancy, often in winter.', fr: 'Cela décrit un bois durci qui a perdu sa couleur verte, quel que soit le mois. Les boutures aoûtées se prélèvent en repos, souvent en hiver.' },
    src: ['rhs-hardwood'],
  },
  {
    wrong: { en: 'If it is still green, it will root.', fr: 'Si c’est encore vert, ça va raciner.' },
    right: { en: 'Green means alive, not capable of rooting. Reserves, juvenility, timing and humidity decide. A cutting can stay green for weeks and never form a root.', fr: 'Vert signifie vivant, pas capable de raciner. Réserves, juvénilité, timing et humidité décident. Une bouture peut rester verte des semaines sans jamais former de racine.' },
    src: ['ncsu-cuttings'],
  },
  {
    wrong: { en: 'A clone is automatically healthier than a seedling.', fr: 'Un clone est forcément plus sain qu’un semis.' },
    right: { en: 'A clone copies the mother plant, including its viruses. Raspberry and blackberry stocks accumulate viruses; use certified virus-free material.', fr: 'Un clone copie la plante mère, virus compris. Les framboisiers et ronces accumulent les virus ; utiliser du matériel certifié sans virus.' },
    src: ['rhs-idaeus'],
  },
  {
    wrong: { en: 'Layering is only for branches you cannot cut.', fr: 'Le marcottage ne sert que pour les branches qu’on ne peut pas couper.' },
    right: { en: 'It is also the best route for plants that root poorly from cuttings, and for keeping a large branch without a mist bench. Air layering is standard for Citrus, olive and pistachio.', fr: 'C’est aussi la meilleure voie pour les plantes qui racinent mal en bouture, et pour conserver une grosse branche sans banc de brumisation. Le marcottage aérien est classique pour les agrumes, l’olivier et le pistachier.' },
    src: ['rhs-layering', 'rhs-airlayer'],
  },
  {
    wrong: { en: 'Roots visible through the pot mean the plant is ready to go outside.', fr: 'Des racines visibles à travers le pot signifient que la plante est prête à sortir.' },
    right: { en: 'It means roots have reached the wall, not that they are hardened. Acclimatize gradually: shade, wind and dry air kill more young plants than the cutting stage did.', fr: 'Cela signifie que les racines ont atteint la paroi, pas qu’elles sont endurcies. Acclimater progressivement : ombre, vent et air sec tuent plus de jeunes plants que l’étape de bouturage.' },
    src: ['ncsu-cuttings'],
  },
];

export const CORRECTIONS = [
  {
    title: { en: 'Citrus: own-rooted plants lose rootstock benefits', fr: 'Agrumes : les plants sur leurs propres racines perdent les apports du porte-greffe' },
    body: {
      en: 'Semi-hardwood cuttings with IBA, mist and bottom heat can root, and air layering is possible. For commercial production, and in cold or wet gardens, grafting or budding onto a suitable rootstock remains preferable because own-rooted cuttings and layers lack its soil and disease tolerance.',
      fr: 'Les boutures semi-aoûtées avec AIB, brumisation et chaleur de fond peuvent raciner, et le marcottage aérien est possible. Pour la production commerciale, et dans les jardins froids ou humides, le greffage ou l’écussonnage sur un porte-greffe adapté reste préférable, car les boutures et marcottes sur leurs propres racines ne bénéficient pas de sa tolérance au sol et aux maladies.',
    },
    src: ['crfg', 'andrade2003', 'tamu-airlayer'],
  },
  {
    title: { en: 'Poncirus: prioritise juvenility over auxin', fr: 'Poncirus : privilégier la juvénilité plutôt que l’auxine' },
    body: {
      en: 'One 2019 trial found no significant effect of IBA or growth-promoting bacteria, but other trials report season- and genotype-dependent auxin effects; do not turn this single result into a universal rule. Use young stock: rooting was 100 % from 1–2-year-old plants and 0 % from 15–25-year-old plants. Do not rely on hormone alone.',
      fr: 'Un essai de 2019 n’a trouvé aucun effet significatif de l’AIB ni des bactéries favorisantes, mais d’autres essais rapportent des effets de l’auxine selon la saison et le génotype ; ne pas transformer ce résultat isolé en règle universelle. Utiliser des plants jeunes : l’enracinement a été de 100 % sur des plants de 1–2 ans et de 0 % sur des plants de 15–25 ans. Ne pas compter sur la seule hormone.',
    },
    src: ['bhusal2003', 'cinar2019'],
  },
  {
    title: { en: 'Eucalyptus: limit the 95 % rooting result to juvenile material under mist', fr: 'Eucalyptus : limiter le résultat de 95 % au matériel juvénile sous brumisation' },
    body: {
      en: 'Davidson’s 95 % figure applies to seedling cuttings rooted in water under mist, not to mature trees or an unaided windowsill jar. The same work found no rooting from trees five years and older, as an inhibitor accumulates with age. Use juvenile material and do not generalize water rooting.',
      fr: 'Les 95 % de Davidson concernent des boutures issues de semis, racinées dans l’eau sous brumisation, et non des arbres adultes ou un bocal laissé sur un rebord de fenêtre. Le même travail n’observe aucun enracinement à partir d’arbres de cinq ans et plus, un inhibiteur s’accumulant avec l’âge. Utiliser du matériel juvénile et ne pas généraliser l’enracinement dans l’eau.',
    },
    src: ['davidson1974'],
  },
  {
    title: { en: 'Hippophae: adjust the IBA dose and avoid excess', fr: 'Hippophae : adapter la dose d’AIB et éviter les excès' },
    body: {
      en: 'In a cultivar trial testing 0, 500, 1 000 and 2 000 ppm, 1 000 ppm IBA gave the best rooting (about 96 %), 2 000 ppm reduced it (about 79 %), and untreated cuttings also rooted. Use 500–1 000 ppm as a trial-informed range, not a universal optimum; hormone is not indispensable.',
      fr: 'Dans un essai variétal testant 0, 500, 1 000 et 2 000 ppm, 1 000 ppm d’AIB donnaient le meilleur enracinement (environ 96 %), 2 000 ppm le réduisaient (environ 79 %) et les boutures non traitées racinaient aussi. Utiliser 500–1 000 ppm comme une plage issue de l’essai, non comme un optimum universel ; l’hormone n’est pas indispensable.',
    },
    src: ['gunes2020'],
  },
  {
    title: { en: 'Selenicereus: adapt segment length and callus duration to the protocol', fr: 'Selenicereus : adapter la longueur des segments et la durée du cal au protocole' },
    body: {
      en: 'Kakade et al. (2019) recommend 40 ± 5 cm segments, while other trials find 30 cm optimal; neither length is universal. The CTAHR guide supports a 5–7-day callus period. If a wider 5–8-day range is used, treat the upper bound as a practical precaution rather than a trial result.',
      fr: 'Kakade et al. (2019) recommandent des segments de 40 ± 5 cm, tandis que d’autres essais trouvent 30 cm optimal ; aucune de ces longueurs n’est universelle. Le guide du CTAHR étaye un cal de 5–7 jours. Si une plage élargie de 5–8 jours est utilisée, considérer sa borne haute comme une précaution pratique et non comme un résultat d’essai.',
    },
    src: ['kakade2019', 'ctahr-pitaya'],
  },
  {
    title: { en: 'Prunus cerasifera: adjust IBA to the clone and interpret percentages cautiously', fr: 'Prunus cerasifera : adapter l’AIB au clone et interpréter les pourcentages avec prudence' },
    body: {
      en: 'Nahlawi & Howard support 5 000 ppm IBA as an optimum for Myrobalan B; later reviews give 3 000–5 000 ppm. Rooting remains strongly clone- and season-dependent. The 20–91 % range lacks a traceable citation and must not be treated as a universal expectation.',
      fr: 'Nahlawi & Howard étayent 5 000 ppm d’AIB comme optimum pour Myrobalan B ; des revues ultérieures donnent 3 000–5 000 ppm. L’enracinement reste très dépendant du clone et de la saison. La plage de 20–91 % n’est accompagnée d’aucune citation traçable et ne doit pas être considérée comme un résultat universel.',
    },
    src: ['nahlawi1973', 'acta-prunus2007'],
  },
  {
    title: { en: 'Actinidia: follow the auxin label and avoid excess', fr: 'Actinidia : suivre l’étiquette de l’auxine et éviter les excès' },
    body: {
      en: 'Reported values span 500–6 000 ppm IBA: 500–4 000 ppm were tested in the cited trials, 4 000–6 000 ppm are common, and 6 000 ppm performed best in one extension comparison. These are not universal optima; follow the product label, because excess auxin can cause callus and necrosis.',
      fr: 'Les valeurs rapportées vont de 500 à 6 000 ppm d’AIB : des doses de 500 à 4 000 ppm ont été testées dans les essais cités, des doses de 4 000 à 6 000 ppm sont courantes et la dose de 6 000 ppm a donné le meilleur résultat dans une comparaison de vulgarisation. Ces valeurs ne sont pas des optima universels ; suivre l’étiquette du produit, car l’excès d’auxine peut provoquer du cal et des nécroses.',
    },
    src: ['alabama-kiwi', 'ishs-kiwi'],
  },
  {
    title: { en: 'Olive: adjust the protocol to cultivar and rooting stage', fr: 'Olivier : adapter le protocole au cultivar et au stade d’enracinement' },
    body: {
      en: 'IBA at 0.2–0.3 % (2 000–3 000 ppm) is plausible, and trials extend to 5 000 ppm. Rooting varies from 20 to 90 % with cultivar, wood age, temperature and mist. Air-layer roots appear after about 1.5–2 months; this marks root appearance, not a finished plant. Stop bottom heat when roots appear.',
      fr: 'L’AIB à 0,2–0,3 % (2 000–3 000 ppm) est plausible et les essais vont jusqu’à 5 000 ppm. L’enracinement varie de 20 à 90 % selon le cultivar, l’âge du bois, la température et la brumisation. Les racines du marcottage aérien apparaissent après environ 1,5–2 mois ; cela marque leur apparition, pas l’obtention d’un plant fini. Arrêter la chaleur de fond dès l’apparition des racines.',
    },
    src: ['florida-olive', 'swan-olive'],
  },
  {
    title: { en: 'Pinus: juvenile wood and species-specific cold storage', fr: 'Pinus : bois juvénile et stockage au froid propre à chaque espèce' },
    body: {
      en: 'P. mugo and P. strobus still require juvenile wood, auxin and several months; “easier” is relative, not easy. Semi-hardwood P. mugo and hardwood P. strobus remain slow. Cold storage at 4 °C for four weeks improved rooting in P. halepensis, not P. sylvestris; do not transfer it as a general pine rule.',
      fr: 'P. mugo et P. strobus demandent encore du bois juvénile, de l’auxine et plusieurs mois ; « plus facile » ne signifie pas facile. Les boutures semi-aoûtées de P. mugo et aoûtées de P. strobus restent lentes. Un stockage à 4 °C pendant quatre semaines a amélioré l’enracinement chez P. halepensis, pas chez P. sylvestris ; ne pas le transposer en règle générale pour les pins.',
    },
    src: ['ncsu-cuttings', 'riov2020'],
  },
  {
    title: { en: 'Hardwood cuttings: distinguish wood maturity from calendar month', fr: 'Boutures aoûtées : distinguer la maturité du bois du mois calendrier' },
    body: {
      en: '“Aoûtée” describes wood that has hardened and lost its green colour, whatever the month. In February, the wood is dormant hardwood, not a hardened current-year shoot; take hardwood cuttings during dormancy and do not infer physiological stage from the calendar alone.',
      fr: '« Aoûtée » décrit un bois qui a durci et perdu sa couleur verte, quel que soit le mois. En février, le bois prélevé est dormant, et non une pousse de l’année durcie ; prélever les boutures aoûtées pendant le repos et ne pas déduire le stade physiologique du seul calendrier.',
    },
    src: ['rhs-hardwood', 'hartmann2011'],
  },
  {
    title: { en: 'Protocols: distinguish trials from horticultural practice', fr: 'Protocoles : distinguer les essais de la pratique horticole' },
    body: {
      en: 'Base protocols and doses on manuals, extension guides and peer-reviewed trials. Identify single-trial results and horticultural practices, including callus timing, rather than presenting them as universal rules.',
      fr: 'Fonder les protocoles et les doses sur des manuels, guides de vulgarisation et essais à comité de lecture. Identifier les résultats d’essais isolés et les pratiques horticoles, y compris la durée du cal, au lieu de les présenter comme des règles universelles.',
    },
    src: ['hartmann2011', 'ncsu-cuttings'],
  },
];
