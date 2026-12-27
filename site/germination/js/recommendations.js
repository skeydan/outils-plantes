// Dormancy-breaking recommendations, one block per species of data.js.
// Each species gets a structured recommendation — treatment, temperature,
// duration, light — plus a note where the sources disagree, and the sources
// themselves. Ecology is the natural-history summary.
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
        en: 'A 3 % H₂O₂ dip for 5 min is a disinfection practice, not a dormancy treatment; its cited DOI does not resolve. It is not used to break dormancy.',
        fr: 'Un bain de H₂O₂ à 3 % pendant 5 min est une désinfection, pas un traitement de dormance ; le DOI cité ne se résout pas. Il n’est pas utilisé pour lever la dormance.',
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
        en: 'Semences du Puy: no stratification, 20–25 °C, about 50 % laboratory germination. A 4–6 week cold period and morphological dormancy do not match the cited sources: the embryo is developed and the seed is non-dormant and desiccation-sensitive.',
        fr: 'Semences du Puy : pas de stratification, 20–25 °C, environ 50 % de germination en laboratoire. Un froid de 4–6 semaines et une dormance morphologique ne correspondent pas aux sources citées : l’embryon est développé et la graine est non dormante et sensible au dessèchement.',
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
        en: 'MPD: one cold period alone is often insufficient. A Vielajoie merchant protocol is reported as 1 month at 15–20 °C then 90 days at 1–4 °C; no primary page is included in the consulted sources, so it is not used in the ordered protocol.',
        fr: 'MPD : une seule période de froid ne suffit souvent pas. Un protocole du semencier Vielajoie est rapporté comme 1 mois à 15–20 °C puis 90 jours à 1–4 °C ; aucune page primaire ne figure dans les sources consultées, donc il n’est pas utilisé dans le protocole ordonné.',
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
        en: 'Native to Central America, Mexico and the Caribbean; a tropical, climbing or epiphytic cactus. The night flowers are pollinated by bats and moths, the fleshy fruit is dispersed by birds and mammals, and the tiny seeds are orthodox in the Ruths lot.',
        fr: 'Originaire d’Amérique centrale, du Mexique et des Caraïbes ; cactus tropical grimpant ou épiphyte. Les fleurs nocturnes sont pollinisées par les chauves-souris et les papillons de nuit, le fruit charnu est dispersé par les oiseaux et les mammifères, et les graines minuscules sont orthodoxes dans le lot de Ruths.',
      },
      sources: ['biotecnia2025', 'hylocereus2007', 'ruths2019', 'uog-dragon-fruit'],
    },
    recommendation: {
      treatment: {
        en: 'Separate the Ruths and Lone preparation routes; surface-sow on moist paper in those trials or on a draining substrate in the cultivation guides. A 100 ppm GA₃ soak before sowing improved germination in Anagha et al.; it is a separate option, with duration unspecified.',
        fr: 'Séparer les préparations de Ruths et de Lone ; semer en surface sur papier humidifié dans ces essais ou sur substrat drainant dans les guides de culture. Un trempage à 100 ppm de GA₃ avant semis a amélioré la germination chez Anagha et al. ; c’est une option distincte, sans durée précisée.',
      },
      temperature: { en: 'Ruths: 25 °C or 20–30 °C alternating; Lone: 25 or 30 °C constant, or 20–30 °C alternating; 25–30 °C in the other cultivation guides.', fr: 'Ruths : 25 °C ou 20–30 °C alternés ; Lone : 25 ou 30 °C constants, ou 20–30 °C alternés ; 25–30 °C dans les autres guides de culture.' },
      duration: { en: '1–3 weeks in the cultivation guides and 2–4 at one vendor; within 3 weeks (Guam); day-11 count (Ruths) or 30-day follow-up (Lone).', fr: '1–3 semaines dans les guides de culture et 2–4 chez un semencier ; en au plus 3 semaines (Guam) ; comptage au 11e jour (Ruths) ou suivi de 30 jours (Lone).' },
      light: { en: '12 h photoperiod in the thermal trials; 75% with light versus 46% without after long storage in Ruths.', fr: 'Photopériode de 12 h dans les essais thermiques ; 75 % avec lumière contre 46 % sans après un long stockage chez Ruths.' },
      note: {
        en: 'Ruths gives 94% at 25 °C and 89% at 20–30 °C; Lone gives 98% at 25 °C, 92% at 30 °C and 93% at 20–30 °C. These are different lots and counting protocols, not values to average. The Hylocereus setaceus light evidence remains separate from the direct H. undatus results.',
        fr: 'Ruths donne 94 % à 25 °C et 89 % à 20–30 °C ; Lone donne 98 % à 25 °C, 92 % à 30 °C et 93 % à 20–30 °C. Ce sont des lots et des comptages différents, pas des valeurs à moyenner. Les données de lumière sur Hylocereus setaceus restent séparées des résultats directs sur H. undatus.',
      },
      sources: ['biotecnia2025', 'ijas2024', 'hylocereus2007', 'ruths2019', 'lone2014', 'uog-dragon-fruit', 'vendor-085', 'vendor-117'],
    },
  },

  'selenicereus-costaricensis': {
    ecology: {
      text: {
        en: 'A tropical, climbing or epiphytic cactus with red- to magenta-fleshed fruit. Quinta places its species page in Central America and northwestern South America; flesh colour alone does not separate it reliably from other red-fleshed pitayas.',
        fr: 'Cactus tropical grimpant ou épiphyte à fruit à chair rouge ou magenta. Quinta situe sa page d’espèce en Amérique centrale et dans le nord-ouest de l’Amérique du Sud ; la couleur de la chair ne suffit pas à le distinguer des autres pitayas à chair rouge.',
      },
      sources: ['vendor-006', 'gbif-costaricensis', 'uog-dragon-fruit'],
    },
    recommendation: {
      treatment: {
        en: 'Quinta: soak for 24 h in room-temperature water, then sow lightly covered in a draining cactus mix. Pulp removal and a 100 ppm GA₃ soak are transfers from S. undatus; GA₃ is hypothetical for this species.',
        fr: 'Quinta : tremper 24 h dans l’eau à température ambiante, puis semer légèrement couvert dans un mélange de cactus drainant. Le retrait de la pulpe et le trempage à 100 ppm de GA₃ sont des transferts depuis S. undatus ; le GA₃ est hypothétique pour cette espèce.',
      },
      temperature: { en: '20–30 °C, with 21 °C listed as ideal by Quinta; 25–30 °C in the transfer from S. undatus.', fr: '20–30 °C, avec 21 °C indiqué comme idéal par Quinta ; 25–30 °C dans le transfert depuis S. undatus.' },
      duration: { en: '10–42 days (Quinta); 1–3 weeks in the transfer from S. undatus.', fr: '10–42 jours (Quinta) ; 1–3 semaines dans le transfert depuis S. undatus.' },
      light: { en: 'Listed as indifferent; a warm location with indirect sunlight (Quinta).', fr: 'Dite indifférente ; emplacement chaud à lumière indirecte (Quinta).' },
      note: {
        en: 'Lone’s PH1 and PH2 lots are H. undatus × H. costaricensis hybrids in both directions, not pure S. costaricensis. Their germination percentages are not used as species values. The transfer from S. undatus also gives surface sowing, 25–30 °C and 1–3 weeks; these remain transfer values, not direct measurements. No direct GA₃ or scarification trial on a pure lot was found.',
        fr: 'Les lots PH1 et PH2 de Lone sont des hybrides H. undatus × H. costaricensis dans les deux sens, pas des S. costaricensis purs. Leurs pourcentages de germination ne sont pas utilisés comme valeurs de l’espèce. Le protocole transferré de S. undatus indique aussi un semis en surface, 25–30 °C et 1–3 semaines ; ces valeurs restent des transferts, pas des mesures directes. Aucun essai direct de GA₃ ou de scarification sur lot pur n’a été trouvé.',
      },
      sources: ['vendor-006', 'biotecnia2025', 'ijas2024', 'lone2014', 'gbif-costaricensis'],
    },
  },

  'selenicereus-megalanthus': {
    ecology: {
      text: {
        en: 'A tropical, climbing or epiphytic cactus with a yellow, often spiny fruit and white flesh. The University of Guam lists H. megalanthus among the dragon fruits cultivated there; the accepted name used here is S. megalanthus.',
        fr: 'Cactus tropical grimpant ou épiphyte à fruit jaune, souvent épineux, et à chair blanche. L’Université de Guam compte H. megalanthus parmi les fruits du dragon qui y sont cultivés ; le nom accepté utilisé ici est S. megalanthus.',
      },
      sources: ['uog-dragon-fruit', 'gbif-megalanthus', 'rahman2015'],
    },
    recommendation: {
      treatment: {
        en: 'Lone: fermentation for 48 h in water + 2.5% sugar, rinsing and shade-drying for 48 h, followed by the lot’s 20-day storage at 6–9 °C and 75% RH; storage was not compared as a treatment. Onszaden says no pretreatment is required. The 25% sucrose route remains hypothetical because Sorace’s table, text and figure disagree.',
        fr: 'Lone : fermentation 48 h dans eau + sucre à 2,5 %, rinçage et séchage à l’ombre 48 h, puis stockage du lot 20 jours à 6–9 °C et 75 % HR ; ce stockage n’est pas comparé comme traitement. Onszaden indique qu’aucun prétraitement n’est requis. La voie avec saccharose à 25 % reste hypothétique car le tableau, le texte et la figure de Sorace se contredisent.',
      },
      temperature: { en: '25 °C in Lone; 20–25 °C in Onszaden; 21–29 °C in Whimsy and Wonder.', fr: '25 °C chez Lone ; 20–25 °C chez Onszaden ; 21–29 °C chez Whimsy and Wonder.' },
      duration: { en: 'Mean 5.28 days at 25 °C with 30 days of counts in Lone; several weeks to months in Whimsy and Wonder.', fr: 'Temps moyen de 5,28 jours à 25 °C avec 30 jours de comptages chez Lone ; plusieurs semaines à plusieurs mois chez Whimsy and Wonder.' },
      light: { en: '12 h photoperiod in Lone; bright and out of direct sun after germination in Onszaden.', fr: 'Photopériode de 12 h chez Lone ; lumière vive hors soleil direct après la germination chez Onszaden.' },
      note: {
        en: 'Maximum 88% at 25 °C in Lone. Rahman reports 90% in vitro, a different system. Sorace’s Table 1 gives 71% with sucrose versus 79% without at 21 days and IVG 1.36 versus 2.10, but the text and figure caption reverse the groups; no effect is assigned. No GA₃ or scarification dose is validated for this species.',
        fr: 'Maximum de 88 % à 25 °C chez Lone. Rahman rapporte 90 % in vitro, dans un autre système. Le tableau 1 de Sorace donne 71 % avec saccharose contre 79 % sans à 21 jours et un IVG de 1,36 contre 2,10, mais le texte et la légende de la figure inversent les groupes ; aucun effet n’est attribué. Aucune dose de GA₃ ou de scarification n’est validée pour cette espèce.',
      },
      sources: ['lone2014', 'rahman2015', 'sorace2016', 'uog-dragon-fruit', 'vendor-120', 'vendor-121'],
    },
  },

  'selenicereus-monacanthus': {
    ecology: {
      text: {
        en: 'A tropical, climbing or epiphytic cactus with red flesh; Hylocereus polyrhizus is a synonym of S. monacanthus. The University of Guam includes H. monacanthus in its table of dragon-fruit colours.',
        fr: 'Cactus tropical grimpant ou épiphyte à chair rouge ; Hylocereus polyrhizus est un synonyme de S. monacanthus. L’Université de Guam inclut H. monacanthus dans son tableau des couleurs de fruits du dragon.',
      },
      sources: ['gbif-monacanthus', 'uog-dragon-fruit', 'ruths2019'],
    },
    recommendation: {
      treatment: {
        en: 'Ruths: sieve under running water and shade-dry for 48 h. Lone: ferment for 48 h in water + 2.5% sugar, rinse, dry for 48 h and store the lot for 20 days at 6–9 °C and 75% RH. These are separate experimental preparations, not steps to combine. No GA₃ or scarification is documented.',
        fr: 'Ruths : tamis sous eau courante et séchage à l’ombre 48 h. Lone : fermentation 48 h dans eau + sucre à 2,5 %, rinçage, séchage 48 h et stockage du lot 20 jours à 6–9 °C et 75 % HR. Ce sont des préparations expérimentales séparées, pas des étapes à combiner. Aucun GA₃ ni scarification n’est documenté.',
      },
      temperature: { en: '25 °C or 20–30 °C alternating in Ruths; 20, 25 and 30 °C favourable in Lone, with a numerical maximum at 20 and 25 °C.', fr: '25 °C ou 20–30 °C alternés chez Ruths ; 20, 25 et 30 °C favorables chez Lone, avec un maximum numérique à 20 et 25 °C.' },
      duration: { en: 'Day-11 count in Ruths; daily counts for 30 days in Lone. T50 2.44 days at 25 °C and 2.56 days at 20–30 °C in Ruths.', fr: 'Comptage au 11e jour chez Ruths ; comptages quotidiens pendant 30 jours chez Lone. T50 de 2,44 jours à 25 °C et 2,56 jours à 20–30 °C chez Ruths.' },
      light: { en: '12 h photoperiod; after about one year at 10 ± 2 °C, 69% with light versus 7% without at 25 °C on day 11 in Ruths.', fr: 'Photopériode de 12 h ; après environ un an à 10 ± 2 °C, 69 % avec lumière contre 7 % sans à 25 °C au 11e jour chez Ruths.' },
      note: {
        en: 'Ruths reaches 97% at 25 and 30 °C and 94% at 20–30 °C; Lone reaches 91% at 20 and 25 °C. Do not average the lots. Burial depth in compost and the precise alternation rhythm remain unknown; no GA₃ or scarification dose is validated.',
        fr: 'Ruths atteint 97 % à 25 et 30 °C et 94 % à 20–30 °C ; Lone atteint 91 % à 20 et 25 °C. Ne pas moyenner les lots. La profondeur en terreau et le rythme précis des alternances restent inconnus ; aucune dose de GA₃ ou de scarification n’est validée.',
      },
      sources: ['ruths2019', 'lone2014', 'gbif-monacanthus', 'uog-dragon-fruit'],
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

  'marrubium-vulgare': {
    ecology: {
      text: {
        en: 'Native from Macaronesia and Europe through the Mediterranean basin to Central Asia and the western Himalaya, and naturalized on most continents. A grey-woolly, aromatic perennial of dry, disturbed, nitrogen-rich ground: roadsides, railways, waste places and overgrazed rangeland, and a serious weed of arid and semi-arid regions. The small white two-lipped flowers sit in dense axillary whorls and are visited by bees; the four nutlets stay held in the ten-toothed bur-like calyx, which clings to wool, fur and vehicles (epizoochory) and also moves with water. Seedlings emerge almost only from the soil surface.',
        fr: 'Originaire de la Macaronésie et d’Europe, du bassin méditerranéen à l’Asie centrale et à l’Himalaya occidental, et naturalisé sur presque tous les continents. Vivace aromatique gris-laineuse des milieux secs, perturbés et riches en azote : bords de routes et de voies ferrées, friches, parcours surpâturés, et adventice sérieuse des zones arides et semi-arides. Les petites fleurs blanches bilabiées sont en glomérules denses à l’aisselle des feuilles, visitées par les abeilles ; les quatre nucules restent dans le calice persistant à dix dents, qui s’accroche à la laine, au pelage et aux véhicules (épizoochorie) et se déplace aussi par l’eau. Les plantules ne sortent presque que de la surface du sol.',
      },
      sources: ['youngevans1986', 'javaid2018', 'weeds-aus-marrubium'],
    },
    recommendation: {
      treatment: {
        en: 'Moist cold stratification at about 2 °C for 4–8 weeks, then germinate warm. Without stratification, only strongly alternating temperatures (a diurnal swing of at least 15 °C) work well; many Australian lots germinate 84–100 % without any cold.',
        fr: 'Stratification froide humide vers 2 °C pendant 4 à 8 semaines, puis germination au chaud. Sans stratification, seules des températures fortement alternées (amplitude diurne d’au moins 15 °C) donnent de bons résultats ; beaucoup de lots australiens germent à 84–100 % sans aucun froid.',
      },
      temperature: { en: '2 °C for cold; germinate at 25/20 °C alternating or constant 25 °C.', fr: '2 °C pour le froid ; germination à 25/20 °C alternés ou à 25 °C constants.' },
      duration: { en: '4–8 weeks cold; germination in about 4 days to 2 weeks.', fr: '4 à 8 semaines de froid ; germination en 4 jours à 2 semaines.' },
      light: { en: 'Not required: 100 % germination in darkness at 25/20 °C — but light significantly improves rate and speed.', fr: 'Non nécessaire : 100 % de germination à l’obscurité à 25/20 °C — mais la lumière améliore nettement le taux et la vitesse.' },
      note: {
        en: 'Young & Evans (1986), Nevada lots: stratification at 2 °C for 4–8 weeks raised germination by 35–70 % and moved the optimum to constant 15–20 °C. Javaid et al. (2018): emergence 87 % at the surface, nil at 4 cm. Dormancy is lot-dependent; no GA₃, acid or hot-water data exist for this species, and none is needed — the coat is thin.',
        fr: 'Young & Evans (1986), lots du Nevada : la stratification à 2 °C pendant 4–8 semaines a augmenté la germination de 35–70 % et déplacé l’optimum vers 15–20 °C constants. Javaid et al. (2018) : levée de 87 % en surface, nulle à 4 cm. La dormance dépend du lot ; aucune donnée GA₃, acide ou eau chaude n’existe pour cette espèce, et rien de tel n’est nécessaire — le tégument est mince.',
      },
      sources: ['youngevans1986', 'lippai1996', 'javaid2018'],
    },
  },

  'ocimum-basilicum': {
    ecology: {
      text: {
        en: 'POWO gives the native range of O. basilicum as Tropical & Subtropical Asia to N. Australia and describes an annual or subshrub. It is cultivated for its aromatic leaves; the lemon-basil seed packet is a named garden form of this species, not a separate taxon.',
        fr: 'POWO donne pour O. basilicum une aire native de l’Asie tropicale et subtropicale à l’Australie du Nord et le décrit comme une annuelle ou un sous-arbrisseau. L’espèce est cultivée pour son feuillage aromatique ; le sachet de basilic citron est une forme de jardin nommée de cette espèce, pas un taxon distinct.',
      },
      sources: ['powo-ocimum', 'sdp-basil-citron', 'rhs-basil'],
    },
    recommendation: {
      treatment: {
        en: 'No cold stratification is recommended: sow thinly on the surface of damp, free-draining compost and do not cover the seed.',
        fr: 'Aucune stratification froide n’est recommandée : semer finement en surface sur un substrat humide et drainant, sans recouvrir la graine.',
      },
      temperature: { en: 'About 20 °C, in a warm bright place; keep frost-free.', fr: 'Environ 20 °C, dans un lieu chaud et lumineux ; hors gel.' },
      duration: { en: 'Germination takes several days to several weeks; it is slower below 20 °C and stored seed has lower vigour.', fr: 'La germination prend plusieurs jours à plusieurs semaines ; elle est plus lente sous 20 °C et les graines stockées ont moins de vigueur.' },
      light: { en: 'Surface sow and keep bright; do not bury the seed.', fr: 'Semer en surface et garder à la lumière ; ne pas enterrer la graine.' },
      note: {
        en: 'RHS recommends surface sowing at about 20 °C and warns that basil is tender. The Virginia Tech study found variable germination below 20 °C and lower vigour in stored seed; it does not provide a cold-stratification protocol.',
        fr: 'Le RHS recommande un semis en surface vers 20 °C et rappelle que le basilic est sensible au gel. L’étude de Virginia Tech constate une germination variable sous 20 °C et une vigueur réduite des graines stockées ; elle ne fournit pas de protocole de stratification froide.',
      },
      sources: ['rhs-basil', 'vt-basil', 'sdp-basil-citron'],
    },
  },

  'diospyros-kaki': {
    ecology: {
      text: {
        en: 'Native to temperate and subtropical East Asia (China, extending to Taiwan, Vietnam and Assam), cultivated in China for more than 2 000 years, in Japan since the 7th century and in Korea since the 14th. A deciduous tree to 10–20 m, typically dioecious (sex expression can vary between years), with creamy-white tubular flowers in late spring, insect-pollinated. The large berries ripen very late, often after leaf fall, and are dispersed by fruit-eating animals; many cultivars are parthenocarpic and seedless. The recalcitrant seed cannot be dry-stored, so the species is kept in moist cold storage (0 °C at 45 % moisture, viable up to 18 months).',
        fr: 'Originaire d’Asie de l’Est tempérée et subtropicale (Chine, jusqu’à Taïwan, le Vietnam et l’Assam), cultivé en Chine depuis plus de 2 000 ans, au Japon depuis le VIIe siècle et en Corée depuis le XIVe. Arbre caduc de 10–20 m, typiquement dioïque (l’expression du sexe varie selon les années), aux fleurs tubulaires crème s’ouvrant en fin de printemps, pollinisées par les insectes. Les grosses baies mûrissent très tard, souvent après la chute des feuilles, et sont dispersées par les animaux frugivores ; beaucoup de cultivars sont parthénocarpiques et sans pépins. La graine récalcitrante ne se conserve pas au sec : stockage humide et froid (0 °C à 45 % d’humidité, viable jusqu’à 18 mois).',
      },
      sources: ['wpsm-diospyros', 'ncsu-kaki'],
    },
    recommendation: {
      treatment: {
        en: 'Sow fresh, never dried — extraction from ripe fruit and immediate sowing is the best method. A one-week moist soak then warm sowing works (71 %); or moist cold stratification at 5 °C for 30 days (30 is enough; 60–90 days bring no significant gain).',
        fr: 'Semer frais, jamais séché — extraction du fruit mûr et semis immédiat donnent les meilleurs résultats. Un trempage d’une semaine au frais puis un semis au chaud marche (71 %) ; ou une stratification froide humide à 5 °C pendant 30 jours (30 jours suffisent ; 60–90 jours n’apportent pas de gain significatif).',
      },
      temperature: { en: '5 °C for cold; sow warm afterwards (20–30 °C alternating suits the genus).', fr: '5 °C pour le froid ; semer au chaud ensuite (20–30 °C alternés conviennent au genre).' },
      duration: { en: '30 days of cold at most; germination starts 30–40 days after sowing, up to 1–6 months.', fr: '30 jours de froid au plus ; la germination commence 30–40 jours après le semis, jusqu’à 1–6 mois.' },
      light: { en: 'No requirement documented for kaki (D. lotus germinated better in the dark).', fr: 'Aucun besoin documenté pour le kaki (D. lotus a germé mieux à l’obscurité).' },
      note: {
        en: 'WPSM, Diospyros chapter: Japanese persimmon does not have strong dormancy; fresh seed sown at once gave 20–77 % across 18 cultivars; storage at 0 °C and 45 % seed moisture keeps it 18 months, and drying below 10 % moisture kills it (Kotobuki 1978, cited there). Gurung (2014): soak, 30, 60 and 90 days of cold did not differ significantly. A light fungicide dusting during stratification is recommended for the genus.',
        fr: 'WPSM, chapitre Diospyros : le kaki n’a pas de dormance forte ; le semis immédiat de graines fraîches a donné 20–77 % sur 18 cultivars ; le stockage à 0 °C et 45 % d’humidité le garde 18 mois, et le séchage sous 10 % d’humidité le tue (Kotobuki 1978, cité là). Gurung (2014) : trempage, 30, 60 et 90 jours de froid ne diffèrent pas significativement. Un léger saupoudrage de fongicide pendant la stratification est recommandé pour le genre.',
      },
      sources: ['wpsm-diospyros', 'gurung2014', 'pfaf-kaki'],
    },
  },

  'eucalyptus-gunnii': {
    ecology: {
      text: {
        en: 'Native to Tasmania, in cool-temperate upland and subalpine country, and one of the most cold-tolerant eucalypts; the name refers to the sweetish sap traditionally tapped from the trunk. The small 3-flowered umbels give woody capsules that ripen over a year or more on the tree and open by valves to shed the minute, wind-dispersed seeds; part of the seed is held in the persistent canopy capsules rather than a long-lived soil bank. Germination is non-dormant, on moist exposed mineral ground.',
        fr: 'Originaire de Tasmanie, des régions d’altitude fraîches et subalpines ; l’un des eucalyptus les plus rustiques. Le nom vient de la sève sucrée traditionnellement récoltée sur le tronc. Les petites ombelles à trois fleurs donnent des capsules ligneuses qui mûrissent en un an ou plus sur l’arbre et s’ouvrent par valves pour libérer les graines minuscules, dispersées par le vent ; une partie des graines reste dans les capsules persistantes de la canopée plutôt que dans une banque de graines du sol durable. Germination non dormante, sur sol minéral humide et dégagé.',
      },
      sources: ['euclid', 'rhs-gunnii'],
    },
    recommendation: {
      treatment: {
        en: 'None: surface-sow the seed, press it in and keep it moist, warm and in the light. A very thin (1–2 mm) sand cover is tolerated; deeper burying prevents germination. A brief soak in diluted smoke water can further stimulate germination, especially for older or canopy-stored seed.',
        fr: 'Aucun : semer en surface, presser et garder humide, au chaud et à la lumière. Une très fine couche (1–2 mm) de sable est tolérée ; plus profond, la germination est bloquée. Un trempage bref dans de l’eau de fumée diluée peut stimuler davantage la germination, surtout pour les graines âgées ou stockées dans la canopée.',
      },
      temperature: { en: 'about 18–24 °C.', fr: 'environ 18–24 °C.' },
      duration: { en: 'Germination in a few weeks.', fr: 'Germination en quelques semaines.' },
      light: { en: 'Beneficial: the seeds are minute and surface-sown.', fr: 'Bénéfique : les graines sont minuscules et semées en surface.' },
      note: {
        en: 'The Florabank guidelines (module 11, Baskin & Baskin classification) list Eucalyptus as non-dormant — claims of cold stratification in general gardening pages are not supported. Seed lots contain sterile chaff. The ornamental blue-leaved clones (’Super Blue’, ’France Bleu’, ’Azura’) are multiplied by cuttings; seedlings do not come true. As a fire-adapted species, smoke water or karrikin solution can enhance germination of aged or canopy-stored seed.',
        fr: 'Les guidelines Florabank (module 11, classification de Baskin & Baskin) listent Eucalyptus comme non dormante — les stratifications froides annoncées dans les pages de jardinage généralistes ne s’appuient sur rien. Les lots contiennent du « chaff » stérile. Les clones ornementaux à feuilles bleues (’Super Blue’, ’France Bleu’, ’Azura’) se multiplient par boutures ; les semis ne viennent pas vrais. Comme espèce adaptée au feu, l’eau de fumée ou une solution de karrikine peut améliorer la germination des graines âgées ou stockées dans la canopée.',
      },
      sources: ['florabank-module11', 'sfgate-gunnii', 'rhs-gunnii', 'nelson2012'],
    },
  },

  'prunus-avium': {
    ecology: {
      text: {
        en: 'Native to western Eurasia — Europe, Anatolia, the Maghreb and western Asia — and naturalized elsewhere, notably in North America. A deciduous tree of forests and forest edges, flowering in April–May with the first leaves. The red to black drupes are animal-dispersed: birds and mammals eat the pulp and drop or void the stones, while the hawfinch cracks them for the kernel and rodents eat the seeds. The deeply dormant stones overwinter in the litter and germinate in spring after their long chill; a warm interruption induces secondary dormancy.',
        fr: 'Originaire de l’ouest de l’Eurasie — Europe, Anatolie, Maghreb et Asie occidentale — et naturalisé ailleurs, notamment en Amérique du Nord. Arbre caduc des forêts et lisières, fleurissant en avril–mai avec les premières feuilles. Les drupes rouges à noires sont dispersées par les animaux : oiseaux et mammifères mangent la pulpe et abandonnent les noyaux, le gros-bec les casse pour l’amande et les rongeurs mangent les graines. Les noyaux profondément dormants passent l’hiver dans la litière et germent au printemps après leur long froid ; une interruption chaude induit une dormance secondaire.',
      },
      sources: ['wpsm-prunus'],
    },
    recommendation: {
      treatment: {
        en: 'Soak the stones 24 h, then chill moist at 3–4 °C for 90–120 days (120 for over 90 %). Warm–cold cycles beat cold alone: 2 weeks at 20 °C, 8 at 3 °C, 2 at 25 °C, then cold to the end gave virtually full germination. Cracking the stone multiplies emergence; GA₃ 500 ppm on dehulled seeds after 120 days of cold gave about 80 %.',
        fr: 'Tremper les noyaux 24 h, puis stratifier au froid humide à 3–4 °C pendant 90–120 jours (120 pour dépasser 90 %). Les cycles chaud–froid battent le froid seul : 2 semaines à 20 °C, 8 à 3 °C, 2 à 25 °C, puis froid jusqu’à la fin ont donné une germination quasi totale. Fendre le noyau multiplie la levée ; GA₃ 500 ppm sur graines décortiquées après 120 jours de froid : environ 80 %.',
      },
      temperature: { en: '3–4 °C for chilling; 18–22 °C for germination tests; 20 °C for epicotyl emergence.', fr: '3–4 °C pour le froid ; 18–22 °C pour les tests de germination ; 20 °C pour l’émergence des épicotyles.' },
      duration: { en: '90–120 days of cold (IST A rules: 90–120); germination the following spring.', fr: '90–120 jours de froid (règles ISTA : 90–120) ; germination au printemps suivant.' },
      light: { en: 'No requirement documented.', fr: 'Aucun besoin documenté.' },
      note: {
        en: 'WPSM, Prunus chapter: embryo and seedcoat dormancy; the endocarp resists but is water-permeable, so this is not physical dormancy. Çetinbaş & Koyuncu (2006): 500 ppm GA₃ after 120 days of cold gave 79.7 % on dehulled seeds (+29 % vs control); KNO₃ 7 500 ppm with coat 64.5 %. The ISTA 30/20 °C rule is called “apparently much too high” by the WPSM. Acid scarification: no advantage shown.',
        fr: 'WPSM, chapitre Prunus : dormance d’embryon et de téguments ; l’endocarpe résiste mais laisse passer l’eau : ce n’est pas une dormance physique. Çetinbaş & Koyuncu (2006) : GA₃ 500 ppm après 120 jours de froid, 79,7 % sur graines décortiquées (+29 % vs témoin) ; KNO₃ 7 500 ppm avec endocarpe, 64,5 %. La règle ISTA 30/20 °C est jugée « apparemment bien trop élevée » par le WPSM. Scarification acide : aucun avantage démontré.',
      },
      sources: ['wpsm-prunus', 'cetinbas2006'],
    },
  },

  'solanum-betaceum': {
    ecology: {
      text: {
        en: 'Native to the subtropical Andes, from Colombia to Chile, cultivated between 600 and 3 200 m; a fast-growing, short-lived (about 8 years in plantation) evergreen small tree to 5 m. The commercial name “tamarillo” was coined in New Zealand. The flowers are hermaphrodite, self-fertile and insect-pollinated; fruiting starts about two years from seed and a winter minimum near 10 °C is needed. The seeds respond to the day–night temperature alternation of their Andean home (25/15 °C), and germination declines within months of dry storage, so the seed bank, if any, is short-lived.',
        fr: 'Originaire des Andes subtropicales, de la Colombie au Chili, cultivé entre 600 et 3 200 m ; petit arbre evergreen à croissance rapide et de vie courte (environ 8 ans en plantation), jusqu’à 5 m. Le nom commercial « tamarillo » a été forgé en Nouvelle-Zélande. Les fleurs sont hermaphrodites, autofertiles et pollinisées par les insectes ; la mise à fruit commence environ deux ans après le semis et un minimum hivernal proche de 10 °C est requis. Les graines répondent à l’alternance jour-nuit de leur patrie andine (25/15 °C), et la germination baisse en quelques mois de stockage sec : la banque de graines, s’il y en a une, est éphémère.',
      },
      sources: ['torres2019', 'maciel2018', 'pfaf-tamarillo'],
    },
    recommendation: {
      treatment: {
        en: 'None needed: sow fresh, rinsed seeds warm. A 24-h soak in water helps at suboptimal temperatures; GA₃ 2 000 mg/L for 24 h is the best chemical treatment (97 % at constant 25 °C) but adds nothing once temperatures alternate. No scarification, no cold.',
        fr: 'Aucun : semer frais, rincées, au chaud. Un trempage de 24 h à l’eau aide aux températures sous-optimales ; le GA₃ 2 000 mg/L pendant 24 h est le meilleur traitement chimique (97 % à 25 °C constant) mais n’ajoute rien quand les températures alternent. Ni scarification, ni froid.',
      },
      temperature: { en: '25/15 °C alternating (16 h/8 h) is best for every lot; constant 25–30 °C also good.', fr: '25/15 °C alternés (16 h/8 h) pour tous les lots ; 25–30 °C constants aussi bons.' },
      duration: { en: 'Germination in 21–35 days.', fr: 'Germination en 21 à 35 jours.' },
      light: { en: 'Facultative: germination occurs in the dark, but light improves speed, uniformity and vigour.', fr: 'Facultative : la germination a lieu à l’obscurité, mais la lumière améliore la vitesse, l’uniformité et la vigueur.' },
      note: {
        en: 'Torres-González (2019): shallow dormancy, released by GA₃, nitrate or alternating temperatures; freshly harvested seeds germinate better than seeds stored 7 months at 4 % moisture and 20 °C; scarification not needed. Maciel et al. (2018): good germination both in light and darkness (best dark regime 20–30 °C alternating); thousand-seed weight 5.34 g.',
        fr: 'Torres-González (2019) : dormance superficielle levée par le GA₃, le nitrate ou des températures alternées ; les graines fraîches germent mieux que celles stockées 7 mois à 4 % d’humidité et 20 °C ; scarification inutile. Maciel et al. (2018) : bonne germination à la lumière comme à l’obscurité (meilleur régime à l’obscurité : 20–30 °C alternés) ; poids de 1 000 graines 5,34 g.',
      },
      sources: ['torres2019', 'maciel2018'],
    },
  },

  'prunus-domestica': {
    ecology: {
      text: {
        en: 'The European plum is an allohexaploid (2n = 48) whose accepted native range runs from Transcaucasia to northern Iran; Kew treats it as a stabilized hybrid of P. cerasifera × P. spinosa, though recent cytogenetic work points to polyploid P. cerasifera as the sole wild stock. Cultivated since antiquity and now grown across temperate Eurasia and North America, it is a deciduous, often suckering small tree 6–10 m, used in orchards, hedgerows and shelterbelts. The stones are dispersed mainly by birds and mammals; rodents eat them too. The flowers are insect-pollinated and plums are largely self-sterile, unlike most other Prunus. In cultivation plums are maintained by grafting: most named rootstock and fruit strains, ‘Saint Julien’ included, do not come true from seed.',
        fr: 'Le prunier domestique est un allohexaploïde (2n = 48) dont l’aire d’origine admise va de la Transcaucasie au nord de l’Iran ; Kew le traite comme un hybride stabilisé P. cerasifera × P. spinosa, mais des travaux cytogénétiques récents désignent le P. cerasifera polypoïde comme seul stock sauvage. Cultivé depuis l’Antiquité et aujourd’hui présent dans les zones tempérées d’Eurasie et d’Amérique du Nord, c’est un petit arbre caduc de 6–10 m, souvent drageonnant, utilisé en verger, en haie et en rideau-abri. Les noyaux sont dispersés surtout par les oiseaux et les mammifères ; les rongeurs les consomment aussi. Fleurs entomophiles ; les pruniers sont en grande partie autostériles, à l’inverse de la plupart des Prunus. En culture, le prunier est multiplié par greffe : la plupart des souches nommées, porte-greffe ou de fruit, « Saint Julien » compris, ne viennent pas vraies de semis.',
      },
      sources: ['powo-prunus-domestica', 'wpsm-prunus', 'wiki-de-pflaume'],
    },
    recommendation: {
      treatment: {
        en: 'Warm + cold stratification: 2 weeks at 20 °C before chilling (garden plum and myrobalan both respond), then moist cold at 3–5 °C held until the stones split and the radicles show. Remove all pulp before storage; peat or sand–peat beats sand.',
        fr: 'Stratification chaude puis froide : 2 semaines à 20 °C avant le froid (prunier cultivé et myrobalan y répondent), puis froid humide à 3–5 °C maintenu jusqu’à la fente des noyaux et la sortie des radicules. Éliminer toute la pulpe avant stockage ; tourbe ou mélange sable–tourbe valent mieux que le sable.',
      },
      temperature: { en: '3–5 °C for the cold phase; maximum germination at 3–5 °C in Suszka’s tests', fr: '3–5 °C pour la phase froide ; germination maximale à 3–5 °C dans les tests de Suszka' },
      duration: { en: '14 d warm + 189 d cold in Suszka’s 7-species schedule; 2–3 months of cold (PFAF), up to 18 months in slow lots', fr: '14 j de chaud + 189 j de froid dans le calendrier de Suszka (7 espèces) ; 2–3 mois de froid (PFAF), jusqu’à 18 mois dans les lots lents' },
      light: { en: 'no requirement documented for this species', fr: 'aucun besoin documenté pour cette espèce' },
      note: {
        en: 'A warm interruption of the chilling induces secondary dormancy — keep the cold phase uninterrupted. GA substitutes for part of the stratification only on dehulled (endocarp-removed) seeds. The Woody Plant Seed Manual calls ISTA’s 30/20 °C rule apparently much too high for Prunus.',
        fr: 'Une interruption chaude du froid induit une dormance secondaire — ne pas interrompre la phase froide. Le GA ne remplace une partie de la stratification que sur graines décortiquées (sans endocarpe). Le Woody Plant Seed Manual juge la règle ISTA 30/20 °C apparemment bien trop élevée pour Prunus.',
      },
      sources: ['wpsm-prunus', 'pfaf-prunus-domestica'],
    },
  },

  'pinus-halepensis': {
    ecology: {
      text: {
        en: 'The most widely distributed Mediterranean pine, native from Morocco, Algeria, Tunisia and Libya to Israel, Jordan, Syria, Lebanon and Turkey, and across Greece, Albania, Croatia, Italy, Malta, France and Spain; locally naturalized in California, invasive in South Africa. It thrives on dry, poor, chalky or sandy soils and tolerates strong drought. A fire-driven species: 40–80 % of the cones produced each year are serotinous, sealed by resin, and open only under fire heat, releasing a seed rain of 60–80 seeds/m² over about a week; the canopy seed bank persists for years (germination capacity stays high for 12 years and more). Seeds are wind-dispersed by a 15–25 mm wing; on the ground, rodents and ants consume 70–95 % of them.',
        fr: 'Le pin le plus largement répandu du bassin méditerranéen, du Maroc, de l’Algérie, de la Tunisie et de la Libye à Israël, la Jordanie, la Syrie, le Liban et la Turquie, et en Grèce, Albanie, Croatie, Italie, Malte, France et Espagne ; naturalisé localement en Californie, envahissant en Afrique du Sud. Il prospère sur sols secs, pauvres, calcaires ou sableux et tolère une forte sécheresse. Espèce pyro-adaptée : 40 à 80 % des cônes produits chaque année sont sérotineux, scellés par la résine, et ne s’ouvrent que sous la chaleur d’un incendie, libérant une pluie de graines de 60 à 80 graines/m² en environ une semaine ; la banque de graines aérienne persiste des années (faculté germinative élevée 12 ans et plus). Graines disséminées par le vent grâce à une aile de 15–25 mm ; au sol, rongeurs et fourmis en consomment 70 à 95 %.',
      },
      sources: ['gymnosperm-db', 'wiki-fr-pin-alep', 'tsitsoni-2009'],
    },
    recommendation: {
      treatment: {
        en: 'None for fresh seed: sow as soon as ripe in individual pots in a cold frame, or in late winter. A constant 20 °C in darkness is optimal, though rather slow; an outdoor-type alternating regime gives the same total (87–90 %). Light (daylight or continuous red) promotes germination; stratification of fresh seed inhibits it. For stored seed only, a short 6-week stratification at 4 °C can improve germination (PFAF).',
        fr: 'Aucun pour les graines fraîches : semer dès maturité en pots individuels en châssis froid, ou en fin d’hiver. 20 °C constants à l’obscurité sont optimaux, mais la germination est plutôt lente ; un régime alterné de type extérieur donne le même total (87–90 %). La lumière (jour ou rouge continue) favorise la germination ; la stratification des graines fraîches l’inhibe. Pour les graines stockées seulement, une courte stratification de 6 semaines à 4 °C peut l’améliorer (PFAF).',
      },
      temperature: { en: 'constant 20 °C optimum (darkness)', fr: '20 °C constants, optimum (à l’obscurité)' },
      duration: { en: 'rather slow germination; strong provenance variation (15–85 % Greek, ~90 % Spanish, 50 % Israeli, 60 % Italian lots)', fr: 'germination plutôt lente ; forte variation selon les provenances (15–85 % Grèce, ~90 % Espagne, 50 % Israël, 60 % Italie)' },
      light: { en: 'promoted by daylight or continuous red light, inhibited by far-red; darkness acceptable at 20 °C', fr: 'favorisée par la lumière du jour ou le rouge continu, inhibée par le far-rouge ; obscurité acceptable à 20 °C' },
      note: {
        en: 'Sources disagree: Thanos 2000 (via Tsitsoni 2009) calls the seeds generally non-dormant and reports that stratification inhibits germination, while PFAF recommends 6 weeks at 4 °C — explicitly for stored seed only. No sourced sowing-depth figure was found. Seed quality (Tsitsoni 2009): purity 98.8 %, 1 000-seed weight 18.94 g, 52 798 pure seeds/kg; Piotto & Di Noi (2001) give 50 000–100 000.',
        fr: 'Les sources divergent : Thanos 2000 (via Tsitsoni 2009) qualifie les graines de généralement non dormantes et rapporte que la stratification inhibe la germination, tandis que PFAF recommande 6 semaines à 4 °C — explicitement pour graines stockées seulement. Aucune profondeur de semis sourcée n’a été trouvée. Qualité semencière (Tsitsoni 2009) : pureté 98,8 %, poids de 1 000 graines 18,94 g, 52 798 graines pures/kg ; Piotto & Di Noi (2001) donnent 50 000–100 000.',
      },
      sources: ['tsitsoni-2009', 'pfaf-halepensis'],
    },
  },

  'fagopyrum-esculentum': {
    ecology: {
      text: {
        en: 'Common buckwheat is a fast-growing annual crop and cover crop, grown worldwide in temperate regions. It is valued for its quick germination (3–5 days), rapid growth and ability to suppress weeds. It prefers cool, moist conditions but does not tolerate frost or waterlogging.',
        fr: 'Le sarrasin commun est une culture annuelle à croissance rapide, cultivée dans le monde entier dans les régions temperées. Il est appreciated pour sa germination rapide (3–5 jours), sa croissance rapide et sa capacité à supprimer les adventices. Il préfère les conditions fraîches et humides mais ne tolère ni le gel ni l’asphyxie.',
      },
      sources: ['usda-buckwheat', 'nrcs-buckwheat'],
    },
    recommendation: {
      treatment: {
        en: 'None required for fresh seed. Optional: soak in warm water (about 40 °C) for 10 minutes to speed and even out germination.',
        fr: 'Aucun prétraitement nécessaire pour les graines fraîches. Optionnel : tremper dans de l’eau tiède (environ 40 °C) pendant 10 minutes pour accélérer et uniformiser la germination.',
      },
      temperature: { en: '20–30 °C optimal; poor below 10 °C', fr: '20–30 °C optimal ; mauvais en dessous de 10 °C' },
      duration: { en: '3–5 days under optimal conditions; lab test: first count at 4 days, final at 8 days', fr: '3–5 jours dans des conditions optimales ; test labo : premier comptage à 4 jours, final à 8 jours' },
      light: { en: 'not required', fr: 'pas nécessaire' },
      note: {
        en: 'Buckwheat seed rots easily in cold, wet soil. Sow 1–3 cm deep in a firm, weed-free seedbed. Do not sow too deeply.',
        fr: 'La graine de sarrasin pourrit facilement dans un sol froid et humide. Semer à 1–3 cm de profondeur dans un lit de semence ferme et propre. Ne pas semer trop profond.',
      },
      sources: ['usda-buckwheat', 'nrcs-buckwheat'],
    },
  },

  'cornus-mas': {
    ecology: {
      text: {
        en: 'Cornus mas is a deciduous shrub or small tree of Europe and western Asia, with small yellow flowers in clusters before the leaves and red drupes ripening in late summer. The stones are dispersed by birds and other animals; fresh seed often waits through winter before germinating.',
        fr: 'Le cornouiller mâle est un arbuste ou petit arbre caduc d’Europe et d’Asie occidentale, avec de petites fleurs jaunes en grappes avant les feuilles et des drupes rouges mûrissant en fin d’été. Les noyaux sont dispersés par les oiseaux et d’autres animaux ; les graines fraîches attendent souvent l’hiver avant de germer.',
      },
      sources: ['wpsm-cornus', 'pfaf-cornus-mas'],
    },
    recommendation: {
      treatment: {
        en: 'Clean the stones. For C. mas, use the USDA warm–cold schedule: 18 weeks at alternating 15/25 °C, then 15–18 weeks at 3 °C or until first germination. Fresh autumn sowing is an alternative; stored seed is often given 3–4 months of cold.',
        fr: 'Nettoyer les noyaux. Pour C. mas, utiliser le calendrier chaud–froid de l’USDA : 18 semaines à 15/25 °C alternés, puis 15–18 semaines à 3 °C ou jusqu’à la première germination. Le semis frais en automne est une alternative ; les graines stockées reçoivent souvent 3–4 mois de froid.',
      },
      temperature: { en: '15/25 °C alternating warm; 3 °C cold; germination tests at 30/20 °C alternating.', fr: '15/25 °C alternés pour le chaud ; 3 °C pour le froid ; tests de germination à 30/20 °C alternés.' },
      duration: { en: '18 weeks warm + 15–18 weeks cold; PFAF reports stored seed can take 18 months or more.', fr: '18 semaines de chaud + 15–18 semaines de froid ; PFAF signale que les graines stockées peuvent mettre 18 mois ou plus.' },
      light: { en: 'No light requirement documented.', fr: 'Aucun besoin de lumière documenté.' },
      note: {
        en: 'The USDA schedule is species-specific and much longer than a routine short chill. PFAF’s 3–4 months of cold is a stored-seed alternative, not a reason to shorten the warm phase. Sow about 6–13 mm deep and protect seedlings through the first winter.',
        fr: 'Le calendrier de l’USDA est propre à l’espèce et bien plus long qu’un simple froid court. Les 3–4 mois de froid de PFAF constituent une alternative pour les graines stockées, pas une raison de raccourcir la phase chaude. Semer à 6–13 mm de profondeur et protéger les plantules pendant le premier hiver.',
      },
      sources: ['wpsm-cornus', 'pfaf-cornus-mas'],
    },
  },

  'lycium-barbarum': {
    ecology: {
      text: {
        en: 'The goji is a deciduous, often thorny shrub of the nightshade family. USDA lists L. barbarum from China to southeast Europe and notes wide cultivation; PFAF gives a Chinese native range while describing the original habitat as obscure. Its flowers appear in summer and its berries ripen from late summer to autumn, dispersed by animals.',
        fr: 'Le goji est un arbuste caduc, souvent épineux, de la famille des solanacées. L’USDA situe L. barbarum de la Chine à l’Europe du Sud-Est et signale une large culture ; PFAF donne une aire native chinoise tout en décrivant l’habitat d’origine comme obscur. Les fleurs apparaissent en été et les baies mûrissent de la fin de l’été à l’automne, dispersées par les animaux.',
      },
      sources: ['wpsm-lycium', 'pfaf-lycium-barbarum'],
    },
    recommendation: {
      treatment: {
        en: 'Remove the pulp. Sow fresh seed in autumn, or stratify responsive lots in moist sand for 60–120 days at 5 °C. Some wolfberry samples germinate well without pretreatment, so do not impose cold on every lot.',
        fr: 'Retirer la pulpe. Semer les graines fraîches en automne, ou stratifier les lots réactifs dans du sable humide pendant 60–120 jours à 5 °C. Certains échantillons de lyciet germent bien sans prétraitement : ne pas imposer le froid à tous les lots.',
      },
      temperature: { en: '5 °C for cold stratification; 30/20 °C alternating for germination tests.', fr: '5 °C pour la stratification froide ; 30/20 °C alternés pour les tests de germination.' },
      duration: { en: '60–120 days cold for responsive lots; germination tests last 30–40 days.', fr: '60–120 jours de froid pour les lots réactifs ; les tests de germination durent 30–40 jours.' },
      light: { en: 'No light requirement documented; PFAF recommends a greenhouse for early-spring sowing.', fr: 'Aucun besoin de lumière documenté ; PFAF recommande une serre pour le semis de début de printemps.' },
      note: {
        en: 'Dormancy is lot- and species-dependent. The USDA figures concern matrimonyvine and should not be turned into a universal goji rule. Sow about 6 mm deep, keep young plants in a greenhouse for their first winter, and test a small batch before treating the whole packet.',
        fr: 'La dormance dépend du lot et de l’espèce. Les chiffres de l’USDA concernent le lyciet « matrimony vine » et ne doivent pas devenir une règle universelle pour le goji. Semer à environ 6 mm de profondeur, garder les jeunes plants en serre pendant leur premier hiver et tester un petit lot avant de traiter tout le sachet.',
      },
      sources: ['wpsm-lycium', 'pfaf-lycium-barbarum'],
    },
  },

  'annona-muricata': {
    ecology: {
      text: {
        en: 'The soursop is a tropical tree native to the Caribbean, Central America and northern South America, now grown throughout the tropics. It produces a large, spiny syncarp fruit with white, fibrous flesh. The seeds are recalcitrant and cannot be dried or stored cold.',
        fr: 'Le corossolier est un arbre tropical natif des Caraïbes, d’Amérique centrale et du nord de l’Amérique du Sud, maintenant cultivé dans tous les tropiques. Il produit un grand syncarpe épineux à chair blanche et fibreuse. Les graines sont récalcitrantes et ne peuvent pas être séchées ni stockées au froid.',
      },
      sources: ['annona-germination', 'tradewinds-soursop'],
    },
    recommendation: {
      treatment: {
        en: 'Clean seeds thoroughly to remove pulp (contains inhibitors). Scarify: soak in warm water (40–50 °C) for 20–24 hours, or nick the coat away from the embryo. Optional: GA₃ at 1000 mg/L for 48 hours.',
        fr: 'Nettoyer les graines soigneusement pour retirer la pulpe (contient des inhibiteurs). Scarifier : tremper dans de l’eau tiède (40–50 °C) pendant 20–24 heures, ou entailler le tégument loin de l’embryon. Optionnel : GA₃ à 1000 mg/L pendant 48 heures.',
      },
      temperature: { en: 'above 24 °C, warm and shaded until germination', fr: 'au-dessus de 24 °C, chaud et ombragé jusqu’à la germination' },
      duration: { en: '2–4 weeks under optimal conditions; up to 2–3 months if suboptimal', fr: '2–4 semaines dans des conditions optimales ; jusqu’à 2–3 mois si sous-optimal' },
      light: { en: 'shaded until germination begins, then move to brighter spot', fr: 'ombragé jusqu’au début de la germination, puis déplacer vers un endroit plus lumineux' },
      note: {
        en: 'Seeds are recalcitrant: use fresh, heavy, dark seeds. Do not let them dry out or freeze. The hard seed coat is the main barrier — scarification is essential. Remove all pulp before sowing.',
        fr: 'Les graines sont récalcitrantes : utiliser des graines fraîches, lourdes et sombres. Ne pas les laisser sécher ni geler. Le tégument dur est la principale barrière — la scarification est essentielle. Retirer toute la pulpe avant le semis.',
      },
      sources: ['annona-germination', 'tradewinds-soursop'],
    },
  },
};
