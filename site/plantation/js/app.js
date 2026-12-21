// Plantation: sourced establishment guidance for four species. The page
// deliberately keeps regional references, general sources, supplier advice
// and missing information visibly separate.
import { lang } from '../../assets/site.js';
import { routeHref } from '../../assets/route.js';
import { h, citer } from '../../assets/ui.js';
import { SPECIES } from './data.js';
import { COMPARISONS } from './comparison-data.js';
import { SOURCES } from './sources.js';

const L = (o) => (o ? o[lang()] ?? o.en : '');
const { cite, list } = citer(SOURCES);

const STR = {
  title: { en: 'Planting: soil, spacing, dates and care', fr: 'Plantation : sol, espacement, dates et conduite' },
  lead: {
    en: 'Four species, with the source and the geographical scope of each recommendation, plus source-by-source comparisons of disagreements. Orchard densities are not garden spacings; a supplier’s rate is not a universal rule.',
    fr: 'Quatre espèces, avec la source et le cadre géographique de chaque recommandation, plus des comparaisons des désaccords entre sources. Les densités de verger ne sont pas des espacements de jardin ; le taux d’un fournisseur n’est pas une règle universelle.',
  },
  focusTitle: { en: 'Aude / Pouzols-Minervois', fr: 'Aude / Pouzols-Minervois' },
  focus: {
    en: 'The almond brochures are Occitanie references and name the Aude chamber among their technical partners. Kiwifruit has regional South-West references but no verified Aude protocol; sea buckthorn has general and PACA examples; dragon fruit has Mediterranean trials and a 2026 Iberian review but no verified Occitanie open-field protocol. Pot, shelter and experimental greenhouse contexts remain distinct, and local limits are explicit rather than invented.',
    fr: 'Les brochures de l’amandier sont des références Occitanie et citent la Chambre d’agriculture de l’Aude parmi leurs partenaires techniques. Le kiwi a des références Sud-Ouest mais aucun protocole Aude vérifié ; l’argousier a des informations générales et des exemples PACA ; la pitaya a des essais scientifiques méditerranéens et une revue ibérique 2026, mais aucun protocole de pleine terre occitan vérifié. Les contextes en pot, sous abri et en serre restent distincts, et les limites locales sont explicites plutôt qu’inventées.',
  },
  species: { en: 'Species', fr: 'Espèces' },
  taxonomy: { en: 'Taxonomy', fr: 'Taxonomie' },
  sources: { en: 'Sources', fr: 'Sources' },
  sourceNote: {
    en: 'Regional reference = technical document for Occitanie; general source = not specific to Aude; supplier = commercial recommendation; not found = no reliable value in the consulted documents.',
    fr: 'Référence régionale = document technique pour l’Occitanie ; source générale = non spécifique à l’Aude ; fournisseur = recommandation commerciale ; non trouvé = aucune valeur fiable dans les documents consultés.',
  },
  comparison: { en: 'Source comparison', fr: 'Comparaison des sources' },
  comparisonNote: {
    en: 'Each row reports what the consulted sources say, including different production systems. A difference is not resolved by averaging or by choosing a supplier.',
    fr: 'Chaque ligne rapporte ce que disent les sources consultées, y compris les systèmes de production différents. Un désaccord n’est pas résolu par une moyenne ni par le choix d’un fournisseur.',
  },
};

const STATUS = {
  regional: { en: 'Regional reference', fr: 'Référence régionale' },
  general: { en: 'General source', fr: 'Source générale' },
  supplier: { en: 'Supplier recommendation', fr: 'Recommandation fournisseur' },
  gap: { en: 'Not found in consulted sources', fr: 'Non trouvé dans les sources consultées' },
};

const COMPARE_KIND = {
  same: { en: 'Sources concordant', fr: 'Sources concordantes' },
  different: { en: 'Disagreement or different systems', fr: 'Désaccord ou systèmes différents' },
  partial: { en: 'Partial comparison', fr: 'Comparaison partielle' },
  gap: { en: 'No comparison possible', fr: 'Comparaison impossible' },
};

function comparisonBlock(s) {
  const rows = COMPARISONS[s.id] ?? [];
  if (!rows.length) return null;
  return h('section', { class: 'pl-comparisons', 'aria-labelledby': `${s.id}-comparison-h` },
    h('h3', { id: `${s.id}-comparison-h`, text: L(STR.comparison) }),
    h('p', { class: 'pl-compare-note', text: L(STR.comparisonNote) }),
    h('div', { class: 'pl-compare-list' }, ...rows.map((c) => h('article', {
      class: 'pl-compare',
      id: `${s.id}-compare-${c.id}`,
    },
    h('div', { class: 'pl-compare-head' },
      h('h4', {}, L(c.topic)),
      h('span', { class: `pl-compare-kind pl-compare-${c.kind}` }, L(COMPARE_KIND[c.kind]))),
    h('p', {}, L(c.text)),
    h('p', { class: 'pl-src' }, cite(...c.src))))));
}

function speciesSection(s) {
  const facts = s.facts.map((f) => h('article', { class: 'pl-fact card', id: `${s.id}-${f.id}` },
    h('div', { class: 'pl-fact-head' },
      h('h3', {}, L(f.label)),
      h('span', { class: `pl-status pl-status-${f.status}` }, L(STATUS[f.status]))),
    h('p', {}, L(f.text)),
    h('p', { class: 'pl-src' }, cite(...f.src))));

  return h('section', { class: 'pl-species card', id: s.id },
    h('div', { class: 'pl-species-head' },
      h('h2', {}, L(s.common)),
      h('a', { class: 'pl-sci', href: routeHref('taxonomy', s.taxonomyId) }, h('i', {}, s.taxon)),
      h('a', { class: 'pl-chip', href: routeHref('taxonomy', s.taxonomyId) }, L(STR.taxonomy))),
    h('p', { class: 'pl-common' }, L(s.summary)),
    h('div', { class: 'pl-facts' }, ...facts),
    comparisonBlock(s),
    h('aside', { class: 'pl-region' },
      h('h3', {}, L(s.region.title)),
      h('p', {}, L(s.region.text)),
      h('p', { class: 'pl-src' }, cite(...s.region.src))));
}

export function mount(panel, sub) {
  panel.replaceChildren(
    h('header', { class: 'pl-head' },
      h('h1', {}, L(STR.title)),
      h('p', { class: 'lead' }, L(STR.lead))),
    h('aside', { class: 'pl-local' },
      h('h2', {}, L(STR.focusTitle)),
      h('p', {}, L(STR.focus))),
    h('nav', { class: 'pl-nav', 'aria-label': L(STR.species) },
      ...SPECIES.map((s) => h('a', { class: 'pl-chip', href: routeHref('plantation', s.id) }, L(s.common)))),
    h('p', { class: 'muted' }, L(STR.sourceNote)),
    ...SPECIES.map(speciesSection),
    h('footer', { class: 'pl-sources' },
      h('h2', {}, L(STR.sources)),
      list()),
  );
  show(sub);
}

export function show(sub) {
  if (!sub) return;
  const el = document.getElementById(sub);
  if (el) el.scrollIntoView({ block: 'start' });
}
