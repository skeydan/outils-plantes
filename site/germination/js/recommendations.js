// Dormancy-breaking recommendations, one block per species of data.js.
//
// The course notes from which this tab started mixed laboratory protocols,
// nursery practice and merchant instructions. Here each species gets a
// structured recommendation — treatment, temperature, duration, light — plus a
// note where the sources disagree, and the sources themselves. Ecology is the
// natural-history summary that was in the notes but not yet in the tab; the
// false-precision coat table of the PDF is still not reproduced (see the
// corrections in data.js).
//
// Fields are bilingual {en, fr}. Every id in `sources` exists in sources.js.

export const RECOMMENDATIONS = {
  'acacia-baileyana': {
    ecology: {
      text: {
        en: 'Native to a small area around Cootamundra and Temora in New South Wales and widely planted; a fast, short-lived legume of dry, stony woodland. Its hard seeds form a long-lived soil seed bank, a strategy against drought and fire, and the roots carry nitrogen-fixing Rhizobium nodules. Seeds fall near the parent and are moved by water and ants.',
        fr: 'Originaire d’une petite région autour de Cootamundra et Temora, en Nouvelle-Galles du Sud, et largement planté ; légumineuse rapide et de vie courte des boisements secs et pierreux. Ses graines dures forment une banque de graines durable dans le sol, une stratégie contre la sécheresse et le feu, et les racines portent des nodosités à Rhizobium fixatrices d’azote. Les graines tombent près du pied mère et sont déplacées par l’eau et les fourmis.',
      },
      sources: ['worldwidewattle', 'park2021', 'bask2014'],
    },
    recommendation: {
      treatment: {
        en: 'Break the hard coat: nick the seed with a file or sandpaper, or pour water at 80–100 °C over it and leave it to soak 12–24 h. Sulfuric acid is a fallback.',
        fr: 'Briser le tégument dur : entailler la graine à la lime ou au papier de verre, ou verser de l’eau à 80–100 °C dessus et laisser tremper 12–24 h. L’acide sulfurique est une solution de repli.',
      },
      temperature: { en: 'Sow at 20–30 °C; 30 °C after the hot-water soak.', fr: 'Semer à 20–30 °C ; 30 °C après le trempage à l’eau chaude.' },
      duration: { en: 'Soak 12–24 h; germination in 1–3 weeks.', fr: 'Trempage 12–24 h ; germination en 1–3 semaines.' },
      light: { en: 'Not required; light indifferent.', fr: 'Non nécessaire ; lumière indifférente.' },
      note: {
        en: 'Park & Cho (2021): nicking 85 %, water at 80 °C for 60 min 76 %, untreated 18–20 %. Long boiling kills the embryo; a brief temperature change is what opens the lens.',
        fr: 'Park & Cho (2021) : entaille 85 %, eau à 80 °C pendant 60 min 76 %, témoin 18–20 %. Une ébullition prolongée tue l’embryon ; c’est le changement bref de température qui ouvre la lentille.',
      },
      sources: ['park2021', 'wpsm', 'worldwidewattle'],
    },
  },

  'actinidia-deliciosa': {
    ecology: {
      text: {
        en: 'Native to central and eastern China, in the Yangtze valleys at 800–1 400 m; a deciduous liana of warm, humid summers and cold winters. Its small seeds sit in a fleshy berry dispersed by birds and mammals. The embryo is physiologically dormant: moist cold releases it, and a closed canopy (far-red light) keeps it from germinating until a gap opens. The species is dioecious and insect-pollinated.',
        fr: 'Originaire du centre et de l’est de la Chine, dans les vallées du Yangtsé entre 800 et 1 400 m ; liane caduque des étés chauds et humides et des hivers froids. Ses petites graines sont logées dans une baie charnue dispersée par les oiseaux et les mammifères. L’embryon est physiologiquement dormant : le froid humide le libère, et une canopée fermée (lumière rouge lointain) l’empêche de germer tant qu’une trouée ne s’ouvre pas. L’espèce est dioïque et pollinisée par les insectes.',
      },
      sources: ['windauer2016', 'efloras'],
    },
    recommendation: {
      treatment: {
        en: 'Moist cold stratification at 2–5 °C for at least 3 weeks, then sow at alternating 20/30 °C; a one-day GA₃ soak can replace cold in some trials.',
        fr: 'Stratification froide humide à 2–5 °C pendant au moins 3 semaines, puis semis à 20/30 °C alternés ; un trempage de GA₃ d’un jour peut remplacer le froid dans certains essais.',
      },
      temperature: { en: '2–5 °C for cold; 20/30 °C alternating for germination.', fr: '2–5 °C pour le froid ; 20/30 °C alternés pour la germination.' },
      duration: { en: '3–5 weeks cold; germination over several weeks.', fr: '3–5 semaines de froid ; germination en plusieurs semaines.' },
      light: { en: 'Surface sow; far-red (shade) inhibits, red light has no effect.', fr: 'Semer en surface ; le rouge lointain (ombre) inhibe, la lumière rouge est sans effet.' },
      note: {
        en: 'A. chinensis (yellow kiwi) follows the same protocol. Maghdouri et al. (2021): 3–5 weeks at 4 °C, then peat–perlite 1:1. Lawes & Anderson (1980): GA₃ for one day gave up to 94 %.',
        fr: 'A. chinensis (kiwi jaune) suit le même protocole. Maghdouri et al. (2021) : 3–5 semaines à 4 °C, puis tourbe-perlite 1:1. Lawes & Anderson (1980) : le GA₃ pendant un jour a donné jusqu’à 94 %.',
      },
      sources: ['windauer2016', 'wpsm', 'maghdouri2021'],
    },
  },

  'citrus-sinensis': {
    ecology: {
      text: {
        en: 'Native to southern China and South-East Asia; a subtropical tree. The hesperidium is dispersed by animals, and the seeds are recalcitrant to intermediate: they germinate quickly in warm, moist conditions and die if dried. Flowers are insect-pollinated; commercial trees are grafted.',
        fr: 'Originaire du sud de la Chine et d’Asie du Sud-Est ; arbre subtropical. L’hespéride est dispersé par les animaux, et les graines sont récalcitrantes à intermédiaires : elles germent vite au chaud et à l’humide et meurent si on les sèche. Les fleurs sont pollinisées par les insectes ; les arbres commerciaux sont greffés.',
      },
      sources: ['prosea', 'luro2023'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed only: extract it from a ripe fruit, rinse off the pulp and sow at once. No drying, no cold, no scarification.',
        fr: 'Graine fraîche uniquement : l’extraire d’un fruit mûr, rincer la pulpe et semer aussitôt. Ni séchage, ni froid, ni scarification.',
      },
      temperature: { en: '25–30 °C.', fr: '25–30 °C.' },
      duration: { en: '2–4 weeks.', fr: '2–4 semaines.' },
      light: { en: 'Not required.', fr: 'Non nécessaire.' },
      note: {
        en: 'The course notes’ 3 % H₂O₂ for 5 min is a disinfection practice, not a dormancy treatment, and its cited DOI does not resolve; it is not relied on here.',
        fr: 'Le bain de H₂O₂ à 3 % pendant 5 min des notes de cours est une désinfection, pas un traitement de dormance, et le DOI cité ne se résout pas ; il n’est pas retenu ici.',
      },
      sources: ['luro2023', 'saipari1998'],
    },
  },

  'eucalyptus-deglupta': {
    ecology: {
      text: {
        en: 'Native to the Philippines, Indonesia and Papua New Guinea; a tropical, humid, fast-growing pioneer of disturbed ground. Tiny seeds in woody capsules are dispersed by wind and water. Fresh seed is non-dormant and surface-sown, and light helps. The fire cues of Australian eucalypts are not a general rule for this tropical species.',
        fr: 'Originaire des Philippines, d’Indonésie et de Papouasie-Nouvelle-Guinée ; pionnier tropical, humide et à croissance rapide des sols perturbés. Les graines minuscules, dans des capsules ligneuses, sont dispersées par le vent et l’eau. Les graines fraîches ne sont pas dormantes et se sèment en surface, et la lumière aide. Les signaux du feu des eucalyptus australiens ne sont pas une règle générale pour cette espèce tropicale.',
      },
      sources: ['cabi-euc', 'wpsm'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed, surface-sown or only very lightly covered; no scarification, smoke or cold needed.',
        fr: 'Graines fraîches, semées en surface ou à peine recouvertes ; ni scarification, ni fumée, ni froid.',
      },
      temperature: { en: '18–25 °C (merchant 18–20 °C; some trials 25–30 °C).', fr: '18–25 °C (semencier 18–20 °C ; certains essais 25–30 °C).' },
      duration: { en: '1–3 weeks (often 2–4).', fr: '1–3 semaines (souvent 2–4).' },
      light: { en: 'Light helps; do not bury the seed.', fr: 'La lumière aide ; ne pas enterrer la graine.' },
      note: {
        en: 'Semences du Puy: 18–20 °C, very lightly covered, about 44 % laboratory germination. The fire treatments of Australian eucalypts are not a rule for this tropical species.',
        fr: 'Semences du Puy : 18–20 °C, à peine recouvertes, environ 44 % de germination en laboratoire. Les traitements par le feu des eucalyptus australiens ne sont pas une règle pour cette espèce tropicale.',
      },
      sources: ['wpsm', 'cabi-euc', 'sdp-eucalyptus'],
    },
  },

  'hippophae-rhamnoides': {
    ecology: {
      text: {
        en: 'Native to Europe and temperate Asia; a cold-tolerant pioneer of riverbanks and dry slopes. The roots fix nitrogen with Frankia, the orange fleshy fruit is bird-dispersed, and the seed is a hard achene with physiological dormancy that needs winter cold.',
        fr: 'Originaire d’Europe et d’Asie tempérée ; pionnier résistant au froid des berges et des pentes sèches. Les racines fixent l’azote avec Frankia, le fruit charnu orange est dispersé par les oiseaux, et la graine est un akène dur à dormance physiologique qui exige le froid de l’hiver.',
      },
      sources: ['wpsm', 'bask2014'],
    },
    recommendation: {
      treatment: {
        en: 'Cold moist stratification for 2–3 months at 2–5 °C, or autumn sowing; a 24 h soak and GA₃ can shorten the cold requirement.',
        fr: 'Stratification froide humide de 2 à 3 mois à 2–5 °C, ou semis d’automne ; un trempage de 24 h et le GA₃ peuvent raccourcir le besoin de froid.',
      },
      temperature: { en: '2–5 °C cold; sow at 20/30 °C or 20/25 °C.', fr: '2–5 °C pour le froid ; semer à 20/30 °C ou 20/25 °C.' },
      duration: { en: '90 days cold in the manual; 2–3 months with merchants; germination 2–4 weeks.', fr: '90 jours de froid dans le manuel ; 2–3 mois chez les semenciers ; germination 2–4 semaines.' },
      light: { en: 'Light slightly beneficial; do not bury deeply.', fr: 'Lumière légèrement bénéfique ; ne pas enterrer profondément.' },
      note: {
        en: 'WPSM: 90 days at 2–5 °C. Semences du Puy: 24 h soak + 2–3 months at 3–5 °C, about 55 % laboratory germination. Untreated seed germinates 6–60 % after 60 days.',
        fr: 'WPSM : 90 jours à 2–5 °C. Semences du Puy : trempage 24 h + 2–3 mois à 3–5 °C, environ 55 % de germination en laboratoire. Les graines non traitées germent à 6–60 % après 60 jours.',
      },
      sources: ['wpsm', 'kukshal2022', 'sdp-hippophae'],
    },
  },

  'nyctanthes-arbor-tristis': {
    ecology: {
      text: {
        en: 'Native to India, Sri Lanka and Nepal; a tropical to subtropical shrub or small tree. The white flowers open at dusk and are pollinated by moths. The dry capsule holds mucilaginous, non-dormant seeds dispersed by wind and water.',
        fr: 'Originaire d’Inde, du Sri Lanka et du Népal ; arbuste ou petit arbre tropical à subtropical. Les fleurs blanches s’ouvrent au crépuscule et sont pollinisées par les papillons de nuit. La capsule sèche contient des graines mucilagineuses et non dormantes, dispersées par le vent et l’eau.',
      },
      sources: ['kundu2025', 'cabi-nyctanthes'],
    },
    recommendation: {
      treatment: {
        en: 'Remove the capsule and mucilage, soak 12–24 h in water; no cold.',
        fr: 'Retirer la capsule et le mucilage, tremper 12–24 h dans l’eau ; pas de froid.',
      },
      temperature: { en: '25–30 °C (optimum 30 °C).', fr: '25–30 °C (optimum 30 °C).' },
      duration: { en: '1–2 weeks, up to 4.', fr: '1–2 semaines, jusqu’à 4.' },
      light: { en: 'Not required; bright indirect light after emergence.', fr: 'Non nécessaire ; lumière vive indirecte après la levée.' },
      note: {
        en: 'Kundu & Schmidt (2025): fresh seed is not dormant; 24 h soak, 30 °C, 50–85 % in about two weeks.',
        fr: 'Kundu & Schmidt (2025) : les graines fraîches ne sont pas dormantes ; trempage 24 h, 30 °C, 50–85 % en deux semaines environ.',
      },
      sources: ['kundu2025', 'cabi-nyctanthes'],
    },
  },

  'olea-europaea': {
    ecology: {
      text: {
        en: 'Native to the Mediterranean basin; an evergreen, drought-adapted tree. Flowers are wind-pollinated, and the oily drupe is dispersed by birds and mammals. The woody endocarp blocks the radicle and the embryo is also physiologically dormant, so germination is slow.',
        fr: 'Originaire du bassin méditerranéen ; arbre persistant adapté à la sécheresse. Les fleurs sont pollinisées par le vent, et la drupe huileuse est dispersée par les oiseaux et les mammifères. L’endocarpe ligneux bloque la radicule et l’embryon est aussi physiologiquement dormant : la germination est lente.',
      },
      sources: ['wpsm', 'ts-online'],
    },
    recommendation: {
      treatment: {
        en: 'Open the stone: crack or clip the endocarp at the radicle end, soak 24 h, then keep moist at 15 °C in the dark for 30 days. Garden alternative: soak 72 h and cold-stratify 2–6 months at 3–5 °C.',
        fr: 'Ouvrir le noyau : fendre ou découper l’endocarpe du côté de la radicule, tremper 24 h, puis garder humide à 15 °C à l’obscurité pendant 30 jours. Variante au jardin : trempage 72 h puis stratification froide de 2 à 6 mois à 3–5 °C.',
      },
      temperature: { en: '15 °C for 30 days, then 21–27 °C; cold route 3–5 °C.', fr: '15 °C pendant 30 jours, puis 21–27 °C ; voie froide 3–5 °C.' },
      duration: { en: '30 days (manual) or 2–6 months cold (merchants); germination 1–3 months.', fr: '30 jours (manuel) ou 2–6 mois de froid (semenciers) ; germination 1–3 mois.' },
      light: { en: 'Dark during the cool phase; light not required.', fr: 'Obscurité pendant la phase fraîche ; lumière non nécessaire.' },
      note: {
        en: 'WPSM opens the endocarp and gives 30 days at 15 °C; Semences du Puy soaks 72 h and gives 6 months at 3–5 °C (about 50 % laboratory germination); other growers give 2–3 months. For fresh seed, keep the mechanical + 15 °C route; cold is a slower garden fallback.',
        fr: 'Le WPSM ouvre l’endocarpe et donne 30 jours à 15 °C ; Semences du Puy fait tremper 72 h et donne 6 mois à 3–5 °C (environ 50 % de germination en laboratoire) ; d’autres producteurs donnent 2 à 3 mois. Pour des graines fraîches, retenir la voie mécanique + 15 °C ; le froid est une solution de repli plus lente au jardin.',
      },
      sources: ['wpsm', 'sdp-olea'],
    },
  },

  'pinus-sylvestris': {
    ecology: {
      text: {
        en: 'Native across northern Europe and Asia; a cold-tolerant tree pollinated by wind. The winged seeds are wind-dispersed and the roots form ectomycorrhizas. Fresh seed is non-dormant; stored seed needs moist cold.',
        fr: 'Originaire du nord de l’Europe et de l’Asie ; arbre résistant au froid, pollinisé par le vent. Les graines ailées sont dispersées par le vent et les racines forment des ectomycorhizes. Les graines fraîches ne sont pas dormantes ; les graines stockées ont besoin de froid humide.',
      },
      sources: ['wpsm', 'gymnosperm-db'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed needs no pretreatment. For stored seed, soak 36–40 h in aerated water at 20–25 °C, drain, then chill moist at 0–1 °C.',
        fr: 'Les graines fraîches ne demandent aucun prétraitement. Pour des graines stockées, tremper 36–40 h dans de l’eau aérée à 20–25 °C, égoutter, puis refroidir au frais et humide à 0–1 °C.',
      },
      temperature: { en: '0–1 °C for cold; sow at 20–25 °C.', fr: '0–1 °C pour le froid ; semer à 20–25 °C.' },
      duration: { en: '15–90 days cold; germination 1–3 weeks.', fr: '15–90 jours de froid ; germination 1–3 semaines.' },
      light: { en: 'Not required.', fr: 'Non nécessaire.' },
      note: {
        en: 'Mediterranean pines (P. halepensis, P. pinaster, pine nuts) need 1–2 months cold; temperate pines (P. sylvestris, P. nigra) 4–8 weeks for stored seed; fresh seed none. Never acid-scarify pine seed.',
        fr: 'Les pins méditerranéens (P. halepensis, P. pinaster, pignons) demandent 1 à 2 mois de froid ; les pins tempérés (P. sylvestris, P. nigra) 4 à 8 semaines pour des graines stockées ; les graines fraîches aucun. Ne jamais scarifier les graines de pin à l’acide.',
      },
      sources: ['wpsm'],
    },
  },

  'pistacia-terebinthus': {
    ecology: {
      text: {
        en: 'Native to the Mediterranean, the Middle East and Central Asia; a drought-adapted tree. It is dioecious and wind-pollinated, and the small drupe is dispersed by animals. The very hard endocarp plus embryo dormancy make germination slow.',
        fr: 'Originaire de Méditerranée, du Moyen-Orient et d’Asie centrale ; arbre adapté à la sécheresse. Il est dioïque et pollinisé par le vent, et la petite drupe est dispersée par les animaux. L’endocarpe très dur et la dormance de l’embryon rendent la germination lente.',
      },
      sources: ['wpsm', 'ts-online'],
    },
    recommendation: {
      treatment: {
        en: 'Remove the endocarp (dehull) or scarify with sulfuric acid, then cold-stratify moist at 4 °C for 50 days; GA₃ optional.',
        fr: 'Retirer l’endocarpe (décortiquer) ou scarifier à l’acide sulfurique, puis stratifier au frais et humide à 4 °C pendant 50 jours ; GA₃ facultatif.',
      },
      temperature: { en: '4 °C cold; sow at 20–25 °C (merchant 15/20 °C alternating).', fr: '4 °C pour le froid ; semer à 20–25 °C (semencier 15/20 °C alternés).' },
      duration: { en: '50 days cold in the manual; 1 month with a merchant; germination 3–6 weeks.', fr: '50 jours de froid dans le manuel ; 1 mois chez un semencier ; germination 3–6 semaines.' },
      light: { en: 'Not required.', fr: 'Non nécessaire.' },
      note: {
        en: 'Dehulling is decisive: 93–95 % versus below 10 % with the shell intact plus GA₃ (Yaşar & Açar 2019). Semences du Puy: 24 h soak + 1 month at 3–5 °C.',
        fr: 'Le décorticage est décisif : 93–95 % contre moins de 10 % avec la coque intacte plus GA₃ (Yaşar & Açar 2019). Semences du Puy : trempage 24 h + 1 mois à 3–5 °C.',
      },
      sources: ['yasar2019', 'sdp-pistacia'],
    },
  },

  'poncirus-trifoliata': {
    ecology: {
      text: {
        en: 'Native to China and Korea; a cold-hardy relative of citrus. The bitter, velvety fruit is dispersed by animals, and the seed is desiccation-sensitive and non-dormant, like citrus. Flowers are insect-pollinated.',
        fr: 'Originaire de Chine et de Corée ; parent résistant au froid des agrumes. Le fruit amer et velu est dispersé par les animaux, et la graine, sensible au dessèchement, n’est pas dormante, comme chez les agrumes. Les fleurs sont pollinisées par les insectes.',
      },
      sources: ['cabi-poncirus', 'efloras'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed: rinse and sow at once; no cold and no scarification.',
        fr: 'Graines fraîches : rincer et semer aussitôt ; ni froid, ni scarification.',
      },
      temperature: { en: '20–25 °C (up to 25–30 °C).', fr: '20–25 °C (jusqu’à 25–30 °C).' },
      duration: { en: '2–4 weeks.', fr: '2–4 semaines.' },
      light: { en: 'Not required.', fr: 'Non nécessaire.' },
      note: {
        en: 'Semences du Puy: no stratification, 20–25 °C, about 50 % laboratory germination. The course notes’ 4–6 weeks cold and morphological dormancy are wrong.',
        fr: 'Semences du Puy : pas de stratification, 20–25 °C, environ 50 % de germination en laboratoire. Les 4–6 semaines de froid et la dormance morphologique des notes de cours sont fausses.',
      },
      sources: ['cabi-poncirus', 'luro2023', 'sdp-poncirus'],
    },
  },

  'prunus-cerasifera': {
    ecology: {
      text: {
        en: 'Native to south-eastern Europe and western Asia; a temperate tree. The drupe is dispersed by birds and mammals, and the embryo is dormant while the endocarp is permeable, not hard-seeded. Flowers are insect-pollinated.',
        fr: 'Originaire du sud-est de l’Europe et de l’ouest de l’Asie ; arbre tempéré. La drupe est dispersée par les oiseaux et les mammifères, et l’embryon est dormant tandis que l’endocarpe est perméable, pas à tégument dur. Les fleurs sont pollinisées par les insectes.',
      },
      sources: ['wpsm', 'ts-online'],
    },
    recommendation: {
      treatment: {
        en: 'Warm moist 1–2 weeks at 20 °C, then cold 3–6 months at 3–5 °C; or sow stones outdoors in autumn. The endocarp is permeable, so cracking is not needed.',
        fr: 'Chaud et humide 1 à 2 semaines à 20 °C, puis froid 3 à 6 mois à 3–5 °C ; ou semer les noyaux dehors en automne. L’endocarpe est perméable : le fendre n’est pas nécessaire.',
      },
      temperature: { en: '20 °C warm; 3–5 °C cold; sow at 15–25 °C.', fr: '20 °C pour le chaud ; 3–5 °C pour le froid ; semer à 15–25 °C.' },
      duration: { en: '2 weeks warm + 3–6 months cold (manual about 196 days); merchant 1–2 + 3–4 months.', fr: '2 semaines de chaud + 3 à 6 mois de froid (manuel environ 196 jours) ; semencier 1–2 + 3–4 mois.' },
      light: { en: 'Not required.', fr: 'Non nécessaire.' },
      note: {
        en: 'WPSM: 2 weeks at 20 °C then about 196 days at 1/7 °C (65 %). Semences du Puy: 1–2 months at 20 °C then 3–4 months at 3–5 °C (about 60 % laboratory germination).',
        fr: 'WPSM : 2 semaines à 20 °C puis environ 196 jours à 1/7 °C (65 %). Semences du Puy : 1–2 mois à 20 °C puis 3–4 mois à 3–5 °C (environ 60 % de germination en laboratoire).',
      },
      sources: ['wpsm', 'sdp-prunus', 'sst2011'],
    },
  },

  'ribes-rubrum': {
    ecology: {
      text: {
        en: 'Native to Europe and northern Asia; a temperate understory shrub. The berries are bird-dispersed, the seed is small and albuminous with morphophysiological dormancy, and the flowers are insect-pollinated.',
        fr: 'Originaire d’Europe et du nord de l’Asie ; arbuste tempéré de sous-bois. Les baies sont dispersées par les oiseaux, la graine est petite et albuminée à dormance morphophysiologique, et les fleurs sont pollinisées par les insectes.',
      },
      sources: ['wpsm', 'ribes2020'],
    },
    recommendation: {
      treatment: {
        en: 'Cold moist stratification 2–4 months at 0–5 °C; surface-sow in light. A warm phase before the cold can help.',
        fr: 'Stratification froide humide de 2 à 4 mois à 0–5 °C ; semer en surface à la lumière. Une phase chaude avant le froid peut aider.',
      },
      temperature: { en: '0–5 °C cold; germinate at 15–20 °C.', fr: '0–5 °C pour le froid ; germer à 15–20 °C.' },
      duration: { en: '2–4 months cold; 2–6 weeks.', fr: '2–4 mois de froid ; 2–6 semaines.' },
      light: { en: 'Light improves germination; surface sow.', fr: 'La lumière améliore la germination ; semer en surface.' },
      note: {
        en: 'For dormant lots, an ISTA-style protocol adds a notch in the coat, pre-chill at 3–5 °C for 2–4 months, then alternating 24/4 °C for 6–8 weeks; acid scarification failed.',
        fr: 'Pour les lots dormants, un protocole de type ISTA ajoute une entaille au tégument, un pré-refroidissement à 3–5 °C pendant 2 à 4 mois, puis une alternance 24/4 °C pendant 6 à 8 semaines ; la scarification acide a échoué.',
      },
      sources: ['wpsm', 'ribes2020'],
    },
  },

  'ribes-uva-crispa': {
    ecology: {
      text: {
        en: 'Native to Europe and northern Asia; a temperate, spiny shrub. The berries are bird-dispersed, the small albuminous seed has morphophysiological dormancy, and the flowers are insect-pollinated.',
        fr: 'Originaire d’Europe et du nord de l’Asie ; arbuste épineux tempéré. Les baies sont dispersées par les oiseaux, la petite graine albuminée a une dormance morphophysiologique, et les fleurs sont pollinisées par les insectes.',
      },
      sources: ['wpsm', 'ribes2020'],
    },
    recommendation: {
      treatment: {
        en: 'Warm moist about 1 month at 15–20 °C, then cold 3–5 months at 0–5 °C; or autumn sowing. GA₃ can help after the cold.',
        fr: 'Chaud et humide environ 1 mois à 15–20 °C, puis froid 3 à 5 mois à 0–5 °C ; ou semis d’automne. Le GA₃ peut aider après le froid.',
      },
      temperature: { en: '15–20 °C warm; 0–5 °C cold; germinate at 15–20 °C.', fr: '15–20 °C pour le chaud ; 0–5 °C pour le froid ; germer à 15–20 °C.' },
      duration: { en: '1 month warm + 3–5 months cold; 2–6 weeks.', fr: '1 mois de chaud + 3 à 5 mois de froid ; 2–6 semaines.' },
      light: { en: 'Light improves; surface sow.', fr: 'La lumière améliore ; semer en surface.' },
      note: {
        en: 'MPD: one cold period alone is often insufficient. A merchant protocol quoted in the course notes (Vielajoie) gives 1 month at 15–20 °C then 90 days at 1–4 °C.',
        fr: 'MPD : une seule période de froid ne suffit souvent pas. Un protocole de semencier cité dans les notes de cours (Vielajoie) donne 1 mois à 15–20 °C puis 90 jours à 1–4 °C.',
      },
      sources: ['ribes2020', 'wpsm'],
    },
  },

  'rubus-fruticosus': {
    ecology: {
      text: {
        en: 'Native to Europe, Asia and North Africa; a pioneer of disturbed ground. The aggregate fruit is dispersed by birds and mammals, the pyrene is hard and the embryo dormant, and the plant also spreads by tip layering and suckers.',
        fr: 'Originaire d’Europe, d’Asie et d’Afrique du Nord ; pionnière des sols perturbés. Le fruit composé est dispersé par les oiseaux et les mammifères, le pyrène est dur et l’embryon dormant, et la plante s’étend aussi par marcottage de la pointe et par drageons.',
      },
      sources: ['wpsm', 'bask2014'],
    },
    recommendation: {
      treatment: {
        en: 'Acid-scarify (up to several hours) or nick the pyrene, then cold-stratify moist at 2–5 °C for 60–120 days. Garden alternative: 6 months cold without scarification, slower.',
        fr: 'Scarifier à l’acide (jusqu’à plusieurs heures) ou entailler le pyrène, puis stratifier au frais et humide à 2–5 °C pendant 60 à 120 jours. Variante au jardin : 6 mois de froid sans scarification, plus lent.',
      },
      temperature: { en: '2–5 °C cold; sow at 20–25 °C.', fr: '2–5 °C pour le froid ; semer à 20–25 °C.' },
      duration: { en: '60–120 days cold (manual) or 6 months (merchant); germination slow, over 2–3 seasons.', fr: '60–120 jours de froid (manuel) ou 6 mois (semencier) ; germination lente, sur 2 à 3 saisons.' },
      light: { en: 'Light improves germination.', fr: 'La lumière améliore la germination.' },
      note: {
        en: 'WPSM: acid + 60–120 days cold. Semences du Puy: no scarification, 6 months at 3–5 °C, about 20 % laboratory germination. Untreated seed may stay dormant for years.',
        fr: 'WPSM : acide + 60–120 jours de froid. Semences du Puy : pas de scarification, 6 mois à 3–5 °C, environ 20 % de germination en laboratoire. Les graines non traitées peuvent rester dormantes des années.',
      },
      sources: ['wpsm', 'sdp-rubus-fruticosus'],
    },
  },

  'rubus-idaeus': {
    ecology: {
      text: {
        en: 'Native to Europe, northern Asia and North America; a pioneer of clearings. The berries are bird-dispersed, the pyrene is thinner than the blackberry’s but still resists, the embryo is dormant, and the plant spreads by suckers.',
        fr: 'Originaire d’Europe, du nord de l’Asie et d’Amérique du Nord ; pionnier des clairières. Les baies sont dispersées par les oiseaux, le pyrène est plus mince que celui de la ronce mais résiste encore, l’embryon est dormant, et la plante s’étend par drageons.',
      },
      sources: ['wpsm', 'contreras2016'],
    },
    recommendation: {
      treatment: {
        en: 'Acid-scarify 15–20 minutes, rinse, then cold-stratify moist at 2–5 °C for 60–120 days. Garden alternative: 6 months cold without acid, about 10 %.',
        fr: 'Scarifier à l’acide 15 à 20 minutes, rincer, puis stratifier au frais et humide à 2–5 °C pendant 60 à 120 jours. Variante au jardin : 6 mois de froid sans acide, environ 10 %.',
      },
      temperature: { en: '2–5 °C cold; sow at 20–25 °C.', fr: '2–5 °C pour le froid ; semer à 20–25 °C.' },
      duration: { en: '60–120 days cold or 6 months; germination 2–6 weeks after cold.', fr: '60–120 jours de froid ou 6 mois ; germination 2 à 6 semaines après le froid.' },
      light: { en: 'Light helps.', fr: 'La lumière aide.' },
      note: {
        en: 'Contreras et al. (2016) support acid + cold. Semences du Puy: 6 months at 3–5 °C, no scarification, about 10 % laboratory germination. Acid alone is insufficient.',
        fr: 'Contreras et al. (2016) étayent acide + froid. Semences du Puy : 6 mois à 3–5 °C, sans scarification, environ 10 % de germination en laboratoire. L’acide seul ne suffit pas.',
      },
      sources: ['wpsm', 'contreras2016', 'sdp-rubus-idaeus'],
    },
  },

  'schisandra-chinensis': {
    ecology: {
      text: {
        en: 'Native to north-eastern China, Korea and the Russian Far East; a cold-temperate forest liana. The red berries are dispersed by birds and mammals, the embryo is small and morphophysiologically dormant, and the flowers are insect-pollinated.',
        fr: 'Originaire du nord-est de la Chine, de Corée et de l’Extrême-Orient russe ; liane des forêts tempérées froides. Les baies rouges sont dispersées par les oiseaux et les mammifères, l’embryon est petit et à dormance morphophysiologique, et les fleurs sont pollinisées par les insectes.',
      },
      sources: ['zhang1999', 'skrypchenko2020', 'efloras'],
    },
    recommendation: {
      treatment: {
        en: 'Warm moist 30–90 days at 15–20 °C, then cold 30–90 days at 3–5 °C; GA₃ after the cold; acid for 20 minutes can help some lots.',
        fr: 'Chaud et humide 30 à 90 jours à 15–20 °C, puis froid 30 à 90 jours à 3–5 °C ; GA₃ après le froid ; un acide de 20 minutes peut aider certains lots.',
      },
      temperature: { en: '15–20 °C warm; 3–5 °C cold; sow at 20–25 °C.', fr: '15–20 °C pour le chaud ; 3–5 °C pour le froid ; semer à 20–25 °C.' },
      duration: { en: '1–3 months warm + 1–3 months cold; germination 3–8 weeks.', fr: '1 à 3 mois de chaud + 1 à 3 mois de froid ; germination 3 à 8 semaines.' },
      light: { en: 'Not essential.', fr: 'Non indispensable.' },
      note: {
        en: 'Protocols vary: forestry gives 30 days at 15–20 °C then 30 days at 3–5 °C; High Falls Gardens gives 2–3 months warm then 3 months cold, or hot-water scarification with monthly 21/4 °C alternation. GA₃ before cold is ineffective; after cold it helps.',
        fr: 'Les protocoles varient : la foresterie donne 30 jours à 15–20 °C puis 30 jours à 3–5 °C ; High Falls Gardens donne 2 à 3 mois de chaud puis 3 mois de froid, ou une scarification à l’eau chaude avec alternance mensuelle 21/4 °C. Le GA₃ avant le froid est inefficace ; après le froid il aide.',
      },
      sources: ['zhang1999', 'skrypchenko2020', 'hf-schisandra'],
    },
  },

  'selenicereus-undatus': {
    ecology: {
      text: {
        en: 'Native to Central America, Mexico and the Caribbean; a tropical, climbing or epiphytic cactus. The night flowers are pollinated by bats and moths, the fleshy fruit is dispersed by birds and mammals, and the tiny seeds are non-dormant.',
        fr: 'Originaire d’Amérique centrale, du Mexique et des Caraïbes ; cactus tropical grimpant ou épiphyte. Les fleurs nocturnes sont pollinisées par les chauves-souris et les papillons de nuit, le fruit charnu est dispersé par les oiseaux et les mammifères, et les graines minuscules ne sont pas dormantes.',
      },
      sources: ['biotecnia2025', 'hylocereus2007'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed: wash off the pulp, surface-sow; no cold and no scarification. A 100 ppm GA₃ soak is optional.',
        fr: 'Graines fraîches : laver la pulpe, semer en surface ; ni froid, ni scarification. Un trempage à 100 ppm de GA₃ est facultatif.',
      },
      temperature: { en: '25–30 °C.', fr: '25–30 °C.' },
      duration: { en: '1–3 weeks (2–4 with a merchant).', fr: '1–3 semaines (2–4 chez un semencier).' },
      light: { en: 'Surface sowing, exposed to light.', fr: 'Semis en surface, à la lumière.' },
      note: {
        en: 'S. costaricensis, S. megalanthus and S. purpusii share the same non-dormant, surface-sow treatment. Part of the light evidence comes from the related Hylocereus setaceus.',
        fr: 'S. costaricensis, S. megalanthus et S. purpusii partagent le même traitement non dormant, en surface. Une partie des données sur la lumière provient de l’espèce voisine Hylocereus setaceus.',
      },
      sources: ['biotecnia2025', 'ijas2024', 'hylocereus2007'],
    },
  },
};
