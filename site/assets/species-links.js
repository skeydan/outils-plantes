// Cross-tab species links.
//
// The taxonomy tab names accepted species; the germination, cuttings
// (bouturage), breeding (seeds) and plantation tabs use their own entry ids, which are not
// always the same: a synonym can be the accepted name there (Prunus amygdalus
// for Prunus dulcis), an aggregate can stand for a species (Rubus fruticosus
// agg.), or an infraspecific taxon can hold the cultivars (Actinidia chinensis
// var. deliciosa). This small manifest is the single place where the two id
// spaces are matched, so no tab has to import another tab's heavy data.
//
// Keys are ids from site/taxonomy/js/taxa.js; values map a tab name to the id
// to use in that tab. Tabs without an entry for a species simply have no link.
export const SPECIES_LINKS = {
  'acacia-baileyana': { germination: 'acacia-baileyana' },
  'actinidia-arguta': { seeds: 'actinidia-arguta' },
  'actinidia-chinensis': { seeds: 'actinidia-chinensis', germination: 'actinidia-chinensis', bouturage: 'actinidia-chinensis' },
  'actinidia-deliciosa': {
    seeds: 'actinidia-chinensis-var-deliciosa',
    germination: 'actinidia-deliciosa',
    bouturage: 'actinidia-deliciosa',
    plantation: 'actinidia-deliciosa',
  },
  'citrus-sinensis': { germination: 'citrus-sinensis', bouturage: 'citrus-sinensis' },
  'corymbia-citriodora': { germination: 'corymbia-citriodora' },
  'diospyros-kaki': { germination: 'diospyros-kaki' },
  'eucalyptus-gunnii': { germination: 'eucalyptus-gunnii' },
  'eucalyptus-alpina': { germination: 'eucalyptus-alpina' },
  'eucalyptus-deglupta': {
    seeds: 'eucalyptus-deglupta',
    germination: 'eucalyptus-deglupta',
    bouturage: 'eucalyptus-deglupta',
  },
  'eucalyptus-gamophylla': { germination: 'eucalyptus-gamophylla' },
  'eucalyptus-grandis': { germination: 'eucalyptus-grandis' },
  'eucalyptus-tereticornis': { germination: 'eucalyptus-tereticornis' },
  'eucalyptus-viminalis': { germination: 'eucalyptus-viminalis-subsp-cygnetensis' },
  'hippophae-rhamnoides': {
    seeds: 'hippophae-rhamnoides',
    germination: 'hippophae-rhamnoides',
    bouturage: 'hippophae-rhamnoides',
    plantation: 'hippophae-rhamnoides',
  },
  'hippophae-sinensis': { seeds: 'hippophae-sinensis' },
  'nyctanthes-arbor-tristis': { germination: 'nyctanthes-arbor-tristis' },
  'marrubium-vulgare': { germination: 'marrubium-vulgare' },
  'ocimum-basilicum': { germination: 'ocimum-basilicum' },
  'cornus-mas': { germination: 'cornus-mas' },
  'lycium-barbarum': { germination: 'lycium-barbarum' },
  'olea-europaea': { germination: 'olea-europaea', bouturage: 'olea-europaea' },
  'pinus-sylvestris': { bouturage: 'pinus-sylvestris' },
  'pistacia-terebinthus': { germination: 'pistacia-terebinthus', bouturage: 'pistacia-terebinthus' },
  'pistacia-vera': { germination: 'pistacia-vera' },
  'poncirus-trifoliata': { germination: 'poncirus-trifoliata', bouturage: 'poncirus-trifoliata' },
  'prunus-avium': { germination: 'prunus-avium' },
  'prunus-cerasifera': {
    seeds: 'prunus-cerasifera',
    germination: 'prunus-cerasifera',
    bouturage: 'prunus-cerasifera',
  },
  'prunus-dulcis': { seeds: 'prunus-amygdalus', plantation: 'prunus-dulcis' },
  'prunus-domestica': { seeds: 'prunus-domestica', germination: 'prunus-domestica' },
  'pinus-halepensis': { germination: 'pinus-halepensis' },
  'prunus-insititia': { seeds: 'prunus-insititia' },
  'prunus-salicina': { seeds: 'prunus-salicina' },
  'prunus-spinosa': { seeds: 'prunus-spinosa' },
  'prunus-webbii': { seeds: 'prunus-webbii' },
  'ribes-rubrum': { seeds: 'ribes-rubrum', germination: 'ribes-rubrum', bouturage: 'ribes-rubrum' },
  'solanum-betaceum': { germination: 'solanum-betaceum' },
  'ribes-uva-crispa': {
    seeds: 'ribes-uva-crispa',
    germination: 'ribes-uva-crispa',
    bouturage: 'ribes-uva-crispa',
  },
  'rheum-rhabarbarum': {
    germination: 'rheum-rhabarbarum',
    bouturage: 'rheum-rhabarbarum',
  },
  'rubus-fruticosus': {
    seeds: 'rubus-fruticosus-agg',
    germination: 'rubus-fruticosus',
    bouturage: 'rubus-fruticosus',
  },
  'rubus-idaeus': { seeds: 'rubus-idaeus', germination: 'rubus-idaeus', bouturage: 'rubus-idaeus' },
  'schisandra-chinensis': { germination: 'schisandra-chinensis' },
  'paulownia-elongata': { germination: 'paulownia-elongata' },
  'valeriana-officinalis': { germination: 'valeriana-officinalis' },
  'selenicereus-costaricensis': { seeds: 'selenicereus-costaricensis', germination: 'selenicereus-costaricensis', bouturage: 'selenicereus-costaricensis' },
  'selenicereus-megalanthus': { seeds: 'selenicereus-megalanthus', germination: 'selenicereus-megalanthus' },
  'selenicereus-monacanthus': { seeds: 'selenicereus-monacanthus', germination: 'selenicereus-monacanthus' },
  'selenicereus-undatus': {
    seeds: 'selenicereus-undatus',
    germination: 'selenicereus-undatus',
    bouturage: 'selenicereus-undatus',
    plantation: 'selenicereus-undatus',
  },
  'fagopyrum-esculentum': { germination: 'fagopyrum-esculentum' },
  'annona-muricata': { germination: 'annona-muricata' },
};

/** The tab ids that correspond to a taxonomy species id. */
export const tabIds = (taxId) => SPECIES_LINKS[taxId] ?? {};

/** The taxonomy species id that corresponds to an entry of `tab`, or null. */
export function taxonomyId(tab, tabId) {
  for (const [taxId, map] of Object.entries(SPECIES_LINKS)) {
    if (map[tab] === tabId) return taxId;
  }
  return null;
}

/** The species ids of one tab, in manifest order. */
export const idsInTab = (tab) => Object.keys(SPECIES_LINKS).filter((taxId) => SPECIES_LINKS[taxId][tab]);
