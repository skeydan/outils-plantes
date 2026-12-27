// Plantation: canonical sourced facts first, then short discussions that link
// back to them. Species and discussions are collapsible; old anchors resolve
// through explicit aliases after the content reorganisation.
import { lang } from '../../assets/site.js';
import { routeHref } from '../../assets/route.js';
import { h, citer } from '../../assets/ui.js';
import { SPECIES, FACT_ALIASES } from './data.js';
import { COMPARISONS, COMPARISON_ALIASES } from './comparison-data.js';
import { SOURCES } from './sources.js';

const L = (o) => (o ? o[lang()] ?? o.en : '');
const { cite, list } = citer(SOURCES);

const STR = {
  title: { en: 'Planting: facts first, then discussion', fr: 'Plantation : les faits, puis la discussion' },
  lead: {
    en: 'Four species. Sourced facts come first; a collapsible discussion links back to them instead of repeating the figures. Orchard densities are not garden spacings.',
    fr: 'Quatre espèces. Les faits sourcés viennent d’abord ; une discussion repliable renvoie à ces fiches au lieu de répéter les chiffres. Les densités de verger ne sont pas des espacements de jardin.',
  },
  species: { en: 'Species', fr: 'Espèces' },
  taxonomy: { en: 'Taxonomy', fr: 'Taxonomie' },
  facts: { en: 'Facts', fr: 'Faits' },
  discussion: { en: 'Discussion', fr: 'Discussion' },
  backFacts: { en: '↑ Back to the facts', fr: '↑ Retour aux faits' },
  sources: { en: 'Sources', fr: 'Sources' },
  sourceNote: {
    en: 'Each fact carries its sources. “Regional” and “general” describe the documented context; “not found” means absent from the consulted documents.',
    fr: 'Chaque fait porte ses sources. « Régional » et « général » décrivent le contexte documenté ; « non trouvé » signale une absence dans les documents consultés.',
  },
  comparisonNote: {
    en: 'These short syntheses identify agreements and differences and link to the numbered facts.',
    fr: 'Ces synthèses courtes signalent convergences et différences et renvoient aux faits chiffrés.',
  },
};

const STATUS = {
  regional: { en: 'Regional reference', fr: 'Référence régionale' },
  general: { en: 'General source', fr: 'Source générale' },
  gap: { en: 'Not found in consulted sources', fr: 'Non trouvé dans les sources consultées' },
};

const COMPARE_KIND = {
  same: { en: 'Agreement', fr: 'Convergence' },
  different: { en: 'Difference', fr: 'Différence' },
  partial: { en: 'Complement', fr: 'Complément' },
  gap: { en: 'Not comparable', fr: 'Non comparable' },
};

const ALIASES = { ...FACT_ALIASES, ...COMPARISON_ALIASES };

function factLink(s, id) {
  const fact = s.facts.find((f) => f.id === id);
  if (!fact) throw new Error(`unknown fact ${s.id}/${id}`);
  return h('a', { class: 'pl-chip', href: `#${s.id}-${id}` }, L(fact.label));
}

function comparisonBlock(s) {
  const rows = COMPARISONS[s.id] ?? [];
  if (!rows.length) return null;
  return h('details', { class: 'pl-discussion', id: `${s.id}-discussion` },
    h('summary', {},
      h('span', { text: L(STR.discussion) }),
      h('span', { class: 'pl-discussion-count', text: String(rows.length) })),
    h('div', { class: 'pl-discussion-body' },
      h('p', { class: 'pl-compare-note', text: L(STR.comparisonNote) }),
      h('p', { class: 'pl-links' }, h('a', { class: 'pl-chip', href: `#${s.id}-facts` }, L(STR.backFacts))),
      h('div', { class: 'pl-compare-list' }, ...rows.map((c) => h('article', {
        class: 'pl-compare',
        id: `${s.id}-compare-${c.id}`,
      },
      h('div', { class: 'pl-compare-head' },
        h('h4', {}, L(c.topic)),
        h('span', { class: `pl-compare-kind pl-compare-${c.kind}` }, L(COMPARE_KIND[c.kind]))),
      h('p', {}, L(c.text)),
      c.refs?.length ? h('div', { class: 'pl-links' }, ...c.refs.map((id) => factLink(s, id))) : null,
      h('p', { class: 'pl-src' }, cite(...c.src)))))));
}

function speciesSection(s) {
  return h('details', { class: 'pl-species card', id: s.id },
    h('summary', { class: 'pl-species-sum' },
      h('span', { class: 'pl-species-name', text: L(s.common) }),
      h('i', { class: 'pl-sci', text: s.taxon })),
    h('div', { class: 'pl-species-body' },
      h('div', { class: 'pl-species-head' },
        h('a', { class: 'pl-chip', href: routeHref('taxonomy', s.taxonomyId) }, L(STR.taxonomy)),
        h('a', { class: 'pl-chip', href: `#${s.id}-facts` }, L(STR.facts)),
        h('a', { class: 'pl-chip', href: `#${s.id}-discussion` }, L(STR.discussion))),
      h('p', { class: 'pl-common' }, L(s.summary)),
      h('section', { class: 'pl-facts-section', id: `${s.id}-facts`, 'aria-labelledby': `${s.id}-facts-h` },
        h('h3', { id: `${s.id}-facts-h`, text: L(STR.facts) }),
        h('div', { class: 'pl-facts' }, ...s.facts.map((f) => h('article', {
          class: 'pl-fact card', id: `${s.id}-${f.id}`,
        },
        h('div', { class: 'pl-fact-head' },
          h('h4', {}, L(f.label)),
          STATUS[f.status] ? h('span', { class: `pl-status pl-status-${f.status}` }, L(STATUS[f.status])) : null),
        h('p', {}, L(f.text)),
        h('p', { class: 'pl-src' }, cite(...f.src)))))),
      comparisonBlock(s)));
}

export function mount(panel, sub) {
  panel.replaceChildren(
    h('header', { class: 'pl-head' },
      h('h1', {}, L(STR.title)),
      h('p', { class: 'lead' }, L(STR.lead))),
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
  let id = sub;
  const seen = new Set();
  while (ALIASES[id] && !seen.has(id)) {
    seen.add(id);
    id = ALIASES[id];
  }
  const el = document.getElementById(id);
  if (!el) return;
  for (let d = el.closest('details'); d; d = d.parentElement?.closest('details')) d.open = true;
  el.scrollIntoView({ block: 'start' });
}
