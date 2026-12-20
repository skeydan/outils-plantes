// Plantation data: bilingual records, valid taxonomy links, source references
// and explicit gaps. The numerical values are checked against the cited
// documents rather than inferred from the prose.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SPECIES } from '../site/plantation/js/data.js';
import { SOURCES } from '../site/plantation/js/sources.js';
import { TAXA } from '../site/taxonomy/js/taxa.js';

const SOURCE_IDS = new Set(SOURCES.map((s) => s.id));
const TAX_IDS = new Set(TAXA.map((t) => t.id));
const hasBoth = (o) => typeof o?.en === 'string' && o.en.trim() && typeof o?.fr === 'string' && o.fr.trim();
const STATUSES = new Set(['regional', 'general', 'supplier', 'gap']);

test('three requested species, with unique ids and taxonomy targets', () => {
  assert.deepEqual(SPECIES.map((s) => s.id), ['prunus-dulcis', 'actinidia-deliciosa', 'hippophae-rhamnoides']);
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
  }
  assert.deepEqual([...SOURCE_IDS].filter((id) => !used.has(id)), [], 'uncited sources');
  const argousier = SPECIES.find((s) => s.id === 'hippophae-rhamnoides');
  for (const id of ['amendments', 'density', 'spacing']) {
    assert.equal(argousier.facts.find((f) => f.id === id).status, 'gap', `argousier ${id} is not invented`);
  }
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
});
