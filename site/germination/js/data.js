// Germination data. Every species entry is written from the cited sources.
// Bilingual text is {en, fr}; the language helper picks one.
// Dormancy-breaking recommendations and ecology live in recommendations.js and
// are merged into each species below, so a species record is complete here.
import { RECOMMENDATIONS } from './recommendations.js';

export const DORMANCY = [
  {
    id: 'nd', abbr: 'ND',
    name: { en: 'Non-dormant', fr: 'Non dormante' },
    short: {
      en: 'The seed is ready to germinate as soon as it is moist and warm enough.',
      fr: 'La graine est prête à germer dès qu’elle a assez d’humidité et de chaleur.',
    },
    detail: {
      en: 'No physiological block and no impermeable cover. Fresh seed germinates in a few days to a few weeks. This is the case of many tropical and fleshy-fruited species, and of recalcitrant seeds such as citrus, which cannot be dried or stored cold.',
      fr: 'Aucun blocage physiologique et aucune enveloppe imperméable. Les graines fraîches germent en quelques jours à quelques semaines. C’est le cas de beaucoup d’espèces tropicales et à fruits charnus, et des graines récalcitrantes comme les agrumes, qui ne supportent ni le séchage ni le froid.',
    },
    src: ['bask2004', 'bask2014', 'luro2023'],
  },
  {
    id: 'pd', abbr: 'PD',
    name: { en: 'Physiological dormancy', fr: 'Dormance physiologique' },
    short: {
      en: 'The embryo is mature but blocked by hormones; cold, warmth, light or time removes the block.',
      fr: 'L’embryon est mûr mais bloqué par les hormones ; le froid, la chaleur, la lumière ou le temps lèvent le blocage.',
    },
    detail: {
      en: 'The most common kind. The embryo is fully formed, but abscisic acid and the seed’s hormonal balance prevent germination. Moist cold (stratification), warm after-ripening, light or gibberellic acid shift the balance towards germination. Depth of dormancy varies from a few weeks to several months.',
      fr: 'Le type le plus courant. L’embryon est formé, mais l’acide abscissique et l’équilibre hormonal de la graine empêchent la germination. Le froid humide (stratification), le mûrissement à chaud, la lumière ou l’acide gibbérellique font pencher la balance vers la germination. La profondeur de la dormance va de quelques semaines à plusieurs mois.',
    },
    src: ['bask2004', 'finch2006', 'kucera2005', 'bewley1997', 'nonogaki2010'],
  },
  {
    id: 'mpd', abbr: 'MPD',
    name: { en: 'Morphophysiological dormancy', fr: 'Dormance morphophysiologique' },
    short: {
      en: 'The embryo is not yet fully grown, and it is also physiologically blocked: it must grow, then be released.',
      fr: 'L’embryon n’est pas encore complètement formé, et il est aussi bloqué physiologiquement : il doit grandir, puis être libéré.',
    },
    detail: {
      en: 'Two obstacles at once: a small or underdeveloped embryo (morphological dormancy) and a physiological block. A warm phase lets the embryo grow; a cold phase then releases the physiological block. In some species the order and length of the two phases are strict.',
      fr: 'Deux obstacles à la fois : un embryon petit ou sous-développé (dormance morphologique) et un blocage physiologique. Une phase chaude laisse l’embryon grandir ; une phase froide lève ensuite le blocage physiologique. Chez certaines espèces, l’ordre et la durée des deux phases sont stricts.',
    },
    src: ['bask2004', 'ribes2020', 'zhang1999'],
  },
  {
    id: 'py', abbr: 'PY',
    name: { en: 'Physical dormancy', fr: 'Dormance physique' },
    short: {
      en: 'A water-impermeable seed coat stops imbibition; the coat must be breached.',
      fr: 'Un tégument imperméable à l’eau empêche l’imbibition ; il faut le briser.',
    },
    detail: {
      en: 'The seed coat (testa) is waterproof, so the seed cannot take up water. Scarification — hot water, sandpaper, a nick, or acid — opens the coat. This is common in Fabaceae such as Acacia, and in some other families. It is a property of the seed coat, not of a stony fruit wall.',
      fr: 'Le tégument (testa) est imperméable, la graine ne peut donc pas absorber d’eau. La scarification — eau chaude, papier de verre, entaille ou acide — ouvre le tégument. C’est fréquent chez les Fabaceae comme Acacia, et dans quelques autres familles. C’est une propriété du tégument, pas d’une paroi de fruit ligneuse.',
    },
    src: ['bask2004', 'park2021'],
  },
  {
    id: 'pypd', abbr: 'PY+PD',
    name: { en: 'Combinational dormancy (physical + physiological)', fr: 'Dormance combinée (physique + physiologique)' },
    short: {
      en: 'An impermeable cover and a physiological block: break the cover first, then give cold.',
      fr: 'Une enveloppe imperméable et un blocage physiologique : briser l’enveloppe, puis donner du froid.',
    },
    detail: {
      en: 'The seed cannot take up water until the cover is breached, and even then the embryo remains physiologically dormant. Both treatments are needed, in that order. In stony fruits such as olive, pistachio and bramble, the “cover” is the endocarp of the fruit rather than the seed coat; the practical consequence is the same.',
      fr: 'La graine ne peut pas absorber d’eau tant que l’enveloppe n’est pas brisée, et même alors l’embryon reste physiologiquement dormant. Les deux traitements sont nécessaires, dans cet ordre. Dans les fruits à noyau comme l’olive, la pistache et la ronce, l’« enveloppe » est l’endocarpe du fruit plutôt que le tégument ; la conséquence pratique est la même.',
    },
    src: ['bask2004', 'wpsm', 'yasar2019'],
  },
];

export const TREATMENTS = [
  {
    id: 'cold',
    name: { en: 'Cold moist stratification', fr: 'Stratification froide humide' },
    short: { en: 'Moist, aerated, 0–5 °C, for weeks to months.', fr: 'Humide, aéré, 0–5 °C, pendant des semaines à des mois.' },
    detail: {
      en: 'Mix the seed with moist sand, peat or vermiculite (damp, not dripping), seal in a labelled bag or box and keep at 0–5 °C — a refrigerator is ideal. Check for mould every two weeks. This is not dry cold storage: the seed must be moist and able to breathe.',
      fr: 'Mélanger les graines à du sable, de la tourbe ou de la vermiculite humides (frais, pas détrempés), fermer dans un sachet ou une boîte étiquetés et garder à 0–5 °C — un réfrigérateur convient. Vérifier les moisissures toutes les deux semaines. Ce n’est pas un stockage au froid sec : la graine doit être humide et pouvoir respirer.',
    },
    src: ['bask2004', 'wpsm'],
  },
  {
    id: 'cool',
    name: { en: 'Cool moist stratification', fr: 'Stratification fraîche humide' },
    short: { en: 'Moist and aerated at about 10–15 °C.', fr: 'Humide et aéré, vers 10–15 °C.' },
    detail: {
      en: 'Some species, especially from mild climates, after-ripen at 10–15 °C rather than at 0–5 °C. Olive is the example here: 30 days at 15 °C in the dark, after the endocarp has been opened.',
      fr: 'Certaines espèces, notamment de climat doux, mûrissent à 10–15 °C plutôt qu’à 0–5 °C. L’olivier en est l’exemple : 30 jours à 15 °C à l’obscurité, après ouverture de l’endocarpe.',
    },
    src: ['wpsm'],
  },
  {
    id: 'warm',
    name: { en: 'Warm moist phase', fr: 'Phase chaude humide' },
    short: { en: 'Moist at about 20–25 °C, often before cold.', fr: 'Humide vers 20–25 °C, souvent avant le froid.' },
    detail: {
      en: 'A warm, moist period lets a small embryo grow or lets after-ripening proceed. It is used alone for some species and before cold for morphophysiological and combinational dormancy.',
      fr: 'Une période chaude et humide laisse un petit embryon grandir ou permet le mûrissement. Elle s’utilise seule chez certaines espèces et avant le froid dans les dormances morphophysiologiques et combinées.',
    },
    src: ['bask2004', 'wpsm'],
  },
  {
    id: 'warmcold',
    name: { en: 'Warm then cold', fr: 'Chaud puis froid' },
    short: { en: 'A warm phase, then a cold phase.', fr: 'Une phase chaude, puis une phase froide.' },
    detail: {
      en: 'The sequence matters: the embryo grows during the warm phase, then the cold phase releases the physiological block. Reversing the order usually fails. This is the classic treatment for morphophysiological dormancy.',
      fr: 'L’ordre compte : l’embryon grandit pendant la phase chaude, puis la phase froide lève le blocage physiologique. Inverser l’ordre échoue généralement. C’est le traitement classique de la dormance morphophysiologique.',
    },
    src: ['bask2004', 'ribes2020'],
  },
  {
    id: 'mechanical',
    name: { en: 'Mechanical scarification', fr: 'Scarification mécanique' },
    short: { en: 'Sandpaper, a file, a nick, or cracking the stone.', fr: 'Papier de verre, lime, entaille, ou fendre le noyau.' },
    detail: {
      en: 'Rub the seed coat with sandpaper or file a thin spot away from the embryo; for stony fruits, crack or clip the endocarp at the radicle end. Work on a few seeds first: a broken embryo is a dead seed.',
      fr: 'Frotter le tégument au papier de verre ou limer un point mince loin de l’embryon ; pour les fruits à noyau, fendre ou découper l’endocarpe du côté de la radicule. Tester sur quelques graines : un embryon blessé est une graine morte.',
    },
    src: ['wpsm', 'park2021'],
  },
  {
    id: 'acid',
    name: { en: 'Acid scarification', fr: 'Scarification à l’acide' },
    short: { en: 'Sulfuric acid for minutes to hours, then thorough rinsing.', fr: 'Acide sulfurique de quelques minutes à quelques heures, puis rinçage abondant.' },
    detail: {
      en: 'Concentrated sulfuric acid is a specialist treatment: gloves, goggles, a stable container, water nearby, and never pour water into the acid. The time depends on the species and the lot — raspberry 15–20 minutes, blackberry up to several hours, olive 24–30 hours commercially. Rinse thoroughly before sowing.',
      fr: 'L’acide sulfurique concentré est un traitement de spécialiste : gants, lunettes, récipient stable, eau à proximité, et ne jamais verser d’eau dans l’acide. La durée dépend de l’espèce et du lot — framboisier 15–20 minutes, ronce jusqu’à plusieurs heures, olivier 24–30 heures en traitement commercial. Rincer abondamment avant de semer.',
    },
    src: ['wpsm'],
  },
  {
    id: 'hotwater',
    name: { en: 'Hot-water treatment', fr: 'Traitement à l’eau chaude' },
    short: { en: 'Near-boiling water, then a 12–24 h soak.', fr: 'Eau presque bouillante, puis trempage de 12–24 h.' },
    detail: {
      en: 'Bring water to the boil, pour it over the seeds, remove the heat and leave them to soak as it cools for 12–24 hours. It works for hard-coated legumes such as Acacia. It is not a universal treatment: it kills seeds with thin coats or recalcitrant seeds.',
      fr: 'Porter l’eau à ébullition, la verser sur les graines, couper le feu et laisser tremper pendant le refroidissement, 12–24 h. Cela marche pour les légumineuses à tégument dur comme Acacia. Ce n’est pas universel : cela tue les graines à tégument mince ou récalcitrantes.',
    },
    src: ['wpsm', 'park2021'],
  },
  {
    id: 'soak',
    name: { en: 'Water soak', fr: 'Trempage dans l’eau' },
    short: { en: '12–48 h in clean water, often before cold.', fr: '12–48 h dans de l’eau propre, souvent avant le froid.' },
    detail: {
      en: 'A soak rehydrates the seed and can leach inhibitors. It is not scarification: it does not open a waterproof coat. Change the water if it becomes cloudy; do not leave fleshy or recalcitrant seeds soaking for days.',
      fr: 'Le trempage réhydrate la graine et peut lessiver des inhibiteurs. Ce n’est pas une scarification : il n’ouvre pas un tégument imperméable. Changer l’eau si elle se trouble ; ne pas laisser tremper des graines charnues ou récalcitrantes pendant des jours.',
    },
    src: ['wpsm'],
  },
  {
    id: 'ga',
    name: { en: 'Gibberellic acid (GA₃)', fr: 'Acide gibbérellique (GA₃)' },
    short: { en: 'A hormone dip or soak; partial substitute for cold.', fr: 'Trempage hormonal ; substitut partiel du froid.' },
    detail: {
      en: 'GA₃ can partly replace cold stratification in some species, especially after the cover has been opened. It is not a universal key: it may do nothing, or distort seedlings at high doses. Follow the dose on the product and treat it as an experiment, not a certainty.',
      fr: 'Le GA₃ peut partiellement remplacer la stratification froide chez certaines espèces, surtout après ouverture de l’enveloppe. Ce n’est pas une clé universelle : il peut ne rien faire, ou déformer les plantules à forte dose. Suivre la dose du produit et le traiter comme une expérience, pas une certitude.',
    },
    src: ['kucera2005', 'windauer2016'],
  },
  {
    id: 'smoke',
    name: { en: 'Smoke priming', fr: 'Traitement à la fumée' },
    short: { en: 'Smoke water or karrikin solution; a fire cue.', fr: 'Eau de fumée ou solution de karrikine ; un signal de feu.' },
    detail: {
      en: 'Smoke from burning vegetation contains karrikins, compounds that mimic a fire cue and can break dormancy or stimulate germination in fire-adapted species. Soak seed briefly in diluted smoke water or a karrikin solution (e.g. KAR1 at nanomolar concentration) before sowing. It is species-specific: many seeds need no smoke, and some do not respond.',
      fr: 'La fumée de végétation en combustion contient des karrikines, des composés qui imitent un signal de feu et peuvent lever la dormance ou stimuler la germination chez les espèces adaptées au feu. Tremper brièvement les graines dans de l’eau de fumée diluée ou une solution de karrikine (p. ex. KAR1 à concentration nanomolaire) avant le semis. C’est spécifique à l’espèce : beaucoup de graines n’ont pas besoin de fumée, et certaines n’y réagissent pas.',
    },
    src: ['nelson2012'],
  },
  {
    id: 'light',
    name: { en: 'Light', fr: 'Lumière' },
    short: { en: 'Some seeds need light to germinate; sow them on the surface.', fr: 'Certaines graines ont besoin de lumière ; les semer en surface.' },
    detail: {
      en: 'Small seeds of open habitats often need light, or germinate better in it. Sow them on the surface and press them in. Other seeds need darkness; still others are indifferent. The requirement is a property of the species, not a rule for all seeds.',
      fr: 'Les petites graines des milieux ouverts ont souvent besoin de lumière, ou germent mieux à la lumière. Les semer en surface et les presser. D’autres graines ont besoin d’obscurité ; d’autres sont indifférentes. C’est une propriété de l’espèce, pas une règle pour toutes les graines.',
    },
    src: ['bask2004', 'windauer2016', 'hylocereus2007'],
  },
  {
    id: 'fresh',
    name: { en: 'Sow fresh, never dry', fr: 'Semer frais, jamais sec' },
    short: { en: 'For recalcitrant seeds: no drying, no cold storage.', fr: 'Pour les graines récalcitrantes : ni séchage, ni stockage au froid.' },
    detail: {
      en: 'Recalcitrant seeds are alive and metabolically active; drying them below a critical moisture content kills the embryo. Citrus, lychee, avocado, mango and many tropical forest trees are like this. Squeeze the seed out of the fruit, rinse it and sow it at once.',
      fr: 'Les graines récalcitrantes sont vivantes et métaboliquement actives ; les sécher sous un seuil critique tue l’embryon. Les agrumes, le litchi, l’avocat, le manguier et beaucoup d’arbres forestiers tropicaux sont ainsi. Extraire la graine du fruit, la rincer et la semer aussitôt.',
    },
    src: ['luro2023', 'saipari1998'],
  },
];

const SPECIES_BASE = [
  {
    id: 'acacia-baileyana', name: 'Acacia baileyana', author: 'F.Muell.', family: 'Fabaceae',
    common: { fr: ['mimosa de Bailey'], en: ['Bailey’s wattle'], de: ['Bailey-Akazie'] },
    dormancy: 'py',
    seed: {
      en: 'A glossy, hard seed with a water-impermeable testa, shed from a legume. The coat, not the embryo, is the barrier.',
      fr: 'Une graine brillante et dure, à tégument imperméable à l’eau, libérée d’une gousse. C’est le tégument, pas l’embryon, qui fait obstacle.',
    },
    treatments: ['hotwater', 'mechanical', 'acid'],
    protocol: {
      en: 'Pour water at about 90–100 °C over the seeds, remove the heat and leave them to soak for 12–24 hours. Or rub the coat with sandpaper until it is thin, away from the embryo. Acid works too, with gloves and goggles. Sow about 5 mm deep.',
      fr: 'Verser de l’eau à environ 90–100 °C sur les graines, couper le feu et laisser tremper 12–24 h. Ou frotter le tégument au papier de verre jusqu’à l’amincir, loin de l’embryon. L’acide marche aussi, avec gants et lunettes. Semer à environ 5 mm de profondeur.',
    },
    sowing: {
      temp: '20–25 °C',
      depth: { en: 'about 5 mm', fr: 'environ 5 mm' },
      light: { en: 'not required', fr: 'pas nécessaire' },
      time: { en: '1–3 weeks', fr: '1–3 semaines' },
    },
    note: {
      en: 'GA₃ does not replace scarification: the barrier is physical, and the hormone cannot open the coat.',
      fr: 'Le GA₃ ne remplace pas la scarification : l’obstacle est physique, et l’hormone ne peut pas ouvrir le tégument.',
    },
    sources: ['wpsm', 'park2021'],
  },
  {
    id: 'actinidia-deliciosa', name: 'Actinidia deliciosa', author: '(A.Chev.) C.F.Liang & A.R.Ferguson', family: 'Actinidiaceae',
    common: { fr: ['kiwi', 'actinidia'], en: ['kiwifruit'], de: ['Kiwi'] },
    dormancy: 'pd',
    seed: {
      en: 'A very small dark seed in a fleshy berry. The embryo is mature; dormancy is physiological and is lifted by cold. The dry seed stores well (orthodox), but the cold treatment only acts on hydrated seed.',
      fr: 'Une très petite graine sombre dans une baie charnue. L’embryon est mûr ; la dormance est physiologique et se lève au froid. La graine sèche se conserve bien (orthodoxe), mais le froid n’agit que sur une graine hydratée.',
    },
    treatments: ['cold', 'ga'],
    protocol: {
      en: 'Stratify moist for at least 3 weeks at 2–5 °C, then sow on the surface of moist compost at alternating 20/30 °C. Shade is unfavourable: a far-red light pulse inhibits germination, while red light has no effect.',
      fr: 'Stratifier au frais et humide pendant au moins 3 semaines à 2–5 °C, puis semer en surface sur un terreau humide à températures alternées 20/30 °C. L’ombre est défavorable : une impulsion de lumière rouge lointain inhibe la germination, alors que la lumière rouge est sans effet.',
    },
    sowing: {
      temp: '20/30 °C alternating',
      depth: { en: 'surface, barely covered', fr: 'surface, à peine couverte' },
      light: { en: 'not required; far-red (shade) inhibits', fr: 'pas nécessaire ; le rouge lointain (ombre) inhibe' },
      time: { en: 'several weeks after the cold period', fr: 'plusieurs semaines après la période de froid' },
    },
    note: {
      en: 'Keep the medium moist during stratification: dry seed does not respond to cold. Germination is completed by alternating temperatures, not by cold alone.',
      fr: 'Garder le substrat humide pendant la stratification : une graine sèche ne répond pas au froid. La germination se termine grâce aux températures alternées, pas par le froid seul.',
    },
    sources: ['windauer2016'],
  },
  {
    id: 'citrus-sinensis', name: 'Citrus sinensis', author: '(L.) Osbeck', family: 'Rutaceae',
    common: { fr: ['oranger', 'orange douce'], en: ['sweet orange'], de: ['Orange'] },
    dormancy: 'nd',
    seed: {
      en: 'A seed with a thin coat inside the fruit segments. It is desiccation-sensitive (recalcitrant to intermediate): drying it below a critical moisture content kills it.',
      fr: 'Une graine à tégument mince dans les quartiers du fruit. Elle est sensible au dessèchement (récalcitrante à intermédiaire) : la sécher sous un seuil critique la tue.',
    },
    treatments: ['fresh'],
    protocol: {
      en: 'Squeeze the seed out of a ripe fruit, rinse off the pulp and sow at once, about 1–2 cm deep. Keep it moist and warm. Never dry it and never store it cold.',
      fr: 'Extraire la graine d’un fruit mûr, rincer la pulpe et semer aussitôt, à 1–2 cm de profondeur. Garder humide et chaud. Ne jamais la sécher ni la stocker au froid.',
    },
    sowing: {
      temp: '25–30 °C',
      depth: { en: '1–2 cm', fr: '1–2 cm' },
      light: { en: 'not required', fr: 'pas nécessaire' },
      time: { en: '2–4 weeks', fr: '2–4 semaines' },
    },
    note: {
      en: 'Cold stratification and scarification are useless here and can kill the seed. The embryo is fully developed and the seed is not dormant.',
      fr: 'La stratification froide et la scarification sont inutiles ici et peuvent tuer la graine. L’embryon est complètement formé et la graine n’est pas dormante.',
    },
    sources: ['luro2023', 'saipari1998'],
  },
  {
    id: 'eucalyptus-deglupta', name: 'Eucalyptus deglupta', author: 'Blume', family: 'Myrtaceae',
    common: { fr: ['eucalyptus arc-en-ciel'], en: ['rainbow gum', 'Mindanao gum'], de: ['Regenbogen-Eukalyptus'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny seed mixed with much chaff, with no endosperm and only a thin coat. Fresh seed germinates readily.',
      fr: 'Une graine minuscule mêlée à beaucoup de débris, sans endosperme et à tégument mince. Les graines fraîches germent facilement.',
    },
    treatments: ['fresh', 'light'],
    protocol: {
      en: 'Sow fresh seed on the surface of a fine, sterile mix; press it in but do not bury it. Keep it humid and warm; light helps. Thin the seedlings early.',
      fr: 'Semer des graines fraîches en surface sur un substrat fin et stérile ; les presser sans les enterrer. Garder humide et chaud ; la lumière aide. Éclaircir tôt.',
    },
    sowing: {
      temp: '25–30 °C',
      depth: { en: 'surface', fr: 'surface' },
      light: { en: 'light beneficial', fr: 'lumière bénéfique' },
      time: { en: '1–3 weeks', fr: '1–3 semaines' },
    },
    note: {
      en: 'No scarification, no smoke and no cold are needed for this tropical species; the fire treatments of Australian eucalypts are not a general rule.',
      fr: 'Ni scarification, ni fumée, ni froid ne sont nécessaires pour cette espèce tropicale ; les traitements par le feu des eucalyptus australiens ne sont pas une règle générale.',
    },
    sources: ['wpsm', 'cabi-euc'],
  },
  {
    id: 'hippophae-rhamnoides', name: 'Hippophae rhamnoides', author: 'L.', family: 'Elaeagnaceae',
    common: { fr: ['argousier', 'argousier faux-nerprun'], en: ['sea buckthorn'], de: ['Sanddorn'] },
    dormancy: 'pd',
    seed: {
      en: 'A bony achene inside a fleshy orange fruit. The achene wall resists, and the embryo is physiologically dormant.',
      fr: 'Un akène osseux dans un fruit charnu orange. La paroi de l’akène résiste, et l’embryon est physiologiquement dormant.',
    },
    treatments: ['cold', 'warm', 'ga', 'soak'],
    protocol: {
      en: 'Stratify in moist sand for 90 days at 2–5 °C, or sow fresh in autumn and let winter do the work. A 24-hour soak and GA₃ can shorten the cold requirement; autumn sowing needs only about 15 days of cold.',
      fr: 'Stratifier dans du sable humide pendant 90 jours à 2–5 °C, ou semer frais en automne et laisser l’hiver faire le travail. Un trempage de 24 h et le GA₃ peuvent raccourcir le besoin de froid ; le semis d’automne ne demande qu’environ 15 jours de froid.',
    },
    sowing: {
      temp: '20/30 °C after stratification',
      depth: { en: 'about 6 mm', fr: 'environ 6 mm' },
      light: { en: 'slightly beneficial', fr: 'légèrement bénéfique' },
      time: { en: '2–4 weeks after cold', fr: '2–4 semaines après le froid' },
    },
    note: {
      en: 'Untreated seed germinates poorly and unevenly, often only 6–60 % after 60 days.',
      fr: 'Les graines non traitées germent mal et de façon irrégulière, souvent seulement 6–60 % après 60 jours.',
    },
    sources: ['wpsm', 'kukshal2022'],
  },
  {
    id: 'nyctanthes-arbor-tristis', name: 'Nyctanthes arbor-tristis', author: 'L.', family: 'Oleaceae',
    common: { fr: ['arbre de la tristesse', 'jasmin de nuit'], en: ['tree of sadness', 'night-flowering jasmine'], de: ['Baum der Traurigkeit'] },
    dormancy: 'nd',
    seed: {
      en: 'A flat seed with a mucilaginous coat, inside a dry capsule. Fresh seed is not dormant.',
      fr: 'Une graine plate à enveloppe mucilagineuse, dans une capsule sèche. Les graines fraîches ne sont pas dormantes.',
    },
    treatments: ['soak', 'fresh'],
    protocol: {
      en: 'Remove the seed from the fruit, rub off the mucilage, soak for 12–24 hours in cold water and sow about 1 cm deep. Fresh seed germinates best.',
      fr: 'Dégager la graine du fruit, retirer le mucilage, tremper 12–24 h dans de l’eau froide et semer à environ 1 cm de profondeur. Les graines fraîches germent le mieux.',
    },
    sowing: {
      temp: '25–30 °C (optimum 30 °C)',
      depth: { en: 'about 1 cm', fr: 'environ 1 cm' },
      light: { en: 'not required', fr: 'pas nécessaire' },
      time: { en: '1–4 weeks', fr: '1–4 semaines' },
    },
    note: {
      en: 'No stratification: cold is not needed and slows germination. The mucilage is easier to remove after a short soak.',
      fr: 'Pas de stratification : le froid n’est pas nécessaire et ralentit la germination. Le mucilage s’enlève plus facilement après un court trempage.',
    },
    sources: ['kundu2025', 'cabi-nyctanthes'],
  },
  {
    id: 'olea-europaea', name: 'Olea europaea', author: 'L.', family: 'Oleaceae',
    common: { fr: ['olivier', 'olivier cultivé'], en: ['olive'], de: ['Olivenbaum'] },
    dormancy: 'pypd',
    seed: {
      en: 'The dispersal unit is the stone: a woody endocarp around the seed. The endocarp blocks the radicle, and the embryo is also physiologically dormant.',
      fr: 'L’unité de dispersion est le noyau : un endocarpe ligneux autour de la graine. L’endocarpe bloque la radicule, et l’embryon est aussi physiologiquement dormant.',
    },
    treatments: ['mechanical', 'soak', 'cool'],
    protocol: {
      en: 'Crack or clip the endocarp at the radicle end without touching the embryo, soak 24 hours, then keep moist at 15 °C in the dark for 30 days. Sow 2–3 times the stone’s diameter deep and germinate at 21–27 °C with bottom heat.',
      fr: 'Fendre ou découper l’endocarpe du côté de la radicule sans toucher l’embryon, tremper 24 h, puis garder humide à 15 °C à l’obscurité pendant 30 jours. Semer à 2–3 fois le diamètre du noyau et faire germer à 21–27 °C avec chaleur de fond.',
    },
    sowing: {
      temp: '21–27 °C after 30 days at 15 °C',
      depth: { en: '2–3 × stone diameter', fr: '2–3 × le diamètre du noyau' },
      light: { en: 'dark during the cool phase', fr: 'obscurité pendant la phase fraîche' },
      time: { en: '1–3 months', fr: '1–3 mois' },
    },
    note: {
      en: 'The common advice of 4–8 weeks at 4 °C is not the olive protocol, and a 10-minute acid dip does not open a woody endocarp. Commercial acid soaks last 24–30 hours.',
      fr: 'Le conseil courant de 4–8 semaines à 4 °C n’est pas le protocole de l’olivier, et un bain d’acide de 10 minutes n’ouvre pas un endocarpe ligneux. Les bains commerciaux durent 24–30 heures.',
    },
    sources: ['wpsm'],
  },
  {
    id: 'pistacia-terebinthus', name: 'Pistacia terebinthus', author: 'L.', family: 'Anacardiaceae',
    common: { fr: ['pistachier térébinthe', 'térébinthe'], en: ['terebinth', 'turpentine tree'], de: ['Terpentin-Pistazie'] },
    dormancy: 'pypd',
    seed: {
      en: 'A stone with a very hard endocarp around the seed; the embryo is also dormant. The shell is the first barrier.',
      fr: 'Un noyau à endocarpe très dur autour de la graine ; l’embryon est aussi dormant. La coque est le premier obstacle.',
    },
    treatments: ['mechanical', 'acid', 'cold', 'ga'],
    protocol: {
      en: 'Remove the endocarp (dehull) or scarify with sulfuric acid, then stratify moist at 4 °C for 50 days. GA₃ can be added, but dehulling is the decisive step. Sow 1–2 cm deep.',
      fr: 'Retirer l’endocarpe (décortiquer) ou scarifier à l’acide sulfurique, puis stratifier au frais et humide à 4 °C pendant 50 jours. Le GA₃ peut être ajouté, mais le décorticage est l’étape décisive. Semer à 1–2 cm.',
    },
    sowing: {
      temp: '20–25 °C after cold',
      depth: { en: '1–2 cm', fr: '1–2 cm' },
      light: { en: 'not required', fr: 'pas nécessaire' },
      time: { en: '3–6 weeks after cold', fr: '3–6 semaines après le froid' },
    },
    note: {
      en: 'In trials, dehulled seed reached 93–95 %; intact shell with GA₃ stayed below 10 %. The shell, not the hormone, is the limiting factor.',
      fr: 'Dans les essais, les graines décortiquées ont atteint 93–95 % ; les noyaux intacts avec GA₃ sont restés sous 10 %. C’est la coque, pas l’hormone, qui limite.',
    },
    sources: ['yasar2019'],
  },
  {
    id: 'pistacia-vera', name: 'Pistacia vera', author: 'L.', family: 'Anacardiaceae',
    common: { fr: ['pistachier'], en: ['pistachio', 'pistachio tree'], de: ['Pistazie', 'Echte Pistazie'] },
    dormancy: 'pypd',
    seed: {
      en: 'A stone with a very hard endocarp around the seed; the embryo is also dormant. The shell is the first barrier.',
      fr: 'Un noyau à endocarpe très dur autour de la graine ; l’embryon est aussi dormant. La coque est le premier obstacle.',
    },
    treatments: ['mechanical', 'cold', 'ga'],
    protocol: {
      en: 'Dehull (remove the endocarp) — the decisive step — then stratify moist at 3–5 °C for about 1 month (Semences du Puy: 24 h soak + 1 month at 3–5 °C). Sow 1–2 cm deep at 20–25 °C. GA₃ is optional.',
      fr: 'Décortiquer (retirer l’endocarpe) — l’étape décisive — puis stratifier au frais et humide à 3–5 °C pendant environ 1 mois (Semences du Puy : trempage 24 h + 1 mois à 3–5 °C). Semer à 1–2 cm de profondeur à 20–25 °C. Le GA₃ est facultatif.',
    },
    sowing: {
      temp: '20–25 °C after cold',
      depth: { en: '1–2 cm', fr: '1–2 cm' },
      light: { en: 'not required', fr: 'pas nécessaire' },
      time: { en: '3–6 weeks after cold', fr: '3–6 semaines après le froid' },
    },
    note: {
      en: 'Dehulling is decisive: 93–95 % dehulled versus below 10 % with the shell intact plus GA₃ (Yaşar & Açar 2019).',
      fr: 'Le décorticage est décisif : 93–95 % décortiquées contre moins de 10 % avec la coque intacte plus GA₃ (Yaşar & Açar 2019).',
    },
    sources: ['yasar2019', 'sdp-pistacia', 'wpsm'],
  },
  {
    id: 'poncirus-trifoliata', name: 'Poncirus trifoliata', author: '(L.) Raf.', family: 'Rutaceae',
    common: { fr: ['poncire trifolié', 'oranger trifolié'], en: ['trifoliate orange'], de: ['Dreiblättrige Orange'] },
    dormancy: 'nd',
    seed: {
      en: 'A seed with a thin coat inside a hairy, bitter fruit. Like citrus, it is desiccation-sensitive and not dormant.',
      fr: 'Une graine à tégument mince dans un fruit poilu et amer. Comme les agrumes, elle craint le dessèchement et n’est pas dormante.',
    },
    treatments: ['fresh'],
    protocol: {
      en: 'Sow fresh seed from a ripe fruit, rinsed and still moist, about 1–2 cm deep. Keep warm and humid. Do not dry it and do not cold-store it.',
      fr: 'Semer des graines fraîches d’un fruit mûr, rincées et encore humides, à 1–2 cm de profondeur. Garder chaud et humide. Ne pas sécher ni stocker au froid.',
    },
    sowing: {
      temp: '25–30 °C',
      depth: { en: '1–2 cm', fr: '1–2 cm' },
      light: { en: 'not required', fr: 'pas nécessaire' },
      time: { en: '2–4 weeks', fr: '2–4 semaines' },
    },
    note: {
      en: 'Cold stratification for 4–6 weeks is not needed: the seed is recalcitrant, not physiologically dormant.',
      fr: 'Une stratification froide de 4–6 semaines n’est pas nécessaire : la graine est récalcitrante, pas physiologiquement dormante.',
    },
    sources: ['cabi-poncirus', 'luro2023'],
  },
  {
    id: 'prunus-cerasifera', name: 'Prunus cerasifera', author: 'Ehrh.', family: 'Rosaceae',
    common: { fr: ['prunier myrobolan', 'prunier-cerise'], en: ['cherry plum', 'myrobalan plum'], de: ['Kirschpflaume'] },
    dormancy: 'pd',
    seed: {
      en: 'A stone with a woody but permeable endocarp; the embryo is physiologically dormant. Prunus is not truly hard-seeded.',
      fr: 'Un noyau à endocarpe ligneux mais perméable ; l’embryon est physiologiquement dormant. Les Prunus ne sont pas vraiment à tégument dur.',
    },
    treatments: ['warmcold', 'cold', 'ga'],
    protocol: {
      en: 'Give 2 weeks of warm moist stratification at about 20 °C, then 3–6 months cold at 3–5 °C; or sow the stones outdoors in autumn. The endocarp is permeable, so cracking is not required, although it can speed things up.',
      fr: 'Donner 2 semaines de stratification chaude et humide à environ 20 °C, puis 3–6 mois de froid à 3–5 °C ; ou semer les noyaux dehors en automne. L’endocarpe est perméable : le fendre n’est pas nécessaire, même si cela peut accélérer.',
    },
    sowing: {
      temp: '15–25 °C after cold',
      depth: { en: '2–3 cm', fr: '2–3 cm' },
      light: { en: 'not required', fr: 'pas nécessaire' },
      time: { en: '2–6 weeks after cold', fr: '2–6 semaines après le froid' },
    },
    note: {
      en: 'The stone is not hard-seeded in the physical sense: water gets in. The dormancy is in the embryo, so cold — not acid — is the key.',
      fr: 'Le noyau n’est pas à tégument dur au sens physique : l’eau y entre. La dormance est dans l’embryon ; c’est donc le froid, pas l’acide, qui est la clé.',
    },
    sources: ['wpsm', 'sst2011'],
  },
  {
    id: 'ribes-rubrum', name: 'Ribes rubrum', author: 'L.', family: 'Grossulariaceae',
    common: { fr: ['groseillier à grappes', 'groseille rouge'], en: ['red currant'], de: ['Rote Johannisbeere'] },
    dormancy: 'mpd',
    seed: {
      en: 'A small seed filled with copious endosperm around a minute embryo. The embryo must grow before germination can start.',
      fr: 'Une petite graine remplie d’un endosperme abondant autour d’un embryon minuscule. L’embryon doit grandir avant que la germination commence.',
    },
    treatments: ['cold', 'warmcold', 'ga', 'light'],
    protocol: {
      en: 'Stratify moist at 0–5 °C for 2–4 months; a warm phase before the cold can help. Sow on the surface and keep in the light. GA₃ can improve uniformity after the cold.',
      fr: 'Stratifier au frais et humide à 0–5 °C pendant 2–4 mois ; une phase chaude avant le froid peut aider. Semer en surface et garder à la lumière. Le GA₃ peut améliorer l’uniformité après le froid.',
    },
    sowing: {
      temp: '15–20 °C',
      depth: { en: 'surface, barely covered', fr: 'surface, à peine couverte' },
      light: { en: 'light improves germination', fr: 'la lumière améliore la germination' },
      time: { en: '2–6 weeks after cold', fr: '2–6 semaines après le froid' },
    },
    note: {
      en: 'The seed is albuminous: the embryo is minute, so germination is slow and uneven even after stratification.',
      fr: 'La graine est albuminée : l’embryon est minuscule, la germination reste donc lente et irrégulière même après stratification.',
    },
    sources: ['wpsm', 'ribes2020'],
  },
  {
    id: 'ribes-uva-crispa', name: 'Ribes uva-crispa', author: 'L.', family: 'Grossulariaceae',
    common: { fr: ['groseillier à maquereau', 'groseille verte'], en: ['gooseberry'], de: ['Stachelbeere'] },
    dormancy: 'mpd',
    seed: {
      en: 'A small albuminous seed with an underdeveloped embryo; dormancy is morphophysiological.',
      fr: 'Une petite graine albuminée à embryon sous-développé ; la dormance est morphophysiologique.',
    },
    treatments: ['warmcold', 'cold', 'ga', 'light'],
    protocol: {
      en: 'Give a warm moist phase at about 20 °C followed by 3–5 months cold at 0–5 °C; or sow outdoors in autumn. GA₃ can help after the cold. Surface-sow and keep in the light.',
      fr: 'Donner une phase chaude et humide à environ 20 °C, puis 3–5 mois de froid à 0–5 °C ; ou semer dehors en automne. Le GA₃ peut aider après le froid. Semer en surface et garder à la lumière.',
    },
    sowing: {
      temp: '15–20 °C',
      depth: { en: 'surface, barely covered', fr: 'surface, à peine couverte' },
      light: { en: 'light improves germination', fr: 'la lumière améliore la germination' },
      time: { en: '2–6 weeks after cold', fr: '2–6 semaines après le froid' },
    },
    note: {
      en: 'MPD: the embryo is underdeveloped and physiologically blocked. One cold period alone is often not enough.',
      fr: 'MPD : l’embryon est sous-développé et physiologiquement bloqué. Une seule période de froid ne suffit souvent pas.',
    },
    sources: ['ribes2020', 'wpsm'],
  },
  {
    id: 'rubus-fruticosus', name: 'Rubus fruticosus', author: 'L. (aggregate)', family: 'Rosaceae',
    common: { fr: ['ronce commune', 'mûre sauvage'], en: ['blackberry', 'bramble'], de: ['Brombeere'] },
    dormancy: 'pypd',
    seed: {
      en: 'A hard pyrene (endocarp) around the seed, inside a drupelet. The endocarp and the embryo both block germination.',
      fr: 'Un pyrène dur (endocarpe) autour de la graine, dans une drupéole. L’endocarpe et l’embryon bloquent tous deux la germination.',
    },
    treatments: ['acid', 'cold', 'mechanical', 'ga', 'light'],
    protocol: {
      en: 'Scarify with sulfuric acid (blackberry seed tolerates up to several hours; rinse thoroughly), then stratify moist at 2–5 °C for 60–120 days. Nicking the pyrene also works. Sow 3–5 mm deep and expect germination over 2–3 seasons.',
      fr: 'Scarifier à l’acide sulfurique (la graine de ronce supporte jusqu’à plusieurs heures ; rincer abondamment), puis stratifier au frais et humide à 2–5 °C pendant 60–120 jours. Entailler le pyrène marche aussi. Semer à 3–5 mm et attendre la germination sur 2–3 saisons.',
    },
    sowing: {
      temp: '20–25 °C',
      depth: { en: '3–5 mm', fr: '3–5 mm' },
      light: { en: 'light improves germination', fr: 'la lumière améliore la germination' },
      time: { en: 'slow: 1–3 months after cold, often more', fr: 'lent : 1–3 mois après le froid, souvent plus' },
    },
    note: {
      en: '“No scarification and no cold” is wrong: untreated seed may stay dormant for years, and a cohort germinates over 2–3 seasons.',
      fr: '« Ni scarification ni froid » est faux : les graines non traitées peuvent rester dormantes des années, et une cohorte germe sur 2–3 saisons.',
    },
    sources: ['wpsm'],
  },
  {
    id: 'rubus-idaeus', name: 'Rubus idaeus', author: 'L.', family: 'Rosaceae',
    common: { fr: ['framboisier', 'framboise'], en: ['raspberry', 'red raspberry'], de: ['Himbeere'] },
    dormancy: 'pd',
    seed: {
      en: 'A pyrene with a thinner endocarp than the blackberry; the embryo is physiologically dormant and the endocarp also resists.',
      fr: 'Un pyrène à endocarpe plus mince que celui de la ronce ; l’embryon est physiologiquement dormant et l’endocarpe résiste aussi.',
    },
    treatments: ['acid', 'cold', 'ga', 'light'],
    protocol: {
      en: 'Scarify with sulfuric acid for 15–20 minutes (no more), rinse, then stratify moist at 2–5 °C for 60–120 days. Surface-sow 3–5 mm deep; light helps.',
      fr: 'Scarifier à l’acide sulfurique pendant 15–20 minutes (pas plus), rincer, puis stratifier au frais et humide à 2–5 °C pendant 60–120 jours. Semer en surface à 3–5 mm ; la lumière aide.',
    },
    sowing: {
      temp: '20–25 °C',
      depth: { en: '3–5 mm', fr: '3–5 mm' },
      light: { en: 'light helps', fr: 'la lumière aide' },
      time: { en: '2–6 weeks after cold', fr: '2–6 semaines après le froid' },
    },
    note: {
      en: 'Stratification is not optional for most lots: acid alone gives low and erratic germination. Authors disagree on the label — Baskin and Baskin’s protocol calls raspberry seed physiologically dormant, while others describe a double (physical + physiological) dormancy. The practical treatment is the same: open the cover, then give cold.',
      fr: 'La stratification n’est pas facultative pour la plupart des lots : l’acide seul donne une germination faible et irrégulière. Les auteurs ne sont pas d’accord sur l’étiquette — le protocole de Baskin et Baskin classe la graine de framboisier comme physiologiquement dormante, d’autres décrivent une double dormance (physique + physiologique). Le traitement pratique est le même : ouvrir l’enveloppe, puis donner du froid.',
    },
    sources: ['wpsm', 'contreras2016'],
  },
  {
    id: 'schisandra-chinensis', name: 'Schisandra chinensis', author: '(Turcz.) Baill.', family: 'Schisandraceae',
    common: { fr: ['baie des cinq saveurs', 'schisandra'], en: ['five-flavour berry', 'schisandra'], de: ['Chinesische Beere', 'Schisandra'] },
    dormancy: 'mpd',
    seed: {
      en: 'A seed with a lignified coat; the embryo is small and must grow, and a physiological block is added. About 10 % of seeds may lack an embryo.',
      fr: 'Une graine à tégument lignifié ; l’embryon est petit et doit grandir, avec un blocage physiologique supplémentaire. Environ 10 % des graines peuvent être sans embryon.',
    },
    treatments: ['warmcold', 'cold', 'ga', 'acid'],
    protocol: {
      en: 'Give a warm moist phase at 15–20 °C for about 30 days, then cold at 3–5 °C for 30–90 days; variable temperatures work well. GA₃ is most effective after the cold. Acid scarification for about 20 minutes can help some lots.',
      fr: 'Donner une phase chaude et humide à 15–20 °C pendant environ 30 jours, puis du froid à 3–5 °C pendant 30–90 jours ; les températures variables donnent de bons résultats. Le GA₃ est plus efficace après le froid. Une scarification acide d’environ 20 minutes peut aider certains lots.',
    },
    sowing: {
      temp: '20–25 °C after cold',
      depth: { en: 'about 1 cm', fr: 'environ 1 cm' },
      light: { en: 'not essential', fr: 'pas indispensable' },
      time: { en: '3–8 weeks after cold', fr: '3–8 semaines après le froid' },
    },
    note: {
      en: 'Cold alone for 8–12 weeks is not enough: the embryo needs the warm phase first, and GA₃ works best after the cold.',
      fr: 'Le froid seul pendant 8–12 semaines ne suffit pas : l’embryon a besoin de la phase chaude d’abord, et le GA₃ agit mieux après le froid.',
    },
    sources: ['zhang1999', 'skrypchenko2020'],
  },
  {
    id: 'selenicereus-undatus', name: 'Selenicereus undatus', author: '(Haw.) D.R.Hunt', family: 'Cactaceae',
    common: { fr: ['pitaya', 'fruit du dragon'], en: ['dragon fruit', 'pitaya'], de: ['Drachenfrucht'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny black seed in a juicy, white-fleshed berry. Ruths and Lone obtain high germination without GA₃ or scarification; the authors do not assign a Baskin dormancy class. ND is used here for the absence of a dormancy-breaking treatment, not as a class measured by those papers.',
      fr: 'Une minuscule graine noire dans une baie juteuse à chair blanche. Ruths et Lone obtiennent une germination élevée sans GA₃ ni scarification ; les auteurs n’attribuent pas de classe de dormance de Baskin. ND indique ici l’absence de traitement de levée, pas une classe mesurée dans ces articles.',
    },
    treatments: ['mechanical', 'light', 'ga'],
    protocol: {
      en: 'Keep the experimental routes separate. Ruths: sieve under running water and dry in shade for 48 h. Lone: ferment pulp for 48 h in water + 2.5% sugar, rinse and dry in shade for 48 h, then store the lot for 20 days at 6–9 °C and 75% RH; that storage was not a compared treatment. Sow on moist paper with a 12 h photoperiod. Ruths counts normal seedlings on day 11; Lone counts daily for 30 days. A 100 ppm GA₃ soak before sowing remains a separate option from Anagha et al., with duration unspecified.',
      fr: 'Garder les voies expérimentales séparées. Ruths : tamis sous eau courante puis séchage à l’ombre 48 h. Lone : fermentation de la pulpe 48 h dans eau + sucre à 2,5 %, rinçage et séchage à l’ombre 48 h, puis stockage du lot 20 jours à 6–9 °C et 75 % HR ; ce stockage n’est pas un traitement comparé. Semer sur papier humidifié sous photopériode de 12 h. Ruths compte les plantules normales au 11e jour ; Lone compte quotidiennement pendant 30 jours. Un trempage à 100 ppm de GA₃ avant semis reste une option distincte d’Anagha et al., sans durée précisée.',
    },
    sowing: {
      temp: 'Ruths: 25 °C or 20–30 °C alternating; Lone: 25 or 30 °C constant, or 20–30 °C alternating; 25–30 °C in the other records',
      depth: { en: 'Surface in the cultivation guides; on moist paper, with no burial depth indicated, in Ruths and Lone', fr: 'Surface dans les guides de culture ; sur papier humidifié, sans profondeur d’enfouissement indiquée, chez Ruths et Lone' },
      light: { en: '12 h photoperiod in the thermal trials; after about one year at 10 ± 2 °C, Ruths measures 75% with light versus 46% without at 25 °C on day 11', fr: 'Photopériode de 12 h dans les essais thermiques ; après environ un an à 10 ± 2 °C, Ruths mesure 75 % avec lumière contre 46 % sans à 25 °C au 11e jour' },
      time: { en: '1–3 weeks in the cultivation guides and 2–4 at one vendor; within 3 weeks (University of Guam); day-11 count (Ruths) or 30-day follow-up (Lone)', fr: '1–3 semaines dans les guides de culture et 2–4 chez un semencier ; en au plus 3 semaines (Université de Guam) ; comptage au 11e jour (Ruths) ou suivi de 30 jours (Lone)' },
    },
    note: {
      en: 'Do not average the lots. Ruths, H. undatus: 83/92/94/91/61% at 15/20/25/30/35 °C, 88% at 15–25 °C and 89% at 20–30 °C; T50 is 3.04 days at 25 °C and 2.60 days at 20–30 °C. Lone, PB: 95/97/98/92/50% at 15/20/25/30/35 °C, 97% at 15–25 °C, 93% at 20–30 °C and 30% at 25–35 °C. The light result follows approximately one year of storage and is not a general fresh-seed comparison. No scarification trial is reported in Ruths or Lone.',
      fr: 'Ne pas moyenner les lots. Ruths, H. undatus : 83/92/94/91/61 % à 15/20/25/30/35 °C, 88 % à 15–25 °C et 89 % à 20–30 °C ; T50 de 3,04 jours à 25 °C et 2,60 jours à 20–30 °C. Lone, PB : 95/97/98/92/50 % à 15/20/25/30/35 °C, 97 % à 15–25 °C, 93 % à 20–30 °C et 30 % à 25–35 °C. Le résultat de lumière suit environ un an de stockage et n’est pas une comparaison générale sur graine fraîche. Aucun essai de scarification n’est rapporté chez Ruths ou Lone.',
    },
    sources: ['biotecnia2025', 'ijas2024', 'hylocereus2007', 'ruths2019', 'lone2014', 'uog-dragon-fruit', 'vendor-085', 'vendor-117'],
  },
  {
    id: 'selenicereus-costaricensis', name: 'Selenicereus costaricensis', author: '(F.A.C.Weber) S.Arias & N.Korotkova', family: 'Cactaceae',
    common: { fr: ['pitaya rouge', 'fruit du dragon rouge', 'fruit du dragon rose'], en: ['red-fleshed dragon fruit', 'pink dragon fruit', 'Costa Rican pitaya'], de: ['Rote Drachenfrucht'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny black seed in a red- to magenta-fleshed berry. The direct sowing guide used here is Quinta’s species page. Lone’s PH1 and PH2 lots are hybrids between H. undatus and H. costaricensis, not pure S. costaricensis lots; their percentages are not assigned to this species. ND remains an operational label pending a direct dormancy study.',
      fr: 'Une minuscule graine noire dans une baie à chair rouge ou magenta. Le guide de semis direct utilisé ici est la page de Quinta pour cette espèce. Les lots PH1 et PH2 de Lone sont des hybrides entre H. undatus et H. costaricensis, pas des lots purs de S. costaricensis ; leurs pourcentages ne lui sont pas attribués. ND reste une étiquette opérationnelle en attendant une étude directe de la dormance.',
    },
    treatments: ['mechanical', 'soak', 'light', 'ga'],
    protocol: {
      en: 'Quinta gives a species-specific guide: soak for 24 h in room-temperature water, sow lightly covered in a draining cactus mix with perlite or sand, keep humid but not waterlogged, at 20–30 °C with 21 °C listed as ideal; germination in 10–42 days and light listed as indifferent. Washing off pulp and the 100 ppm GA₃ soak are transfers from S. undatus, not measurements on a pure S. costaricensis lot. GA₃ is therefore hypothetical here.',
      fr: 'Quinta donne un guide propre à l’espèce : trempage 24 h dans l’eau à température ambiante, semis légèrement couvert dans un mélange de cactus avec perlite ou sable drainant, humidité élevée sans détremper, à 20–30 °C avec 21 °C indiqué comme idéal ; germination en 10–42 jours et lumière dite indifférente. Le retrait de la pulpe et le trempage à 100 ppm de GA₃ sont des transferts depuis S. undatus, pas des mesures sur lot pur de S. costaricensis. Le GA₃ est donc hypothétique ici.',
    },
    sowing: {
      temp: '20–30 °C with 21 °C ideal (Quinta); 25–30 °C in the transfer from S. undatus',
      depth: { en: 'Lightly covered, with the seed pressed into the substrate (Quinta); surface sowing in the transfer from S. undatus', fr: 'Légèrement couverte, avec la graine pressée dans le substrat (Quinta) ; semis en surface dans le transfert depuis S. undatus' },
      light: { en: 'Listed as indifferent; warm location with indirect sunlight (Quinta)', fr: 'Dite indifférente ; emplacement chaud à lumière indirecte (Quinta)' },
      time: { en: '10–42 days (Quinta); 1–3 weeks in the transfer from S. undatus', fr: '10–42 jours (Quinta) ; 1–3 semaines dans le transfert depuis S. undatus' },
    },
    note: {
      en: 'Do not use the Lone PH1/PH2 hybrid results as pure-species evidence. Flesh colour is not a sufficient identification criterion. The transfer from S. undatus also gives surface sowing, 25–30 °C and 1–3 weeks; these remain transfer values, not direct measurements. No direct GA₃ or scarification trial on a pure S. costaricensis lot was found in the consulted sources.',
      fr: 'Ne pas utiliser les résultats des hybrides PH1/PH2 de Lone comme preuve pour l’espèce pure. La couleur de la chair ne suffit pas à identifier l’espèce. Le protocole transferré de S. undatus indique aussi un semis en surface, 25–30 °C et 1–3 semaines ; ces valeurs restent des transferts, pas des mesures directes. Aucun essai direct de GA₃ ou de scarification sur lot pur de S. costaricensis n’a été trouvé dans les sources consultées.',
    },
    sources: ['biotecnia2025', 'ijas2024', 'lone2014', 'gbif-costaricensis', 'vendor-006'],
  },
  {
    id: 'selenicereus-megalanthus', name: 'Selenicereus megalanthus', author: '(K.Schum. ex Vaupel) Moran', family: 'Cactaceae',
    common: { fr: ['pitaya jaune', 'fruit du dragon jaune'], en: ['yellow pitahaya', 'yellow dragon fruit'], de: ['Gelbe Pitahaya'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny black seed in a yellow, white-fleshed berry. In the Lone lot, seed germinates without GA₃ or scarification; the authors do not assign a Baskin dormancy class. ND is used only for the absence of a dormancy-breaking treatment, not as a measured class.',
      fr: 'Une minuscule graine noire dans une baie jaune à chair blanche. Dans le lot de Lone, les graines germent sans GA₃ ni scarification ; les auteurs n’attribuent pas de classe de dormance de Baskin. ND indique seulement l’absence de traitement de levée, pas une classe mesurée.',
    },
    treatments: ['mechanical', 'soak', 'light', 'ga'],
    protocol: {
      en: 'Lone: ferment pulp for 48 h in water + 2.5% sugar, rinse, dry in shade for 48 h; the lot is then stored for 20 days at 6–9 °C and 75% RH, a preparation step whose effect was not compared. Sow on paper moistened with 2.5 times its dry mass in water, with a 12 h photoperiod. At 25 °C this lot reaches 88%, its maximum, with a mean germination time of 5.28 days and daily counts for 30 days. Onszaden separately gives 20–25 °C, 1–2 seed thicknesses deep and no pretreatment; Whimsy and Wonder gives 21–29 °C and several weeks to months.',
      fr: 'Lone : fermentation de la pulpe 48 h dans eau + sucre à 2,5 %, rinçage, séchage à l’ombre 48 h ; le lot est ensuite stocké 20 jours à 6–9 °C et 75 % HR, préparation dont l’effet n’est pas comparé. Semer sur papier humidifié avec 2,5 fois sa masse sèche en eau, sous photopériode de 12 h. À 25 °C, ce lot atteint 88 %, son maximum, avec un temps moyen de germination de 5,28 jours et des comptages quotidiens pendant 30 jours. Onszaden indique séparément 20–25 °C, 1–2 épaisseurs de graine et aucun prétraitement ; Whimsy and Wonder indique 21–29 °C et plusieurs semaines à plusieurs mois.',
    },
    sowing: {
      temp: '25 °C (Lone); 20–25 °C (Onszaden) or 21–29 °C (Whimsy and Wonder)',
      depth: { en: 'Not indicated on paper in the trials; 1–2 seed thicknesses in compost (Onszaden)', fr: 'Non indiquée sur papier dans les essais ; 1–2 épaisseurs de graine dans le terreau (Onszaden)' },
      light: { en: '12 h photoperiod (Lone); bright, out of direct sun after germination (Onszaden)', fr: 'Photopériode de 12 h (Lone) ; lumière vive hors soleil direct après la germination (Onszaden)' },
      time: { en: 'Daily counts for 30 days and mean 5.28 days at 25 °C (Lone); several weeks to months (Whimsy and Wonder)', fr: 'Comptages quotidiens pendant 30 jours et temps moyen de 5,28 jours à 25 °C (Lone) ; plusieurs semaines à plusieurs mois (Whimsy and Wonder)' },
    },
    note: {
      en: 'Lone: 75/69/88/70/30% at 15/20/25/30/35 °C, 63% at 15–25 °C, 70% at 20–30 °C and 22% at 25–35 °C. Rahman et al. separately report 90% germination of mature seed in vitro, MS basal medium for growth and 2 mg/L BAP for organogenesis; germination conditions are not specified in the abstract. Sorace’s 25% sucrose treatment for 5 days is unresolved: Table 1 gives 71% with sucrose versus 79% without at 21 days and IVG 1.36 versus 2.10, while the text and figure caption reverse the groups. No GA₃ or scarification trial was found; do not transfer the 100 ppm GA₃ dose from S. undatus.',
      fr: 'Lone : 75/69/88/70/30 % à 15/20/25/30/35 °C, 63 % à 15–25 °C, 70 % à 20–30 °C et 22 % à 25–35 °C. Rahman et al. rapportent séparément 90 % de germination de graines matures in vitro, un milieu MS de base pour la croissance et 2 mg/L de BAP pour l’organogenèse ; les conditions de germination ne sont pas précisées dans le résumé. Le traitement de Sorace avec saccharose à 25 % pendant 5 jours reste non tranché : le tableau 1 donne 71 % avec saccharose contre 79 % sans à 21 jours et un IVG de 1,36 contre 2,10, tandis que le texte et la légende de la figure inversent les groupes. Aucun essai GA₃ ou scarification trouvé ; ne pas transposer les 100 ppm de GA₃ de S. undatus.',
    },
    sources: ['lone2014', 'rahman2015', 'sorace2016', 'gbif-megalanthus', 'uog-dragon-fruit', 'vendor-120', 'vendor-121'],
  },
  {
    id: 'selenicereus-monacanthus', name: 'Selenicereus monacanthus', author: '(Lem.) D.R.Hunt', family: 'Cactaceae',
    common: { fr: ['pitaya rouge', 'pitaya à chair rouge'], en: ['red-fleshed dragon fruit', 'red pitaya'], de: ['Rote Drachenfrucht'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny black seed in a red-fleshed berry; Hylocereus polyrhizus is a synonym. Ruths measures 8.53% seed moisture and describes the lot as orthodox. High germination occurs without GA₃ or scarification, but the authors do not assign a Baskin dormancy class; ND is an operational label, not their classification.',
      fr: 'Une minuscule graine noire dans une baie à chair rouge ; Hylocereus polyrhizus est un synonyme. Ruths mesure 8,53 % d’humidité des graines et décrit le lot comme orthodoxe. La germination est élevée sans GA₃ ni scarification, mais les auteurs n’attribuent pas de classe de dormance de Baskin ; ND est une étiquette opérationnelle, pas leur classification.',
    },
    treatments: ['mechanical', 'light', 'ga'],
    protocol: {
      en: 'Ruths: sieve under running water, dry in shade for 48 h, then sow on Gerbox paper moistened with 2.5 times its dry mass in water, four replicates of 50 seeds and a 12 h photoperiod; count normal seedlings on day 11. Lone uses a different lot: ferment pulp for 48 h in water + 2.5% sugar, rinse, dry for 48 h and store for 20 days at 6–9 °C and 75% RH before daily counts for 30 days. Do not average their results. No GA₃ or scarification treatment is documented for this species in these trials.',
      fr: 'Ruths : tamis sous eau courante, séchage à l’ombre 48 h, puis semis sur papier Gerbox humidifié avec 2,5 fois sa masse sèche en eau, quatre répétitions de 50 graines et photopériode de 12 h ; comptage des plantules normales au 11e jour. Lone utilise un autre lot : fermentation de la pulpe 48 h dans eau + sucre à 2,5 %, rinçage, séchage 48 h et stockage 20 jours à 6–9 °C et 75 % HR avant comptages quotidiens pendant 30 jours. Ne pas moyenner leurs résultats. Aucun traitement GA₃ ou scarification n’est documenté pour cette espèce dans ces essais.',
    },
    sowing: {
      temp: 'Ruths: 25 °C or 20–30 °C alternating; Lone: 20, 25 and 30 °C constant favourable, with a numerical maximum of 91% at 20 and 25 °C',
      depth: { en: 'Not indicated: seed is placed on moist paper in both trials', fr: 'Non indiquée : les graines sont déposées sur papier humidifié dans les deux essais' },
      light: { en: '12 h photoperiod; after about one year at 10 ± 2 °C, 69% with light versus 7% without at 25 °C on day 11 (Ruths)', fr: 'Photopériode de 12 h ; après environ un an à 10 ± 2 °C, 69 % avec lumière contre 7 % sans à 25 °C au 11e jour (Ruths)' },
      time: { en: 'Day-11 count (Ruths) and 30-day follow-up (Lone); T50 2.44 days at 25 °C and 2.56 days at 20–30 °C (Ruths)', fr: 'Comptage au 11e jour (Ruths) et suivi de 30 jours (Lone) ; T50 de 2,44 jours à 25 °C et 2,56 jours à 20–30 °C (Ruths)' },
    },
    note: {
      en: 'Keep the lots separate. Ruths, H. polyrhizus: 67/88/97/97/67% at 15/20/25/30/35 °C, 81% at 15–25 °C and 94% at 20–30 °C. Lone, PV: 86/91/91/86/40% at 15/20/25/30/35 °C, 85% at 15–25 °C, 80% at 20–30 °C and 82% at 25–35 °C; its maximum is 91% at 20 and 25 °C. Burial depth in compost and the precise alternation rhythm are not reported. No GA₃ or scarification dose is validated for S. monacanthus in the consulted sources.',
      fr: 'Garder les lots séparés. Ruths, H. polyrhizus : 67/88/97/97/67 % à 15/20/25/30/35 °C, 81 % à 15–25 °C et 94 % à 20–30 °C. Lone, PV : 86/91/91/86/40 % à 15/20/25/30/35 °C, 85 % à 15–25 °C, 80 % à 20–30 °C et 82 % à 25–35 °C ; son maximum est 91 % à 20 et 25 °C. La profondeur d’enfouissement en terreau et le rythme précis des alternances ne sont pas rapportés. Aucune dose de GA₃ ou de scarification n’est validée pour S. monacanthus dans les sources consultées.',
    },
    sources: ['ruths2019', 'lone2014', 'gbif-monacanthus', 'uog-dragon-fruit'],
  },
  {
    id: 'actinidia-chinensis', name: 'Actinidia chinensis', author: 'Planch.', family: 'Actinidiaceae',
    common: { fr: ['kiwi jaune', 'kiwi doré'], en: ['gold kiwifruit', 'yellow-fleshed kiwifruit'], de: ['Gelbe Kiwi'] },
    dormancy: 'pd',
    seed: {
      en: 'A very small dark seed in a fleshy, yellow-fleshed berry. The embryo is mature; dormancy is physiological and is lifted by cold, exactly as in the green kiwi.',
      fr: 'Une très petite graine sombre dans une baie charnue à chair jaune. L’embryon est mûr ; la dormance est physiologique et se lève au froid, exactement comme chez le kiwi vert.',
    },
    treatments: ['cold', 'ga'],
    protocol: {
      en: 'Stratify moist for 3–5 weeks at 2–5 °C, then sow on the surface of moist compost at alternating 20/30 °C. A one-day GA₃ soak can partly replace the cold.',
      fr: 'Stratifier au frais et humide pendant 3 à 5 semaines à 2–5 °C, puis semer en surface sur un terreau humide à températures alternées 20/30 °C. Un trempage de GA₃ d’un jour peut partiellement remplacer le froid.',
    },
    sowing: {
      temp: '20/30 °C alternating',
      depth: { en: 'surface, barely covered', fr: 'surface, à peine couverte' },
      light: { en: 'not required; far-red (shade) inhibits', fr: 'pas nécessaire ; le rouge lointain (ombre) inhibe' },
      time: { en: 'several weeks after the cold period', fr: 'plusieurs semaines après la période de froid' },
    },
    note: {
      en: 'The yellow kiwi follows the same protocol as the green kiwi (A. deliciosa): moist cold, then alternating temperatures, surface-sown.',
      fr: 'Le kiwi jaune suit le même protocole que le kiwi vert (A. deliciosa) : froid humide, puis températures alternées, semis en surface.',
    },
    sources: ['windauer2016', 'maghdouri2021'],
  },
  {
    id: 'corymbia-citriodora', name: 'Corymbia citriodora', author: '(Hook.) K.D.Hill & L.A.S.Johnson', family: 'Myrtaceae',
    common: { fr: ['eucalyptus citronné', 'gommier citron'], en: ['lemon-scented gum'], de: ['Zitronen-Eukalyptus'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny seed with a thin coat and no endosperm, shed from an urn-shaped woody capsule; formerly Eucalyptus citriodora.',
      fr: 'Une graine minuscule à tégument mince et sans endosperme, libérée d’une capsule ligneuse en forme d’urne ; anciennement Eucalyptus citriodora.',
    },
    treatments: ['fresh', 'light'],
    protocol: {
      en: 'Sow fine seed on the surface of a moist, free-draining mix; press it in and cover only very lightly, if at all. Keep humid and warm; light helps. No scarification or hot-water treatment is needed.',
      fr: 'Semer la graine fine en surface sur un substrat humide et drainant ; la presser et ne la couvrir que très légèrement, voire pas du tout. Garder humide et chaud ; la lumière aide. Ni scarification ni eau chaude ne sont nécessaires.',
    },
    sowing: {
      temp: '18–25 °C',
      depth: { en: 'surface, barely covered', fr: 'surface, à peine couverte' },
      light: { en: 'light beneficial', fr: 'lumière bénéfique' },
      time: { en: '10–28 days, often uneven', fr: '10–28 jours, souvent irrégulier' },
    },
    note: {
      en: 'Some merchants suggest a 24-hour soak or cold stratification, but the Australian seed sources treat the seed as non-dormant with no pretreatment. Germination is often slow and uneven.',
      fr: 'Certains semenciers conseillent un trempage de 24 h ou une stratification froide, mais les sources australiennes traitent la graine comme non dormante, sans prétraitement. La germination est souvent lente et irrégulière.',
    },
    sources: ['wpsm', 'euclid'],
  },
  {
    id: 'eucalyptus-grandis', name: 'Eucalyptus grandis', author: 'W.Hill ex Maiden', family: 'Myrtaceae',
    common: { fr: ['eucalyptus grand', 'gommier rose'], en: ['flooded gum', 'rose gum'], de: ['Eukalyptus'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny seed (about 600 000 per kilogram) with a thin coat and no endosperm. Fresh seed is non-dormant.',
      fr: 'Une graine minuscule (environ 600 000 par kilogramme) à tégument mince et sans endosperme. Les graines fraîches ne sont pas dormantes.',
    },
    treatments: ['fresh', 'light'],
    protocol: {
      en: 'Sow fresh seed on the surface of a fine, sterile mix and cover with no more than about 3 mm of fine sand or vermiculite to stop it drying out. Keep warm and moist; germination begins in 7–10 days.',
      fr: 'Semer des graines fraîches en surface sur un substrat fin et stérile et ne couvrir que d’environ 3 mm de sable fin ou de vermiculite pour éviter le dessèchement. Garder chaud et humide ; la germination commence en 7 à 10 jours.',
    },
    sowing: {
      temp: '18–25 °C',
      depth: { en: 'surface, covered no more than 3 mm', fr: 'surface, couverte d’au plus 3 mm' },
      light: { en: 'not strictly required', fr: 'pas strictement nécessaire' },
      time: { en: '7–10 days, complete in 3–4 weeks', fr: '7–10 jours, complète en 3–4 semaines' },
    },
    note: {
      en: 'Non-dormant: no stratification and no scarification. The USDA germination test runs at 25 °C without light, so light is a nursery convenience, not a requirement, for this species.',
      fr: 'Non dormante : ni stratification ni scarification. Le test de germination de l’USDA se fait à 25 °C sans lumière : la lumière est ici une commodité de pépinière, pas une exigence.',
    },
    sources: ['wpsm', 'santos2021'],
  },
  {
    id: 'eucalyptus-tereticornis', name: 'Eucalyptus tereticornis', author: 'Sm.', family: 'Myrtaceae',
    common: { fr: ['gommier rouge', 'eucalyptus des forêts'], en: ['forest red gum'], de: ['Eukalyptus'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny seed with a thin coat, shed from a woody capsule. Fresh seed germinates readily and is not dormant.',
      fr: 'Une graine minuscule à tégument mince, libérée d’une capsule ligneuse. Les graines fraîches germent facilement et ne sont pas dormantes.',
    },
    treatments: ['fresh', 'light'],
    protocol: {
      en: 'Sow fresh seed on the surface of a fine, sterile mix, press it in and keep warm and moist; light helps. No pretreatment is needed.',
      fr: 'Semer des graines fraîches en surface sur un substrat fin et stérile, les presser et garder chaud et humide ; la lumière aide. Aucun prétraitement n’est nécessaire.',
    },
    sowing: {
      temp: '18–24 °C',
      depth: { en: 'surface', fr: 'surface' },
      light: { en: 'light beneficial', fr: 'lumière bénéfique' },
      time: { en: '1–3 weeks', fr: '1–3 semaines' },
    },
    note: {
      en: 'Non-dormant. The seed stores 1–2 years at ambient temperature and for years at 1–4 °C, so seed age matters more than any treatment.',
      fr: 'Non dormante. La graine se conserve 1 à 2 ans à température ambiante et des années à 1–4 °C : l’âge de la graine compte plus qu’un quelconque traitement.',
    },
    sources: ['prota-euc', 'santos2021'],
  },
  {
    id: 'eucalyptus-viminalis-subsp-cygnetensis', name: 'Eucalyptus viminalis subsp. cygnetensis', author: 'Boomsma', family: 'Myrtaceae',
    common: { fr: ['gommier de manne à écorce rugueuse'], en: ['rough-barked manna gum'], de: ['Eukalyptus'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny seed with a thin coat, shed from a cup-shaped woody capsule; a rough-barked subspecies of the manna gum.',
      fr: 'Une graine minuscule à tégument mince, libérée d’une capsule ligneuse en coupe ; une sous-espèce à écorce rugueuse du gommier de manne.',
    },
    treatments: ['fresh', 'light'],
    protocol: {
      en: 'Sow fresh seed on the surface of a fine, sterile mix, press it in and keep warm and moist; light helps. No pretreatment.',
      fr: 'Semer des graines fraîches en surface sur un substrat fin et stérile, les presser et garder chaud et humide ; la lumière aide. Pas de prétraitement.',
    },
    sowing: {
      temp: '18–25 °C',
      depth: { en: 'surface', fr: 'surface' },
      light: { en: 'light beneficial', fr: 'lumière bénéfique' },
      time: { en: '1–3 weeks', fr: '1–3 semaines' },
    },
    note: {
      en: 'Like the manna gum (E. viminalis), the seed is non-dormant: tiny, surface-sown, with light as a help rather than a strict requirement.',
      fr: 'Comme chez le gommier de manne (E. viminalis), la graine est non dormante : minuscule, semée en surface, la lumière étant une aide plutôt qu’une exigence stricte.',
    },
    sources: ['wpsm', 'euclid'],
  },
  {
    id: 'eucalyptus-gamophylla', name: 'Eucalyptus gamophylla', author: 'F.Muell.', family: 'Myrtaceae',
    common: { fr: ['eucalyptus'], en: ['twin-leaf mallee', 'blue mallee'], de: ['Eukalyptus'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny seed with a thin coat, from a desert mallee of central Australia. Fresh seed is non-dormant.',
      fr: 'Une graine minuscule à tégument mince, d’un mallee des déserts du centre de l’Australie. Les graines fraîches ne sont pas dormantes.',
    },
    treatments: ['fresh', 'light'],
    protocol: {
      en: 'Sow fresh seed on the surface of a fine, sterile mix, press it in and keep warm and moist; light helps. No smoke or fire treatment is required for this desert mallee.',
      fr: 'Semer des graines fraîches en surface sur un substrat fin et stérile, les presser et garder chaud et humide ; la lumière aide. Ni fumée ni traitement par le feu ne sont requis pour ce mallee désertique.',
    },
    sowing: {
      temp: '18–25 °C',
      depth: { en: 'surface', fr: 'surface' },
      light: { en: 'light beneficial', fr: 'lumière bénéfique' },
      time: { en: '1–3 weeks', fr: '1–3 semaines' },
    },
    note: {
      en: 'Non-dormant like most eucalypts: the fire and smoke cues of fire-adapted mallees are not a general requirement, and this species needs none.',
      fr: 'Non dormante comme la plupart des eucalyptus : les signaux du feu et de la fumée des mallees adaptés au feu ne sont pas une exigence générale, et cette espèce n’en demande aucun.',
    },
    sources: ['euclid'],
  },
  {
    id: 'eucalyptus-alpina', name: 'Eucalyptus × alpina', author: 'Lindl.', family: 'Myrtaceae',
    common: { fr: ['eucalyptus des Grampians'], en: ['Grampians gum'], de: ['Eukalyptus'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny eucalypt seed with a thin coat. Eucalyptus × alpina is a named hybrid of uncertain parentage from the Grampians (Victoria); its seed follows the general eucalypt pattern.',
      fr: 'Une minuscule graine d’eucalyptus à tégument mince. Eucalyptus × alpina est un hybride nommé de parenté incertaine, des Grampians (Victoria) ; sa graine suit le schéma général des eucalyptus.',
    },
    treatments: ['fresh', 'light'],
    protocol: {
      en: 'Sow fresh seed on the surface of a fine, sterile mix, press it in and keep warm and moist; light helps. No pretreatment, as for the parent species.',
      fr: 'Semer des graines fraîches en surface sur un substrat fin et stérile, les presser et garder chaud et humide ; la lumière aide. Pas de prétraitement, comme pour les espèces parentes.',
    },
    sowing: {
      temp: '18–25 °C',
      depth: { en: 'surface', fr: 'surface' },
      light: { en: 'light beneficial', fr: 'lumière bénéfique' },
      time: { en: '1–3 weeks', fr: '1–3 semaines' },
    },
    note: {
      en: 'A named hybrid (APC), not a wild species; its germination is taken here as the general non-dormant eucalypt treatment, since the exact parentage is unresolved.',
      fr: 'Un hybride nommé (APC), pas une espèce sauvage ; sa germination est traitée ici selon le cas général non dormant des eucalyptus, la parenté exacte n’étant pas résolue.',
    },
    sources: ['euclid'],
  },
  {
    id: 'valeriana-officinalis', name: 'Valeriana officinalis', author: 'L.', family: 'Caprifoliaceae',
    common: { fr: ['valériane officinale', 'valériane'], en: ['common valerian', 'garden heliotrope'], de: ['Echter Baldrian', 'Baldrian'] },
    dormancy: 'pd',
    seed: {
      en: 'A small, light achene (cypsela) with a feathery pappus. The seed is a light germinator and germinates poorly without pre-chilling.',
      fr: 'Un petit akène léger (cypsèle) à pappus plumeux. La graine est une germinatrice à la lumière et germe mal sans pré-refroidissement.',
    },
    treatments: ['cold', 'light', 'ga', 'soak'],
    protocol: {
      en: 'Surface-sow in the light; a cold pre-treatment helps. Bhat & Sharma (2015): 72 h of pre-chilling in the light gave 60 % germination against 40 % in darkness, while unchilled seed reached only 10–15 %. A 200 ppm GA₃ soak is a partial substitute.',
      fr: 'Semer en surface à la lumière ; un pré-traitement au froid aide. Bhat & Sharma (2015) : 72 h de pré-refroidissement à la lumière ont donné 60 % de germination contre 40 % à l’obscurité, alors que les graines non refroidies n’ont atteint que 10–15 %. Un trempage de GA₃ à 200 ppm est un substitut partiel.',
    },
    sowing: {
      temp: '20–25 °C',
      depth: { en: 'surface', fr: 'surface' },
      light: { en: 'light required for best germination', fr: 'lumière nécessaire pour une bonne germination' },
      time: { en: '2–4 weeks, uneven', fr: '2–4 semaines, irrégulier' },
    },
    note: {
      en: 'Germination is often slow and erratic. Light is the strongest cue, and a short cold spell (or GA₃) improves the rate and the speed.',
      fr: 'La germination est souvent lente et capricieuse. La lumière est le signal le plus fort, et un court passage au froid (ou le GA₃) améliore le taux et la rapidité.',
    },
    sources: ['bhat2015'],
  },
  {
    id: 'paulownia-elongata', name: 'Paulownia elongata', author: 'S.Y.Hu', family: 'Paulowniaceae',
    common: { fr: ['paulownia'], en: ['paulownia', 'empress tree'], de: ['Paulownie'] },
    dormancy: 'pd',
    seed: {
      en: 'A tiny winged seed in a woody, two-valved capsule. Germination is light-induced, and fresh seed shows non-deep physiological dormancy.',
      fr: 'Une minuscule graine ailée dans une capsule ligneuse à deux valves. La germination est déclenchée par la lumière, et les graines fraîches présentent une dormance physiologique non profonde.',
    },
    treatments: ['light', 'cold', 'ga'],
    protocol: {
      en: 'Sow on the surface and press in without covering: light is required. Keep at 18–25 °C (optimum 25 °C) and humid. Liu et al. (2017): non-deep dormancy broken by about 30 days of cold stratification at 4 °C, by about 165 days of dry storage, or by GA₃.',
      fr: 'Semer en surface et presser sans couvrir : la lumière est indispensable. Garder à 18–25 °C (optimum 25 °C) et humide. Liu et al. (2017) : dormance non profonde levée par environ 30 jours de stratification froide à 4 °C, par environ 165 jours de stockage sec, ou par le GA₃.',
    },
    sowing: {
      temp: '18–25 °C (optimum 25 °C)',
      depth: { en: 'surface, do not cover', fr: 'surface, ne pas couvrir' },
      light: { en: 'light required', fr: 'lumière indispensable' },
      time: { en: '2–4 weeks', fr: '2–4 semaines' },
    },
    note: {
      en: 'Light is the non-negotiable cue; do not bury the seed. Many growers sow without stratification, but fresh seed benefits from a cold spell or GA₃.',
      fr: 'La lumière est le signal non négociable ; ne pas enterrer la graine. Beaucoup de producteurs sèment sans stratification, mais les graines fraîches profitent d’un passage au froid ou de GA₃.',
    },
    sources: ['liu2017'],
  },
  {
    id: 'rheum-rhabarbarum', name: 'Rheum rhabarbarum', author: 'L.', family: 'Polygonaceae',
    common: { fr: ['rhubarbe', 'rhubarbe des jardins'], en: ['rhubarb', 'garden rhubarb'], de: ['Rhabarber', 'Garten-Rhabarber'] },
    dormancy: 'pd',
    seed: {
      en: 'A three-winged achene shed from the summer flower panicle. Fresh seed carries a non-deep physiological dormancy (shown in the alpine Rheum species): it needs a moist cold spell or time to after-ripen before it germinates evenly.',
      fr: 'Un akène à trois ailes libéré par la panicule florale d’été. La graine fraîche porte une dormance physiologique non profonde (démontrée chez les Rheum alpins) : il lui faut un passage au froid humide, ou du temps pour mûrir, avant de germer régulièrement.',
    },
    treatments: ['cold', 'ga'],
    protocol: {
      en: 'Sow fresh seed, or stratify it moist for 2–4 weeks at 2–5 °C, then sow about 1 cm deep and keep at 15–20 °C. Germination takes 2–3 weeks. Dry after-ripening also releases the dormancy, so older dry-stored seed may germinate without the cold.',
      fr: 'Semer la graine fraîche, ou la stratifier humide 2 à 4 semaines à 2–5 °C, puis semer à environ 1 cm et maintenir à 15–20 °C. La germination prend 2 à 3 semaines. Le mûrissement à sec lève aussi la dormance : une graine plus ancienne, conservée sèche, peut germer sans le froid.',
    },
    sowing: {
      temp: '15–20 °C',
      depth: { en: 'about 1 cm', fr: 'environ 1 cm' },
      light: { en: 'no significant effect', fr: 'sans effet notable' },
      time: { en: '2–3 weeks', fr: '2–3 semaines' },
    },
    note: {
      en: 'The dormancy evidence is from the alpine Rheum species (R. nobile, R. alexandrae), not from garden rhubarb itself; garden practice agrees that fresh sowing or a cold spell gives the most even germination.',
      fr: 'Les preuves de dormance viennent des Rheum alpins (R. nobile, R. alexandrae), pas de la rhubarbe de jardin elle-même ; la pratique horticole confirme que le semis frais ou un passage au froid donne la levée la plus régulière.',
    },
    sources: ['peng2017', 'rhs-rhubarb'],
  },
  {
    id: 'marrubium-vulgare', name: 'Marrubium vulgare', author: 'L.', family: 'Lamiaceae',
    common: { fr: ['marrube blanc'], en: ['white horehound', 'horehound'], de: ['Weißer Andorn', 'Gewöhnlicher Andorn'] },
    dormancy: 'pd',
    seed: {
      en: 'The dispersal unit is a single-seeded nutlet, 1–2.5 mm, brown to black, held in the persistent, ten-toothed bur-like calyx that clings to wool, fur and clothing. The coat is thin; the obstacle is a non-deep physiological dormancy, not a hard cover.',
      fr: 'L’unité de dispersion est un nucule à une graine, de 1–2,5 mm, brun à noir, retenu dans le calice persistant en capsule à dix dents qui s’accroche à la laine, au pelage et aux vêtements. Le tégument est mince ; l’obstacle est une dormance physiologique non profonde, pas une enveloppe dure.',
    },
    treatments: ['cold'],
    protocol: {
      en: 'Stratify moist at about 2 °C for 4–8 weeks: this lifts dormancy (up to +70 % at the optimum temperature) and shifts the optimum from strongly fluctuating regimes to a constant 15–20 °C. Then germinate at 25/20 °C alternating or constant 25 °C: 98–100 % germination. Sow on the surface, at most 0.5 cm deep — emergence is nil at 4 cm.',
      fr: 'Stratifier au froid humide vers 2 °C pendant 4–8 semaines : cela lève la dormance (jusqu’à +70 % au régime thermique optimal) et déplace l’optimum des régimes fortement alternés vers 15–20 °C constants. Puis faire germer à 25/20 °C alternés ou à 25 °C constants : 98–100 % de germination. Semer en surface, à 0,5 cm de profondeur au maximum — la levée est nulle à 4 cm.',
    },
    sowing: {
      temp: '20–25 °C (optimum 25/20 °C alternating)',
      depth: { en: 'surface to 0.5 cm; nil emergence at 4 cm', fr: 'surface à 0,5 cm ; levée nulle à 4 cm' },
      light: { en: 'not required; light speeds germination', fr: 'pas nécessaire ; la lumière accélère la germination' },
      time: { en: 'about 4 days at the surface; 1–2 weeks in practice', fr: 'environ 4 jours en surface ; 1–2 semaines en pratique' },
    },
    note: {
      en: 'Dormancy varies with the seed lot: Australian populations germinated 84–100 % without any stratification, Nevada populations needed cold and a diurnal fluctuation of at least 15 °C. Without stratification, alternating temperatures are what counts. The species is a declared weed in parts of Australia and invasive in semi-arid rangelands of North America: check local rules before sowing.',
      fr: 'La dormance varie selon le lot : des populations australiennes ont germé à 84–100 % sans stratification, des populations du Nevada avaient besoin de froid et d’une alternance diurne d’au moins 15 °C. Sans stratification, ce sont les températures alternées qui comptent. L’espèce est une adventice déclarée en Australie et envahissante dans les parcours semi-arides d’Amérique du Nord : vérifier la réglementation locale avant semis.',
    },
    sources: ['youngevans1986', 'lippai1996', 'javaid2018'],
  },
  {
    id: 'ocimum-basilicum', name: 'Ocimum basilicum', author: 'L.', family: 'Lamiaceae',
    common: { fr: ['basilic', 'basilic citron'], en: ['sweet basil', 'lemon basil'], de: ['Basilikum'] },
    dormancy: 'nd',
    seed: {
      en: 'A tiny seed with a thin coat: no hard-coat treatment is needed. Basil seed can germinate without cold stratification, although stored seed may be less vigorous.',
      fr: 'Une petite graine à tégument mince : aucun traitement de l’enveloppe dure n’est nécessaire. La graine de basilic peut germer sans stratification froide, mais les graines stockées peuvent être moins vigoureuses.',
    },
    treatments: ['light'],
    protocol: {
      en: 'Sow thinly on the surface of damp, free-draining compost and do not cover the seed. Keep warm and bright at about 20 °C; no cold stratification is recommended. Keep moist without waterlogging and protect from frost.',
      fr: 'Semer finement en surface sur un substrat humide et drainant, sans recouvrir la graine. Garder au chaud et à la lumière, vers 20 °C ; aucune stratification froide n’est recommandée. Maintenir humide sans détremper et protéger du gel.',
    },
    sowing: {
      temp: 'about 20 °C; warm conditions favour germination',
      depth: { en: 'surface, without covering', fr: 'surface, sans recouvrement' },
      light: { en: 'bright; surface sowing', fr: 'lumière vive ; semis en surface' },
      time: { en: 'several days to several weeks; slower below 20 °C and in stored seed', fr: 'plusieurs jours à plusieurs semaines ; plus lent sous 20 °C et avec des graines stockées' },
    },
    note: {
      en: 'Semences du Puy sells lemon basil as Ocimum basilicum “Mrs. Burns”; RHS lists “Mrs Burns’ Lemon” as a lemon basil. It is included here under O. basilicum, not as a separate species. Basil is tender: keep seedlings frost-free.',
      fr: 'Semences du Puy vend le basilic citron sous le nom Ocimum basilicum “Mrs. Burns” ; le RHS répertorie “Mrs Burns’ Lemon” comme basilic citron. Il est donc rattaché ici à O. basilicum, pas à une espèce distincte. Le basilic est sensible au gel : garder les plantules hors gel.',
    },
    sources: ['rhs-basil', 'sdp-basil-citron', 'powo-ocimum', 'vt-basil'],
  },
  {
    id: 'diospyros-kaki', name: 'Diospyros kaki', author: 'Thunb.', family: 'Ebenaceae',
    common: { fr: ['plaqueminier', 'kaki'], en: ['oriental persimmon', 'kaki'], de: ['Kaki', 'Kakipflaume'] },
    dormancy: 'pd',
    seed: {
      en: 'A relatively large flattened brown seed (about 3 400 seeds/kg) inside a big fleshy berry, up to eight seeds per fruit. The obstacle is a weak physiological dormancy — and a storage problem: the seed is recalcitrant and dies if dried.',
      fr: 'Une graine relativement grosse, brune et aplatie (environ 3 400 graines/kg) dans une baie charnue, jusqu’à huit graines par fruit. L’obstacle est une dormance physiologique faible — et un problème de conservation : la graine est récalcitrante et meurt si on la sèche.',
    },
    treatments: ['fresh', 'soak', 'cold'],
    protocol: {
      en: 'Extract seeds from fully ripe fruit, wash the pulp away and never let them dry. Best results come from sowing fresh seed at once (20–77 % across 18 cultivars). Soaking in water kept moist for one week then sowing warm gave 71 % in a Bhutan trial. Cold stratification at 5 °C works too: 30 days were enough (58–77 %), with no significant gain at 60 or 90 days.',
      fr: 'Extraire les graines de fruits bien mûrs, laver la pulpe et ne jamais les laisser sécher. Les meilleurs résultats viennent du semis immédiat de graines fraîches (20–77 % sur 18 cultivars). Un trempage d’une semaine au frais puis un semis au chaud a donné 71 % dans un essai bhoutanais. La stratification froide à 5 °C marche aussi : 30 jours suffisent (58–77 %), sans gain significatif à 60 ou 90 jours.',
    },
    sowing: {
      temp: 'warm after pretreatment; 20–30 °C alternating suits the genus',
      depth: { en: 'about 5 cm is nursery practice for the genus (D. virginiana)', fr: 'environ 5 cm, pratique de pépinière pour le genre (D. virginiana)' },
      light: { en: 'no requirement documented', fr: 'aucun besoin documenté' },
      time: { en: 'first germination about 30–40 days after sowing; up to 1–6 months', fr: 'première germination 30–40 jours après le semis ; jusqu’à 1–6 mois' },
    },
    note: {
      en: 'Do not confuse with the American D. virginiana, which has stronger dormancy (60–90 days of cold) and smaller seeds. The GA₃ result (500 ppm) belongs to D. lotus, not to kaki — do not transpose. Seedlings are variable and mostly used as rootstock; many commercial cultivars are parthenocarpic and seedless.',
      fr: 'Ne pas confondre avec l’américain D. virginiana, à dormance plus marquée (60–90 jours de froid) et graines plus petites. Le résultat GA₃ (500 ppm) concerne D. lotus, pas le kaki — ne pas transposer. Les semis sont variables et servent surtout de porte-greffe ; beaucoup de cultivars commerciaux sont parthénocarpiques et sans pépins.',
    },
    sources: ['wpsm-diospyros', 'gurung2014', 'ncsu-kaki', 'pfaf-kaki'],
  },
  {
    id: 'eucalyptus-gunnii', name: 'Eucalyptus gunnii', author: 'Hook.f.', family: 'Myrtaceae',
    common: { fr: ['gommier cidre', 'gommier de Gunn'], en: ['cider gum'], de: ['Cider-Gummibaum'] },
    dormancy: 'nd',
    seed: {
      en: 'A minute seed, mixed with sterile granules (chaff) in the packet, with no wing and no dormancy: moisture, warmth and light are all it asks.',
      fr: 'Une graine minuscule, mélangée à des granules stériles (« chaff ») dans le sachet, sans aile et sans dormance : humidité, chaleur et lumière suffisent.',
    },
    treatments: ['light', 'smoke'],
    protocol: {
      en: 'Sow on the surface of a moist, free-draining compost and press in — cover with at most 1–2 mm of sand; deeper burying prevents germination. Keep at about 18–24 °C in the light. No stratification, no scarification: the seed germinates readily as it is. A brief soak in diluted smoke water can further stimulate germination, especially for older seed.',
      fr: 'Semer en surface sur un substrat léger et drainant, humide, et presser — couvrir d’au plus 1–2 mm de sable ; plus profond, la levée est bloquée. Garder vers 18–24 °C à la lumière. Ni stratification, ni scarification : la graine germe telle quelle. Un trempage bref dans de l’eau de fumée diluée peut stimuler davantage la germination, surtout pour les graines âgées.',
    },
    sowing: {
      temp: '18–24 °C',
      depth: { en: 'surface, at most 1–2 mm', fr: 'surface, au plus 1–2 mm' },
      light: { en: 'beneficial for the tiny seeds', fr: 'bénéfique pour les graines minuscules' },
      time: { en: 'a few weeks', fr: 'quelques semaines' },
    },
    note: {
      en: 'Some general gardening pages claim a cold stratification; the Florabank guidelines, which classify Australian species on the Baskin and Baskin system, list Eucalyptus as non-dormant. Not every granule in the packet is a seed: chaff is normal. The blue-leaved ornamental selections (’Super Blue’, ’France Bleu’, ’Azura’) are clonal and are propagated by cuttings; seedlings vary and do not come true. As a fire-adapted species, smoke water or karrikin solution can enhance germination of aged or canopy-stored seed.',
      fr: 'Certaines pages de jardinage annoncent une stratification froide ; les guidelines Florabank, qui classent les espèces australiennes selon le système de Baskin et Baskin, listent Eucalyptus comme non dormante. Chaque granule du sachet n’est pas une graine : le « chaff » est normal. Les sélections ornementales à feuilles bleues (’Super Blue’, ’France Bleu’, ’Azura’) sont clonales et multipliées par boutures ; les semis varient et ne viennent pas vrais. Comme espèce adaptée au feu, l’eau de fumée ou une solution de karrikine peut améliorer la germination des graines âgées ou stockées dans la canopée.',
    },
    sources: ['florabank-module11', 'euclid', 'sfgate-gunnii', 'rhs-gunnii', 'nelson2012'],
  },
  {
    id: 'prunus-avium', name: 'Prunus avium', author: '(L.) L.', family: 'Rosaceae',
    common: { fr: ['merisier', 'cerisier des oiseaux'], en: ['wild cherry', 'sweet cherry', 'gean'], de: ['Vogelkirsche'] },
    dormancy: 'pd',
    seed: {
      en: 'The dispersal unit is the whole stone: a smooth, grooved, lignified endocarp 7–9(–12) mm around one seed. The endocarp is water-permeable, so this is not physical dormancy: the block is a deep physiological dormancy of the embryo, with the endocarp as a mechanical constraint.',
      fr: 'L’unité de dispersion est le noyau entier : endocarpe lisse, strié, lignifié de 7–9(–12) mm autour d’une graine. L’endocarpe laisse passer l’eau : ce n’est pas une dormance physique, mais une dormance physiologique profonde de l’embryon, l’endocarpe faisant obstacle mécanique.',
    },
    treatments: ['cold', 'warmcold', 'soak', 'mechanical', 'ga'],
    protocol: {
      en: 'Clean stones from ripe fruit and soak 24 h, then chill moist at 3–4 °C: 90–120 days are needed, 120 for over 90 % germination. Warm–cold cycles do better than cold alone (e.g. 2 weeks at 20 °C, 8 at 3 °C, 2 at 25 °C, then cold to the end). Cracking the stone multiplies emergence (8 % intact vs 90 % cracked in one trial) but the seed is fragile. GA₃ 500 ppm on dehulled seeds after 120 days of cold gave 80 %.',
      fr: 'Nettoyer les noyaux de fruits mûrs et tremper 24 h, puis stratifier au froid humide à 3–4 °C : il faut 90–120 jours, 120 pour dépasser 90 % de germination. Les cycles chaud–froid font mieux que le froid seul (p. ex. 2 semaines à 20 °C, 8 à 3 °C, 2 à 25 °C, puis froid jusqu’à la fin). Fendre le noyau multiplie la levée (8 % intacts contre 90 % fendus dans un essai) mais la graine est fragile. GA₃ 500 ppm sur graines décortiquées après 120 jours de froid : 80 %.',
    },
    sowing: {
      temp: '18–22 °C after stratification; 20 °C for emergence trials',
      depth: { en: 'about 1 cm; autumn sowing under a 10 cm straw mulch', fr: 'environ 1 cm ; semis d’automne sous 10 cm de paille' },
      light: { en: 'no requirement documented', fr: 'aucun besoin documenté' },
      time: { en: 'sow in autumn for natural chilling, or in spring as soon as the stratified stones are cracked', fr: 'semer en automne pour le froid naturel, ou au printemps dès que les noyaux stratifiés sont fendus' },
    },
    note: {
      en: 'Never let a stratified lot warm up before the chilling is complete: a warm interruption induces secondary dormancy. Acid scarification shows no advantage in Prunus. Cultivars germinate a few days slower than wild stock; seedlings of cultivars are variable, so the species is sown for rootstock or forestry.',
      fr: 'Ne jamais laisser réchauffer un lot en stratification avant la fin du froid : une interruption chaude induit une dormance secondaire. La scarification acide ne montre aucun avantage chez Prunus. Les cultivars germent quelques jours plus lentement que le type sauvage ; les semis de cultivars sont variables : on sème l’espèce pour le porte-greffe ou la forêt.',
    },
    sources: ['wpsm-prunus', 'cetinbas2006'],
  },
  {
    id: 'solanum-betaceum', name: 'Solanum betaceum', author: 'Cav.', family: 'Solanaceae',
    common: { fr: ['tamarillo', 'tomate en arbre', 'arbre à tomates'], en: ['tamarillo', 'tree tomato'], de: ['Baumtomate'] },
    synonyms: ['Cyphomandra betacea (Cav.) Sendtn.'],
    dormancy: 'pd',
    seed: {
      en: 'A small, light seed (about 187 seeds/g) washed free of the pulp of the fleshy berry. The coat is not hard — scarification is not needed — the block is a shallow physiological dormancy released by warmth.',
      fr: 'Une graine petite et légère (environ 187 graines/g), lavée de la pulpe de la baie charnue. Le tégument n’est pas dur — la scarification est inutile — l’obstacle est une dormance physiologique superficielle levée par la chaleur.',
    },
    treatments: ['fresh', 'soak', 'ga'],
    protocol: {
      en: 'Sow fresh, rinsed seeds: no scarification and no cold stratification. Best without any treatment: alternating 25/15 °C (16 h/8 h) gave 95 % with plain water; constant 25 °C with a 24-h GA₃ 2 000 mg/L soak gave 97 %. A 24-h water soak helps at suboptimal temperatures. Light is facultative but improves uniformity. Count on 21–35 days.',
      fr: 'Semer des graines fraîches et rincées : ni scarification, ni stratification froide. Sans aucun traitement : 25/15 °C alternés (16 h/8 h) donnent 95 % à l’eau claire ; 25 °C constants avec un trempage de 24 h au GA₃ 2 000 mg/L donnent 97 %. Un trempage de 24 h à l’eau aide aux températures sous-optimales. Lumière facultative mais elle améliore l’uniformité. Compter 21 à 35 jours.',
    },
    sowing: {
      temp: '25/15 °C alternating, or constant 25–30 °C',
      depth: { en: 'surface, barely covered (small seeds; no sourced figure)', fr: 'surface, à peine couverte (petites graines ; pas de chiffre sourcé)' },
      light: { en: 'facultative; light improves uniformity and vigour', fr: 'facultative ; la lumière améliore l’uniformité et la vigueur' },
      time: { en: '21–35 days; about 2 weeks at 25 °C', fr: '21–35 jours ; environ 2 semaines à 25 °C' },
    },
    note: {
      en: 'Do not cold-stratify: the dormancy is warm-released (GA₃, nitrate, 25/15 °C alternation); stratification advice online has no scientific support. Sow fresh: germination dropped after 7 months of storage at 4 % moisture and 20 °C. The cultivar matters — some commercial clones are nearly non-dormant.',
      fr: 'Ne pas stratifier au froid : la dormance se lève au chaud (GA₃, nitrate, alternance 25/15 °C) ; les conseils de stratification trouvés en ligne n’ont aucun appui scientifique. Semer frais : la germination baisse après 7 mois de stockage à 4 % d’humidité et 20 °C. Le cultivar compte — certains clones commerciaux sont presque non dormants.',
    },
    sources: ['torres2019', 'maciel2018', 'pfaf-tamarillo'],
  },
  {
    id: 'prunus-domestica', name: 'Prunus domestica', author: 'L.', family: 'Rosaceae',
    common: { fr: ['prunier domestique', 'prunier'], en: ['European plum', 'common plum', 'garden plum'], de: ['Pflaume', 'Zwetschge'] },
    dormancy: 'pd',
    seed: {
      en: 'The dispersal unit is the whole stone (pyrene): the bony endocarp around the single seed — of the flower’s two ovules, only one normally develops. The endocarp resists the radicle mechanically, but it is water-permeable: the main block is a physiological dormancy of the embryo, not physical dormancy (which is not documented in Prunus).',
      fr: 'L’unité de dispersion est le noyau entier (pyrène) : endocarpe osseux autour de la graine unique — des deux ovules de la fleur, un seul se développe normalement. L’endocarpe fait obstacle mécanique à la radicule, mais il laisse passer l’eau : le bloc principal est une dormance physiologique de l’embryon, pas une dormance physique (non documentée chez Prunus).',
    },
    treatments: ['cold', 'warmcold', 'soak', 'mechanical', 'ga'],
    protocol: {
      en: 'Collect fully ripe fruit and clean the stones of ALL pulp (soak and rub over a screen; fermentation of the pulp is risky — too warm or too long, it cuts germination hard; discard brown-rot fruit). Stratify moist in peat or sand–peat (preferred over sand), 1–3× the seed volume, squeezed free of free water. Warm before cold beats cold alone: 2 weeks at 20 °C before chilling promoted germination in garden plum (Michalska & Suszka 1980b); Suszka’s 7-species schedule ran 14 d at 20 °C then 189 d at 3 °C. Hold the cold until incipient germination (split endocarps, radicles just showing) — a warm interruption induces secondary dormancy. GA can replace part of the stratification ONLY once the endocarp is removed. Sow untreated stones in autumn (10 cm straw mulch) or stratified stones as early as possible in spring; protect from rodents.',
      fr: 'Récolter les fruits bien mûrs et débarrasser les noyaux de TOUTE la pulpe (trempage et frottement au tamis ; la fermentation de la pulpe est risquée — trop chaude ou trop longue, elle effondre la germination ; écarter les fruits atteints de moniliose). Stratifier à l’humide dans de la tourbe ou un mélange sable–tourbe (préférable au sable), 1 à 3 fois le volume de graines, essoré. Le chaud avant le froid bat le froid seul : 2 semaines à 20 °C avant le froid améliorent la germination du prunier cultivé (Michalska & Suszka 1980b) ; le calendrier de Suszka sur 7 espèces : 14 j à 20 °C puis 189 j à 3 °C. Poursuivre le froid jusqu’à germination naissante (endocarpes fendus, radicules sortantes) — une interruption chaude induit une dormance secondaire. Le GA ne remplace une partie de la stratification QUE si l’endocarpe est retiré. Semer les noyaux non traités en automne (paillage de paille 10 cm) ou les noyaux stratifiés très tôt au printemps ; protéger des rongeurs.',
    },
    sowing: {
      temp: '3–5 °C for the cold phase; maximum germination at 3–5 °C in Suszka’s tests',
      depth: { en: 'about 1 cm; deeper sowing helps offset late sowing and dry climates', fr: 'environ 1 cm ; un semis plus profond compense un semis tardif et les climats secs' },
      light: { en: 'no data for this species', fr: 'pas de donnée pour cette espèce' },
      time: { en: 'sow untreated stones in early autumn, or stratified stones as early as possible in spring; planting size in 1–2 years', fr: 'semer les noyaux non traités de bonne heure en automne, ou les noyaux stratifiés le plus tôt au printemps ; taille de plantation en 1 à 2 ans' },
    },
    note: {
      en: 'The packet labelled “Prunus domestica Saint Julien” (Semences du Puy) is presented in the trade as a seed-grown rootstock product, not a separate species; rootstock literature places St Julien among P. insititia rootstocks. Its label should therefore be checked rather than treated as a reliable botanical identification. Germination varies strongly between cultivars under identical conditions, and seed-raised plums do not come true to type (RHS). Cracked stones germinated far better than intact ones in a cherry trial (90 % vs 8 %), genus-level evidence for the endocarp’s mechanical role; do not read the figures as plum data. Sources disagree on duration: 2–3 months (PFAF) vs Suszka’s warm+cold schedule of about 29 weeks, up to 18 months in slow lots.',
      fr: 'Le sachet « Prunus domestica Saint Julien » (Semences du Puy) est présenté dans le commerce comme un produit de porte-greffe issu de semis, pas comme une espèce distincte ; la littérature sur les porte-greffes place Saint Julien parmi les porte-greffes de P. insititia. L’étiquette doit donc être vérifiée et ne doit pas être tenue pour une identification botanique fiable. La germination varie fortement d’un cultivar à l’autre à conditions identiques, et un prunier issu de semis ne reproduit pas fidèlement le type (RHS). Dans un essai sur cerisier, les noyaux fendus ont bien mieux levé que les intacts (90 % contre 8 %) : preuve au niveau du genre du rôle mécanique de l’endocarpe, sans transcrire les chiffres au prunier. Les durées divergent selon les sources : 2–3 mois (PFAF) contre environ 29 semaines chaud+froid chez Suszka, jusqu’à 18 mois dans les lots lents.',
    },
    sources: ['wpsm-prunus', 'pfaf-prunus-domestica', 'rhs-grow-plums', 'sdp-prunus-domestica-saint-julien', 'czinege-2012'],
  },
  {
    id: 'pinus-halepensis', name: 'Pinus halepensis', author: 'Mill.', family: 'Pinaceae',
    common: { fr: ['pin d’Alep', 'pin blanc de Provence', 'pin de Jérusalem'], en: ['Aleppo pine'], de: ['Aleppo-Kiefer'] },
    dormancy: 'nd',
    seed: {
      en: 'The dispersal unit is a winged seed: a grey-black seed 4–7 mm long with a papery wing 15–25 mm, wind-dispersed. No obstacle to germination is documented: the coat is permeable and the seeds are generally non-dormant (Thanos 2000, via Tsitsoni 2009) — no scarification, no cold required.',
      fr: 'L’unité de dispersion est une graine ailée : graine gris-noir de 4–7 mm dotée d’une aile membraneuse de 15–25 mm, disséminée par le vent. Aucun obstacle à la germination n’est documenté : le tégument est perméable et les graines sont généralement non dormantes (Thanos 2000, via Tsitsoni 2009) — ni scarification, ni froid nécessaires.',
    },
    treatments: ['fresh', 'light', 'cold'],
    protocol: {
      en: 'Fresh or well-stored seeds need no pre-treatment. Sow in individual pots in a cold frame as soon as ripe (seeds ripen in April) or in late winter. Optimum germination at a constant 20 °C in darkness, though rather slow (Thanos & Skordilis 1987, via Tsitsoni 2009); an outdoor-type alternating regime gave the same total (87–90 %). Germination is promoted by daylight or continuous red light and inhibited by far-red light, high osmotic stress — and by stratification of fresh seed. For stored seed only, PFAF reports that a short 6-week stratification at 4 °C can improve germination. Strong provenance variation (15–85 % in Greek lots, about 90 % Spanish, 50 % Israeli, 60 % Italian). Store hermetically at 3–5 °C.',
      fr: 'Graines fraîches ou bien conservées : aucun prétraitement. Semer en pots individuels en châssis froid dès maturité (graines mûres en avril) ou en fin d’hiver. Optimum à 20 °C constants à l’obscurité, germination plutôt lente (Thanos & Skordilis 1987, via Tsitsoni 2009) ; un régime alterné de type extérieur donne le même total (87–90 %). La germination est favorisée par la lumière du jour ou la lumière rouge continue, inhibée par le far-rouge, le stress osmotique fort — et par la stratification des graines fraîches. Pour les graines stockées seulement, PFAF indique qu’une courte stratification de 6 semaines à 4 °C peut l’améliorer. Forte variation selon les provenances (15–85 % en Grèce, ~90 % Espagne, 50 % Israël, 60 % Italie). Conservation hermétique à 3–5 °C.',
    },
    sowing: {
      temp: 'constant 20 °C optimum (darkness); an outdoor-type alternating regime is equivalent',
      depth: { en: 'no sourced figure found in the sources consulted', fr: 'pas de chiffre sourcé dans les sources consultées' },
      light: { en: 'darkness acceptable at 20 °C; daylight or red light promotes, far-red inhibits', fr: 'obscurité acceptable à 20 °C ; lumière du jour ou rouge favorable, far-rouge inhibiteur' },
      time: { en: 'rather slow germination; in nature, mass emergence almost exclusively after fire', fr: 'germination plutôt lente ; dans la nature, levée « en masse » presque exclusivement après le feu' },
    },
    note: {
      en: 'Contradiction to flag: Tsitsoni 2009 (citing Thanos & Skordilis 1987) states stratification INHIBITS germination and quotes Thanos 2000 — “generally non-dormant” — while PFAF alone recommends 6 weeks at 4 °C, and only for stored seed. Cone maturity is given as 3 years (Gymnosperm Database, fr.wikipedia) but “second year after pollination” by de.wikipedia. In the wild, 40–80 % of the cones are serotinous and open only under fire heat, releasing 60–80 seeds/m² over about a week.',
      fr: 'Contradiction à signaler : Tsitsoni 2009 (citant Thanos & Skordilis 1987) indique que la stratification INHIBE la germination et cite Thanos 2000 — graines « généralement non dormantes » — alors que PFAF seul recommande 6 semaines à 4 °C, et uniquement pour graines stockées. La maturité des cônes est donnée à 3 ans (Gymnosperm Database, fr.wikipedia) mais « deuxième année après pollinisation » par de.wikipedia. Dans la nature, 40 à 80 % des cônes sont sérotineux et ne s’ouvrent que sous la chaleur du feu, libérant 60 à 80 graines/m² en environ une semaine.',
    },
    sources: ['tsitsoni-2009', 'pfaf-halepensis', 'gymnosperm-db'],
  },
  {
    id: 'fagopyrum-esculentum', name: 'Fagopyrum esculentum', author: 'Moench', family: 'Polygonaceae',
    common: { fr: ['sarrasin', 'blé noir'], en: ['buckwheat'], de: ['Buchweizen'] },
    dormancy: 'nd',
    seed: {
      en: 'A three-sided achene, the fruit of the buckwheat flower. The seed is non-dormant: it germinates quickly when warm and moist, with no pre-treatment needed.',
      fr: 'Un akène triangulaire, fruit de la fleur de sarrasin. La graine est non dormante : elle germe rapidement quand il fait chaud et humide, sans prétraitement.',
    },
    treatments: ['soak'],
    protocol: {
      en: 'No pre-treatment is required. For faster, more even germination, soak seeds in warm water (about 40 °C) for 10 minutes, or simply sow them. Sow 1–3 cm deep in moist, well-drained soil at 20–30 °C. Germination takes 3–5 days under optimal conditions.',
      fr: 'Aucun prétraitement n’est nécessaire. Pour une germination plus rapide et régulière, tremper les graines dans de l’eau tiède (environ 40 °C) pendant 10 minutes, ou simplement les semer. Semer à 1–3 cm de profondeur dans un sol humide et drainé à 20–30 °C. La germination prend 3–5 jours dans des conditions optimales.',
    },
    sowing: {
      temp: '20–30 °C',
      depth: { en: '1–3 cm', fr: '1–3 cm' },
      light: { en: 'not required', fr: 'pas nécessaire' },
      time: { en: '3–5 days', fr: '3–5 jours' },
    },
    note: {
      en: 'Buckwheat is a fast cover crop: it germinates quickly and grows fast, but it does not tolerate frost. Avoid sowing in cold, wet soil — the seed rots easily below 10 °C.',
      fr: 'Le sarrasin est une culture de couverture rapide : il germe vite et pousse vite, mais il ne tolère pas le gel. Éviter de semer dans un sol froid et humide — la graine pourrit facilement en dessous de 10 °C.',
    },
    sources: ['usda-buckwheat', 'nrcs-buckwheat'],
  },
  {
    id: 'cornus-mas', name: 'Cornus mas', author: 'L.', family: 'Cornaceae',
    common: { fr: ['cornouiller mâle', 'cornouiller'], en: ['cornelian cherry', 'European cornel'], de: ['Kornelkirsche'] },
    dormancy: 'pypd',
    seed: {
      en: 'The dispersal unit is the drupe stone. USDA describes a two-celled, usually two-seeded bony stone; in many stones only one seed fully develops. The embryo is dormant and many Cornus also have a hard pericarp, so the warm phase must precede the long cold phase.',
      fr: 'L’unité de dispersion est le noyau de la drupe. L’USDA décrit un noyau osseux à deux loges, généralement à deux graines ; dans beaucoup de noyaux, une seule graine se développe complètement. L’embryon est dormant et beaucoup de Cornus ont aussi un péricarpe dur : la phase chaude doit précéder la longue phase froide.',
    },
    treatments: ['warmcold', 'cold'],
    protocol: {
      en: 'Clean the stones from the fruit flesh. For C. mas, the USDA cites a warm phase at alternating 15/25 °C on 24-hour cycles for 18 weeks, then a cold phase at 3 °C for 15–18 weeks or until first germination. Fresh stones can be sown in autumn; stored seed is often given 3–4 months of cold stratification. Sow about 6–13 mm deep.',
      fr: 'Nettoyer les noyaux de la chair du fruit. Pour C. mas, l’USDA cite une phase chaude à 15/25 °C alternés sur cycles de 24 h pendant 18 semaines, puis une phase froide à 3 °C pendant 15 à 18 semaines ou jusqu’à la première germination. Les noyaux frais peuvent être semés en automne ; les graines stockées reçoivent souvent 3–4 mois de stratification froide. Semer à environ 6–13 mm de profondeur.',
    },
    sowing: {
      temp: '15/25 °C alternating for the warm phase; 3 °C for the cold phase; germination tests at 30/20 °C alternating',
      depth: { en: 'about 6–13 mm', fr: 'environ 6–13 mm' },
      light: { en: 'no requirement documented', fr: 'aucun besoin documenté' },
      time: { en: '18 weeks warm + 15–18 weeks cold; germination may wait until the second spring', fr: '18 semaines de chaud + 15–18 semaines de froid ; la germination peut attendre le deuxième printemps' },
    },
    note: {
      en: 'Do not reduce this to a universal short stratification. PFAF recommends 3–4 months of cold for stored seed and warns that germination can take 18 months or more; the USDA gives the longer species-specific warm–cold schedule for C. mas. Fresh autumn sowing often germinates the following spring.',
      fr: 'Ne pas réduire cela à une stratification courte universelle. PFAF recommande 3–4 mois de froid pour les graines stockées et signale une germination pouvant durer 18 mois ou plus ; l’USDA donne pour C. mas le calendrier chaud–froid plus long propre à l’espèce. Un semis frais en automne lève souvent au printemps suivant.',
    },
    sources: ['wpsm-cornus', 'pfaf-cornus-mas'],
  },
  {
    id: 'lycium-barbarum', name: 'Lycium barbarum', author: 'L.', family: 'Solanaceae',
    common: { fr: ['goji', 'lyciet de Barbarie'], en: ['goji', 'boxthorn', 'matrimony vine'], de: ['Goji'] },
    dormancy: 'pd',
    seed: {
      en: 'Small seeds inside a fleshy berry. Dormancy in wolfberry is variable: some samples germinate well without pretreatment, while matrimonyvine seed germinates faster and better after moist cold stratification.',
      fr: 'De petites graines dans une baie charnue. La dormance du lyciet est variable : certains échantillons germent bien sans prétraitement, tandis que les graines de lyciet « matrimony vine » germent plus vite et mieux après une stratification froide humide.',
    },
    treatments: ['cold'],
    protocol: {
      en: 'Remove the pulp. Sow fresh seed in autumn, or stratify responsive lots in moist sand for 60–120 days at 5 °C. After cold, germination tests ran for 30–40 days at alternating 30/20 °C. Sow stratified seed in spring and cover it lightly with about 6 mm of soil.',
      fr: 'Retirer la pulpe. Semer les graines fraîches en automne, ou stratifier les lots réactifs dans du sable humide pendant 60–120 jours à 5 °C. Après le froid, les tests de germination ont duré 30–40 jours à 30/20 °C alternés. Semer les graines stratifiées au printemps et les recouvrir légèrement d’environ 6 mm de terre.',
    },
    sowing: {
      temp: '5 °C for cold stratification; 30/20 °C alternating for germination tests',
      depth: { en: 'about 6 mm, lightly covered', fr: 'environ 6 mm, légèrement recouvertes' },
      light: { en: 'no requirement documented', fr: 'aucun besoin documenté' },
      time: { en: '60–120 days cold for responsive lots; germination tests 30–40 days; some lots need no pretreatment', fr: '60–120 jours de froid pour les lots réactifs ; tests de germination de 30–40 jours ; certains lots n’ont pas besoin de prétraitement' },
    },
    note: {
      en: 'Do not assume that every goji lot needs cold. The USDA reports variable dormancy and good germination without pretreatment in some wolfberry samples; PFAF instead recommends early-spring sowing in a greenhouse with usually good, fairly quick germination. Test a small batch and keep young plants in a greenhouse for their first winter.',
      fr: 'Ne pas supposer que tout lot de goji a besoin de froid. L’USDA signale une dormance variable et une bonne germination sans prétraitement pour certains échantillons de lyciet ; PFAF recommande plutôt un semis au début du printemps en serre, avec une germination habituellement bonne et assez rapide. Tester un petit lot et garder les jeunes plants en serre pendant leur premier hiver.',
    },
    sources: ['wpsm-lycium', 'pfaf-lycium-barbarum'],
  },
  {
    id: 'annona-muricata', name: 'Annona muricata', author: 'L.', family: 'Annonaceae',
    common: { fr: ['corossolier', 'corossol'], en: ['soursop', 'graviola'], de: ['Sauersack'] },
    dormancy: 'mpd',
    seed: {
      en: 'A large, dark seed inside the fleshy syncarp (the soursop fruit). The seed has morphophysiological dormancy: a hard, water-impermeable coat (physical component) plus a physiological block in the embryo. The pulp contains germination inhibitors and must be removed.',
      fr: 'Une grande graine sombre à l’intérieur du syncarpe charnu (le fruit corossol). La graine a une dormance morphophysiologique : un tégument dur imperméable à l’eau (composante physique) plus un blocage physiologique dans l’embryon. La pulpe contient des inhibiteurs de germination et doit être retirée.',
    },
    treatments: ['hotwater', 'mechanical', 'ga'],
    protocol: {
      en: 'Clean the seeds thoroughly to remove all pulp. Soak in warm water (40–50 °C) for 20–24 hours to soften the coat, or nick the seed coat away from the embryo. For faster germination, soak in 1000 mg/L gibberellic acid (GA₃) for 48 hours. Sow about 1 cm deep in a well-draining mix, keep moist at above 24 °C. Germination takes 2–4 weeks, up to 2–3 months if conditions are suboptimal.',
      fr: 'Nettoyer les graines soigneusement pour retirer toute la pulpe. Tremper dans de l’eau tiède (40–50 °C) pendant 20–24 heures pour ramollir le tégument, ou entailler le tégument loin de l’embryon. Pour une germination plus rapide, tremper dans 1000 mg/L d’acide gibbérellique (GA₃) pendant 48 heures. Semer à environ 1 cm de profondeur dans un substrat drainant, maintenir humide au-dessus de 24 °C. La germination prend 2–4 semaines, jusqu’à 2–3 mois si les conditions sont sous-optimales.',
    },
    sowing: {
      temp: 'above 24 °C',
      depth: { en: 'about 1 cm', fr: 'environ 1 cm' },
      light: { en: 'shaded until germination, then brighter', fr: 'ombragé jusqu’à la germination, puis plus lumineux' },
      time: { en: '2–4 weeks (up to 2–3 months)', fr: '2–4 semaines (jusqu’à 2–3 mois)' },
    },
    note: {
      en: 'The seeds are recalcitrant: do not let them dry out or freeze. Use fresh, heavy, dark seeds. The hard coat is the main barrier — scarification is essential.',
      fr: 'Les graines sont récalcitrantes : ne pas les laisser sécher ni geler. Utiliser des graines fraîches, lourdes et sombres. Le tégument dur est la principale barrière — la scarification est essentielle.',
    },
    sources: ['annona-germination', 'tradewinds-soursop'],
  },
];

// Frost and hardiness, one block per species of SPECIES_BASE. `frostSafe` is
// true when the seed takes light frost while it is dormant and moist-
// stratifying (the cold-stratifying species), false when the sowing must stay
// frost-free and warm (the no-cold species). The plant's USDA zone is the
// ecological proxy, stated in the text. The warning is deliberate: surviving
// frost as a dormant seed does not make an emerged radicle frost-proof.
const HARDINESS = {
  'acacia-baileyana': {
    frostSafe: false,
    text: {
      en: 'USDA zone 8–10: once established, the plant takes a brief frost to about −5 °C, but the seed is non-dormant and needs no cold. Keep the sowing frost-free and warm.',
      fr: 'Zone USDA 8–10 : une fois installée, la plante supporte un bref gel jusqu’à environ −5 °C, mais la graine n’est pas dormante et n’a pas besoin de froid. Garder le semis hors gel et au chaud.',
    },
  },
  'actinidia-deliciosa': {
    frostSafe: true,
    text: {
      en: 'USDA zone 7–9 (−15/−20 °C): a hardy kiwi. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 7–9 (−15/−20 °C) : kiwi rustique. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
  },
  'actinidia-chinensis': {
    frostSafe: true,
    text: {
      en: 'USDA zone 7–9 (−12/−15 °C), slightly less hardy than A. deliciosa. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 7–9 (−12/−15 °C), un peu moins rustique que A. deliciosa. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
    sources: ['ncsu-actinidia'],
  },
  'citrus-sinensis': {
    frostSafe: false,
    text: {
      en: 'USDA zone 9–11: the plant is subtropical and not hardy. The seed is recalcitrant — never freeze or dry it. Keep it frost-free and sow it fresh and warm.',
      fr: 'Zone USDA 9–11 : la plante est subtropicale et non rustique. La graine est récalcitrante : ne jamais la congeler ni la sécher. La garder hors gel et la semer fraîche, au chaud.',
    },
  },
  'corymbia-citriodora': {
    frostSafe: false,
    text: {
      en: 'USDA zone 9–11: a frost-sensitive tree. The seed is non-dormant and needs no cold; keep the sowing frost-free and warm.',
      fr: 'Zone USDA 9–11 : arbre sensible au gel. La graine n’est pas dormante et n’a pas besoin de froid ; garder le semis hors gel et au chaud.',
    },
  },
  'eucalyptus-alpina': {
    frostSafe: false,
    text: {
      en: 'USDA zone 7–9: a frost-tolerant plant from the Grampians, but the seed is non-dormant and needs no cold. Keep the sowing frost-free and warm.',
      fr: 'Zone USDA 7–9 : plante tolérante au gel des Grampians, mais la graine n’est pas dormante et n’a pas besoin de froid. Garder le semis hors gel et au chaud.',
    },
  },
  'eucalyptus-deglupta': {
    frostSafe: false,
    text: {
      en: 'USDA zone 10–11: a tropical tree that sees no frost. The seed is non-dormant and needs no cold; keep the sowing frost-free and warm.',
      fr: 'Zone USDA 10–11 : arbre tropical qui ne connaît pas le gel. La graine n’est pas dormante et n’a pas besoin de froid ; garder le semis hors gel et au chaud.',
    },
  },
  'eucalyptus-gamophylla': {
    frostSafe: false,
    text: {
      en: 'USDA zone 9–10: a desert mallee, frost-sensitive. The seed is non-dormant and needs no cold; keep the sowing frost-free and warm.',
      fr: 'Zone USDA 9–10 : mallee des déserts, sensible au gel. La graine n’est pas dormante et n’a pas besoin de froid ; garder le semis hors gel et au chaud.',
    },
  },
  'eucalyptus-grandis': {
    frostSafe: false,
    text: {
      en: 'USDA zone 9–11: a frost-sensitive eucalypt. The seed is non-dormant and needs no cold; keep the sowing frost-free and warm.',
      fr: 'Zone USDA 9–11 : eucalyptus sensible au gel. La graine n’est pas dormante et n’a pas besoin de froid ; garder le semis hors gel et au chaud.',
    },
  },
  'eucalyptus-tereticornis': {
    frostSafe: false,
    text: {
      en: 'USDA zone 8–10: the plant takes light frost to about −5 °C, but the seed is non-dormant and needs no cold. Keep the sowing frost-free and warm.',
      fr: 'Zone USDA 8–10 : la plante supporte un gel léger jusqu’à environ −5 °C, mais la graine n’est pas dormante et n’a pas besoin de froid. Garder le semis hors gel et au chaud.',
    },
  },
  'eucalyptus-viminalis-subsp-cygnetensis': {
    frostSafe: false,
    text: {
      en: 'USDA zone 7–9 (−8/−12 °C): the most cold-hardy eucalypt here as a plant, but the seed is still non-dormant and needs no cold. Keep the sowing frost-free and warm.',
      fr: 'Zone USDA 7–9 (−8/−12 °C) : l’eucalyptus le plus rustique de cette liste comme plante, mais sa graine reste non dormante et n’a pas besoin de froid. Garder le semis hors gel et au chaud.',
    },
  },
  'hippophae-rhamnoides': {
    frostSafe: true,
    text: {
      en: 'USDA zone 2–7 (−40 °C): a very cold-hardy pioneer. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 2–7 (−40 °C) : pionnier très résistant au froid. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
  },
  'nyctanthes-arbor-tristis': {
    frostSafe: false,
    text: {
      en: 'USDA zone 10–11: a tropical tree that sees no frost. The seed is non-dormant and needs no cold; keep the sowing frost-free and warm.',
      fr: 'Zone USDA 10–11 : arbre tropical qui ne connaît pas le gel. La graine n’est pas dormante et n’a pas besoin de froid ; garder le semis hors gel et au chaud.',
    },
  },
  'olea-europaea': {
    frostSafe: false,
    text: {
      en: 'USDA zone 8–10 (−10/−12 °C): a Mediterranean plant, not a cold-climate one. Its seed protocol is cool, 15 °C, not freezing; keep the sowing frost-free and warm.',
      fr: 'Zone USDA 8–10 (−10/−12 °C) : plante méditerranéenne, pas de climat froid. Son protocole est frais, à 15 °C, et non glacial ; garder le semis hors gel et au chaud.',
    },
  },
  'paulownia-elongata': {
    frostSafe: true,
    text: {
      en: 'USDA zone 6–9 (−15/−20 °C): the plant is hardy. Cold is facultative for the seed — about 30 days at 4 °C, or about 165 days of dry storage, or GA₃. If you stratify, light frost is fine while the seed is dormant; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 6–9 (−15/−20 °C) : la plante est rustique. Le froid est facultatif pour la graine — environ 30 jours à 4 °C, ou environ 165 jours de stockage sec, ou du GA₃. En cas de stratification, un gel léger est sans danger tant que la graine est dormante ; dès que la radicule sort, le gel la tue.',
    },
  },
  'pistacia-terebinthus': {
    frostSafe: true,
    text: {
      en: 'USDA zone 7–9 (−10/−15 °C): the least hardy of the cold-stratifying group here. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 7–9 (−10/−15 °C) : le moins rustique du groupe stratifié au froid ici. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
    sources: ['ravari2023', 'pfaf-terebinthus'],
  },
  'pistacia-vera': {
    frostSafe: true,
    text: {
      en: 'USDA zone 7–10 (−10/−15 °C): a hardy pistachio. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 7–10 (−10/−15 °C) : pistachier rustique. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
    sources: ['ravari2023', 'pfaf-vera'],
  },
  'poncirus-trifoliata': {
    frostSafe: false,
    text: {
      en: 'USDA zone 5–9 (−20/−25 °C): the plant is very hardy, but the seed is recalcitrant — never cold-stratify or freeze it. Keep it frost-free and sow it warm and fresh.',
      fr: 'Zone USDA 5–9 (−20/−25 °C) : la plante est très rustique, mais la graine est récalcitrante — ne jamais la stratifier au froid ni la congeler. La garder hors gel et la semer fraîche, au chaud.',
    },
  },
  'prunus-cerasifera': {
    frostSafe: true,
    text: {
      en: 'USDA zone 4–8 (−30 °C): a hardy plum. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 4–8 (−30 °C) : prunier rustique. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
  },
  'ribes-rubrum': {
    frostSafe: true,
    text: {
      en: 'USDA zone 3–8 (−35 °C): a hardy currant. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 3–8 (−35 °C) : groseillier rustique. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
  },
  'ribes-uva-crispa': {
    frostSafe: true,
    text: {
      en: 'USDA zone 3–8 (−35 °C): a hardy gooseberry. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 3–8 (−35 °C) : groseillier à maquereau rustique. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
  },
  'rubus-fruticosus': {
    frostSafe: true,
    text: {
      en: 'USDA zone 5–9 (−20/−25 °C): a hardy bramble. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 5–9 (−20/−25 °C) : ronce rustique. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
  },
  'rubus-idaeus': {
    frostSafe: true,
    text: {
      en: 'USDA zone 3–9 (−40 °C): a very hardy raspberry. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 3–9 (−40 °C) : framboisier très rustique. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
  },
  'schisandra-chinensis': {
    frostSafe: true,
    text: {
      en: 'USDA zone 4–7 (−30/−35 °C): a cold-temperate liana. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 4–7 (−30/−35 °C) : liane des climats tempérés froids. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
  },
  'selenicereus-costaricensis': {
    frostSafe: false,
    text: {
      en: 'Quinta lists USDA zone 10–11 for this species page. Keep the sowing frost-free and warm.',
      fr: 'Quinta indique la zone USDA 10–11 pour cette fiche d’espèce. Garder le semis hors gel et au chaud.',
    },
    sources: ['vendor-006'],
  },
  'selenicereus-megalanthus': {
    frostSafe: false,
    text: {
      en: 'Onszaden lists a minimum temperature of 8 °C for the plant. Dragon fruit is tropical or subtropical; keep the sowing frost-free.',
      fr: 'Onszaden indique une température minimale de 8 °C pour la plante. Le fruit du dragon est tropical ou subtropical ; garder le semis hors gel.',
    },
    sources: ['vendor-120', 'uog-dragon-fruit', 'mdpi-iberia-pitaya'],
  },
  'selenicereus-monacanthus': {
    frostSafe: false,
    text: {
      en: 'A tropical dragon-fruit cactus; the Iberian review advises against open field in frost-prone sites. Keep the sowing frost-free.',
      fr: 'Un cactus à fruit du dragon tropical ; la revue ibérique déconseille la pleine terre dans les sites exposés au gel. Garder le semis hors gel.',
    },
    sources: ['uog-dragon-fruit', 'mdpi-iberia-pitaya'],
  },
  'selenicereus-undatus': {
    frostSafe: false,
    text: {
      en: 'World of Succulents lists USDA zones 10a–11b, 30–50 °F (−1.1 to 10 °C). Separately, the University of Guam gives 65–77 °F (18–25 °C) as the best tropical/subtropical growing range and the Iberian review advises against open field in frost-prone sites. Keep the sowing frost-free.',
      fr: 'World of Succulents indique les zones USDA 10a–11b, 30–50 °F (−1,1 à 10 °C). Séparément, l’Université de Guam donne 65–77 °F (18–25 °C) comme plage de culture tropicale ou subtropicale optimale et la revue ibérique déconseille la pleine terre dans les sites exposés au gel. Garder le semis hors gel.',
    },
    sources: ['wos-undatus', 'uog-dragon-fruit', 'mdpi-iberia-pitaya'],
  },
  'valeriana-officinalis': {
    frostSafe: true,
    text: {
      en: 'USDA zone 4–9 (−30 °C): a hardy perennial. The seed tolerates light frost while it is dormant and pre-chilling; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 4–9 (−30 °C) : vivace rustique. La graine supporte un gel léger tant qu’elle est dormante et en pré-refroidissement ; dès que la radicule sort, le gel la tue.',
    },
  },
  'rheum-rhabarbarum': {
    frostSafe: true,
    text: {
      en: 'USDA zone 3–8 (−40 to −12 °C): a very cold-hardy perennial that needs winter chill to crop well. The seed tolerates light frost while it is dormant and stratifying; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 3–8 (−40 à −12 °C) : vivace très rustique qui a besoin du froid hivernal pour bien produire. La graine supporte un gel léger tant qu’elle est dormante et en stratification ; dès que la radicule sort, le gel la tue.',
    },
    sources: ['rhs-rhubarb'],
  },
  'marrubium-vulgare': {
    frostSafe: true,
    text: {
      en: 'USDA zone 3–9 (−40 to −6 °C): a very hardy perennial herb. The seed takes cool moist stratification as part of its protocol, so light frost while dormant does it no harm; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 3–9 (−40 à −6 °C) : vivace très rustique. La graine subit une stratification fraîche et humide dans son protocole : un gel léger pendant sa dormance ne lui fait pas de mal ; dès que la radicule sort, le gel la tue.',
    },
    sources: ['ncsu-marrubium'],
  },
  'diospyros-kaki': {
    frostSafe: true,
    text: {
      en: 'USDA zone 7–10 (to about −12 °C for the dormant plant): a warm-temperate tree. The seed takes cool moist stratification as part of its protocol, so light frost while dormant does it no harm; the spring flush and young seedlings are frost-tender.',
      fr: 'Zone USDA 7–10 (jusqu’à environ −12 °C pour la plante au repos) : arbre de climat tempéré chaud. La graine subit une stratification fraîche et humide dans son protocole : un gel léger pendant sa dormance ne lui fait pas de mal ; la pousse de printemps et les jeunes semis craignent le gel.',
    },
    sources: ['ncsu-kaki', 'pfaf-kaki'],
  },
  'eucalyptus-gunnii': {
    frostSafe: false,
    text: {
      en: 'USDA zone 8 (RHS H5, −10 to −15 °C): one of the hardiest eucalypts as a plant, but the seed is non-dormant and needs no cold — keep the sowing frost-free and warm, and protect the young seedlings from frost.',
      fr: 'Zone USDA 8 (RHS H5, −10 à −15 °C) : l’un des eucalyptus les plus rustiques en plante, mais la graine n’est pas dormante et n’a pas besoin de froid — garder le semis hors gel et au chaud, et protéger les jeunes plants du gel.',
    },
    sources: ['rhs-gunnii'],
  },
  'prunus-avium': {
    frostSafe: true,
    text: {
      en: 'USDA zone 4–7: a fully hardy tree. The stones overwinter in the litter and the stratification itself runs at 3–4 °C, so frost while dormant does no harm — the danger is warmth, which induces secondary dormancy; once the radicle emerges, frost kills it.',
      fr: 'Zone USDA 4–7 : arbre pleinement rustique. Les noyaux passent l’hiver dans la litière et la stratification se fait à 3–4 °C : le gel pendant la dormance ne leur fait pas de mal — le danger est la chaleur, qui induit une dormance secondaire ; dès que la radicule sort, le gel la tue.',
    },
    sources: ['wpsm-prunus', 'gardenoracle-avium'],
  },
  'solanum-betaceum': {
    frostSafe: false,
    text: {
      en: 'USDA zone 8–11 (frost-tender, damaged around −2 °C): a warm-temperate subtropical. The seed is never cold-stratified — its dormancy is released by warmth — so keep the sowing frost-free and warm.',
      fr: 'Zone USDA 8–11 (sensible au gel, endommagé vers −2 °C) : subtropical de climat tempéré chaud. La graine n’est jamais stratifiée au froid — sa dormance se lève au chaud — garder le semis hors gel et au chaud.',
    },
    sources: ['pfaf-tamarillo', 'torres2019'],
  },
  'prunus-domestica': {
    frostSafe: true,
    text: {
      en: 'USDA zone 4a–9b: a fully hardy tree. The stones are stratified moist at 3–5 °C for months and fall-sown outdoors before the ground freezes, so light frost is part of the process — but the blossom, the latest of the plums, is still sadly susceptible to spring frosts.',
      fr: 'Zone USDA 4a–9b : arbre pleinement rustique. Les noyaux sont stratifiés à l’humide vers 3–5 °C pendant des mois et semés en pleine terre avant la prise du sol par le gel : un gel léger fait partie du processus — mais la floraison, la plus tardive des pruniers, reste très sensible aux gelées de printemps.',
    },
    sources: ['ncsu-prunus-domestica', 'pfaf-prunus-domestica', 'taso-prunus-domestica'],
  },
  'pinus-halepensis': {
    frostSafe: true,
    text: {
      en: 'Zone 8 (cold-hardiness limit between −12.1 and −6.7 °C, Bannister & Neuner 2001; PFAF “hardy to UK zone 8”). The seeds are non-dormant and, when stored, stratified moist at 4 °C: light frost during sowing/stratification in an unheated cold frame does no harm. Plants are tender when young, fully hardy later; established trees tolerate strong drought.',
      fr: 'Zone 8 (limite de rusticité entre −12,1 et −6,7 °C, Bannister & Neuner 2001 ; PFAF « hardy to UK zone 8 »). Les graines sont non dormantes et, si stockées, stratifiées à l’humide à 4 °C : un gel léger pendant le semis ou la stratification en châssis froid non chauffé ne leur fait pas de mal. Jeunes plants sensibles, puis pleinement rustiques ; les arbres installés tolèrent une forte sécheresse.',
    },
    sources: ['gymnosperm-db', 'pfaf-halepensis'],
  },
  'fagopyrum-esculentum': {
    frostSafe: false,
    text: {
      en: 'USDA zone 3–10: buckwheat is a hardy annual, but it does not tolerate frost during germination or early growth. The seed is non-dormant and germinates in warm soil; sow after the last frost.',
      fr: 'Zone USDA 3–10 : le sarrasin est une annuelle rustique, mais il ne tolère pas le gel pendant la germination ou la jeune croissance. La graine est non dormante et germe dans un sol chaud ; semer après les dernières gelées.',
    },
    sources: ['usda-buckwheat', 'nrcs-buckwheat'],
  },
  'ocimum-basilicum': {
    frostSafe: false,
    text: {
      en: 'Basil is a tender annual: keep the sowing and seedlings frost-free and warm; outdoor sowing waits until nights are consistently above 10 °C.',
      fr: 'Le basilic est une annuelle sensible au gel : garder le semis et les plantules hors gel et au chaud ; semer dehors seulement quand les nuits restent au-dessus de 10 °C.',
    },
    sources: ['rhs-basil'],
  },
  'cornus-mas': {
    frostSafe: true,
    text: {
      en: 'USDA zone 4–8 and UK zone 5: a hardy deciduous shrub, not frost-tender. The stones tolerate the cold stratification; protect young seedlings through their first winter.',
      fr: 'Zone USDA 4–8 et zone UK 5 : un arbuste caduc rustique, non sensible au gel. Les noyaux supportent la stratification froide ; protéger les jeunes plantules pendant leur premier hiver.',
    },
    sources: ['pfaf-cornus-mas', 'wpsm-cornus'],
  },
  'lycium-barbarum': {
    frostSafe: true,
    text: {
      en: 'USDA zone 6–9 and UK zone 7: the seed can be stratified at 5 °C, but young goji plants are grown in a greenhouse for their first winter and need protection from hard frost.',
      fr: 'Zone USDA 6–9 et zone UK 7 : la graine peut être stratifiée à 5 °C, mais les jeunes plants de goji sont élevés en serre pendant leur premier hiver et doivent être protégés des gels forts.',
    },
    sources: ['pfaf-lycium-barbarum', 'wpsm-lycium'],
  },
  'annona-muricata': {
    frostSafe: false,
    text: {
      en: 'USDA zone 10–12: the soursop is a tropical tree, highly frost-sensitive. The seeds are recalcitrant — never freeze or dry them. Keep the sowing warm (above 24 °C) and frost-free.',
      fr: 'Zone USDA 10–12 : le corossolier est un arbre tropical, très sensible au gel. Les graines sont récalcitrantes — ne jamais les congeler ni les sécher. Garder le semis au chaud (au-dessus de 24 °C) et hors gel.',
    },
    sources: ['annona-germination', 'tradewinds-soursop'],
  },
};

/** Each species record plus its frost/hardiness, dormancy recommendation and ecology. */
export const SPECIES = SPECIES_BASE.map((s) => {
  const extra = RECOMMENDATIONS[s.id];
  if (!extra) throw new Error(`missing recommendation for ${s.id}`);
  const hardiness = HARDINESS[s.id];
  if (!hardiness) throw new Error(`missing hardiness for ${s.id}`);
  return { ...s, hardiness, ecology: extra.ecology, recommendation: extra.recommendation };
}).sort((a, b) => a.name.localeCompare(b.name, 'en'));

export const STEPS = [
  {
    title: { en: 'Look at the dispersal unit', fr: 'Regarder l’unité de dispersion' },
    body: {
      en: 'Is it a seed, a winged seed, a stone, a pyrene, a capsule? The cover you see may be a seed coat or the endocarp of a fruit. The distinction decides the treatment: acid and hot water act on seed coats, cracking acts on stones.',
      fr: 'Est-ce une graine, une graine ailée, un noyau, un pyrène, une capsule ? L’enveloppe visible peut être un tégument ou l’endocarpe d’un fruit. La distinction décide du traitement : l’acide et l’eau chaude agissent sur les téguments, le fendage sur les noyaux.',
    },
  },
  {
    title: { en: 'Check that the seed is alive', fr: 'Vérifier que la graine est vivante' },
    body: {
      en: 'Cut a few seeds open: a firm, pale embryo and endosperm suggest life; a hollow, brown or mouldy interior does not. The float test is not reliable — some viable seeds float. A tetrazolium test is the laboratory answer.',
      fr: 'Ouvrir quelques graines : un embryon ferme et clair avec de l’endosperme suggère la vie ; un intérieur creux, brun ou moisi non. Le test de flottaison n’est pas fiable — des graines viables flottent. Le test au tétrazolium est la réponse de laboratoire.',
    },
  },
  {
    title: { en: 'Name the dormancy', fr: 'Nommer la dormance' },
    body: {
      en: 'Non-dormant, physiological, morphophysiological, physical or combinational. If the seed takes up water but does not germinate, think physiological. If water runs off a hard coat, think physical. If the embryo is tiny, think morphological.',
      fr: 'Non dormante, physiologique, morphophysiologique, physique ou combinée. Si la graine absorbe l’eau mais ne germe pas, penser physiologique. Si l’eau ruisselle sur un tégument dur, penser physique. Si l’embryon est minuscule, penser morphologique.',
    },
  },
  {
    title: { en: 'Choose the smallest sufficient treatment', fr: 'Choisir le traitement minimal suffisant' },
    body: {
      en: 'Start with moisture, warmth and time. Add cold only if the species needs it; scarify only if the cover is the barrier; use acid only when hot water or sandpaper fails. A treatment that is too strong kills the embryo.',
      fr: 'Commencer par l’humidité, la chaleur et le temps. Ajouter du froid seulement si l’espèce en a besoin ; scarifier seulement si l’enveloppe est l’obstacle ; utiliser l’acide seulement quand l’eau chaude ou le papier de verre échouent. Un traitement trop fort tue l’embryon.',
    },
  },
  {
    title: { en: 'Stratify moist, not dry', fr: 'Stratifier humide, pas sec' },
    body: {
      en: 'Mix the seed with a damp medium (sand, peat, vermiculite), seal it in a labelled bag and keep it at the stated temperature. “Stratification” in a dry packet in the refrigerator is just cold storage and does not break physiological dormancy.',
      fr: 'Mélanger les graines à un substrat humide (sable, tourbe, vermiculite), fermer dans un sachet étiqueté et garder à la température indiquée. Une « stratification » en sachet sec au réfrigérateur n’est qu’un stockage au froid et ne lève pas la dormance physiologique.',
    },
  },
  {
    title: { en: 'Sow at the right depth', fr: 'Semer à la bonne profondeur' },
    body: {
      en: 'A general rule is 2–3 times the seed’s diameter. Small light-demanding seeds go on the surface and are pressed in, not buried. Tiny seeds should be sown on a fine, levelled, watered surface.',
      fr: 'Une règle générale est 2–3 fois le diamètre de la graine. Les petites graines exigeant la lumière vont en surface et sont pressées, pas enterrées. Les graines minuscules se sèment sur une surface fine, nivelée et arrosée.',
    },
  },
  {
    title: { en: 'Keep moisture and air', fr: 'Maintenir l’humidité et l’air' },
    body: {
      en: 'A cover keeps moisture but must be opened daily, or use a ventilated propagator. Water from below or with a fine spray. Waterlogging and damping-off kill more seedlings than dryness.',
      fr: 'Un couvercle garde l’humidité mais doit être ouvert chaque jour, ou utiliser une mini-serre ventilée. Arroser par le bas ou au pulvérisateur fin. L’excès d’eau et la fonte des semis tuent plus de plantules que la sécheresse.',
    },
  },
  {
    title: { en: 'Give light as soon as the shoot appears', fr: 'Donner de la lumière dès que la tige apparaît' },
    body: {
      en: 'Germination may need darkness, but the seedling needs light at once, or it etiolates. Move it to bright, indirect light and thin or prick out before the roots tangle.',
      fr: 'La germination peut exiger l’obscurité, mais la plantule a besoin de lumière immédiatement, sinon elle s’étiole. La placer à une lumière vive et indirecte, éclaircir ou repiquer avant que les racines s’emmêlent.',
    },
  },
];

export const CONFUSIONS = [
  {
    wrong: { en: 'A hard coat always means physical dormancy.', fr: 'Une enveloppe dure signifie toujours une dormance physique.' },
    right: {
      en: 'No. A hard layer may be the endocarp of the fruit (olive, pistachio, bramble) rather than the seed coat. The treatment may still be scarification, but the botany is different, and the embryo may be dormant as well.',
      fr: 'Non. Une couche dure peut être l’endocarpe du fruit (olive, pistache, ronce) plutôt que le tégument. Le traitement peut rester une scarification, mais la botanique est différente, et l’embryon peut aussi être dormant.',
    },
    src: ['wpsm', 'bask2004'],
  },
  {
    wrong: { en: 'Stratification means putting seeds in the fridge.', fr: 'La stratification, c’est mettre les graines au réfrigérateur.' },
    right: {
      en: 'Only if they are moist, aerated and at 0–5 °C. Dry cold is storage, not stratification, and does not break physiological dormancy.',
      fr: 'Seulement si elles sont humides, aérées et à 0–5 °C. Le froid sec est un stockage, pas une stratification, et ne lève pas la dormance physiologique.',
    },
    src: ['bask2004'],
  },
  {
    wrong: { en: 'GA₃ replaces cold for every seed.', fr: 'Le GA₃ remplace le froid pour toutes les graines.' },
    right: {
      en: 'It partially substitutes for cold in some species, especially after the cover is opened, and does nothing in others. Dose matters; high doses can deform seedlings.',
      fr: 'Il remplace partiellement le froid chez certaines espèces, surtout après ouverture de l’enveloppe, et ne fait rien chez d’autres. La dose compte ; les fortes doses peuvent déformer les plantules.',
    },
    src: ['kucera2005', 'windauer2016'],
  },
  {
    wrong: { en: 'Soaking is the same as scarifying.', fr: 'Le trempage, c’est la même chose que la scarification.' },
    right: {
      en: 'No. Soaking rehydrates and can leach inhibitors; it does not open a waterproof seed coat. A seed that floats after 24 hours may still be viable, and a seed that sinks is not necessarily alive.',
      fr: 'Non. Le trempage réhydrate et peut lessiver des inhibiteurs ; il n’ouvre pas un tégument imperméable. Une graine qui flotte après 24 h peut être viable, et une graine qui coule n’est pas forcément vivante.',
    },
    src: ['wpsm'],
  },
  {
    wrong: { en: 'All seeds need light to germinate.', fr: 'Toutes les graines ont besoin de lumière pour germer.' },
    right: {
      en: 'No. Some need light, some need darkness, many are indifferent. Small seeds of open habitats tend to need light; large seeds and many forest species do not. Read the species, not the rule.',
      fr: 'Non. Certaines ont besoin de lumière, d’autres d’obscurité, beaucoup sont indifférentes. Les petites graines des milieux ouverts tendent à exiger la lumière ; les grosses graines et beaucoup d’espèces forestières non. Lire l’espèce, pas la règle.',
    },
    src: ['bask2004'],
  },
  {
    wrong: { en: 'A seed that has not germinated is dead.', fr: 'Une graine qui n’a pas germé est morte.' },
    right: {
      en: 'It may be dormant, or the treatment may be wrong, or it may need more time. Some Rubus and Prunus seeds germinate over two or three seasons. Check viability before throwing a lot away.',
      fr: 'Elle peut être dormante, ou le traitement inadéquat, ou avoir besoin de plus de temps. Certaines graines de Rubus et de Prunus germent sur deux ou trois saisons. Vérifier la viabilité avant de jeter un lot.',
    },
    src: ['wpsm'],
  },
  {
    wrong: { en: 'Citrus seeds can be dried and kept in the fridge like bean seeds.', fr: 'Les graines d’agrumes peuvent être séchées et gardées au réfrigérateur comme des haricots.' },
    right: {
      en: 'No. Citrus seeds are desiccation-sensitive (recalcitrant to intermediate). Drying below a critical moisture content kills them; sow fresh and keep moist.',
      fr: 'Non. Les graines d’agrumes sont sensibles au dessèchement (récalcitrantes à intermédiaires). Les sécher sous un seuil critique les tue ; semer frais et garder humide.',
    },
    src: ['luro2023', 'saipari1998'],
  },
];

export const CORRECTIONS = [
  {
    title: {
      en: 'DOI checks: identifiers that resolve elsewhere or do not resolve',
      fr: 'Vérification de DOI : identifiants renvoyant ailleurs ou ne se résolvant pas'
    },
    body: {
      en: 'Crossref resolves 10.1016/j.plantsci.2020.110712 to a glycyrrhizin paper, 10.1016/j.fitote.2012.04.012 to a Berberis paper, 10.1016/j.envexpbot.2005.05.003 to a chromium/Vigna paper, 10.1016/j.jaridenv.2012.02.011 to an Owens Valley succession paper and 10.1016/j.scienta.2014.05.010 to a humic-acid paper; 10.1017/S096025852000012X, 10.1186/s12870-015-0563-7 and 10.1071/BT9960017 do not resolve. These identifiers do not document the protocols presented here.',
      fr: 'Crossref associe 10.1016/j.plantsci.2020.110712 à un article sur la glycyrrhizine, 10.1016/j.fitote.2012.04.012 à un article sur Berberis, 10.1016/j.envexpbot.2005.05.003 à un article chrome/Vigna, 10.1016/j.jaridenv.2012.02.011 à une succession dans Owens Valley et 10.1016/j.scienta.2014.05.010 à un article sur les acides humiques ; 10.1017/S096025852000012X, 10.1186/s12870-015-0563-7 et 10.1071/BT9960017 ne se résolvent pas. Ces identifiants ne documentent pas les protocoles présentés ici.'
    }
  },
  {
    title: {
      en: 'Seed-cover composition: no universal layer counts or chemical percentages',
      fr: 'Composition des enveloppes : pas de nombres de couches ou de pourcentages chimiques universels'
    },
    body: {
      en: 'Generic layer counts (2–7), thicknesses (0.1–2 mm) and chemical percentages (lignin 10–70 %, cellulose 20–60 %, waxes, tannins, terpenes) are not retained without a source for the species, and contradictory rows cannot be averaged. For germination, the useful distinction is qualitative: is the cover permeable or not, and is the embryo dormant or not.',
      fr: 'Des nombres génériques de couches (2–7), d’épaisseurs (0,1–2 mm) et de pourcentages chimiques (lignine 10–70 %, cellulose 20–60 %, cires, tanins, terpènes) ne sont pas retenus sans source propre à l’espèce, et des lignes contradictoires ne peuvent pas être moyennées. Pour la germination, la distinction utile est qualitative : l’enveloppe est-elle perméable ou non, et l’embryon est-il dormant ou non.'
    }
  },
  {
    title: {
      en: 'Citrus and Poncirus: developed embryo, no morphological dormancy',
      fr: 'Citrus et Poncirus : embryon développé, pas de dormance morphologique'
    },
    body: {
      en: 'Citrus seeds have a fully developed embryo, are not dormant and are desiccation-sensitive. “Underdeveloped embryo” and morphological dormancy do not apply. The practical rule is fresh seed, no drying and no cold; stratification is unnecessary.',
      fr: 'Les graines d’agrumes ont un embryon complètement formé, ne sont pas dormantes et sont sensibles au dessèchement. « Embryon sous-développé » et dormance morphologique ne s’appliquent pas. La règle pratique est graine fraîche, pas de séchage et pas de froid ; la stratification est inutile.'
    },
    src: [ 'luro2023', 'saipari1998' ]
  },
  {
    title: {
      en: 'Eucalyptus deglupta: no routine scarification, smoke or cold',
      fr: 'Eucalyptus deglupta : pas de scarification, fumée ou froid de routine'
    },
    body: {
      en: 'Most fresh eucalyptus seed needs no pretreatment; the seed is tiny and surface-sown, and light helps. Sandpaper, a 50 °C heat treatment, red light and liquid smoke are not general treatments for this tropical species. Fire-related treatments belong to fire-adapted Australian species, not to this one as a general rule.',
      fr: 'La plupart des graines fraîches d’eucalyptus n’ont besoin d’aucun prétraitement ; la graine est minuscule et se sème en surface, et la lumière aide. Papier de verre, chaleur à 50 °C, lumière rouge et fumée liquide ne sont pas des traitements généraux pour cette espèce tropicale. Les traitements liés au feu concernent des espèces australiennes adaptées au feu, pas celle-ci en règle générale.'
    },
    src: [ 'wpsm', 'cabi-euc' ]
  },
  {
    title: {
      en: 'Pinus: avoid acid, sandpaper and heat shock',
      fr: 'Pinus : éviter acide, papier de verre et choc thermique'
    },
    body: {
      en: 'Pine seeds are not hard-coated. The Woody Plant Seed Manual explicitly does not recommend acid scarification. Sandpaper (grade 120–180), 30–60 minutes of sulfuric acid and a 50–60 °C heat shock can damage the seed. Fresh Pinus sylvestris needs 0 days of cold; stored seed needs 15–90 days of moist cold.',
      fr: 'Les graines de pin ne sont pas à tégument dur. Le Woody Plant Seed Manual déconseille explicitement la scarification acide. Papier de verre (grain 120–180), 30–60 minutes d’acide sulfurique et choc thermique à 50–60 °C peuvent abîmer la graine. Pinus sylvestris frais ne demande aucun jour de froid ; les graines stockées demandent 15–90 jours de froid humide.'
    },
    src: [ 'wpsm' ]
  },
  {
    title: {
      en: 'Olive: crack the stone, then 30 days at 15 °C',
      fr: 'Olivier : fendre le noyau, puis 30 jours à 15 °C'
    },
    body: {
      en: 'The mechanical protocol is to crack or clip the endocarp at the radicle end, soak for 24 hours, then keep at 15 °C for 30 days in the dark. Commercial acid softening uses 24–30 hours, not 10–15 minutes. A generic 4–8 weeks at 4 °C is not the key treatment for this Mediterranean species.',
      fr: 'Le protocole mécanique consiste à fendre ou découper l’endocarpe du côté de la radicule, tremper 24 h, puis maintenir 30 jours à 15 °C à l’obscurité. L’amollissement commercial à l’acide dure 24–30 heures, pas 10–15 minutes. Un traitement générique de 4–8 semaines à 4 °C n’est pas la clé pour cette espèce méditerranéenne.'
    },
    src: [ 'wpsm' ]
  },
  {
    title: {
      en: 'Prunus cerasifera: 4–6 weeks of cold are too short',
      fr: 'Prunus cerasifera : 4–6 semaines de froid sont trop courtes'
    },
    body: {
      en: 'Myrobalan plum has embryo dormancy and a permeable endocarp, not a hard seed coat. The Woody Plant Seed Manual records 2 weeks of warm followed by about 196 days at 1/7 °C (65 % germination), and notes that 2 weeks at 20 °C before chilling promotes germination. A generic 4–6 weeks at 4 °C is too short; autumn sowing or a full winter of cold is the realistic garden treatment.',
      fr: 'Le prunier myrobolan a une dormance embryonnaire et un endocarpe perméable, pas une enveloppe dure. Le Woody Plant Seed Manual rapporte 2 semaines de chaud puis environ 196 jours à 1/7 °C (65 % de germination), et note que 2 semaines à 20 °C avant le froid favorisent la germination. Un traitement générique de 4–6 semaines à 4 °C est trop court ; au jardin, le semis d’automne ou un hiver complet de froid est réaliste.'
    },
    src: [ 'wpsm' ]
  },
  {
    title: {
      en: 'Rubus fruticosus: scarification and cold remain necessary for dormant lots',
      fr: 'Rubus fruticosus : scarification et froid restent nécessaires pour les lots dormants'
    },
    body: {
      en: '“No scarification, no cold” at stable 20–25 °C does not match the evidence for dormant blackberry seed. The Woody Plant Seed Manual describes deep dormancy: acid scarification (blackberry seed tolerates up to several hours) followed by 60–120 days of cold, or mechanical removal of the endocarp; a cohort germinates over 2–3 seasons. GA₃ alone does not replace this.',
      fr: '« Ni scarification ni froid » à 20–25 °C stables ne correspond pas aux données pour les graines de ronce dormantes. Le Woody Plant Seed Manual décrit une dormance profonde : scarification acide (la graine de ronce supporte jusqu’à plusieurs heures) suivie de 60–120 jours de froid, ou retrait mécanique de l’endocarpe ; une cohorte germe sur 2–3 saisons. Le GA₃ seul ne remplace pas cela.'
    },
    src: [ 'wpsm' ]
  },
  {
    title: {
      en: 'Hippophae, Ribes and Schisandra: cold duration and order matter',
      fr: 'Hippophae, Ribes et Schisandra : durée et ordre du froid comptent'
    },
    body: {
      en: 'Hippophae: the manual gives 90 days at 2–5 °C rather than a generic 6–8 weeks at 4 °C. Ribes rubrum and R. uva-crispa have morphophysiological dormancy; generic 6–8 and 8–12 week cold periods do not capture the required sequence, and R. uva-crispa needs a warm phase before a long cold. Schisandra: 8–12 weeks of cold alone are insufficient; the embryo needs a warm phase first (about 30 days at 15–20 °C), then 30–90 days of cold, with GA₃ after the cold.',
      fr: 'Hippophae : le manuel donne 90 jours à 2–5 °C plutôt qu’un traitement générique de 6–8 semaines à 4 °C. Ribes rubrum et R. uva-crispa ont une dormance morphophysiologique ; les périodes génériques de 6–8 et 8–12 semaines ne rendent pas compte de la séquence requise, et R. uva-crispa a besoin d’une phase chaude avant un froid long. Schisandra : 8–12 semaines de froid seul ne suffisent pas ; l’embryon a d’abord besoin d’une phase chaude (environ 30 jours à 15–20 °C), puis de 30–90 jours de froid, avec du GA₃ après le froid.'
    },
    src: [ 'wpsm', 'ribes2020', 'zhang1999' ]
  },
  {
    title: {
      en: 'Universal 72-hour soaks, red light and smoke are not general treatments',
      fr: 'Les trempages universels de 72 h, la lumière rouge et la fumée ne sont pas des traitements généraux'
    },
    body: {
      en: 'A universal 72-hour soak at 30 °C, red light at 660 nm and liquid smoke are not general treatments. Soaking recalcitrant seeds for days is harmful; red light and smoke are species-specific cues. Treatments are attached to the species that have evidence for them.',
      fr: 'Un trempage universel de 72 h à 30 °C, une lumière rouge à 660 nm et la fumée liquide ne sont pas des traitements généraux. Faire tremper des graines récalcitrantes pendant des jours est nocif ; la lumière rouge et la fumée sont des signaux propres à certaines espèces. Les traitements sont rattachés aux espèces pour lesquelles il existe des données.'
    },
    src: [ 'luro2023', 'wpsm' ]
  },
  {
    title: {
      en: 'The 3 % H₂O₂ “disinfection” citation does not resolve',
      fr: 'La citation du bain de H₂O₂ à 3 % ne se résout pas'
    },
    body: {
      en: 'A 5-minute dip in 3 % hydrogen peroxide as a disinfection step cites Blom et al. (1992), DOI 10.1094/Phyto-82-1085, which Crossref does not return. Even as nursery practice, a disinfectant is not a dormancy treatment: it does not replace fresh seed for citrus.',
      fr: 'Un bain de 5 minutes dans du peroxyde d’hydrogène à 3 % comme désinfection cite Blom et al. (1992), DOI 10.1094/Phyto-82-1085, que Crossref ne renvoie pas. Même comme pratique de pépinière, un désinfectant n’est pas un traitement de dormance : il ne remplace pas la graine fraîche chez les agrumes.'
    },
    src: [ 'luro2023' ]
  }
];
