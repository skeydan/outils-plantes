// Routes of the single page: #<tab>[/<sub>].
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRoute, routeHref, TAB_IDS, DEFAULT_TAB } from '../site/assets/route.js';

test('eleven tabs, anatomy first', () => {
  assert.deepEqual(TAB_IDS, ['anatomy', 'water', 'seeds', 'germination', 'bouturage', 'graft', 'taxonomy', 'fruits', 'development', 'plantation', 'microscope']);
  assert.equal(DEFAULT_TAB, 'anatomy');
});

test('parse and write routes', () => {
  assert.deepEqual(parseRoute('#anatomy/bordered-pit'), { tab: 'anatomy', sub: 'bordered-pit' });
  assert.deepEqual(parseRoute('#water'), { tab: 'water', sub: null });
  assert.deepEqual(parseRoute('seeds/prunus-amygdalus'), { tab: 'seeds', sub: 'prunus-amygdalus' });
  assert.deepEqual(parseRoute(''), { tab: 'anatomy', sub: null });
  assert.deepEqual(parseRoute('#src-kb2'), { tab: 'anatomy', sub: null }, 'unknown hash -> default tab');
  assert.deepEqual(parseRoute('#%E0%A4%A'), { tab: 'anatomy', sub: null }, 'bad escapes do not throw');
  assert.equal(routeHref('water', 'compartments'), '#water/compartments');
  assert.equal(routeHref('seeds'), '#seeds');
  assert.deepEqual(parseRoute('#germination/acacia-baileyana'), { tab: 'germination', sub: 'acacia-baileyana' });
  assert.deepEqual(parseRoute('#bouturage/olea-europaea'), { tab: 'bouturage', sub: 'olea-europaea' });
  assert.equal(routeHref('bouturage', 'ribes-rubrum'), '#bouturage/ribes-rubrum');
  assert.equal(routeHref('germination', 'olea-europaea'), '#germination/olea-europaea');
  assert.deepEqual(parseRoute('#microscope/leaf'), { tab: 'microscope', sub: 'leaf' });
  assert.deepEqual(parseRoute('#graft/prunus-amygdalus--gf-677'), { tab: 'graft', sub: 'prunus-amygdalus--gf-677' });
  assert.deepEqual(parseRoute('#plantation/prunus-dulcis'), { tab: 'plantation', sub: 'prunus-dulcis' });
  assert.equal(routeHref('plantation'), '#plantation');
  assert.equal(routeHref('plantation', 'actinidia-deliciosa'), '#plantation/actinidia-deliciosa');
  for (const [tab, sub] of [['anatomy', 'pit'], ['water', null], ['seeds', 'ribes-rubrum'], ['plantation', 'hippophae-rhamnoides']]) assert.deepEqual(parseRoute(routeHref(tab, sub)), { tab, sub });
});
