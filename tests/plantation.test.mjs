// Plantation: canonical bilingual facts, short linked discussions, valid
// sources and aliases, explicit gaps, and the key values checked against the
// cited documents. Old anchors must continue to resolve after reorganisation.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SPECIES, FACT_ALIASES } from '../site/plantation/js/data.js';
import { COMPARISONS, COMPARISON_ALIASES } from '../site/plantation/js/comparison-data.js';
import { SOURCES } from '../site/plantation/js/sources.js';
import { TAXA } from '../site/taxonomy/js/taxa.js';

const SOURCE_IDS = new Set(SOURCES.map((s) => s.id));
const TAX_IDS = new Set(TAXA.map((t) => t.id));
const hasBoth = (o) => typeof o?.en === 'string' && o.en.trim() && typeof o?.fr === 'string' && o.fr.trim();
const STATUSES = new Set(['regional', 'general', 'gap']);
const COMPARE_KINDS = new Set(['same', 'different', 'partial', 'gap']);
const species = (id) => SPECIES.find((s) => s.id === id);
const fact = (id, factId) => species(id).facts.find((f) => f.id === factId);

test('four requested species, with unique ids and taxonomy targets', () => {
  assert.deepEqual(SPECIES.map((s) => s.id), ['prunus-dulcis', 'actinidia-deliciosa', 'hippophae-rhamnoides', 'selenicereus-undatus']);
  assert.equal(new Set(SPECIES.map((s) => s.id)).size, SPECIES.length);
  for (const s of SPECIES) {
    assert.ok(TAX_IDS.has(s.taxonomyId), `${s.id} taxonomy target exists`);
    assert.ok(hasBoth(s.common) && hasBoth(s.summary), `${s.id} common name and summary bilingual`);
    assert.match(s.taxon, /^[A-Z][a-z]+ [a-z-]+$/, `${s.id} binomial`);
    assert.ok(!('region' in s), `${s.id} has no personalised regional aside`);
  }
});

test('sources have unique ids, references, https URLs and the new Kiwiverse pages', () => {
  assert.equal(SOURCE_IDS.size, SOURCES.length);
  for (const s of SOURCES) {
    assert.ok(s.text.length > 40, `${s.id} names the document and section`);
    assert.match(s.url, /^https:\/\//, `${s.id} https URL`);
  }
  assert.equal(SOURCES.find((s) => s.id === 'kiwiverse-fertilization').url,
    'https://plants-kiwi.com/pages/fertilisation-fumure-du-kiwi-de-la-plantation-a-la-production');
  assert.equal(SOURCES.find((s) => s.id === 'kiwiverse-pollination').url,
    'https://plants-kiwi.com/pages/pollinisation-des-kiwis-comment-la-favoriser');
});

test('every canonical fact is bilingual, sourced, labelled and uniquely anchored', () => {
  for (const s of SPECIES) {
    assert.ok(s.facts.length >= 7, `${s.id} covers the requested subjects`);
    const ids = new Set();
    for (const f of s.facts) {
      const anchor = `${s.id}-${f.id}`;
      assert.ok(!ids.has(f.id), `${anchor}: duplicate fact`);
      ids.add(f.id);
      assert.ok(hasBoth(f.label) && hasBoth(f.text), `${anchor} bilingual`);
      assert.ok(STATUSES.has(f.status), `${anchor} known status`);
      assert.ok(f.src.length > 0, `${anchor} sourced`);
      for (const id of f.src) assert.ok(SOURCE_IDS.has(id), `${anchor} cites ${id}`);
    }
  }
  assert.equal(fact('hippophae-rhamnoides', 'amendments').status, 'gap');
  assert.equal(fact('hippophae-rhamnoides', 'supplier-plants').status, 'general');
  assert.equal(fact('selenicereus-undatus', 'density'), undefined);
});

test('every source is cited and every discussion links to canonical facts', () => {
  const used = new Set();
  assert.deepEqual(Object.keys(COMPARISONS), SPECIES.map((s) => s.id));
  for (const s of SPECIES) {
    const factIds = new Set(s.facts.map((f) => f.id));
    for (const f of s.facts) for (const id of f.src) used.add(id);
    const rows = COMPARISONS[s.id];
    assert.ok(rows.length >= 3, `${s.id} has a concise discussion`);
    const ids = new Set();
    for (const c of rows) {
      const anchor = `${s.id}-compare-${c.id}`;
      assert.ok(!ids.has(c.id), `${anchor}: duplicate discussion`);
      ids.add(c.id);
      assert.ok(hasBoth(c.topic) && hasBoth(c.text), `${anchor} bilingual`);
      assert.ok(COMPARE_KINDS.has(c.kind), `${anchor} known comparison kind`);
      assert.ok(c.src.length > 0, `${anchor} sourced`);
      for (const id of c.src) {
        used.add(id);
        assert.ok(SOURCE_IDS.has(id), `${anchor} cites ${id}`);
      }
      assert.ok(c.refs.length > 0, `${anchor} links to facts`);
      for (const id of c.refs) assert.ok(factIds.has(id), `${anchor} references ${id}`);
    }
  }
  assert.deepEqual([...SOURCE_IDS].filter((id) => !used.has(id)), [], 'uncited sources');
});

test('old fact and discussion anchors resolve to existing canonical targets', () => {
  const anchors = new Set(SPECIES.map((s) => s.id));
  for (const s of SPECIES) {
    for (const f of s.facts) anchors.add(`${s.id}-${f.id}`);
    anchors.add(`${s.id}-facts`);
    anchors.add(`${s.id}-discussion`);
    for (const c of COMPARISONS[s.id]) anchors.add(`${s.id}-compare-${c.id}`);
  }
  for (const [oldAnchor, newAnchor] of Object.entries({ ...FACT_ALIASES, ...COMPARISON_ALIASES })) {
    assert.ok(anchors.has(newAnchor), `${oldAnchor} -> ${newAnchor}`);
  }
  assert.equal(FACT_ALIASES['prunus-dulcis-spacing'], 'prunus-dulcis-density');
  assert.equal(FACT_ALIASES['hippophae-rhamnoides-spacing'], 'hippophae-rhamnoides-density');
  assert.equal(FACT_ALIASES['selenicereus-undatus-technical-pollination'], 'selenicereus-undatus-pollination');
  assert.equal(COMPARISON_ALIASES['hippophae-rhamnoides-compare-supplier'], 'hippophae-rhamnoides-supplier-plants');
});

test('Kiwiverse fertilisation and between-row cover crops are present in FR and EN', () => {
  const planting = fact('actinidia-deliciosa', 'amendments-kiwiverse');
  assert.match(planting.text.fr, /50–100 t\/ha/);
  assert.match(planting.text.fr, /15 kg/);
  assert.match(planting.text.fr, /640 kg\/ha/);
  assert.match(planting.text.fr, /6-3-3/);
  assert.match(planting.text.en, /640 kg\/ha/);
  const production = fact('actinidia-deliciosa', 'fertilization-production');
  assert.match(production.text.fr, /150 unités d’azote/);
  assert.match(production.text.fr, /1 000 kg\/ha/);
  assert.match(production.text.fr, /6-4-3/);
  assert.match(production.text.fr, /30 t\/ha/);
  assert.match(production.text.en, /1,000 kg\/ha/);
  const covers = fact('actinidia-deliciosa', 'green-manure');
  assert.match(covers.text.fr, /luzerne, trèfle ou phacélie/);
  assert.match(covers.text.fr, /entre les rangs/);
  assert.match(covers.text.en, /alfalfa, clover or phacelia/);
  assert.match(covers.text.en, /between kiwifruit rows/);
  assert.ok(covers.src.includes('kiwiverse-calendar') && covers.src.includes('kiwiverse-pollination'));
});

test('key orchard values and former comparison-only facts remain canonical', () => {
  const almondDensity = fact('prunus-dulcis', 'density').text.fr;
  assert.match(almondDensity, /238–280/);
  assert.match(almondDensity, /238–333/);
  assert.match(almondDensity, /6–7 m/);
  assert.match(fact('prunus-dulcis', 'amendments').text.fr, /30-30-0/);
  assert.match(fact('prunus-dulcis', 'water').text.fr, /300 mm/);

  const kiwiSpacing = fact('actinidia-deliciosa', 'spacing').text.fr;
  assert.match(kiwiSpacing, /4,5–5 m/);
  assert.match(kiwiSpacing, /1,5 m/);
  assert.match(fact('actinidia-deliciosa', 'water').text.fr, /1,6 L\/h/);
  assert.match(fact('actinidia-deliciosa', 'water').text.fr, /35–40 L\/h/);
  assert.match(fact('actinidia-deliciosa', 'labor').text.fr, /54 h de main-d’œuvre/);

  const hardiness = fact('hippophae-rhamnoides', 'climate').text.fr;
  assert.match(hardiness, /−25 °C/);
  assert.match(hardiness, /−45 °C/);
  assert.match(hardiness, /−43 °C à \+40 °C/);
  assert.match(hardiness, /1 800 m/);
  assert.match(fact('hippophae-rhamnoides', 'density').text.fr, /4 × 1,5 m/);
  assert.match(fact('hippophae-rhamnoides', 'density').text.fr, /1 666 à 2 500/);
  assert.match(fact('hippophae-rhamnoides', 'sex').text.fr, /6–9 femelles/);
  assert.match(fact('hippophae-rhamnoides', 'sex').text.fr, /6–8 femelles/);
  assert.match(fact('hippophae-rhamnoides', 'supplier-plants').text.fr, /9 cm/);
  assert.match(fact('hippophae-rhamnoides', 'supplier-plants').text.fr, /77 unités/);
  assert.match(fact('hippophae-rhamnoides', 'varieties').text.fr, /Friesdorfer Orange/);
  assert.match(fact('hippophae-rhamnoides', 'water').text.fr, /400 mm/);
  assert.match(fact('hippophae-rhamnoides', 'size').text.fr, /6 m sur 2,5 m/);
  assert.match(fact('hippophae-rhamnoides', 'size').text.fr, /2–3 m/);

  const pitayaSoil = fact('selenicereus-undatus', 'technical-soil').text.fr;
  assert.match(pitayaSoil, /46,4 %/);
  assert.match(pitayaSoil, /20,6 %/);
  assert.match(pitayaSoil, /33,0 %/);
  assert.match(pitayaSoil, /5,5 à 7,0/);
  assert.match(pitayaSoil, /4 dS\/m/);
  assert.match(fact('selenicereus-undatus', 'technical-water').text.fr, /10–15 jours/);
  assert.match(fact('selenicereus-undatus', 'technical-density').text.fr, /9–15 pieds/);
  assert.match(fact('selenicereus-undatus', 'technical-density').text.fr, /50 cm/);
  const fertilizer = fact('selenicereus-undatus', 'technical-fertilizer').text.fr;
  assert.match(fertilizer, /300 unités d’azote/);
  assert.match(fertilizer, /146 UF d’azote/);
  assert.match(fertilizer, /1–1,5 once/);
  assert.match(fact('selenicereus-undatus', 'technical-pruning').text.fr, /sept fois moins élevée/);
  assert.match(fact('selenicereus-undatus', 'technical-pruning').text.fr, /8 % de pousses nouvelles/);
  const climate = fact('selenicereus-undatus', 'technical-climate').text.fr;
  assert.match(climate, /au moins 10 °C/);
  assert.match(climate, /0 °C/);
  assert.match(climate, /5 °C/);
  assert.match(climate, /29\/19 °C/);
  assert.match(fact('selenicereus-undatus', 'pollination').text.fr, /auto-compatibles/);
  assert.match(fact('selenicereus-undatus', 'pollination').text.fr, /partiellement auto-compatible/);
});
