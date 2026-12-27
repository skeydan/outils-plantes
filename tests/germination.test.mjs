// Germination: dormancy types, treatments, species protocols and sources are
// internally consistent, bilingual and complete. Practical cautions are
// standalone and sourced; this test keeps the data honest.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DORMANCY, TREATMENTS, SPECIES, STEPS, CONFUSIONS, CORRECTIONS } from '../site/germination/js/data.js';
import { SOURCES } from '../site/germination/js/sources.js';
import { VENDOR_NOTES, VENDOR_DISPUTES, VENDOR_QUALITY } from '../site/germination/js/vendor-data.js';
import { PROTOCOL_STEPS, STEP_LABELS, STEP_STATUS, SOWING_TEMP } from '../site/germination/js/protocols.js';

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
  assert.deepEqual(SPECIES.map((s) => s.id), [
    'acacia-baileyana', 'actinidia-chinensis', 'actinidia-deliciosa', 'annona-muricata',
    'citrus-sinensis', 'cornus-mas', 'corymbia-citriodora', 'diospyros-kaki',
    'eucalyptus-alpina', 'eucalyptus-deglupta', 'eucalyptus-gamophylla', 'eucalyptus-grandis',
    'eucalyptus-gunnii', 'eucalyptus-tereticornis', 'eucalyptus-viminalis-subsp-cygnetensis',
    'fagopyrum-esculentum', 'hippophae-rhamnoides', 'lycium-barbarum', 'marrubium-vulgare',
    'nyctanthes-arbor-tristis', 'ocimum-basilicum', 'olea-europaea', 'paulownia-elongata',
    'pinus-halepensis', 'pistacia-terebinthus', 'pistacia-vera', 'poncirus-trifoliata',
    'prunus-avium', 'prunus-cerasifera', 'prunus-domestica', 'rheum-rhabarbarum',
    'ribes-rubrum', 'ribes-uva-crispa', 'rubus-fruticosus', 'rubus-idaeus',
    'schisandra-chinensis', 'selenicereus-costaricensis', 'selenicereus-megalanthus',
    'selenicereus-monacanthus', 'selenicereus-undatus', 'solanum-betaceum', 'valeriana-officinalis',
  ], 'the complete alphabetical species list, including eight eucalypt/corymbia taxa and four Selenicereus');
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
  // Cold-stratifying species tolerate light frost while dormant. Tropical
  // species stay frost-free even when a row documents experimental storage.
  const frostFree = [
    'citrus-sinensis', 'poncirus-trifoliata', 'olea-europaea',
    'selenicereus-costaricensis', 'selenicereus-megalanthus',
    'selenicereus-monacanthus', 'selenicereus-undatus',
  ];
  for (const s of SPECIES) {
    const cold = s.treatments.includes('cold');
    const wc = s.treatments.includes('warmcold') || s.treatments.includes('cool');
    if (cold && !wc && !frostFree.includes(s.id)) {
      assert.equal(s.hardiness.frostSafe, true, `${s.id} cold treatment is frost-safe`);
    }
  }
  for (const id of frostFree) {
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

test('practical cautions are standalone, bilingual and mostly sourced', () => {
  assert.equal(CORRECTIONS.length, 11, `${CORRECTIONS.length} cautions`);
  for (const c of CORRECTIONS) {
    assert.ok(hasBoth(c.title) && hasBoth(c.body), 'caution bilingual');
    if (c.src) for (const id of c.src) assert.ok(SOURCE_IDS.has(id), `caution cites ${id}`);
  }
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

test('ordered protocol views are complete, bilingual, alphabetical and explicit about timing', () => {
  const ids = new Set(SPECIES.map((s) => s.id));
  assert.deepEqual(Object.keys(PROTOCOL_STEPS).sort(), [...ids].sort());
  assert.ok(SPECIES.every((s, i, all) => i === 0 || all[i - 1].name.localeCompare(s.name, 'en') <= 0), 'species are alphabetical');
  const statuses = new Set();
  for (const s of SPECIES) {
    const steps = PROTOCOL_STEPS[s.id];
    assert.ok(steps.length >= 2, `${s.id} has an ordered protocol`);
    assert.equal(steps.filter((st) => st.id === 'sow').length, 1, `${s.id} has one sowing row`);
    assert.equal(steps.at(-1).id, 'sow', `${s.id} ends with sowing`);
    for (const st of steps) {
      assert.ok(STEP_LABELS[st.id], `${s.id} known step ${st.id}`);
      assert.ok(STEP_STATUS[st.status], `${s.id} known status ${st.status}`);
      assert.ok(hasBoth(st.detail), `${s.id}/${st.id} detail bilingual`);
      if (st.route) assert.ok(hasBoth(st.route), `${s.id}/${st.id} route bilingual`);
      for (const id of st.sources ?? []) assert.ok(SOURCE_IDS.has(id), `${s.id}/${st.id} cites ${id}`);
      statuses.add(st.status);
    }
    if (s.treatments.some((id) => ['mechanical', 'acid', 'hotwater'].includes(id))) {
      assert.ok(steps.some((st) => ['mechanical', 'acid', 'hotwater'].includes(st.id)), `${s.id} makes scarification visible`);
    }
    if (s.treatments.includes('ga')) assert.ok(steps.some((st) => st.id === 'ga'), `${s.id} places GA₃ explicitly`);
    if (s.treatments.includes('warmcold')) {
      assert.ok(steps.some((st) => st.id === 'warm') && steps.some((st) => st.id === 'cold'), `${s.id} splits warm then cold`);
    }
  }
  for (const status of ['required', 'optional', 'alternative', 'hypothetical', 'avoid']) {
    assert.ok(statuses.has(status), `${status} is used`);
  }
  assert.equal(PROTOCOL_STEPS['nyctanthes-arbor-tristis'].filter((st) => st.id === 'soak').length, 2, 'two distinct soaking moments');
  assert.equal(PROTOCOL_STEPS['olea-europaea'].filter((st) => st.id === 'soak').length, 2, 'main and alternative olive soaking routes');
  const schisandraGa = PROTOCOL_STEPS['schisandra-chinensis'].filter((st) => st.id === 'ga');
  assert.equal(schisandraGa.length, 2);
  assert.match(schisandraGa[0].detail.fr, /Avant le froid/);
  assert.match(schisandraGa[1].detail.fr, /Après le froid/);
  assert.match(PROTOCOL_STEPS['prunus-avium'].find((st) => st.id === 'ga').detail.fr, /après 120 jours de froid/);
  assert.equal(PROTOCOL_STEPS['rheum-rhabarbarum'].find((st) => st.id === 'ga').status, 'hypothetical');
  assert.equal(PROTOCOL_STEPS['selenicereus-costaricensis'].find((st) => st.id === 'ga').status, 'hypothetical');
  assert.equal(PROTOCOL_STEPS['olea-europaea'][3].route.fr, 'Variante au jardin');
  assert.equal(PROTOCOL_STEPS['olea-europaea'][4].route.fr, 'Variante au jardin');
  assert.match(PROTOCOL_STEPS['prunus-avium'][5].detail.fr, /unité de durée/);
  assert.doesNotMatch(PROTOCOL_STEPS['prunus-avium'][5].detail.fr, /8 jours/);
  assert.match(PROTOCOL_STEPS['prunus-avium'][6].detail.fr, /unité de durée/);
  assert.doesNotMatch(PROTOCOL_STEPS['prunus-avium'][6].detail.fr, /2 jours/);
  assert.ok(PROTOCOL_STEPS['hippophae-rhamnoides'][2].sources.includes('vendor-021'));
  assert.ok(PROTOCOL_STEPS['hippophae-rhamnoides'][2].sources.includes('vendor-070'));
  assert.ok(PROTOCOL_STEPS['rubus-fruticosus'][4].sources.includes('vendor-024'));
  assert.equal(PROTOCOL_STEPS['eucalyptus-alpina'].at(-1).status, 'hypothetical');
  assert.equal(PROTOCOL_STEPS['eucalyptus-viminalis-subsp-cygnetensis'].at(-1).status, 'hypothetical');
  for (const [id, steps] of Object.entries(PROTOCOL_STEPS)) {
    for (const st of steps.filter((st) => st.id === 'mechanical' && st.status === 'avoid')) {
      assert.doesNotMatch(st.detail.fr, /froid|fumée|eau chaude/i, `${id} keeps avoid treatments in separate rows`);
    }
  }
  for (const [id, temp] of Object.entries(SOWING_TEMP)) {
    assert.ok(ids.has(id), `${id} temperature belongs to a species`);
    assert.ok(hasBoth(temp), `${id} sowing temperature bilingual`);
  }
});

test('four Selenicereus keep taxa, experimental lots and hypothetical treatments distinct', () => {
  const ids = ['selenicereus-costaricensis', 'selenicereus-megalanthus', 'selenicereus-monacanthus', 'selenicereus-undatus'];
  assert.equal(SPECIES.length, 42);
  assert.deepEqual(SPECIES.filter((s) => s.id.startsWith('selenicereus-')).map((s) => s.id), ids);
  for (const id of ids) {
    const species = SPECIES.find((s) => s.id === id);
    const steps = PROTOCOL_STEPS[id];
    assert.equal(steps.at(-1).id, 'sow', `${id} ends with sowing`);
    assert.ok(steps.some((st) => st.id === 'mechanical'), `${id} makes scarification visibility explicit`);
    const storage = steps.find((st) => st.id === 'storage');
    assert.ok(storage, `${id} labels experimental storage neutrally`);
    assert.ok(!TREAT_IDS.has(storage.id), `${id} storage does not link to the stratification protocol`);
    assert.ok(!steps.some((st) => st.id === 'cold'), `${id} does not mislabel storage as stratification`);
    assert.ok(!species.treatments.includes('cold') && !species.treatments.includes('fresh'), `${id} has no unsupported cold or recalcitrant tag`);
    assert.ok(steps.every((st) => (st.sources ?? []).length > 0), `${id} sources every ordered row`);
  }
  for (const id of ids.slice(0, 3)) assert.equal(PROTOCOL_STEPS[id].find((st) => st.id === 'ga').status, 'hypothetical', `${id} does not invent a GA₃ dose`);
  assert.equal(PROTOCOL_STEPS['selenicereus-undatus'].find((st) => st.id === 'ga').status, 'optional');
  assert.match(PROTOCOL_STEPS['selenicereus-costaricensis'].at(-1).detail.fr, /10–42 jours/);
  assert.match(SPECIES.find((s) => s.id === 'selenicereus-costaricensis').note.fr, /hybrides PH1\/PH2/);
  assert.match(PROTOCOL_STEPS['selenicereus-megalanthus'].at(-1).detail.fr, /88 %/);
  assert.match(PROTOCOL_STEPS['selenicereus-megalanthus'].find((st) => st.id === 'soak').detail.fr, /71 % avec contre 79 % sans/);
  assert.match(PROTOCOL_STEPS['selenicereus-monacanthus'].at(-1).detail.fr, /97 % à 25 et 30 °C/);
  assert.match(PROTOCOL_STEPS['selenicereus-monacanthus'].at(-1).detail.fr, /91 % à 20 et 25 °C/);
  assert.match(PROTOCOL_STEPS['selenicereus-undatus'].at(-1).detail.fr, /94 % à 25 °C/);
  assert.match(PROTOCOL_STEPS['selenicereus-undatus'].at(-1).detail.fr, /98 % à 25 °C/);
  assert.deepEqual(PROTOCOL_STEPS['selenicereus-costaricensis'][1].sources, ['vendor-006']);
  assert.deepEqual(PROTOCOL_STEPS['selenicereus-costaricensis'][2].sources, ['ijas2024']);
  assert.equal(PROTOCOL_STEPS['selenicereus-costaricensis'][1].route.fr, 'Voie Quinta — avant semis');
  assert.deepEqual(PROTOCOL_STEPS['selenicereus-undatus'][1].sources, ['lone2014', 'ruths2019']);
  assert.equal(PROTOCOL_STEPS['selenicereus-undatus'][1].route.fr, 'Stockages expérimentaux');
  assert.deepEqual(PROTOCOL_STEPS['selenicereus-undatus'][2].sources, ['ijas2024']);
  assert.match(SOWING_TEMP['selenicereus-monacanthus'].fr, /20, 25 et 30 °C constants favorables/);
  assert.match(SOWING_TEMP['selenicereus-monacanthus'].en, /constant 20, 25 and 30 °C favourable/);
  assert.match(PROTOCOL_STEPS['selenicereus-monacanthus'].at(-1).detail.fr, /91\/91\/86 %/);
  assert.match(SOWING_TEMP['selenicereus-undatus'].fr, /Lone : 25 ou 30 °C constants/);
  assert.match(PROTOCOL_STEPS['selenicereus-undatus'].at(-1).detail.fr, /92 % à 30 °C/);
  const costaricensis = SPECIES.find((s) => s.id === 'selenicereus-costaricensis');
  assert.ok(!costaricensis.sources.includes('hylocereus2007'), 'no orphan setaceus citation on the pure-species record');
  assert.match(costaricensis.note.en, /flesh colour is not a sufficient identification criterion/i);
  for (const id of ids.slice(1)) assert.match(PROTOCOL_STEPS[id].at(-1).detail.fr, /ne pas moyenner/i);
});
