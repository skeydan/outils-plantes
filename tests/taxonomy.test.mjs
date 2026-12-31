// Taxonomy: the tree is valid, every fact is sourced, the starter species are
// present under their genus with a flower, and search reaches them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TAXA } from '../site/taxonomy/js/taxa.js';
import { SOURCES } from '../site/taxonomy/js/sources.js';
import { buildIndex, search, pathTo, descendantCount } from '../site/assets/tree.js';
import { keysOf, cultivarParts, countBelow } from '../site/taxonomy/js/app.js';

const index = buildIndex(TAXA, keysOf);
const top = (q) => search(index, q)[0]?.id;
const WHORLS = ['sepals', 'petals', 'stamens', 'carpels'];
const RANKS = ['clade', 'order', 'family', 'subfamily', 'tribe', 'genus', 'species', 'subspecies', 'variety', 'hybrid', 'cultivar'];

test('the tree is valid: unique ids, parents exist, no cycles', () => {
  const byId = new Map(TAXA.map((e) => [e.id, e]));
  for (const e of TAXA) {
    assert.ok(e.id && e.name, `id/name for ${JSON.stringify(e.id)}`);
    assert.ok(RANKS.includes(e.rank), `${e.id} has a known rank`);
    if (e.parent !== null) assert.ok(byId.has(e.parent), `${e.id} parent ${e.parent} missing`);
    pathTo(index, e.id); // throws on a cycle
  }
});

test('higher clades form one pruned APG tree, without a paraphyletic dicot branch', () => {
  const parents = {
    spermatophyta: null,
    acrogymnospermae: 'spermatophyta',
    angiospermae: 'spermatophyta',
    mesangiosperms: 'angiospermae',
    magnoliids: 'mesangiosperms',
    monocots: 'mesangiosperms',
    eudicots: 'mesangiosperms',
    poales: 'monocots',
    caryophyllales: 'eudicots',
    lamiales: 'eudicots',
    rosales: 'eudicots',
    fagales: 'eudicots',
    ericales: 'eudicots',
    saxifragales: 'eudicots',
    fabales: 'eudicots',
    sapindales: 'eudicots',
    myrtales: 'eudicots',
    pinales: 'acrogymnospermae',
    austrobaileyales: 'angiospermae',
    cornales: 'eudicots',
    solanales: 'eudicots',
    dipsacales: 'eudicots',
    magnoliales: 'magnoliids',
  };
  for (const [id, parent] of Object.entries(parents)) {
    const e = index.byId.get(id);
    assert.ok(e, `${id} is present`);
    assert.equal(e.parent, parent, `${id} parent`);
  }
  for (const id of ['spermatophyta', 'acrogymnospermae', 'angiospermae', 'mesangiosperms', 'magnoliids', 'monocots', 'eudicots'])
    assert.equal(index.byId.get(id).rank, 'clade', `${id} is an unranked clade`);
  assert.deepEqual(index.roots, ['spermatophyta'], 'one root');
  assert.equal(TAXA.some((e) => e.id === 'dicotyledoneae' || e.name === 'Dicotyledoneae'), false, 'no historical dicot branch');
  assert.ok(pathTo(index, 'triticum-aestivum').includes('monocots'));
  assert.ok(pathTo(index, 'annona-muricata').includes('magnoliids'));
  assert.ok(pathTo(index, 'schisandra-chinensis').includes('austrobaileyales'));
  assert.equal(pathTo(index, 'schisandra-chinensis').includes('mesangiosperms'), false, 'Austrobaileyales is outside Mesangiosperms');
});

test('Magnoliales and Annonaceae use specialized citations for name and description', () => {
  const magnoliales = index.byId.get('magnoliales');
  assert.ok(magnoliales.names_src.some((s) => s.k === 'gbif' && s.url.includes('/species/match?name=Magnoliales')), 'GBIF checks the accepted order');
  assert.ok(magnoliales.names_src.some((s) => s.k === 'wikispecies-magnoliales'), 'Wikispecies supports the order authority');
  assert.ok(magnoliales.taxonomy.src.some((s) => s.k === 'apweb' && s.url.includes('introductionnew.htm')), 'APweb introduction supports placement');
  assert.ok(magnoliales.taxonomy.src.some((s) => s.k === 'apweb-magnoliales' && s.url.endsWith('#Magnoliales')), 'specialized APweb page supports the order description');
  const annonaceae = index.byId.get('annonaceae');
  assert.ok(annonaceae.taxonomy.src.some((s) => s.k === 'apweb-magnoliales' && s.url.endsWith('#Annonaceae')), 'specialized APweb anchor supports the family description');
  assert.equal(annonaceae.taxonomy.src.some((s) => s.url.includes('introductionnew.htm')), false, 'general introduction is not used for family morphology');
});

test('cultivar is a distinct infraspecific rank, with a roman epithet', () => {
  const cultivars = TAXA.filter((e) => e.rank === 'cultivar');
  assert.deepEqual(cultivars.map((e) => e.id).sort(), [
    'actinidia-deliciosa-hayward', 'actinidia-deliciosa-tomuri',
    'prunus-dulcis-makako', 'prunus-dulcis-penta',
  ]);
  for (const e of cultivars) {
    assert.equal(index.byId.get(e.parent).rank, 'species', `${e.id} under a species`);
    const p = cultivarParts(e);
    assert.ok(p, `${e.id} splits into binomial and epithet`);
    assert.ok(p.binomial && p.epithet.startsWith("'") && p.epithet.endsWith("'"), `${e.id} cultivar epithet`);
    assert.equal(`${p.binomial} ${p.epithet}`, e.name, `${e.id} name reassembles`);
  }
  // The botanical variety rank is used by the two kiwifruit varieties.
  assert.deepEqual(TAXA.filter((e) => e.rank === 'variety').map((e) => e.id).sort(), [
    'actinidia-chinensis-var-chinensis', 'actinidia-chinensis-var-deliciosa',
  ]);
  assert.equal(cultivarParts(index.byId.get('prunus-dulcis')), null);
});

test('the infraspecific taxa of the propagation tabs sit under their species or genus', () => {
  const expected = {
    'hippophae-rhamnoides-subsp-carpatica': ['subspecies', 'hippophae-rhamnoides'],
    'hippophae-rhamnoides-subsp-caucasica': ['subspecies', 'hippophae-rhamnoides'],
    'hippophae-rhamnoides-subsp-mongolica': ['subspecies', 'hippophae-rhamnoides'],
    'hippophae-rhamnoides-subsp-rhamnoides': ['subspecies', 'hippophae-rhamnoides'],
    'hippophae-rhamnoides-subsp-turkestanica': ['subspecies', 'hippophae-rhamnoides'],
    'hippophae-rhamnoides-subsp-wolongensis': ['subspecies', 'hippophae-rhamnoides'],
    'hippophae-rhamnoides-subsp-yunnanensis': ['subspecies', 'hippophae-rhamnoides'],
    'rubus-idaeus-subsp-idaeus': ['subspecies', 'rubus-idaeus'],
    'rubus-idaeus-subsp-strigosus': ['subspecies', 'rubus-idaeus'],
    'actinidia-chinensis-var-chinensis': ['variety', 'actinidia-chinensis'],
    'actinidia-chinensis-var-deliciosa': ['variety', 'actinidia-chinensis'],
    'ribes-nidigrolaria': ['hybrid', 'ribes'],
    'rubus-loganobaccus': ['hybrid', 'rubus'],
    'rubus-boysen': ['hybrid', 'rubus'],
    'eucalyptus-alpina': ['hybrid', 'eucalyptus'],
  };
  for (const [id, [rank, parent]] of Object.entries(expected)) {
    const e = index.byId.get(id);
    assert.ok(e, `${id} is present`);
    assert.equal(e.rank, rank, `${id} rank`);
    assert.equal(e.parent, parent, `${id} parent`);
    assert.ok(e.names_src?.length, `${id} has a name source`);
  }
});

test('the five citrus additions keep species and named hybrids distinct', () => {
  const expected = {
    'citrus-reticulata': ['species', 'Citrus reticulata', 'Mandarine'],
    'citrus-unshiu': ['hybrid', 'Citrus × unshiu', 'Satsuma'],
    'citrus-clementina': ['hybrid', 'Citrus × clementina', 'Clementine'],
    'citrus-maxima': ['species', 'Citrus maxima', 'Pampelmuse'],
    'citrus-paradisi': ['hybrid', 'Citrus × paradisi', 'Grapefruit'],
  };
  for (const [id, [rank, name, german]] of Object.entries(expected)) {
    const e = index.byId.get(id);
    assert.ok(e, `${id} is present`);
    assert.equal(e.parent, 'citrus', `${id} parent`);
    assert.equal(e.rank, rank, `${id} rank`);
    assert.equal(e.name, name, `${id} botanical name`);
    assert.ok(e.common?.de?.includes(german), `${id} German common name ${german}`);
    assert.ok(e.names_src?.length, `${id} has a name source`);
  }
  assert.equal(TAXA.filter((e) => e.rank === 'species').length, 57);
});

test('every name, text and flower fact is sourced; every source is cited and linked', () => {
  const used = new Set();
  for (const e of TAXA) {
    assert.ok(e.names_src?.length, `${e.id} has a name source`);
    for (const s of e.names_src) used.add(s.k);
    if (e.taxonomy?.src) for (const s of e.taxonomy.src) used.add(s.k);
    if (e.flower) { for (const s of e.flower.src) used.add(s.k); for (const s of e.flower_src) used.add(s.k); }
    if (e.photo) used.add(e.photo.credit);
  }
  for (const s of SOURCES) {
    assert.ok(used.has(s.id), `${s.id} listed but never cited`);
    assert.match(s.url, /^https?:\/\//, s.id);
    assert.ok(s.text.length > 15, s.id);
  }
});

test('the starter species are present under their genus', () => {
  const under = (id, anc) => assert.ok(pathTo(index, id).includes(anc), `${id} under ${anc}`);
  const species = {
    'triticum-aestivum': 'triticum',
    'fagopyrum-esculentum': 'fagopyrum',
    'rheum-rhabarbarum': 'rheum',
    'chenopodium-quinoa': 'chenopodium',
    'amaranthus-caudatus': 'amaranthus',
    'marrubium-vulgare': 'marrubium',
    'ocimum-basilicum': 'ocimum',
    'cornus-mas': 'cornus',
    'lycium-barbarum': 'lycium',
    'prunus-dulcis': 'prunus',
    'rubus-fruticosus': 'rubus',
    'rubus-idaeus': 'rubus',
    'ribes-rubrum': 'ribes',
    'ribes-nigrum': 'ribes',
    'ribes-uva-crispa': 'ribes',
    'actinidia-deliciosa': 'actinidia',
    'selenicereus-undatus': 'selenicereus',
    'hippophae-rhamnoides': 'hippophae',
    'malus-domestica': 'malus',
    'juglans-regia': 'juglans',
    'acacia-baileyana': 'acacia',
    'citrus-sinensis': 'citrus',
    'citrus-reticulata': 'citrus',
    'citrus-maxima': 'citrus',
    'eucalyptus-deglupta': 'eucalyptus',
    'nyctanthes-arbor-tristis': 'nyctanthes',
    'olea-europaea': 'olea',
    'pinus-sylvestris': 'pinus',
    'pinus-halepensis': 'pinus',
    'pistacia-terebinthus': 'pistacia',
    'pistacia-vera': 'pistacia',
    'poncirus-trifoliata': 'poncirus',
    'prunus-cerasifera': 'prunus',
    'schisandra-chinensis': 'schisandra',
    'actinidia-chinensis': 'actinidia',
    'actinidia-arguta': 'actinidia',
    'selenicereus-monacanthus': 'selenicereus',
    'selenicereus-costaricensis': 'selenicereus',
    'selenicereus-megalanthus': 'selenicereus',
    'hippophae-sinensis': 'hippophae',
    'prunus-webbii': 'prunus',
    'prunus-domestica': 'prunus',
    'prunus-insititia': 'prunus',
    'prunus-salicina': 'prunus',
    'prunus-spinosa': 'prunus',
  };
  for (const [sp, gen] of Object.entries(species)) under(sp, gen);
  // Each species sits under family and order too. The four higher-clade
  // levels make the usual path eight levels, nine with a subfamily and ten
  // with a subfamily and tribe; Pinales and Austrobaileyales have six.
  for (const sp of Object.keys(species)) {
    const path = pathTo(index, sp);
    assert.ok([6, 8, 9, 10].includes(path.length), `${sp} depth ${path.length}`);
    assert.ok(path.includes('rosales') || path.includes('poales') || path.includes('caryophyllales')
      || path.includes('cornales') || path.includes('solanales')
      || path.includes('lamiales') || path.includes('ericales') || path.includes('saxifragales')
      || path.includes('fagales') || path.includes('fabales') || path.includes('sapindales')
      || path.includes('myrtales') || path.includes('pinales') || path.includes('austrobaileyales'),
    `${sp} under an order`);
  }
  for (const sp of ['prunus-dulcis', 'rubus-fruticosus', 'rubus-idaeus']) {
    const path = pathTo(index, sp);
    assert.equal(path.length, 10, `${sp} depth with its subfamily and tribe`);
    assert.ok(path.includes(sp.startsWith('prunus') ? 'amygdaleae' : 'rubeae'), `${sp} under its tribe`);
    assert.ok(path.includes(sp.startsWith('prunus') ? 'amygdaloideae' : 'rosoideae'), `${sp} under its subfamily`);
  }
  for (const [sp, sf] of [['amaranthus-caudatus', 'amaranthoideae'], ['chenopodium-quinoa', 'chenopodioideae']]) {
    const path = pathTo(index, sp);
    assert.equal(path.length, 9, `${sp} depth with its subfamily`);
    assert.ok(path.includes(sf), `${sp} under ${sf}`);
  }
});

test('all 57 species have the expected depth after the higher-clade reparenting', () => {
  const depths = {};
  for (const e of TAXA.filter((e) => e.rank === 'species')) {
    const path = pathTo(index, e.id);
    depths[path.length] = (depths[path.length] ?? 0) + 1;
    if (path.includes('pinales') || path.includes('austrobaileyales')) assert.equal(path.length, 6, `${e.id} gymnosperm/early-angiosperm depth`);
    else if (path.some((id) => index.byId.get(id).rank === 'tribe')) assert.equal(path.length, 10, `${e.id} tribe depth`);
    else if (path.some((id) => index.byId.get(id).rank === 'subfamily')) assert.equal(path.length, 9, `${e.id} subfamily depth`);
    else assert.equal(path.length, 8, `${e.id} ordinary depth`);
  }
  assert.deepEqual(depths, { 6: 3, 8: 41, 9: 2, 10: 11 });
});

test('each species has a complete, consistent flower', () => {
  for (const e of TAXA) {
    if (e.rank !== 'species') continue;
    const f = e.flower;
    assert.ok(f, `${e.id} has a flower`);
    for (const w of WHORLS) {
      assert.ok(f[w], `${e.id} ${w}`);
      assert.ok([0, null].includes(f[w].n) || Number.isInteger(f[w].n), `${e.id} ${w}.n`);
    }
    assert.ok(['actinomorphic', 'zygomorphic'].includes(f.symmetry), `${e.id} symmetry`);
    assert.ok(['superior', 'inferior', 'naked'].includes(f.ovary), `${e.id} ovary`);
    assert.ok(['bisexual', 'monoecious', 'dioecious'].includes(f.sex), `${e.id} sex`);
    assert.ok(f.formula && f.formula.length, `${e.id} formula`);
    assert.ok(e.phyllotaxy?.en && e.phyllotaxy?.fr, `${e.id} phyllotaxy`);
    assert.ok(e.inflorescence?.en && e.fruit?.en, `${e.id} inflorescence/fruit`);
  }
});

test('search reaches taxa by Latin, common, German and French name', () => {
  assert.equal(top('Triticum aestivum'), 'triticum-aestivum');
  assert.equal(top('blé noir'), 'fagopyrum-esculentum');
  assert.equal(top('quinoa'), 'chenopodium-quinoa');
  assert.equal(top('amarante queue-de-renard'), 'amaranthus-caudatus');
  assert.equal(top('marrube blanc'), 'marrubium-vulgare');
  assert.equal(top('amandier'), 'prunus-dulcis');
  assert.equal(top('kiwi'), 'actinidia-deliciosa');
  assert.equal(top('mûre'), 'rubus-fruticosus');
  assert.equal(top('pitaya'), 'selenicereus-undatus');
  assert.equal(top('fruit du dragon'), 'selenicereus-undatus');
  // German common names reach the species too (genus and species share some).
  assert.ok(search(index, 'Buchweizen').some((r) => r.id === 'fagopyrum-esculentum'));
  assert.ok(search(index, 'Weizen').some((r) => r.id === 'triticum'));
  assert.ok(search(index, 'argousier').some((r) => r.id === 'hippophae-rhamnoides'));
  assert.ok(search(index, 'Sanddorn').some((r) => r.id === 'hippophae-rhamnoides'));
  assert.ok(search(index, 'Drachenfrucht').some((r) => r.id === 'selenicereus-undatus'));
  assert.equal(top('Mandarine'), 'citrus-reticulata');
  assert.equal(top('Satsuma'), 'citrus-unshiu');
  assert.equal(top('Clementine'), 'citrus-clementina');
  assert.equal(top('Pampelmuse'), 'citrus-maxima');
  assert.equal(top('Grapefruit'), 'citrus-paradisi');
  // The higher clades are searchable by their German and French labels too.
  for (const [q, id] of Object.entries({
    Samenpflanzen: 'spermatophyta',
    Nacktsamer: 'acrogymnospermae',
    Bedecktsamer: 'angiospermae',
    'Blütenpflanzen': 'angiospermae',
    Mesangiospermen: 'mesangiosperms',
    Magnoliiden: 'magnoliids',
    Monokotyledonen: 'monocots',
    Eudikotyledonen: 'eudicots',
    Monocotyledoneae: 'monocots',
    'Mésangiospermes': 'mesangiosperms',
    'Magnoliidées': 'magnoliids',
    'Eudicotylédones': 'eudicots',
  })) assert.equal(top(q), id, `search ${q}`);
  // The Amaranthaceae and Rosaceae subfamilies and tribes are searchable too.
  assert.equal(top('Amaranthoideae'), 'amaranthoideae');
  assert.equal(top('Chenopodioideae'), 'chenopodioideae');
  assert.equal(top('Dryadoideae'), 'dryadoideae');
  assert.equal(top('Rosoideae'), 'rosoideae');
  assert.equal(top('Amygdaloideae'), 'amygdaloideae');
  assert.equal(top('Amygdaleae'), 'amygdaleae');
  assert.equal(top('Rubeae'), 'rubeae');
  assert.equal(top('Maleae'), 'maleae');
});

test('counts below each node match the displayed numbers', () => {
  const count = (id) => descendantCount(index, id, (e) => e.rank === 'species');
  assert.equal(count('spermatophyta'), 57);
  assert.equal(count('acrogymnospermae'), 2);
  assert.equal(count('angiospermae'), 55);
  assert.equal(count('mesangiosperms'), 54);
  assert.equal(count('magnoliids'), 1);
  assert.equal(count('monocots'), 1);
  assert.equal(count('eudicots'), 52);
  assert.equal(count('poales'), 1);
  assert.equal(count('caryophyllales'), 8);
  assert.equal(count('cornales'), 1);
  assert.equal(count('cornaceae'), 1);
  assert.equal(count('solanales'), 2);
  assert.equal(count('solanaceae'), 2);
  assert.equal(count('lamiales'), 5);
  assert.equal(count('rosales'), 13);
  assert.equal(count('ericales'), 4);
  assert.equal(count('saxifragales'), 3);
  assert.equal(count('fagales'), 1);
  assert.equal(count('fabales'), 1);
  assert.equal(count('sapindales'), 6);
  assert.equal(count('myrtales'), 7);
  assert.equal(count('pinales'), 2);
  assert.equal(count('austrobaileyales'), 1);
  assert.equal(count('magnoliales'), 1);
  assert.equal(count('juglandaceae'), 1);
  assert.equal(count('juglans'), 1);
  assert.equal(count('amaranthaceae'), 2);
  assert.equal(count('polygonaceae'), 2);
  assert.equal(count('rheum'), 1);
  assert.equal(count('amaranthoideae'), 1);
  assert.equal(count('chenopodioideae'), 1);
  assert.equal(count('rosaceae'), 11);
  assert.equal(count('dryadoideae'), 0);
  assert.equal(count('rosoideae'), 2);
  assert.equal(count('amygdaloideae'), 9);
  assert.equal(count('amygdaleae'), 8);
  assert.equal(count('rubeae'), 2);
  assert.equal(count('maleae'), 1);
  assert.equal(count('malus'), 1);
  assert.equal(count('prunus'), 8);
  assert.equal(count('rubus'), 2);
  assert.equal(count('poaceae'), 1);
  assert.equal(count('cactaceae'), 4);
  assert.equal(count('grossulariaceae'), 3);
  assert.equal(count('actinidiaceae'), 3);
  assert.equal(count('rutaceae'), 4);
  assert.equal(count('citrus'), 3);
  assert.equal(count('anacardiaceae'), 2);
  assert.equal(count('myrtaceae'), 7);
  assert.equal(count('oleaceae'), 2);
  assert.equal(count('pinaceae'), 2);
  assert.equal(count('schisandraceae'), 1);
  assert.equal(count('fabaceae'), 1);
  // A species node shows the number of taxa directly under it.
  assert.equal(countBelow(index, 'prunus-dulcis'), 2);
  assert.equal(countBelow(index, 'actinidia-deliciosa'), 2);
  assert.equal(countBelow(index, 'rosales'), 13);
});
