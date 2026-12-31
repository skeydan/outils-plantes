// Sources of the taxonomy tab: accepted names, order/family placement, higher
// clades, and the flower facts (parts per whorl, symmetry, ovary, phyllotaxy,
// inflorescence, fruit). Names at formal ranks default to POWO/WCVP and WFO,
// with per-entry exceptions cited in `names_src`; higher clades follow APG
// IV/APweb and the references below. Flower facts are
// textbook-standard values for these well-studied species, given per species
// in `flower_src`.
export const SOURCES = [
 {
  "id": "powo",
  "short": "POWO / WCVP",
  "text": "Royal Botanic Gardens, Kew. Plants of the World Online and its data backbone, the World Checklist of Vascular Plants (WCVP, release of 2026-06-10). Used for accepted names and authorities. Some earlier records were read through the GBIF checklist dataset f382f0ce-323a-4091-bb9f-add557f3a9a2 when direct access returned HTTP 403; the Citrus records added here were opened directly on POWO.",
  "url": "https://powo.science.kew.org/"
 },
 {
  "id": "wfo",
  "short": "WFO",
  "text": "World Flora Online, WFO Plant List, release 2026-06, read through its GraphQL API (list.worldfloraonline.org/gql.php). Used for accepted names, authorities and family placement.",
  "url": "https://wfoplantlist.org/"
 },
 {
  "id": "apweb",
  "short": "Stevens, APweb",
  "text": "Stevens P.F. Angiosperm Phylogeny Website (Missouri Botanical Garden). Used for the placement of orders and families following APG IV and the current APweb tree, including extant gymnosperms/Acrogymnospermae, Austrobaileyales before Mesangiosperms, magnoliids, monocots and eudicots, and for the subfamilies and tribes of Rosaceae.",
  "url": "https://www.mobot.org/MOBOT/research/APweb/"
 },
 {
  "id": "apweb-magnoliales",
  "short": "Stevens, APweb — Magnoliales",
  "text": "Stevens P.F., Angiosperm Phylogeny Website, Magnoliales. Used for the order and its included families, and for Annonaceae: largely tropical, flowers typically 3-merous with K 3 and C 3 + 3, and fruit variation among lineages. The page heading gives Magnoliales Bromhead; the authority used in this tree is cited separately to Wikispecies rather than inferred from this heading.",
  "url": "https://www.mobot.org/MOBOT/research/APweb/orders/magnolialesweb.htm"
 },
 {
  "id": "wikispecies-magnoliales",
  "short": "Wikispecies, Magnoliales",
  "text": "Wikispecies, Magnoliales. Used for Magnoliales Juss. ex Bercht. & J.Presl (1820), its type genus Magnolia L. and the listed families. This notice is the authority source for the order name; APweb’s different heading authority is documented in the APweb-Magnoliales source.",
  "url": "https://species.wikimedia.org/wiki/Magnoliales"
 },
 {
  "id": "wikispecies-spermatophyta",
  "short": "Wikispecies, Spermatophyta",
  "text": "Wikispecies, Spermatophyta Willkomm, 1854. Used for the root name and author, Spermatophytina (auct.) among the listed synonyms, and the Angiospermae–Gymnospermae split. Its cladus treatment is contrasted with the subdivision treatment in ITIS to explain the unranked node used here.",
  "url": "https://species.wikimedia.org/wiki/Spermatophyta"
 },
 {
  "id": "itis-spermatophytina",
  "short": "ITIS, Spermatophytina",
  "text": "Integrated Taxonomic Information System, TSN 846504. Used for Spermatophytina as an accepted subdivision and for the common names spermatophytes and seed plants. This alternative rank is why the tree does not assign one universal division or subdivision to the root.",
  "url": "https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=846504"
 },
 {
  "id": "springer-systematik",
  "short": "Gemeinholzer, Systematik der Pflanzen kompakt",
  "text": "Gemeinholzer B., Systematik der Pflanzen kompakt, Springer. The publisher’s table of contents lists Samenpflanzen (Spermatophyta), Nacktsamer (Gymnospermae), and Bedecktsamer oder Blütenpflanzen (Angiospermae, Angiospermen). Used for the German terms; the qualification of Blütenpflanzen follows the narrower and broader usages documented separately.",
  "url": "https://www.springer.com/de/book/9783662552339"
 },
 {
  "id": "brockhaus-samenpflanzen",
  "short": "Brockhaus, Samenpflanzen",
  "text": "Brockhaus Enzyklopädie, Samenpflanzen. Used for Spermatophytina and Spermatophyten, the older broad designation Blütenpflanzen, and the division of seed plants into Nacktsamer and Bedecktsamer.",
  "url": "https://brockhaus.de/ecs/enzy/article/samenpflanzen"
 },
 {
  "id": "brockhaus-bedecktsamer",
  "short": "Brockhaus, Bedecktsamer",
  "text": "Brockhaus Enzyklopädie, Bedecktsamer. Used for Angiospermen, ovules enclosed in the ovary, Blütenpflanzen im engeren Sinn, and the traditional division into Einkeimblättrige and Zweikeimblättrige.",
  "url": "https://brockhaus.de/ecs/enzy/article/bedecktsamer"
 },
 {
  "id": "dewiki-bedecktsamer",
  "short": "Bedecktsamer, German Wikipedia",
  "text": "German Wikipedia, Bedecktsamer, following APG IV (2016). Used for the German terms Mesangiospermen, Magnoliiden, Monokotyledonen and Eudikotyledonen, and for the early-diverging orders that do not form a monophyletic group.",
  "url": "https://de.wikipedia.org/wiki/Bedecktsamer"
 },
 {
  "id": "frwiki-apg4",
  "short": "Classification APG IV, French Wikipedia",
  "text": "French Wikipedia, Classification APG IV, simplified classification. Used only for the French vernacular labels Mésangiospermes, Magnoliidées, Monocotylédones and eudicotylédones; the phylogenetic placement itself is cited to the primary APG IV paper and APweb.",
  "url": "https://fr.wikipedia.org/wiki/Classification_APG_IV"
 },
 {
  "id": "apg4",
  "short": "APG IV (2016)",
  "text": "Angiosperm Phylogeny Group, An update of the Angiosperm Phylogeny Group classification for the orders and families of flowering plants: APG IV. Botanical Journal of the Linnean Society 181: 1–20 (2016), DOI 10.1111/boj.12385. Used for Mesangiosperms, Magnoliids, Monocots and Eudicots, the large tricolpate eudicot clade and the placement of orders, in figure 1 and the linear classification. PDF read through the Naturalis repository.",
  "url": "https://repository.naturalis.nl/pub/801236/APG-IV-A.pdf"
 },
 {
  "id": "digitalatlas-angiosperms",
  "short": "Digital Atlas of Ancient Life, angiosperm phylogeny",
  "text": "Digital Atlas of Ancient Life, Overview of Angiosperm Phylogeny. Used for the monophyly of monocots and eudicots, the paraphyly of traditional dicots, two cotyledons as the ancestral condition, and tricolpate pollen as the eudicot synapomorphy.",
  "url": "https://www.digitalatlasofancientlife.org/learn/embryophytes/angiosperms/angiosperm-phylogeny/"
 },
 {
  "id": "thieme-samenpflanzen",
  "short": "Thieme Biologie, Samenpflanzen",
  "text": "Georg Thieme Verlag, Samenpflanzen biology reference page. Used for the traditional Monokotyledonen/Dikotyledonen split, one versus two cotyledons, the paraphyly of Dikotyledonen, the monophyly of Monokotyledonen and Eudikotyledonen, and two cotyledons as a plesiomorphic condition.",
  "url": "https://www.thieme.de/de/samenpflanzen-11160.htm"
 },
 {
  "id": "tuebingen-dicots",
  "short": "Oberwinkler, Dicotyledoneae",
  "text": "Oberwinkler F., Botanischer Garten Tübingen, Zweikeimblättrige Blütenpflanzen/Dicotyledoneae. Used for Monocotyledoneae and Dicotyledoneae terminology and for the statement that molecular data support monocot monophyly while traditional dicots are paraphyletic.",
  "url": "https://dr-franz.oberwinkler.de/botanischer-garten-tuebingen/system/zweikeimblaettrige-bluetenpflanzen"
 },
 {
  "id": "fna-rosaceae",
  "short": "Flora of North America, Rosaceae",
  "text": "Brouillet L. Rosaceae Jussieu, including the tribe treatments Amygdaleae, Maleae and Rubeae. Flora of North America North of Mexico, vol. 9 (2014), online at floranorthamerica.org. Used for the tribe names, their authorities and their circumscription; where APweb and FNA differ on the author of Amygdaleae, the entry says so.",
  "url": "https://floranorthamerica.org/Rosaceae"
 },
 {
  "id": "burnett-1835",
  "short": "Burnett, Outlines of Botany (1835)",
  "text": "Burnett G.T., Outlines of Botany, including a general history of the vegetable kingdom, vol. 1. London: H. Renshaw, 1835. Scan and OCR on archive.org (item outlinesbotany00burngoog). Used for the names Amaranthoideae and Chenopodioideae, published there as the groups Amaranthidae and Chenopodidae (p. 591); the modern -oideae spelling and the rank of subfamily follow APweb.",
  "url": "https://archive.org/details/outlinesbotany00burngoog/page/591/mode/1up"
 },
 {
  "id": "almond-cultivars",
  "short": "Almond cultivars, CEBAS-CSIC",
  "text": "Dicenta F., Cremades T., Martínez-Gómez P., et al. ‘Penta and Makako: Two Extra-late Flowering Self-compatible Almond Cultivars from CEBAS-CSIC’. HortScience 53(11): 1700–1702 (2018). Used for the cultivar names, their sex/self-compatibility and their flowering and ripening traits.",
  "url": "https://doi.org/10.21273/HORTSCI13310-18"
 },
 {
  "id": "cpvo-actinidia",
  "short": "CPVO, Actinidia protocol",
  "text": "Community Plant Variety Office (CPVO). Technical Protocol TP/098 for Actinidia, the kiwifruit genus, with ‘Hayward’ as the reference female variety. Used for the female cultivar name and sex.",
  "url": "https://cpvo.europa.eu/sites/default/files/documents/TP/fruits/TP_098_ACTINIDIA.pdf"
 },
 {
  "id": "grin-tomuri",
  "short": "GRIN-Global, ‘Tomuri’",
  "text": "USDA ARS National Plant Germplasm System, GRIN-Global accession PI 667954, Actinidia deliciosa ‘Tomuri’, a male kiwifruit pollinizer. Used for the male cultivar name and sex.",
  "url": "https://npgsweb.ars-grin.gov/gringlobal/accessiondetail?id=1641383"
 },
 {
  "id": "flora",
  "short": "Standard floras and morphology texts",
  "text": "Floral part counts, symmetry, ovary position, phyllotaxy, inflorescence and fruit type are standard morphological facts for these widely described species, as given in regional floras (e.g. Flora of China, Flora of North America) and plant-morphology textbooks. Checked against the species or genus treatment named in each flower_src before publication.",
  "url": "http://www.efloras.org/"
 },
 {
  "id": "photo-prunus",
  "short": "Photo : CC0, ManuelB701",
  "text": "Photo of an almond blossom, CC0, ManuelB701, Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Bodenheim_-_Bl%C3%BCte_eines_Mandelbaums.jpg"
 },
 {
  "id": "photo-rubus",
  "short": "Photo : CC0, MargaretAndArmand",
  "text": "Photo of a bramble (Rubus fruticosus) flower, CC0, MargaretAndArmand, Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Rubus_fruticosus_flower_in_Maastricht.jpg"
 },
 {
  "id": "photo-actinidia",
  "short": "Photo : public domain, Wouter Hagens",
  "text": "Photo of a kiwifruit flower, public domain, Wouter Hagens, Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Actinidia_chinensis_A.jpg"
 },
 {
  "id": "photo-hippophae",
  "short": "Photo : CC BY-SA 2.0 de, Jürgen Howaldt",
  "text": "Photo of sea buckthorn berries, CC BY-SA 2.0 de, Jürgen Howaldt, Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Hippophae_rhamnoides_051012.jpg"
 },
 {
  "id": "photo-selenicereus",
  "short": "Photo : CC BY 3.0, Forest & Kim Starr",
  "text": "Photo of a dragon-fruit (Selenicereus undatus) flower, CC BY 3.0, Forest & Kim Starr, Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Starr_030702-0001_Hylocereus_undatus.jpg"
 },
 {
  "id": "photo-triticum",
  "short": "Photo : CC BY-SA 2.5, Andreas Trepte",
  "text": "Photo of wheat ears, CC BY-SA 2.5, Andreas Trepte, Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Triticum_aestivum.jpg"
 },
 {
  "id": "photo-fagopyrum",
  "short": "Photo : CC BY-SA 4.0, V.Boldychev",
  "text": "Photo of a buckwheat flower, CC BY-SA 4.0, V.Boldychev, Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Buckwheat_flower_macroA.jpg"
 },
 {
  "id": "photo-chenopodium",
  "short": "Photo : CC BY-SA 4.0, Michael Hermann",
  "text": "Photo of red quinoa plants, CC BY-SA 4.0, Michael Hermann, Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Red_quinoa_plants.JPG"
 },
 {
  "id": "photo-amaranthus",
  "short": "Photo : CC BY-SA 4.0, Stefan.lefnaer",
  "text": "Photo of love-lies-bleeding (Amaranthus caudatus) inflorescences, CC BY-SA 4.0, Stefan.lefnaer, Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Amaranthus_caudatus_sl7.jpg"
 },
 {
  "id": "photo-ribes-rubrum",
  "short": "Photo : CC BY-SA 3.0, Hedwig Storch",
  "text": "Photo of ripe red currant berries, CC BY-SA 3.0, Hedwig Storch, Wikimedia Commons (reduced in size for the web). The same image is used by Plants For A Future; the original is on Wikimedia Commons.",
  "url": "https://commons.wikimedia.org/wiki/File:Ribes_rubrum_-_Rote_Johannisbeeren_1353.jpg"
 },
 {
  "id": "photo-ribes-nigrum",
  "short": "Photo : CC BY-SA 3.0, Aiwok",
  "text": "Photo of blackcurrant flowers, CC BY-SA 3.0, Aiwok, Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Ribes_nigrum_flos.JPG"
 },
 {
  "id": "photo-ribes-uva-crispa",
  "short": "Photo : CC BY-SA 4.0, Krzysztof Ziarnek, Kenraiz",
  "text": "Photo of a gooseberry flower, CC BY-SA 4.0, Krzysztof Ziarnek (Kenraiz), Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Ribes_uva-crispa_kz04.jpg"
 },
 {
  "id": "photo-rubus-idaeus",
  "short": "Photo : CC BY-SA 4.0, Krzysztof Ziarnek, Kenraiz",
  "text": "Photo of raspberry flowers, CC BY-SA 4.0, Krzysztof Ziarnek (Kenraiz), Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Rubus_idaeus_kz03.jpg"
 },
 {
  "id": "gbif",
  "short": "GBIF backbone",
  "text": "GBIF Secretariat, GBIF Backbone Taxonomy (2026). Used to check the spelling, authority and current status of the species names added in this task, and to give each name a stable page; where GBIF treats a name as a synonym, the entry says so and gives the accepted name.",
  "url": "https://www.gbif.org/"
 },
 {
  "id": "gobotany",
  "short": "Go Botany (Flora of North America)",
  "text": "Native Plant Trust, Go Botany. Species profiles derived from Flora of North America. Used for the flower characters of Prunus avium (five free sepals and petals, many stamens, one superior carpel, drupe).",
  "url": "https://gobotany.nativeplanttrust.org/species/prunus/avium/"
 },
 {
  "id": "wattle",
  "short": "World Wide Wattle",
  "text": "World Wide Wattle (Australian Tree Seed Centre, CSIRO), species gallery, Acacia baileyana F.Muell. Used for the tree’s phyllotaxy, its globular flower heads, its 5-merous flowers with 30–40 stamens and its legume.",
  "url": "https://worldwidewattle.com/speciesgallery/baileyana.php"
 },
 {
  "id": "euclid",
  "short": "EUCLID, eucalypts of Australia",
  "text": "EUCLID (Centre for Australian National Biodiversity Research), Eucalyptus deglupta Blume. Used for the opposite adult leaves, the double operculum, the 3–7-flowered umbels in terminal panicles, the numerous stamens, the inferior ovary and the woody capsule.",
  "url": "https://keyserver.lucidcentral.org/euclid/text/entities/eucalyptus_deglupta.htm"
 },
 {
  "id": "gymnosperm",
  "short": "Gymnosperm Database",
  "text": "Earle C.J., The Gymnosperm Database, Pinus sylvestris L. and Pinus halepensis Mill. Used for the monoecious cones, the naked ovules on each ovuliferous scale, the absence of an ovary and carpel, and the needle leaves in fascicles. A gymnosperm has no true fruit: the cone is a strobilus.",
  "url": "https://www.conifers.org/pi/Pinus_sylvestris.php"
 },
 {
  "id": "tropicos",
  "short": "Tropicos, Flora de Costa Rica",
  "text": "Missouri Botanical Garden, Tropicos, Flora de Costa Rica treatment of Selenicereus. Used for the many tepals, numerous stamens, inferior ovary, berry with bracteoles, and for the fruit colours of S. monacanthus, S. costaricensis and S. megalanthus.",
  "url": "http://legacy.tropicos.org/ProjectAnswerDetails.aspx?nameid=40034944&descid=67321&projectid=66"
 },
 {
  "id": "ts-online",
  "short": "Trees and Shrubs Online",
  "text": "Trees and Shrubs Online (International Dendrology Society), species accounts for Olea europaea, Pistacia terebinthus, Citrus trifoliata, Prunus cerasifera, P. domestica, P. salicina, P. spinosa, Actinidia arguta and Schisandra chinensis. Used for flower counts, ovary position, inflorescence and fruit where the account is cited.",
  "url": "https://www.treesandshrubsonline.org/"
 },
 {
  "id": "prosea",
  "short": "PROSEA, Citrus sinensis",
  "text": "Plant Resources of South-East Asia (PROSEA), Citrus sinensis (L.) Osbeck account. Used for the 20–25 stamens, the 10–13-locular ovary and the hesperidium; the account also notes that Flora of China merges the sweet orange into Citrus × aurantium.",
  "url": "https://plantuse.plantnet.org/en/index.php?title=Citrus_sinensis_(PROSEA)"
 },
 {
  "id": "northafrica",
  "short": "North Africa Trees",
  "text": "North Africa Trees, species accounts for Prunus webbii (Spach) Fritsch and Prunus insititia L. Used for the 5 sepals and petals, the stamen counts, the solitary or fascicled flowers and the drupe.",
  "url": "https://www.northafricatrees.org/en/species/prunus-dulcis-mill-d-a-webb/"
 },
 {
  "id": "photo-marrubium",
  "short": "Photo : CC BY-SA 4.0, Kenraiz",
  "text": "Photo of a white horehound plant in flower, CC BY-SA 4.0, Krzysztof Ziarnek (Kenraiz), Wikimedia Commons (reduced in size for the web).",
  "url": "https://commons.wikimedia.org/wiki/File:Marrubium_vulgare_kz16.jpg"
 },
 {
  "id": "apc",
  "short": "APC, Australian Plant Census",
  "text": "Australian Plant Census (APC), Council of Heads of Australasian Herbaria, record for Eucalyptus × alpina Lindl. (APC version 51209290). Used for the accepted hybrid status, the author, the Victorian distribution and the note that it is regarded as an intermediate between E. baxteri and E. serraensis or E. verrucata (Euclid), or between E. serraensis and E. verrucata (Victorian Census 2003).",
  "url": "https://id.biodiversity.org.au/tree/51209290/51231012"
 },
 {
  "id": "osu-berries",
  "short": "OSU Extension EM 9180",
  "text": "Bouska C., Dixon E., Strik B. (2018, reviewed 2025). Growing berries on the Oregon Coast: Raspberries and blackberries. Oregon State University Extension, EM 9180. Used for the name and hybrid status of Rubus 'Boysen'.",
  "url": "https://extension.oregonstate.edu/catalog/em-9180-growing-berries-oregon-coast-raspberries-blackberries"
 },
 {
  "id": "sdp-basil-citron",
  "short": "Semences du Puy, basilic citron",
  "text": "Semences du Puy. Basilic citron, presented as Ocimum basilicum ‘Mrs. Burns’; used for the commercial name and its placement under sweet basil.",
  "url": "https://www.semencesdupuy.com/plantes-annuelles/3558-ocimum-basilicum-mrs-burns.html"
 },
 {
  "id": "rhs-basil",
  "short": "RHS, How to grow basil",
  "text": "Royal Horticultural Society. How to grow basil. Used for lemon basil including ‘Mrs Burns’ Lemon’, surface sowing and the plant’s warmth requirements.",
  "url": "https://www.rhs.org.uk/herbs/basil/grow-your-own"
 },
 {
  "id": "sdp-prunus-domestica-saint-julien",
  "short": "Semences du Puy, Saint Julien",
  "text": "Semences du Puy. Prunus domestica Saint Julien, seed packet; used only for the commercial label, not as evidence of a separate botanical species.",
  "url": "https://www.semencesdupuy.com/prunus/3968-prunus-domestica-saint-julien.html"
 },
 {
  "id": "czinege-2012",
  "short": "Czinege et al., plum rootstocks",
  "text": "Czinege A., Soltész M., Nyéki J. & Szabó Z. (2012). The use of rootstocks for European and Japanese plums. Used for the St Julien rootstock group and its placement among Prunus insititia.",
  "url": "https://pdfs.semanticscholar.org/448c/725f0a2086a8b09a8b1b88f277fec709e7ee.pdf"
 },
 {
  "id": "usda-cornus",
  "short": "USDA Woody Plant Seed Manual, Cornus",
  "text": "Brinkman & Vankus, Cornus L., USDA Forest Service. Used for the two-celled stone, drupe fruit and the species-specific warm–cold seed treatment of Cornus mas.",
  "url": "https://www.fs.usda.gov/nsl/Wpsm/Cornus.pdf"
 },
 {
  "id": "usda-lycium",
  "short": "USDA Woody Plant Seed Manual, Lycium",
  "text": "Rudolph & Busing, Lycium L., USDA Forest Service. Used for wolfberry flowers, berries, variable seed dormancy and germination tests.",
  "url": "https://www.fs.usda.gov/nsl/Wpsm/Lycium.pdf"
 },
 {
  "id": "britannica-dogwood",
  "short": "Britannica, Dogwood",
  "text": "Encyclopaedia Britannica, Dogwood. Used for the four petals and four sepals, opposite leaves and drupe fruit of Cornus.",
  "url": "https://www.britannica.com/plant/dogwood"
 },
 {
  "id": "britannica-cornales",
  "short": "Britannica, Cornales",
  "text": "Encyclopaedia Britannica, Cornales. Used for the order’s four-parted flowers with unfused petals, inferior ovaries and fleshy fruits with stony seeds.",
  "url": "https://www.britannica.com/science/Cornales"
 },
 {
  "id": "wikipedia-cornus",
  "short": "Cornus, genus account",
  "text": "Cornus genus account. Used for the four-parted dogwood flowers and the general floral organisation of the genus.",
  "url": "https://en.wikipedia.org/wiki/Cornus"
 },
 {
  "id": "wikipedia-cornus-mas",
  "short": "Cornus mas, species account",
  "text": "Cornus mas species account. Used for the opposite leaves, four yellow petals, clustered flowers and oblong red drupe.",
  "url": "https://en.wikipedia.org/wiki/Cornus_mas"
 },
 {
  "id": "wikipedia-solanaceae",
  "short": "Solanaceae, family account",
  "text": "Solanaceae family account. Used for the usual five sepals and petals, five stamens, two carpels and superior ovary, and for the wolfberry berry.",
  "url": "https://en.wikipedia.org/wiki/Solanaceae"
 },
 {
  "id": "wikipedia-lycium",
  "short": "Lycium, genus account",
  "text": "Lycium genus account. Used for alternate or fascicled leaves, solitary or clustered flowers and the two-chambered fleshy berry.",
  "url": "https://en.wikipedia.org/wiki/Lycium"
 },
 {
  "id": "wikipedia-lycium-barbarum",
  "short": "Lycium barbarum, species account",
  "text": "Lycium barbarum species account. Used for alternate or bundled leaves, axillary flower clusters, five stamens and the orange-red goji berry.",
  "url": "https://en.wikipedia.org/wiki/Lycium_barbarum"
 },
 {
  "id": "icn-hybrids",
  "short": "ICN, chapter H",
  "text": "International Code of Nomenclature for algae, fungi, and plants, chapter H, Article H.3 and Recommendation H.3A.1. Used for the meaning of the multiplication sign in named hybrids and hybrid formulae, and for Note 1 stating that taxa of hybrid origin need not be designated as nothotaxa.",
  "url": "https://www.iapt-taxon.org/nomen/pages/main/art_h3.html"
 },
 {
  "id": "powo-citrus-deliciosa",
  "short": "POWO, Citrus × aurantium f. deliciosa",
  "text": "Plants of the World Online / WCVP record for Citrus × aurantium f. deliciosa (Ten.) M.Hiroe. Used for the accepted hybrid and its stated formula, C. maxima × C. reticulata.",
  "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:890757-1"
 },
 {
  "id": "dewiki-mandarine",
  "short": "Mandarine, German Wikipedia",
  "text": "German Wikipedia, Mandarine. Used for the German common name and the description of Citrus reticulata; POWO remains the authority for its nomenclatural status.",
  "url": "https://de.wikipedia.org/wiki/Mandarine"
 },
 {
  "id": "dewiki-satsuma",
  "short": "Satsuma (Frucht), German Wikipedia",
  "text": "German Wikipedia, Satsuma (Frucht). Used for the German common name, the naming history and the reported genetic origin of Citrus × unshiu; probable parentage is identified as such.",
  "url": "https://de.wikipedia.org/wiki/Satsuma_(Frucht)"
 },
 {
  "id": "dewiki-clementine",
  "short": "Clementine (Frucht), German Wikipedia",
  "text": "German Wikipedia, Clementine (Frucht). Used for the German common names Clementine and Klementine and for the reported mandarin × sweet-orange parentage of Citrus × clementina.",
  "url": "https://de.wikipedia.org/wiki/Citrus_clementina"
 },
 {
  "id": "dewiki-pampelmuse",
  "short": "Pampelmuse, German Wikipedia",
  "text": "German Wikipedia, Pampelmuse. Used for Pampelmuse as the German name of Citrus maxima, its distinction from Grapefruit and the flower and fruit description.",
  "url": "https://de.wikipedia.org/wiki/Pampelmuse"
 },
 {
  "id": "dewiki-grapefruit",
  "short": "Grapefruit, German Wikipedia",
  "text": "German Wikipedia, Grapefruit. Used for Grapefruit as the German name of Citrus × paradisi and for the reported pomelo × sweet-orange parentage.",
  "url": "https://de.wikipedia.org/wiki/Grapefruit"
 },
 {
  "id": "citrus-monograph",
  "short": "Ancillo & Medina, Citrus",
  "text": "Ancillo G. & Medina A., Citrus, Botanical Monographs volume 2, Botanic Garden of the Universitat de València (2015), ISBN 978-84-370-9632-2. Used for general Citrus floral structure, classification differences and reported parentage; uncertain origins are identified as such.",
  "url": "http://www.jardibotanic.org/fotos/pdf/publicacion_3_84_CITRUS-ENGLISH.pdf"
 },
 {
  "id": "thai-citrus-reticulata",
  "short": "Jehlong & Wunnachit (2007)",
  "text": "Jehlong I. & Wunnachit W. (2007), Floral Biology and Pollination of Neck Orange (Citrus reticulata Blanco), Thai Agricultural Research Journal 25(1): 58–73. Used for five sepals, five petals, 20 stamens and a superior ovary in the studied neck orange.",
  "url": "https://doi.org/10.14456/thaidoa-agres.2007.2"
 },
 {
  "id": "asianplant-citrus-maxima",
  "short": "PROSEA, Citrus maxima",
  "text": "PROSEA description of Citrus maxima reproduced by AsianPlant. Used for pentamerous flowers, 20–25(–35) stamens, 11–16 ovary loculi, leaf arrangement, inflorescence and fruit.",
  "url": "https://asianplant.net/Rutaceae/Citrus_maxima.htm"
 }
];
