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
      temperature: { en: '3–5 °C cold; sow at 20–25 °C.', fr: '3–5 °C pour le froid ; semer à 20–25 °C.' },
      duration: { en: '50 days cold in the manual; germination 3–6 weeks.', fr: '50 jours de froid dans le manuel ; germination 3 à 6 semaines.' },
      light: { en: 'Not required.', fr: 'Non nécessaire.' },
      note: {
        en: 'Dehulling is decisive: 93–95 % versus below 10 % with the shell intact plus GA₃ (Yaşar & Açar 2019).',
        fr: 'Le décorticage est décisif : 93–95 % contre moins de 10 % avec la coque intacte plus GA₃ (Yaşar & Açar 2019).',
      },
      sources: ['yasar2019', 'wpsm', 'ts-online'],
    },
  },

  'pistacia-vera': {
    ecology: {
      text: {
        en: 'Native to Central Asia, from Iran to Afghanistan; a drought-adapted, dioecious and wind-pollinated tree, cultivated for its nuts. The very hard endocarp plus embryo dormancy make germination slow, and the plant’s hardiness is about USDA zone 7–10 (−10/−15 °C).',
        fr: 'Originaire d’Asie centrale, de l’Iran à l’Afghanistan ; arbre adapté à la sécheresse, dioïque et pollinisé par le vent, cultivé pour ses fruits à coque. L’endocarpe très dur et la dormance de l’embryon rendent la germination lente, et la rusticité de la plante se situe vers la zone USDA 7–10 (−10/−15 °C).',
      },
      sources: ['wpsm', 'ts-online'],
    },
    recommendation: {
      treatment: {
        en: 'Dehull (remove the endocarp) — the decisive step — then cold-stratify moist at 3–5 °C for about 1 month; GA₃ is optional. Semences du Puy: 24 h soak, then 1 month at 3–5 °C.',
        fr: 'Décortiquer (retirer l’endocarpe) — l’étape décisive — puis stratifier au frais et humide à 3–5 °C pendant environ 1 mois ; le GA₃ est facultatif. Semences du Puy : trempage 24 h, puis 1 mois à 3–5 °C.',
      },
      temperature: { en: '3–5 °C cold; sow at 20–25 °C.', fr: '3–5 °C pour le froid ; semer à 20–25 °C.' },
      duration: { en: 'About 1 month cold (merchant); germination 3–6 weeks.', fr: 'Environ 1 mois de froid (semencier) ; germination 3 à 6 semaines.' },
      light: { en: 'Not required.', fr: 'Non nécessaire.' },
      note: {
        en: 'Dehulling is decisive: 93–95 % dehulled versus below 10 % with the shell intact plus GA₃ (Yaşar & Açar 2019). Semences du Puy: 24 h soak + 1 month at 3–5 °C.',
        fr: 'Le décorticage est décisif : 93–95 % décortiquées contre moins de 10 % avec la coque intacte plus GA₃ (Yaşar & Açar 2019). Semences du Puy : trempage 24 h + 1 mois à 3–5 °C.',
      },
      sources: ['yasar2019', 'sdp-pistacia', 'wpsm'],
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

  'selenicereus-costaricensis': {
    ecology: {
      text: {
        en: 'Native to Central America and the Caribbean; a tropical, climbing or epiphytic cactus. The night flowers are pollinated by bats and moths, the red-fleshed fruit is dispersed by birds and mammals, and the tiny seeds are non-dormant.',
        fr: 'Originaire d’Amérique centrale et des Caraïbes ; cactus tropical grimpant ou épiphyte. Les fleurs nocturnes sont pollinisées par les chauves-souris et les papillons de nuit, le fruit à chair rouge est dispersé par les oiseaux et les mammifères, et les graines minuscules ne sont pas dormantes.',
      },
      sources: ['biotecnia2025', 'hylocereus2007'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed: wash off the pulp, surface-sow; no cold and no scarification. A 100 ppm GA₃ soak is optional.',
        fr: 'Graines fraîches : laver la pulpe, semer en surface ; ni froid, ni scarification. Un trempage à 100 ppm de GA₃ est facultatif.',
      },
      temperature: { en: '25–30 °C.', fr: '25–30 °C.' },
      duration: { en: '1–3 weeks.', fr: '1–3 semaines.' },
      light: { en: 'Surface sowing, exposed to light.', fr: 'Semis en surface, à la lumière.' },
      note: {
        en: 'Same treatment as S. undatus; the two are separated only by the flesh colour (red vs white). Part of the light evidence comes from the related Hylocereus setaceus.',
        fr: 'Même traitement que S. undatus ; les deux ne se distinguent que par la couleur de la chair (rouge contre blanche). Une partie des données sur la lumière provient de l’espèce voisine Hylocereus setaceus.',
      },
      sources: ['biotecnia2025', 'ijas2024', 'hylocereus2007'],
    },
  },

  'actinidia-chinensis': {
    ecology: {
      text: {
        en: 'Native to central and eastern China; a deciduous liana of warm, humid summers and cold winters. Its small seeds sit in a yellow-fleshed berry dispersed by birds and mammals; the embryo is physiologically dormant and released by moist cold. The species is dioecious and insect-pollinated.',
        fr: 'Originaire du centre et de l’est de la Chine ; liane caduque des étés chauds et humides et des hivers froids. Ses petites graines sont logées dans une baie à chair jaune dispersée par les oiseaux et les mammifères ; l’embryon est physiologiquement dormant et libéré par le froid humide. L’espèce est dioïque et pollinisée par les insectes.',
      },
      sources: ['windauer2016', 'efloras'],
    },
    recommendation: {
      treatment: {
        en: 'Moist cold stratification at 2–5 °C for 3–5 weeks, then sow at alternating 20/30 °C; a one-day GA₃ soak can replace the cold in some trials.',
        fr: 'Stratification froide humide à 2–5 °C pendant 3 à 5 semaines, puis semis à 20/30 °C alternés ; un trempage de GA₃ d’un jour peut remplacer le froid dans certains essais.',
      },
      temperature: { en: '2–5 °C for cold; 20/30 °C alternating for germination.', fr: '2–5 °C pour le froid ; 20/30 °C alternés pour la germination.' },
      duration: { en: '3–5 weeks cold; germination over several weeks.', fr: '3 à 5 semaines de froid ; germination en plusieurs semaines.' },
      light: { en: 'Surface sow; far-red (shade) inhibits.', fr: 'Semer en surface ; le rouge lointain (ombre) inhibe.' },
      note: {
        en: 'The yellow kiwi (A. chinensis) and the green kiwi (A. deliciosa) follow the same protocol; the two are treated as separate species in the taxonomy tab but germinate alike.',
        fr: 'Le kiwi jaune (A. chinensis) et le kiwi vert (A. deliciosa) suivent le même protocole ; ils sont traités comme espèces distinctes dans l’onglet Taxonomie mais germent de la même façon.',
      },
      sources: ['windauer2016', 'maghdouri2021'],
    },
  },

  'corymbia-citriodora': {
    ecology: {
      text: {
        en: 'Native to Queensland, Australia; a tall, smooth-barked tree with strongly lemon-scented leaves, placed by Hill and Johnson in Corymbia. The tiny seeds fall from urn-shaped woody capsules and are dispersed by wind; they are non-dormant.',
        fr: 'Originaire du Queensland, en Australie ; grand arbre à écorce lisse et feuilles très parfumées au citron, placé par Hill et Johnson dans Corymbia. Les graines minuscules tombent de capsules ligneuses en forme d’urne et sont dispersées par le vent ; elles ne sont pas dormantes.',
      },
      sources: ['euclid', 'wpsm'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed, surface-sown or only very lightly covered; no scarification, hot water or cold needed.',
        fr: 'Graines fraîches, semées en surface ou à peine couvertes ; ni scarification, ni eau chaude, ni froid.',
      },
      temperature: { en: '18–25 °C.', fr: '18–25 °C.' },
      duration: { en: '10–28 days, often uneven.', fr: '10–28 jours, souvent irrégulier.' },
      light: { en: 'Light helps; do not bury the seed.', fr: 'La lumière aide ; ne pas enterrer la graine.' },
      note: {
        en: 'Some merchants still advise a soak or cold stratification, but the Australian seed sources treat it as non-dormant. Expect uneven germination regardless.',
        fr: 'Certains semenciers conseillent encore un trempage ou une stratification froide, mais les sources australiennes la traitent comme non dormante. Attendre une germination irrégulière dans tous les cas.',
      },
      sources: ['wpsm', 'euclid'],
    },
  },

  'eucalyptus-grandis': {
    ecology: {
      text: {
        en: 'Native to the coastal plain of eastern Australia; one of the fastest-growing eucalypts, planted widely for timber. The tiny seeds are wind-dispersed from woody capsules and are non-dormant.',
        fr: 'Originaire de la plaine côtière de l’est de l’Australie ; l’un des eucalyptus à la croissance la plus rapide, largement planté pour le bois. Les graines minuscules sont dispersées par le vent depuis des capsules ligneuses et ne sont pas dormantes.',
      },
      sources: ['wpsm', 'santos2021'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed, surface-sown and covered with no more than about 3 mm of fine sand or vermiculite; no pretreatment.',
        fr: 'Graines fraîches, semées en surface et couvertes d’au plus environ 3 mm de sable fin ou de vermiculite ; pas de prétraitement.',
      },
      temperature: { en: '18–25 °C.', fr: '18–25 °C.' },
      duration: { en: '7–10 days to first germination, 3–4 weeks to full.', fr: '7 à 10 jours pour la première levée, 3 à 4 semaines pour la levée complète.' },
      light: { en: 'Not strictly required.', fr: 'Pas strictement nécessaire.' },
      note: {
        en: 'The USDA test germinates it at 25 °C without light; light is a nursery convenience here, not a germination trigger.',
        fr: 'Le test de l’USDA la fait germer à 25 °C sans lumière ; la lumière est ici une commodité de pépinière, pas un déclencheur de germination.',
      },
      sources: ['wpsm', 'santos2021'],
    },
  },

  'eucalyptus-tereticornis': {
    ecology: {
      text: {
        en: 'Native to the east coast of Australia and New Guinea; the forest red gum, a fast-growing tree of river flats. The tiny seeds are wind-dispersed from woody capsules and are non-dormant.',
        fr: 'Originaire de la côte est de l’Australie et de Nouvelle-Guinée ; le gommier rouge des forêts, arbre à croissance rapide des plaines alluviales. Les graines minuscules sont dispersées par le vent depuis des capsules ligneuses et ne sont pas dormantes.',
      },
      sources: ['prota-euc', 'santos2021'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed, surface-sown; no scarification, cold or smoke. Seed age matters: store 1–2 years at ambient, years at 1–4 °C.',
        fr: 'Graines fraîches, semées en surface ; ni scarification, ni froid, ni fumée. L’âge de la graine compte : conserver 1 à 2 ans à température ambiante, des années à 1–4 °C.',
      },
      temperature: { en: '18–24 °C.', fr: '18–24 °C.' },
      duration: { en: '1–3 weeks.', fr: '1–3 semaines.' },
      light: { en: 'Light helps; surface sow.', fr: 'La lumière aide ; semer en surface.' },
      note: {
        en: 'Non-dormant. PROTA records seed viability of 1–2 years at ambient temperature and longer in cool storage, so freshness, not treatment, is the limit.',
        fr: 'Non dormante. PROTA rapporte une viabilité des graines de 1 à 2 ans à température ambiante et plus longtemps au frais : c’est la fraîcheur, pas le traitement, qui limite.',
      },
      sources: ['prota-euc', 'santos2021'],
    },
  },

  'eucalyptus-viminalis-subsp-cygnetensis': {
    ecology: {
      text: {
        en: 'A rough-barked subspecies of the manna gum from Kangaroo Island and southern South Australia. The tiny seeds are wind-dispersed from cup-shaped woody capsules and are non-dormant.',
        fr: 'Une sous-espèce à écorce rugueuse du gommier de manne, de l’île Kangourou et du sud de l’Australie-Méridionale. Les graines minuscules sont dispersées par le vent depuis des capsules ligneuses en coupe et ne sont pas dormantes.',
      },
      sources: ['euclid', 'wpsm'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed, surface-sown; no pretreatment, as for the manna gum (E. viminalis).',
        fr: 'Graines fraîches, semées en surface ; pas de prétraitement, comme pour le gommier de manne (E. viminalis).',
      },
      temperature: { en: '18–25 °C.', fr: '18–25 °C.' },
      duration: { en: '1–3 weeks.', fr: '1–3 semaines.' },
      light: { en: 'Light helps; surface sow.', fr: 'La lumière aide ; semer en surface.' },
      note: {
        en: 'Non-dormant like the species. The subspecies differs in bark and habitat, not in its seed biology.',
        fr: 'Non dormante comme l’espèce. La sous-espèce diffère par l’écorce et l’habitat, pas par la biologie de ses graines.',
      },
      sources: ['wpsm', 'euclid'],
    },
  },

  'eucalyptus-gamophylla': {
    ecology: {
      text: {
        en: 'A desert mallee of central Australia with glaucous, opposite adult leaves (the name means “married leaves”). The tiny seeds are non-dormant and wind-dispersed from woody capsules.',
        fr: 'Un mallee des déserts du centre de l’Australie, à feuilles adultes glauques et opposées (le nom signifie « feuilles mariées »). Les graines minuscules ne sont pas dormantes et sont dispersées par le vent depuis des capsules ligneuses.',
      },
      sources: ['euclid'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed, surface-sown; no smoke or fire treatment is required for this desert mallee.',
        fr: 'Graines fraîches, semées en surface ; ni fumée ni traitement par le feu ne sont requis pour ce mallee désertique.',
      },
      temperature: { en: '18–25 °C.', fr: '18–25 °C.' },
      duration: { en: '1–3 weeks.', fr: '1–3 semaines.' },
      light: { en: 'Light helps; surface sow.', fr: 'La lumière aide ; semer en surface.' },
      note: {
        en: 'Non-dormant. The smoke and heat cues of fire-adapted mallees are not a universal eucalypt requirement, and this species needs none.',
        fr: 'Non dormante. Les signaux de fumée et de chaleur des mallees adaptés au feu ne sont pas une exigence universelle des eucalyptus, et cette espèce n’en demande aucun.',
      },
      sources: ['euclid'],
    },
  },

  'eucalyptus-alpina': {
    ecology: {
      text: {
        en: 'A named hybrid from the Grampians (Gariwerd), Victoria; APC treats it as an intermediate between Eucalyptus baxteri and E. serraensis or E. verrucata. The seed follows the general eucalypt pattern.',
        fr: 'Un hybride nommé des Grampians (Gariwerd), au Victoria ; l’APC le traite comme un intermédiaire entre Eucalyptus baxteri et E. serraensis ou E. verrucata. La graine suit le schéma général des eucalyptus.',
      },
      sources: ['euclid'],
    },
    recommendation: {
      treatment: {
        en: 'Fresh seed, surface-sown; no pretreatment, as for its parent species.',
        fr: 'Graines fraîches, semées en surface ; pas de prétraitement, comme pour ses espèces parentes.',
      },
      temperature: { en: '18–25 °C.', fr: '18–25 °C.' },
      duration: { en: '1–3 weeks.', fr: '1–3 semaines.' },
      light: { en: 'Light helps; surface sow.', fr: 'La lumière aide ; semer en surface.' },
      note: {
        en: 'A hybrid, not a wild species, and its parentage is unresolved; the non-dormant eucalypt treatment is used as the safe default.',
        fr: 'Un hybride, pas une espèce sauvage, et sa parenté n’est pas résolue ; le traitement non dormant des eucalyptus sert de valeur par défaut sûre.',
      },
      sources: ['euclid'],
    },
  },

  'valeriana-officinalis': {
    ecology: {
      text: {
        en: 'A Eurasian perennial of moist meadows, stream banks and woodland edges. The small achenes carry a feathery pappus and are wind-dispersed; they germinate best in the light, with a cold spell improving the rate.',
        fr: 'Une vivace eurasienne des prairies humides, des berges et des lisières. Les petits akènes portent un pappus plumeux et sont dispersés par le vent ; ils germent le mieux à la lumière, un passage au froid améliorant le taux.',
      },
      sources: ['bhat2015'],
    },
    recommendation: {
      treatment: {
        en: 'Surface-sow in the light; a cold pre-treatment helps. Bhat & Sharma (2015): 72 h pre-chill in light gave 60 % against 40 % in dark and 10–15 % unchilled.',
        fr: 'Semer en surface à la lumière ; un pré-traitement au froid aide. Bhat & Sharma (2015) : 72 h de pré-refroidissement à la lumière ont donné 60 % contre 40 % à l’obscurité et 10–15 % sans refroidissement.',
      },
      temperature: { en: '20–25 °C.', fr: '20–25 °C.' },
      duration: { en: '2–4 weeks, often uneven.', fr: '2 à 4 semaines, souvent irrégulier.' },
      light: { en: 'Light is the strongest cue; surface sow.', fr: 'La lumière est le signal le plus fort ; semer en surface.' },
      note: {
        en: 'A 200 ppm GA₃ soak (24 h, in darkness) reached 48 % and is a partial substitute for the cold. Unchilled, untreated seed germinates poorly.',
        fr: 'Un trempage de GA₃ à 200 ppm (24 h, à l’obscurité) a atteint 48 % et remplace partiellement le froid. Sans froid ni traitement, la germination reste faible.',
      },
      sources: ['bhat2015'],
    },
  },

  'paulownia-elongata': {
    ecology: {
      text: {
        en: 'A Chinese tree grown for timber and its showy, foxglove-like flowers. The tiny winged seeds are wind-dispersed from woody capsules; germination is light-induced, and fresh seed shows non-deep physiological dormancy.',
        fr: 'Un arbre chinois cultivé pour son bois et ses fleurs voyantes en forme de digitale. Les minuscules graines ailées sont dispersées par le vent depuis des capsules ligneuses ; la germination est déclenchée par la lumière, et les graines fraîches présentent une dormance physiologique non profonde.',
      },
      sources: ['liu2017'],
    },
    recommendation: {
      treatment: {
        en: 'Surface-sow without covering: light is required. Keep at 18–25 °C. For fresh seed, about 30 days of cold stratification at 4 °C, dry storage, or GA₃ breaks the dormancy.',
        fr: 'Semer en surface sans couvrir : la lumière est indispensable. Garder à 18–25 °C. Pour des graines fraîches, environ 30 jours de stratification froide à 4 °C, le stockage sec ou le GA₃ lèvent la dormance.',
      },
      temperature: { en: '18–25 °C (optimum 25 °C).', fr: '18–25 °C (optimum 25 °C).' },
      duration: { en: '2–4 weeks.', fr: '2 à 4 semaines.' },
      light: { en: 'Light is required; do not cover the seed.', fr: 'La lumière est indispensable ; ne pas couvrir la graine.' },
      note: {
        en: 'Liu et al. (2017): non-deep physiological dormancy, broken by ~30 days cold, ~165 days dry storage, or GA₃. Many growers still sow fresh seed without stratification, accepting a slower start.',
        fr: 'Liu et al. (2017) : dormance physiologique non profonde, levée par ~30 jours de froid, ~165 jours de stockage sec ou le GA₃. Beaucoup de producteurs sèment tout de même des graines fraîches sans stratification, en acceptant un départ plus lent.',
      },
      sources: ['liu2017'],
    },
  },

  'rheum-rhabarbarum': {
    ecology: {
      text: {
        en: 'The wild species is native to southern Siberia, Mongolia and northern to central China, in cold steppe and mountain grassland; the garden rhubarb is a long-lived perennial grown for its leaf stalks. Its winged achenes are wind- and water-dispersed, and the seed waits in the soil until a cold, moist period releases it. Plants raised from seed differ from the named variety, so gardeners divide the crowns instead.',
        fr: 'L’espèce sauvage est originaire du sud de la Sibérie, de la Mongolie et du nord au centre de la Chine, dans les steppes froides et les prairies de montagne ; la rhubarbe de jardin est une vivace longévive cultivée pour ses pétioles. Ses akènes ailés sont dispersés par le vent et l’eau, et la graine attend dans le sol qu’une période froide et humide la libère. Les plants issus de graines diffèrent de la variété nommée : les jardiniers divisent donc les couronnes.',
      },
      sources: ['peng2017', 'rhs-rhubarb'],
    },
    recommendation: {
      treatment: {
        en: 'Moist cold stratification at 2–5 °C for 2–4 weeks, or sow fresh; a GA₃ soak can replace the cold in the alpine Rheum trials.',
        fr: 'Stratification froide humide à 2–5 °C pendant 2 à 4 semaines, ou semis frais ; un trempage de GA₃ peut remplacer le froid dans les essais sur les Rheum alpins.',
      },
      temperature: { en: '2–5 °C for cold; germinate at 15–20 °C.', fr: '2–5 °C pour le froid ; germination à 15–20 °C.' },
      duration: { en: '2–4 weeks cold; germination in 2–3 weeks.', fr: '2 à 4 semaines de froid ; germination en 2 à 3 semaines.' },
      light: { en: 'Not required; light has no significant effect.', fr: 'Non nécessaire ; la lumière n’a pas d’effet notable.' },
      note: {
        en: 'Peng et al. (2017), on the alpine Rheum species: non-deep physiological dormancy, broken by cold or by after-ripening. Garden rhubarb follows the same pattern, but its own dormancy has not been studied the same way.',
        fr: 'Peng et al. (2017), sur les Rheum alpins : dormance physiologique non profonde, levée par le froid ou le mûrissement. La rhubarbe de jardin suit le même schéma, mais sa propre dormance n’a pas été étudiée de la même façon.',
      },
      sources: ['peng2017', 'rhs-rhubarb'],
    },
  },
};
