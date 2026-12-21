// Plantation data: bilingual records, valid taxonomy links, source references
// and explicit gaps. The numerical values are checked against the cited
// documents rather than inferred from the prose.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SPECIES } from '../site/plantation/js/data.js';
import { COMPARISONS } from '../site/plantation/js/comparison-data.js';
import { SOURCES } from '../site/plantation/js/sources.js';
import { TAXA } from '../site/taxonomy/js/taxa.js';

const SOURCE_IDS = new Set(SOURCES.map((s) => s.id));
const TAX_IDS = new Set(TAXA.map((t) => t.id));
const hasBoth = (o) => typeof o?.en === 'string' && o.en.trim() && typeof o?.fr === 'string' && o.fr.trim();
const STATUSES = new Set(['regional', 'general', 'supplier', 'gap']);
const COMPARE_KINDS = new Set(['same', 'different', 'partial', 'gap']);

test('four requested species, with unique ids and taxonomy targets', () => {
  assert.deepEqual(SPECIES.map((s) => s.id), ['prunus-dulcis', 'actinidia-deliciosa', 'hippophae-rhamnoides', 'selenicereus-undatus']);
  assert.equal(new Set(SPECIES.map((s) => s.id)).size, SPECIES.length);
  for (const s of SPECIES) {
    assert.ok(TAX_IDS.has(s.taxonomyId), `${s.id} taxonomy target exists`);
    assert.ok(hasBoth(s.common) && hasBoth(s.summary), `${s.id} common name and summary bilingual`);
    assert.match(s.taxon, /^[A-Z][a-z]+ [a-z-]+$/, `${s.id} binomial`);
  }
});

test('sources have unique ids, references and https URLs', () => {
  assert.equal(SOURCE_IDS.size, SOURCES.length);
  for (const s of SOURCES) {
    assert.ok(s.text.length > 40, `${s.id} names the document and section`);
    assert.match(s.url, /^https:\/\//, `${s.id} https URL`);
  }
});

test('every fact and local note is bilingual, sourced and labelled', () => {
  for (const s of SPECIES) {
    assert.ok(s.facts.length >= 6, `${s.id} covers the requested subjects`);
    const ids = new Set();
    for (const f of s.facts) {
      assert.ok(!ids.has(f.id), `${s.id}: duplicate fact ${f.id}`);
      ids.add(f.id);
      assert.ok(hasBoth(f.label) && hasBoth(f.text), `${s.id}/${f.id} bilingual`);
      assert.ok(STATUSES.has(f.status), `${s.id}/${f.id} known status`);
      assert.ok(f.src.length > 0, `${s.id}/${f.id} sourced`);
      for (const id of f.src) assert.ok(SOURCE_IDS.has(id), `${s.id}/${f.id} cites ${id}`);
    }
    assert.ok(hasBoth(s.region.title) && hasBoth(s.region.text), `${s.id} local note bilingual`);
    assert.ok(s.region.src.length > 0, `${s.id} local note sourced`);
    for (const id of s.region.src) assert.ok(SOURCE_IDS.has(id), `${s.id} local note cites ${id}`);
  }
});

test('every source is cited and every gap is explicit', () => {
  const used = new Set();
  for (const s of SPECIES) {
    for (const f of s.facts) for (const id of f.src) used.add(id);
    for (const id of s.region.src) used.add(id);
    for (const c of COMPARISONS[s.id] ?? []) for (const id of c.src) used.add(id);
  }
  assert.deepEqual([...SOURCE_IDS].filter((id) => !used.has(id)), [], 'uncited sources');
  const argousier = SPECIES.find((s) => s.id === 'hippophae-rhamnoides');
  assert.equal(argousier.facts.find((f) => f.id === 'amendments').status, 'gap', 'argousier amendments are not invented');
  assert.equal(argousier.facts.find((f) => f.id === 'supplier-plants').status, 'supplier', 'argousier supplier offer stays commercial');
  for (const id of ['density', 'spacing']) {
    assert.equal(argousier.facts.find((f) => f.id === id).status, 'general', `argousier ${id} is labelled as a regional example`);
    assert.match(argousier.facts.find((f) => f.id === id).text.fr, /PACA/, `argousier ${id} keeps its geographical scope`);
  }
  const pitaya = SPECIES.find((s) => s.id === 'selenicereus-undatus');
  assert.equal(pitaya.facts.find((f) => f.id === 'density').status, 'gap', 'pitaya orchard density is not invented');
});

test('source comparisons cover every species and preserve real disagreements', () => {
  assert.deepEqual(Object.keys(COMPARISONS), SPECIES.map((s) => s.id));
  for (const s of SPECIES) {
    const rows = COMPARISONS[s.id];
    assert.ok(rows.length >= 7, `${s.id} has a substantial source comparison`);
    const ids = new Set();
    for (const c of rows) {
      assert.ok(!ids.has(c.id), `${s.id}: duplicate comparison ${c.id}`);
      ids.add(c.id);
      assert.ok(hasBoth(c.topic) && hasBoth(c.text), `${s.id}/${c.id} bilingual`);
      assert.ok(COMPARE_KINDS.has(c.kind), `${s.id}/${c.id} known comparison kind`);
      assert.ok(c.src.length > 0, `${s.id}/${c.id} sourced`);
      for (const id of c.src) assert.ok(SOURCE_IDS.has(id), `${s.id}/${c.id} cites ${id}`);
    }
    assert.ok(rows.some((c) => c.kind === 'different'), `${s.id} reports at least one disagreement`);
  }
  const almond = COMPARISONS['prunus-dulcis'].find((c) => c.id === 'density-spacing');
  assert.match(almond.text.fr, /238–280/);
  assert.match(almond.text.fr, /238–333/);
  const argousier = COMPARISONS['hippophae-rhamnoides'].find((c) => c.id === 'size-pruning');
  assert.match(argousier.text.fr, /6 m sur 2,5 m/);
  assert.match(argousier.text.fr, /2–3 m/);
  const pitaya = COMPARISONS['selenicereus-undatus'].find((c) => c.id === 'climate');
  assert.match(pitaya.text.fr, /au moins 10 °C/);
  assert.match(pitaya.text.fr, /au-dessus de 5 °C/);
  const pitayaDensity = COMPARISONS['selenicereus-undatus'].find((c) => c.id === 'density-spacing');
  assert.match(pitayaDensity.text.fr, /9–15 pieds/);
  assert.match(pitayaDensity.text.fr, /50 cm/);
  const pitayaFertilizer = COMPARISONS['selenicereus-undatus'].find((c) => c.id === 'fertilizer');
  assert.match(pitayaFertilizer.text.fr, /300 unités d’azote/);
  assert.match(pitayaFertilizer.text.fr, /146 UF d’azote/);
  assert.match(pitayaFertilizer.text.fr, /1–1,5 once/);
  const pitayaPruning = COMPARISONS['selenicereus-undatus'].find((c) => c.id === 'support-pruning');
  assert.match(pitayaPruning.text.fr, /sept fois moins élevée/);
  assert.match(pitayaPruning.text.fr, /8 % de pousses nouvelles/);
  const pitayaSoil = COMPARISONS['selenicereus-undatus'].find((c) => c.id === 'technical-soil');
  assert.match(pitayaSoil.text.fr, /5,5 à 7,0/);
  assert.match(pitayaSoil.text.fr, /4 dS\/m/);
  const pitayaPollination = COMPARISONS['selenicereus-undatus'].find((c) => c.id === 'pollination');
  assert.match(pitayaPollination.text.fr, /auto-compatibles/);
  assert.match(pitayaPollination.text.fr, /partiellement auto-compatible/);
});

test('key orchard values match the cited documents', () => {
  const almond = SPECIES.find((s) => s.id === 'prunus-dulcis');
  assert.match(almond.facts.find((f) => f.id === 'density').text.fr, /238 à 280 arbres\/ha/);
  assert.match(almond.facts.find((f) => f.id === 'spacing').text.fr, /6–7 m/);
  assert.match(almond.facts.find((f) => f.id === 'date').text.fr, /janvier\/février/);
  const kiwi = SPECIES.find((s) => s.id === 'actinidia-deliciosa');
  assert.match(kiwi.facts.find((f) => f.id === 'spacing').text.fr, /5–6 m entre rangs/);
  assert.match(kiwi.facts.find((f) => f.id === 'density').text.fr, /300–800 pieds femelles\/ha/);
  assert.match(kiwi.facts.find((f) => f.id === 'amendments').text.fr, /50–100 t\/ha/);
  assert.match(kiwi.facts.find((f) => f.id === 'density').text.fr, /2 000 plants\/ha/);
  const argousier = SPECIES.find((s) => s.id === 'hippophae-rhamnoides');
  assert.match(argousier.facts.find((f) => f.id === 'density').text.fr, /4 × 1,5 m/);
  const pitaya = SPECIES.find((s) => s.id === 'selenicereus-undatus');
  assert.match(pitaya.facts.find((f) => f.id === 'date').text.fr, /mai à septembre/);
});
