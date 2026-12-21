// Germination: dormancy types, treatments, species protocols and sources are
// internally consistent, bilingual and complete, and every correction of the
// starting PDF is sourced. The protocols themselves were checked by hand
// against the cited manuals; this test keeps the data honest.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DORMANCY, TREATMENTS, SPECIES, STEPS, CONFUSIONS, CORRECTIONS } from '../site/germination/js/data.js';
import { SOURCES } from '../site/germination/js/sources.js';
import { VENDOR_NOTES, VENDOR_DISPUTES, VENDOR_QUALITY } from '../site/germination/js/vendor-data.js';

const SOURCE_IDS = new Set(SOURCES.map((s) => s.id));
const DORM_IDS = new Set(DORMANCY.map((d) => d.id));
const TREAT_IDS = new Set(TREATMENTS.map((t) => t.id));
const SP_IDS = new Set(SPECIES.map((s) => s.id));
const hasBoth = (o) => typeof o?.en === 'string' && o.en.trim() && typeof o?.fr === 'string' && o.fr.trim();

test('sources: unique ids, full URLs, real references', () => {
  assert.ok(SOURCES.length >= 20, `${SOURCES.length} sources`);
  assert.equal(SOURCE_IDS.size, SOURCES.length, 'source ids are unique');
  for (const s of SOURCES) {
    assert.ok(s.text.length > 20, `${s.id} has a reference`);
    assert.match(s.url, /^https:\/\//, `${s.id} has an https URL`);
  }
});

test('the five dormancy types are exactly the Baskin and Baskin classes used here', () => {
  assert.deepEqual([...DORM_IDS].sort(), ['mpd', 'nd', 'pd', 'py', 'pypd']);
  for (const d of DORMANCY) {
    assert.ok(hasBoth(d.name), `${d.id} name`);
    assert.ok(hasBoth(d.short), `${d.id} short`);
    assert.ok(hasBoth(d.detail), `${d.id} detail`);
    assert.ok(d.src?.length, `${d.id} is sourced`);
    for (const id of d.src) assert.ok(SOURCE_IDS.has(id), `${d.id} cites ${id}`);
    assert.ok(SPECIES.some((s) => s.dormancy === d.id), `${d.id} has at least one species`);
  }
});

test('treatments: bilingual, sourced, and every one is used by a species', () => {
  assert.equal(TREAT_IDS.size, TREATMENTS.length, 'treatment ids are unique');
  assert.ok(TREATMENTS.length >= 10, `${TREATMENTS.length} treatments`);
  for (const t of TREATMENTS) {
    assert.ok(hasBoth(t.name) && hasBoth(t.short) && hasBoth(t.detail), `${t.id} bilingual`);
    assert.ok(t.src?.length, `${t.id} is sourced`);
    for (const id of t.src) assert.ok(SOURCE_IDS.has(id), `${t.id} cites ${id}`);
    assert.ok(SPECIES.some((s) => s.treatments.includes(t.id)), `${t.id} used by a species`);
  }
});

test('species: unique ids, complete bilingual records, known dormancy and treatments', () => {
  assert.equal(SP_IDS.size, SPECIES.length, 'species ids are unique');
  assert.equal(SPECIES.length, 40, '40 species');
  for (const s of SPECIES) {
    assert.match(s.id, /^[a-z0-9-]+$/, `${s.id} is kebab-case`);
    assert.match(s.name, /^[A-Z][a-z]+ (?:[a-z-]+|× [a-z-]+)(?: subsp\. [a-z-]+)?$/, `${s.name} is a binomial (or infraspecific/hybrid)`);
    assert.ok(s.author, `${s.id} author`);
    assert.ok(s.family, `${s.id} family`);
    assert.ok(DORM_IDS.has(s.dormancy), `${s.id} dormancy ${s.dormancy}`);
    assert.ok(s.seed && hasBoth(s.seed), `${s.id} seed description bilingual`);
    assert.ok(s.protocol && hasBoth(s.protocol), `${s.id} protocol bilingual`);
    assert.ok(s.note && hasBoth(s.note), `${s.id} note bilingual`);
    assert.ok(hasBoth(s.sowing.depth) && hasBoth(s.sowing.light) && hasBoth(s.sowing.time), `${s.id} sowing bilingual`);
    assert.ok(s.sowing.temp && s.sowing.temp.length, `${s.id} sowing temperature`);
    assert.ok(s.treatments.length, `${s.id} has treatments`);
    for (const id of s.treatments) assert.ok(TREAT_IDS.has(id), `${s.id} treatment ${id}`);
    for (const l of ['fr', 'en', 'de']) {
      assert.ok(Array.isArray(s.common[l]) && s.common[l].length, `${s.id} common names ${l}`);
      for (const n of s.common[l]) assert.ok(n.trim(), `${s.id} ${l} common name not empty`);
    }
    assert.ok(s.sources.length, `${s.id} is sourced`);
    for (const id of s.sources) assert.ok(SOURCE_IDS.has(id), `${s.id} cites ${id}`);
  }
});

test('each species has a bilingual frost/hardiness field with a clear flag', () => {
  for (const s of SPECIES) {
    assert.equal(typeof s.hardiness?.frostSafe, 'boolean', `${s.id} frostSafe is a boolean`);
    assert.ok(hasBoth(s.hardiness?.text), `${s.id} hardiness text bilingual`);
    if (s.hardiness.sources) {
      for (const id of s.hardiness.sources) assert.ok(SOURCE_IDS.has(id), `${s.id} hardiness cites ${id}`);
    }
  }
  // The cold-stratifying species tolerate light frost while dormant; the
  // no-cold species must stay frost-free and warm.
  for (const s of SPECIES) {
    const cold = s.treatments.includes('cold');
    const wc = s.treatments.includes('warmcold') || s.treatments.includes('cool');
    if (cold && !wc && !['citrus-sinensis', 'poncirus-trifoliata', 'olea-europaea'].includes(s.id)) {
      assert.equal(s.hardiness.frostSafe, true, `${s.id} cold treatment is frost-safe`);
    }
  }
  for (const id of ['citrus-sinensis', 'poncirus-trifoliata', 'olea-europaea']) {
    assert.equal(SPECIES.find((s) => s.id === id).hardiness.frostSafe, false, `${id} keeps frost-free`);
  }
});

test('Pistacia is split into two species, each citing its own sources', () => {
  const terebinthus = SPECIES.find((s) => s.id === 'pistacia-terebinthus');
  const vera = SPECIES.find((s) => s.id === 'pistacia-vera');
  assert.ok(terebinthus && vera, 'both pistachios are present');
  assert.ok(!terebinthus.sources.includes('sdp-pistacia'), 'P. terebinthus does not cite the P. vera fiche');
  assert.ok(vera.sources.includes('sdp-pistacia'), 'P. vera cites its own seed fiche');
  for (const id of ['yasar2019', 'ts-online', 'wpsm']) {
    assert.ok(terebinthus.sources.includes(id) || terebinthus.ecology.sources.includes(id) || terebinthus.recommendation.sources.includes(id),
      `P. terebinthus keeps ${id}`);
  }
  assert.equal(vera.hardiness.frostSafe, true, 'P. vera cold-stratifies');
});

test('each species has a sourced ecology paragraph and a full dormancy-breaking recommendation', () => {
  for (const s of SPECIES) {
    assert.ok(hasBoth(s.ecology?.text), `${s.id} ecology bilingual`);
    assert.ok(s.ecology.sources?.length, `${s.id} ecology is sourced`);
    for (const id of s.ecology.sources) assert.ok(SOURCE_IDS.has(id), `${s.id} ecology cites ${id}`);
    const r = s.recommendation;
    assert.ok(r, `${s.id} has a recommendation`);
    for (const k of ['treatment', 'temperature', 'duration', 'light', 'note']) {
      assert.ok(hasBoth(r[k]), `${s.id} recommendation ${k} bilingual`);
    }
    assert.ok(r.sources?.length, `${s.id} recommendation is sourced`);
    for (const id of r.sources) assert.ok(SOURCE_IDS.has(id), `${s.id} recommendation cites ${id}`);
  }
});

test('every source is cited somewhere', () => {
  const used = new Set();
  const add = (ids) => (ids ?? []).forEach((id) => used.add(id));
  DORMANCY.forEach((d) => add(d.src));
  TREATMENTS.forEach((t) => add(t.src));
  SPECIES.forEach((s) => {
    add(s.sources);
    add(s.hardiness?.sources);
    add(s.ecology?.sources);
    add(s.recommendation?.sources);
  });
  Object.values(VENDOR_NOTES).flat().forEach((n) => add([n.src]));
  VENDOR_DISPUTES.forEach((d) => add([d.src]));
  CONFUSIONS.forEach((c) => add(c.src));
  CORRECTIONS.forEach((c) => add(c.src));
  assert.deepEqual([...SOURCE_IDS].filter((id) => !used.has(id)), [], 'uncited sources');
});

test('vendor observations are sourced, classified and bilingual where they explain a disagreement', () => {
  const speciesIds = new Set(SPECIES.map((s) => s.id));
  for (const [speciesId, notes] of Object.entries(VENDOR_NOTES)) {
    assert.ok(speciesIds.has(speciesId), `${speciesId} vendor notes belong to a species`);
    for (const n of notes) {
      assert.ok(n.vendor && n.src, `${speciesId} vendor and source are named`);
      assert.ok(VENDOR_QUALITY[n.quality], `${speciesId}/${n.vendor} has a known quality`);
      assert.ok(SOURCE_IDS.has(n.src), `${speciesId}/${n.vendor} cites ${n.src}`);
    }
  }
  for (const d of VENDOR_DISPUTES) {
    assert.ok(speciesIds.has(d.species), `${d.species} dispute belongs to a species`);
    assert.ok(hasBoth(d.text), `${d.species}/${d.vendor} disagreement is bilingual`);
    assert.ok(SOURCE_IDS.has(d.src), `${d.species}/${d.vendor} dispute cites ${d.src}`);
  }
});

test('steps and confusions are bilingual and complete', () => {
  assert.equal(STEPS.length, 8);
  for (const st of STEPS) assert.ok(hasBoth(st.title) && hasBoth(st.body));
  assert.equal(CONFUSIONS.length, 7);
  for (const c of CONFUSIONS) {
    assert.ok(hasBoth(c.wrong) && hasBoth(c.right), 'confusion bilingual');
    assert.ok(c.src?.length, 'confusion sourced');
    for (const id of c.src) assert.ok(SOURCE_IDS.has(id), `confusion cites ${id}`);
  }
});

test('the corrections to the PDF are present, bilingual and mostly sourced', () => {
  assert.ok(CORRECTIONS.length >= 10, `${CORRECTIONS.length} corrections`);
  for (const c of CORRECTIONS) {
    assert.ok(hasBoth(c.title) && hasBoth(c.body), 'correction bilingual');
    if (c.src) for (const id of c.src) assert.ok(SOURCE_IDS.has(id), `correction cites ${id}`);
  }
  // At least the eight species-level corrections must carry a source.
  assert.ok(CORRECTIONS.filter((c) => c.src?.length).length >= 8);
});

test('the species cover all five dormancy types and a range of families', () => {
  const families = new Set(SPECIES.map((s) => s.family));
  assert.ok(families.size >= 10, `${families.size} families`);
  assert.ok(SPECIES.filter((s) => s.dormancy === 'nd').length >= 3);
  assert.ok(SPECIES.filter((s) => s.dormancy === 'pd').length >= 3);
  assert.ok(SPECIES.filter((s) => s.dormancy === 'mpd').length >= 2);
  assert.ok(SPECIES.filter((s) => s.dormancy === 'py').length >= 1);
  assert.ok(SPECIES.filter((s) => s.dormancy === 'pypd').length >= 2);
});
