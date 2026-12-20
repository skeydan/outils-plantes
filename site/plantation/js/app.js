// Plantation: sourced establishment guidance for three species. The page
// deliberately keeps regional references, general sources, supplier advice
// and missing information visibly separate.
import { lang } from '../../assets/site.js';
import { routeHref } from '../../assets/route.js';
import { h, citer } from '../../assets/ui.js';
import { SPECIES } from './data.js';
import { SOURCES } from './sources.js';

const L = (o) => (o ? o[lang()] ?? o.en : '');
const { cite, list } = citer(SOURCES);

const STR = {
  title: { en: 'Planting: soil, spacing, dates and care', fr: 'Plantation : sol, espacement, dates et conduite' },
  lead: {
    en: 'Three species, with the source and the geographical scope of each recommendation. Orchard densities are not garden spacings; a supplier’s rate is not a universal rule.',
    fr: 'Trois espèces, avec la source et le cadre géographique de chaque recommandation. Les densités de verger ne sont pas des espacements de jardin ; le taux d’un fournisseur n’est pas une règle universelle.',
  },
  focusTitle: { en: 'Aude / Pouzols-Minervois', fr: 'Aude / Pouzols-Minervois' },
  focus: {
    en: 'The almond brochure is an Occitanie reference and names the Aude chamber among its technical partners. For kiwifruit and sea buckthorn, no Aude-specific protocol was verified in the consulted documents. Local notes are therefore explicit rather than invented.',
    fr: 'La brochure de l’amandier est une référence Occitanie et cite la Chambre d’agriculture de l’Aude parmi ses partenaires techniques. Pour le kiwi et l’argousier, aucun protocole propre à l’Aude n’a été vérifié dans les documents consultés. Les notes locales sont donc explicites plutôt qu’inventées.',
  },
  species: { en: 'Species', fr: 'Espèces' },
  taxonomy: { en: 'Taxonomy', fr: 'Taxonomie' },
  sources: { en: 'Sources', fr: 'Sources' },
  sourceNote: {
    en: 'Regional reference = technical document for Occitanie; general source = not specific to Aude; supplier = commercial recommendation; not found = no reliable value in the consulted documents.',
    fr: 'Référence régionale = document technique pour l’Occitanie ; source générale = non spécifique à l’Aude ; fournisseur = recommandation commerciale ; non trouvé = aucune valeur fiable dans les documents consultés.',
  },
};

const STATUS = {
  regional: { en: 'Regional reference', fr: 'Référence régionale' },
  general: { en: 'General source', fr: 'Source générale' },
  supplier: { en: 'Supplier recommendation', fr: 'Recommandation fournisseur' },
  gap: { en: 'Not found in consulted sources', fr: 'Non trouvé dans les sources consultées' },
};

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
