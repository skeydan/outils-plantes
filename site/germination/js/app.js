// Germination: seed dormancy, the treatments that break it, and the protocol
// for each species, built from the cited manuals and papers.
// Routes: #germination/<species>[/protocol|discussion].
import { lang } from '../../assets/site.js';
import { routeHref } from '../../assets/route.js';
import { taxonomyId } from '../../assets/species-links.js';
import { h, citer, printNode } from '../../assets/ui.js';
import { DORMANCY, TREATMENTS, SPECIES, STEPS, CONFUSIONS, CORRECTIONS } from './data.js';
import { SOURCES } from './sources.js';
import { VENDOR_NOTES, VENDOR_DISPUTES, VENDOR_QUALITY } from './vendor-data.js';
import { PROTOCOL_STEPS, STEP_LABELS, STEP_STATUS, SOWING_TEMP } from './protocols.js';
import { seedAnatomy, epiHypo, timeline } from './draw.js';

const T = (en, fr) => (lang() === 'fr' ? fr : en);
const L = (o) => (o ? o[lang()] ?? o.en : '');
const { cite, list } = citer(SOURCES);

const DORM = new Map(DORMANCY.map((d) => [d.id, d]));
const TREAT = new Map(TREATMENTS.map((t) => [t.id, t]));
const SP = new Map(SPECIES.map((s) => [s.id, s]));

const STR = {
  title: { en: 'Germination: dormancy, treatments and protocols', fr: 'Germination : dormance, traitements et protocoles' },
  lead: {
    en: 'A seed is not a machine that starts when watered. Many are dormant, and the block can sit in the seed coat, in the embryo, or in the fruit wall around it. This tab names the five kinds of dormancy, the treatments that answer them, and the sourced protocol for each species below.',
    fr: 'Une graine n’est pas une machine qui démarre quand on l’arrose. Beaucoup sont dormantes, et le blocage peut se trouver dans le tégument, dans l’embryon, ou dans la paroi du fruit qui l’entoure. Cet onglet nomme les cinq types de dormance, les traitements qui y répondent, et donne le protocole sourcé de chaque espèce ci-dessous.',
  },
  stats: {
    dormancy: { en: 'kinds of dormancy', fr: 'types de dormance' },
    treatments: { en: 'treatments', fr: 'traitements' },
    species: { en: 'species', fr: 'espèces' },
    sources: { en: 'sources', fr: 'sources' },
  },
  see: { en: 'See also', fr: 'Voir aussi' },
  seeSeed: { en: 'the seed in anatomy', fr: 'la graine en anatomie' },
  seeFruit: { en: 'fruit types', fr: 'les types de fruits' },
  seeTaxo: { en: 'the species in taxonomy', fr: 'les espèces en taxonomie' },
  inTaxo: { en: 'in Taxonomy', fr: 'dans Taxonomie' },
  figures: { en: 'Three drawings to start with', fr: 'Trois dessins pour commencer' },
  figSeed: { en: 'A seed cut open', fr: 'Une graine ouverte' },
  figSeedCap: {
    en: 'An albuminous dicot seed, the kind Ribes has: the endosperm is the food store, the embryo is already formed, and the radicle is the first thing to emerge. Not every seed has endosperm at maturity — the almond has almost none, the store is in its cotyledons.',
    fr: 'Une graine dicotylédone albuminée, comme celle des Ribes : l’endosperme est la réserve, l’embryon est déjà formé, et la radicule est la première chose à sortir. Toutes les graines n’ont pas d’endosperme à maturité — l’amande n’en a presque pas, la réserve est dans ses cotylédons.',
  },
  figEpi: { en: 'Two ways of germinating', fr: 'Deux façons de germer' },
  figEpiCap: {
    en: 'Epigeal: the hypocotyl lengthens and lifts the cotyledons out of the soil; they turn green and then fall. Hypogeal: the cotyledons stay in the soil and the epicotyl grows. The same seed can therefore look very different two weeks after sowing.',
    fr: 'Épigée : l’hypocotyle s’allonge et soulève les cotylédons hors du sol ; ils verdissent puis tombent. Hypogée : les cotylédons restent dans le sol et l’épicotyle pousse. Une même graine peut donc avoir très mauvaise mine deux semaines après le semis.',
  },
  figTime: { en: 'Three dormancy types', fr: 'Trois types de dormance' },
  figTimeCap: {
    en: 'Schematic, not to scale: physiological dormancy is answered by moist cold; morphophysiological dormancy needs a warm phase for the embryo first; combinational dormancy needs the cover opened before the cold can act.',
    fr: 'Schématique, pas à l’échelle : la dormance physiologique se lève par le froid humide ; la morphophysiologique a d’abord besoin d’une phase chaude pour l’embryon ; la combinée exige d’ouvrir l’enveloppe avant que le froid puisse agir.',
  },
  dormancy: { en: 'The five kinds of dormancy', fr: 'Les cinq types de dormance' },
  dormancyLead: {
    en: 'The classification is Baskin and Baskin’s: non-dormant (ND), physiological (PD), morphophysiological (MPD), physical (PY) and combinational (PY+PD). It describes what blocks germination, not how hard the seed looks.',
    fr: 'La classification est celle de Baskin et Baskin : non dormante (ND), physiologique (PD), morphophysiologique (MPD), physique (PY) et combinée (PY+PD). Elle décrit ce qui bloque la germination, pas la dureté apparente de la graine.',
  },
  speciesOf: { en: 'Species here', fr: 'Espèces concernées' },
  treatments: { en: 'The treatments, and what they do', fr: 'Les traitements, et ce qu’ils font' },
  treatmentsLead: {
    en: 'Open a treatment for the detail. None of them is universal: the same acid that opens an Acacia seed kills a citrus seed, and cold that releases an olive embryo does nothing for a fresh pine.',
    fr: 'Ouvrez un traitement pour le détail. Aucun n’est universel : le même acide qui ouvre une graine d’Acacia tue une graine d’agrume, et le froid qui libère l’embryon de l’olive ne fait rien à un pin frais.',
  },
  species: { en: 'Species protocols, in alphabetical order', fr: 'Protocoles par espèce, par ordre alphabétique' },
  speciesLead: {
    en: 'Each table numbers the steps in order. Optional, alternative and hypothetical rows are labelled; alternatives are choices, not steps to add together. Ranges juxtapose the consulted sources: no average is calculated when protocols or seed lots are not comparable. Each table links to the full discussion and back. Search by scientific or common name, or filter by dormancy.',
    fr: 'Chaque tableau numérote les étapes dans l’ordre. Les lignes facultatives, variantes et hypothétiques sont étiquetées ; les variantes sont des choix, pas des étapes à additionner. Les fourchettes juxtaposent les sources consultées : aucune moyenne n’est calculée quand les protocoles ou les lots ne sont pas comparables. Chaque tableau renvoie à la discussion complète et inversement. Cherchez par nom scientifique ou commun, ou filtrez par dormance.',
  },
  search: { en: 'Search a species', fr: 'Chercher une espèce' },
  searchPh: { en: 'Name, common name, family, treatment…', fr: 'Nom, nom commun, famille, traitement…' },
  filter: { en: 'Dormancy', fr: 'Dormance' },
  all: { en: 'All', fr: 'Toutes' },
  family: { en: 'Family', fr: 'Famille' },
  dormancyLabel: { en: 'Dormancy', fr: 'Dormance' },
  names: { en: 'Names', fr: 'Noms' },
  seed: { en: 'The seed', fr: 'La graine' },
  ecology: { en: 'Ecology', fr: 'Écologie' },
  hardiness: { en: 'Frost and hardiness', fr: 'Gel et rusticité' },
  frostOk: { en: 'Light frost OK while dormant', fr: 'Gel léger toléré en dormance' },
  frostNo: { en: 'Keep frost-free, sow warm', fr: 'Hors gel, semer au chaud' },
  recommendation: { en: 'Full recommendation and divergences', fr: 'Recommandation intégrale et divergences' },
  discussion: { en: 'Discussion, context and sources', fr: 'Discussion, contexte et sources' },
  fullProtocol: { en: 'Full protocol text', fr: 'Texte intégral du protocole' },
  toDiscussion: { en: 'Go to the discussion and full sources ↓', fr: 'Aller à la discussion et aux sources complètes ↓' },
  backProtocol: { en: '↑ Back to the ordered protocol', fr: '↑ Retour au protocole ordonné' },
  protocolCaption: { en: 'Ordered protocol — alternatives are not cumulative', fr: 'Protocole ordonné — les variantes ne se cumulent pas' },
  order: { en: 'Step', fr: 'Étape' },
  status: { en: 'Status', fr: 'Statut' },
  route: { en: 'Route', fr: 'Voie' },
  mainRoute: { en: 'Main / shared step', fr: 'Voie principale / étape commune' },
  sharedRoute: { en: 'Shared sowing', fr: 'Semis commun' },
  detail: { en: 'Instruction and timing', fr: 'Consigne et moment' },
  ranges: { en: 'Ranges reported by the sources', fr: 'Fourchettes rapportées par les sources' },
  sowingRanges: { en: 'Sowing data', fr: 'Données de semis' },
  treatment: { en: 'Treatment', fr: 'Traitement' },
  recoTemp: { en: 'Temperature', fr: 'Température' },
  recoDuration: { en: 'Duration', fr: 'Durée' },
  recoLight: { en: 'Light', fr: 'Lumière' },
  recoNote: { en: 'Where sources diverge', fr: 'Là où les sources divergent' },
  vendors: { en: 'Seed vendors consulted', fr: 'Vendeurs de semences consultés' },
  vendorMethod: {
    en: 'Checked vendor pages are cited with their observable level of detail: detailed instructions, partial advice or listing only. This helps read the ranges and disagreements; it does not produce an artificial weighted average. The full observations stay in each species’ discussion.',
    fr: 'Les pages vendeurs consultées sont citées avec leur niveau de détail observable : instructions détaillées, conseils partiels ou simple listing. Ce repère aide à lire les fourchettes et les désaccords ; il ne produit pas de moyenne pondérée artificielle. Les observations complètes restent dans la discussion de chaque espèce.',
  },
  vendorDisputes: { en: 'Disagreements and limitations', fr: 'Désaccords et limites' },
  protocol: { en: 'Protocol', fr: 'Protocole' },
  sowing: { en: 'Sowing', fr: 'Semis' },
  view: { en: 'View', fr: 'Affichage' },
  viewCards: { en: 'Cards', fr: 'Fiches' },
  viewTable: { en: 'Table', fr: 'Tableau' },
  tableLead: {
    en: 'Compare the species side by side. Click a column title to sort, use the search and dormancy filter above, and click a name to open its card.',
    fr: 'Comparer les espèces côte à côte. Cliquer sur un titre de colonne pour trier, utiliser la recherche et le filtre de dormance ci-dessus, et cliquer sur un nom pour ouvrir sa fiche.',
  },
  tableCaption: { en: 'Dormancy-breaking recommendations by species', fr: 'Recommandations de levée de dormance par espèce' },
  colSpecies: { en: 'Species', fr: 'Espèce' },
  colDormancy: { en: 'Dormancy', fr: 'Dormance' },
  colTreatment: { en: 'Treatment', fr: 'Traitement' },
  colTemp: { en: 'Temperature', fr: 'Température' },
  colDuration: { en: 'Duration', fr: 'Durée' },
  colLight: { en: 'Light', fr: 'Lumière' },
  colSources: { en: 'Sources', fr: 'Sources' },
  openCard: { en: 'Open the card', fr: 'Ouvrir la fiche' },
  print: { en: 'Export to PDF', fr: 'Exporter en PDF' },
  printThis: { en: 'Export this card to PDF', fr: 'Exporter cette fiche en PDF' },
  printHint: {
    en: 'Opens the print dialog; choose “Save as PDF” to keep a clean sheet with the sources.',
    fr: 'Ouvre la boîte d’impression ; choisir « Enregistrer en PDF » pour obtenir une feuille propre avec les sources.',
  },
  temp: { en: 'Temperature', fr: 'Température' },
  depth: { en: 'Depth', fr: 'Profondeur' },
  light: { en: 'Light', fr: 'Lumière' },
  time: { en: 'Time to germinate', fr: 'Délai de germination' },
  watch: { en: 'Watch out', fr: 'Attention' },
  steps: { en: 'In practice, in eight steps', fr: 'En pratique, en huit étapes' },
  stepsLead: {
    en: 'The order matters. Most failures come from a treatment that was too strong, or from a “stratification” that was dry cold in a drawer.',
    fr: 'L’ordre compte. La plupart des échecs viennent d’un traitement trop fort, ou d’une « stratification » qui n’était qu’un froid sec dans un tiroir.',
  },
  confusions: { en: 'Seven confusions to drop', fr: 'Sept confusions à abandonner' },
  wrong: { en: 'Often said', fr: 'On lit souvent' },
  right: { en: 'What actually happens', fr: 'Ce qui se passe réellement' },
  corrections: { en: 'Sourced practical cautions', fr: 'Points de vigilance sourcés' },
  correctionsLead: {
    en: 'Clarifications and limits for particular species and treatments, with their sources. The species protocols and discussions remain the reference.',
    fr: 'Précisions et limites propres à certaines espèces et certains traitements, avec leurs sources. Les protocoles et discussions des espèces restent la référence.',
  },
  empty: { en: 'No species matches this search.', fr: 'Aucune espèce ne correspond à cette recherche.' },
  count: { en: 'species shown', fr: 'espèces affichées' },
  sources: { en: 'Sources', fr: 'Sources' },
  sourcesNote: {
    en: 'Every protocol is built from the cited manual chapter or paper. Where the source gives a range, the range is kept; where it gives a single figure for one lot, the protocol says so.',
    fr: 'Chaque protocole est construit à partir du chapitre de manuel ou de l’article cité. Quand la source donne une plage, la plage est conservée ; quand elle donne une valeur unique pour un lot, le protocole le dit.',
  },
};

const common = (s) => s.common?.[lang()]?.[0] ?? s.common?.en?.[0] ?? '';
const badge = (id) => h('span', { class: `gm-badge gm-b-${id}`, text: DORM.get(id)?.abbr ?? '?' });

/** A scientific name in italics, with the author when asked. */
function sci(s, { author = false } = {}) {
  const [genus, ...rest] = s.name.split(' ');
  const span = h('span', { class: 'gm-sci' }, h('i', { text: genus }), rest.length ? ' ' : null, h('i', { text: rest.join(' ') }));
  if (author && s.author) span.append(' ', h('span', { class: 'gm-author', text: s.author }));
  return span;
}

const srcRefs = (ids) => (ids?.length ? cite(...ids) : []);
const norm = (v) => String(v).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Precomputed search text: names, family, dormancy and treatment words in both
// languages, so that “stratification” or “scarification” finds the species
// concerned without searching the whole prose.
const HAY = new Map(SPECIES.map((s) => {
  const d = DORM.get(s.dormancy);
  const words = [
    s.name, s.author, s.family,
    ...Object.values(s.common).flat(),
    L(d.name), L(d.short),
    ...s.treatments.map((id) => `${L(TREAT.get(id).name)} ${L(TREAT.get(id).short)}`),
    L(s.recommendation.treatment), L(s.recommendation.note),
    ...(PROTOCOL_STEPS[s.id] ?? []).flatMap((st) => [
      L(STEP_LABELS[st.id]), L(STEP_STATUS[st.status]), L(st.detail),
    ]),
    ...(VENDOR_NOTES[s.id] ?? []).map((n) => n.vendor),
    ...VENDOR_DISPUTES.filter((d) => d.species === s.id).map((d) => d.vendor),
  ];
  return [s.id, norm(words.join(' '))];
}));

// ---------------------------------------------------------------- page parts
function stats() {
  const item = (n, label) => h('li', {}, h('strong', { text: String(n) }), h('span', { text: L(label) }));
  return h('ul', { class: 'gm-stats', 'aria-label': T('Key figures', 'Repères') },
    item(DORMANCY.length, STR.stats.dormancy),
    item(TREATMENTS.length, STR.stats.treatments),
    item(SPECIES.length, STR.stats.species),
    item(SOURCES.length, STR.stats.sources));
}

const crossLinks = () => h('p', { class: 'gm-cross' },
  h('span', { class: 'gm-cross-label', text: L(STR.see) }), ' ',
  h('a', { class: 'gm-chip', href: routeHref('anatomy', 'seed') }, L(STR.seeSeed)), ' ',
  h('a', { class: 'gm-chip', href: routeHref('fruits', 'drupe') }, L(STR.seeFruit)), ' ',
  h('a', { class: 'gm-chip', href: routeHref('taxonomy') }, L(STR.seeTaxo)));

function figure(id, title, caption, svg, srcIds) {
  return h('figure', { class: 'card gm-fig', id },
    svg,
    h('figcaption', {},
      h('strong', { text: L(title) }), ' ', L(caption), ' ', ...srcRefs(srcIds)));
}

function figures() {
  return h('section', { class: 'gm-section', 'aria-labelledby': 'gm-fig-h' },
    h('h2', { id: 'gm-fig-h', text: L(STR.figures) }),
    h('div', { class: 'gm-fig-grid' },
      figure('gm-fig-seed', STR.figSeed, STR.figSeedCap, seedAnatomy(), ['bask2014', 'wpsm']),
      figure('gm-fig-epi', STR.figEpi, STR.figEpiCap, epiHypo(), ['bask2014']),
      figure('gm-fig-time', STR.figTime, STR.figTimeCap, timeline(), ['bask2004'])));
}

function dormancySection() {
  return h('section', { class: 'gm-section', 'aria-labelledby': 'gm-dorm-h' },
    h('h2', { id: 'gm-dorm-h', text: L(STR.dormancy) }),
    h('p', { class: 'lead gm-lead' }, L(STR.dormancyLead)),
    h('div', { class: 'gm-grid' }, ...DORMANCY.map((d) => {
      const spp = SPECIES.filter((s) => s.dormancy === d.id);
      return h('article', { class: 'card gm-dorm', id: `d-${d.id}` },
        h('div', { class: 'gm-dorm-head' }, badge(d.id), h('h3', { text: L(d.name) })),
        h('p', { class: 'gm-dorm-short', text: L(d.short) }),
        h('p', { text: L(d.detail) }),
        h('p', { class: 'gm-src' }, ...srcRefs(d.src)),
        spp.length ? h('div', { class: 'gm-dorm-spp' },
          h('h4', { text: L(STR.speciesOf) }),
          h('ul', {}, ...spp.map((s) => h('li', {},
            h('a', { class: 'gm-chip', href: routeHref('germination', s.id) }, sci(s), ` ${common(s)}`))))) : null);
    })));
}

function treatmentsSection() {
  return h('section', { class: 'gm-section', 'aria-labelledby': 'gm-treat-h' },
    h('h2', { id: 'gm-treat-h', text: L(STR.treatments) }),
    h('p', { class: 'lead gm-lead' }, L(STR.treatmentsLead)),
    h('div', { class: 'gm-grid gm-treat-grid' }, ...TREATMENTS.map((t) =>
      h('details', { class: 'card gm-treat', id: `t-${t.id}` },
        h('summary', {},
          h('span', { class: 'gm-treat-name', text: L(t.name) }),
          h('span', { class: 'gm-treat-short', text: L(t.short) })),
        h('p', { class: 'gm-treat-body', text: L(t.detail) }),
        h('p', { class: 'gm-src' }, ...srcRefs(t.src))))));
}

function sowingTable(s) {
  const temp = SOWING_TEMP[s.id] ?? { fr: s.sowing.temp, en: s.sowing.temp };
  const rows = [
    [L(STR.temp), L(temp)],
    [L(STR.depth), L(s.sowing.depth)],
    [L(STR.light), L(s.sowing.light)],
    [L(STR.time), L(s.sowing.time)],
  ];
  return h('div', { class: 'gm-table-wrap' },
    h('table', { class: 'kv gm-kv' },
      h('tbody', {}, ...rows.map(([k, v]) => h('tr', {}, h('th', { scope: 'row', text: k }), h('td', { text: v }))))));
}

function namesLine(s) {
  const group = (code, label, arr) => h('span', { lang: code, class: 'gm-name-lang' },
    h('span', { class: 'gm-lang-code', text: label }), ' ', arr.join(', '));
  return h('p', { class: 'gm-names' },
    h('strong', { text: L(STR.names) }), ' ',
    group('fr', 'FR', s.common.fr), ' · ',
    group('en', 'EN', s.common.en), ' · ',
    group('de', 'DE', s.common.de));
}

function recommendationBlock(s) {
  const r = s.recommendation;
  return h('div', { class: 'gm-reco' },
    h('h3', { text: L(STR.recommendation) }),
    h('p', { text: L(r.treatment) }),
    h('p', { class: 'gm-reco-note' }, h('strong', { text: L(STR.recoNote) }), ' ', L(r.note)),
    h('p', { class: 'gm-src' }, ...srcRefs(r.sources)));
}

function vendorMethodSection() {
  return h('section', { class: 'gm-section', 'aria-labelledby': 'gm-vendors-h' },
    h('h2', { id: 'gm-vendors-h', text: L(STR.vendors) }),
    h('p', { class: 'lead gm-lead', text: L(STR.vendorMethod) }));
}

function vendorBlock(s) {
  const notes = VENDOR_NOTES[s.id] ?? [];
  const disputes = VENDOR_DISPUTES.filter((d) => d.species === s.id);
  if (!notes.length && !disputes.length) return null;
  return h('div', { class: 'gm-vendors' },
    h('h3', { text: L(STR.vendors) }),
    h('ul', { class: 'gm-vendor-list' }, ...notes.map((n) => h('li', {},
      h('strong', { text: n.vendor }), ' ',
      h('span', { class: `gm-vendor-quality gm-vendor-${n.quality}`, text: L(VENDOR_QUALITY[n.quality]) }),
      n.label ? ` — ${n.label}` : '',
      ' ', ...srcRefs([n.src])))),
    disputes.length ? h('div', { class: 'gm-vendor-disputes' },
      h('h4', { text: L(STR.vendorDisputes) }),
      ...disputes.map((d) => h('p', { class: 'gm-reco-note' },
        h('strong', { text: d.vendor }), ' ', L(d.text), ' ', ...srcRefs([d.src])))) : null);
}

function protocolTable(s) {
  const steps = PROTOCOL_STEPS[s.id] ?? [];
  const vendorIds = [
    ...(VENDOR_NOTES[s.id] ?? []).map((n) => n.src),
    ...VENDOR_DISPUTES.filter((d) => d.species === s.id).map((d) => d.src),
  ];
  const sourceIds = [...new Set([
    ...s.sources, ...s.recommendation.sources, ...vendorIds,
    ...steps.flatMap((st) => st.sources ?? []),
  ])];
  const hasRoutes = steps.some((st) => st.route);
  const titleId = `sp-${s.id}-protocol-title`;
  return h('div', { class: 'gm-protocol-wrap', id: `sp-${s.id}-protocol` },
    h('h3', { class: 'gm-protocol-caption', id: titleId, text: L(STR.protocolCaption) }),
    h('div', { class: 'gm-table-scroll', tabindex: '0' },
      h('table', { class: `gm-protocol${hasRoutes ? ' gm-protocol-routed' : ''}`, 'aria-labelledby': titleId },
        h('thead', {}, h('tr', {},
          h('th', { scope: 'col', text: L(STR.order) }),
          h('th', { scope: 'col', text: L(STR.treatment) }),
          h('th', { scope: 'col', text: L(STR.status) }),
          hasRoutes ? h('th', { scope: 'col', text: L(STR.route) }) : null,
          h('th', { scope: 'col', text: L(STR.detail) }))),
        h('tbody', {}, ...steps.map((st, i) => {
          const treatment = TREAT.get(st.id);
          const label = L(STEP_LABELS[st.id]);
          const route = st.route ? L(st.route)
            : st.id === 'sow' ? L(STR.sharedRoute)
              : st.status === 'required' ? L(STR.mainRoute) : '—';
          return h('tr', { class: `gm-row-${st.status}` },
            h('th', { scope: 'row', text: String(i + 1) }),
            h('td', {}, treatment
              ? h('a', { class: 'gm-step-link', href: `#t-${st.id}` }, label)
              : label),
            h('td', {}, h('span', { class: `gm-step-status gm-status-${st.status}`, text: L(STEP_STATUS[st.status]) })),
            hasRoutes ? h('td', { class: 'gm-route-cell', text: route }) : null,
            h('td', {}, L(st.detail), ' ', ...srcRefs(st.sources ?? [])));
        })))),
    h('div', { class: 'gm-range-grid' },
      h('section', { class: 'gm-ranges' },
        h('h3', { text: L(STR.ranges) }),
        h('dl', { class: 'gm-reco-list' },
          h('div', {}, h('dt', { text: L(STR.recoTemp) }), h('dd', { text: L(s.recommendation.temperature) })),
          h('div', {}, h('dt', { text: L(STR.recoDuration) }), h('dd', { text: L(s.recommendation.duration) })),
          h('div', {}, h('dt', { text: L(STR.recoLight) }), h('dd', { text: L(s.recommendation.light) })))),
      h('section', { class: 'gm-ranges' },
        h('h3', { text: L(STR.sowingRanges) }),
        sowingTable(s))),
    h('p', { class: 'gm-src' }, ...srcRefs(sourceIds)),
    h('p', { class: 'gm-protocol-links' },
      h('a', { class: 'gm-chip', href: routeHref('germination', `${s.id}/discussion`) }, L(STR.toDiscussion))));
}

function discussionBlock(s) {
  const d = DORM.get(s.dormancy);
  const taxId = taxonomyId('germination', s.id);
  return h('details', { class: 'gm-discussion', id: `sp-${s.id}-discussion` },
    h('summary', { text: L(STR.discussion) }),
    h('div', { class: 'gm-discussion-body' },
      h('p', { class: 'gm-protocol-links' },
        h('a', { class: 'gm-chip', href: routeHref('germination', `${s.id}/protocol`) }, L(STR.backProtocol))),
      namesLine(s),
      h('p', { class: 'gm-sp-meta' },
        h('strong', { text: L(STR.family) }), ' ', s.family, ' · ',
        h('strong', { text: L(STR.dormancyLabel) }), ' ', L(d.name), ' ', ...srcRefs(['bask2004']),
        taxId ? [' · ', h('a', { class: 'gm-chip gm-sp-tax', href: routeHref('taxonomy', taxId) }, L(STR.inTaxo))] : null),
      h('p', {}, h('strong', { text: L(STR.seed) }), ' ', L(s.seed)),
      h('p', {}, h('strong', { text: L(STR.ecology) }), ' ', L(s.ecology.text), ' ', ...srcRefs(s.ecology.sources)),
      h('p', { class: 'gm-frost-line' },
        h('strong', { text: L(STR.hardiness) }), ' ',
        h('span', {
          class: `gm-frost ${s.hardiness.frostSafe ? 'gm-frost-ok' : 'gm-frost-no'}`,
          text: L(s.hardiness.frostSafe ? STR.frostOk : STR.frostNo),
        }), ' ',
        L(s.hardiness.text), ' ', ...srcRefs(s.hardiness.sources)),
      h('h3', { text: L(STR.fullProtocol) }),
      h('p', { text: L(s.protocol) }),
      recommendationBlock(s),
      vendorBlock(s),
      h('p', { class: 'gm-note' }, h('strong', { text: L(STR.watch) }), ' ', L(s.note)),
      h('p', { class: 'gm-src' }, ...srcRefs(s.sources))));
}

function speciesCard(s) {
  const d = DORM.get(s.dormancy);
  const card = h('details', { class: 'card gm-sp', id: `sp-${s.id}`, 'data-dorm': s.dormancy },
    h('summary', { class: 'gm-sp-sum' },
      h('span', { class: 'gm-sp-title' }, sci(s, { author: true }),
        h('span', { class: 'gm-sp-common', text: common(s) })),
      h('span', { class: 'gm-sp-badge' }, badge(s.dormancy), h('span', { class: 'gm-sp-badge-name', text: L(d.name) }))),
    h('div', { class: 'gm-sp-body' },
      protocolTable(s),
      discussionBlock(s),
      h('div', { class: 'gm-actions' },
        h('button', {
          type: 'button', class: 'gm-print',
          onclick: () => printNode({
            title: `${s.name} — ${common(s)}`,
            subtitle: `${L(d.name)} · ${s.family}`,
            node: card,
            sources: SOURCES,
          }),
        }, L(STR.printThis)),
        h('span', { class: 'gm-print-hint', text: L(STR.printHint) }))));
  return card;
}

function speciesSection() {
  const state = { q: '', dorm: 'all' };
  const box = h('div', { class: 'gm-sp-list' });
  const count = h('p', { class: 'hint gm-count', 'aria-live': 'polite' });

  const input = h('input', {
    type: 'search', id: 'gm-search', class: 'gm-search-in', autocomplete: 'off', spellcheck: 'false',
    placeholder: L(STR.searchPh), 'aria-label': L(STR.search),
  });
  const select = h('select', { id: 'gm-filter', class: 'gm-select', 'aria-label': L(STR.filter) });
  select.append(h('option', { value: 'all', text: L(STR.all) }));
  for (const d of DORMANCY) select.append(h('option', { value: d.id, text: `${d.abbr} — ${L(d.name)}` }));

  const printBtn = h('button', {
    type: 'button', class: 'gm-print',
    onclick: () => printNode({ title: L(STR.title), node: box, sources: SOURCES }),
  }, L(STR.print));

  function filtered() {
    const q = norm(state.q.trim());
    return SPECIES.filter((s) => (state.dorm === 'all' || s.dormancy === state.dorm)
      && (!q || HAY.get(s.id).includes(q)))
      .sort((a, b) => a.name.localeCompare(b.name, lang()));
  }

  function paint() {
    const items = filtered();
    box.replaceChildren(...(items.length
      ? items.map(speciesCard)
      : [h('p', { class: 'card gm-empty', text: L(STR.empty) })]));
    count.textContent = `${items.length} / ${SPECIES.length} ${L(STR.count)}`;
  }
  input.addEventListener('input', () => { state.q = input.value; paint(); });
  select.addEventListener('change', () => { state.dorm = select.value; paint(); });

  paint();
  return {
    section: h('section', { class: 'gm-section', 'aria-labelledby': 'gm-sp-h' },
      h('h2', { id: 'gm-sp-h', text: L(STR.species) }),
      h('p', { class: 'lead gm-lead' }, L(STR.speciesLead)),
      h('div', { class: 'card gm-controls' },
        h('div', { class: 'gm-field' }, h('label', { for: 'gm-search', text: L(STR.search) }), input),
        h('div', { class: 'gm-field gm-field-select' }, h('label', { for: 'gm-filter', text: L(STR.filter) }), select),
        count),
      h('div', { class: 'gm-toolbar' }, printBtn, h('span', { class: 'gm-print-hint', text: L(STR.printHint) })),
      box),
    focus(sub) {
      const [id, section] = String(sub).split('/');
      const s = SP.get(id);
      if (!s) return;
      if (state.q || state.dorm !== 'all') {
        state.q = ''; state.dorm = 'all'; input.value = ''; select.value = 'all';
        paint();
      }
      const card = document.getElementById(`sp-${s.id}`);
      if (!card) return;
      card.open = true;
      if (!section) {
        card.scrollIntoView({ block: 'start' });
        return;
      }
      if (!['protocol', 'discussion'].includes(section)) return;
      const target = document.getElementById(`sp-${s.id}-${section}`);
      if (!target) return;
      if (section === 'discussion') target.open = true;
      else {
        const discussion = document.getElementById(`sp-${s.id}-discussion`);
        if (discussion) discussion.open = false;
      }
      target.scrollIntoView({ block: 'start' });
    },
  };
}

function stepsSection() {
  return h('section', { class: 'gm-section', 'aria-labelledby': 'gm-steps-h' },
    h('h2', { id: 'gm-steps-h', text: L(STR.steps) }),
    h('p', { class: 'lead gm-lead' }, L(STR.stepsLead)),
    h('ol', { class: 'gm-steps' }, ...STEPS.map((st, i) =>
      h('li', { class: 'card gm-step' },
        h('h3', {}, h('span', { class: 'gm-step-n', text: String(i + 1) }), L(st.title)),
        h('p', { text: L(st.body) })))));
}

function confusionsSection() {
  return h('section', { class: 'gm-section', 'aria-labelledby': 'gm-conf-h' },
    h('h2', { id: 'gm-conf-h', text: L(STR.confusions) }),
    h('div', { class: 'gm-grid' }, ...CONFUSIONS.map((c) =>
      h('article', { class: 'card gm-conf' },
        h('p', { class: 'gm-wrong' }, h('span', { class: 'gm-tag gm-tag-wrong', text: L(STR.wrong) }), ' ', L(c.wrong)),
        h('p', { class: 'gm-right' }, h('span', { class: 'gm-tag gm-tag-right', text: L(STR.right) }), ' ', L(c.right)),
        h('p', { class: 'gm-src' }, ...srcRefs(c.src))))));
}

function correctionsSection() {
  return h('details', { class: 'gm-section gm-corrections', 'aria-labelledby': 'gm-corr-h' },
    h('summary', { id: 'gm-corr-h', text: L(STR.corrections) }),
    h('p', { class: 'lead gm-lead' }, L(STR.correctionsLead)),
    h('div', { class: 'gm-corr' }, ...CORRECTIONS.map((c, i) =>
      h('article', { class: 'card gm-corr-item' },
        h('h3', {}, h('span', { class: 'gm-corr-n', text: String(i + 1) }), L(c.title)),
        h('p', { text: L(c.body) }),
        c.src ? h('p', { class: 'gm-src' }, ...srcRefs(c.src)) : null))));
}

function sourcesSection() {
  return h('footer', { class: 'gm-section gm-sources sources' },
    h('h2', { text: L(STR.sources) }),
    list(),
    h('p', { class: 'small muted', text: L(STR.sourcesNote) }));
}

// ---------------------------------------------------------------- mount
let speciesPart = null;

export function mount(panel, sub) {
  speciesPart = speciesSection();
  panel.replaceChildren(
    h('header', { class: 'gm-head' },
      h('h1', { text: L(STR.title) }),
      h('p', { class: 'lead', text: L(STR.lead) }),
      stats(),
      crossLinks()),
    figures(),
    dormancySection(),
    treatmentsSection(),
    vendorMethodSection(),
    speciesPart.section,
    stepsSection(),
    confusionsSection(),
    correctionsSection(),
    sourcesSection());
  if (sub) speciesPart.focus(sub);
}

export function show(sub) {
  if (sub && speciesPart) speciesPart.focus(sub);
}
