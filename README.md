# outils-plantes

One page, eleven tabs, for gardeners and for anyone learning how plants are
built and how they live. French and English (follows the browser language,
with a switch), light and dark, works on phones and with the keyboard. A
static site: no backend, no build step, no tracking. Every number comes from
a cited source, listed at the bottom of each tab.

## The eleven tabs

- **Anatomy** (`#anatomy`, code in `site/anatomy/`): a drill-down tree from
  the whole plant to organs, tissues, cells and cell parts (336 entries),
  names in French, German and English with the source of each name,
  search in all three (accents, umlauts, one typo forgiven), a link per entry
  (`#anatomy/bordered-pit`), translation-pitfall notes (Tüpfel and its
  family, Protoplast vs Protoplasma, Rinde/Borke/Bast, écorce and liber,
  cortex vs bark, Porus, Aleuron, Trachee, albumen, microphyll and
  macrophyll...) and 36 drawings of our own, labelled in the chosen
  language, covering 257 entries: the plant, stem, bark, periderm, leaf,
  stoma, root tip and section, flower, ovule, seed, drupe, cell, pits,
  bordered pits (torus, margo), growth rings (conifer vs ring-porous
  hardwood), conducting cells, ground tissues,
  chloroplast, fruit types, modified stems, thorn/spine/prickle and hairs,
  anther and pollen, meristems, kinds of roots.
- **Water potential** (`#water`, code in `site/plant-water/`):
  Ψ = Ψs + Ψp + Ψg + Ψm with a unit converter and a cell in a sugar
  solution; the compartments of the plant (vacuole, cytoplasm, cell wall,
  apoplast, symplast): which part dominates where, with measured values,
  how water moves between them and across a root (Casparian strip), a
  drawing of the three paths and a one-cell calculator (Kramer & Boyer's
  cell, a wetter apoplast, plasmolysis); the potential from soil to leaf to
  air (published tomato and tree chains or your own values); adhesion,
  cohesion and capillary rise against tube radius; the cohesion–tension
  theory; field capacity and wilting point. Each section has its own link
  (`#water/compartments`).
- **Breeding** (`#seeds`, code in `site/seeds/`): a tree from family to
  cultivar with search (scientific, old and common names): self- or
  cross-pollinated, self-incompatibility and S-alleles, dioecy, apomixis,
  crosses between species and between varieties, pollinizers and
  distances, whether seed comes true; a table of the plants at a glance
  (almond and its cultivars, plums, pitayas, kiwis, bramble, raspberry,
  gooseberry, redcurrant, sea buckthorn, rainbow eucalyptus); an almond
  pair check from published S-genotypes; the words (var., cultivar, the
  seed-trade « variété ») explained. Names follow POWO and WFO, with their
  disagreements.
- **Germination** (`#germination`, code in `site/germination/`): seed
  dormancy and how to break it. The five Baskin–Baskin classes and twelve
  treatments (cold, cool, warm, warm then cold, mechanical, acid, hot water,
  soak, GA₃, smoke, light, fresh seed) are explained with their sources.
  Forty-two species appear in alphabetical order, including four
  *Selenicereus*. Each card opens on an ordered protocol table: required,
  optional, alternative, hypothetical and avoid steps, named routes where the
  order differs, ranges and sources for each step. Reciprocal links join
  `#germination/<id>/protocol` and `#germination/<id>/discussion`; the
  collapsible discussion keeps the seed description, ecology, hardiness, full
  protocol, recommendations and vendor observations. Three drawings, eight
  practical steps, seven common confusions and eleven sourced practical
  cautions complete the tab. Example: `#germination/olea-europaea/protocol`.
- **Cuttings and layering** (`#bouturage`, code in `site/bouturage/`):
  how a plant becomes a clone. The five kinds of cutting (softwood,
  semi-hardwood, hardwood, root, cactus stem segment), the six factors that
  decide rooting (juvenility first, auxin fourth), four layering methods
  (simple, tip, air, mound), and seventeen species with a sourced cutting
  protocol, a layering method or the reason there is none, and the grafting
  alternative where it matters. Three drawings, six practical steps, eight
  common confusions and eleven standalone sourced cautions, collapsed by
  default. A link per species (`#bouturage/olea-europaea`).
- **Grafting** (`#graft`, code in `site/graft/`): the same plants as the
  breeding tab, from family to cultivar (the taxa are read from
  `site/seeds/js/taxa.js`), each grafted plant branching into the
  rootstocks it is grafted on: almond (almond and peach seedlings, Hansen,
  GF 677, Garnem, Rootpac, Krymsk 86, Marianna 2624, Viking), European,
  damson and Japanese plums (myrobalan, St Julien, Pixy, Brompton, Wavit,
  Krymsk 1, Marianna, Torinel, Ishtara, Citation), kiwifruit (Bruno,
  Bounty 71, Kaimai), yellow pitaya on S. undatus, currant and gooseberry
  standards on Ribes aureum. For each pair, how well they get on
  (compatible, depends on the variety, interstock needed, incompatible)
  and for each rootstock what it is chosen for: vigour, soil, lime, drought,
  wet soil, salinity, cold, heat, diseases, anchorage, suckers, cropping.
  Plants that are not grafted (raspberries and blackberries, kiwiberry,
  sea buckthorn, rainbow eucalyptus) say so and how they are propagated
  instead. Search on plant, variety or rootstock names; a link per node
  (`#graft/prunus-amygdalus--gf-677`).
- **Taxonomy** (`#taxonomy`, code in `site/taxonomy/`): the classification
  from seed plants through unranked higher clades to order, family (with,
  where useful, subfamily and tribe), genus and species. The pruned APG
  IV/APweb tree starts at **Spermatophyta** (Samenpflanzen), separates
  **Acrogymnospermae** (Nacktsamer) from **Angiospermae** (Bedecktsamer;
  Blütenpflanzen im engeren Sinn), and places **Austrobaileyales** outside
  **Mesangiosperms**, with **Magnoliids**, **Monocots** and **Eudicots**
  inside the latter. Traditional **Dicotyledoneae** are paraphyletic: they
  are explained in the Monocots/Eudicots notes, not drawn as a sister branch;
  omitted lineages are not excluded from the clades. It holds **57 species**,
  including every species of the
  germination, cuttings and breeding tabs: besides the crop, fruit and
  ornamental plants already there, it adds acacia, sweet orange, rainbow eucalyptus,
  Nyctanthes, olive, Scots pine, terebinth and pistachio, Poncirus, cherry plum, cornelian cherry and goji,
  Schisandra, the Chinese and hardy kiwis, three more pitayas, Chinese sea
  buckthorn and six plums and almonds, plus mandarin and pomelo. Three named
  citrus hybrids — satsuma, clementine and grapefruit — are also present;
  the Citrus note explains × in named hybrids and parent formulae. For each
  species a schematic flower
  of our own showing the sepals, petals, stamens and carpels and their count
  (∞ for "many", 0 for "absent"), the floral formula, symmetry, ovary
  position, sexuality, leaf arrangement (phyllotaxy), inflorescence and
  fruit; the author of each name. The pine is a gymnosperm: its ovary row
  says **naked** (no ovary), the carpels are 0 and the cone is marked as not
  a true fruit. Names at formal ranks default to POWO/WCVP and WFO; exceptions
  such as Spermatophyta and Magnoliales cite their own sources in `names_src`,
  and GBIF is used where cited. Higher clades follow APG IV and APweb; the
  Rosaceae subfamilies and tribes follow APweb and Flora of
  North America, the Amaranthaceae subfamilies follow Burnett (1835) and
  APweb, and the Juglandaceae sit in Fagales following APweb; the flower
  facts are per-species from regional floras and monographs. Search on Latin,
  common, German and French names; a link per node (`#taxonomy/prunus-dulcis`).
  Cross-links use a small manifest, `site/assets/species-links.js`, because
  the tabs do not always use the same name: *Prunus dulcis* is
  *P. amygdalus* in Breeding, *Rubus fruticosus* is the aggregate there, and
  *Actinidia deliciosa* is the variety *A. chinensis* var. *deliciosa*.
  Species entries link to their breeding, germination, cuttings and planting
  entries; those tabs link back to the taxonomy species. `#graft` reuses the breeding
  taxa and links to the accepted taxonomy name too.
- **Fruits** (`#fruits`, code in `site/fruits/`): seven fruit types found
  among our species — drupe, berry, aggregate (Sammelfrucht), pome, nut,
  accessory and dry — each with an original section drawing and a link to
  the matching Anatomy entry and, where one exists, the Development
  process. An eleven-row German/English/French vocabulary table covers
  Steinfrucht, Steinkern, Nuss, Beere, Sammelfrucht with its four subtypes
  (Sammelbeere, Sammelsteinfrucht, Sammelbalgfrucht, Sammelnussfrucht),
  Apfelfrucht and Samenobst. Two sourced corrections: the almond
  Steinkern is the lignified endocarp around the seed, not “endosperm +
  seed” (the edible almond is the seed, mostly two cotyledons, with a thin
  endosperm remnant), and Samenobst is a food category, not the pome. The
  walnut entry explains the husk (involucre and calyx), the cupule and
  juglone allelopathy; the pome entry the hypanthium and core. A link per
  type (`#fruits/nut`).
- **Development** (`#development`, code in `site/development/`): from
  flower to fruit and seed, stage by stage, for the drupe (almond), the
  berry (kiwifruit) and the aggregate (blackberry), with a slider and one
  drawing per stage.
- **Plantation** (`#plantation`, code in `site/plantation/`): establishment
  guidance for almond (*Prunus dulcis*), kiwifruit (*Actinidia deliciosa*),
  sea buckthorn (*Hippophae rhamnoides*) and dragon fruit (*Selenicereus
  undatus*), in French and English. **Facts** are visible when a species card
  opens; a collapsible **Discussion** links back to them instead of repeating
  their figures, and old anchors resolve to the canonical facts. Soil,
  drainage, amendments, dates, density, spacing, pruning and water retain
  their documented context. The almond sheet uses the Occitanie chamber's
  2021 conventional and 2017 organic references, which name the Aude chamber
  as a technical partner. Kiwifruit combines GAB/FRAB, Tarn-et-Garonne,
  Nouvelle-Aquitaine and Kiwiverse cultivation, fertilization and pollination
  pages, including green manures between rows. Sea buckthorn combines PFAF,
  Ecophytopic and the Bairiverse collection for plant material, varieties,
  sex ratios and harvest; missing amendment rates are marked **not found**.
  Dragon fruit separates pot, greenhouse and open-field evidence from
  general advice and trials in Italy and southeastern Spain, plus a 2026
  Iberian review. Links: `#plantation/prunus-dulcis`,
  `#plantation/actinidia-deliciosa`, `#plantation/hippophae-rhamnoides`,
  `#plantation/selenicereus-undatus`.
- **Microscope** (`#microscope`, code in `site/microscope/`): a simulated
  student microscope (the objectives, eyepieces and Barlow lens of the
  Bresser Biorit SE 1600x: 4x, 10x, 40x; WF10x, WF20x; 40× to 1600×) on
  nine real photographs (leaf, root tip, stems, root, cereal grain, tulip
  epidermis, lily anther, red onion). Each photograph is blurred offline to
  what each objective resolves, then drawn at the angular size of the
  eyepiece image; the eyepiece only changes the size, so empty
  magnification shows. A table says which structures each objective can
  resolve (chloroplast, nucleus, stoma, phloem... down to the ER and
  plasmodesmata, which none can), with sourced sizes. Method, reliability
  and credits are in the tab and below.

The soil tools that used to live here (texture triangle, jar test,
watering planner, sowing temperatures, fertilizer, soil volume) moved to
their own repository, outils-sols.

## How the page works

`site/index.html` holds the header, the tab bar and eleven empty panels.
`site/assets/app.js` reads the route from the hash, `#<tab>[/<entry or
section>]` (`site/assets/route.js`), and loads a tab's code the first time
it opens (`import()`), so the 435 KB anatomy data is only fetched for the
anatomy tab; hovering or focusing a tab starts loading it early. Only the
open tab is in the page. Each tool module exports `mount(panel, sub)` and
`show(sub)`.

- Tabs follow the ARIA tabs pattern: `role="tablist"`, `tab`, `tabpanel`,
  arrow keys, Home and End, one tab in the Tab order. The bar sticks to the
  top and fits on one row on a phone.
- Each tab remembers its entry or section, and Back and Forward walk the
  routes. Citations (`#src-…`) and concept links (`#c-…`) scroll inside the
  tab without changing the route.
- The old addresses (`anatomy/#e=bark`, `seeds/`, `plant-water/`) redirect
  to their tab.

## Run locally

Any static file server works. With Python:

```bash
python3 -m http.server 9417 --directory site
# open http://localhost:9417/
```

or with Docker (the same image as for deployment):

```bash
docker build -t outils-plantes .
docker run --rm -p 9418:8080 outils-plantes
# open http://localhost:9418/   (the container listens on $PORT, default 8080)
```

All links inside the site are relative, so it also works from a sub-path.

## Adding a term to the anatomy tree

Each entry is one line of `site/anatomy/js/entries.js` (a JSON object), and
the tree is built from the `parent` fields, so a new term is one new line:
put it after its parent or its siblings (children are shown in file order).

- `id` (kebab-case, also the link `#anatomy/<id>`), `parent` (an existing
  id), `kind` (one of the keys of `KIND` in `site/anatomy/js/app.js`),
  `onto` (Plant or Gene Ontology id, or `null`), `wd` (Wikidata id, optional).
- `names.fr`, `names.de`, `names.en`, all three always present:
  `{"term": "...", "syn": [...], "src": [{"k": "<source id>", "url": "...",
  "loc": "where in the source"}], "remark": {"en": "...", "fr": "..."}}`.
  `confusable` lists false friends (search finds them; the entry then needs
  a note). If a language has no established word, write `"term": null`
  with `"missing": "none"` or `"missing": {"en": "why", "fr": "pourquoi"}`
  and `"checked": [<source ids looked in>]`: never coin a translation.
- `def`: `{"en": "...", "fr": "...", "src": [<source ids>]}`, in our own
  words; `{{other-id}}` links to another entry.
- `notes`: ids of translation-pitfall notes (`site/anatomy/js/notes.js`;
  add the entry to `NOTE_ENTRIES` there too).
- A new source goes at the end of `site/anatomy/js/sources.js`.

Then `npm test`: it rejects orphans, unknown parents, sources or notes,
names without a source and empty slots without a reason.

## Tests

```bash
npm test               # unit tests, plain Node (no dependencies)
npm i && npm run e2e   # browser checks with Playwright, BASE=http://localhost:9417 by default
```

- `tests/anatomy.test.mjs`: the tree is valid and fully sourced, notes,
  drawings and links resolve, search in three languages (Tüpfel / tupfel /
  tuepfel, Borke, écorce, Spaltöffnung...).
- `tests/plantwater.test.mjs`: surface tension (IAPWS table), van ’t Hoff,
  air potential from humidity, Jurin and Young–Laplace against the cited
  values, the Kramer & Boyer cell, the compartments (equilibrium, a wetter
  apoplast, plasmolysis), the xylem-sap conversion, every source cited.
- `tests/seeds.test.mjs`: the taxa tree is valid and sourced, the listed
  taxa are where they should be, search on old names and common names,
  italics of scientific names, the S-allele rule against the published
  self-compatibility of almond cultivars, who needs a partner.
- `tests/germination.test.mjs`: the five dormancy classes and twelve
  treatments are bilingual and sourced, each treatment is used by a
  species, the forty-two alphabetical species have complete bilingual records
  and ordered protocol tables, routes and sources resolve, and the standalone
  practical cautions are sourced.
- `tests/bouturage.test.mjs`: the five cutting types, six factors and four
  layering methods are bilingual, sourced and used by a species; the
  seventeen species have a binomial, author, family, difficulty, cut and
  layer decision, note and sources; every source is cited; the eleven
  standalone practical cautions are present and sourced.
- `tests/graft.test.mjs`: the grafting data are valid and sourced, the
  tree is the breeding tab's with the rootstocks under their plants, every
  species has a grafting answer (own or inherited), plants grown from
  cuttings or seed say so, every criterion has its card.
- `tests/taxonomy.test.mjs`: the taxonomy tree is valid and sourced, one
  Spermatophyta root and the exact higher-clade parents are checked (with no
  paraphyletic Dicotyledoneae branch), all 57 species are under their genus
  at the expected 6, 8, 9 or 10 levels, each has a complete and consistent
  flower (parts per whorl, symmetry, ovary including the gymnosperm `naked`
  state, sexuality, formula, phyllotaxy, inflorescence, fruit), the counts
  below each node match, search reaches them by Latin, common, German and
  French name, and the five citrus additions keep species and named hybrids
  distinct.
- `tests/species-links.test.mjs`: every species of the germination, cuttings
  and breeding tabs has a taxonomy entry; every manifest target exists in
  its tab; each tab maps each entry once; the reverse lookup is stable; and
  a species with no propagation entry has no link.
- `tests/fruits.test.mjs`: the seven fruit types are bilingual, sourced and
  matched to species with the same Anatomy entry, every example is a
  species of the taxonomy, the eleven German/English/French terms are
  present and sourced, and the Steinkern, Samenobst, cupule and juglone
  corrections are checked.
- `tests/route.test.mjs`: parsing and writing the routes, including the eleven-tab order and Plantation links.
- `tests/plantation.test.mjs`: the four plantation records are bilingual, sourced and linked to taxonomy; canonical facts, collapsible discussions, aliases and old anchors resolve; regional, general and missing information stay distinct; Kiwiverse and Bairiverse values match the cited pages.
- `tests/microscope.test.mjs`: resolution and useful magnification against
  the MicroscopyU tables and Bresser's 650× example, the screen scale, every
  source cited, every structure sized and sourced (ER, plasmodesmata,
  ribosomes never resolved), every photograph with an open licence, credit,
  scale and images whose pixel keeps what the objective passes.
- `python3 -I scripts/microscope/check_optics.py`: the transfer function and
  the Airy pattern are a Fourier pair, first dark ring at 0.61 λ/NA, a
  blurred point matches the Airy pattern.
- `scripts/e2e.mjs`: screenshots of the eleven tabs (desktop and phone,
  light and dark, French and English, into `/tmp/plantes-shots`); the tab
  bar (ARIA, keyboard, lazy loading, history, language switch keeps the
  route, old addresses, no request to another site); every anatomy entry
  and every taxon opened; the taxonomy’s deep labels checked to fit their
  panel; every drawing label checked to stay inside its drawing in the three
  languages; the water calculators and the compartment
  examples; the microscope (verdicts for each combination, the image is
  drawn, dragging, a photograph that is not sharp enough says so, every
  specimen with every objective); fails on any console error, failed
  request or horizontal overflow.

## Microscope tab: method and reliability

The question first: can real photographs be degraded honestly enough to
show what a student microscope resolves? Judged before building:

- **Scale.** Every photograph has a scale bar drawn by its author; we
  measured each bar in pixels (`um_per_px` in `scripts/microscope/manifest.json`).
  For the Reischig archive the stated print magnification agrees within
  0.8–2.4 %.
- **Sharpness of the source.** A photograph can only stand for objectives it
  out-resolves: pixel at most λ/(4 NA) and its spectrum above the noise up
  to the objective's cut-off 2 NA/λ (`degrade.py` measures it). Only the
  leaf and the onion root tip (1600× prints, about 0.15 µm detail) pass for
  the 40x; the root, grain and tulip pass up to the 10x; the maize stems,
  the lily anther and the red onion only the 4x. Where a photograph falls
  short, the tab shows it as taken and says the microscope would show more.
- **Preparation and contrast.** Thin stained sections in brightfield, except
  the living red onion (anthocyanin, unstained) and the tulip epidermis
  (DIC, flagged in the tab). Contrast is the photograph's and is not
  simulated; resolution is.
- **Limits.** ER, plasmodesmata, ribosomes, membranes and microtubules are
  below 0.2 µm: no objective shows them, and they are never drawn.
- **What is left out.** Best case (perfect objective, condenser matched);
  one wavelength (550 nm); one focal plane; partially coherent effects of a
  closed diaphragm; the unknown blur of the source objective is not
  removed.
- **Assumed values.** Bresser's manual of the Biorit SE 1600x (14950,
  version v072024a, July 2024, technical data p. 2) gives only the
  eyepieces (WF10x, WF20x), objectives (4x, 10x, 40x), the 2x Barlow lens
  and 40x–1600x: no numerical aperture, no field number, no condenser
  aperture, and the product page gives none either. The apertures are
  therefore the usual achromat values 0.10 / 0.25 / 0.65 (MicroscopyU), and
  the WF10x field number (18 mm) is that of Bresser's Erudit Basic WF10x;
  both are labelled as assumptions in the tab (`naAssumed`, `fnAssumed` in
  `optics.js`). The WF20x field stays unknown.

Verdict: reliable for what is resolved and how big it looks; not a
prediction of contrast.

How the images are made: incoherent imaging with a circular pupil, in
linear light, by multiplying the image spectrum by the diffraction-limited
transfer function (the Fourier transform of the Airy pattern) and
resampling at λ/(8 NA). To rebuild them (the originals are not kept in the
repository; their SHA-256 is in the manifest):

```bash
python3 -I scripts/microscope/fetch.py scripts/microscope/manifest.json /tmp/micro-originals
python3 -I scripts/microscope/degrade.py scripts/microscope/manifest.json /tmp/micro-originals site/microscope/img
python3 -I scripts/microscope/make_data.py scripts/microscope/manifest.json site/microscope/img/build.json site/microscope/js/specimens.js
```

Photographs: Josef Reischig archive (CC BY-SA 3.0), Jon Houseman and
Matthew Ford (CC BY-SA 4.0), Adrian J. Hunter (CC BY-SA 3.0), all from
Wikimedia Commons; our blurred versions are under the same licences.
Credits with links are in the tab.

## Deploy

The GitHub Pages workflow publishes `site/` on every push to `main`
(`.github/workflows/publish.yml`, no build step); configure the Pages source
in the repository settings.

Locally, either way from "Run locally":

- `npm run serve`, then open <http://localhost:9417/>;
- or the container: `docker build -t outils-plantes .` and `docker run --rm -p 8080:8080 outils-plantes`, then open
  <http://localhost:8080/>. The image is nginx with a strict content security policy
  (`deploy/default.conf.template`) and listens on `$PORT` (default 8080).

## Layout

```
site/
  index.html              the page: header, tab bar, eleven panels
  assets/app.js           tabs, hash routing, lazy loading, in-page anchors
  assets/route.js         routes (#tab/sub), no side effects
  assets/species-links.js cross-tab species ids (taxonomy ↔ seeds, germination, bouturage, plantation)
  assets/site.js          language and theme shell
  assets/site.css         shared tokens (light/dark, validated palettes), layout, tab bar
  assets/ui.js            small DOM helpers (elements, numbers, citations)
  assets/tree.js, tree-ui.js, tree.css   shared tree, search and tree panel
  anatomy/                anatomy tab (js/entries.js, notes.js, drawings.js, sources.js, tree.js)
  plant-water/            water tab (js/physics.js, sources.js)
  seeds/                  breeding tab (js/taxa.js, concepts.js, breeding.js, sources.js)
  germination/            germination tab (js/data.js, protocols.js, recommendations.js, vendor-data.js, sources.js, draw.js)
  bouturage/              cuttings and layering tab (js/data.js, sources.js, draw.js)
  graft/                  grafting tab (js/graft.js data, grafting.js logic, sources.js; reuses seeds/js/taxa.js)
  taxonomy/               taxonomy tab (js/taxa.js, flower.js, sources.js)
  fruits/                 fruit types, terminology and corrections (js/sources.js, css/fruits.css)
  development/            flower-to-fruit stages (js/app.js, sources.js)
  plantation/             canonical facts and linked discussions (js/data.js, comparison-data.js, sources.js)
  microscope/             microscope tab (js/optics.js, specimens.js, structures.js, sources.js; img/)
  */index.html            redirects from the old addresses
deploy/default.conf.template   nginx config
tests/                    node:test unit tests
scripts/e2e.mjs           browser checks
scripts/microscope/       offline image build for the microscope tab (manifest, fetch, degrade, checks)
```

## Sources and accessibility

Facts come from the documents listed at the bottom of each tab. Numbers are
copied with unit conversions only; calculated values, such as compartment
equilibrium or xylem-sap conversion, are labelled as calculations.

Colours are checked for contrast and colour-vision deficiency: three hues
in the drawings (blue xylem, orange phloem, aqua photosynthetic tissue),
everything else neutral with direct labels; status colours (the almond pair
check) always come with a symbol and a sentence.

## Source licences and credits

Third-party images keep their own licence as credited.
The microscope tab's photographs are by Josef Reischig and by Jon Houseman and Matthew Ford (Wikimedia Commons, CC BY-SA 3.0 or 4.0). Blurred, cropped and resampled versions are shared under the same CC BY-SA licence as each original; the tab's credits list gives author, licence and changes for every photograph.
The taxonomy tab's new species photographs are from Wikimedia Commons and credited per species in its Sources: *Ribes rubrum* by Hedwig Storch (CC BY-SA 3.0; the same image is used by Plants For A Future), *Ribes nigrum* by Aiwok (CC BY-SA 3.0), *Ribes uva-crispa* and *Rubus idaeus* by Krzysztof Ziarnek, Kenraiz (CC BY-SA 4.0). They are reduced in size and shared under the same CC BY-SA licence as each original.
