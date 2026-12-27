// Ordered, concise protocol views derived from the sourced records in data.js,
// recommendations.js and vendor-data.js. The full texts remain in those files
// and are shown in each species' discussion. Alternatives are choices, not
// steps to add together. `hypothetical` marks an inference, a transfer from a
// neighbouring taxon, or a source that does not specify the order/dose.

const b = (fr, en) => ({ fr, en });
const st = (id, status, fr, en, route = null, sources = []) => ({
  id, status, detail: b(fr, en), route, sources,
});
const sow = (fr, en, status = 'required') => st('sow', status, fr, en);

export const STEP_LABELS = {
  clean: b('Nettoyer / préparer', 'Clean / prepare'),
  mechanical: b('Scarification mécanique', 'Mechanical scarification'),
  acid: b('Scarification acide', 'Acid scarification'),
  hotwater: b('Eau chaude', 'Hot water'),
  soak: b('Trempage', 'Soaking'),
  ga: b('GA₃', 'GA₃'),
  warm: b('Phase chaude humide', 'Warm moist phase'),
  cold: b('Froid humide / stratification', 'Moist cold / stratification'),
  storage: b('Stockage expérimental', 'Experimental storage'),
  cool: b('Phase fraîche humide', 'Cool moist phase'),
  cycle: b('Alternance thermique', 'Temperature alternation'),
  dry: b('Stockage sec / mûrissement', 'Dry storage / after-ripening'),
  smoke: b('Eau de fumée / karrikine', 'Smoke water / karrikin'),
  fresh: b('Graine fraîche / semis immédiat', 'Fresh seed / immediate sowing'),
  light: b('Lumière', 'Light'),
  sow: b('Semis et germination', 'Sowing and germination'),
};

export const STEP_STATUS = {
  required: b('Requis', 'Required'),
  optional: b('Facultatif', 'Optional'),
  alternative: b('Variante', 'Alternative'),
  hypothetical: b('Hypothétique / à vérifier', 'Hypothetical / verify'),
  avoid: b('À éviter / inutile', 'Avoid / unnecessary'),
};

export const PROTOCOL_STEPS = {
  'acacia-baileyana': [
    st('mechanical', 'alternative', 'Entailler à la lime ou au papier de verre, loin de l’embryon.', 'Nick with a file or sandpaper, away from the embryo.'),
    st('acid', 'optional', 'Solution de repli, avec gants et lunettes.', 'Fallback only, with gloves and goggles.'),
    st('hotwater', 'alternative', 'Verser de l’eau à 80–100 °C (90–100 °C dans le manuel), puis couper le feu.', 'Pour water at 80–100 °C (90–100 °C in the manual), then remove the heat.'),
    st('soak', 'optional', '12–24 h après l’eau chaude ; 60 min à 80 °C dans l’essai de Park & Cho.', '12–24 h after hot water; 60 min at 80 °C in the Park & Cho trial.'),
    sow('Environ 5 mm ; 20–30 °C ; germination en 1–3 semaines.', 'About 5 mm deep; 20–30 °C; germination in 1–3 weeks.'),
  ],
  'actinidia-chinensis': [
    st('cold', 'required', '3–5 semaines à 2–5 °C, à l’humide.', '3–5 weeks at 2–5 °C, moist.'),
    st('ga', 'alternative', 'Trempage d’1 jour : substitut partiel du froid dans certains essais, pas une étape à ajouter automatiquement.', 'One-day soak: a partial cold substitute in some trials, not an automatic extra step.'),
    sow('Surface, à peine couverte ; 20/30 °C alternés ; plusieurs semaines.', 'Surface, barely covered; alternating 20/30 °C; several weeks.'),
  ],
  'actinidia-deliciosa': [
    st('cold', 'required', 'Au moins 3 semaines à 2–5 °C (3–5 semaines dans les autres sources), à l’humide.', 'At least 3 weeks at 2–5 °C (3–5 weeks in other sources), moist.'),
    st('ga', 'alternative', 'Trempage d’1 jour : peut remplacer le froid dans certains essais.', 'One-day soak: can replace cold in some trials.'),
    sow('Surface sur terreà l’humide ; 20/30 °C alternés ; le rouge lointain (ombre) inhibe.', 'Surface on moist compost; alternating 20/30 °C; far-red light (shade) inhibits.'),
  ],
  'annona-muricata': [
    st('clean', 'required', 'Retirer toute la pulpe, qui contient des inhibiteurs ; utiliser des graines fraîches et ne jamais les sécher ni les congeler.', 'Remove all pulp, which contains inhibitors; use fresh seed and never dry or freeze it.'),
    st('hotwater', 'alternative', 'Eau tiède à 40–50 °C pendant 20–24 h pour ramollir le tégument.', 'Warm water at 40–50 °C for 20–24 h to soften the coat.'),
    st('mechanical', 'alternative', 'Entailler le tégument loin de l’embryon, à la place du trempage chaud.', 'Nick the coat away from the embryo instead of the warm soak.'),
    st('ga', 'optional', '1 000 mg/L pendant 48 h pour accélérer ; la source ne précise pas si cela remplace ou suit les 20–24 h dans l’eau.', '1,000 mg/L for 48 h to speed germination; the source does not say whether this replaces or follows the 20–24 h water soak.'),
    sow('Environ 1 cm, substrat drainant ; au-dessus de 24 °C ; 2–4 semaines, jusqu’à 2–3 mois si les conditions sont sous-optimales.', 'About 1 cm deep in draining substrate; above 24 °C; 2–4 weeks, up to 2–3 months under suboptimal conditions.'),
  ],
  'citrus-sinensis': [
    st('fresh', 'required', 'Extraire d’un fruit mûr, rincer la pulpe et semer aussitôt ; ne jamais sécher.', 'Extract from a ripe fruit, rinse off the pulp and sow at once; never dry.'),
    st('mechanical', 'avoid', 'Scarification inutile et potentiellement mortelle.', 'Scarification is useless and can kill the seed.'),
    st('cold', 'avoid', 'Pas de stratification froide ni de stockage au froid.', 'No cold stratification or cold storage.'),
    sow('1–2 cm ; 25–30 °C ; garder humide ; 2–4 semaines.', '1–2 cm deep; 25–30 °C; keep moist; 2–4 weeks.'),
  ],
  'cornus-mas': [
    st('clean', 'required', 'Nettoyer les noyaux de la chair du fruit.', 'Clean the stones of all fruit flesh.'),
    st('fresh', 'alternative', 'Semis en automne de noyaux frais.', 'Autumn sowing of fresh stones.'),
    st('warm', 'required', 'Voie USDA pour C. mas : 18 semaines à 15/25 °C alternés sur cycles de 24 h.', 'USDA route for C. mas: 18 weeks at alternating 15/25 °C on 24 h cycles.'),
    st('cold', 'required', 'Puis 15–18 semaines à 3 °C, ou jusqu’à la première germination.', 'Then 15–18 weeks at 3 °C, or until first germination.'),
    st('cold', 'alternative', 'Pour les graines stockées : souvent 3–4 mois de froid (PFAF) ; germination parfois après 18 mois ou plus.', 'For stored seed: often 3–4 months of cold (PFAF); germination may take 18 months or more.'),
    sow('Environ 6–13 mm ; tests à 30/20 °C alternés ; levée parfois au deuxième printemps.', 'About 6–13 mm deep; tests at alternating 30/20 °C; emergence sometimes in the second spring.'),
  ],
  'corymbia-citriodora': [
    st('fresh', 'required', 'Graines fraîches, sans prétraitement.', 'Fresh seed, with no pretreatment.'),
    st('mechanical', 'avoid', 'Scarification non requise.', 'Scarification is not required.'),
    st('hotwater', 'avoid', 'Eau chaude non requise.', 'Hot water is not required.'),
    st('cold', 'avoid', 'Froid non requis selon les sources australiennes ; des conseils de trempage ou de froid circulent néanmoins.', 'Cold is not required in Australian sources, although soaking or cold advice circulates.'),
    sow('Surface, à peine couverte ; 18–25 °C ; lumière bénéfique ; 10–28 jours, souvent irrégulier.', 'Surface, barely covered; 18–25 °C; light beneficial; 10–28 days, often uneven.'),
  ],
  'diospyros-kaki': [
    st('fresh', 'required', 'Extraire de fruits bien mûrs, laver et semer immédiatement ; ne jamais laisser sécher.', 'Extract from fully ripe fruit, wash and sow immediately; never allow to dry.'),
    st('soak', 'alternative', 'Une semaine au frais, puis semis au chaud : 71 % dans un essai bhoutanais.', 'One week cool, then warm sowing: 71% in a Bhutanese trial.'),
    st('cold', 'alternative', '30 jours à 5 °C : 58–77 % ; 60 ou 90 jours sans gain significatif.', '30 days at 5 °C: 58–77%; 60 or 90 days gave no significant gain.'),
    st('ga', 'hypothetical', 'Le résultat à 500 ppm concerne D. lotus, pas D. kaki : toute transposition au kaki est hypothétique.', 'The 500 ppm result concerns D. lotus, not D. kaki: transfer to kaki is hypothetical.'),
    sow('Au chaud après le traitement ; 20–30 °C alternés conviennent au genre ; première levée 30–40 jours, jusqu’à 1–6 mois.', 'Warm after treatment; alternating 20–30 °C suits the genus; first emergence at 30–40 days, up to 1–6 months.'),
  ],
  'eucalyptus-alpina': [
    st('fresh', 'hypothetical', 'Voie non dormante inférée du cas général des eucalyptus ; hybride dont la parenté exacte n’est pas résolue.', 'Non-dormant route inferred from eucalypts generally; the hybrid’s exact parentage is unresolved.'),
    sow('Surface sur substrat fin stérile, presser ; 18–25 °C, humide, lumière bénéfique ; 1–3 semaines. Protocole lui aussi inféré.', 'Surface on fine sterile substrate, press in; 18–25 °C, moist, light beneficial; 1–3 weeks. This protocol is also inferred.', 'hypothetical'),
  ],
  'eucalyptus-deglupta': [
    st('fresh', 'required', 'Graines fraîches, sans prétraitement.', 'Fresh seed, with no pretreatment.'),
    st('mechanical', 'avoid', 'Scarification non requise pour cette espèce tropicale.', 'Scarification is not required for this tropical species.'),
    st('smoke', 'avoid', 'Fumée non requise.', 'Smoke is not required.'),
    st('cold', 'avoid', 'Froid non requis.', 'Cold is not required.'),
    sow('Surface sur substrat fin stérile, presser sans enterrer ; 18–25 °C (18–20 °C semencier ; 25–30 °C dans certains essais) ; lumière bénéfique ; 1–3 semaines, souvent 2–4.', 'Surface on fine sterile substrate, press in without burying; 18–25 °C (18–20 °C vendor; 25–30 °C in some trials); light beneficial; 1–3 weeks, often 2–4.'),
  ],
  'eucalyptus-gamophylla': [
    st('fresh', 'required', 'Graines fraîches non dormantes.', 'Fresh, non-dormant seed.'),
    st('smoke', 'avoid', 'Ni fumée ni traitement par le feu requis pour ce mallee désertique.', 'Neither smoke nor fire treatment is required for this desert mallee.'),
    st('mechanical', 'avoid', 'Pas de scarification requise.', 'No scarification required.'),
    sow('Surface sur substrat fin stérile, presser ; 18–25 °C, chaud et humide, lumière bénéfique ; 1–3 semaines.', 'Surface on fine sterile substrate, press in; 18–25 °C, warm and moist, light beneficial; 1–3 weeks.'),
  ],
  'eucalyptus-grandis': [
    st('fresh', 'required', 'Graines fraîches, sans prétraitement.', 'Fresh seed, with no pretreatment.'),
    st('mechanical', 'avoid', 'Scarification non requise.', 'Scarification is not required.'),
    st('cold', 'avoid', 'Stratification non requise.', 'Stratification is not required.'),
    sow('Surface, couverte d’au plus environ 3 mm de sable fin ou de vermiculite ; 18–25 °C ; première levée 7–10 jours, complète en 3–4 semaines ; lumière non strictement nécessaire.', 'Surface, covered with at most about 3 mm of fine sand or vermiculite; 18–25 °C; first emergence at 7–10 days, complete in 3–4 weeks; light not strictly required.'),
  ],
  'eucalyptus-gunnii': [
    st('smoke', 'optional', 'Trempage bref dans de l’eau de fumée diluée, ou solution de karrikine, surtout pour graines âgées ou stockées dans la canopée.', 'Brief soak in diluted smoke water, or karrikin solution, especially for aged or canopy-stored seed.'),
    st('mechanical', 'avoid', 'Scarification non requise.', 'Scarification is not required.'),
    st('cold', 'avoid', 'Stratification froide non requise.', 'Cold stratification is not required.'),
    sow('Surface sur substrat léger drainant, presser ; au plus 1–2 mm de sable ; 18–24 °C à la lumière ; quelques semaines.', 'Surface on light draining substrate, press in; at most 1–2 mm of sand; 18–24 °C in light; a few weeks.'),
  ],
  'eucalyptus-tereticornis': [
    st('fresh', 'required', 'Graines fraîches non dormantes ; l’âge et la conservation comptent plus qu’un traitement.', 'Fresh, non-dormant seed; age and storage matter more than treatment.'),
    st('mechanical', 'avoid', 'Scarification non requise.', 'Scarification is not required.'),
    st('cold', 'avoid', 'Froid non requis.', 'Cold is not required.'),
    st('smoke', 'avoid', 'Fumée non requise.', 'Smoke is not required.'),
    sow('Surface sur substrat fin stérile, presser ; 18–24 °C, chaud et humide, lumière bénéfique ; 1–3 semaines.', 'Surface on fine sterile substrate, press in; 18–24 °C, warm and moist, light beneficial; 1–3 weeks.'),
  ],
  'eucalyptus-viminalis-subsp-cygnetensis': [
    st('fresh', 'hypothetical', 'Graines fraîches par transfert de E. viminalis au niveau espèce à cette sous-espèce.', 'Fresh seed by transfer from E. viminalis at species level to this subspecies.'),
    st('mechanical', 'avoid', 'Aucun prétraitement dans le protocole transféré.', 'No pretreatment in the transferred protocol.'),
    sow('Surface sur substrat fin stérile, presser ; 18–25 °C, chaud et humide ; la lumière aide sans être une exigence stricte ; 1–3 semaines. Protocole transféré de E. viminalis.', 'Surface on fine sterile substrate, press in; 18–25 °C, warm and moist; light helps but is not a strict requirement; 1–3 weeks. Protocol transferred from E. viminalis.', 'hypothetical'),
  ],
  'fagopyrum-esculentum': [
    st('soak', 'optional', 'Eau tiède vers 40 °C pendant 10 min pour accélérer et uniformiser ; aucun prétraitement n’est nécessaire.', 'Warm water at about 40 °C for 10 min to speed and even germination; no pretreatment is needed.'),
    sow('1–3 cm dans un sol humide drainé ; 20–30 °C ; 3–5 jours dans des conditions optimales ; éviter un sol froid et humide sous 10 °C.', '1–3 cm deep in moist drained soil; 20–30 °C; 3–5 days under optimal conditions; avoid cold wet soil below 10 °C.'),
  ],
  'hippophae-rhamnoides': [
    st('soak', 'optional', '24 h avant le froid ; peut raccourcir le besoin de froid.', '24 h before cold; can shorten the cold requirement.'),
    st('ga', 'hypothetical', 'Peut raccourcir le froid en association avec le trempage ; la source ne précise pas le moment exact ni la dose ici.', 'Can shorten cold when combined with soaking; the source gives neither exact timing nor dose here.'),
    st('cold', 'required', '90 jours à 2–5 °C dans le manuel ; 2–3 mois à 3–5 °C chez Semences du Puy ; autres conseils : 4–6 ou 6–12 semaines.', '90 days at 2–5 °C in the manual; 2–3 months at 3–5 °C at Semences du Puy; other advice: 4–6 or 6–12 weeks.'),
    st('fresh', 'alternative', 'Semis frais en automne, avec environ 15 jours de froid naturel.', 'Fresh autumn sowing, with about 15 days of natural cold.'),
    sow('Environ 6 mm ; 20/30 °C ou 20/25 °C après le froid ; lumière légèrement bénéfique ; 2–4 semaines.', 'About 6 mm deep; 20/30 °C or 20/25 °C after cold; light slightly beneficial; 2–4 weeks.'),
  ],
  'lycium-barbarum': [
    st('clean', 'required', 'Retirer la pulpe.', 'Remove the pulp.'),
    st('fresh', 'alternative', 'Semis frais en automne ; certains lots germent bien sans aucun prétraitement.', 'Fresh autumn sowing; some lots germinate well with no pretreatment.'),
    st('cold', 'optional', 'Seulement pour les lots réactifs : 60–120 jours à 5 °C dans du sable humide.', 'Only for responsive lots: 60–120 days at 5 °C in moist sand.'),
    sow('Au printemps après stratification, recouvrir d’environ 6 mm ; tests à 30/20 °C alternés pendant 30–40 jours.', 'In spring after stratification, cover with about 6 mm; tests at alternating 30/20 °C for 30–40 days.'),
  ],
  'marrubium-vulgare': [
    st('cold', 'optional', '4–8 semaines vers 2 °C selon le lot ; beaucoup de lots australiens germent à 84–100 % sans froid.', '4–8 weeks at about 2 °C depending on the lot; many Australian lots germinate at 84–100% without cold.'),
    st('cycle', 'alternative', 'Sans stratification : températures fortement alternées, avec une amplitude diurne d’au moins 15 °C.', 'Without stratification: strongly alternating temperatures, with a diurnal amplitude of at least 15 °C.'),
    sow('Surface à 0,5 cm au maximum ; 25/20 °C alternés ou 25 °C constants ; lumière facultative mais accélère ; environ 4 jours à 2 semaines.', 'Surface to at most 0.5 cm; alternating 25/20 °C or constant 25 °C; light optional but speeds germination; about 4 days to 2 weeks.'),
  ],
  'nyctanthes-arbor-tristis': [
    st('soak', 'optional', 'Un court trempage préalable peut faciliter le retrait du mucilage ; durée non chiffrée.', 'A short preliminary soak can ease mucilage removal; duration not quantified.'),
    st('clean', 'required', 'Dégager la graine du fruit et retirer le mucilage.', 'Remove the seed from the fruit and remove the mucilage.'),
    st('soak', 'required', 'Puis tremper 12–24 h dans de l’eau froide avant le semis.', 'Then soak for 12–24 h in cold water before sowing.'),
    st('cold', 'avoid', 'Pas de stratification : le froid ralentit la germination.', 'No stratification: cold slows germination.'),
    sow('Environ 1 cm ; 25–30 °C, optimum 30 °C ; graines fraîches de préférence ; 1–4 semaines.', 'About 1 cm deep; 25–30 °C, optimum 30 °C; preferably fresh seed; 1–4 weeks.'),
  ],
  'ocimum-basilicum': [
    st('cold', 'avoid', 'Aucune stratification froide recommandée.', 'No cold stratification recommended.'),
    sow('Semer finement en surface, sans recouvrir, sur substrat humide drainant ; environ 20 °C ; garder à la lumière vive et hors gel ; germination de plusieurs jours à plusieurs semaines, plus lente sous 20 °C.', 'Sow finely on the surface, without covering, on moist draining substrate; about 20 °C; keep in bright light and frost-free; germination takes several days to several weeks and is slower below 20 °C.'),
  ],
  'olea-europaea': [
    st('mechanical', 'required', 'Fendre ou découper l’endocarpe du côté de la radicule sans toucher l’embryon.', 'Crack or clip the endocarp at the radicle end without touching the embryo.'),
    st('soak', 'required', 'Voie manuelle : tremper 24 h.', 'Manual route: soak for 24 h.'),
    st('cool', 'required', 'Puis 30 jours à 15 °C, humide et à l’obscurité.', 'Then 30 days at 15 °C, moist and dark.'),
    st('soak', 'alternative', 'Variante au jardin, à la place des 24 h : trempage de 72 h.', 'Garden alternative, instead of 24 h: soak for 72 h.'),
    st('cold', 'alternative', 'Puis 2–6 mois à 3–5 °C dans la variante au jardin.', 'Then 2–6 months at 3–5 °C in the garden alternative.'),
    sow('2–3 fois le diamètre du noyau ; 21–27 °C avec chaleur de fond ; 1–3 mois.', '2–3 times the stone’s diameter deep; 21–27 °C with bottom heat; 1–3 months.'),
  ],
  'paulownia-elongata': [
    st('fresh', 'alternative', 'Semis de graines fraîches sans stratification possible, avec un départ plus lent.', 'Fresh seed can be sown without stratification, with slower initial growth.'),
    st('cold', 'optional', 'Pour graines fraîches : environ 30 jours à 4 °C.', 'For fresh seed: about 30 days at 4 °C.'),
    st('dry', 'alternative', 'Environ 165 jours de stockage sec lèvent aussi la dormance non profonde.', 'About 165 days of dry storage also breaks shallow dormancy.'),
    st('ga', 'hypothetical', 'Le GA₃ lève la dormance dans Liu et al. (2017), mais la fiche ne donne ni dose ni moment d’application.', 'GA₃ breaks dormancy in Liu et al. (2017), but the record gives neither dose nor application timing.'),
    sow('Surface, presser sans couvrir ; 18–25 °C, optimum 25 °C, humide ; lumière indispensable ; 2–4 semaines.', 'Surface, press in without covering; 18–25 °C, optimum 25 °C, moist; light essential; 2–4 weeks.'),
  ],
  'pinus-halepensis': [
    st('fresh', 'required', 'Graines fraîches ou bien conservées : aucun prétraitement ; semer dès maturité (avril) ou en fin d’hiver.', 'Fresh or well-stored seed: no pretreatment; sow at maturity (April) or in late winter.'),
    st('cold', 'avoid', 'La stratification des graines fraîches inhibe leur germination selon Thanos & Skordilis.', 'Stratifying fresh seed inhibits germination according to Thanos & Skordilis.'),
    st('cold', 'optional', 'Pour graines stockées seulement : 6 semaines à 4 °C peuvent améliorer la germination (PFAF).', 'For stored seed only: 6 weeks at 4 °C may improve germination (PFAF).'),
    sow('Pots individuels en châssis froid ; optimum 20 °C constants à l’obscurité, régime alterné extérieur équivalent (87–90 %) ; jour ou rouge favorable, far-rouge inhibiteur ; profondeur non sourcée.', 'Individual pots in a cold frame; optimum constant 20 °C in darkness, outdoor-type alternation equivalent (87–90%); daylight or red light favourable, far-red inhibitory; depth not sourced.'),
  ],
  'pistacia-terebinthus': [
    st('mechanical', 'alternative', 'Retirer l’endocarpe (décortiquer) : étape décisive.', 'Remove the endocarp (shell): the decisive step.'),
    st('acid', 'alternative', 'Scarifier à l’acide sulfurique à la place du décorticage.', 'Scarify with sulfuric acid instead of shelling.'),
    st('ga', 'optional', 'Facultatif ; ne remplace pas l’ouverture de la coque et son moment exact n’est pas précisé.', 'Optional; does not replace opening the shell, and its exact timing is not specified.'),
    st('cold', 'required', 'Puis 50 jours à 4 °C dans le manuel (3–5 °C dans la recommandation), humide.', 'Then 50 days at 4 °C in the manual (3–5 °C in the recommendation), moist.'),
    sow('1–2 cm ; 20–25 °C ; 3–6 semaines après le froid.', '1–2 cm deep; 20–25 °C; 3–6 weeks after cold.'),
  ],
  'pistacia-vera': [
    st('mechanical', 'required', 'Décortiquer, retirer l’endocarpe : étape décisive.', 'Shell and remove the endocarp: the decisive step.'),
    st('soak', 'optional', 'Semences du Puy : 24 h avant le froid.', 'Semences du Puy: 24 h before cold.'),
    st('ga', 'optional', 'Facultatif ; ne compense pas une coque intacte et son moment exact n’est pas précisé.', 'Optional; does not compensate for an intact shell, and its exact timing is not specified.'),
    st('cold', 'required', 'Environ 1 mois à 3–5 °C, humide.', 'About 1 month at 3–5 °C, moist.'),
    sow('1–2 cm ; 20–25 °C ; 3–6 semaines après le froid.', '1–2 cm deep; 20–25 °C; 3–6 weeks after cold.'),
  ],
  'poncirus-trifoliata': [
    st('fresh', 'required', 'Graines fraîches d’un fruit mûr, rincées et encore humides ; semer aussitôt, ne pas sécher.', 'Fresh seed from a ripe fruit, rinsed and still moist; sow at once and do not dry.'),
    st('mechanical', 'avoid', 'Pas de scarification.', 'No scarification.'),
    st('cold', 'avoid', 'Pas de stratification de 4–6 semaines ni de stockage au froid.', 'No 4–6 week stratification or cold storage.'),
    sow('1–2 cm ; 20–25 °C, jusqu’à 25–30 °C ; chaud et humide ; 2–4 semaines.', '1–2 cm deep; 20–25 °C, up to 25–30 °C; warm and moist; 2–4 weeks.'),
  ],
  'prunus-avium': [
    st('clean', 'required', 'Nettoyer les noyaux de fruits mûrs.', 'Clean stones from ripe fruit.'),
    st('soak', 'required', 'Tremper 24 h.', 'Soak for 24 h.'),
    st('mechanical', 'optional', 'Fendre le noyau sans abîmer la graine fragile ; la fiche ne fixe pas le moment exact de cette voie.', 'Crack the stone without damaging the fragile seed; the record does not fix the exact timing of this route.'),
    st('acid', 'avoid', 'Aucun avantage démontré de la scarification acide chez Prunus.', 'Acid scarification has shown no advantage in Prunus.'),
    st('cold', 'required', '90–120 jours à 3–4 °C, humide ; 120 jours pour dépasser 90 %.', '90–120 days at 3–4 °C, moist; 120 days to exceed 90%.'),
    st('warm', 'alternative', 'Cycle chaud–froid documenté : 2 semaines à 20 °C, puis 8 à 3 °C ; l’unité de durée de « 8 » n’est pas précisée dans la fiche disponible.', 'Documented warm–cold cycle: 2 weeks at 20 °C, then 8 at 3 °C; the duration unit for “8” is not specified in the available record.'),
    st('warm', 'alternative', 'Puis 2 à 25 °C dans ce cycle ; l’unité de durée de « 2 » n’est pas précisée non plus.', 'Then 2 at 25 °C in that cycle; the duration unit for “2” is not specified either.'),
    st('cold', 'alternative', 'Puis poursuivre le froid jusqu’à la fin ; ne jamais réchauffer le lot avant la fin.', 'Then continue cold until the end; never warm the lot before completion.'),
    st('ga', 'optional', '500 ppm sur graines décortiquées après 120 jours de froid : environ 80 %.', '500 ppm on shelled seed after 120 days of cold: about 80%.'),
    sow('Environ 1 cm ; semis d’automne sous 10 cm de paille, ou noyaux stratifiés au printemps ; 18–22 °C pour les tests.', 'About 1 cm deep; autumn sowing under 10 cm of straw, or stratified stones in spring; 18–22 °C for tests.'),
  ],
  'prunus-cerasifera': [
    st('warm', 'required', '1–2 semaines à 20 °C dans le manuel ; 1–2 mois chez le semencier cité.', '1–2 weeks at 20 °C in the manual; 1–2 months at the cited seed vendor.'),
    st('cold', 'required', 'Puis 3–6 mois à 3–5 °C ; environ 196 jours à 1/7 °C dans le WPSM, ou 3–4 mois chez le semencier.', 'Then 3–6 months at 3–5 °C; about 196 days at 1/7 °C in WPSM, or 3–4 months at the vendor.'),
    st('mechanical', 'optional', 'Fendre n’est pas nécessaire, l’endocarpe étant perméable, mais peut accélérer.', 'Cracking is unnecessary because the endocarp is permeable, but may speed germination.'),
    st('ga', 'hypothetical', 'GA₃ figure parmi les traitements de la fiche, sans dose ni moment détaillés dans les sources principales.', 'GA₃ appears among the record’s treatments, without dose or timing detailed in the main sources.'),
    st('fresh', 'alternative', 'Semis des noyaux dehors en automne.', 'Sow stones outdoors in autumn.'),
    sow('2–3 cm ; 15–25 °C après le froid ; 2–6 semaines.', '2–3 cm deep; 15–25 °C after cold; 2–6 weeks.'),
  ],
  'prunus-domestica': [
    st('soak', 'required', 'Tremper et frotter au tamis pour retirer toute la pulpe.', 'Soak and rub through a sieve to remove all pulp.'),
    st('clean', 'required', 'Finir le nettoyage ; écarter les fruits atteints de moniliose et éviter une fermentation trop chaude ou trop longue.', 'Finish cleaning; discard monilia-infected fruit and avoid fermentation that is too hot or too long.'),
    st('warm', 'required', '2 semaines (14 jours) à 20 °C avant le froid.', '2 weeks (14 days) at 20 °C before cold.'),
    st('mechanical', 'optional', 'Retirer l’endocarpe seulement pour la voie GA : le GA ne remplace une partie du froid que sur graines décortiquées.', 'Remove the endocarp only for the GA route: GA replaces part of the cold requirement only on shelled seed.'),
    st('ga', 'hypothetical', 'Remplacement partiel de la stratification seulement après décorticage ; dose et calendrier exacts non précisés dans la fiche.', 'Partial replacement of stratification only after shelling; exact dose and schedule are not specified in the record.'),
    st('cold', 'required', '189 jours à 3 °C dans le calendrier de Suszka, ou 3–5 °C jusqu’à la fente et la sortie des radicules ; PFAF : 2–3 mois, lots lents jusqu’à 18 mois.', '189 days at 3 °C in Suszka’s schedule, or 3–5 °C until splitting and radicle emergence; PFAF: 2–3 months, slow lots up to 18 months.'),
    st('warm', 'avoid', 'Ne pas interrompre le froid par une phase chaude : induction d’une dormance secondaire.', 'Do not interrupt cold with a warm phase: this induces secondary dormancy.'),
    sow('Noyaux non traités en automne sous 10 cm de paille, ou stratifiés très tôt au printemps ; environ 1 cm ; protéger des rongeurs.', 'Untreated stones in autumn under 10 cm of straw, or stratified stones very early in spring; about 1 cm deep; protect from rodents.'),
  ],
  'rheum-rhabarbarum': [
    st('fresh', 'alternative', 'Semer la graine fraîche sans froid.', 'Sow fresh seed without cold.'),
    st('dry', 'alternative', 'Le mûrissement à sec lève aussi la dormance : une graine plus ancienne conservée sèche peut germer sans froid.', 'Dry after-ripening also breaks dormancy: older dry-stored seed can germinate without cold.'),
    st('cold', 'optional', '2–4 semaines à 2–5 °C, humide.', '2–4 weeks at 2–5 °C, moist.'),
    st('ga', 'hypothetical', 'Peut remplacer le froid dans les essais sur Rheum alpins ; la transposition à R. rhabarbarum reste hypothétique.', 'Can replace cold in trials on alpine Rheum; transfer to R. rhabarbarum remains hypothetical.'),
    sow('Environ 1 cm ; 15–20 °C ; 2–3 semaines ; lumière sans effet notable.', 'About 1 cm deep; 15–20 °C; 2–3 weeks; light has no notable effect.'),
  ],
  'ribes-rubrum': [
    st('warm', 'optional', 'Une phase chaude avant le froid peut aider.', 'A warm phase before cold can help.'),
    st('mechanical', 'optional', 'Pour les lots dormants, protocole de type ISTA : entailler le tégument avant le pré-refroidissement.', 'For dormant lots, ISTA-type protocol: nick the coat before pre-chilling.'),
    st('cold', 'required', '2–4 mois à 0–5 °C ; pré-refroidissement ISTA à 3–5 °C.', '2–4 months at 0–5 °C; ISTA pre-chilling at 3–5 °C.'),
    st('cycle', 'optional', 'Voie ISTA ensuite : alternance 24/4 °C pendant 6–8 semaines.', 'ISTA route next: alternating 24/4 °C for 6–8 weeks.'),
    st('ga', 'optional', 'Après le froid, peut améliorer l’uniformité.', 'After cold, can improve uniformity.'),
    st('acid', 'avoid', 'La scarification acide a échoué dans le protocole cité.', 'Acid scarification failed in the cited protocol.'),
    sow('Surface, à peine couverte ; 15–20 °C à la lumière ; 2–6 semaines après le froid.', 'Surface, barely covered; 15–20 °C in light; 2–6 weeks after cold.'),
  ],
  'ribes-uva-crispa': [
    st('warm', 'required', 'Environ 1 mois à 15–20 °C, humide.', 'About 1 month at 15–20 °C, moist.'),
    st('cold', 'required', 'Puis 3–5 mois à 0–5 °C.', 'Then 3–5 months at 0–5 °C.'),
    st('ga', 'optional', 'Après le froid, peut aider.', 'After cold, can help.'),
    st('fresh', 'alternative', 'Semis dehors en automne.', 'Sow outdoors in autumn.'),
    sow('Surface, à peine couverte ; 15–20 °C à la lumière ; 2–6 semaines après le froid.', 'Surface, barely covered; 15–20 °C in light; 2–6 weeks after cold.'),
  ],
  'rubus-fruticosus': [
    st('acid', 'alternative', 'Acide sulfurique jusqu’à plusieurs heures, puis rincer abondamment.', 'Sulfuric acid for up to several hours, then rinse thoroughly.'),
    st('mechanical', 'alternative', 'Entailler le pyrène à la place de l’acide.', 'Nick the pyrene instead of using acid.'),
    st('ga', 'hypothetical', 'GA₃ figure parmi les traitements de la fiche, sans dose ni moment détaillés dans les sources principales.', 'GA₃ appears among the record’s treatments, without dose or timing detailed in the main sources.'),
    st('cold', 'required', '60–120 jours à 2–5 °C après scarification.', '60–120 days at 2–5 °C after scarification.'),
    st('cold', 'alternative', 'Sans scarification : 6 mois à 3–5 °C, plus lent ; Semi Sauvage donne aussi 4–8 semaines.', 'Without scarification: 6 months at 3–5 °C, slower; Semi Sauvage also gives 4–8 weeks.'),
    sow('3–5 mm ; 20–25 °C ; lumière bénéfique ; germination lente, sur 2–3 saisons.', '3–5 mm deep; 20–25 °C; light beneficial; slow germination over 2–3 seasons.'),
  ],
  'rubus-idaeus': [
    st('acid', 'required', 'Acide sulfurique 15–20 minutes, pas davantage, puis rincer.', 'Sulfuric acid for 15–20 minutes, no longer, then rinse.'),
    st('ga', 'hypothetical', 'GA₃ figure parmi les traitements de la fiche, sans dose ni moment détaillés dans les sources principales.', 'GA₃ appears among the record’s treatments, without dose or timing detailed in the main sources.'),
    st('cold', 'required', 'Puis 60–120 jours à 2–5 °C, humide ; l’acide seul ne suffit pas.', 'Then 60–120 days at 2–5 °C, moist; acid alone is insufficient.'),
    st('cold', 'alternative', 'Sans acide : 6 mois à 3–5 °C, environ 10 % chez Semences du Puy.', 'Without acid: 6 months at 3–5 °C, about 10% at Semences du Puy.'),
    sow('Surface à 3–5 mm ; 20–25 °C ; lumière bénéfique ; 2–6 semaines après le froid.', 'Surface at 3–5 mm; 20–25 °C; light beneficial; 2–6 weeks after cold.'),
  ],
  'schisandra-chinensis': [
    st('acid', 'hypothetical', 'Environ 20 minutes peut aider certains lots ; la fiche ne précise pas son moment exact.', 'About 20 minutes may help some lots; the record does not specify its exact timing.'),
    st('ga', 'avoid', 'Avant le froid : inefficace dans les protocoles cités.', 'Before cold: ineffective in the cited protocols.'),
    st('warm', 'required', '30–90 jours à 15–20 °C, humide ; environ 30 jours dans le protocole principal.', '30–90 days at 15–20 °C, moist; about 30 days in the main protocol.'),
    st('cold', 'required', 'Puis 30–90 jours à 3–5 °C.', 'Then 30–90 days at 3–5 °C.'),
    st('ga', 'optional', 'Après le froid : c’est le moment où il aide.', 'After cold: this is when it helps.'),
    sow('Environ 1 cm ; 20–25 °C après le froid ; 3–8 semaines.', 'About 1 cm deep; 20–25 °C after cold; 3–8 weeks.'),
  ],
  'selenicereus-costaricensis': [
    st('clean', 'hypothetical', 'Retirer la pulpe et rincer : transfert depuis S. undatus, pas un essai sur lot pur de S. costaricensis.', 'Remove pulp and rinse: a transfer from S. undatus, not a trial on a pure S. costaricensis lot.', b('Transfert depuis S. undatus', 'Transfer from S. undatus'), ['biotecnia2025']),
    st('soak', 'optional', '24 h dans l’eau à température ambiante pour hydrater et ramollir le tégument (Quinta), avant le semis.', 'Soak for 24 h in room-temperature water to hydrate and soften the coat (Quinta), before sowing.', b('Voie Quinta — avant semis', 'Quinta route — before sowing'), ['vendor-006']),
    st('ga', 'hypothetical', '100 ppm ont amélioré la germination chez S. undatus ; leur transposition à S. costaricensis reste à vérifier et la durée n’est pas précisée.', '100 ppm improved germination in S. undatus; transfer to S. costaricensis remains unverified and duration is unspecified.', b('Transfert GA₃ — à vérifier', 'GA₃ transfer — verify'), ['ijas2024']),
    st('mechanical', 'hypothetical', 'Scarification non documentée sur lot pur ; ne pas la déduire des hybrides PH1/PH2 de Lone.', 'Scarification is undocumented on a pure lot; do not infer it from Lone’s PH1/PH2 hybrids.', b('Non documenté pour l’espèce pure', 'Undocumented for the pure species'), ['lone2014']),
    st('storage', 'hypothetical', 'Quinta n’indique ni froid ni stockage ; ne pas transposer les stockages expérimentaux de Ruths ou Lone à cette espèce pure.', 'Quinta gives neither cold treatment nor storage; do not transfer the Ruths or Lone experimental storage protocols to this pure species.', b('Guide Quinta / stockages non transposés', 'Quinta guide / storage not transferred'), ['vendor-006', 'ruths2019', 'lone2014']),
    st('light', 'alternative', 'Lumière dite indifférente ; emplacement chaud à lumière indirecte et substrat maintenu humide sans être détrempé (Quinta).', 'Light is listed as indifferent; use a warm location with indirect sunlight and keep the substrate humid but not waterlogged (Quinta).', b('Guide Quinta', 'Quinta guide'), ['vendor-006']),
    st('sow', 'required', 'Légèrement couverte, graine pressée dans un mélange de cactus avec perlite ou sable drainant ; 20–30 °C, idéal 21 °C indiqué ; 10–42 jours (Quinta).', 'Lightly covered, seed pressed into a draining cactus mix with perlite or sand; 20–30 °C, with 21 °C listed as ideal; 10–42 days (Quinta).', b('Voie Quinta', 'Quinta route'), ['vendor-006']),
  ],
  'selenicereus-megalanthus': [
    st('clean', 'alternative', 'Voie Lone : fermentation de la pulpe 48 h dans eau + sucre à 2,5 %, rinçage à l’eau courante puis séchage à l’ombre 48 h.', 'Lone route: ferment pulp for 48 h in water + 2.5% sugar, rinse under running water then dry in shade for 48 h.', b('Préparation du lot Lone', 'Lone lot preparation'), ['lone2014']),
    st('storage', 'alternative', 'Puis stockage du lot Lone 20 jours à 6–9 °C et 75 % HR ; étape de préparation dont l’effet n’a pas été comparé, pas une stratification recommandée.', 'Then store the Lone lot for 20 days at 6–9 °C and 75% RH; a preparation step whose effect was not compared, not a recommended stratification.', b('Stockage Lone — effet non comparé', 'Lone storage — effect not compared'), ['lone2014']),
    st('soak', 'hypothetical', 'Saccharose à 25 % pendant 5 jours puis séchage 24 h (Sorace) : tableau 71 % avec contre 79 % sans à 21 jours, IVG 1,36 contre 2,10 ; texte et figure inversent les groupes.', '25% sucrose for 5 days then 24 h drying (Sorace): Table 1 gives 71% with versus 79% without at 21 days, IVG 1.36 versus 2.10; text and figure reverse the groups.', b('Saccharose — contradiction interne', 'Sucrose — internal contradiction'), ['sorace2016']),
    st('ga', 'hypothetical', 'Aucun essai GA₃ trouvé pour S. megalanthus ; ne pas transposer les 100 ppm de S. undatus.', 'No GA₃ trial found for S. megalanthus; do not transfer the 100 ppm dose from S. undatus.', b('Non documenté — ne pas transposer', 'Undocumented — do not transfer'), ['lone2014', 'ijas2024']),
    st('mechanical', 'hypothetical', 'Scarification non documentée dans les essais Lone et Sorace consultés.', 'Scarification is undocumented in the consulted Lone and Sorace trials.', b('Non documenté', 'Undocumented'), ['lone2014', 'sorace2016']),
    st('light', 'alternative', 'Photopériode de 12 h chez Lone ; lumière vive hors soleil direct après la germination chez Onszaden ; milieu chaud et humide couvert chez Whimsy and Wonder.', '12 h photoperiod in Lone; bright light out of direct sun after germination at Onszaden; warm, humid and covered at Whimsy and Wonder.', b('Essai et guides de semis', 'Trial and sowing guides'), ['lone2014', 'vendor-120', 'vendor-121']),
    st('sow', 'required', 'Lone : papier humidifié avec 2,5 fois sa masse sèche en eau, 25 °C, maximum 88 %, temps moyen 5,28 jours, comptages pendant 30 jours. Onszaden : 20–25 °C, 1–2 épaisseurs de graine, sans prétraitement. Whimsy and Wonder : 21–29 °C, plusieurs semaines à plusieurs mois. Voies à ne pas moyenner.', 'Lone: paper moistened with 2.5 times its dry mass in water, 25 °C, maximum 88%, mean 5.28 days, counts for 30 days. Onszaden: 20–25 °C, 1–2 seed thicknesses, no pretreatment. Whimsy and Wonder: 21–29 °C, several weeks to months. Do not average these routes.', b('Lone / Onszaden / Whimsy and Wonder', 'Lone / Onszaden / Whimsy and Wonder'), ['lone2014', 'vendor-120', 'vendor-121']),
  ],
  'selenicereus-monacanthus': [
    st('clean', 'alternative', 'Ruths : tamis sous eau courante puis séchage à l’ombre 48 h. Lone : fermentation 48 h dans eau + sucre à 2,5 %, rinçage puis séchage 48 h. Préparations distinctes.', 'Ruths: sieve under running water then dry in shade for 48 h. Lone: ferment for 48 h in water + 2.5% sugar, rinse then dry for 48 h. Separate preparations.', b('Préparations Ruths / Lone', 'Ruths / Lone preparations'), ['ruths2019', 'lone2014']),
    st('storage', 'alternative', 'Lone : stockage du lot 20 jours à 6–9 °C et 75 % HR. Ruths, pour le seul essai lumière : environ un an à 10 ± 2 °C. Effets non comparés comme stratification.', 'Lone: store the lot for 20 days at 6–9 °C and 75% RH. Ruths, for the light experiment only: about one year at 10 ± 2 °C. Effects not compared as stratification.', b('Stockages expérimentaux', 'Experimental storage'), ['lone2014', 'ruths2019']),
    st('ga', 'hypothetical', 'Aucune dose de GA₃ validée pour S. monacanthus ; ne pas transposer les 100 ppm de S. undatus.', 'No GA₃ dose is validated for S. monacanthus; do not transfer the 100 ppm dose from S. undatus.', b('Non documenté — ne pas transposer', 'Undocumented — do not transfer'), ['ruths2019', 'lone2014', 'ijas2024']),
    st('mechanical', 'hypothetical', 'Scarification non documentée dans les essais Ruths et Lone ; aucune dose ne peut être recommandée.', 'Scarification is undocumented in the Ruths and Lone trials; no dose can be recommended.', b('Non documenté', 'Undocumented'), ['ruths2019', 'lone2014']),
    st('light', 'alternative', 'Photopériode de 12 h dans les essais thermiques. Essai séparé après environ un an à 10 ± 2 °C : 69 % avec lumière contre 7 % sans à 25 °C, comptage au 11e jour (Ruths).', '12 h photoperiod in the thermal trials. Separate experiment after about one year at 10 ± 2 °C: 69% with light versus 7% without at 25 °C, counted on day 11 (Ruths).', b('Essai lumière après stockage', 'Light trial after storage'), ['ruths2019']),
    st('sow', 'required', 'Sur papier humidifié avec 2,5 fois sa masse sèche en eau, photopériode de 12 h ; Ruths : 97 % à 25 et 30 °C, 94 % à 20–30 °C, comptage au 11e jour, T50 de 2,44 et 2,56 jours. Lone : 20, 25 et 30 °C constants favorables (91/91/86 %), maximum numérique de 91 % à 20 et 25 °C, suivi de 30 jours. Profondeur en terreau non documentée ; ne pas moyenner les lots.', 'On paper moistened with 2.5 times its dry mass in water, 12 h photoperiod; Ruths: 97% at 25 and 30 °C, 94% at 20–30 °C, day-11 count, T50 2.44 and 2.56 days. Lone: constant 20, 25 and 30 °C are favourable (91/91/86%), with a numerical maximum of 91% at 20 and 25 °C, and 30-day follow-up. Compost burial depth undocumented; do not average the lots.', b('Voies Ruths / Lone séparées', 'Separate Ruths / Lone routes'), ['ruths2019', 'lone2014']),
  ],
  'selenicereus-undatus': [
    st('clean', 'alternative', 'Ruths : tamis sous eau courante puis séchage à l’ombre 48 h. Lone : fermentation 48 h dans eau + sucre à 2,5 %, rinçage puis séchage 48 h. Préparations distinctes.', 'Ruths: sieve under running water then dry in shade for 48 h. Lone: ferment for 48 h in water + 2.5% sugar, rinse then dry for 48 h. Separate preparations.', b('Préparations Ruths / Lone', 'Ruths / Lone preparations'), ['ruths2019', 'lone2014']),
    st('storage', 'alternative', 'Lone : stockage du lot 20 jours à 6–9 °C et 75 % HR. Ruths, pour le seul essai lumière : environ un an à 10 ± 2 °C. Effets non comparés comme stratification.', 'Lone: store the lot for 20 days at 6–9 °C and 75% RH. Ruths, for the light experiment only: about one year at 10 ± 2 °C. Effects not compared as stratification.', b('Stockages expérimentaux', 'Experimental storage'), ['lone2014', 'ruths2019']),
    st('ga', 'optional', 'Tremper à 100 ppm de GA₃ avant le semis a amélioré la germination chez Anagha et al. ; durée non précisée. Option distincte des voies Ruths/Lone, pas une étape à ajouter automatiquement.', 'Soaking in 100 ppm GA₃ before sowing improved germination in Anagha et al.; duration unspecified. A separate option from the Ruths/Lone routes, not an automatic extra step.', b('Option GA₃ avant semis', 'GA₃ option before sowing'), ['ijas2024']),
    st('mechanical', 'hypothetical', 'Scarification non documentée dans les essais Ruths et Lone ; ne pas la présenter comme requise.', 'Scarification is undocumented in the Ruths and Lone trials; do not present it as required.', b('Non documenté', 'Undocumented'), ['ruths2019', 'lone2014']),
    st('light', 'alternative', 'Photopériode de 12 h dans les essais thermiques. Après environ un an à 10 ± 2 °C : 75 % avec lumière contre 46 % sans à 25 °C, comptage au 11e jour (Ruths).', '12 h photoperiod in the thermal trials. After about one year at 10 ± 2 °C: 75% with light versus 46% without at 25 °C, counted on day 11 (Ruths).', b('Essai lumière après stockage', 'Light trial after storage'), ['ruths2019']),
    st('sow', 'required', 'Surface sur substrat drainant dans les guides, ou papier humidifié avec 2,5 fois sa masse sèche en eau dans les essais. Ruths : 25 °C ou 20–30 °C alternés ; Lone : 25 ou 30 °C constants, ou 20–30 °C alternés ; photopériode de 12 h. Ruths : 94 % à 25 °C et 89 % à 20–30 °C au 11e jour. Lone : 98 % à 25 °C, 92 % à 30 °C et 93 % à 20–30 °C avec suivi de 30 jours. Guam : germination en au plus 3 semaines. Ne pas moyenner les lots.', 'Surface on draining substrate in the guides, or on paper moistened with 2.5 times its dry mass in water in the trials. Ruths: 25 °C or 20–30 °C alternating; Lone: constant 25 or 30 °C, or 20–30 °C alternating; 12 h photoperiod. Ruths: 94% at 25 °C and 89% at 20–30 °C on day 11. Lone: 98% at 25 °C, 92% at 30 °C and 93% at 20–30 °C with 30-day follow-up. Guam: germination within 3 weeks. Do not average the lots.', b('Voies Ruths / Lone / guides séparées', 'Separate Ruths / Lone / guide routes'), ['biotecnia2025', 'uog-dragon-fruit', 'ruths2019', 'lone2014']),
  ],
  'solanum-betaceum': [
    st('fresh', 'required', 'Semer des graines fraîches et rincées.', 'Sow fresh, rinsed seed.'),
    st('soak', 'optional', '24 h à l’eau claire pour aider aux températures sous-optimales.', '24 h in clear water to help at suboptimal temperatures.'),
    st('ga', 'optional', '24 h à 2 000 mg/L à 25 °C constants : 97 % ; n’ajoute rien avec l’alternance 25/15 °C.', '24 h at 2,000 mg/L at constant 25 °C: 97%; adds nothing with 25/15 °C alternation.'),
    st('mechanical', 'avoid', 'Pas de scarification.', 'No scarification.'),
    st('cold', 'avoid', 'Ne pas stratifier au froid.', 'Do not cold-stratify.'),
    sow('Surface, à peine couverte ; 25/15 °C alternés (16 h/8 h) sans traitement : 95 %, ou 25–30 °C constants ; lumière facultative mais améliore l’uniformité ; 21–35 jours.', 'Surface, barely covered; alternating 25/15 °C (16 h/8 h) without treatment: 95%, or constant 25–30 °C; light optional but improves uniformity; 21–35 days.'),
  ],
  'valeriana-officinalis': [
    st('ga', 'alternative', '200 ppm pendant 24 h à l’obscurité : 48 %, substitut partiel du froid.', '200 ppm for 24 h in darkness: 48%, a partial cold substitute.'),
    st('cold', 'optional', '72 h de pré-refroidissement à la lumière : 60 %, contre 40 % à l’obscurité et 10–15 % sans froid.', '72 h pre-chilling in light: 60%, versus 40% in darkness and 10–15% without chilling.'),
    sow('Surface ; 20–25 °C ; lumière nécessaire pour une bonne germination ; 2–4 semaines, souvent irrégulier.', 'Surface; 20–25 °C; light needed for good germination; 2–4 weeks, often uneven.'),
  ],
};

// Named routes keep alternatives visibly separate from the main sequence.
// Indices refer to the curated rows above and are covered by regression tests.
const ROUTE_ASSIGNMENTS = {
  'acacia-baileyana': {
    0: b('Voie mécanique', 'Mechanical route'), 1: b('Voie acide', 'Acid route'),
    2: b('Voie eau chaude', 'Hot-water route'), 3: b('Voie eau chaude', 'Hot-water route'),
  },
  'actinidia-chinensis': { 1: b('Substitut partiel du froid', 'Partial cold substitute') },
  'actinidia-deliciosa': { 1: b('Substitut partiel du froid', 'Partial cold substitute') },
  'annona-muricata': {
    1: b('Voie eau tiède', 'Warm-water route'), 2: b('Voie mécanique', 'Mechanical route'),
    3: b('Accélération GA₃ — enchaînement à vérifier', 'GA₃ acceleration — sequence to verify'),
  },
  'cornus-mas': {
    1: b('Semis automnal de noyaux frais', 'Fresh-stone autumn sowing'),
    4: b('Graines stockées — PFAF', 'Stored seed — PFAF'),
  },
  'diospyros-kaki': {
    1: b('Trempage d’une semaine', 'One-week soak'), 2: b('Froid de 30 jours', '30-day cold'),
    3: b('Transfert depuis D. lotus', 'Transfer from D. lotus'),
  },
  'hippophae-rhamnoides': {
    0: b('Option avant le froid', 'Option before cold'), 1: b('Option avant le froid — moment à vérifier', 'Option before cold — timing to verify'),
    3: b('Semis automnal frais', 'Fresh autumn sowing'),
  },
  'lycium-barbarum': {
    1: b('Semis frais sans froid', 'Fresh sowing without cold'), 2: b('Lots réactifs seulement', 'Responsive lots only'),
  },
  'marrubium-vulgare': {
    0: b('Froid selon le lot', 'Cold according to lot'), 1: b('Sans stratification', 'Without stratification'),
  },
  'olea-europaea': {
    3: b('Variante au jardin', 'Garden alternative'), 4: b('Variante au jardin', 'Garden alternative'),
  },
  'paulownia-elongata': {
    0: b('Semis frais sans froid', 'Fresh sowing without cold'), 1: b('Froid de 30 jours', '30-day cold'),
    2: b('Stockage sec', 'Dry storage'), 3: b('Voie GA₃ documentée, protocole incomplet', 'Documented GA₃ route, incomplete protocol'),
  },
  'pinus-halepensis': { 2: b('Graines stockées seulement', 'Stored seed only') },
  'pistacia-terebinthus': {
    0: b('Voie décorticage', 'Shelling route'), 1: b('Voie acide', 'Acid route'), 2: b('Option GA₃', 'GA₃ option'),
  },
  'pistacia-vera': { 1: b('Protocole Semences du Puy', 'Semences du Puy protocol'), 2: b('Option GA₃', 'GA₃ option') },
  'prunus-avium': {
    2: b('Option mécanique — moment à vérifier', 'Mechanical option — timing to verify'),
    5: b('Cycle chaud–froid', 'Warm–cold cycle'), 6: b('Cycle chaud–froid', 'Warm–cold cycle'),
    7: b('Cycle chaud–froid', 'Warm–cold cycle'), 8: b('Après 120 jours de froid', 'After 120 days of cold'),
  },
  'prunus-cerasifera': {
    2: b('Option mécanique', 'Mechanical option'), 3: b('GA₃ mentionné, protocole incomplet', 'GA₃ mentioned, incomplete protocol'),
    4: b('Semis automnal', 'Autumn sowing'),
  },
  'prunus-domestica': {
    3: b('Voie GA sur graines décortiquées', 'GA route on shelled seed'),
    4: b('Voie GA sur graines décortiquées', 'GA route on shelled seed'),
  },
  'rheum-rhabarbarum': {
    0: b('Semis frais', 'Fresh sowing'), 1: b('Mûrissement à sec', 'Dry after-ripening'),
    2: b('Froid de 2–4 semaines', '2–4 week cold'), 3: b('Transfert depuis Rheum alpins', 'Transfer from alpine Rheum'),
  },
  'ribes-rubrum': {
    0: b('Phase chaude facultative', 'Optional warm phase'),
    1: b('Protocole ISTA', 'ISTA protocol'), 3: b('Protocole ISTA', 'ISTA protocol'),
    4: b('Après le froid', 'After cold'),
  },
  'ribes-uva-crispa': { 2: b('Après le froid', 'After cold'), 3: b('Semis automnal', 'Autumn sowing') },
  'rubus-fruticosus': {
    0: b('Scarification acide', 'Acid scarification'), 1: b('Scarification mécanique', 'Mechanical scarification'),
    2: b('GA₃ mentionné, protocole incomplet', 'GA₃ mentioned, incomplete protocol'),
    3: b('Froid après scarification', 'Cold after scarification'), 4: b('Sans scarification', 'Without scarification'),
  },
  'rubus-idaeus': {
    1: b('GA₃ mentionné, protocole incomplet', 'GA₃ mentioned, incomplete protocol'),
    3: b('Sans acide', 'Without acid'),
  },
  'schisandra-chinensis': {
    0: b('Scarification — moment à vérifier', 'Scarification — timing to verify'), 4: b('Après le froid', 'After cold'),
  },
  'selenicereus-costaricensis': { 2: b('Transfert GA₃ — à vérifier', 'GA₃ transfer — verify') },
  'selenicereus-undatus': { 2: b('Option GA₃ avant semis', 'GA₃ option before sowing') },
  'solanum-betaceum': {
    1: b('Trempage à l’eau claire', 'Clear-water soak'), 2: b('GA₃ à 25 °C constants', 'GA₃ at constant 25 °C'),
  },
  'valeriana-officinalis': {
    0: b('Substitut partiel du froid', 'Partial cold substitute'), 1: b('Pré-froid de 72 h', '72 h pre-chilling'),
  },
};

for (const [speciesId, assignments] of Object.entries(ROUTE_ASSIGNMENTS)) {
  for (const [index, label] of Object.entries(assignments)) {
    const step = PROTOCOL_STEPS[speciesId]?.[Number(index)];
    if (!step) throw new Error(`missing route row ${speciesId}/${index}`);
    step.route = label;
  }
}

const STEP_SOURCE_ASSIGNMENTS = {
  'hippophae-rhamnoides': { 2: ['vendor-021', 'vendor-070'] },
  'rubus-fruticosus': { 4: ['vendor-024', 'sdp-rubus-fruticosus'] },
  'rubus-idaeus': { 3: ['sdp-rubus-idaeus'] },
  'prunus-cerasifera': { 0: ['sdp-prunus'], 1: ['sdp-prunus'] },
  'pistacia-vera': { 1: ['sdp-pistacia'], 3: ['sdp-pistacia'] },
  'prunus-avium': { 5: ['wpsm-prunus'], 6: ['wpsm-prunus'], 7: ['wpsm-prunus'] },
  'diospyros-kaki': { 3: ['wpsm-diospyros'] },
  'paulownia-elongata': { 3: ['liu2017'] },
  'rheum-rhabarbarum': { 3: ['peng2017'] },
  'selenicereus-costaricensis': { 2: ['ijas2024'] },
  'selenicereus-undatus': { 2: ['ijas2024'] },
};

for (const [speciesId, assignments] of Object.entries(STEP_SOURCE_ASSIGNMENTS)) {
  for (const [index, sources] of Object.entries(assignments)) {
    const step = PROTOCOL_STEPS[speciesId]?.[Number(index)];
    if (!step) throw new Error(`missing source row ${speciesId}/${index}`);
    step.sources = sources;
  }
}

// Sowing temperatures that contained English prose in the original records.
// Numeric-only values need no translation and fall back to the original string.
export const SOWING_TEMP = {
  'actinidia-chinensis': b('20/30 °C alternés', '20/30 °C alternating'),
  'actinidia-deliciosa': b('20/30 °C alternés', '20/30 °C alternating'),
  'annona-muricata': b('au-dessus de 24 °C', 'above 24 °C'),
  'cornus-mas': b('15/25 °C alternés pour la phase chaude ; 3 °C pour le froid ; tests de germination à 30/20 °C alternés', '15/25 °C alternating for the warm phase; 3 °C for the cold phase; germination tests at 30/20 °C alternating'),
  'diospyros-kaki': b('au chaud après prétraitement ; 20–30 °C alternés conviennent au genre', 'warm after pretreatment; 20–30 °C alternating suits the genus'),
  'hippophae-rhamnoides': b('20/30 °C après stratification', '20/30 °C after stratification'),
  'lycium-barbarum': b('5 °C pour la stratification froide ; 30/20 °C alternés pour les tests de germination', '5 °C for cold stratification; 30/20 °C alternating for germination tests'),
  'marrubium-vulgare': b('20–25 °C (optimum 25/20 °C alternés)', '20–25 °C (optimum 25/20 °C alternating)'),
  'nyctanthes-arbor-tristis': b('25–30 °C (optimum 30 °C)', '25–30 °C (optimum 30 °C)'),
  'ocimum-basilicum': b('environ 20 °C ; les conditions chaudes favorisent la germination', 'about 20 °C; warm conditions favour germination'),
  'olea-europaea': b('21–27 °C après 30 jours à 15 °C', '21–27 °C after 30 days at 15 °C'),
  'paulownia-elongata': b('18–25 °C (optimum 25 °C)', '18–25 °C (optimum 25 °C)'),
  'pinus-halepensis': b('20 °C constants, optimum (obscurité) ; un régime alterné de type extérieur est équivalent', 'constant 20 °C optimum (darkness); an outdoor-type alternating regime is equivalent'),
  'pistacia-terebinthus': b('20–25 °C après le froid', '20–25 °C after cold'),
  'pistacia-vera': b('20–25 °C après le froid', '20–25 °C after cold'),
  'prunus-avium': b('18–22 °C après stratification ; 20 °C pour les essais d’émergence', '18–22 °C after stratification; 20 °C for emergence trials'),
  'prunus-cerasifera': b('15–25 °C après le froid', '15–25 °C after cold'),
  'prunus-domestica': b('3–5 °C pour la phase froide ; germination maximale à 3–5 °C dans les essais de Suszka', '3–5 °C for the cold phase; maximum germination at 3–5 °C in Suszka’s tests'),
  'schisandra-chinensis': b('20–25 °C après le froid', '20–25 °C after cold'),
  'selenicereus-costaricensis': b('20–30 °C, idéal 21 °C selon Quinta ; 25–30 °C dans le transfert depuis S. undatus', '20–30 °C, with 21 °C ideal according to Quinta; 25–30 °C in the transfer from S. undatus'),
  'selenicereus-megalanthus': b('25 °C (Lone) ; 20–25 °C (Onszaden) ou 21–29 °C (Whimsy and Wonder)', '25 °C (Lone); 20–25 °C (Onszaden) or 21–29 °C (Whimsy and Wonder)'),
  'selenicereus-monacanthus': b('Ruths : 25 °C ou 20–30 °C alternés ; Lone : 20, 25 et 30 °C constants favorables, maximum numérique de 91 % à 20 et 25 °C', 'Ruths: 25 °C or 20–30 °C alternating; Lone: constant 20, 25 and 30 °C favourable, with a numerical maximum of 91% at 20 and 25 °C'),
  'selenicereus-undatus': b('Ruths : 25 °C ou 20–30 °C alternés ; Lone : 25 ou 30 °C constants, ou 20–30 °C alternés ; 25–30 °C dans les autres fiches', 'Ruths: 25 °C or 20–30 °C alternating; Lone: constant 25 or 30 °C, or 20–30 °C alternating; 25–30 °C in the other records'),
  'solanum-betaceum': b('25/15 °C alternés, ou 25–30 °C constants', '25/15 °C alternating, or constant 25–30 °C'),
};
